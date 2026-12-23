import { useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(callback: () => void): () => void {
	if (typeof globalThis.matchMedia !== 'function') {
		return () => undefined;
	}
	const query = globalThis.matchMedia(REDUCED_MOTION_QUERY);
	query.addEventListener('change', callback);
	return () => query.removeEventListener('change', callback);
}

function getSnapshot(): boolean {
	if (typeof globalThis.matchMedia !== 'function') {
		return false;
	}
	return globalThis.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot(): boolean {
	return false;
}

export function useReducedMotion(): boolean {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
