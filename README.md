# @owvy/skills

[Agent skills](https://agentskills.io) for careful work, for any project and any coding agent that reads them (Claude Code, Cursor, Codex and others).

| Skill                                                          | What it does                                                                                            |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [`staff-code-review`](skills/staff-code-review/SKILL.md)       | Reviews a change like the engineer who has to run it, and proves each bug by running something.         |
| [`clueless-user-review`](skills/clueless-user-review/SKILL.md) | Walks a feature as someone who isn't good with software, and says where they get stuck.                 |
| [`ux-writing`](skills/ux-writing/SKILL.md)                     | Writes and reviews buttons, errors, empty states, confirmations and their translations.                 |
| [`review-score`](skills/review-score/SKILL.md)                 | Ends every review with an honest score out of 10. A pull request is ready when the lowest is 8 or more. |
| [`sell-the-gain`](skills/sell-the-gain/SKILL.md)               | Writes selling copy that opens with the buyer's pain or gain, shows the feature as proof, and is true.  |

## Install

```sh
npm install --save-dev @owvy/skills skills
```

The [skills CLI](https://github.com/vercel-labs/skills) copies them to where your agent looks. Put it in the `prepare` script of your `package.json`, so they update with the package:

```json
"prepare": "skills sync --copy --no-gitignore -a claude-code -y"
```

Name your agents with `-a`, and commit the skills and `skills-lock.json` it writes: in CI the CLI fails when that file is out of date. That way everyone gets the same skills and sees their changes in pull requests. To leave a skill out, add `--exclude @owvy/skills#sell-the-gain`. The CLI sends anonymous usage data unless `DISABLE_TELEMETRY=1` is set.

## Make them fit your project

The skills hold the method. Your project holds the facts, and **your project's rules win** where the two differ. So don't edit the installed copies. Write the facts down where the skills look:

- **`AGENTS.md` or `CLAUDE.md`**: your hard rules, how to run the app and its tests, and links to your style guide, glossary and design system.
- **`docs/selling.md`**: who buys, their pains, and which claims are true. Start from [this template](skills/sell-the-gain/facts-template.md).

To have reviews run without asking, add this to `AGENTS.md`:

```md
Before marking a pull request ready, load and complete `staff-code-review`, `clueless-user-review` and `ux-writing`, and put their scores in the description (`review-score`).
When the same mistake is corrected twice, make it impossible: a type, then a lint rule, then a test, and docs last.
```

A skill you already have under the same name is never replaced. Delete your own copy to use this one.

## Goes well with

These cover what this package leaves out on purpose, so install them from their authors:

- [mattpocock/skills](https://github.com/mattpocock/skills): the work before a review, such as `grilling` (settle a plan), `tdd`, `diagnosing-bugs` and `prototype`.
- [pstack](https://github.com/cursor/plugins/tree/main/pstack): `correct` finds the mistakes agents repeat in a repository and makes each one impossible, and `create-verification-skill` writes a skill that drives your app like a user does. To install one: `npx skills add cursor/plugins/pstack/skills/correct`.

## Working on the skills

One folder per skill in `skills/`. `npm test` checks names, descriptions and links, and that no skill mentions one particular app. `npm run test:dist` installs the packed package in a new app with `skills sync`. Use Node 22.18 or later.

Some skills build on other people's work. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
