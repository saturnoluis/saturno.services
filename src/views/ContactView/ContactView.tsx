import Content from '@/components/Content';
import Window from '@/components/Window';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useRandomWindowPosition } from '@/state/useRandomWindowPosition';

const WINDOW_WIDTH = 480;
const WINDOW_HEIGHT = 360;

export default function ContactView() {
	const position = useRandomWindowPosition(WINDOW_WIDTH, WINDOW_HEIGHT);
	const { t } = useI18n();
	usePageTitle(t('contact.title'));

	return (
		<Window
			width={WINDOW_WIDTH}
			height={WINDOW_HEIGHT}
			top={position.top}
			left={position.left}
			title={t('contact.title')}
			controls={[{ label: '✖', title: t('about.close'), action: '/' }]}
		>
			<Content>
				<h1>{t('contact.title')}</h1>
			</Content>
		</Window>
	);
}
