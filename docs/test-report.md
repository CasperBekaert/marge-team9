# D6 · Testverslag en testscript

Written by: Casper en Gilles, aangevuld met hulp van Claude (AI) · bijgewerkt op 19 december 2026

**Stand.** Op 3 december 2026 bevroeg Gilles een eerste gebruiker (ronde 1). Op 19 december 2026 voerde een tweede persoon de hoofdtaak zelf en zonder hulp uit (ronde 2). De hertest na de wijzigingen moet nog gebeuren. De technische controles zijn door AI-tools uitgevoerd en vervangen geen gebruikerstest. Er zijn geen citaten, tijden of scores verzonnen.

## What was tested, and how

**Ronde 1, met een gebruiker.** 3 december 2026, op de live site, op een laptop, afgenomen door Gilles. De deelnemer bouwde niet mee. Het was vooral een bevraging: hoe de site werkt, of hij ze in zijn dagelijks leven zou gebruiken, en wat hij van de opmaak vond. Het lukte met wat hulp. De browser en de plaats zijn niet genoteerd.

**Ronde 2, met een gebruiker.** 19 december 2026, op de live site, op een telefoon en een computer, met Chrome en Edge. De deelnemer zit niet in het team. Hij zocht zelf een methode om zijn week te plannen en begon eraan. Dat lukte zonder hulp. Daarna gaf hij opmerkingen over de planners en de uitleg. Niet genoteerd: welke browser op welk toestel, en of hij de site al kende.

**De hoofdtaak, woord voor woord, voor de hertest:** "Je hebt moeite met plannen. Zoek op deze site een methode die je zelf kan doen om je week te plannen, en begin eraan." De taak is geslaagd als de persoon zonder hulp op de weekplanner uitkomt.

**Technische controles.** 24 november 2026: tests, opmaak en toegankelijkheid. 19 december 2026: beide taken op de live site met verzonnen gegevens, en beide taken met alleen het toetsenbord op 390 en 1100 px. Die laatste controle gebeurde op een lokale kopie van de site.

Volgens de cursuspagina evalueert Team 6 onze site. Die evaluatie is nog niet in dit verslag verwerkt.

## What we saw

### Ronde 1: de gebruiker

| # | Wat hij deed of zei | Wat wij denken dat het betekent | Wat we niet zeker weten |
|---|---|---|---|
| B1 | Hij had liever een visualisatie of video dan een gesproken intro van een minuut. | De uitleg van de site moet sneller te zien zijn. | Of anderen de audio ook overslaan; we spraken één persoon. |
| B2 | Hij wilde meer afbeeldingen. | De pagina's zijn tekstrijk. | Of beelden helpen om een methode te kiezen, of alleen mooier zijn. |
| B3 | Hij wilde TimeEdit in de site, om te zien welke uren hij les heeft. | Lessen met de hand overtypen is te veel werk om te beginnen. | Of studenten hun rooster vlot als bestand kunnen downloaden. |

### Ronde 2: de gebruiker van 19 december 2026

De hoofdtaak lukte zonder hulp. Dit zijn zijn opmerkingen.

| # | Wat hij zei | Wat wij denken dat het betekent | Wat we niet zeker weten |
|---|---|---|---|
| E1 | Het audiofragment van een minuut moet een video worden die alles visueel uitlegt. | Bevestigt B1: twee mensen willen de uitleg zien in plaats van horen. | Of bezoekers de video ook starten. |
| E2 | Wie een planner afdrukt, krijgt de hele pagina in plaats van alleen de planning, deadlines of leerstoflijst. | De knop Afdrukken / PDF deed niet wat ze beloofde. | Hoe het afdrukt vanaf een telefoon. |
| E3 | "Liever op papier?" mag weg, want het biedt geen meerwaarde. | Elke planner heeft al een afdrukknop. | |
| E4 | In de leerstoflijst wil hij één keer een vak invullen en er daarna hoofdstukken aan toevoegen. | Het vak telkens opnieuw kiezen kost tijd en verbergt de structuur. | |
| E5 | De weekplanner moet standaard een lege week tonen, van 0:00 tot en met 23:30, per halfuur. | Zonder raster zie je niet waar er nog ruimte is. | Of een volledige dag op een telefoon niet te lang is. |

### Technische controle van 19 december 2026

| # | Wat er gebeurde | Wat wij denken dat het betekent | Wat we niet zeker weten |
|---|---|---|---|
| T1 | Beide taken lukken met alleen het toetsenbord, en de focus is altijd zichtbaar. In het rooster op `/afspraak` zijn wel ongeveer 100 tabs nodig van een halfuur om 15 uur terug naar de knop Bewaar beschikbaarheid. | Voor wie geen muis gebruikt, is het rooster te lang. | Hoe iemand die dagelijks met een toetsenbord werkt dit ervaart. |
| T2 | Zonder verbinding op Bewaar beschikbaarheid klikken geeft de Engelse melding "Failed to fetch". Het gekozen halfuur blijft wel staan. Getest op een lokale kopie. | Een gebruiker begrijpt niet wat er misging en of er iets bewaard is. | Hoe vaak dit voorkomt. |

### Tijdens het bouwen

