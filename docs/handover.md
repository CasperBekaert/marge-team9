# D7 · Handover note

Written by: Casper (English version: Gilles)

Working version, not handed in yet.

## Who owns what

Casper currently manages the repository and hosting; the team's roles are in D0.

Repository: https://github.com/CasperBekaert/marge-team9
Public URL: https://marge-team9.vercel.app
Admin: /admin. The admin login details are given to Casper separately and locally; never in this repository.

### Working locally

Node 22, at least 22.23.5; `npm ci`; your own .env.local following .env.example; `npm run dev`. The guard only allows a local database for development commands. Changing the schema: `npm run migrate:create`, review the migration, `npm run migrate`, `npm run generate`, commit. Checks: `npm run lint`, `npm run typecheck`, `npm test`. CI builds the site and checks the schema and migrations, the AI note, the content and the browser behaviour.

### Publishing and recovering

Code goes through a branch and a pull request with an AI note; read the checks, then merge into main. Vercel builds with Node 22, runs the migrations and seeds the production content once. Neon Free is connected; preview branches keep previews apart from production. Blob is available for CMS media. Secrets stay in Vercel. Never wipe a database to fix a deploy. To recover, make a fix in a pull request and a new build; do not put back old code without checking that it works with the current schema.

## Left out, and in which order

First real team reviews and the user test; after that, possibly e-mail and regular authentication, only as a follow-up project. No payments or official bookings.

## How you will know it works

Open /afspraak and create your own example group. Choose a free half-hour of the example mentor, save it, give the meeting a made-up name with T09-7LPS, propose it, switch roles and confirm. Or use two browsers: the mentor creates a group and shares the joining code, the mentee joins. The personal access code is a secret and does not belong in a shareable URL or in a report. Use the code on another device through Terugkomen (Come back).

### Technical release

The automated and online checks are in D6, with evidence. The audio is hosted locally; no ElevenLabs key is needed for it. Use Node 22.23.5 or newer within Node 22. The five moderate audit findings in the migration tool chain are listed in D6.

### Before the team really hands in

Confirm the members and roles in D0. Have every member make and review a real code pull request of their own. Run the human user test with the script in D6 and write down real findings. Check the UGent companion hand-in: the right URL, a public repository, the final commit, the documents, CI on that commit, the course check, and the review of the assigned team. According to the course, Team 9 evaluates Team 21 and Team 6 evaluates Team 9. Check that assignment again before handing in. This build session hands in nothing and does no peer review on behalf of people.

### Check-in A, extra check on 24 November 2026

Not handed in yet and not fully ready. The four official checks were read in [Check-in A](https://betterwebsitesv2.vercel.app/learn/building-better-websites-ugent/check-in-a-set-up-your-teams-repository-and-live-site).

- Live site and team code T09-7LPS: present. Code changes go through a pull request with an AI note.
- Starter: the code and git history come from course-2026-autumn; however, GitHub returns no template_repository. The expected "generated from" label is missing. No course check has run yet, so treat recognition of the starter as an open point. Keep this repository and its history until it is clear whether the teacher or the checker accepts it.
- Access: all team members must link their GitHub account and accept an invitation to the repository; the teacher, jnmoons, must be invited too. Access for the course's checks app is not confirmed yet.
- D0: the roles and pairs are written down for our three members. Each member must agree with their own name and date.
- Course portal: roles not chosen yet; repository and live URL not linked yet; A, H1, H2 and Final show "Nothing handed in yet" and no deadline.
- Set-up beyond the four card checks: everyone must be able to start the site locally. The automatic clean-up of Neon previews still needs NEON_API_KEY. NEON_PROJECT_ID is set as an Actions variable; creating and assigning the key is still open. At this check, the Blob token is limited to Production, as the course asks.

Real user tests, retests and a code pull request per member belong to the later steps, not all of them to A. Hand-in 2 also includes the heuristic evaluation of Team 21; Team 6 evaluates us.
