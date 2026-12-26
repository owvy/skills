// Checks every skill the way an agent meets it: a name and description it can
// load, links that open, other skills it can really call, and nothing that
// belongs to one app.

import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'vitest';

const root = path.resolve(import.meta.dirname, '..');
const skillsFolder = path.join(root, 'skills');
const names = readdirSync(skillsFolder);
const readme = readFileSync(path.join(root, 'README.md'), 'utf8');

// Skills are for any project, so the apps they came from are never named.
const APP_WORDS = /karamelo|fotim|rolinho|gabriel|mantine|prisma|trpc|\bpets?\b/iu;

const read = (...parts: readonly string[]): string => readFileSync(path.join(skillsFolder, ...parts), 'utf8');

const field = (text: string, key: string): string =>
	new RegExp(String.raw`^---\n[\s\S]*?^${key}: (?<value>.+)$[\s\S]*?^---$`, 'mu').exec(text)?.groups?.['value'] ?? '';

describe('README', () => {
	it('lists exactly the skills in the repository', () => {
		const listed = readme
			.matchAll(/^\| \[`(?<name>[^`]+)`\]/gmu)
			.map((match) => match.groups?.['name'] ?? '')
			.toArray();

		assert.deepEqual(
			listed.toSorted((a, b) => a.localeCompare(b)),
			names.toSorted((a, b) => a.localeCompare(b)),
		);
	});
});

for (const name of names) {
	describe(name, () => {
		const skill = read(name, 'SKILL.md');
		const files = readdirSync(path.join(skillsFolder, name));
		const description = field(skill, 'description');

		it('has a name that matches its folder and a description agents can load', () => {
			assert.equal(field(skill, 'name'), name);
			assert.ok(description.length > 0 && description.length <= 1024, 'description is 1 to 1024 characters');
			assert.doesNotMatch(description, /[<>]|: /u, 'no angle brackets, and no ": ", which breaks the YAML');
			assert.match(description, /\bUse (?:when|for|before|at)\b/u, 'the description says when to use the skill');
		});

		it('stays short enough to load whole', () => {
			assert.ok(skill.split('\n').length <= 200, 'move reference material to a file beside SKILL.md');
		});

		it('links only to files that ship, and ships only files it links to', () => {
			const linked = skill
				.matchAll(/\]\((?<file>[^):#]+)\)/gu)
				.map((match) => match.groups?.['file'] ?? '')
				.toArray();

			for (const file of linked) {
				assert.ok(existsSync(path.join(skillsFolder, name, file)), `${file} exists`);
			}

			assert.deepEqual(
				files.filter((file) => file !== 'SKILL.md' && !linked.includes(file)),
				[],
			);
		});

		it('names only skills from this repository', () => {
			const used = skill
				.matchAll(/`(?<other>[a-z-]+)` skill\b/gu)
				.map((match) => match.groups?.['other'] ?? '')
				.toArray();

			// Credits to other people's skills sit in the closing comment.
			assert.deepEqual(
				used.filter((other) => !names.includes(other) && !skill.includes(`from the \`${other}\` skill in`)),
				[],
			);
		});

		it('says nothing about one particular app', () => {
			for (const file of files) {
				assert.doesNotMatch(read(name, file), APP_WORDS, file);
			}
		});
	});
}
