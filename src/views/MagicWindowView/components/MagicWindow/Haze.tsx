import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { MagicWindowPalette } from './palette';

interface HazeProps {
	palette: MagicWindowPalette;
	reducedMotion: boolean;
}

const BLOB_SIZE = 256;

function createBlobTexture(): THREE.CanvasTexture {
	const canvas = document.createElement('canvas');
	canvas.width = BLOB_SIZE;
	canvas.height = BLOB_SIZE;
	const context = canvas.getContext('2d');

	if (!context) {
		return new THREE.CanvasTexture(canvas);
	}

	const center = BLOB_SIZE / 2;
	const gradient = context.createRadialGradient(
		center,
		center,
		0,
		center,
		center,
		center,
	);
	gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
	gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.55)');
	gradient.addColorStop(0.7, 'rgba(255, 255, 255, 0.14)');
	gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
	context.fillStyle = gradient;
	context.fillRect(0, 0, BLOB_SIZE, BLOB_SIZE);

	const texture = new THREE.CanvasTexture(canvas);
	texture.colorSpace = THREE.SRGBColorSpace;
	return texture;
}

export default function Haze({ palette, reducedMotion }: HazeProps) {
	const primaryRef = useRef<THREE.Mesh>(null);
	const secondaryRef = useRef<THREE.Mesh>(null);
	const blob = useMemo(() => createBlobTexture(), []);

	useEffect(() => () => blob.dispose(), [blob]);

	useFrame((state) => {
		const time = state.clock.elapsedTime;
		const motion = reducedMotion ? 0 : 1;
		const primary = primaryRef.current;
		const secondary = secondaryRef.current;

		if (primary) {
			primary.position.set(
				Math.sin(time * 0.08) * 0.35 * motion,
				0.2 + Math.cos(time * 0.065) * 0.25 * motion,
				-5.5,
			);
			primary.scale.set(
				8 + Math.sin(time * 0.095) * 0.6 * motion,
				5.8 + Math.cos(time * 0.075) * 0.4 * motion,
				1,
			);
			primary.rotation.z = Math.sin(time * 0.05) * 0.12 * motion;
			const primaryMaterial = primary.material as THREE.MeshBasicMaterial;
			primaryMaterial.opacity =
				0.34 + Math.sin(time * 0.125) * 0.05 * motion;
		}

		if (secondary) {
			secondary.position.set(
				0.2 + Math.cos(time * 0.06 + 1.4) * 0.4 * motion,
				-1.8 + Math.sin(time * 0.075 + 0.6) * 0.3 * motion,
				-3,
			);
			secondary.scale.set(
				7 + Math.cos(time * 0.09 + 0.5) * 0.5 * motion,
				4.8 + Math.sin(time * 0.068 + 1.1) * 0.35 * motion,
				1,
			);
			secondary.rotation.z = Math.cos(time * 0.045 + 0.4) * 0.1 * motion;
			const secondaryMaterial =
				secondary.material as THREE.MeshBasicMaterial;
			secondaryMaterial.opacity =
				0.26 + Math.sin(time * 0.105 + 0.9) * 0.04 * motion;
		}
	});

	return (
		<group>
			<mesh
				ref={primaryRef}
				position={[0, 0.2, -5.5]}
				scale={[8, 5.8, 1]}
				renderOrder={-1}
			>
				<planeGeometry args={[1, 1]} />
				<meshBasicMaterial
					map={blob}
					color={palette.hazePrimary}
					opacity={0.34}
					transparent
					blending={THREE.AdditiveBlending}
					depthWrite={false}
					toneMapped={false}
					fog={false}
				/>
			</mesh>
			<mesh
				ref={secondaryRef}
				position={[0.2, -1.8, -3]}
				scale={[7, 4.8, 1]}
				renderOrder={-1}
			>
				<planeGeometry args={[1, 1]} />
				<meshBasicMaterial
					map={blob}
					color={palette.hazeSecondary}
					opacity={0.26}
					transparent
					blending={THREE.AdditiveBlending}
					depthWrite={false}
					toneMapped={false}
					fog={false}
				/>
			</mesh>
		</group>
	);
}
