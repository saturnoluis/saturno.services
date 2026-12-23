import CameraRig from './CameraRig';
import AnswerLayer from './AnswerLayer';
import Haze from './Haze';
import Motes from './Motes';
import type { MagicWindowPalette } from './palette';

interface MagicWindowSceneProps {
	answerId: number | null;
	answerText: string | null;
	palette: MagicWindowPalette;
	shaking: boolean;
	reducedMotion: boolean;
	fontsReady: boolean;
}

export default function MagicWindowScene({
	answerId,
	answerText,
	palette,
	shaking,
	reducedMotion,
	fontsReady,
}: MagicWindowSceneProps) {
	return (
		<>
			<color attach='background' args={['#000000']} />
			<CameraRig shaking={shaking} reducedMotion={reducedMotion} />
			<Haze palette={palette} reducedMotion={reducedMotion} />
			<Motes
				palette={palette}
				shaking={shaking}
				reducedMotion={reducedMotion}
			/>
			<AnswerLayer
				answerId={answerId}
				answerText={answerText}
				palette={palette}
				reducedMotion={reducedMotion}
				fontsReady={fontsReady}
			/>
		</>
	);
}