Tijdens implementatie gevonden en hersteld: JSX-fout in lokale planner, nullable transactie-ID, behoud verzoek-ID bij netwerkherhaling, aangepaste oude tests die nog fietsherstelinhoud verwachtten. De eerste CI-run had 426 geslaagde tests en drie browserfouten: één mobiele kalenderoverloop en twee te brede testselectors. De kalender krijgt begrensde kolommen en afbreekbare labels; selectors richten zich op de specifieke foutmelding. Een fixture verwacht losse collectie-imports; de configuratie volgt die afspraak. Seedtests ruimen hun testbeheerder na afloop op. Na de Payload-update bleek de oude testopruiming een al vrijgegeven databaseverbinding nogmaals vrij te geven. Die workaround is verwijderd; de starter-fixture gebruikt expliciet zijn eigen transactieconfiguratie. Geen test is uitgezet om deze fouten te verbergen.

## What we changed, and the retest

| # | Opgelost? | Waarom, en wat er veranderde |
|---|---|---|
| B3 | klaar, nog niet live | Gekozen als belangrijkste verbetering. De weekplanner leest nu een kalenderbestand van je lesrooster en zet de lessen van één week in je planning (pull request #6, nog te mergen). |
| B1, E1 | klaar, nog niet live | De startpagina toont een video van 58 seconden met ondertitels, in plaats van het audiofragment (pull request #7, nog te mergen). |
| E2 | klaar, nog niet live | Elke planner drukt alleen zichzelf af; de week past op één A4 (pull request #8, nog te mergen). |
| E3 | klaar, nog niet live | Verwijderd (pull request #8). |
| E4 | klaar, nog niet live | Je voegt een vak toe en daarna hoofdstukken bij dat vak. Bestaande lijsten worden per vak gegroepeerd (pull request #8). |
| E5 | klaar, nog niet live | De week toont altijd alle halfuren van 0:00 tot en met 23:30. Een klik op een leeg halfuur vult dag en tijd in (pull request #8). |
| B2 | niet opgelost | We willen eerst weten of beelden helpen om te kiezen. Vraag in de volgende test. |
| T1 | niet opgelost | De taak lukt, maar kost te veel stappen. Een tweede knop onder het rooster of bediening met pijltjes is de volgende stap. |
| T2 | niet opgelost | Te verbeteren vóór de finale hand-in. |

**Hertest:** gepland vóór de finale hand-in, zodra de wijzigingen live staan. Iemand voert dezelfde hoofdtaak opnieuw uit, drukt zijn week af en maakt een leerstoflijst.

### Technische hertest van 24 november 2026

Hertest op commit `e669b3582d4a1999abca3fcac1da74560c3a3c53`: alle 54 testbestanden geslaagd, 446 tests geslaagd en 7 niet-toepasselijke warm-up/example-tests overgeslagen. Alle 48 browserchecks op 390px en 1100px geslaagd, inclusief axe zonder ernstige of kritieke meldingen, toetsenbord, filters zonder JavaScript, tweerollenflow en lokale planner. Migraties, gegenereerde types, AI-note en voorbeeldinhoudcontrole zijn eveneens groen. [CI-bewijs](https://github.com/CasperBekaert/marge-team9/actions/runs/45396809191).

## The release check

Nog niet uitgevoerd in deze ronde: de releasecheck komt vóór de finale hand-in. Hieronder staat de technische controle van 24 november 2026.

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

**Wat er nu mis kan gaan:** één persoon vond zonder hulp een methode, maar dat zegt nog niet dat anderen dat ook kunnen. Nog door geen gebruiker getest: een mentorgesprek plannen (taak 2). Ook niet getest: een schermlezer, de nieuwe planners op een echte telefoon en een echt TimeEdit-bestand.

### Menselijke test: nog uit te voeren

Vraag een eerstejaarsstudent die niet meebouwde. Gebruik alleen verzonnen gegevens. Leg uit dat de website getest wordt, niet de persoon. Vraag toestemming om korte anonieme observaties te noteren; geen naam of opname nodig.

1. Je hebt moeite met plannen. Zoek via Studiemethodes een zelf-doenmethode voor planning, open de uitleg en begin het werkblad. Vraag de persoon hardop te denken. Niet voordoen.
2. Je wil een mentorgesprek plannen. Open een eigen voorbeeldgroep, vind een passend halfuur, sla het op, stel een gesprek voor en bekijk als mentor hoe bevestigen werkt. Controleer daarna de bevestiging bij de mentee.
3. Herhaal een belangrijke stap op een telefoon. Vraag hoe duidelijk het verschil is tussen lokaal bewaard werk en gedeelde afspraken, en tussen voorgesteld en bevestigd.

Noteer per taak: datum, toestel, zonder hulp gelukt/gelukt met hulp/niet gelukt, concrete aarzeling of fout, ernst, voorstel, verantwoordelijke, hertest. Meet tijd alleen als je die echt bijhoudt. Beschrijf na afloop minimaal één echte bevinding en de verandering die eruit volgt. Laat de deelnemer de luisterfunctie alleen testen als die dat wil.

### Afhankelijkheden

Next is bijgewerkt naar 16.4.6, Payload naar 3.94.1, sharp naar 0.35.5 en de Node-minimumversie naar 22.23.5. Happy DOM is overal vastgezet op 21.0.4. De audit na deze updates telt geen hoge of kritieke meldingen. Vijf middelzware meldingen blijven in de esbuild-keten van de migratietool drizzle-kit; npm geeft geen beschikbare upstreamreparatie. De betreffende ontwikkelserver wordt niet openbaar gestart. Houd deze afhankelijkheid bij toekomstige updates in het oog.

