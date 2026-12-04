import type { ReactNode, SVGProps } from 'react';
import './Icon.css';

export type IconName =
	| 'envelope'
	| 'github'
	| 'instagram'
	| 'linkedin'
	| 'handshake'
	| 'code-block'
	| 'robot'
	| 'cog'
	| 'email-me'
	| 'message-me'
	| 'lights-off'
	| 'lights-on'
	| 'sparkles'
	| 'star';

const ICONS: Record<IconName, ReactNode> = {
	envelope: (
		<>
			<polygon points='21 4 21 5 20 5 20 6 19 6 19 7 18 7 18 8 17 8 17 9 16 9 16 10 15 10 15 11 14 11 14 12 13 12 13 13 11 13 11 12 10 12 10 11 9 11 9 10 8 10 8 9 7 9 7 8 6 8 6 7 5 7 5 6 4 6 4 5 3 5 3 4 21 4' />
			<polygon points='23 5 23 19 22 19 22 20 2 20 2 19 1 19 1 5 3 5 3 6 4 6 4 7 5 7 5 8 6 8 6 9 7 9 7 10 8 10 8 11 9 11 9 12 10 12 10 13 11 13 11 14 13 14 13 13 14 13 14 12 15 12 15 11 16 11 16 10 17 10 17 9 18 9 18 8 19 8 19 7 20 7 20 6 21 6 21 5 23 5' />
		</>
	),
	github: (
		<polygon points='23 9 23 15 22 15 22 17 21 17 21 19 20 19 20 20 19 20 19 21 18 21 18 22 16 22 16 23 15 23 15 18 14 18 14 17 15 17 15 16 17 16 17 15 18 15 18 14 19 14 19 9 18 9 18 6 16 6 16 7 15 7 15 8 14 8 14 7 10 7 10 8 9 8 9 7 8 7 8 6 6 6 6 9 5 9 5 14 6 14 6 15 7 15 7 16 9 16 9 18 7 18 7 17 6 17 6 16 4 16 4 17 5 17 5 19 6 19 6 20 9 20 9 23 8 23 8 22 6 22 6 21 5 21 5 20 4 20 4 19 3 19 3 17 2 17 2 15 1 15 1 9 2 9 2 7 3 7 3 5 4 5 4 4 5 4 5 3 7 3 7 2 9 2 9 1 15 1 15 2 17 2 17 3 19 3 19 4 20 4 20 5 21 5 21 7 22 7 22 9 23 9' />
	),
	instagram: (
		<>
			<path d='m17,9v-1h-1v-1h-1v-1h-6v1h-1v1h-1v1h-1v6h1v1h1v1h1v1h6v-1h1v-1h1v-1h1v-6h-1Zm-1,5h-1v1h-1v1h-4v-1h-1v-1h-1v-4h1v-1h1v-1h4v1h1v1h1v4Z' />
			<path d='m22,5v-2h-1v-1h-2v-1H5v1h-2v1h-1v2h-1v14h1v2h1v1h2v1h14v-1h2v-1h1v-2h1V5h-1Zm-1,14h-1v1h-1v1H5v-1h-1v-1h-1V5h1v-1h1v-1h14v1h1v1h1v14Z' />
			<rect x='17' y='5' width='2' height='2' />
		</>
	),
	linkedin: (
		<path d='m22,2v-1H2v1h-1v20h1v1h20v-1h1V2h-1Zm-9,10v8h-3v-11h3v1h1v-1h4v1h1v10h-3v-8h-3Zm-9-4v-3h3v3h-3Zm3,1v11h-3v-11h3Z' />
	),
	handshake: (
		<>
			<polygon points='6 12 7 12 7 13 12 13 12 12 14 12 14 13 15 13 15 14 16 14 16 15 17 15 17 16 18 16 18 19 17 19 17 18 16 18 16 17 15 17 15 16 14 16 14 15 13 15 13 16 14 16 14 17 15 17 15 18 16 18 16 19 17 19 17 20 16 20 16 21 15 21 15 20 14 20 14 19 13 19 13 18 12 18 12 17 11 17 11 16 10 16 10 17 11 17 11 18 12 18 12 19 13 19 13 20 14 20 14 21 11 21 11 20 10 20 10 19 9 19 9 18 8 18 8 19 9 19 9 20 10 20 10 21 7 21 7 20 6 20 6 19 5 19 5 18 4 18 4 17 3 17 3 16 2 16 2 15 1 15 1 4 2 4 2 5 4 5 4 6 6 6 6 5 9 5 9 7 8 7 8 8 7 8 7 9 6 9 6 12' />
			<polygon points='23 4 23 15 22 15 22 16 21 16 21 17 20 17 20 16 19 16 19 15 18 15 18 14 17 14 17 13 16 13 16 12 15 12 15 11 14 11 14 10 12 10 12 11 11 11 11 12 7 12 7 10 8 10 8 9 9 9 9 8 10 8 10 7 11 7 11 6 12 6 12 5 17 5 17 6 20 6 20 5 22 5 22 4 23 4' />
		</>
	),
	'code-block': (
		<>
			<polygon points='18 4 18 7 17 7 17 8 16 8 16 9 15 9 15 10 13 10 13 8 14 8 14 7 15 7 15 6 16 6 16 5 15 5 15 4 14 4 14 3 13 3 13 1 15 1 15 2 16 2 16 3 17 3 17 4 18 4' />
			<polygon points='12 1 12 3 11 3 11 5 10 5 10 8 9 8 9 10 7 10 7 8 8 8 8 6 9 6 9 3 10 3 10 1 12 1' />
			<polygon points='2 7 1 7 1 4 2 4 2 3 3 3 3 2 4 2 4 1 6 1 6 3 5 3 5 4 4 4 4 5 3 5 3 6 4 6 4 7 5 7 5 8 6 8 6 10 4 10 4 9 3 9 3 8 2 8 2 7' />
			<polygon points='23 5 23 22 22 22 22 23 2 23 2 22 1 22 1 9 2 9 2 10 3 10 3 11 4 11 4 20 20 20 20 7 19 7 19 4 22 4 22 5 23 5' />
		</>
	),
	robot: (
		<>
			<rect x='14' y='15' width='3' height='1' />
			<rect x='11' y='15' width='2' height='1' />
			<rect x='7' y='15' width='3' height='1' />
			<path d='m19,7h-1v-1h-5v-3h-2v3h-5v1h-1v1h-1v10h1v1h1v1h12v-1h1v-1h1v-10h-1v-1Zm-2,10v1H7v-1h-1v-8h1v-1h10v1h1v8h-1Z' />
			<polygon points='23 11 23 16 22 16 22 17 21 17 21 10 22 10 22 11 23 11' />
			<polygon points='2 10 3 10 3 17 2 17 2 16 1 16 1 11 2 11 2 10' />
			<rect x='14' y='10' width='3' height='3' />
			<rect x='7' y='10' width='3' height='3' />
		</>
	),
	cog: (
		<path d='m21,10v-1h-1v-2h1v-2h-1v-1h-1v-1h-2v1h-2v-1h-1V1h-4v2h-1v1h-2v-1h-2v1h-1v1h-1v2h1v2h-1v1H1v4h2v1h1v2h-1v2h1v1h1v1h2v-1h2v1h1v2h4v-2h1v-1h2v1h2v-1h1v-1h1v-2h-1v-2h1v-1h2v-4h-2Zm-11,0v-1h4v1h1v4h-1v1h-4v-1h-1v-4h1Z' />
	),
	'email-me': (
		<path d='m21,5v-1H3v1H1v14h1v1h20v-1h1V5h-2Zm-11,7v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h14v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-2v-1h-1Zm-6-5v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h2v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v-1h1v11H3V7h1Z' />
	),
	'message-me': (
		<>
			<path d='m22,8v-2h-1v-1h-1v-1h-2v-1h-3v-1h-6v1h-3v1h-2v1h-1v1h-1v2h-1v6h1v2h1v2h-1v1h-1v2h5v-1h1v-1h2v1h6v-1h3v-1h2v-1h1v-1h1v-2h1v-6h-1Zm-2,6v2h-2v1h-3v1h-6v-1h-2v1h-1v1h-2v-1h1v-2h-1v-2h-1v-6h1v-2h2v-1h3v-1h6v1h3v1h2v2h1v6h-1Z' />
			<polygon points='10 14 9 14 9 13 8 13 8 12 7 12 7 10 8 10 8 9 9 9 9 10 10 10 10 11 12 11 12 10 13 10 13 9 14 9 14 8 15 8 15 7 16 7 16 8 17 8 17 10 16 10 16 11 15 11 15 12 14 12 14 13 13 13 13 14 12 14 12 15 10 15' />
		</>
	),
	'lights-off': (
		<>
			<polygon points='14 21 14 22 13 22 13 23 11 23 11 22 10 22 10 21 14 21' />
			<rect x='11' y='4' width='2' height='1' />
			<rect x='10' y='5' width='1' height='1' />
			<path d='m19,7v-2h-1v-1h-1v-1h-1v-1h-2v-1h-4v1h-2v1h-1v1h-1v1h-1v2h-1v4h1v2h1v1h1v1h1v1h1v4h6v-4h1v-1h1v-1h1v-1h1v-2h1v-4h-1Zm-1,4h-1v2h-1v1h-1v1h-1v1h-4v-1h-1v-1h-1v-1h-1v-2h-1v-4h1v-2h1v-1h2v-1h4v1h2v1h1v2h1v4Z' />
			<rect x='9' y='6' width='1' height='1' />
			<rect x='8' y='7' width='1' height='2' />
		</>
	),
	'lights-on': (
		<>
			<rect x='2' y='1' width='1' height='1' />
			<rect x='3' y='2' width='1' height='1' />
			<rect x='4' y='3' width='1' height='1' />
			<rect x='1' y='16' width='1' height='1' />
			<rect x='2' y='15' width='1' height='1' />
			<rect x='3' y='14' width='1' height='1' />
			<rect x='22' y='16' width='1' height='1' />
			<rect x='21' y='15' width='1' height='1' />
			<rect x='20' y='14' width='1' height='1' />
			<rect x='21' y='1' width='1' height='1' />
			<rect x='20' y='2' width='1' height='1' />
			<rect x='19' y='3' width='1' height='1' />
			<rect x='1' y='8' width='2' height='1' />
			<polygon points='15 18 15 21 14 21 14 22 13 22 13 23 11 23 11 22 10 22 10 21 9 21 9 18 15 18' />
			<path d='m19,5h-1v-1h-1v-1h-1v-1h-2v-1h-4v1h-2v1h-1v1h-1v1h-1v2h-1v4h1v2h1v1h1v1h1v1h1v1h6v-1h1v-1h1v-1h1v-1h1v-2h1v-4h-1v-2Zm-12,2h1v-1h1v-1h1v-1h3v1h-3v1h-1v1h-1v2h-1v-2Z' />
			<rect x='21' y='8' width='2' height='1' />
		</>
	),
	sparkles: (
		<>
			<polygon points='23 18 23 20 21 20 21 21 20 21 20 23 18 23 18 21 17 21 17 20 15 20 15 18 17 18 17 17 18 17 18 15 20 15 20 17 21 17 21 18 23 18' />
			<polygon points='23 4 23 6 21 6 21 7 20 7 20 9 18 9 18 7 17 7 17 6 15 6 15 4 17 4 17 3 18 3 18 1 20 1 20 3 21 3 21 4 23 4' />
			<polygon points='17 11 17 13 15 13 15 14 13 14 13 15 12 15 12 16 11 16 11 18 10 18 10 20 8 20 8 18 7 18 7 16 6 16 6 15 5 15 5 14 3 14 3 13 1 13 1 11 3 11 3 10 5 10 5 9 6 9 6 8 7 8 7 6 8 6 8 4 10 4 10 6 11 6 11 8 12 8 12 9 13 9 13 10 15 10 15 11 17 11' />
		</>
	),
	star: (
		<polygon points='23 8 23 10 22 10 22 11 21 11 21 12 20 12 20 13 19 13 19 14 18 14 18 19 19 19 19 23 17 23 17 22 15 22 15 21 13 21 13 20 11 20 11 21 9 21 9 22 7 22 7 23 5 23 5 19 6 19 6 14 5 14 5 13 4 13 4 12 3 12 3 11 2 11 2 10 1 10 1 8 8 8 8 6 9 6 9 4 10 4 10 2 11 2 11 1 13 1 13 2 14 2 14 4 15 4 15 6 16 6 16 8 23 8' />
	),
};

interface IconProps extends SVGProps<SVGSVGElement> {
	name: IconName;
}

export default function Icon({ name, className, ...props }: IconProps) {
	return (
		<svg
			className={['Icon', className].filter(Boolean).join(' ')}
			xmlns='http://www.w3.org/2000/svg'
			viewBox='0 0 24 24'
			fill='currentColor'
			aria-hidden='true'
			focusable='false'
			{...props}
		>
			{ICONS[name]}
		</svg>
	);
}
