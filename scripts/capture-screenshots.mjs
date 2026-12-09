import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { build, preview } from 'vite';

const ROOT_DIR = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUTPUT_DIR = path.join(ROOT_DIR, 'docs/screenshots');
const PREVIEW_PORT = 4173;
const BASE_URL = `http://localhost:${PREVIEW_PORT}`;

const SIZES = [
	{ name: 'mobile', viewport: { width: 390, height: 844 } },
	{ name: 'tablet', viewport: { width: 768, height: 1024 } },
	{ name: 'desktop', viewport: { width: 1440, height: 1000 } },
];

const THEMES = ['dark', 'light'];

const ROUTES = [
	{ name: 'home', path: '/', scrollable: true },
	{ name: 'about-me', path: '/about-me' },
	{ name: 'contact', path: '/contact' },
	{ name: 'services', path: '/services', scrollable: true },
	{ name: 'portfolio', path: '/portfolio', scrollable: true },
	{ name: 'wallpaper-editor', path: '/wallpaper-editor' },
];

function captureStyles(height) {
	return `
		.App {
			height: auto !important;
		}
		.Desktop {
			height: ${height}px !important;
			max-height: none !important;
			overflow: visible !important;
		}
		.Desktop__content {
			height: ${height}px !important;
			overflow: visible !important;
			scrollbar-gutter: auto !important;
		}
		.Desktop__wallpaper,
		.Desktop__wallpaper canvas {
			height: ${height}px !important;
		}
	`;
}

async function waitForPage(page) {
	await page.evaluate(() => document.fonts.ready.then(() => undefined));
	await page.evaluate(async () => {
		await Promise.all(
			Array.from(document.images, (image) =>
				image.decode().catch(() => undefined),
			),
		);
	});
	await page.waitForFunction(() => {
		const canvas = document.querySelector('.Desktop__wallpaper canvas');
		return (
			canvas instanceof HTMLCanvasElement &&
			canvas.width > 0 &&
			canvas.height > 0
		);
	});
	await page.waitForTimeout(300);
}

async function stretchScrollablePage(page) {
	const height = await page.evaluate(() => {
		const content = document.querySelector('.Desktop__content');
		if (!(content instanceof HTMLElement)) {
			throw new Error('Desktop content not found');
		}
		return Math.ceil(content.scrollHeight);
	});

	await page.addStyleTag({ content: captureStyles(height) });
	await page.evaluate(
		() =>
			new Promise((resolve) =>
				requestAnimationFrame(() => requestAnimationFrame(resolve)),
			),
	);
	await page.waitForTimeout(500);
}

async function captureRoute(page, route, size, theme) {
	const url = new URL(route.path, BASE_URL).href;
	await page.goto(url, { waitUntil: 'networkidle' });
	await waitForPage(page);

	if (route.scrollable) {
		await stretchScrollablePage(page);
	}

	const file = path.join(OUTPUT_DIR, `${size}-${theme}-${route.name}.jpg`);
	await page.screenshot({
		path: file,
		type: 'jpeg',
		quality: 90,
		fullPage: true,
	});
	console.log(`wrote ${path.relative(ROOT_DIR, file)}`);
}

async function main() {
	await mkdir(OUTPUT_DIR, { recursive: true });
	await build();

	const server = await preview({
		preview: { port: PREVIEW_PORT, strictPort: true },
	});

	let browser;

	try {
		browser = await chromium.launch({
			args: ['--enable-unsafe-swiftshader'],
		});

		for (const theme of THEMES) {
			const context = await browser.newContext({
				viewport: SIZES[0].viewport,
				deviceScaleFactor: 2,
				colorScheme: theme,
				reducedMotion: 'reduce',
			});

			await context.addInitScript(() => {
				let state = 0x9e3779b9;
				Math.random = () => {
					state = (state + 0x6d2b79f5) | 0;
					let value = Math.imul(state ^ (state >>> 15), 1 | state);
					value =
						(value + Math.imul(value ^ (value >>> 7), 61 | value)) ^
						value;
					return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
				};
			});

			const page = await context.newPage();

			for (const size of SIZES) {
				await page.setViewportSize(size.viewport);
				for (const route of ROUTES) {
					await captureRoute(page, route, size.name, theme);
				}
			}

			await context.close();
		}
	} finally {
		await browser?.close();
		await server.close();
	}
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
