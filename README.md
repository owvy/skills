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

## Recommended with these

Our skills cover reviewing and writing. For the rest of the work we use these, from [Matt Pocock's skills](https://github.com/mattpocock/skills) and [pstack](https://github.com/cursor/plugins/tree/main/pstack). They are not part of this package: they come from their authors, so you get their updates.

| When            | Skill                                                                                                                       | What it does                                                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Before building | [`grilling`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling) (Matt Pocock)                     | Questions you about a plan until nothing important is open.                                                                            |
| Before building | [`domain-modeling`](https://github.com/mattpocock/skills/tree/main/skills/engineering/domain-modeling) (Matt Pocock)        | Keeps a glossary and records the decisions that are hard to undo.                                                                      |
| Before building | [`prototype`](https://github.com/mattpocock/skills/tree/main/skills/engineering/prototype) (Matt Pocock)                    | Answers a design question with a throwaway version first.                                                                              |
| Building        | [`tdd`](https://github.com/mattpocock/skills/tree/main/skills/engineering/tdd) (Matt Pocock)                                | Writes the failing test before the code.                                                                                               |
| Fixing          | [`diagnosing-bugs`](https://github.com/mattpocock/skills/tree/main/skills/engineering/diagnosing-bugs) (Matt Pocock)        | Reproduces a bug and finds its cause before changing anything.                                                                         |
| Checking        | [`create-verification-skill`](https://github.com/cursor/plugins/tree/main/pstack/skills/create-verification-skill) (pstack) | Writes a skill for your project that drives the app like a user does. It saves it in `.cursor/skills`, so ask for your agent's folder. |
| Writing         | [`unslop`](https://github.com/cursor/plugins/tree/main/pstack/skills/unslop) (pstack)                                       | Removes the signs of AI writing from any text.                                                                                         |
| After a mistake | [`correct`](https://github.com/cursor/plugins/tree/main/pstack/skills/correct) (pstack)                                     | Finds the mistakes agents repeat and makes each one impossible.                                                                        |

For releases, [@owvy/ship](https://github.com/owvy/ship#agent-skills) brings its own skills (`release-notes`, `release-screenshots` and `ship-deploy`), because they describe its commands.

Add the ones you want to your `package.json`, and the `skills sync` you already run installs them too:

```json
"skills": [
  {
    "source": "mattpocock/skills",
    "skills": ["grilling", "domain-modeling", "prototype", "tdd", "diagnosing-bugs"]
  },
  {
    "source": "cursor/plugins/pstack/skills",
    "skills": ["create-verification-skill", "unslop", "correct"]
  }
]
```

`skills-lock.json` records the exact commit of each. Commit it with the skills, then run `npx skills update` when you want newer versions. The pstack ones run only when you call them by name, such as `/correct`.

## Working on the skills

One folder per skill in `skills/`. `npm test` checks names, descriptions and links, and that no skill mentions one particular app. `npm run test:dist` installs the packed package in a new app with `skills sync`. Use Node 22.18 or later.

Some skills build on other people's work. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
