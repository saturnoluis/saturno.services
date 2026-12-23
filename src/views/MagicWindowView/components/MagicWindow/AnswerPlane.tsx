import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
	ANSWER_TEXTURE_ASPECT,
	ANSWER_TEXTURE_HEIGHT,
	ANSWER_TEXTURE_WIDTH,
	createAnswerTexture,
} from './answerTexture';
import type { MagicWindowPalette } from './palette';

interface AnswerPlaneProps {
	id: number;
	text: string;
	palette: MagicWindowPalette;
	reducedMotion: boolean;
	fontsReady: boolean;
	exiting: boolean;
	onFinished: (id: number) => void;
}

type Phase = 'enter' | 'hold' | 'exit';

interface VisualState {
	z: number;
	y: number;
	scale: number;
	opacity: number;
	blur: number;
	tiltX: number;
	tiltY: number;
	tiltZ: number;
	intensity: number;
}

interface Timeline {
	elapsed: number;
	phase: Phase;
	phaseTime: number;
	exitDuration: number;
	from: VisualState;
}

const ENTER_DURATION = 3.4;
const HOLD_DURATION = 3.4;
const EXIT_DURATION = 2.8;
const FAST_EXIT_DURATION = 0.7;
const REDUCED_ENTER_DURATION = 1.2;
const REDUCED_HOLD_DURATION = 4;
const REDUCED_EXIT_DURATION = 1.5;
const FAR_Z = -13;
const FAR_SCALE = 0.58;
const FAR_BLUR = 18;
const INITIAL_VISUAL: VisualState = {
	z: FAR_Z,
	y: 0,
	scale: FAR_SCALE,
	opacity: 0,
	blur: FAR_BLUR,
	tiltX: 0.28,
	tiltY: -0.22,
	tiltZ: 0.12,
	intensity: 0.72,
};

const vertexShader = `
varying vec2 vUv;

void main() {
	vUv = uv;
	gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform sampler2D uMap;
uniform vec2 uTexelSize;
uniform float uOpacity;
uniform float uBlur;
uniform float uIntensity;

varying vec2 vUv;

void main() {
	vec2 offset = uTexelSize * uBlur;
	vec4 centerSample = texture2D(uMap, vUv);
	vec4 accumulated = vec4(
		centerSample.rgb * centerSample.a * 0.28,
		centerSample.a * 0.28
	);
	vec4 tap = texture2D(uMap, vUv + vec2(offset.x, 0.0));
	accumulated.rgb += tap.rgb * tap.a * 0.11;
	accumulated.a += tap.a * 0.11;
	tap = texture2D(uMap, vUv - vec2(offset.x, 0.0));
	accumulated.rgb += tap.rgb * tap.a * 0.11;
	accumulated.a += tap.a * 0.11;
	tap = texture2D(uMap, vUv + vec2(0.0, offset.y));
	accumulated.rgb += tap.rgb * tap.a * 0.11;
	accumulated.a += tap.a * 0.11;
	tap = texture2D(uMap, vUv - vec2(0.0, offset.y));
	accumulated.rgb += tap.rgb * tap.a * 0.11;
	accumulated.a += tap.a * 0.11;
	tap = texture2D(uMap, vUv + offset);
	accumulated.rgb += tap.rgb * tap.a * 0.07;
	accumulated.a += tap.a * 0.07;
	tap = texture2D(uMap, vUv - offset);
	accumulated.rgb += tap.rgb * tap.a * 0.07;
	accumulated.a += tap.a * 0.07;
	tap = texture2D(uMap, vUv + vec2(offset.x, -offset.y));
	accumulated.rgb += tap.rgb * tap.a * 0.07;
	accumulated.a += tap.a * 0.07;
	tap = texture2D(uMap, vUv + vec2(-offset.x, offset.y));
	accumulated.rgb += tap.rgb * tap.a * 0.07;
	accumulated.a += tap.a * 0.07;

	float alpha = accumulated.a * uOpacity;
	if (alpha < 0.002) discard;

	vec3 color = accumulated.rgb / max(accumulated.a, 0.0001);
	gl_FragColor = vec4(color * uIntensity, alpha);
}
`;

function clamp01(value: number): number {
	return Math.min(1, Math.max(0, value));
}

function smoothstep(min: number, max: number, value: number): number {
	const t = clamp01((value - min) / (max - min));
	return t * t * (3 - 2 * t);
}

