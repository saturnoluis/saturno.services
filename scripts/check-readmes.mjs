import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const TARGETS = ['src/components', 'src/views'];

async function main() {
	const missing = [];

	for (const target of TARGETS) {
		const root = path.join(ROOT, target);
		const entries = await readdir(root, { withFileTypes: true });

		for (const entry of entries) {
			if (!entry.isDirectory()) continue;

			const readme = path.join(root, entry.name, 'README.md');
			try {
				const content = await readFile(readme, 'utf8');
				if (!content.trim()) {
					missing.push(`${path.relative(ROOT, readme)} (empty)`);
				}
			} catch {
				missing.push(path.relative(ROOT, readme));
			}
		}
	}

	if (missing.length > 0) {
		console.error('Missing or empty README files:');
		for (const file of missing) {
			console.error(`  ${file}`);
		}
		process.exitCode = 1;
		return;
	}

	console.log('All component and view README files are present.');
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
