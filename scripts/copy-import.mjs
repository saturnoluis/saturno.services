import { readFileSync, writeFileSync } from 'node:fs';
import {
	assertSingleLineLabel,
	decodeValue,
	escapeHtml,
	escapeRegex,
	extractIdLabel,
	extractPresetLabels,
	loadCatalog,
	PATHS,
	readBlankBefore,
	SECTIONS,
	tsString,
} from './copy-shared.mjs';

function parseMarkdown(text) {
	const sections = {};
	let section = null;
	let key = null;
	for (const line of text.split(/\r?\n/)) {
		if (line.startsWith('## ')) {
			section = line.slice(3).trim();
			sections[section] = {};
			key = null;
			continue;
		}
		if (line.startsWith('### ')) {
			if (!section) {
				throw new Error(`Entry found before any section: "${line}"`);
			}
			key = line.slice(4).trim();
			sections[section][key] = {};
			continue;
		}
		if (section && key) {
			const match = line.match(/^(EN|ES|Label|Value):\s?(.*)$/);
			if (match) {
				sections[section][key][match[1]] = match[2];
			}
		}
	}
	return sections;
}

function warnKeyDiff(original, updated, label) {
	const originalKeys = new Set(Object.keys(original));
	const updatedKeys = new Set(Object.keys(updated));
	for (const key of updatedKeys) {
		if (!originalKeys.has(key)) {
			console.warn(`${label}: new key "${key}"`);
		}
	}
	for (const key of originalKeys) {
		if (!updatedKeys.has(key)) {
			console.warn(`${label}: removed key "${key}"`);
		}
	}
}

function writeCatalog(filePath, exportName, catalog, blankBefore) {
	const entries = Object.entries(catalog).map(([key, value]) => {
		const line = `\t${tsString(key)}: ${tsString(value)},`;
		return blankBefore.has(key) ? `\n${line}` : line;
	});
	const content = `import type { MessageCatalog } from './catalog.ts';

export const ${exportName}: MessageCatalog = {
${entries.join('\n')}
};
`;
	writeFileSync(filePath, content);
}

function replaceLabelsInFile(filePath, section) {
	const content = readFileSync(filePath, 'utf8');
	const entries = extractIdLabel(filePath);
	let result = content;
	for (const { id } of entries) {
		const label = section?.[id]?.Label;
		if (label === undefined) {
			throw new Error(`Missing "Label" for "${id}" in ${filePath}`);
		}
		assertSingleLineLabel(label);
		const re = new RegExp(
			`(id: '${escapeRegex(id)}',[\\s\\S]*?label: ')([^']*)(')`,
		);
		if (!re.test(result)) {
			throw new Error(`Could not find label for "${id}" in ${filePath}`);
		}
		result = result.replace(re, (match, prefix, old, suffix) => {
			return prefix + label.trim() + suffix;
		});
	}
	writeFileSync(filePath, result);
}

function replacePresetLabels(filePath, section) {
	const content = readFileSync(filePath, 'utf8');
	const presets = extractPresetLabels(filePath);
	const body = presets
		.map(({ id }) => {
			const label = section?.[id]?.Label;
			if (label === undefined) {
				throw new Error(`Missing "Label" for preset "${id}"`);
			}
			assertSingleLineLabel(label);
			return `\t${id}: '${label.trim()}',`;
		})
		.join('\n');
	const result = content.replace(
		/PRESET_LABELS: Record<PresetId, string> = \{[\s\S]*?\};/,
		`PRESET_LABELS: Record<PresetId, string> = {\n${body}\n};`,
	);
	writeFileSync(filePath, result);
}

function replaceIndexMeta(filePath, section) {
	let content = readFileSync(filePath, 'utf8');
	const set = (re, key) => {
		const value = section?.[key]?.Value;
		if (value === undefined) {
			throw new Error(`Missing "Value" for "${key}"`);
		}
		if (!re.test(content)) {
			throw new Error(`Could not find "${key}" in ${filePath}`);
		}
		content = content.replace(re, (match, prefix, old, suffix) => {
			return prefix + escapeHtml(value.trim()) + suffix;
		});
	};
	set(/(<title>)([\s\S]*?)(<\/title>)/, 'index.title');
	set(/(name="description"\s+content=")([^"]*)(")/, 'index.metaDescription');
	set(/(property="og:title"\s+content=")([^"]*)(")/, 'index.ogTitle');
	set(
		/(property="og:description"\s+content=")([^"]*)(")/,
		'index.ogDescription',
	);
	writeFileSync(filePath, content);
}

const markdown = readFileSync(PATHS.markdown, 'utf8');
const sections = parseMarkdown(markdown);

const i18n = sections[SECTIONS.i18n] ?? {};
const en = {};
const es = {};
for (const [key, fields] of Object.entries(i18n)) {
	if (fields.EN === undefined || fields.ES === undefined) {
		throw new Error(`i18n entry "${key}" is missing EN or ES`);
	}
	en[key] = decodeValue(fields.EN);
	es[key] = decodeValue(fields.ES);
}

warnKeyDiff(loadCatalog(PATHS.en), en, 'i18n en');
warnKeyDiff(loadCatalog(PATHS.es), es, 'i18n es');

writeCatalog(PATHS.en, 'en', en, readBlankBefore(PATHS.en));
writeCatalog(PATHS.es, 'es', es, readBlankBefore(PATHS.es));
replaceLabelsInFile(PATHS.themes, sections[SECTIONS.themes] ?? {});
replaceLabelsInFile(PATHS.palettes, sections[SECTIONS.palettes] ?? {});
replacePresetLabels(PATHS.presets, sections[SECTIONS.presets] ?? {});
replaceIndexMeta(PATHS.indexHtml, sections[SECTIONS.index] ?? {});

const prettier = await import('prettier');
for (const file of [
	PATHS.en,
	PATHS.es,
	PATHS.themes,
	PATHS.palettes,
	PATHS.presets,
	PATHS.indexHtml,
]) {
	const config = await prettier.resolveConfig(file);
	const content = readFileSync(file, 'utf8');
	const formatted = await prettier.format(content, {
		...config,
		filepath: file,
	});
	if (formatted !== content) {
		writeFileSync(file, formatted);
	}
}

console.log('Copy imported. Run `npm run lint && npm run build`.');
