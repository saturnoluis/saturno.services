const EXPIRY_HOURS = 24;
const TTL_MS = EXPIRY_HOURS * 60 * 60 * 1000;

interface ExpiringRecord<T> {
	value: T;
	savedAt: number;
}

export function readExpiring<T>(key: string): T | null {
	if (typeof localStorage === 'undefined') {
		return null;
	}
	const raw = localStorage.getItem(key);
	if (!raw) {
		return null;
	}
	try {
		const record = JSON.parse(raw) as ExpiringRecord<T>;
		if (
			typeof record.savedAt !== 'number' ||
			Date.now() - record.savedAt > TTL_MS
		) {
			localStorage.removeItem(key);
			return null;
		}
		return record.value;
	} catch {
		localStorage.removeItem(key);
		return null;
	}
}

export function writeExpiring<T>(key: string, value: T): void {
	if (typeof localStorage === 'undefined') {
		return;
	}
	const record: ExpiringRecord<T> = { value, savedAt: Date.now() };
	localStorage.setItem(key, JSON.stringify(record));
}
