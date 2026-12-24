import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createInterface } from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const PACKAGE_FILES = ['package.json', 'package-lock.json'];
const TYPE_LABELS = {
	feat: 'Features',
	fix: 'Fixes',
	docs: 'Documentation',
	perf: 'Performance',
	refactor: 'Refactoring',
	style: 'Styling',
	test: 'Tests',
	build: 'Build',
	ci: 'CI',
	chore: 'Maintenance',
};

function formatDetail(result) {
	const output = (result.stderr || result.stdout || '').trim();
	return output ? `\n${output}` : '';
}

function runGit(args) {
	const result = spawnSync('git', args, {
		cwd: ROOT,
		encoding: 'utf8',
	});

	if (result.error) throw result.error;
	if (result.status !== 0) {
		throw new Error(`git ${args.join(' ')} failed${formatDetail(result)}`);
	}
	return (result.stdout ?? '').trim();
}

function gitExitCode(args) {
	const result = spawnSync('git', args, { cwd: ROOT, stdio: 'ignore' });
	if (result.error) throw result.error;
	return result.status;
}

function runNpmScript(name) {
	console.log(`▸ npm run ${name}`);
	const result = spawnSync('npm', ['run', name], {
		cwd: ROOT,
		stdio: 'inherit',
	});
	if (result.error) throw result.error;
	if (result.status !== 0) {
		throw new Error(`npm run ${name} failed with exit code ${result.status}`);
	}
}

function parseVersion(version) {
	const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
	if (!match) throw new Error(`Unsupported package version: ${version}`);
	return match.slice(1).map(Number);
}

function bumpVersion(version, bump) {
	const [major, minor, patch] = parseVersion(version);
	if (bump === 'major') return `${major + 1}.0.0`;
	if (bump === 'minor') return `${major}.${minor + 1}.0`;
	return `${major}.${minor}.${patch + 1}`;
}

async function promptBump(currentVersion) {
	const options = {
		patch: bumpVersion(currentVersion, 'patch'),
		minor: bumpVersion(currentVersion, 'minor'),
		major: bumpVersion(currentVersion, 'major'),
	};
	const rl = createInterface({ input: process.stdin, output: process.stdout });

	try {
		console.log(`Current version: v${currentVersion}`);
		console.log(`  patch -> v${options.patch}`);
		console.log(`  minor -> v${options.minor}`);
		console.log(`  major -> v${options.major}`);

		while (true) {
			const answer = (await rl.question('Bump type (patch/minor/major): '))
				.trim()
				.toLowerCase();
			if (Object.hasOwn(options, answer)) {
				return { bump: answer, version: options[answer] };
			}
			console.log('Please enter patch, minor, or major.');
		}
	} finally {
		rl.close();
	}
}

function wrapText(text, width = 80) {
	const words = text.split(/\s+/).filter(Boolean);
	const lines = [];
	let line = '';

	for (const word of words) {
		if (!line) {
			line = word;
		} else if (line.length + 1 + word.length <= width) {
			line += ` ${word}`;
		} else {
			lines.push(line);
			line = word;
		}
	}

	if (line) lines.push(line);
	return lines.join('\n');
}

function buildReleaseNotes(previousMain, developHead) {
	const output = runGit([
		'log',
		'--reverse',
		'--format=%s',
		`${previousMain}..${developHead}`,
	]);
	const subjects = output
		.split('\n')
		.map((subject) => subject.trim())
		.filter(Boolean);
	const grouped = new Map();

	for (const subject of subjects) {
		const match = /^([a-z]+)(?:\(([^)]*)\))?!?:\s*(.+)$/.exec(subject);
		const type = match ? match[1] : 'other';
		const scope = match?.[2];
		const description = match
			? scope
				? `${scope}: ${match[3]}`
				: match[3]
			: subject;
		const label = TYPE_LABELS[type] ?? 'Other changes';
		const items = grouped.get(label) ?? [];
		items.push(description.replace(/[.;]+$/, ''));
		grouped.set(label, items);
	}

	const paragraphs = [];
	const labels = [...Object.values(TYPE_LABELS), 'Other changes'];

	for (const label of labels) {
		const items = grouped.get(label);
		if (!items?.length) continue;
		paragraphs.push(wrapText(`${label}: ${items.join('; ')}.`));
	}

	return paragraphs.join('\n\n');
}

function openEditor(file) {
	const editorResult = spawnSync('git', ['var', 'GIT_EDITOR'], {
		cwd: ROOT,
		encoding: 'utf8',
	});
	const editor =
		editorResult.status === 0 && editorResult.stdout.trim()
			? editorResult.stdout.trim()
			: 'vi';
	const result = spawnSync(`${editor} ${JSON.stringify(file)}`, {
		cwd: ROOT,
		stdio: 'inherit',
		shell: true,
	});

	if (result.error) throw result.error;
	if (result.status !== 0) {
		throw new Error(
			`Editor exited with code ${result.status}; release aborted.`,
		);
	}
}

function validateNotes(notes) {
	if (!notes) throw new Error('Release notes are empty; release aborted.');

	const invalid = notes
		.split('\n')
		.map((line, index) => ({ line: index + 1, length: line.length }))
		.filter(({ length }) => length > 80);

	if (invalid.length > 0) {
		const detail = invalid
			.map(({ line, length }) => `line ${line} (${length} chars)`)
			.join(', ');
		throw new Error(
			`Release notes must wrap at 80 characters: ${detail}; release aborted.`,
		);
	}

	return notes;
}

