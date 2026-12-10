import { useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { en, es, type MessageCatalog } from '@/lib/i18n/index.ts';
import {
	I18nContext,
	type I18nContextValue,
	type Locale,
} from './I18nContext.ts';

const CATALOGS: Record<Locale, MessageCatalog> = { es, en };

const STORAGE_KEY = 'ok-locale';

function isLocale(value: unknown): value is Locale {
	return value === 'es' || value === 'en';
}

function readStoredLocale(): Locale | null {
	if (typeof localStorage === 'undefined') {
		return null;
	}
	const stored = localStorage.getItem(STORAGE_KEY);
	return isLocale(stored) ? stored : null;
}

function detectLocale(): Locale {
	if (typeof navigator === 'undefined') {
		return 'es';
	}
	for (const language of [...navigator.languages, navigator.language]) {
		const code = language.toLowerCase();
		if (code.startsWith('en')) {
			return 'en';
		}
		if (code.startsWith('es')) {
			return 'es';
		}
	}
	return 'es';
}

export function I18nProvider({ children }: { children?: ReactNode }) {
	const [locale, setLocale] = useState<Locale>(
		() => readStoredLocale() ?? detectLocale(),
	);

	useLayoutEffect(() => {
		document.documentElement.lang = locale;
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem(STORAGE_KEY, locale);
		}
	}, [locale]);

	const value = useMemo<I18nContextValue>(
		() => ({
			locale,
			setLocale,
			t: (key) => CATALOGS[locale][key] ?? key,
		}),
		[locale],
	);

	return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
