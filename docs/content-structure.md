# D3 · Content and structure

Written by: Casper (English version: Gilles)

## Content inventory

| Type | Route | Content and next step |
|---|---|---|
| Home | / | Example week, three entry points, invitation to a mentor meeting, six-part quiz |
| Planning | /planning | Four layers, week planner, deadlines, exam-period planning, list of study material |
| Lectures | /lessen | Folders, preparation, note-taking style |
| Exams | /examens | Highlighting, mind map, active recall, energy |
| Method list | /methodes | Server filter through GET: phase, type, search term |
| Method page | /methodes/[slug] | Explanation from the CMS, linked phases, worksheet |
| Phase page | /fases/[slug] | Phase from the CMS and the methods linked back to it |
| Mentor meeting | /afspraak | Join, availability, proposal, confirmation |
| Project | /project | Goal, source, context and limits |

Privacy and 404 are supporting pages and do not count towards the minimum. The header and footer make the main entry points reachable. The relation between methods and phases can be clicked in both directions.

## Content model

studyMethods (13 starting records) has a top-level relationship `phases`, hasMany, to studyPhases (3 starting records). studyPhases has the reverse join `methods`. Next to these are mentorGroups, participants and appointments: five collections of our own topic, next to the starter's infrastructure.

A participant belongs to one group and has a role, a hashed personal access code and free half-hours in ISO format. An appointment belongs to a group, links two participants with opposite roles and stores the start time, place, name, status and a unique request ID. Only the receiver can confirm. The API handles changes per group one at a time with a Postgres row lock. Our own groups and appointments cannot be read publicly through the CMS API.

### Content management

In /admin, editors change methods and phases. The seed adds the starting content once and keeps later edits. Explanation pages and interface copy are deliberately kept in the code; they change through a pull request. Local week blocks, deadlines and chapters are never sent to the server.

## Sitemap

Home → planning, lectures, exams, methods, mentor meeting, project. Methods → method page → phase page → method page. Footer → project, privacy and source code.

## Navigation labels

Plannen (Planning), Lessen (Lectures), Examens (Exams), Studiemethodes (Study methods), Plan een gesprek (Plan a meeting). On mobile, the same menu sits under Menu.

## Each user task, step by step

1. Open the methods, choose a phase and a type, send the filters, open a result, and look at the phase or exercise that belongs to it.
2. The mentor creates a group, the mentee joins, each saves their free half-hours, one proposes a shared moment, the other confirms it. Both roles see the same appointment from the database.
