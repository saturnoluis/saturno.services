import Button from '@/components/Button';
import Help from '@/components/Help';
import type { IconName } from '@/components/Icon';
import { readFooterHeight } from '@/lib/footer';
import { remToPx } from '@/lib/length';
import { readTaskbarHeight } from '@/lib/taskbar';
import { useEffect, useId, useRef, useState } from 'react';
import type {
	CSSProperties,
	PointerEvent as ReactPointerEvent,
	ReactNode,
} from 'react';
import './Window.css';

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const GAP = 16;
const MIN_SIZE_FALLBACK = 400;

function readColumnMin(): number {
	if (typeof document === 'undefined') {
		return MIN_SIZE_FALLBACK;
	}
	const raw = getComputedStyle(document.documentElement)
		.getPropertyValue('--size-column-min')
		.trim();
	const value = Number.parseFloat(raw);
	if (!Number.isFinite(value)) {
		return MIN_SIZE_FALLBACK;
	}
	if (raw.endsWith('rem')) {
		return remToPx(raw);
	}
	return value;
}

export interface WindowControl {
	label?: string;
	icon?: IconName;
	title?: string;
	action?: string | (() => void);
}

export interface WindowHelp {
	title: string;
	dismissLabel: string;
	children: ReactNode;
}

interface WindowProps {
	className?: string;
	height?: CSSProperties['height'];
	width?: CSSProperties['width'];
	top?: CSSProperties['top'];
	left?: CSSProperties['left'];
	title?: ReactNode;
	controls?: WindowControl[];
	help?: WindowHelp;
	children?: ReactNode;
	footer?: ReactNode;
	static?: boolean;
}

interface DragState {
	mode: 'move' | ResizeDirection;
	startX: number;
	startY: number;
	x: number;
	y: number;
	width: number;
	height: number;
}

const RESIZE_HANDLES: ResizeDirection[] = [
	'n',
	's',
	'e',
	'w',
	'ne',
	'nw',
	'se',
	'sw',
];

function toPixels(
	value:
		| CSSProperties['height']
		| CSSProperties['width']
		| CSSProperties['top']
		| CSSProperties['left'],
	fallback: number,
): number {
	const num =
		typeof value === 'number' ? value : Number.parseFloat(String(value));
	return Number.isFinite(num) ? num : fallback;
}

function computeCompact(
	requestedWidth: number,
	requestedHeight: number,
	taskbarHeight: number,
	footerHeight: number,
): boolean {
	return (
		window.innerWidth < requestedWidth + GAP * 2 ||
		window.innerHeight - taskbarHeight - footerHeight <
			requestedHeight + GAP * 2
	);
}

