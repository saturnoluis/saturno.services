import { useLayoutEffect, useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import Button from '@/components/Button';
import Content from '@/components/Content';
import Fieldset from '@/components/Fieldset';
import Icon, { type IconName } from '@/components/Icon';
import Window from '@/components/Window';
import { useDesktopMode } from '@/state/DesktopMode';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useScrollToTop } from '@/state/useScrollToTop';
import './PortfolioView.css';

const INDEX_ITEMS = [
	{
		id: 'staff-augmentation',
		labelKey: 'portfolio.index.1',
		icon: 'handshake',
	},
	{ id: 'desarrollo-web', labelKey: 'portfolio.index.2', icon: 'code-block' },
] as const;

const TAB_ITEMS = [
	{ id: 'staff-augmentation', labelKey: 'portfolio.tab.1', icon: 'handshake' },
	{ id: 'desarrollo-web', labelKey: 'portfolio.tab.2', icon: 'code-block' },
] as const;

interface Project {
	id: string;
	mediaIcon: IconName;
	mediaLabel: string;
	mediaWide?: boolean;
	nameKey: string;
	metaKey: string;
	stack: string[];
	summaryKey: string;
	itemKeys: string[];
	detailsKeys?: string[];
	visitKey?: string;
	visitHref?: string;
	fieldsetLabelKey: string;
	quoteKey: string;
	authorKey: string;
}

interface Section {
	id: string;
	titleKey: string;
	mediaSide: 'left' | 'right';
	projects: Project[];
}

const SECTIONS: Section[] = [
	{
		id: 'staff-augmentation',
		titleKey: 'portfolio.section1.title',
		mediaSide: 'right',
		projects: [
			{
				id: 'reverse-fashion',
				mediaIcon: 'robot',
				mediaLabel: '16:10 Preview',
				mediaWide: true,
				nameKey: 'portfolio.p1.name',
				metaKey: 'portfolio.p1.meta',
				stack: ['Vue.js', 'TypeScript', 'Tailwind CSS'],
				summaryKey: 'portfolio.p1.summary',
				itemKeys: [
					'portfolio.p1.item1',
					'portfolio.p1.item2',
					'portfolio.p1.item3',
				],
				fieldsetLabelKey: 'portfolio.p1.fieldsetLabel',
				quoteKey: 'portfolio.p1.quote',
				authorKey: 'portfolio.p1.author',
			},
		],
	},
	{
		id: 'desarrollo-web',
		titleKey: 'portfolio.section2.title',
		mediaSide: 'left',
		projects: [
			{
				id: 'the-latin-bros',
				mediaIcon: 'code-block',
				mediaLabel: 'Screenshot',
				nameKey: 'portfolio.p2.name',
				metaKey: 'portfolio.p2.meta',
				stack: ['Eleventy (11ty)', 'HTML/CSS', 'Zero-JS', 'WebP'],
				summaryKey: 'portfolio.p2.summary',
				itemKeys: [
					'portfolio.p2.item1',
					'portfolio.p2.item2',
					'portfolio.p2.item3',
				],
				detailsKeys: [
					'portfolio.p2.detail1',
					'portfolio.p2.detail2',
					'portfolio.p2.detail3',
				],
				visitKey: 'portfolio.p2.visit',
				visitHref: 'https://thelatinbros.com',
				fieldsetLabelKey: 'portfolio.p2.fieldsetLabel',
				quoteKey: 'portfolio.p2.quote',
				authorKey: 'portfolio.p2.author',
			},
			{
				id: 'dulce-ilustra',
				mediaIcon: 'sparkles',
				mediaLabel: 'Screenshot',
				nameKey: 'portfolio.p3.name',
				metaKey: 'portfolio.p3.meta',
				stack: ['Eleventy (11ty)', 'Vanilla JS', 'CSS', 'Bilingüe ES/EN'],
				summaryKey: 'portfolio.p3.summary',
				itemKeys: [
					'portfolio.p3.item1',
					'portfolio.p3.item2',
					'portfolio.p3.item3',
				],
				detailsKeys: [
					'portfolio.p3.detail1',
					'portfolio.p3.detail2',
					'portfolio.p3.detail3',
				],
				visitKey: 'portfolio.p3.visit',
				visitHref: 'https://dulceilustra.com',
				fieldsetLabelKey: 'portfolio.p3.fieldsetLabel',
				quoteKey: 'portfolio.p3.quote',
				authorKey: 'portfolio.p3.author',
			},
		],
	},
];

