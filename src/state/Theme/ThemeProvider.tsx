import {
	useEffect,
	useLayoutEffect,
	useMemo,
	useState,
	type ReactNode,
} from 'react';
import { readExpiring, writeExpiring } from '@/lib/expiringStorage.ts';
import {
	ThemeContext,
	type Theme,
	type ThemeContextValue,
} from './ThemeContext.ts';

const STORAGE_KEY = 'ok-theme';

function readStoredTheme(): Theme | null {
	const stored = readExpiring<unknown>(STORAGE_KEY);
	return stored === 'light' || stored === 'dark' ? stored : null;
}

function readSystemTheme(): Theme {
	if (typeof window === 'undefined') {
		return 'dark';
	}
	return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function ThemeProvider({ children }: { children?: ReactNode }) {
	const [theme, setTheme] = useState<Theme>(
		() => readStoredTheme() ?? readSystemTheme(),
	);
	const [manual, setManual] = useState(() => readStoredTheme() !== null);

	useLayoutEffect(() => {
		document.documentElement.dataset.theme = theme;
	}, [theme]);

	useEffect(() => {
		if (manual) {
			return;
		}
		const media = matchMedia('(prefers-color-scheme: light)');
		const onChange = () => setTheme(media.matches ? 'light' : 'dark');
		media.addEventListener('change', onChange);
		return () => media.removeEventListener('change', onChange);
	}, [manual]);

	const value = useMemo<ThemeContextValue>(
		() => ({
			theme,
			toggleTheme: () => {
				setTheme((previous) => {
					const next = previous === 'light' ? 'dark' : 'light';
					writeExpiring(STORAGE_KEY, next);
					return next;
				});
				setManual(true);
			},
		}),
		[theme],
	);

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
}
