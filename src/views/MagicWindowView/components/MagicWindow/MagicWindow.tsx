import {
	Component,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { useI18n } from '@/state/I18n';
import { useDeviceShake } from '@/state/useDeviceShake';
import { useReducedMotion } from '@/state/useReducedMotion';
import { useWallpaper } from '@/state/Wallpaper';
import { useWindowShake } from '@/state/useWindowShake';
import MagicWindowScene from './MagicWindowScene';
import { deriveMagicWindowPalette } from './palette';
import './MagicWindow.css';

const ANSWER_COUNT = 20;
const DOUBLE_ACTIVATION_MS = 400;
const DOUBLE_ACTIVATION_DISTANCE = 32;

interface ActiveAnswer {
	id: number;
	key: string;
}

interface LastTap {
	time: number;
	x: number;
	y: number;
}

interface CanvasBoundaryProps {
	fallback: ReactNode;
	children?: ReactNode;
}

interface CanvasBoundaryState {
	failed: boolean;
}

class CanvasBoundary extends Component<CanvasBoundaryProps, CanvasBoundaryState> {
	state: CanvasBoundaryState = { failed: false };

	static getDerivedStateFromError(): CanvasBoundaryState {
		return { failed: true };
	}

	render() {
		if (this.state.failed) {
			return this.props.fallback;
		}
		return this.props.children ?? null;
	}
}

function MagicWindowFallback({
	answerId,
	answerText,
}: {
	answerId: number | null;
	answerText: string | null;
}) {
	return (
		<div className='MagicWindow__fallback' aria-hidden='true'>
			{answerText && (
				<span key={answerId} className='MagicWindow__fallback-answer'>
					{answerText}
				</span>
			)}
		</div>
	);
}

export default function MagicWindow() {
	const { t } = useI18n();
	const { uniforms } = useWallpaper();
	const reducedMotion = useReducedMotion();
	const stageRef = useRef<HTMLDivElement>(null);
	const previousAnswerRef = useRef(-1);
	const revealIdRef = useRef(0);
	const lastTapRef = useRef<LastTap | null>(null);
	const [activeAnswer, setActiveAnswer] = useState<ActiveAnswer | null>(null);
	const [fontsReady, setFontsReady] = useState(false);

	const palette = useMemo(
		() => deriveMagicWindowPalette(uniforms.uColor1, uniforms.uColor3),
		[uniforms.uColor1, uniforms.uColor3],
	);

	useEffect(() => {
		let cancelled = false;
		const fontSet = document.fonts;
		const markReady = () => {
			if (!cancelled) {
				setFontsReady(true);
			}
		};

		if (!fontSet) {
			markReady();
			return;
		}

		fontSet.load('400 100px VT323').then(markReady, markReady);

		return () => {
			cancelled = true;
		};
	}, []);

	const revealAnswer = useCallback(() => {
		let index = Math.floor(Math.random() * ANSWER_COUNT);
		if (index === previousAnswerRef.current) {
			index = (index + 1) % ANSWER_COUNT;
		}
		previousAnswerRef.current = index;
		revealIdRef.current += 1;
		setActiveAnswer({
			id: revealIdRef.current,
			key: `magicWindow.answers.${index + 1}`,
		});
	}, []);

	const windowShake = useWindowShake(stageRef, revealAnswer);
	const deviceShake = useDeviceShake(revealAnswer, !windowShake.available);
	const doubleActivation = !windowShake.available && !deviceShake.available;
	const shaking = windowShake.shaking || deviceShake.shaking;

	const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
		if (!doubleActivation || !event.isPrimary) return;
		if (event.pointerType === 'mouse' && event.button !== 0) return;

		const now = Date.now();
		const lastTap = lastTapRef.current;
		const isDoubleTap =
			lastTap !== null &&
			now - lastTap.time <= DOUBLE_ACTIVATION_MS &&
			Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) <=
				DOUBLE_ACTIVATION_DISTANCE;

		if (isDoubleTap) {
			lastTapRef.current = null;
			revealAnswer();
			return;
		}

		lastTapRef.current = {
			time: now,
			x: event.clientX,
			y: event.clientY,
		};
	};

	const answerId = activeAnswer?.id ?? null;
	const answerText = activeAnswer ? t(activeAnswer.key) : null;
	const fallback = (
		<MagicWindowFallback answerId={answerId} answerText={answerText} />
	);

	return (
		<div
			ref={stageRef}
			className={
				shaking ? 'MagicWindow MagicWindow--shaking' : 'MagicWindow'
			}
			onPointerUp={onPointerUp}
		>
			<div className='MagicWindow__canvas'>
				<CanvasBoundary fallback={fallback}>
					<Canvas
						aria-hidden='true'
						style={{ pointerEvents: 'none' }}
						camera={{
							position: [0, 0, 6],
							fov: 35,
							near: 0.1,
							far: 40,
						}}
						dpr={[1, 2]}
						flat
						gl={{
							antialias: true,
							alpha: false,
							powerPreference: 'high-performance',
							stencil: false,
						}}
						fallback={fallback}
					>
						<MagicWindowScene
							answerId={answerId}
							answerText={answerText}
							palette={palette}
							shaking={shaking}
							reducedMotion={reducedMotion}
							fontsReady={fontsReady}
						/>
					</Canvas>
				</CanvasBoundary>
			</div>
			<p
				className='MagicWindow__live'
				aria-live='polite'
				aria-atomic='true'
			>
				{answerText ?? ''}
			</p>
		</div>
	);
}
