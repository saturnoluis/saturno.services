import { useLayoutEffect, useRef } from 'react';
import Window from '@/components/Window';
import Button from '@/components/Button';
import Content from '@/components/Content';
import Columns from '@/components/Columns';
import Icon from '@/components/Icon';
import Information from '@/components/Information';
import { useDesktopMode } from '@/state/DesktopMode';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useScrollProgress } from '@/state/useScrollProgress';
import { useScrollToTop } from '@/state/useScrollToTop';
import './HomeView.css';

const EXPERIENCE_KEYS = ['1', '2', '3'];

export default function HomeView() {
	const { setScrollable } = useDesktopMode();
	const { t } = useI18n();
	const rootRef = useRef<HTMLDivElement>(null);
	usePageTitle();
	useScrollProgress(rootRef, { start: 0.9 });
	useScrollToTop(rootRef);

	useLayoutEffect(() => {
		setScrollable(true);
		return () => setScrollable(false);
	}, [setScrollable]);

	return (
		<div ref={rootRef} className='HomeView'>
			{/* ---- Hero Section ---------------------------------------------- */}
			<section className='HomeView__hero'>
				<Window
					title={t('home.hero.windowTitle')}
					static
					className='HomeView__hero-window'
				>
					<Content variant='sunken'>
						<Columns columns={2} ratios={[1, 2]}>
							<div className='HomeView__hero-image'>
								<img
									src='/images/me_and_napo.jpg'
									alt={t('home.hero.imageAlt')}
								/>
							</div>
							<div className='HomeView__hero-content'>
								<Content variant='raised' overflowY='hidden'>
									<h1>{t('home.hero.h1')}</h1>
									<p>{t('home.hero.body')}</p>
								</Content>
								<Button to='/about-me' icon='star'>
									{t('home.hero.cta')}
								</Button>
							</div>
						</Columns>
					</Content>
				</Window>
				<a
					className='HomeView__scroll-cue'
					href='#services'
					aria-label={t('home.scrollCue')}
				>
					<Icon
						name='chevron-down'
						className='HomeView__scroll-cue-icon'
					/>
				</a>
			</section>

			{/* ---- Services Section ------------------------------------------ */}
			<section id='services' className='HomeView__services'>
				<div className='HomeView__services-container'>
					<Content variant='plain' overflowY='auto'>
						<h2 className='HomeView__services-title'>
							{t('home.services.title')}
						</h2>
						<p className='HomeView__services-subtitle'>
							{t('home.services.body')}
						</p>
					</Content>
					<Columns minWidth='16rem' columns={3}>
						<Window static className='HomeView__service-card'>
							<div className='HomeView__service-card-body'>
								<h2>{t('home.services.card1.title')}</h2>
								<p>{t('home.services.card1.body')}</p>
								<Information title={t('home.services.infoTitle')}>
									{t('home.services.card1.info')}
								</Information>
								<Button
									className='HomeView__service-card-link'
									to='/services#staff-augmentation'
								>
									{t('home.services.detailsShort')}
								</Button>
							</div>
						</Window>

						<Window static className='HomeView__service-card'>
							<div className='HomeView__service-card-body'>
								<h2>{t('home.services.card2.title')}</h2>
								<p>{t('home.services.card2.body')}</p>
								<Information title={t('home.services.infoTitle')}>
									{t('home.services.card2.info')}
								</Information>
								<Button
									className='HomeView__service-card-link'
									to='/services#desarrollo-web'
								>
									{t('home.services.detailsShort')}
								</Button>
							</div>
						</Window>

						<Window static className='HomeView__service-card'>
							<div className='HomeView__service-card-body'>
								<h2>{t('home.services.card3.title')}</h2>
								<p>{t('home.services.card3.body')}</p>
								<Information title={t('home.services.infoTitle')}>
									{t('home.services.card3.info')}
								</Information>
								<Button
									className='HomeView__service-card-link'
									to='/services#soluciones-digitales'
								>
									{t('home.services.detailsShort')}
								</Button>
							</div>
						</Window>
					</Columns>

					<div className='HomeView__services-more'>
						<Button to='/services' icon='cog' size='large'>
							{t('home.services.details')}
						</Button>
					</div>
				</div>
			</section>

			{/* ---- Sales Section ---------------------------------------------- */}
			<section className='HomeView__sales'>
				<Window
					title={t('home.sales.windowTitle')}
					static
					className='HomeView__sales-window'
				>
					<Content variant='sunken'>
						<h2>{t('home.sales.title')}</h2>
						<p>
							<img
								src='/images/ss_goals.jpg'
								alt={t('home.sales.imageAlt')}
							/>
							{t('home.sales.body')}
						</p>
						<Button to='/portfolio' icon='sparkles' size='large'>
							{t('home.sales.cta')}
						</Button>
					</Content>
				</Window>
			</section>

			{/* ---- Experience Section ------------------------------------------ */}
			<section className='HomeView__experience'>
				<div className='HomeView__experience-panel'>
					<div className='HomeView__experience-columns'>
						<h2 className='HomeView__experience-heading'>
							{t('home.experience.title')}
						</h2>
						<Columns columns={3} minWidth='16rem' gap={32} divided>
							{EXPERIENCE_KEYS.map((id) => (
								<div
									key={id}
									className='HomeView__experience-card'
								>
									<h2 className='HomeView__experience-title'>
										{t(`home.experience.${id}.title`)}
									</h2>
									<p>{t(`home.experience.${id}.body`)}</p>
								</div>
							))}
						</Columns>
					</div>
				</div>

				<Window
					title={t('home.contact.windowTitle')}
					static
					className='HomeView__contact-window'
				>
					<Content variant='sunken'>
						<div className='HomeView__contact-window-content'>
							<h2>{t('home.contact.h1')}</h2>
							<p>{t('home.contact.body')}</p>
							<Button to='/contact' icon='envelope' size='large'>
								{t('home.contact.cta')}
							</Button>
						</div>
					</Content>
				</Window>
			</section>
		</div>
	);
}
