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
			className={
				scrollable ? 'Taskbar Taskbar--fixed Glass' : 'Taskbar Glass'
			}
		>
			<div className='Taskbar__navigation'>
				<Button
					className='Taskbar__menu-button'
					height='90%'
					width='var(--size-7)'
					active={menuOpen}
					icon='saturn'
					onClick={onMenuClick}
					aria-expanded={menuOpen}
					data-menu-toggle
				>
					{t('taskbar.menu')}
				</Button>

				<Button
					className='Taskbar__home-button'
					height='90%'
					width='var(--size-5)'
					to='/'
					icon='home'
					aria-label={t('menu.home.title')}
				/>
			</div>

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
					icon={theme === 'light' ? 'lights-on' : 'lights-off'}
					aria-label={t('taskbar.toggleTheme')}
				/>
			</div>
		</div>
	);
}
