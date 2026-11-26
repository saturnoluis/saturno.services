import { useEffect } from 'react';
import type { RefObject } from 'react';

interface ScrollProgressOptions {
	start?: number;
}

export function useScrollProgress(
	ref: RefObject<HTMLElement | null>,
	{ start = 0 }: ScrollProgressOptions = {},
): void {
	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		let scroller: HTMLElement | null = null;
		let frame = 0;

		const resolveScroller = () => {
			let current = element.parentElement;
			while (current) {
				const { overflowY } = getComputedStyle(current);
				if (overflowY === 'auto' || overflowY === 'scroll') {
					scroller = current;
					return;
				}
				current = current.parentElement;
			}
			scroller = null;
		};

		const update = () => {
			frame = 0;
			if (!scroller) return;
			const elementTop =
				element.getBoundingClientRect().top -
				scroller.getBoundingClientRect().top +
				scroller.scrollTop;
			const endScroll =
				elementTop + element.offsetHeight - scroller.clientHeight;
			const raw =
				endScroll > 0
					? Math.min(1, Math.max(0, scroller.scrollTop / endScroll))
					: 1;
			const progress =
				start >= 1
					? 0
					: Math.min(1, Math.max(0, (raw - start) / (1 - start)));
			element.style.setProperty('--scroll-progress', progress.toFixed(4));
		};

		const schedule = () => {
			if (!scroller) resolveScroller();
			if (!frame) frame = requestAnimationFrame(update);
		};

		schedule();
		globalThis.addEventListener('scroll', schedule, {
			capture: true,
			passive: true,
		});
		globalThis.addEventListener('resize', schedule);

		return () => {
			if (frame) cancelAnimationFrame(frame);
			globalThis.removeEventListener('scroll', schedule, true);
			globalThis.removeEventListener('resize', schedule);
		};
	}, [ref, start]);
}
