import { useEffect } from 'react';
import type { RefObject } from 'react';
import { useLocation } from 'react-router';

export function useScrollToTop(ref: RefObject<HTMLElement | null>): void {
	const { hash } = useLocation();

	useEffect(() => {
		if (hash) return;
		const element = ref.current;
		if (!element) return;

		const frame = requestAnimationFrame(() => {
			let current = element.parentElement;
			while (current) {
				const { overflowY } = getComputedStyle(current);
				if (overflowY === 'auto' || overflowY === 'scroll') {
					current.scrollTo({ top: 0, left: 0, behavior: 'instant' });
					return;
				}
				current = current.parentElement;
			}
		});

		return () => cancelAnimationFrame(frame);
	}, [ref, hash]);
}
