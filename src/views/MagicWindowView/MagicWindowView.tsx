import Window from '@/components/Window';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useRandomWindowPosition } from '@/state/useRandomWindowPosition';
import MagicWindow from '@/views/MagicWindowView/components/MagicWindow';
import './MagicWindowView.css';

const WINDOW_WIDTH = 480;
const WINDOW_HEIGHT = 480;

export default function MagicWindowView() {
	const position = useRandomWindowPosition(WINDOW_WIDTH, WINDOW_HEIGHT);
	const { t } = useI18n();
	usePageTitle(t('magicWindow.title'));

	return (
		<Window
			className='MagicWindowView__window'
			width={WINDOW_WIDTH}
			height={WINDOW_HEIGHT}
			top={position.top}
			left={position.left}
			title={t('magicWindow.title')}
			help={{
				title: t('magicWindow.help'),
				dismissLabel: t('help.dismiss'),
				children: <p>{t('magicWindow.helpBody')}</p>,
			}}
			controls={[
				{ icon: 'close', title: t('magicWindow.close'), action: '/' },
			]}
		>
			<MagicWindow />
		</Window>
	);
}
