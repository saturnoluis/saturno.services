import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadCatalog, PATHS } from './copy-shared.mjs';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const ANSWERS_SOURCE = path.join(
	ROOT,
	'src/views/MagicWindowView/components/MagicWindow/answers.ts',
);

function parseSource(source) {
	const countMatch = source.match(/const ANSWERS_PER_TONE = (\d+);/);
	const tonesMatch = source.match(/const TONES = \[([^\]]+)\](?: as const)?;/);
	if (!countMatch || !tonesMatch) {
		throw new Error('Could not parse ANSWERS_PER_TONE or TONES');
	}

	return {
		count: Number(countMatch[1]),
		tones: [...tonesMatch[1].matchAll(/'([^']+)'/g)].map((match) => match[1]),
	};
}

async function main() {
	const source = await readFile(ANSWERS_SOURCE, 'utf8');
	const { count, tones } = parseSource(source);
	const catalogs = [
		['en', loadCatalog(PATHS.en)],
		['es', loadCatalog(PATHS.es)],
	];
	const errors = [];

	for (const [locale, catalog] of catalogs) {
		const expectedKeys = new Set();
		const seenValues = new Map();

		for (const tone of tones) {
			for (let index = 1; index <= count; index += 1) {
				const key = `magicWindow.answers.${tone}.${index}`;
				expectedKeys.add(key);
				const value = catalog[key];
				if (typeof value !== 'string' || value.trim() === '') {
					errors.push(`${locale}: missing or empty ${key}`);
					continue;
				}
				if (seenValues.has(value)) {
					errors.push(
						`${locale}: duplicate answer "${value}" in ${seenValues.get(value)} and ${key}`,
					);
				}
				seenValues.set(value, key);
			}
		}

		const actualKeys = Object.keys(catalog).filter((key) =>
			key.startsWith('magicWindow.answers.'),
		);
		for (const key of actualKeys) {
			if (!expectedKeys.has(key)) {
				errors.push(`${locale}: unexpected ${key}`);
			}
		}
	}

	if (errors.length > 0) {
		console.error('Magic Window answer pools are invalid:');
		for (const error of errors) {
			console.error(`  ${error}`);
		}
		process.exitCode = 1;
		return;
	}

	console.log(
		`Magic Window answer pools are valid: ${count} ${tones.join('/')} answers per locale.`,
	);
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
