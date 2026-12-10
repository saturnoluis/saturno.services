import type { ReactNode } from 'react';
import './Content.css';

type ContentVariant = 'sunken' | 'raised' | 'flat' | 'plain';
type ContentOverflowY = 'scroll' | 'auto' | 'hidden';

interface ContentProps {
	children?: ReactNode;
	variant?: ContentVariant;
	overflowY?: ContentOverflowY;
	focusable?: boolean;
	label?: string;
}

export default function Content({
	children,
	variant = 'sunken',
	overflowY = 'scroll',
	focusable = false,
	label,
}: ContentProps) {
	return (
		<div
			className={`Content Content--${variant}`}
			onPointerDown={(event) => event.stopPropagation()}
		>
			<div
				className='Content__inner'
				style={{ overflowY }}
				tabIndex={focusable ? 0 : undefined}
				role={focusable ? 'region' : undefined}
				aria-label={focusable ? label : undefined}
			>
				{children}
			</div>
		</div>
	);
}
