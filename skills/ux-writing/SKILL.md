---
name: ux-writing
description: Write and review the words an app shows, such as labels, buttons, errors, empty states, confirmations, notifications, emails and help, and their translations. Use when writing or changing any text people read, and to review a change that touches such text.
---

# UX writing

Copy works when a busy person understands it on the first pass and knows what to do next.

The project's own voice comes first. Before writing, read its style guide, glossary or design system, and the copy around the change. A deliberate house choice is never a finding, and where a rule below disagrees with a written house rule, the house rule wins. Rewording to your taste is not a finding either: report a wording only where it misleads, leaves the reader stuck, names one thing two ways, breaks a written rule, or won't translate.

## 1. List the words first

Find every string the change shows, including the ones outside the markup: `aria-label`, `title`, `alt` and `placeholder`, page titles, notifications, validation and server errors, email subjects, and conditions that return text. Then list the noun for each thing and the verb for each action.

Done when each noun and verb is already used for the same thing elsewhere in the app, or is new on purpose and added to the glossary if there is one. One thing with two names ("Remove" in the menu, "Delete" in the message) is a finding.

## 2. Know who reads it

Staff, customers and administrators read different screens. For each surface, settle who reads it, in which language, and who is speaking. On a page a business shows its customers, "we" is unclear, so name the business. Internal words stay on internal screens.

## 3. Rules by element

**Say less.** One idea per line. Say what happens, not how the app makes it happen. Rare cases go in the help, once. If a screen needs a paragraph to be understood, the screen is too complex: report that instead of writing the paragraph.

- **Buttons and menu items** start with a verb and name the object when it isn't obvious: "Send invoice". The way out of a dialog is "Cancel", and its action button repeats the title's verb. Never "OK", "Yes", "No", "Submit" or "Confirm" alone.
- **Errors** say what failed and what to do next: "Couldn't save the invoice. Check your connection and try again." A field error sits by the field, says what to enter, and keeps what was typed. Codes, blame ("invalid", "illegal") and "Something went wrong" never reach a reader.
- **Every failure says something.** An action that fails silently looks like it worked. A raw server message is usually in the wrong words and the wrong language, so map it to written copy.
- **Progress and results match:** "Saving changes…" becomes "Changes saved". A partial result counts both sides: "9 of 12 imported. 3 need a fix."
- **Success** is short, in the past tense, and said once. Cut "successfully".
- **Undo before confirm.** What can be reversed happens at once and offers Undo. A confirmation is for what can't be: its title names the action and the object, its body says what is lost and who else it affects, and its button repeats the action. Never "Are you sure?".
- **Empty states** say what will appear here, plus the one action that fills it. An empty search or filter names the filter and how to clear it.
- **Something unavailable** says why in a visible line, and who can change it. A tooltip doesn't exist on a touch screen.
- **Switches and checkboxes** describe what happens when on: "Send reminders", not "Disable reminders".
- **Icon buttons** have a label that names the action and the object ("Close notes"), never the icon.
- **Links** name where they go, never "Click here".
- **Words:** everyday ones. Start instructions with the verb. Keep "Please" for real favours, and drop "just", "simply" and "easy".
- **Punctuation:** write a comma, a colon or a new sentence instead of a dash between clauses.
- **Humour,** if the product's voice has it, goes in messages, never in buttons, labels, errors about money, or anything about deleting data. The sentence still works with the joke taken out.

## 4. Translations

Skip this when the app has one language. Otherwise follow [translations.md](translations.md).

## 5. Review

Review what the change adds or alters. Copy it only sits beside gets three findings at most, marked as already there; audit a whole area only when asked. Run sections 1 to 4, then every check in [details.md](details.md), then search the diff for these:

| Pattern                                               | Fix                                              |
| ----------------------------------------------------- | ------------------------------------------------ |
| `Something went wrong`, `Error:`, a code              | What failed and the next step                    |
| A request with no failure message                     | Say what failed                                  |
| A raw `error.message` shown to people                 | Written, translated copy                         |
| `Are you sure`                                        | Name the action and the object                   |
| `OK`, `Yes`, `No`, `Submit`, `Confirm` alone          | A verb and its object                            |
| `successfully`, `Please`, `simply`                    | Cut it                                           |
| `Click here`, repeated `Learn more`                   | Name the destination                             |
| A switch starting `Don't`, `Disable`, `Hide`          | Describe the on state                            |
| Text glued around a variable, `=== 1 ?` beside a word | One sentence with placeholders and a plural form |
| `Save Changes` beside `Save changes`                  | One casing, the house's                          |

**Severity** is what the reader would get wrong:

- `HIGH`: the copy misleads, a failure says nothing, something is destroyed with no undo and no clear warning, or text is not translated. **Blocking.**
- `MEDIUM`: the reader would hesitate: buried point, one thing with two names, an error with no next step.
- `LOW`: a slip most readers wouldn't notice. A repeated one is a single row with a count.

Report one row per cause, most serious first, after one line naming the three changes to make first:

| Severity | Location | Before | After | Why |
| -------- | -------- | ------ | ----- | --- |

`Location` is `path:line`, and `After` is the exact replacement in every language that changes. List text you couldn't see (from a server, a user or an AI) as not checked. End with **Request changes** while a `HIGH` is open, otherwise **Approve**. If no text changed, say so.

Then score it with the `review-score` skill. The score drops for each language you read only in a file and never on screen.

<!-- Draws on better-writing (jakubkrehel/skills), ux-microcopy-audit (markj81/ux-writing) and ux-writing (content-designer/ux-writing-skill), all MIT. -->
