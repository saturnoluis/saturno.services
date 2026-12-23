import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const REVERSAL_DISTANCE = 10;
const REVERSAL_WINDOW = 650;
const REVERSALS_REQUIRED = 4;
const SETTLE_MS = 160;
const WINDOW_SELECTOR = '.Window';
const NON_DRAG_SELECTOR = 'button, a, .Window__handle';

interface AxisState {
	direction: -1 | 0 | 1;
	extreme: number;
	reversals: number[];
}

function createAxis(value: number): AxisState {
	return { direction: 0, extreme: value, reversals: [] };
}

function resetAxis(axis: AxisState, value: number) {
	axis.direction = 0;
	axis.extreme = value;
	axis.reversals.length = 0;
}

function updateAxis(axis: AxisState, value: number, now: number) {
	if (axis.direction === 0) {
		const delta = value - axis.extreme;
		if (Math.abs(delta) >= REVERSAL_DISTANCE) {
			axis.direction = delta > 0 ? 1 : -1;
			axis.extreme = value;
		}
	} else if (axis.direction > 0) {
		if (value > axis.extreme) {
			axis.extreme = value;
		} else if (axis.extreme - value >= REVERSAL_DISTANCE) {
			axis.direction = -1;
			axis.extreme = value;
			axis.reversals.push(now);
		}
	} else if (value < axis.extreme) {
		axis.extreme = value;
	} else if (value - axis.extreme >= REVERSAL_DISTANCE) {
		axis.direction = 1;
		axis.extreme = value;
		axis.reversals.push(now);
	}

	const cutoff = now - REVERSAL_WINDOW;
	while (axis.reversals.length > 0 && axis.reversals[0] < cutoff) {
		axis.reversals.shift();
	}
}

function isAxisShaking(axis: AxisState): boolean {
	return axis.reversals.length >= REVERSALS_REQUIRED;
}

function matchesFinePointer(): boolean {
	if (typeof globalThis.matchMedia !== 'function') return false;
	return globalThis.matchMedia(FINE_POINTER_QUERY).matches;
}

export function useWindowShake(
	stageRef: RefObject<HTMLElement | null>,
	onShake: () => void,
): { available: boolean; shaking: boolean } {
	const [available, setAvailable] = useState(matchesFinePointer);
	const [shaking, setShaking] = useState(false);
	const onShakeRef = useRef(onShake);

	useEffect(() => {
		onShakeRef.current = onShake;
	}, [onShake]);

	useEffect(() => {
		if (typeof globalThis.matchMedia !== 'function') return;
		const query = globalThis.matchMedia(FINE_POINTER_QUERY);
		const update = () => setAvailable(query.matches);
		update();
		query.addEventListener('change', update);
		return () => query.removeEventListener('change', update);
	}, []);

	useEffect(() => {
		if (!available) return;

		let pointerId: number | null = null;
		let armed = false;
		let triggered = false;
		let active = false;
		let settleTimer: number | null = null;
		const xAxis = createAxis(0);
		const yAxis = createAxis(0);

		const setActive = (value: boolean) => {
			if (active === value) return;
			active = value;
			setShaking(value);
		};

		const clearSettleTimer = () => {
			if (settleTimer !== null) {
				window.clearTimeout(settleTimer);
				settleTimer = null;
			}
		};

		const fire = () => {
			clearSettleTimer();
			armed = false;
			triggered = true;
			setActive(false);
			onShakeRef.current();
		};

		const scheduleSettle = () => {
			clearSettleTimer();
			settleTimer = window.setTimeout(() => {
				settleTimer = null;
				if (!armed) return;
				fire();
			}, SETTLE_MS);
		};

		const endGesture = (shouldTrigger: boolean) => {
			clearSettleTimer();
			const reveal = shouldTrigger && armed && !triggered;
			pointerId = null;
			armed = false;
			triggered = false;
			setActive(false);
			if (reveal) {
				onShakeRef.current();
			}
		};

		const onPointerDown = (event: PointerEvent) => {
			if (!event.isPrimary || pointerId !== null) return;
			if (event.pointerType === 'mouse' && event.button !== 0) return;

			const owner = stageRef.current?.closest(WINDOW_SELECTOR);
			const target = event.target;
			if (!owner || !(target instanceof Node) || !owner.contains(target)) {
				return;
			}
			if (target instanceof Element && target.closest(NON_DRAG_SELECTOR)) {
				return;
			}

			pointerId = event.pointerId;
			armed = false;
			triggered = false;
			resetAxis(xAxis, event.clientX);
			resetAxis(yAxis, event.clientY);
		};

		const onPointerMove = (event: PointerEvent) => {
			if (
				pointerId === null ||
				event.pointerId !== pointerId ||
				triggered
			) {
				return;
			}

			const now = Date.now();
			updateAxis(xAxis, event.clientX, now);
			updateAxis(yAxis, event.clientY, now);

			if (!armed && (isAxisShaking(xAxis) || isAxisShaking(yAxis))) {
				armed = true;
				setActive(true);
			}
			if (armed) {
				scheduleSettle();
			}
		};

		const onPointerUp = (event: PointerEvent) => {
			if (pointerId === null || event.pointerId !== pointerId) return;
			endGesture(true);
		};

		const onPointerCancel = (event: PointerEvent) => {
			if (pointerId === null || event.pointerId !== pointerId) return;
			endGesture(false);
		};

		globalThis.addEventListener('pointerdown', onPointerDown, true);
		globalThis.addEventListener('pointermove', onPointerMove, true);
		globalThis.addEventListener('pointerup', onPointerUp, true);
		globalThis.addEventListener('pointercancel', onPointerCancel, true);

		return () => {
			clearSettleTimer();
			setShaking(false);
			globalThis.removeEventListener('pointerdown', onPointerDown, true);
			globalThis.removeEventListener('pointermove', onPointerMove, true);
			globalThis.removeEventListener('pointerup', onPointerUp, true);
			globalThis.removeEventListener(
				'pointercancel',
				onPointerCancel,
				true,
			);
		};
	}, [available, stageRef]);

	return { available, shaking: available && shaking };
}
