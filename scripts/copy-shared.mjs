import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const PATHS = {
	markdown: path.join(ROOT, 'copy-review.md'),
	en: path.join(ROOT, 'src/lib/i18n/en.ts'),
	es: path.join(ROOT, 'src/lib/i18n/es.ts'),
	themes: path.join(
		ROOT,
		'src/views/WallpaperEditorView/components/WallpaperTheme/themes.ts',
	),
	palettes: path.join(
		ROOT,
		'src/views/WallpaperEditorView/components/WallpaperColors/palettes.ts',
	),
	presets: path.join(ROOT, 'src/components/ShaderRenderer/lib/presets.ts'),
	indexHtml: path.join(ROOT, 'index.html'),
};

export const SECTIONS = {
	i18n: 'i18n',
	themes: 'Wallpaper themes',
	palettes: 'Color palettes',
	presets: 'Shader presets',
	index: 'Site metadata (index.html)',
};

export const INDEX_KEYS = [
	'index.title',
	'index.metaDescription',
	'index.ogTitle',
	'index.ogDescription',
];

export const TRAILING_SPACE = '\u2420';

export function encodeTrailingSpaces(value) {
	return value.replace(/ +$/g, (match) => TRAILING_SPACE.repeat(match.length));
}

export function decodeValue(raw) {
	return raw
		.trim()
		.replace(new RegExp(`${TRAILING_SPACE}+$`), (match) =>
			' '.repeat(match.length),
		);
}

export function escapeRegex(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function escapeHtml(value) {
	return value
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;');
}

export function tsString(value) {
	return JSON.stringify(value);
}

export function loadCatalog(filePath) {
	const source = readFileSync(filePath, 'utf8')
		.replace(/import type .*;\r?\n/, '')
		.replace(/export const \w+: MessageCatalog =/, 'return');
	// eslint-disable-next-line no-new-func
	return new Function(source)();
}

export function extractIdLabel(filePath) {
	const content = readFileSync(filePath, 'utf8');
	const entries = [];
	const re = /id:\s*'([^']+)',[\s\S]*?label:\s*'([^']*)'/g;
	let match;
	while ((match = re.exec(content))) {
		entries.push({ id: match[1], label: match[2] });
	}
	return entries;
}

export function extractPresetLabels(filePath) {
	const content = readFileSync(filePath, 'utf8');
	const block = content.match(
		/PRESET_LABELS: Record<PresetId, string> = \{([\s\S]*?)\};/,
	);
	if (!block) {
		throw new Error(`PRESET_LABELS block not found in ${filePath}`);
	}
	const entries = [];
	const re = /^\t([a-z]+): '([^']*)',$/gm;
	let match;
	while ((match = re.exec(block[1]))) {
		entries.push({ id: match[1], label: match[2] });
	}
	return entries;
}

export function extractIndexMeta(filePath) {
	const content = readFileSync(filePath, 'utf8');
	const grab = (re) => {
		const match = content.match(re);
		if (!match) {
			throw new Error(`Metadata not found in ${filePath}`);
		}
		return match[1];
	};
	return [
		{ key: 'index.title', value: grab(/<title>([\s\S]*?)<\/title>/) },
		{
			key: 'index.metaDescription',
			value: grab(/name="description"\s+content="([^"]*)"/),
		},
		{
			key: 'index.ogTitle',
			value: grab(/property="og:title"\s+content="([^"]*)"/),
		},
		{
			key: 'index.ogDescription',
			value: grab(/property="og:description"\s+content="([^"]*)"/),
		},
	];
}

export function readBlankBefore(filePath) {
	const lines = readFileSync(filePath, 'utf8').split(/\r?\n/);
	const result = new Set();
	for (let i = 1; i < lines.length; i++) {
		const match = lines[i].match(/^\t'([^']+)':/);
		if (match && lines[i - 1].trim() === '') {
			result.add(match[1]);
		}
	}
	return result;
}

export function assertSingleLineLabel(label) {
	if (/['\\\r\n]/.test(label)) {
		throw new Error(
			`Label must be a single line without quotes or backslashes: "${label}"`,
		);
	}
}
