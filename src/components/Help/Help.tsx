import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import Button from '@/components/Button';
import './Help.css';

interface HelpProps {
	open: boolean;
	title: string;
	closeLabel: string;
	onClose: () => void;
	children: ReactNode;
}

export default function Help({
	open,
	title,
	closeLabel,
	onClose,
	children,
}: HelpProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const titleId = useId();

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (open) {
			if (!dialog.open) {
				dialog.showModal();
			}
		} else if (dialog.open) {
			dialog.close();
		}
	}, [open]);

	return (
		<dialog
			ref={dialogRef}
			className='Help'
			aria-labelledby={titleId}
			onCancel={(event) => {
				event.preventDefault();
				onClose();
			}}
			onClick={(event) => {
				if (event.target === dialogRef.current) {
					onClose();
				}
			}}
		>
			<div className='Help__panel'>
				<header className='Help__header'>
					<span id={titleId} className='Help__title'>
						{title}
					</span>
					<Button
						className='Help__close'
						onClick={onClose}
						aria-label={closeLabel}
					>
						✖
					</Button>
				</header>
				<div className='Help__body'>{children}</div>
			</div>
		</dialog>
	);
}
