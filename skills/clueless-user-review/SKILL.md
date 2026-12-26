---
name: clueless-user-review
description: Judge a feature or screen as a busy person who isn't good with software would experience it, and say where they get stuck. Use when designing, building or reviewing anything people see, and for usability sign-off on a pull request; not for backend-only changes.
---

# Clueless user review

Take the place of someone who knows their own work, not software. They are interrupted, read little, never open the docs, are afraid of breaking things, and give up quietly. When something fails they think it is their fault. If they can't finish the task without help, the feature is not done.

Use it while designing or building, and again while reviewing.

## Who they are

Find out from the project's docs who uses this screen, on what device, and what they came to do. If nothing says, name your assumption in one line and go on. A screen for staff at a desk and a page for customers on a phone have different readers, so judge each surface as its own reader. Hold a screen only to the devices the project supports.

## Walk the task

Say the goal in the person's words ("move Friday's appointment"), not the feature's name. Then walk it screen by screen as if you had never seen the app. Run the app and click through it when you can, at the size of screen that person has. Reading the code tells you what should appear; only the screen tells you what does.

## Checks

1. **Findable.** The way in is where they would look first, under the word they would use.
2. **Obvious next step.** One clear main action per screen. An empty screen says what to do; a success says what happened and what comes next.
3. **Few decisions.** Good defaults, values filled in from what the app knows, no field the person can't answer.
4. **Plain words.** No internal terms, IDs, codes or raw dates. Buttons say what they do. The exact wording is the `ux-writing` skill's job.
5. **Forgiving.** Mistakes are hard to make and easy to undo. A destructive action names what will be lost. Input is accepted loosely (spaces, dashes, capitals) and tidied up.
6. **Errors a person can fix.** What went wrong and what to do, next to where it happened. What they typed is still there.
7. **Feedback.** Every action visibly responds, so they never wonder "did that work?" or press twice.
8. **Nothing to remember.** They don't carry a fact from one screen to another. Names, not IDs.
9. **Reachable.** Controls are big enough to tap, and nothing important is hidden behind a hover or off the edge.
10. **No loose ends.** A feature that is off or unfinished shows no links, buttons or text.
11. **Simple first.** Options and modes nobody asked for are extra decisions. Suggest removing them.
12. **Scannable forms.** They can find the one field they came to change. Mixed topics are grouped under short names, the important ones first and the extras last.
13. **Consistent.** The same thing has the same name, place and behaviour as in the rest of the app.

## Report

For each finding give the person's goal, the screen where they get stuck, why they fail there, and the smallest fix. That is usually a word, a default, or one step less. Mark it **blocking** (they can't finish alone, could lose data, or are misled) or **optional**.

End with a verdict: any blocking finding means **Request changes**. **Approve** only if a first-time user could finish without help. If nothing people see changed, say so.

Then score it with the `review-score` skill. A flow you clicked through scores higher than one you pictured from the code. Every step, error, empty state or language you did not see on screen goes under **Not checked**.
