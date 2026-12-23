import { useCallback, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { useI18n } from '@/state/I18n';
import { useDeviceShake } from '@/state/useDeviceShake';
import { useWindowShake } from '@/state/useWindowShake';
import './MagicWindow.css';

const ANSWER_COUNT = 20;
const MOTE_COUNT = 12;
const DOUBLE_ACTIVATION_MS = 400;
const DOUBLE_ACTIVATION_DISTANCE = 32;
const MOTES = Array.from({ length: MOTE_COUNT }, (_, index) => index);

interface ActiveAnswer {
	id: number;
	key: string;
}

interface LastTap {
	time: number;
	x: number;
	y: number;
}

export default function MagicWindow() {
	const { t } = useI18n();
	const stageRef = useRef<HTMLDivElement>(null);
	const previousAnswerRef = useRef(-1);
	const revealIdRef = useRef(0);
	const lastTapRef = useRef<LastTap | null>(null);
	const [activeAnswer, setActiveAnswer] = useState<ActiveAnswer | null>(null);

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

	return (
		<div
			ref={stageRef}
			className={
				shaking ? 'MagicWindow MagicWindow--shaking' : 'MagicWindow'
			}
			onPointerUp={onPointerUp}
		>
			<div className='MagicWindow__world' aria-hidden='true'>
				{MOTES.map((mote) => (
					<span key={mote} className='MagicWindow__mote' />
				))}
				{activeAnswer && (
					<div key={activeAnswer.id} className='MagicWindow__answer'>
						<span className='MagicWindow__answer-text'>
							{t(activeAnswer.key)}
						</span>
					</div>
				)}
			</div>
			<p
				className='MagicWindow__live'
				aria-live='polite'
				aria-atomic='true'
			>
				{activeAnswer ? t(activeAnswer.key) : ''}
			</p>
		</div>
	);
}
