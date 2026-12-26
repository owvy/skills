// Installs the packed package into a new app and runs `skills sync` there, the
// way an app would: catches a skill or file missing from `files`, or a skill
// the CLI can't read, before anything is published.

import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const packageRoot = path.resolve(import.meta.dirname, '..');
const work = mkdtempSync(path.join(tmpdir(), 'owvy-skills-package-'));
const app = path.join(work, 'app');

// Under `npm publish` npm passes its own settings down as npm_* variables. The
// npm commands here must not inherit them, or a dry run packs nothing.
const environment = {
	...Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^npm_/iu.test(name))),
	DISABLE_TELEMETRY: '1',
};

const run = (command: string, commandArguments: readonly string[], cwd = app): string =>
	execFileSync(command, commandArguments, {
		cwd,
		encoding: 'utf8',
		env: environment,
		stdio: ['ignore', 'pipe', 'pipe'],
	});

const filesIn = (folder: string): string =>
	readdirSync(folder, { recursive: true, encoding: 'utf8' })
		.filter((file) => file.endsWith('.md'))
		.toSorted((a, b) => a.localeCompare(b))
		.join('\n');

try {
	run('npm', ['pack', '--pack-destination', work], packageRoot);
	const tarball = readdirSync(work).find((name) => name.endsWith('.tgz'));

	if (tarball === undefined) {
		throw new Error('npm pack made no tarball');
	}

	mkdirSync(app);
	run('git', ['init', '--quiet']);
	writeFileSync(path.join(app, 'package.json'), JSON.stringify({ name: 'app', private: true }));
	run('npm', ['install', '--save-dev', '--no-audit', '--no-fund', '--ignore-scripts', path.join(work, tarball)]);

	// The skills CLI this repository pins, run inside the app.
	run(path.join(packageRoot, 'node_modules/.bin/skills'), [
		'sync',
		'--copy',
		'--no-gitignore',
		'--no-frozen-lockfile', // in CI the CLI refuses to add skills to the lock
		'-a',
		'claude-code',
		'-y',
	]);

	const expected = filesIn(path.join(packageRoot, 'skills'));
	const installed = filesIn(path.join(app, '.claude/skills'));

	if (installed !== expected) {
		throw new Error(`skills sync installed:\n${installed}\n\nbut the package has:\n${expected}`);
	}

	console.log(`skills sync installs every skill in a new app:\n${installed}`);
} finally {
	rmSync(work, { force: true, recursive: true });
}
