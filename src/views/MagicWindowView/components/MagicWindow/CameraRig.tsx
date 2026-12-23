import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
	shaking: boolean;
	reducedMotion: boolean;
}

const BASE_Z = 6;
const SHAKE_DAMPING = 9;

export default function CameraRig({ shaking, reducedMotion }: CameraRigProps) {
	const shakeRef = useRef(0);

	useFrame((state, delta) => {
		const camera = state.camera;
		const dt = Math.min(delta, 0.05);
		const target = shaking && !reducedMotion ? 1 : 0;
		shakeRef.current = THREE.MathUtils.damp(
			shakeRef.current,
			target,
			SHAKE_DAMPING,
			dt,
		);

		const time = state.clock.elapsedTime;
		const idle = reducedMotion ? 0 : 1;
		const shake = shakeRef.current;

		camera.position.set(
			Math.sin(time * 0.12) * 0.08 * idle +
				Math.sin(time * 43) * 0.035 * shake,
			Math.cos(time * 0.095) * 0.05 * idle +
				Math.cos(time * 37) * 0.03 * shake,
			BASE_Z,
		);
		camera.lookAt(0, 0, -2);
		camera.rotation.z += Math.sin(time * 47) * 0.007 * shake;
	});

	return null;
}
