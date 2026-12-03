# D6 · Testverslag en testscript

Written by: Casper en Gilles

Status: werkversie, 3 december 2026. De technische controles van 24 november zijn agentcontroles. Op 3 december had Gilles een eerste gesprek met een echte gebruiker (ronde 1, hieronder). Er zijn geen citaten, tijden of successcores verzonnen.

## What was tested, and how

Taak 1: filterformulier → serverquery → CMS-methodes → detail en omgekeerde faserelatie. Taak 2: browser → /api/mentor → Postgres → status bij beide rollen. Daarnaast typecontrole, lint, migraties, seed, broncodecontrole, mobiele opmaak en toegankelijkheid.

Ronde 1 met een echte gebruiker (3 december 2026, laptop, afgenomen door Gilles): iemand die niet meebouwde, bekeek de live site. Hij dacht kritisch na over hoe de site werkt, of hij ze in zijn dagelijks leven zou gebruiken, en wat hij vond van de opmaak en lay-out. Het lukte met wat hulp. Hij voerde de twee taken uit het testscript niet volledig uit; dit was vooral een bevraging. De taken zelf komen aan bod in de hertest (zie Not tested yet).

## What we saw

Tijdens implementatie gevonden en hersteld: JSX-fout in lokale planner, nullable transactie-ID, behoud verzoek-ID bij netwerkherhaling, aangepaste oude tests die nog fietsherstelinhoud verwachtten. De eerste CI-run had 426 geslaagde tests en drie browserfouten: één mobiele kalenderoverloop en twee te brede testselectors. De kalender krijgt begrensde kolommen en afbreekbare labels; selectors richten zich op de specifieke foutmelding. Een fixture verwacht losse collectie-imports; de configuratie volgt die afspraak. Seedtests ruimen hun testbeheerder na afloop op. Na de Payload-update bleek de oude testopruiming een al vrijgegeven databaseverbinding nogmaals vrij te geven. Die workaround is verwijderd; de starter-fixture gebruikt expliciet zijn eigen transactieconfiguratie. Geen test is uitgezet om deze fouten te verbergen.

### Ronde 1: wat de gebruiker zei

| Bevinding | Wat de gebruiker zei | Voorstel | Verantwoordelijke | Hertest |
|---|---|---|---|---|
| B1 Uitleg van de site | Liever een visualisatie of video dan een gesproken intro van een minuut over wat de website doet. | Een korte visuele uitleg in stappen op de startpagina, naast of in plaats van de audio. | Nog te verdelen | Nog niet |
| B2 Weinig beelden | Meer afbeeldingen. | Eigen of vrij te gebruiken beelden bij methodes en pagina's, met bronvermelding. | Nog te verdelen | Nog niet |
| B3 Lesuren | TimeEdit inbouwen om te zien welke uren je les hebt. | Je TimeEdit-rooster (.ics) importeren in de weekplanner op /planning; het bestand wordt alleen in de browser gelezen en lokaal bewaard. | Gilles | Nog niet |

Gekozen als eerste verbetering: B3. De weekplanner vraagt nu dat je elke les met de hand invult; een import uit TimeEdit spaart die stap uit.

## What we changed, and the retest

