import { writeFileSync } from 'node:fs';
import {
	encodeTrailingSpaces,
	extractIdLabel,
	extractIndexMeta,
	extractPresetLabels,
	loadCatalog,
	PATHS,
	SECTIONS,
} from './copy-shared.mjs';

const en = loadCatalog(PATHS.en);
const es = loadCatalog(PATHS.es);

const enKeys = Object.keys(en);
const esKeys = Object.keys(es);
const onlyEn = enKeys.filter((key) => !(key in es));
const onlyEs = esKeys.filter((key) => !(key in en));
if (onlyEn.length || onlyEs.length) {
	console.warn('en/es key mismatch', { onlyEn, onlyEs });
}

for (const [key, value] of Object.entries(en)) {
	if (value.includes('\n') || value.includes('\r')) {
		throw new Error(`i18n value for "${key}" contains a newline`);
	}
}

const themes = extractIdLabel(PATHS.themes);
const palettes = extractIdLabel(PATHS.palettes);
const presets = extractPresetLabels(PATHS.presets);
const indexMeta = extractIndexMeta(PATHS.indexHtml);

const lines = [
	'# Website Copy Review',
	'',
	'This file contains every piece of copy on the site. Edit the text after',
	'the `EN:`, `ES:`, `Label:`, or `Value:` prefixes and keep everything else',
	'untouched (the `###` ids and the prefixes are how the changes are mapped',
	'back to the code).',
	'',
	'Rules:',
	'- `EN:` / `ES:` are the English and Spanish variants of the same message.',
	'- `␠` marks an intentional trailing space. Keep it if you reword the line.',
	'- Do not rename `###` ids. Add or remove nothing but text on value lines.',
	'- `index.*` and `Label:` entries are single-language (see the section notes).',
	'- When done, run `npm run copy:import` and then `npm run lint && npm run build`.',
	'',
	`## ${SECTIONS.i18n}`,
	'',
];

for (const key of enKeys) {
	lines.push(`### ${key}`);
	lines.push(`EN: ${encodeTrailingSpaces(en[key])}`);
	lines.push(`ES: ${encodeTrailingSpaces(es[key] ?? '')}`);
	lines.push('');
}

lines.push(`## ${SECTIONS.themes}`);
lines.push('');
lines.push('Single-language labels (not translated).');
lines.push('');
for (const { id, label } of themes) {
	lines.push(`### ${id}`);
	lines.push(`Label: ${label}`);
	lines.push('');
}

lines.push(`## ${SECTIONS.palettes}`);
lines.push('');
lines.push('Single-language labels (not translated).');
lines.push('');
for (const { id, label } of palettes) {
	lines.push(`### ${id}`);
	lines.push(`Label: ${label}`);
	lines.push('');
}

lines.push(`## ${SECTIONS.presets}`);
lines.push('');
lines.push('Single-language labels (not translated).');
lines.push('');
for (const { id, label } of presets) {
	lines.push(`### ${id}`);
	lines.push(`Label: ${label}`);
	lines.push('');
}

lines.push(`## ${SECTIONS.index}`);
lines.push('');
lines.push(
	'Static metadata in index.html. Currently Spanish only (the live page',
);
lines.push('title is set at runtime from the i18n `site.title`).');
lines.push('');
for (const { key, value } of indexMeta) {
	lines.push(`### ${key}`);
	lines.push(`Value: ${value}`);
	lines.push('');
}

writeFileSync(PATHS.markdown, `${lines.join('\n').trimEnd()}\n`);
console.log(`Wrote ${PATHS.markdown}`);
