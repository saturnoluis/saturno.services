import { useLayoutEffect, useState } from 'react';
import { sampleWallpaperRegion } from '@/lib/sampleWallpaper.ts';
import { useWallpaper } from '@/state/Wallpaper';

export type HeadingInk =
	'var(--color-heading-ink-light)' | 'var(--color-heading-ink-dark)';

const LIGHT_INK: HeadingInk = 'var(--color-heading-ink-light)';
const DARK_INK: HeadingInk = 'var(--color-heading-ink-dark)';
const LUMINANCE_THRESHOLD = 0.179;
const RESIZE_DEBOUNCE_MS = 150;

export function useWallpaperHeadingColor(): HeadingInk {
	const { preset, uniforms } = useWallpaper();
	const [ink, setInk] = useState<HeadingInk>(LIGHT_INK);

	useLayoutEffect(() => {
		let cancelled = false;
		let resizeTimer: number | undefined;

		const sample = () => {
			const aspect =
				window.innerWidth > 0 && window.innerHeight > 0
					? window.innerWidth / window.innerHeight
					: 1;
			const luminance = sampleWallpaperRegion({ preset, uniforms, aspect });
			if (!cancelled && luminance !== null) {
				setInk(luminance > LUMINANCE_THRESHOLD ? DARK_INK : LIGHT_INK);
			}
		};

		sample();

		const onResize = () => {
			window.clearTimeout(resizeTimer);
			resizeTimer = window.setTimeout(sample, RESIZE_DEBOUNCE_MS);
		};
		window.addEventListener('resize', onResize);

		return () => {
			cancelled = true;
			window.clearTimeout(resizeTimer);
			window.removeEventListener('resize', onResize);
		};
	}, [preset, uniforms]);

	return ink;
}
