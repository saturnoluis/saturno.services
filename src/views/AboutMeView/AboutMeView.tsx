import Content from '@/components/Content';
import Window from '@/components/Window';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useRandomWindowPosition } from '@/state/useRandomWindowPosition';
import './AboutMeView.css';

const WINDOW_WIDTH = 900;
const WINDOW_HEIGHT = 780;

export default function AboutMeView() {
	const position = useRandomWindowPosition(WINDOW_WIDTH, WINDOW_HEIGHT);
	const { t } = useI18n();
	usePageTitle(t('about.title'));

	return (
		<Window
			width={WINDOW_WIDTH}
			height={WINDOW_HEIGHT}
			top={position.top}
			left={position.left}
			title={t('about.title')}
			controls={[
				{
					label: '?',
					title: t('about.help'),
					action: () => console.log('help'),
				},
				{ label: '✖', title: t('about.close'), action: '/' },
			]}
		>
			<Content variant='sunken'>
				<div className='AboutMeView'>
					<div className='AboutMeView__image'>
						<img
							src='/images/me_and_napo.jpg'
							alt={t('about.imageAlt')}
						/>
					</div>
					<div className='AboutMeView__body'>
						<h1>{t('about.greeting')}</h1>
						<p className='AboutMeView__subtitle'>
							{t('about.subtitle')}
						</p>
						<p>{t('about.body.1')}</p>
						<p>{t('about.body.2')}</p>
						<p>{t('about.body.3')}</p>
					</div>
					<div className='AboutMeView__more'>
						<h2>{t('about.more.title')}</h2>
						<p>{t('about.more.body')}</p>
					</div>
				</div>
			</Content>
		</Window>
	);
}
