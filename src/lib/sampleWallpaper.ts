import type { PresetId, ShaderUniforms } from '@/components/ShaderRenderer';
import {
	createWallpaperRenderer,
	deleteWallpaperRenderer,
	drawWallpaperFrame,
} from '@/components/ShaderRenderer/lib/render.ts';
import { relativeLuminance } from '@/lib/color.ts';

export interface SampleWallpaperRegionOptions {
	preset: PresetId;
	uniforms: ShaderUniforms;
	aspect: number;
}

const SAMPLE_HEIGHT = 160;
const REGION_X_MIN = 0.3;
const REGION_X_MAX = 0.7;
const REGION_Y_FROM_TOP = 0.25;

export function sampleWallpaperRegion({
	preset,
	uniforms,
	aspect,
}: SampleWallpaperRegionOptions): number | null {
	if (typeof document === 'undefined') {
		return null;
	}

	const height = SAMPLE_HEIGHT;
	const width = Math.max(1, Math.round(height * aspect));

	const canvas = document.createElement('canvas');
	const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true });
	if (!gl) {
		return null;
	}

	const renderer = createWallpaperRenderer(gl, preset);
	try {
		drawWallpaperFrame(renderer, canvas, {
			uniforms,
			time: 0,
			width,
			height,
		});

		const x0 = Math.floor(width * REGION_X_MIN);
		const x1 = Math.ceil(width * REGION_X_MAX);
		const y0 = Math.floor(height * (1 - REGION_Y_FROM_TOP));
		const y1 = height;
		const regionWidth = x1 - x0;
		const regionHeight = y1 - y0;

		const pixels = new Uint8Array(regionWidth * regionHeight * 4);
		gl.readPixels(
			x0,
			y0,
			regionWidth,
			regionHeight,
			gl.RGBA,
			gl.UNSIGNED_BYTE,
			pixels,
		);

		let sum = 0;
		const count = regionWidth * regionHeight;
		for (let i = 0; i < count; i++) {
			const offset = i * 4;
			sum += relativeLuminance([
				pixels[offset] / 255,
				pixels[offset + 1] / 255,
				pixels[offset + 2] / 255,
			]);
		}
		return sum / count;
	} finally {
		deleteWallpaperRenderer(renderer);
		gl.getExtension('WEBGL_lose_context')?.loseContext();
	}
}
