import { useEffect, useRef } from 'react';
import Button from '@/components/Button';
import { useI18n } from '@/state/I18n';
import { usePageTitle } from '@/state/usePageTitle';
import './NotFoundView.css';

export default function NotFoundView() {
	const { t } = useI18n();
	const headingRef = useRef<HTMLHeadingElement>(null);

	usePageTitle(t('notFound.title'));

	useEffect(() => {
		headingRef.current?.focus();
	}, []);

	return (
		<section className='NotFoundView'>
			<div className='NotFoundView__screen'>
				<p className='NotFoundView__brand'>SATURNO.SERVICES</p>
				<h1
					ref={headingRef}
					className='NotFoundView__title'
					tabIndex={-1}
				>
					404 · {t('notFound.title')}
				</h1>
				<p className='NotFoundView__body'>{t('notFound.body')}</p>
				<p className='NotFoundView__stop' aria-hidden='true'>
					*** STOP: 0x00000194 (PAGE_NOT_FOUND)
				</p>
				<Button to='/' className='NotFoundView__cta'>
					{t('notFound.cta')}
				</Button>
			</div>
		</section>
	);
}
