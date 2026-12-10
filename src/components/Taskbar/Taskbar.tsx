import Button from '@/components/Button';
import { useDesktopMode } from '@/state/DesktopMode';
import { useI18n } from '@/state/I18n';
import { useTheme } from '@/state/Theme';
import './Taskbar.css';

interface TaskbarProps {
	menuOpen: boolean;
	onMenuClick: () => void;
}

export default function Taskbar({ menuOpen, onMenuClick }: TaskbarProps) {
	const { scrollable } = useDesktopMode();
	const { theme, toggleTheme } = useTheme();
	const { locale, setLocale, t } = useI18n();

	return (
		<div
			role='toolbar'
			aria-label={t('taskbar.aria')}
			className={scrollable ? 'Taskbar Taskbar--fixed' : 'Taskbar'}
		>
			<Button
				className='Taskbar__menu-button'
				height='90%'
				width='var(--size-7)'
				active={menuOpen}
				icon='saturn'
				onClick={onMenuClick}
				aria-haspopup='menu'
				aria-expanded={menuOpen}
				data-menu-toggle
			>
				{t('taskbar.menu')}
			</Button>

			<div className='Taskbar__actions'>
				<Button
					className='Taskbar__language-button'
					height='90%'
					width='auto'
					onClick={() => setLocale(locale === 'es' ? 'en' : 'es')}
					aria-label={t(
						locale === 'es'
							? 'taskbar.switchToEnglish'
							: 'taskbar.switchToSpanish',
					)}
				>
					{locale.toUpperCase()}
				</Button>

				<Button
					className='Taskbar__theme-button'
					height='90%'
					width='var(--size-5)'
					onClick={toggleTheme}
					aria-label={t('taskbar.toggleTheme')}
				>
					{theme === 'dark' ? '☾' : '☀'}
				</Button>
			</div>
		</div>
	);
}