function updatePackageVersions(version) {
	const packagePath = path.join(ROOT, 'package.json');
	const lockPath = path.join(ROOT, 'package-lock.json');
	const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));
	const lock = JSON.parse(readFileSync(lockPath, 'utf8'));

	pkg.version = version;
	lock.version = version;
	if (lock.packages?.['']) lock.packages[''].version = version;

	writeFileSync(packagePath, `${JSON.stringify(pkg, null, '\t')}\n`);
	writeFileSync(lockPath, `${JSON.stringify(lock, null, '\t')}\n`);
}

function restorePackageFiles() {
	spawnSync(
		'git',
		[
			'restore',
			'--source=HEAD',
			'--staged',
			'--worktree',
			'--',
			...PACKAGE_FILES,
		],
		{
			cwd: ROOT,
			stdio: 'ignore',
		},
	);
}

function prepareRepository() {
	const branch = runGit(['branch', '--show-current']);
	if (branch !== 'develop') {
		throw new Error(
			`Refusing: on '${branch || 'detached HEAD'}'; releases run from 'develop'.`,
		);
	}

	if (runGit(['status', '--porcelain'])) {
		throw new Error(
			'Refusing: working tree is not clean. Commit or stash first.',
		);
	}

	console.log('▸ Fetching origin');
	runGit(['fetch', 'origin', 'develop', 'main']);

	const head = runGit(['rev-parse', 'HEAD']);
	const originDevelop = runGit(['rev-parse', 'origin/develop']);
	if (head !== originDevelop) {
		if (
			gitExitCode([
				'merge-base',
				'--is-ancestor',
				'HEAD',
				'origin/develop',
			]) === 0
		) {
			throw new Error(
				"Refusing: local develop is behind origin/develop. Run 'git pull --ff-only' first.",
			);
		}
		if (
			gitExitCode([
				'merge-base',
				'--is-ancestor',
				'origin/develop',
				'HEAD',
			]) === 0
		) {
			throw new Error(
				'Refusing: local develop is ahead of origin/develop. Push first.',
			);
		}
		throw new Error(
			'Refusing: local develop has diverged from origin/develop.',
		);
	}

	let main = runGit(['rev-parse', 'main']);
	const originMain = runGit(['rev-parse', 'origin/main']);
	if (main !== originMain) {
		if (
			gitExitCode([
				'merge-base',
				'--is-ancestor',
				'main',
				'origin/main',
			]) !== 0
		) {
			throw new Error(
				'Refusing: local main has commits not on origin/main. Reconcile main first.',
			);
		}
		runGit(['branch', '-f', 'main', 'origin/main']);
		main = originMain;
		console.log('▸ Fast-forwarded local main to origin/main');
	}

	const diffStatus = gitExitCode(['diff', '--quiet', main, 'develop']);
	if (diffStatus === 0) {
		throw new Error(
			'Refusing: no changes between main and develop to release.',
		);
	}
	if (diffStatus !== 1) {
		throw new Error('Refusing: could not diff main and develop.');
	}

	return main;
}

async function main() {
	const mainSha = prepareRepository();
	const currentVersion = JSON.parse(
		readFileSync(path.join(ROOT, 'package.json'), 'utf8'),
	).version;

	for (const script of [
		'format:check',
		'lint',
		'docs:check',
		'answers:check',
		'build',
	]) {
		runNpmScript(script);
	}

	const choice = await promptBump(currentVersion);
	console.log(`▸ Preparing release v${choice.version}`);
	const draft = buildReleaseNotes('main', 'develop');
	const tempDir = mkdtempSync(path.join(tmpdir(), 'saturno-release-'));
	const notesPath = path.join(tempDir, 'message.txt');

	try {
		writeFileSync(notesPath, `${draft}\n`, 'utf8');
		console.log('▸ Opening release notes in editor');
		openEditor(notesPath);

		const notes = validateNotes(
			readFileSync(notesPath, 'utf8').replace(/\r\n/g, '\n').trim(),
		);
		const subject = `chore(release): v${choice.version}`;
		writeFileSync(notesPath, `${subject}\n\n${notes}\n`, 'utf8');

		updatePackageVersions(choice.version);
		runGit(['add', '--', ...PACKAGE_FILES]);
		const staged = runGit(['diff', '--cached', '--name-only'])
			.split('\n')
			.filter(Boolean)
			.sort();

		if (staged.join('\0') !== [...PACKAGE_FILES].sort().join('\0')) {
			restorePackageFiles();
			throw new Error(
				`Unexpected staged files: ${staged.join(', ') || 'none'}; release aborted.`,
			);
		}

		try {
			runGit(['commit', '--file', notesPath]);
		} catch (error) {
			restorePackageFiles();
			throw error;
		}

		const releaseSha = runGit(['rev-parse', 'HEAD']);
		runGit(['update-ref', 'refs/heads/main', releaseSha, mainSha]);

		console.log(`✓ Released v${choice.version}`);
		console.log(`  develop ${releaseSha.slice(0, 7)} ${subject}`);
		console.log(`  main    fast-forwarded to ${releaseSha.slice(0, 7)}`);
		console.log('');
		console.log('Next:');
		console.log('  git push origin develop main');
		console.log('Then on the VPS:');
		console.log('  git pull --ff-only');
		console.log('  npm run deploy');
	} finally {
		rmSync(tempDir, { recursive: true, force: true });
	}
}

main().catch((error) => {
	console.error(`✗ ${error.message}`);
	process.exitCode = 1;
});
