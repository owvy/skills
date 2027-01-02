# Break the code

The only proof that a test protects something is seeing it fail. Coverage shows that a line ran, not that anything checked it.

## By hand

1. Work in a scratch copy of the repository. Save the file you change.
2. Make one small change that a person could make by mistake: skip a step, flip a condition, drop a lock, round the wrong way, use the wrong currency, ignore the owner's id.
3. Run the tests that can reach it. To say "nothing notices", run the whole unit suite and the browser tests of that feature.
4. Write down every test that fails, not only the first.
5. Put the file back, and check that it's identical.

Make one break at a time. Two at once and you can't tell which one a test noticed.

**When nothing fails**, find out why before you call it a hole:

- **A second guard holds the rule.** Break both. If a test fails then, the code is careful and the tests are fine.
- **The test never gets there.** An earlier limit or check stops it. Change its input and try again.
- **The stand-in can't show it.** Run the same test against the real database or service, in a throwaway one.
- **Nothing tests it.** That's the finding.

**When something fails**, read why. It counts when an assertion about that behaviour fails. A timeout, a crash or a dead server proves nothing, unless waiting for that result was the check.

## With a tool

A mutation tool makes thousands of small breaks: Stryker for JavaScript and TypeScript, mutmut for Python, PIT for Java. Give it a few files with pure logic, never the whole repository, and try one file first to see how long it takes.

Turn off "stop at the first failing test", or the report can't show which tests overlap (`disableBail` in Stryker, `fullMutationMatrix` in PIT).

Read the result as a list of questions, not answers:

- **A break that nothing noticed** may be a hole, or a change that makes no difference. Look at it.
- **A test that is never the only one to fail** is a candidate, not a deletion. Good tests of an important rule overlap, so most tests of a payment calculation can land on this list.
- **What the tool doesn't break** is missing from it: SQL, configuration, templates, races, calls to real services. Break those by hand.
- **Results that change between runs** come from flaky tests. Leave them out.
