import { oklchToSrgb, srgbToHex, srgbToOklch, type Srgb } from '@/lib/color';

export interface MagicWindowPalette {
	ink: string;
	glow: string;
	mote: string;
	moteSecondary: string;
	hazePrimary: string;
	hazeSecondary: string;
}

export function deriveMagicWindowPalette(
	seed1: Srgb,
	seed3: Srgb,
): MagicWindowPalette {
	const hue = srgbToOklch(seed1).h;
	const secondaryHue = srgbToOklch(seed3).h;

	return {
		ink: srgbToHex(oklchToSrgb(0.96, 0.03, hue)),
		glow: srgbToHex(oklchToSrgb(0.56, 0.16, hue)),
		mote: srgbToHex(oklchToSrgb(0.84, 0.1, hue)),
		moteSecondary: srgbToHex(oklchToSrgb(0.72, 0.11, secondaryHue)),
		hazePrimary: srgbToHex(oklchToSrgb(0.34, 0.12, hue)),
		hazeSecondary: srgbToHex(oklchToSrgb(0.3, 0.1, secondaryHue)),
	};
}
