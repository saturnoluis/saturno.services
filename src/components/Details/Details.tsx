import type { ReactNode } from 'react';
import Icon from '@/components/Icon';
import './Details.css';

interface DetailsProps {
	className?: string;
	expandedLabel: ReactNode;
	collapsedLabel: ReactNode;
	items: ReactNode[];
}

export default function Details({
	className,
	expandedLabel,
	collapsedLabel,
	items,
}: DetailsProps) {
	return (
		<details className={['Details', className].filter(Boolean).join(' ')}>
			<summary className='Details__summary'>
				<span className='Details__summary-open'>{expandedLabel}</span>
				<span className='Details__summary-closed'>{collapsedLabel}</span>
				<Icon name='chevron-down' className='Details__caret' />
			</summary>
			<ul className='Details__list'>
				{items.map((item, index) => (
					<li key={index}>{item}</li>
				))}
			</ul>
		</details>
	);
}
