import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { hexToSrgb } from '@/lib/color';
import type { MagicWindowPalette } from './palette';

interface MotesProps {
	palette: MagicWindowPalette;
	shaking: boolean;
	reducedMotion: boolean;
}

const MOTE_COUNT = 96;
const NEAR_Z = 1.5;
const FAR_Z = -14;
const SHAKE_DAMPING = 9;

const vertexShader = `
attribute float aPhase;
attribute float aSpeed;
attribute float aSize;
attribute float aTint;

uniform float uTime;
uniform vec2 uSpread;
uniform float uShake;
uniform float uReduced;
uniform float uPixelRatio;

varying float vAlpha;
varying float vTint;

void main() {
	float t = uTime * aSpeed + aPhase;
	float motion = 1.0 - uReduced;
	vec3 p = vec3(
		position.x * uSpread.x + sin(t * 0.6) * 0.07 * motion,
		position.y * uSpread.y + cos(t * 0.45 + aPhase) * 0.09 * motion,
		position.z
	);

	p.x += sin(t * 17.0 + aPhase * 4.0) * 0.05 * uShake;
	p.y += cos(t * 14.0 + aPhase * 6.0) * 0.05 * uShake;

	vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
	gl_Position = projectionMatrix * mvPosition;

	float depth = max(-mvPosition.z, 0.1);
	float nearFade = smoothstep(0.5, 2.2, depth);
	float farFade = 1.0 - smoothstep(12.0, 19.0, depth);
	float twinkle = 0.6 + 0.4 * sin(t * 1.0 + aPhase * 2.0);
	vAlpha = mix(
		nearFade * farFade * twinkle,
		nearFade * farFade * 0.28,
		uReduced
	);
	vAlpha *= 1.0 + uShake * 0.65;
	vTint = aTint;

	gl_PointSize =
		aSize * uPixelRatio * (7.0 / depth) * (1.0 + uShake * 0.4);
}
`;

const fragmentShader = `
uniform vec3 uColorA;
uniform vec3 uColorB;

varying float vAlpha;
varying float vTint;

void main() {
	vec2 center = gl_PointCoord - 0.5;
	float d = length(center);
	if (d > 0.5) discard;

	float glow = exp(-d * d * 18.0);
	float alpha = glow * vAlpha;
	if (alpha < 0.002) discard;

	vec3 color = mix(uColorA, uColorB, vTint);
	gl_FragColor = vec4(color, alpha);
}
`;

function seededRandom(seed: number): () => number {
	let state = seed >>> 0;
	return () => {
		state += 0x6d2b79f5;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

function buildMoteGeometry(): THREE.BufferGeometry {
	const random = seededRandom(1337);
	const positions = new Float32Array(MOTE_COUNT * 3);
	const phases = new Float32Array(MOTE_COUNT);
	const speeds = new Float32Array(MOTE_COUNT);
	const sizes = new Float32Array(MOTE_COUNT);
	const tints = new Float32Array(MOTE_COUNT);

	for (let i = 0; i < MOTE_COUNT; i += 1) {
		positions[i * 3] = (random() * 2 - 1) * 1.15;
		positions[i * 3 + 1] = (random() * 2 - 1) * 1.15;
		positions[i * 3 + 2] = THREE.MathUtils.lerp(FAR_Z, NEAR_Z, random());
		phases[i] = random() * Math.PI * 2;
		speeds[i] = 0.18 + random() * 0.5;
		sizes[i] = 2 + random() ** 2.2 * 6;
		tints[i] = random() > 0.78 ? 1 : 0;
	}

	const geometry = new THREE.BufferGeometry();
	geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
	geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
	geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
	geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
	geometry.setAttribute('aTint', new THREE.BufferAttribute(tints, 1));
	return geometry;
}

export default function Motes({ palette, shaking, reducedMotion }: MotesProps) {
	const pointsRef = useRef<THREE.Points>(null);
	const geometry = useMemo(() => buildMoteGeometry(), []);
	const shakeRef = useRef(0);

	const material = useMemo(
		() =>
			new THREE.ShaderMaterial({
				uniforms: {
					uTime: { value: 0 },
					uSpread: { value: new THREE.Vector2(1, 1) },
					uShake: { value: 0 },
					uReduced: { value: 0 },
					uPixelRatio: { value: 1 },
					uColorA: {
						value: new THREE.Vector3(...hexToSrgb(palette.mote)),
					},
					uColorB: {
						value: new THREE.Vector3(
							...hexToSrgb(palette.moteSecondary),
						),
					},
				},
				vertexShader,
				fragmentShader,
				transparent: true,
				depthWrite: false,
				blending: THREE.AdditiveBlending,
				toneMapped: false,
			}),
		[palette.mote, palette.moteSecondary],
	);

	useEffect(
		() => () => {
			geometry.dispose();
		},
		[geometry],
	);

	useEffect(
		() => () => {
			material.dispose();
		},
		[material],
	);

	useFrame((state, delta) => {
		const dt = Math.min(delta, 0.05);
		const target = shaking && !reducedMotion ? 1 : 0;
		shakeRef.current = THREE.MathUtils.damp(
			shakeRef.current,
			target,
			SHAKE_DAMPING,
			dt,
		);

		const points = pointsRef.current;
		if (!points) return;
		const activeMaterial = points.material as THREE.ShaderMaterial;
		const { width, height, dpr } = state.viewport;
		activeMaterial.uniforms.uTime.value = state.clock.elapsedTime;
		activeMaterial.uniforms.uSpread.value.set(width * 0.62, height * 0.62);
		activeMaterial.uniforms.uShake.value = shakeRef.current;
		activeMaterial.uniforms.uReduced.value = reducedMotion ? 1 : 0;
		activeMaterial.uniforms.uPixelRatio.value = Math.min(dpr, 2);
	});

	return (
		<points
			ref={pointsRef}
			geometry={geometry}
			material={material}
			frustumCulled={false}
		/>
	);
}
