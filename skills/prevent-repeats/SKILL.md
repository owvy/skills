---
name: prevent-repeats
description: Turn a mistake that happened twice into a check that makes it impossible. Use when someone corrects you for something a written rule already covers, when a review finding repeats an earlier one, or when adding a rule to AGENTS.md or CLAUDE.md.
---

# Prevent repeats

A written rule only works on whoever reads it. When the same mistake is corrected twice, change the repository so a third time fails by itself. Do this without being asked.

## Pick the strongest check that fits

Go down the list and stop at the first that works:

1. **Structure.** One owner for each piece of state, one supported way to do the task. Delete the old way, so nobody copies it.
2. **Types.** The wrong code doesn't compile.
3. **Lint rule or script.** Its message names the right file or function to use. If the bad pattern is already common, list the existing places as reviewed and fail only on new ones. That list only gets shorter.
4. **Test.** It fails when the behaviour breaks.
5. **Docs or a skill.** Only for judgement calls, because nothing fails when they're skipped.

## Steps

1. Name the mistake and the places it happened. Done when you have at least one real example from this repository.
2. Add the check. **Show it failing on the real mistake first**, then fix the mistake and show it passing. A check you have never seen fail proves nothing.
3. Record it where the project lists its rules, as one row: the rule, and what enforces it. Mark rules nothing enforces as **review only**, so the gaps are visible. If there is no such list, start one in `AGENTS.md`:

   ```md
   | Rule                                            | Enforced by             |
   | ----------------------------------------------- | ----------------------- |
   | Environment variables are read only in `env.ts` | ESLint `no-process-env` |
   | Names use the words customers use               | Review only             |
   ```

4. Shorten the written rule. Once a check holds it, the text only needs to say why.

A check that fits in a few files goes in the same pull request as the fix. Propose a bigger one separately, and say what it would have caught.

<!-- Adapted from the `correct` skill in pstack (https://github.com/cursor/plugins/tree/main/pstack), MIT, © 2026 Lauren Tan. -->