Hertest op commit `e669b3582d4a1999abca3fcac1da74560c3a3c53`: alle 54 testbestanden geslaagd, 446 tests geslaagd en 7 niet-toepasselijke warm-up/example-tests overgeslagen. Alle 48 browserchecks op 390px en 1100px geslaagd, inclusief axe zonder ernstige of kritieke meldingen, toetsenbord, filters zonder JavaScript, tweerollenflow en lokale planner. Migraties, gegenereerde types, AI-note en voorbeeldinhoudcontrole zijn eveneens groen. [CI-bewijs](https://github.com/CasperBekaert/marge-team9/actions/runs/45396809191).

## The release check

Publieke URL: https://marge-team9.vercel.app. Technische releasecontrole op 24 november 2026:

- De 3 fases en 13 methodes staan in Postgres; de course-check herkent de echte M:N-relatie.
- Op productie een eigen voorbeeldgroep gemaakt, beschikbaarheid bewaard, voorstel gedaan en als andere rol bevestigd. Na herladen blijft de bevestiging staan.
- Het testrecord met `T09-7LPS` wordt door `/api/course-check?include=team&code=T09-7LPS` gevonden: `appointments`, status `ok`, record-id `1`. Dit is uitsluitend een technische test.
- Beheerlogin werkt. Anonieme REST-toegang tot participants, appointments en mentorGroups geeft 403.
- OpenStreetMap laadt na klik en toont de kaart en attributie.
- De Nederlandse ElevenLabs-intro speelt, pauzeert en duurt 54,6 seconden. Focusruis start en stopt op verzoek. Geen autoplay.
- Op de bijgewerkte preview is de homepage op 390px exact 390px breed; de kalenderoverloop is hersteld.
- Bij de aanvullende controle op 24 november bleek Web Analytics nog niet actief. Het gratis Hobby-plan is daarna in het Vercel-dashboard ingeschakeld en de actieve lege teller is gecontroleerd. Daarna gaf Vercels analytics-API voor /methodes op 24 november 2026 één bezoeker en één pageview terug. Dit is de technische test, geen bewijs van echt gebruik.

De eindpublicatie volgt via de gecontroleerde PR naar main; de laatste main-run en Vercel-deployment tonen de exacte releasecommit. Deze websitepublicatie is geen opdrachtindiening.

### Aanvullende blokplannercontrole

Het oorspronkelijke Claude-prototype is in Chrome vergeleken: vakken en examendata invullen, daarna kalenderdagen inkleuren. De lijst is vervangen door die werkwijze, met drie zichtbare maanden, studeren/herhalen/rust/wissen, vaste examendagen, vakken wijzigen, één stap ongedaan maken, lijstweergave en CSV. Oude lokale lijstgegevens migreren met behoud van alle records en de oude opslagsleutel.

Lokale controles: lint, types en drie gerichte tests geslaagd (schrikkeljaren/jaargrens; oude planning inclusief meerdere examens; kleuren, wissen en examendagbescherming). In Chrome vak ingevoerd, studie/herhaling/rust gekleurd, toetsenbordactivatie, undo en herladen gecontroleerd. De volledige CI controleert ook de kalenderflow op 390 en 1100 px. Dit zijn technische agentcontroles, geen menselijke gebruikerstest.

## Not tested yet

### Menselijke test — nog uit te voeren

Vraag een eerstejaarsstudent die niet meebouwde. Gebruik alleen verzonnen gegevens. Leg uit dat de website getest wordt, niet de persoon. Vraag toestemming om korte anonieme observaties te noteren; geen naam of opname nodig.

1. Je hebt moeite met plannen. Zoek via Studiemethodes een zelf-doenmethode voor planning, open de uitleg en begin het werkblad. Vraag de persoon hardop te denken. Niet voordoen.
2. Je wil een mentorgesprek plannen. Open een eigen voorbeeldgroep, vind een passend halfuur, sla het op, stel een gesprek voor en bekijk als mentor hoe bevestigen werkt. Controleer daarna de bevestiging bij de mentee.
3. Herhaal een belangrijke stap op een telefoon. Vraag hoe duidelijk het verschil is tussen lokaal bewaard werk en gedeelde afspraken, en tussen voorgesteld en bevestigd.

Noteer per taak: datum, toestel, zonder hulp gelukt/gelukt met hulp/niet gelukt, concrete aarzeling of fout, ernst, voorstel, verantwoordelijke, hertest. Meet tijd alleen als je die echt bijhoudt. Beschrijf na afloop minimaal één echte bevinding en de verandering die eruit volgt. Laat de deelnemer de luisterfunctie alleen testen als die dat wil.

### Nog uit te voeren na ronde 1

Hertest na de TimeEdit-import (B3): een gebruiker voert de twee taken uit het testscript hierboven echt uit, op laptop en op telefoon, en importeert een verzonnen .ics-bestand. Noteer per taak wat je ziet volgens het script. B1 en B2 staan nog open. Teamreviews en individuele codebijdragen worden bij de eindindiening aangetoond.

### Afhankelijkheden

Next is bijgewerkt naar 16.4.6, Payload naar 3.94.1, sharp naar 0.35.5 en de Node-minimumversie naar 22.23.5. Happy DOM is overal vastgezet op 21.0.4. De audit na deze updates telt geen hoge of kritieke meldingen. Vijf middelzware meldingen blijven in de esbuild-keten van de migratietool drizzle-kit; npm geeft geen beschikbare upstreamreparatie. De betreffende ontwikkelserver wordt niet openbaar gestart. Houd deze afhankelijkheid bij toekomstige updates in het oog.