export default function PortfolioView() {
	const { setScrollable } = useDesktopMode();
	const { t } = useI18n();
	const { hash } = useLocation();
	const rootRef = useRef<HTMLDivElement>(null);

	usePageTitle(t('portfolio.title'));
	useScrollToTop(rootRef);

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
		<div ref={rootRef} className='PortfolioView'>
			<Window static>
				<header className='PortfolioView__header'>
					<h1>{t('portfolio.title')}</h1>
					<p className='PortfolioView__subtitle'>
						{t('portfolio.subtitle')}
					</p>
				</header>
			</Window>
			<nav
				className='PortfolioView__tabs'
				aria-label={t('portfolio.index.title')}
			>
				{TAB_ITEMS.map((item) => (
					<a
						key={item.id}
						href={`#${item.id}`}
						className='PortfolioView__tab'
						aria-label={t(item.labelKey)}
					>
						<Icon
							name={item.icon}
							className='PortfolioView__tab-icon'
						/>
					</a>
				))}
			</nav>

			<div className='PortfolioView__layout'>
				<aside className='PortfolioView__sidebar'>
					<Window
						static
						title={t('portfolio.index.title')}
						className='PortfolioView__index-window'
					>
						<Content variant='sunken' overflowY='hidden'>
							<nav className='PortfolioView__index'>
								{INDEX_ITEMS.map((item) => (
									<a
										key={item.id}
										href={`#${item.id}`}
										className='PortfolioView__index-link'
									>
										<Icon
											name={item.icon}
											className='PortfolioView__index-icon'
										/>
										{t(item.labelKey)}
									</a>
								))}
							</nav>
						</Content>
					</Window>

					<Window
						static
						title={t('portfolio.cta.windowTitle')}
						className='PortfolioView__cta-window'
					>
						<Content variant='sunken' overflowY='hidden'>
							<div className='PortfolioView__cta'>
								<h2>{t('portfolio.cta.title')}</h2>
								<p>{t('portfolio.cta.body')}</p>
								<Button to='/contact' icon='envelope'>
									{t('portfolio.cta.button')}
								</Button>
							</div>
						</Content>
					</Window>
				</aside>

				<main className='PortfolioView__feed'>
					{SECTIONS.map((section) => (
						<section
							key={section.id}
							id={section.id}
							className='PortfolioView__section'
						>
							<h2 className='PortfolioView__section-header'>
								{t(section.titleKey)}
							</h2>
							<div className='PortfolioView__projects'>
								{section.projects.map((project) => {
									const visit =
										project.visitKey && project.visitHref ? (
											<Button
												to={project.visitHref}
												target='_blank'
												rel='noopener noreferrer'
											>
												{t(project.visitKey)}
											</Button>
										) : null;

									return (
										<Window
											key={project.id}
											static
											className='PortfolioView__project-window'
										>
											<Content
												variant='sunken'
												overflowY='auto'
											>
												<article
													className={`PortfolioView__project PortfolioView__project--media-${section.mediaSide}`}
												>
													<div className='PortfolioView__project-media'>
														<div
															className={`PortfolioView__media${project.mediaWide ? ' PortfolioView__media--wide' : ''}`}
														>
															<Icon
																name={
																	project.mediaIcon
																}
																className='PortfolioView__media-icon'
															/>
															<span className='PortfolioView__media-label'>
																{
																	project.mediaLabel
																}
															</span>
														</div>
														{visit}
													</div>
													<div className='PortfolioView__project-content'>
														<h3>
															{t(project.nameKey)}
														</h3>
														<p className='PortfolioView__project-meta'>
															{t(project.metaKey)}
														</p>
														<ul className='PortfolioView__tags'>
															{project.stack.map(
																(tag) => (
																	<li
																		key={tag}
																		className='PortfolioView__tag'
																	>
																		{tag}
																	</li>
																),
															)}
														</ul>
														<p className='PortfolioView__project-summary'>
															{t(
																project.summaryKey,
															)}
														</p>
														<ul className='PortfolioView__project-list'>
															{project.itemKeys.map(
																(key) => (
																	<li key={key}>
																		<strong>
																			{t(
																				`${key}.title`,
																			)}
																			:
																		</strong>{' '}
																		{t(
																			`${key}.body`,
																		)}
																	</li>
																),
															)}
														</ul>
														{project.detailsKeys && (
															<details className='PortfolioView__details'>
																<summary className='PortfolioView__summary'>
																	<span className='PortfolioView__summary-open'>
																		{t(
																			'portfolio.details.close',
																		)}
																	</span>
																	<span className='PortfolioView__summary-closed'>
																		{t(
																			'portfolio.details.open',
																		)}
																	</span>
																</summary>
																<ul className='PortfolioView__details-list'>
																	{project.detailsKeys.map(
																		(key) => (
																			<li
																				key={
																					key
																				}
																			>
																				{t(
																					key,
																				)}
																			</li>
																		),
																	)}
																</ul>
															</details>
														)}
														<Fieldset
															title={t(
																project.fieldsetLabelKey,
															)}
														>
															<p className='PortfolioView__project-quote'>
																{t(
																	project.quoteKey,
																)}
															</p>
															<p className='PortfolioView__project-author'>
																{t(
																	project.authorKey,
																)}
															</p>
														</Fieldset>
														{visit}
													</div>
												</article>
											</Content>
										</Window>
									);
								})}
							</div>
						</section>
					))}
				</main>
			</div>
		</div>
	);
}