function easeOutCubic(t: number): number {
	return 1 - (1 - t) ** 3;
}

function easeInCubic(t: number): number {
	return t ** 3;
}

function easeOutBack(t: number, overshoot: number): number {
	const c3 = overshoot + 1;
	const u = t - 1;
	return 1 + c3 * u * u * u + overshoot * u * u;
}

export default function AnswerPlane({
	id,
	text,
	palette,
	reducedMotion,
	fontsReady,
	exiting,
	onFinished,
}: AnswerPlaneProps) {
	const meshRef = useRef<THREE.Mesh>(null);
	const finishedRef = useRef(false);
	const onFinishedRef = useRef(onFinished);
	const reducedRef = useRef(reducedMotion);
	const exitingRef = useRef(exiting);
	const visualRef = useRef<VisualState>({ ...INITIAL_VISUAL });
	const timelineRef = useRef<Timeline>({
		elapsed: 0,
		phase: 'enter',
		phaseTime: 0,
		exitDuration: reducedMotion ? REDUCED_EXIT_DURATION : EXIT_DURATION,
		from: { ...INITIAL_VISUAL },
	});

	useEffect(() => {
		onFinishedRef.current = onFinished;
	}, [onFinished]);

	useEffect(() => {
		reducedRef.current = reducedMotion;
	}, [reducedMotion]);

	useEffect(() => {
		exitingRef.current = exiting;
	}, [exiting]);

	const texture = useMemo(
		() => createAnswerTexture(text, palette.ink, palette.glow, fontsReady),
		[text, palette.ink, palette.glow, fontsReady],
	);

	useEffect(
		() => () => {
			texture.dispose();
		},
		[texture],
	);

	const material = useMemo(
		() =>
			new THREE.ShaderMaterial({
				uniforms: {
					uMap: { value: texture },
					uTexelSize: {
						value: new THREE.Vector2(
							1 / ANSWER_TEXTURE_WIDTH,
							1 / ANSWER_TEXTURE_HEIGHT,
						),
					},
					uOpacity: { value: 0 },
					uBlur: { value: FAR_BLUR },
					uIntensity: { value: 1 },
				},
				vertexShader,
				fragmentShader,
				transparent: true,
				depthWrite: false,
				depthTest: false,
			}),
		[texture],
	);

	useEffect(
		() => () => {
			material.dispose();
		},
		[material],
	);

	useFrame((state, delta) => {
		const dt = Math.min(delta, 0.05);
		const timeline = timelineRef.current;
		const current = visualRef.current;
		const reduced = reducedRef.current;

		timeline.elapsed += dt;
		timeline.phaseTime += dt;

		if (exitingRef.current && timeline.phase !== 'exit') {
			timeline.phase = 'exit';
			timeline.phaseTime = 0;
			timeline.exitDuration = reduced
				? REDUCED_EXIT_DURATION
				: FAST_EXIT_DURATION;
			timeline.from = { ...current };
		}

		if (timeline.phase === 'enter') {
			const duration = reduced ? REDUCED_ENTER_DURATION : ENTER_DURATION;
			const t = clamp01(timeline.phaseTime / duration);

			if (reduced) {
				current.z = 0;
				current.y = 0;
				current.scale = 1;
				current.opacity = smoothstep(0, 0.5, t);
				current.blur = 0;
				current.tiltX = 0;
				current.tiltY = 0;
				current.tiltZ = 0;
				current.intensity = 1;
			} else {
				const ease = easeOutCubic(t);
				const settle = easeOutBack(t, 1.05);
				current.z = THREE.MathUtils.lerp(FAR_Z, 0, settle);
				current.y = THREE.MathUtils.lerp(-0.35, 0, ease);
				current.scale = THREE.MathUtils.lerp(FAR_SCALE, 1, settle);
				current.opacity = smoothstep(0.02, 0.52, t);
				current.blur = THREE.MathUtils.lerp(FAR_BLUR, 0, ease);
				current.tiltX = THREE.MathUtils.lerp(0.28, 0, ease);
				current.tiltY = THREE.MathUtils.lerp(-0.22, 0, ease);
				current.tiltZ = THREE.MathUtils.lerp(0.12, 0, ease);
				current.intensity = THREE.MathUtils.lerp(0.72, 1, ease);
			}

			if (t >= 1) {
				timeline.phase = 'hold';
				timeline.phaseTime = 0;
				current.z = 0;
				current.y = 0;
				current.scale = 1;
				current.opacity = 1;
				current.blur = 0;
				current.tiltX = 0;
				current.tiltY = 0;
				current.tiltZ = 0;
				current.intensity = 1;
			}
		} else if (timeline.phase === 'hold') {
			const duration = reduced ? REDUCED_HOLD_DURATION : HOLD_DURATION;
			const time = timeline.phaseTime;
			const motion = reduced ? 0 : 1;
			const drift = smoothstep(0, 0.9, time);

			current.z = Math.sin(time * 0.5) * 0.06 * motion * drift;
			current.y = Math.sin(time * 0.4) * 0.05 * motion * drift;
			current.scale = 1 + Math.sin(time * 0.65) * 0.012 * motion * drift;
			current.opacity = 1;
			current.blur = 0;
			current.tiltX = Math.sin(time * 0.36) * 0.025 * motion * drift;
			current.tiltY = Math.sin(time * 0.31) * 0.03 * motion * drift;
			current.tiltZ = Math.sin(time * 0.27) * 0.015 * motion * drift;
			current.intensity = 1 + Math.sin(time * 0.8) * 0.06 * motion * drift;

			if (timeline.phaseTime >= duration) {
				timeline.phase = 'exit';
				timeline.phaseTime = 0;
				timeline.exitDuration = reduced
					? REDUCED_EXIT_DURATION
					: EXIT_DURATION;
				timeline.from = { ...current };
			}
		} else {
			const t = clamp01(timeline.phaseTime / timeline.exitDuration);
			const ease = easeInCubic(t);

			if (reduced) {
				current.z = timeline.from.z;
				current.y = timeline.from.y;
				current.scale = timeline.from.scale;
				current.blur = 0;
				current.tiltX = 0;
				current.tiltY = 0;
				current.tiltZ = 0;
				current.opacity =
					timeline.from.opacity * (1 - smoothstep(0.1, 1, t));
				current.intensity = timeline.from.intensity;
			} else {
				current.z = THREE.MathUtils.lerp(timeline.from.z, FAR_Z, ease);
				current.y = THREE.MathUtils.lerp(
					timeline.from.y,
					timeline.from.y - 0.25,
					ease,
				);
				current.scale = THREE.MathUtils.lerp(
					timeline.from.scale,
					FAR_SCALE,
					ease,
				);
				current.opacity =
					timeline.from.opacity * (1 - smoothstep(0.32, 1, t));
				current.blur = THREE.MathUtils.lerp(
					timeline.from.blur,
					FAR_BLUR,
					ease,
				);
				current.tiltX = THREE.MathUtils.lerp(
					timeline.from.tiltX,
					0.3,
					ease,
				);
				current.tiltY = THREE.MathUtils.lerp(
					timeline.from.tiltY,
					-0.2,
					ease,
				);
				current.tiltZ = THREE.MathUtils.lerp(
					timeline.from.tiltZ,
					0,
					ease,
				);
				current.intensity = THREE.MathUtils.lerp(
					timeline.from.intensity,
					0.6,
					ease,
				);
			}

			if (t >= 1 && !finishedRef.current) {
				finishedRef.current = true;
				current.opacity = 0;
				onFinishedRef.current(id);
			}
		}

		const mesh = meshRef.current;
		if (!mesh) return;

		const { width, height } = state.viewport;
		const maxWidth = width * 0.78;
		const maxHeight = height * 0.62;
		const baseWidth = Math.min(maxWidth, maxHeight * ANSWER_TEXTURE_ASPECT);
		const baseHeight = baseWidth / ANSWER_TEXTURE_ASPECT;

		mesh.position.set(0, current.y, current.z);
		mesh.scale.set(baseWidth * current.scale, baseHeight * current.scale, 1);
		mesh.quaternion.copy(state.camera.quaternion);
		mesh.rotateX(current.tiltX);
		mesh.rotateY(current.tiltY);
		mesh.rotateZ(current.tiltZ);

		const activeMaterial = mesh.material as THREE.ShaderMaterial;
		activeMaterial.uniforms.uOpacity.value = current.opacity;
		activeMaterial.uniforms.uBlur.value = current.blur;
		activeMaterial.uniforms.uIntensity.value = current.intensity;
	});

	return (
		<mesh
			ref={meshRef}
			material={material}
			renderOrder={1}
			frustumCulled={false}
		>
			<planeGeometry args={[1, 1]} />
		</mesh>
	);
}
