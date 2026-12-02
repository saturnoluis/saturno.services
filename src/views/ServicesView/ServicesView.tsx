import { useLayoutEffect, useEffect } from 'react';
import { useLocation } from 'react-router';
import Button from '@/components/Button';
import Content from '@/components/Content';
import Fieldset from '@/components/Fieldset';
import Window from '@/components/Window';
import { useDesktopMode } from '@/state/DesktopMode';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import './ServicesView.css';

const INDEX_ITEMS = [
	{ id: 'staff-augmentation', labelKey: 'services.index.1' },
	{ id: 'desarrollo-web', labelKey: 'services.index.2' },
	{ id: 'soluciones-digitales', labelKey: 'services.index.3' },
];

const TAB_ITEMS = [
	{ id: 'staff-augmentation', labelKey: 'services.tab.1' },
	{ id: 'desarrollo-web', labelKey: 'services.tab.2' },
	{ id: 'soluciones-digitales', labelKey: 'services.tab.3' },
];

interface Panel {
	id: string;
	imageSide: 'left' | 'right';
	titleKey: string;
	introKey: string;
	listTitleKey: string;
	itemKeys: string[];
	fieldsetLabelKey: string;
	fieldsetBodyKey: string;
}

const PANELS: Panel[] = [
	{
		id: 'staff-augmentation',
		imageSide: 'left',
		titleKey: 'services.panel1.title',
		introKey: 'services.panel1.intro',
		listTitleKey: 'services.panel1.listTitle',
		itemKeys: [
			'services.panel1.item1',
			'services.panel1.item2',
			'services.panel1.item3',
		],
		fieldsetLabelKey: 'services.panel1.fieldsetLabel',
		fieldsetBodyKey: 'services.panel1.fieldsetBody',
	},
	{
		id: 'desarrollo-web',
		imageSide: 'right',
		titleKey: 'services.panel2.title',
		introKey: 'services.panel2.intro',
		listTitleKey: 'services.panel2.listTitle',
		itemKeys: [
			'services.panel2.item1',
			'services.panel2.item2',
			'services.panel2.item3',
		],
		fieldsetLabelKey: 'services.panel2.fieldsetLabel',
		fieldsetBodyKey: 'services.panel2.fieldsetBody',
	},
	{
		id: 'soluciones-digitales',
		imageSide: 'left',
		titleKey: 'services.panel3.title',
		introKey: 'services.panel3.intro',
		listTitleKey: 'services.panel3.listTitle',
		itemKeys: [
			'services.panel3.item1',
			'services.panel3.item2',
			'services.panel3.item3',
			'services.panel3.item4',
		],
		fieldsetLabelKey: 'services.panel3.fieldsetLabel',
		fieldsetBodyKey: 'services.panel3.fieldsetBody',
	},
];

export default function ServicesView() {
	const { setScrollable } = useDesktopMode();
	const { t } = useI18n();
	const { hash } = useLocation();

	usePageTitle(t('services.title'));

	useLayoutEffect(() => {
		setScrollable(true);
		return () => setScrollable(false);
	}, [setScrollable]);

	useEffect(() => {
		if (!hash) return;
		const id = hash.slice(1);
		requestAnimationFrame(() => {
			document.getElementById(id)?.scrollIntoView();
		});
	}, [hash]);

	return (
		<div className='ServicesView'>
			<header className='ServicesView__header'>
				<h1>{t('services.title')}</h1>
				<p className='ServicesView__subtitle'>{t('services.subtitle')}</p>
			</header>

			<nav
				className='ServicesView__tabs'
				aria-label={t('services.index.title')}
			>
				{TAB_ITEMS.map((item, index) => (
					<a
						key={item.id}
						href={`#${item.id}`}
						className='ServicesView__tab'
					>
						<span className='ServicesView__tab-number'>
							{String(index + 1).padStart(2, '0')}.
						</span>
						{t(item.labelKey)}
					</a>
				))}
			</nav>

			<div className='ServicesView__layout'>
				<aside className='ServicesView__sidebar'>
					<Window
						static
						title={t('services.index.title')}
						className='ServicesView__index-window'
						controls={[
							{
								label: '?',
								title: t('services.help'),
								action: () => console.log('help'),
							},
							{
								label: '✖',
								title: t('services.close'),
								action: '/',
							},
						]}
					>
						<Content variant='sunken' overflowY='hidden'>
							<nav className='ServicesView__index'>
								{INDEX_ITEMS.map((item, index) => (
									<a
										key={item.id}
										href={`#${item.id}`}
										className='ServicesView__index-link'
									>
										<span className='ServicesView__index-number'>
											{String(index + 1).padStart(2, '0')}.
										</span>
										{t(item.labelKey)}
									</a>
								))}
							</nav>
						</Content>
					</Window>

					<Window
						static
						title={t('services.doubts.windowTitle')}
						className='ServicesView__doubts-window'
						controls={[
							{
								label: '?',
								title: t('services.help'),
								action: () => console.log('help'),
							},
							{
								label: '✖',
								title: t('services.close'),
								action: '/',
							},
						]}
					>
						<Content variant='sunken' overflowY='hidden'>
							<div className='ServicesView__doubts'>
								<h2>{t('services.doubts.title')}</h2>
								<p>{t('services.doubts.body')}</p>
								<Button to='/contact'>
									{t('services.doubts.cta')}
								</Button>
							</div>
						</Content>
					</Window>
				</aside>

				<main className='ServicesView__feed'>
					{PANELS.map((panel) => (
						<section
							key={panel.id}
							id={panel.id}
							className='ServicesView__panel'
						>
							<Window static className='ServicesView__panel-window'>
								<Content variant='sunken' overflowY='auto'>
									<article
										className={`ServicesView__panel-card ServicesView__panel-card--image-${panel.imageSide}`}
									>
										<img
											className='ServicesView__panel-image'
											src='/images/me_selling_stuff.jpg'
											alt={t('services.imageAlt')}
										/>
										<div className='ServicesView__panel-content'>
											<h2>{t(panel.titleKey)}</h2>
											<p className='ServicesView__panel-intro'>
												{t(panel.introKey)}
											</p>
											<h3 className='ServicesView__panel-list-title'>
												{t(panel.listTitleKey)}
											</h3>
											<ul className='ServicesView__panel-list'>
												{panel.itemKeys.map((key) => (
													<li key={key}>
														<strong>
															{t(`${key}.title`)}:
														</strong>{' '}
														{t(`${key}.body`)}
													</li>
												))}
											</ul>
											<Fieldset
												title={t(panel.fieldsetLabelKey)}
											>
												<p>{t(panel.fieldsetBodyKey)}</p>
											</Fieldset>
										</div>
									</article>
								</Content>
							</Window>
						</section>
					))}
				</main>
			</div>
		</div>
	);
}
