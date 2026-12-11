import { useState } from 'react';
import Content from '@/components/Content';
import Window from '@/components/Window';
import Button from '@/components/Button';
import Help from '@/components/Help';
import { Link } from 'react-router';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useRandomWindowPosition } from '@/state/useRandomWindowPosition';
import './AboutMeView.css';

const WINDOW_WIDTH = 1080;
const WINDOW_HEIGHT = 830;

export default function AboutMeView() {
	const position = useRandomWindowPosition(WINDOW_WIDTH, WINDOW_HEIGHT);
	const { t } = useI18n();
	const [helpOpen, setHelpOpen] = useState(false);
	usePageTitle(t('about.title'));

	return (
		<>
			<Window
				width={WINDOW_WIDTH}
				height={WINDOW_HEIGHT}
				top={position.top}
				left={position.left}
				title={t('about.title')}
				controls={[
					{
						icon: 'question',
						title: t('about.help'),
						action: () => setHelpOpen(true),
					},
					{ icon: 'close', title: t('about.close'), action: '/' },
				]}
				footer={
					<div className='AboutMeView__social-links'>
						<ul>
							<li>
								<Button
									className='AboutMeView__social-link'
									to='/contact'
									aria-label={t('about.social.contact')}
									icon='envelope'
								>
									<span className='AboutMeView__social-link-label'>
										{t('about.social.contact')}
									</span>
								</Button>
							</li>
							<li>
								<Button
									className='AboutMeView__social-link'
									to='https://www.linkedin.com/in/saturnoluis'
									target='_blank'
									rel='noreferrer'
									aria-label={t('social.linkedin')}
									icon='linkedin'
								>
									<span className='AboutMeView__social-link-label'>
										{t('social.linkedin')}
									</span>
								</Button>
							</li>
							<li>
								<Button
									className='AboutMeView__social-link'
									to='https://github.com/saturnoluis'
									target='_blank'
									rel='noreferrer'
									aria-label={t('social.github')}
									icon='github'
								>
									<span className='AboutMeView__social-link-label'>
										{t('social.github')}
									</span>
								</Button>
							</li>
							<li>
								<Button
									className='AboutMeView__social-link'
									to='https://www.instagram.com/saturnoluis'
									target='_blank'
									rel='noreferrer'
									aria-label={t('social.instagram')}
									icon='instagram'
								>
									<span className='AboutMeView__social-link-label'>
										{t('social.instagram')}
									</span>
								</Button>
							</li>
						</ul>
					</div>
				}
			>
				<Content variant='sunken'>
					<div className='AboutMeView'>
						<div className='AboutMeView__body'>
							<img
								src='/images/me_and_napo.jpg'
								alt={t('about.imageAlt')}
							/>
							<h1>{t('about.greeting')}</h1>
							<strong>{t('about.subtitle')}</strong>
							<p>{t('about.body.1')}</p>
							<p>{t('about.body.2')}</p>
							<p>{t('about.body.3')}</p>
						</div>
						<div className='AboutMeView__more'>
							<h2>{t('about.more.title')}</h2>
							<div className='AboutMeView__more-body'>
								<img
									src='/images/ss_about_me.jpg'
									alt={t('about.more.imageAlt')}
								/>
								<p>
									{t('about.more.body')}
									<Link
										className='AboutMeView__contact-link'
										to='/contact'
									>
										{t('about.more.contact')}
									</Link>
									.
								</p>
							</div>
						</div>
					</div>
				</Content>
			</Window>
			<Help
				open={helpOpen}
				title={t('about.help')}
				closeLabel={t('about.close')}
				onClose={() => setHelpOpen(false)}
			>
				<p>{t('about.helpBody')}</p>
			</Help>
		</>
	);
}
