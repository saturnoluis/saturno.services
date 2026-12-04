import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Content from '@/components/Content';
import Window from '@/components/Window';
import Button from '@/components/Button';
import Fieldset from '@/components/Fieldset';
import Icon from '@/components/Icon';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import { useRandomWindowPosition } from '@/state/useRandomWindowPosition';
import './ContactView.css';

const WINDOW_WIDTH = 900;
const WINDOW_HEIGHT = 800;
const EMAIL = 'luis@saturno.services';
const WHATSAPP_URL = 'https://wa.me/34999999999';

export default function ContactView() {
	const position = useRandomWindowPosition(WINDOW_WIDTH, WINDOW_HEIGHT);
	const { t } = useI18n();
	const [copied, setCopied] = useState(false);
	const copiedTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

	usePageTitle(t('contact.title'));

	useEffect(
		() => () => {
			if (copiedTimeout.current) {
				clearTimeout(copiedTimeout.current);
			}
		},
		[],
	);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
			if (copiedTimeout.current) {
				clearTimeout(copiedTimeout.current);
			}
			copiedTimeout.current = setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	};

	return (
		<Window
			width={WINDOW_WIDTH}
			height={WINDOW_HEIGHT}
			top={position.top}
			left={position.left}
			title={t('contact.title')}
			controls={[
				{
					label: '?',
					title: t('contact.help'),
					action: () => console.log('help'),
				},
				{ label: '✖', title: t('contact.close'), action: '/' },
			]}
			footer={
				<div className='ContactView__social-links'>
					<ul>
						<li>
							<Button
								className='ContactView__social-link'
								to='https://www.linkedin.com/in/saturnoluis'
								target='_blank'
								rel='noreferrer'
								aria-label='LinkedIn'
							>
								<Icon name='linkedin' />
								<span className='ContactView__social-link-label'>
									LinkedIn
								</span>
							</Button>
						</li>
						<li>
							<Button
								className='ContactView__social-link'
								to='https://github.com/saturnoluis'
								target='_blank'
								rel='noreferrer'
								aria-label='GitHub'
							>
								<Icon name='github' />
								<span className='ContactView__social-link-label'>
									GitHub
								</span>
							</Button>
						</li>
						<li>
							<Button
								className='ContactView__social-link'
								to='https://www.instagram.com/saturnoluis'
								target='_blank'
								rel='noreferrer'
								aria-label='Instagram'
							>
								<Icon name='instagram' />
								<span className='ContactView__social-link-label'>
									Instagram
								</span>
							</Button>
						</li>
						<li>
							<Button
								className='ContactView__social-link'
								onClick={copyEmail}
								aria-label={t('contact.copyEmail')}
							>
								<Icon name='envelope' />
								<span className='ContactView__social-link-label'>
									{copied
										? t('contact.copied')
										: t('contact.copyEmail')}
								</span>
							</Button>
						</li>
					</ul>
				</div>
			}
		>
			<Content variant='sunken'>
				<div className='ContactView'>
					<header className='ContactView__hero'>
						<h1>{t('contact.title')}</h1>
						<p>{t('contact.hero.body')}</p>
					</header>

					<div className='ContactView__before'>
						<Content variant='sunken' overflowY='hidden'>
							<div className='ContactView__before-inner'>
								<h2>{t('contact.before.title')}</h2>
								<p>{t('contact.before.body')}</p>
								<ul>
									<li>{t('contact.before.item1')}</li>
									<li>{t('contact.before.item2')}</li>
								</ul>
								<p>
									{t('contact.before.services')}
									<Link
										className='ContactView__services-link'
										to='/services'
									>
										{t('contact.before.servicesLink')}
									</Link>
									.
								</p>
							</div>
						</Content>
					</div>

					<aside className='ContactView__aside'>
						<img
							src='/images/me_selling_stuff.jpg'
							alt={t('contact.imageAlt')}
						/>
						<div className='ContactView__ctas'>
							<Button to={`mailto:${EMAIL}`}>
								<Icon name='email-me' />
								{t('contact.email')}
							</Button>
							<Button
								to={WHATSAPP_URL}
								target='_blank'
								rel='noreferrer'
							>
								<Icon name='message-me' />
								{t('contact.whatsapp')}
							</Button>
						</div>
					</aside>

					<div className='ContactView__commitment'>
						<Fieldset title={t('contact.commitment.title')}>
							<p className='ContactView__commitment-lead'>
								{t('contact.commitment.lead')}
							</p>
							<p>{t('contact.commitment.body')}</p>
						</Fieldset>
					</div>
				</div>
			</Content>
		</Window>
	);
}
