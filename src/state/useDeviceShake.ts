import { useEffect, useRef, useState } from 'react';

const LINEAR_ACCELERATION_THRESHOLD = 10;
const GRAVITY_DELTA_THRESHOLD = 6;
const SAMPLE_WINDOW = 600;
const REQUIRED_SAMPLES = 2;
const SETTLE_MS = 220;
const SENSOR_TIMEOUT_MS = 1800;

type PermissionState = 'granted' | 'denied';

type DeviceMotionConstructor = typeof DeviceMotionEvent & {
	requestPermission?: () => Promise<PermissionState>;
};

function hasDeviceMotion(): boolean {
	return typeof globalThis.DeviceMotionEvent !== 'undefined';
}

export function useDeviceShake(
	onShake: () => void,
	enabled: boolean,
): { available: boolean; shaking: boolean } {
	const supported = hasDeviceMotion();
	const [unavailable, setUnavailable] = useState(false);
	const [shaking, setShaking] = useState(false);
	const onShakeRef = useRef(onShake);

	useEffect(() => {
		onShakeRef.current = onShake;
	}, [onShake]);

	useEffect(() => {
		if (!enabled || !supported) return;

		const DeviceMotion =
			globalThis.DeviceMotionEvent as DeviceMotionConstructor;
		let cancelled = false;
		let listening = false;
		let armed = false;
		let active = false;
		let settleTimer: number | null = null;
		let sensorTimer: number | null = null;
		let receivedMotion = false;
		let recentHighSamples: number[] = [];
		let previousGravity: { x: number; y: number; z: number } | null = null;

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

		const clearSensorTimer = () => {
			if (sensorTimer !== null) {
				window.clearTimeout(sensorTimer);
				sensorTimer = null;
			}
		};

		const scheduleSettle = () => {
			clearSettleTimer();
			settleTimer = window.setTimeout(() => {
				settleTimer = null;
				if (!armed) return;
				armed = false;
				recentHighSamples = [];
				setActive(false);
				onShakeRef.current();
			}, SETTLE_MS);
		};

		const onMotion = (event: DeviceMotionEvent) => {
			if (!receivedMotion) {
				receivedMotion = true;
				clearSensorTimer();
				setUnavailable(false);
			}

			const linear = event.acceleration;
			const gravity = event.accelerationIncludingGravity;
			const hasLinear = Boolean(
				linear &&
				linear.x !== null &&
				linear.y !== null &&
				linear.z !== null,
			);
			const hasGravity = Boolean(
				gravity &&
				gravity.x !== null &&
				gravity.y !== null &&
				gravity.z !== null,
			);
			if (!hasLinear && !hasGravity) return;

			let strong = false;

			if (hasGravity && gravity) {
				const x = gravity.x ?? 0;
				const y = gravity.y ?? 0;
				const z = gravity.z ?? 0;
				if (previousGravity) {
					const delta = Math.hypot(
						x - previousGravity.x,
						y - previousGravity.y,
						z - previousGravity.z,
					);
					if (delta >= GRAVITY_DELTA_THRESHOLD) {
						strong = true;
					}
				}
				previousGravity = { x, y, z };
			}

			if (hasLinear && linear) {
				const magnitude = Math.hypot(
					linear.x ?? 0,
					linear.y ?? 0,
					linear.z ?? 0,
				);
				if (magnitude >= LINEAR_ACCELERATION_THRESHOLD) {
					strong = true;
				}
			}

			if (!strong) return;

			const now = Date.now();
			recentHighSamples.push(now);
			const cutoff = now - SAMPLE_WINDOW;
			while (
				recentHighSamples.length > 0 &&
				recentHighSamples[0] < cutoff
			) {
				recentHighSamples.shift();
			}

			if (recentHighSamples.length < REQUIRED_SAMPLES) return;

			if (!armed) {
				armed = true;
				setActive(true);
			}
			scheduleSettle();
		};

		const attach = () => {
			if (cancelled || listening) return;
			listening = true;
			globalThis.addEventListener('devicemotion', onMotion);
			if (!receivedMotion) {
				sensorTimer = window.setTimeout(() => {
					sensorTimer = null;
					if (!receivedMotion) {
						setUnavailable(true);
					}
				}, SENSOR_TIMEOUT_MS);
			}
		};

		const onFirstPointerDown = () => {
			globalThis.removeEventListener(
				'pointerdown',
				onFirstPointerDown,
				true,
			);
			try {
				const permission = DeviceMotion.requestPermission?.();
				if (!permission) {
					attach();
					return;
				}
				permission
					.then((result) => {
						if (cancelled) return;
						if (result === 'granted') {
							attach();
						} else {
							setUnavailable(true);
						}
					})
					.catch(() => {
						if (!cancelled) {
							setUnavailable(true);
						}
					});
			} catch {
				if (!cancelled) {
					setUnavailable(true);
				}
			}
		};

		if (typeof DeviceMotion.requestPermission === 'function') {
			globalThis.addEventListener('pointerdown', onFirstPointerDown, true);
		} else {
			attach();
		}

		return () => {
			cancelled = true;
			clearSettleTimer();
			clearSensorTimer();
			globalThis.removeEventListener(
				'pointerdown',
				onFirstPointerDown,
				true,
			);
			if (listening) {
				globalThis.removeEventListener('devicemotion', onMotion);
			}
			setShaking(false);
		};
	}, [enabled, supported]);

	return {
		available: enabled && supported && !unavailable,
		shaking: enabled && supported && shaking,
	};
}
