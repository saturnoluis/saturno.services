import * as THREE from 'three';

export const ANSWER_TEXTURE_WIDTH = 1024;
export const ANSWER_TEXTURE_HEIGHT = 640;
export const ANSWER_TEXTURE_ASPECT = ANSWER_TEXTURE_WIDTH / ANSWER_TEXTURE_HEIGHT;

const MAX_TEXT_WIDTH = ANSWER_TEXTURE_WIDTH * 0.82;
const MAX_TEXT_HEIGHT = ANSWER_TEXTURE_HEIGHT * 0.78;
const MIN_FONT_SIZE = 48;
const LINE_HEIGHT_RATIO = 0.95;

function wrapLines(
	context: CanvasRenderingContext2D,
	text: string,
	maxWidth: number,
): string[] {
	const words = text.split(/\s+/).filter(Boolean);
	const lines: string[] = [];
	let line = '';

	for (const word of words) {
		const candidate = line ? `${line} ${word}` : word;
		if (line && context.measureText(candidate).width > maxWidth) {
			lines.push(line);
			line = word;
		} else {
			line = candidate;
		}
	}

	if (line) {
		lines.push(line);
	}

	return lines.length > 0 ? lines : [''];
}

export function createAnswerTexture(
	text: string,
	ink: string,
	glow: string,
	fontReady: boolean,
): THREE.CanvasTexture {
	const canvas = document.createElement('canvas');
	canvas.width = ANSWER_TEXTURE_WIDTH;
	canvas.height = ANSWER_TEXTURE_HEIGHT;
	const context = canvas.getContext('2d');

	if (!context) {
		return new THREE.CanvasTexture(canvas);
	}

	const upperText = text.toUpperCase();
	const fontFamily = fontReady
		? 'VT323, system-ui, sans-serif'
		: 'system-ui, sans-serif';
	let fontSize = Math.round(ANSWER_TEXTURE_HEIGHT * 0.36);
	let lines: string[] = [];

	for (; fontSize >= MIN_FONT_SIZE; fontSize -= 6) {
		context.font = `400 ${fontSize}px ${fontFamily}`;
		lines = wrapLines(context, upperText, MAX_TEXT_WIDTH);
		const widestLine = Math.max(
			...lines.map((line) => context.measureText(line).width),
		);
		const totalHeight = lines.length * fontSize * LINE_HEIGHT_RATIO;
		if (widestLine <= MAX_TEXT_WIDTH && totalHeight <= MAX_TEXT_HEIGHT) {
			break;
		}
	}

	const lineHeight = fontSize * LINE_HEIGHT_RATIO;
	const totalHeight = lineHeight * lines.length;
	const centerX = ANSWER_TEXTURE_WIDTH / 2;
	const startY = ANSWER_TEXTURE_HEIGHT / 2 - totalHeight / 2 + lineHeight / 2;

	context.textAlign = 'center';
	context.textBaseline = 'middle';

	lines.forEach((line, index) => {
		const y = startY + index * lineHeight;

		context.save();
		context.globalAlpha = 0.85;
		context.shadowColor = glow;
		context.shadowBlur = fontSize * 0.45;
		context.fillStyle = glow;
		context.fillText(line, centerX, y);
		context.restore();

		context.save();
		context.globalAlpha = 0.95;
		context.shadowColor = glow;
		context.shadowBlur = fontSize * 0.16;
		context.fillStyle = glow;
		context.fillText(line, centerX, y);
		context.restore();

		context.save();
		context.shadowColor = glow;
		context.shadowBlur = fontSize * 0.1;
		context.fillStyle = ink;
		context.fillText(line, centerX, y);
		context.restore();
	});

	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.NoColorSpace;
	texture.minFilter = THREE.LinearMipmapLinearFilter;
	texture.magFilter = THREE.LinearFilter;
	texture.generateMipmaps = true;
	texture.anisotropy = 4;
	texture.needsUpdate = true;
	return texture;
}
