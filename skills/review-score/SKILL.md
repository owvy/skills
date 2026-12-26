---
name: review-score
description: How a review ends with an honest confidence score out of 10, and when a pull request is ready. Use at the end of every code, UI, usability or copy review, and before marking a pull request ready to merge.
---

# Review score

The score says how sure the reviewer is that the change is right in the area they reviewed. It measures what was checked. It is not a grade for the author: a review with no findings still scores low when it couldn't see enough.

| Score | Means                                                                                        |
| ----- | -------------------------------------------------------------------------------------------- |
| 10    | Everything in this area was checked by running it or looking at it, and nothing is open.     |
| 8–9   | Checked. What remains is optional, or a small corner that could not hide a blocking finding. |
| 5–7   | A real gap: a state, screen, language or path was not checked, or an unproven risk is open.  |
| 0–4   | A blocking finding is open, or the main path of the change was never checked.                |

Three short lines go with it:

- **Why:** what was checked and how (the command, the screen and its size, the languages).
- **To reach 10:** the exact fix, test or check that would remove the doubt.
- **Not checked:** what the reviewer could not check. "Nothing" only when that is true.

## Rules

- An open blocking finding caps the score at 4.
- A review that ran no command and looked at no screen scores at most 7. Reading finds problems; running proves them.
- **Approve** needs 8 or more. Below that the verdict is **Request changes**.
- Score each review on its own evidence, before looking at the other scores.
- When the change doesn't touch the review's area, say what you looked at to be sure, and score 10.
- Raise a score only with new evidence, never by arguing with the reason.

## When a pull request is ready

Every review scores 8 or more. The lowest score decides, never the average.

Below 8, close the gap named under **To reach 10**, then run that review again, plus any other whose area the fix touched. When the gap needs something you don't have (a real phone, an account, a person's judgement), leave the score as it is, say so, and let the person who owns the project decide.

Put the latest scores in the pull request description, with the commit they were given on. A later push makes them stale: run the reviews it touched again and update the table.

```md
## Reviews (at a1b2c3d)

| Review               | Score | Verdict         | To reach 10                   |
| -------------------- | ----- | --------------- | ----------------------------- |
| staff-code-review    | 9/10  | Approve         | Integration tests not run     |
| clueless-user-review | 10/10 | Approve         | Nothing                       |
| ux-writing           | 7/10  | Request changes | Czech text not seen on screen |
```

This pull request is not ready: the 7 holds it back until someone looks at the Czech screen.
