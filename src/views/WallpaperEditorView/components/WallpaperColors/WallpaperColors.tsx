import type { ChangeEvent } from 'react';
import Select from '@/components/Select';
import Button from '@/components/Button';
import ColorInput from '@/components/ColorInput';
import { hexToSrgb, srgbEquals, srgbToHex } from '@/lib/color.ts';
import { useI18n } from '@/state/I18n';
import { useWallpaper } from '@/state/Wallpaper';
import { COLOR_PALETTES } from './palettes.ts';
import './WallpaperColors.css';

type ColorKey = 'uColor1' | 'uColor2' | 'uColor3' | 'uColor4';

const COLOR_KEYS: ColorKey[] = ['uColor1', 'uColor2', 'uColor3', 'uColor4'];

const CUSTOM_ID = 'custom';

interface WallpaperColorsProps {
	label?: string;
}

export default function WallpaperColors({ label }: WallpaperColorsProps) {
	const { uniforms, setUniform } = useWallpaper();
	const { t } = useI18n();

	const selectedId =
		COLOR_PALETTES.find((palette) =>
			palette.colors.every((hex, index) =>
				srgbEquals(uniforms[COLOR_KEYS[index]], hexToSrgb(hex)),
			),
		)?.id ?? CUSTOM_ID;

	const onChange = (event: ChangeEvent<HTMLSelectElement>) => {
		const palette = COLOR_PALETTES.find((p) => p.id === event.target.value);
		if (!palette) {
			return;
		}
		palette.colors.forEach((hex, index) =>
			setUniform(COLOR_KEYS[index], hexToSrgb(hex)),
		);
	};

	const reverseColors = () => {
		const reversed = COLOR_KEYS.map((key) => uniforms[key]).reverse();
		COLOR_KEYS.forEach((key, index) => setUniform(key, reversed[index]));
	};

	return (
		<div className='WallpaperColors'>
			{label !== undefined && (
				<span className='WallpaperColors__label'>{label}</span>
			)}
			<div className='WallpaperColors__controls'>
				<Select
					value={selectedId}
					onChange={onChange}
					aria-label={t('editor.palette')}
				>
					{COLOR_PALETTES.map((palette) => (
						<option key={palette.id} value={palette.id}>
							{palette.label}
						</option>
					))}
					<option key={CUSTOM_ID} value={CUSTOM_ID}>
						{t('editor.custom')}
					</option>
				</Select>
				<Button
					onClick={reverseColors}
					aria-label={t('editor.reverseColors')}
				>
					↔
				</Button>
			</div>
			<div className='WallpaperColors__row'>
				{COLOR_KEYS.map((key, index) => (
					<ColorInput
						key={key}
						aria-label={t(`editor.color${index + 1}`)}
						value={srgbToHex(uniforms[key])}
						onChange={(event) =>
							setUniform(key, hexToSrgb(event.target.value))
						}
					/>
				))}
			</div>
		</div>
	);
}
