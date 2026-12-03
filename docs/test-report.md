# D6 · Test report and test script

Written by: Casper (English version: Gilles)

Status: working version, 24 November 2026. The technical checks were done by an AI agent; no human user test has taken place yet. No quotes, times or success scores were made up.

## What was tested, and how

Task 1: filter form → server query → methods in the CMS → method page and the reverse phase relation. Task 2: browser → /api/mentor → Postgres → status for both roles. Also: type check, lint, migrations, seed, source code check, mobile layout and accessibility.

## What we saw

Found and fixed during the build: a JSX error in the local planner, a nullable transaction ID, keeping the request ID when a network request is repeated, and old tests that still expected the bike-repair content. The first CI run had 426 passing tests and three browser failures: one calendar overflow on mobile and two test selectors that were too broad. The calendar now has limited column widths and labels that can wrap; the selectors now target the specific error message. A fixture expects separate collection imports; the configuration follows that convention. The seed tests clean up their test admin afterwards. After the Payload update, the old test cleanup turned out to release a database connection that was already released. That workaround was removed; the starter's fixture explicitly uses its own transaction setting. No test was switched off to hide these errors.

## What we changed, and the retest

Retest on commit `e669b3582d4a1999abca3fcac1da74560c3a3c53`: all 54 test files passed, 446 tests passed and 7 warm-up and example tests that no longer apply were skipped. All 48 browser checks at 390px and 1100px passed, including axe without serious or critical findings, keyboard use, filters without JavaScript, the two-role flow and the local planner. Migrations, generated types, the AI note check and the example-content check are green as well. [CI evidence](https://github.com/CasperBekaert/marge-team9/actions/runs/45396809191).

## The release check

Public URL: https://marge-team9.vercel.app. Technical release check on 24 November 2026:

- The 3 phases and 13 methods are in Postgres; the course check recognises the real many-to-many relation.
- On production, we created our own example group, saved availability, made a proposal and confirmed it as the other role. After reloading, the confirmation is still there.
- The test record with `T09-7LPS` is found by `/api/course-check?include=team&code=T09-7LPS`: `appointments`, status `ok`, record id `1`. This is only a technical test.
- The admin login works. Anonymous REST access to participants, appointments and mentorGroups returns 403.
- OpenStreetMap loads after a click and shows the map and its attribution.
- The Dutch ElevenLabs introduction plays, pauses and lasts 54.6 seconds. The focus noise starts and stops on request. No autoplay.
- On the updated preview, the home page at 390px is exactly 390px wide; the calendar overflow is fixed.
- During the extra check on 24 November, Web Analytics turned out not to be active yet. The free Hobby plan was then switched on in the Vercel dashboard, and the active, empty counter was checked. After that, Vercel's analytics API returned one visitor and one page view for /methodes on 24 November 2026. This is the technical test, not evidence of real use.

The final release goes through the checked pull request to main; the last main run and the Vercel deployment show the exact release commit. Publishing the website is not the same as handing in the assignment.

### Extra check of the exam-period planner

The original Claude prototype was compared in Chrome: enter subjects and exam dates, then colour the calendar days. The list was replaced by that way of working, with three visible months, study/review/rest/clear, fixed exam days, editing subjects, undoing one step, a list view and CSV. Old local list data migrates with all records kept and the old storage key.

Local checks: lint, types and three targeted tests passed (leap years and year boundary; old planning including several exams; colours, clearing and protection of exam days). In Chrome: entered a subject, coloured study/review/rest, checked keyboard activation, undo and reloading. The full CI run also checks the calendar flow at 390 and 1100px. These are technical checks by an AI agent, not a human user test.

## Not tested yet

### Human test, still to be done

Ask a first-year student who did not help build the site. Use made-up data only. Explain that the website is being tested, not the person. Ask permission to write down short, anonymous observations; no name or recording needed.

1. You find planning hard. Use Studiemethodes to find a self-study method for planning, open its explanation and start the worksheet. Ask the person to think aloud. Do not show them how.
2. You want to plan a meeting with your mentor. Open your own example group, find a suitable half-hour, save it, propose a meeting, and look as the mentor at how confirming works. Then check the confirmation as the mentee.
3. Repeat an important step on a phone. Ask how clear the difference is between work saved locally and shared appointments, and between proposed and confirmed.

For each task, write down: date, device, succeeded without help / succeeded with help / did not succeed, the concrete hesitation or error, severity, proposed fix, who is responsible, retest. Only measure time if you really keep track of it. Afterwards, describe at least one real finding and the change that follows from it. Only let the participant test the listening feature if they want to.

### No human results yet

Participant: not recruited yet. Observations: not collected yet. Team reviews and individual code contributions: not shown by this build session. The team's roles are in D0.

### Dependencies

Next was updated to 16.4.6, Payload to 3.94.1, sharp to 0.35.5 and the minimum Node version to 22.23.5. Happy DOM is pinned to 21.0.4 everywhere. The audit after these updates counts no high or critical findings. Five moderate findings remain in the esbuild chain of the migration tool drizzle-kit; npm offers no upstream fix. That development server is never started publicly. Keep an eye on this dependency in future updates.
