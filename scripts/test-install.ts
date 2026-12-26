// Installs this repository's skills into a new app with the skills CLI, the way
// an app does from GitHub: catches a skill the CLI can't find or read.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const app = mkdtempSync(path.join(tmpdir(), 'owvy-skills-app-'));

const run = (command: string, commandArguments: readonly string[]): string =>
	execFileSync(command, commandArguments, {
		cwd: app,
		encoding: 'utf8',
		env: { ...process.env, DISABLE_TELEMETRY: '1' },
		stdio: ['ignore', 'pipe', 'pipe'],
	});

const filesIn = (folder: string): string =>
	readdirSync(folder, { recursive: true, encoding: 'utf8' })
		.filter((file) => file.endsWith('.md'))
		.toSorted((a, b) => a.localeCompare(b))
		.join('\n');

try {
	run('git', ['init', '--quiet']);
	writeFileSync(path.join(app, 'package.json'), JSON.stringify({ name: 'app', private: true }));

	// The version of the skills CLI this repository pins.
	run(path.join(root, 'node_modules/.bin/skills'), ['add', root, '--skill', '*', '--copy', '-a', 'claude-code', '-y']);

	const expected = filesIn(path.join(root, 'skills'));
	const installed = filesIn(path.join(app, '.claude/skills'));

	if (installed !== expected) {
		throw new Error(`The skills CLI installed:\n${installed}\n\nbut the repository has:\n${expected}`);
	}

	console.log(`Every skill installs in a new app:\n${installed}`);
} finally {
	rmSync(app, { force: true, recursive: true });
}
