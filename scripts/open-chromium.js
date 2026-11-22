import { spawn } from 'node:child_process';

const url = process.argv[process.argv.length - 1];

spawn('flatpak', ['run', 'org.chromium.Chromium', '--incognito', url], {
	stdio: 'ignore',
	detached: true,
}).unref();
