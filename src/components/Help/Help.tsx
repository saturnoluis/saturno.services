import { useCallback, useEffect, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import { readFooterHeight } from '@/lib/footer';
import { remToPx } from '@/lib/length';
import './Help.css';

const HELP_WIDTH = '22rem';
const VIEWPORT_GAP = 16;
const ANCHOR_GAP = 12;
const TAIL_MARGIN = 16;

interface HelpProps {
	id: string;
	open: boolean;
	title: string;
	dismissLabel: string;
	onClose: () => void;
	onOpenChange: (open: boolean) => void;
	anchorRef: RefObject<HTMLElement | null>;
	containerRef: RefObject<HTMLElement | null>;
	children: ReactNode;
}

export default function Help({
	id,
	open,
	title,
	dismissLabel,
	onClose,
	onOpenChange,
	anchorRef,
	containerRef,
	children,
}: HelpProps) {
	const popoverRef = useRef<HTMLDivElement>(null);

	const updatePosition = useCallback(() => {
		const popover = popoverRef.current;
		const anchor = anchorRef.current?.getBoundingClientRect();
		const container = containerRef.current?.getBoundingClientRect();
		if (!popover || !anchor || !container) return;

		const width = Math.max(
			0,
			Math.min(remToPx(HELP_WIDTH), window.innerWidth - VIEWPORT_GAP * 2),
		);
		const leftLimit = Math.max(
			VIEWPORT_GAP,
			window.innerWidth - width - VIEWPORT_GAP,
		);
		const left = Math.min(
			Math.max(VIEWPORT_GAP, anchor.right - width),
			leftLimit,
		);
		const top = anchor.bottom + ANCHOR_GAP;
		const bottom =
			Math.min(container.bottom, window.innerHeight - readFooterHeight()) -
			VIEWPORT_GAP;
		const tailLeft = Math.min(
			Math.max(TAIL_MARGIN, anchor.left + anchor.width / 2 - left),
			Math.max(TAIL_MARGIN, width - TAIL_MARGIN),
		);

		popover.style.width = `${width}px`;
		popover.style.left = `${left}px`;
		popover.style.top = `${top}px`;
		popover.style.maxHeight = `${Math.max(0, bottom - top)}px`;
		popover.style.setProperty('--help-tail-left', `${tailLeft}px`);
	}, [anchorRef, containerRef]);

	useEffect(() => {
		const popover = popoverRef.current;
		if (!popover) return;

		if (open) {
			updatePosition();
			if (!popover.matches(':popover-open')) {
				popover.showPopover();
			}
		} else if (popover.matches(':popover-open')) {
			popover.hidePopover();
		}
	}, [open, updatePosition]);

	useEffect(() => {
		if (!open) return;

		popoverRef.current?.focus({ preventScroll: true });
	}, [open]);

	useEffect(() => {
		if (!open) return;

		const container = containerRef.current;
		const observer = new ResizeObserver(updatePosition);
		if (container) observer.observe(container);
		globalThis.addEventListener('resize', updatePosition);

		return () => {
			observer.disconnect();
			globalThis.removeEventListener('resize', updatePosition);
		};
	}, [open, containerRef, updatePosition]);

	return (
		<div
			id={id}
			ref={popoverRef}
			className='Help'
			popover='auto'
			role='dialog'
			aria-label={title}
			tabIndex={-1}
			onPointerDown={(event) => event.stopPropagation()}
			onBeforeToggle={(event) => {
				if (event.nativeEvent.newState === 'open') {
					updatePosition();
				}
			}}
			onToggle={(event) => {
				onOpenChange(event.nativeEvent.newState === 'open');
			}}
		>
			<div className='Help__panel'>
				<div className='Help__body'>{children}</div>
				<div className='Help__footer'>
					<button
						type='button'
						className='Help__dismiss'
						onClick={onClose}
					>
						{dismissLabel}
					</button>
				</div>
			</div>
		</div>
	);
}