export default function Window({
	className,
	height: initialHeight,
	width: initialWidth,
	top: initialTop,
	left: initialLeft,
	title,
	controls,
	help,
	children,
	footer,
	static: isStatic = false,
}: WindowProps) {
	const [position, setPosition] = useState(() => ({
		x: toPixels(initialLeft, 0),
		y: toPixels(initialTop, 0),
	}));
	const [size, setSize] = useState(() => ({
		width: toPixels(initialWidth, 320),
		height: toPixels(initialHeight, 200),
	}));
	const requestedWidth = toPixels(initialWidth, 320);
	const requestedHeight = toPixels(initialHeight, 200);
	const [isCompact, setIsCompact] = useState(() =>
		isStatic
			? false
			: computeCompact(
					requestedWidth,
					requestedHeight,
					readTaskbarHeight(),
					readFooterHeight(),
				),
	);
	const dragState = useRef<DragState | null>(null);
	const windowRef = useRef<HTMLDivElement>(null);
	const helpTriggerRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
	const [helpOpen, setHelpOpen] = useState(false);
	const titleId = useId();
	const helpId = useId();

	useEffect(() => {
		const update = () => {
			if (isStatic) return;
			setIsCompact(
				computeCompact(
					requestedWidth,
					requestedHeight,
					readTaskbarHeight(),
					readFooterHeight(),
				),
			);
			dragState.current = null;
		};

		globalThis.addEventListener('resize', update);

		return () => {
			globalThis.removeEventListener('resize', update);
		};
	}, [requestedWidth, requestedHeight, isStatic]);

	useEffect(() => {
		const onPointerMove = (event: PointerEvent) => {
			const state = dragState.current;
			if (!state) return;

			const dx = event.clientX - state.startX;
			const dy = event.clientY - state.startY;

			let { x, y, width, height } = state;
			const minSize = readColumnMin();

			if (state.mode === 'move') {
				x += dx;
				y += dy;
			} else {
				if (state.mode.includes('e')) width += dx;
				if (state.mode.includes('s')) height += dy;
				if (state.mode.includes('w')) {
					width -= dx;
					x += dx;
				}
				if (state.mode.includes('n')) {
					height -= dy;
					y += dy;
				}

				if (width < minSize) {
					if (state.mode.includes('w')) x -= minSize - width;
					width = minSize;
				}
				if (height < minSize) {
					if (state.mode.includes('n')) y -= minSize - height;
					height = minSize;
				}
			}

			setPosition({ x, y });
			setSize({ width, height });
		};

		const onPointerUp = () => {
			dragState.current = null;
		};

		globalThis.addEventListener('pointermove', onPointerMove);
		globalThis.addEventListener('pointerup', onPointerUp);
		globalThis.addEventListener('pointercancel', onPointerUp);

		return () => {
			globalThis.removeEventListener('pointermove', onPointerMove);
			globalThis.removeEventListener('pointerup', onPointerUp);
			globalThis.removeEventListener('pointercancel', onPointerUp);
		};
	}, []);

	const beginDrag = (event: ReactPointerEvent, mode: DragState['mode']) => {
		if (helpOpen) setHelpOpen(false);
		if (isCompact || isStatic) return;
		event.preventDefault();
		event.stopPropagation();
		dragState.current = {
			mode,
			startX: event.clientX,
			startY: event.clientY,
			x: position.x,
			y: position.y,
			width: size.width,
			height: size.height,
		};
	};

	return (
		<div
			ref={windowRef}
			role={title ? 'region' : undefined}
			aria-labelledby={title ? titleId : undefined}
			className={[
				'Window',
				'Glass',
				'Glass--lens',
				className,
				isCompact ? 'Window--compact' : '',
				isStatic ? 'Window--static' : '',
				title ? 'Window--titled' : '',
			]
				.filter(Boolean)
				.join(' ')}
			style={
				isCompact || isStatic
					? undefined
					: {
							left: position.x,
							top: position.y,
							width: size.width,
							height: size.height,
						}
			}
			onPointerDown={
				isStatic ? undefined : (event) => beginDrag(event, 'move')
			}
		>
			{title && (
				<header className='Window__header'>
					<span id={titleId} className='Window__header-title'>
						{title}
					</span>
					{(help || (controls?.length ?? 0) > 0) && (
						<div
							className='Window__header-controls'
							onPointerDown={(event) => event.stopPropagation()}
						>
							{help && (
								<Button
									ref={helpTriggerRef}
									type='button'
									icon='question'
									title={help.title}
									active={helpOpen}
									popoverTarget={helpId}
									popoverTargetAction='toggle'
									aria-label={help.title}
									aria-controls={helpId}
									aria-expanded={helpOpen}
									aria-haspopup='dialog'
								/>
							)}
							{controls?.map(
								(
									{ label, icon, title: controlTitle, action },
									index,
								) =>
									typeof action === 'string' ? (
										<Button
											key={`${label ?? icon ?? 'control'}-${index}`}
											to={action}
											icon={icon}
											title={controlTitle}
											aria-label={controlTitle}
										>
											{icon ? null : label}
										</Button>
									) : (
										<Button
											key={`${label ?? icon ?? 'control'}-${index}`}
											onClick={action}
											icon={icon}
											title={controlTitle}
											aria-label={controlTitle}
										>
											{icon ? null : label}
										</Button>
									),
							)}
						</div>
					)}
				</header>
			)}
			<div className='Window__body'>{children}</div>
			{footer && <footer className='Window__footer'>{footer}</footer>}
			{help && (
				<Help
					id={helpId}
					open={helpOpen}
					title={help.title}
					dismissLabel={help.dismissLabel}
					onClose={() => {
						setHelpOpen(false);
						helpTriggerRef.current?.focus({ preventScroll: true });
					}}
					onOpenChange={setHelpOpen}
					anchorRef={helpTriggerRef}
					containerRef={windowRef}
				>
					{help.children}
				</Help>
			)}
			{!isCompact &&
				!isStatic &&
				RESIZE_HANDLES.map((direction) => (
					<div
						key={direction}
						aria-hidden='true'
						className={`Window__handle Window__handle--${direction}`}
						onPointerDown={(event) => beginDrag(event, direction)}
					/>
				))}
		</div>
	);
}
