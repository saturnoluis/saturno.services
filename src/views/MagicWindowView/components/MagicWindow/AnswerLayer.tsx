import { useCallback, useEffect, useRef, useState } from 'react';
import AnswerPlane from './AnswerPlane';
import type { MagicWindowPalette } from './palette';

interface AnswerLayerProps {
	answerId: number | null;
	answerText: string | null;
	palette: MagicWindowPalette;
	reducedMotion: boolean;
	fontsReady: boolean;
}

interface RevealEntry {
	id: number;
	text: string;
	exiting: boolean;
}

export default function AnswerLayer({
	answerId,
	answerText,
	palette,
	reducedMotion,
	fontsReady,
}: AnswerLayerProps) {
	const [entries, setEntries] = useState<RevealEntry[]>([]);
	const lastIdRef = useRef<number | null>(null);

	useEffect(() => {
		if (answerId === null || answerText === null) return;

		if (lastIdRef.current === answerId) {
			setEntries((previous) => {
				const index = previous.findIndex(
					(entry) => entry.id === answerId,
				);
				if (index === -1 || previous[index].text === answerText) {
					return previous;
				}
				return previous.map((entry, entryIndex) =>
					entryIndex === index ? { ...entry, text: answerText } : entry,
				);
			});
			return;
		}

		lastIdRef.current = answerId;
		setEntries((previous) => [
			...previous.map((entry) =>
				entry.exiting ? entry : { ...entry, exiting: true },
			),
			{ id: answerId, text: answerText, exiting: false },
		]);
	}, [answerId, answerText]);

	const handleFinished = useCallback((id: number) => {
		setEntries((previous) => previous.filter((entry) => entry.id !== id));
	}, []);

	return (
		<>
			{entries.map((entry) => (
				<AnswerPlane
					key={entry.id}
					id={entry.id}
					text={entry.text}
					palette={palette}
					reducedMotion={reducedMotion}
					fontsReady={fontsReady}
					exiting={entry.exiting}
					onFinished={handleFinished}
				/>
			))}
		</>
	);
}
