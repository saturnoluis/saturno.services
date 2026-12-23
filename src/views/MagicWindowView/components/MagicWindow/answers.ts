const ANSWERS_PER_TONE = 12;
const TONES = ['positive', 'neutral', 'negative'] as const;

export type MagicWindowTone = (typeof TONES)[number];

export function pickMagicWindowAnswer(
	previousKey: string | null,
	random: () => number = Math.random,
): string {
	const tone = TONES[Math.floor(random() * TONES.length)] ?? 'positive';
	const prefix = `magicWindow.answers.${tone}.`;
	const previousIndex = previousKey?.startsWith(prefix)
		? Number(previousKey.slice(prefix.length)) - 1
		: -1;
	const validPrevious =
		Number.isInteger(previousIndex) &&
		previousIndex >= 0 &&
		previousIndex < ANSWERS_PER_TONE
			? previousIndex
			: -1;
	const poolSize =
		validPrevious === -1 ? ANSWERS_PER_TONE : ANSWERS_PER_TONE - 1;
	const poolIndex = Math.floor(random() * poolSize);
	const answerIndex =
		validPrevious !== -1 && poolIndex >= validPrevious
			? poolIndex + 1
			: poolIndex;

	return `${prefix}${answerIndex + 1}`;
}
