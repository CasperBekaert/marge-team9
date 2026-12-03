# D2 · Requirements

Written by: Casper (English version: Gilles)

Status: 24 November 2026. The technical checks pass; the human parts are still open. Final results and evidence are in D6. Not handed in yet.

| Id | Requirement | Serves | Check | Result |
|---|---|---|---|---|
| R1 | Find a suitable method | Study or mentor task | /methodes filters through GET on phase, type and search term; the URL keeps the choice, also without JavaScript | Built; server and browser test |
| R2 | Understand the connections | Study or mentor task | A method's page links to its phases; a phase links back to its methods | Built; many-to-many in the CMS |
| R3 | Plan together | Study or mentor task | Two roles save overlapping half-hours; a proposal is visible to both; only the other role can confirm | Built; end-to-end test |
| R4 | Reliable transaction | Study or mentor task | An unavailable or past moment is refused; a repeated request ID creates no duplicate; group boundaries are enforced | API checks and Postgres lock |
| R5 | Come back later | Study or mentor task | A personal code on another device restores the same appointments | Database persistence; recovery path |
| R6 | Make your own overview | Study or mentor task | Add or change a week block, refuse overlap, tick off a deadline, save a chapter; CSV and print | Local storage and controls |
| R7 | Accessible reading | Study or mentor task | 9 content templates reachable, 390px wide, keyboard, labels, focus, reading contrast | Browser check |
| R8 | Manageable content | Study or mentor task | 5 own collections; methods and phases can be edited in /admin; the seed does not overwrite edits | Migration and seed tests |
| R9 | External integration | Study or mentor task | The map only loads after a click, correct location and attribution, text fallback | OpenStreetMap |
| R10 | Modest analytics | Study or mentor task | Page views only, query and hash removed, privacy text | Vercel setting and component |
| R11 | Sound only on request | Study or mentor task | The listening explanation does not start by itself; text stays readable; sound can be switched off | Added to the scope on request |
| R12 | Publication | Study or mentor task | Public code on GitHub, production on Vercel, footer link, course check with a test record | Release check |
| R13 | Human teamwork | Study or mentor task | Every member has a merged code pull request; confirmed team agreement | Still to be done by the team |
| R14 | Human user test | Study or mentor task | A real participant does both tasks; observations and changes are written down | Script ready; test still to be done |

R13 and R14 are not met automatically. The team may still change this working version. Publishing a working website is not the same as handing in for the course.
