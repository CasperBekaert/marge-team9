# D6 · Testverslag en testscript

Written by: Casper en Gilles, met hulp van Claude en Codex (AI) · bijgewerkt op 19 december 2026

**Stand.** Op 3 december 2026 bevroeg Gilles een eerste gebruiker (ronde 1). Op 19 december 2026 voerde een tweede persoon de hoofdtaak zelf en zonder hulp uit (ronde 2). Na de wijzigingen voerde Codex technische hertests uit. Op 21 december 2026 hertestte een nieuwe deelnemer buiten het team de vernieuwde site (ronde 3). De technische controles zijn door AI-tools uitgevoerd en vervangen geen gebruikerstest. Er zijn geen citaten, tijden of scores verzonnen.

## What was tested, and how

**Ronde 1, met een gebruiker.** 3 december 2026, op de live site, op een laptop, afgenomen door Gilles. De deelnemer bouwde niet mee. Het was vooral een bevraging: hoe de site werkt, of hij ze in zijn dagelijks leven zou gebruiken, en wat hij van de opmaak vond. Het lukte met wat hulp. De browser en de plaats zijn niet genoteerd.

**Ronde 2, met een gebruiker.** 19 december 2026, op de live site, op een telefoon en een computer, met Chrome en Edge. De deelnemer zit niet in het team. Hij zocht zelf een methode om zijn week te plannen en begon eraan. Dat lukte zonder hulp. Daarna gaf hij opmerkingen over de planners en de uitleg. Niet genoteerd: welke browser op welk toestel, en of hij de site al kende.

**Ronde 3, hertest met een gebruiker.** 21 december 2026, op de vernieuwde live site, op een telefoon met Google Chrome. Een nieuwe deelnemer buiten het team maakte een planning, drukte die af en plande een mentorgesprek (taak 2). Alles lukte zonder hulp. Hij had geen opmerkingen meer.

**De hoofdtaak, woord voor woord, voor de hertest:** "Je hebt moeite met plannen. Zoek op deze site een methode die je zelf kan doen om je week te plannen, en begin eraan." De taak is geslaagd als de persoon zonder hulp op de weekplanner uitkomt.

**Technische controles.** 24 november 2026: tests, opmaak en toegankelijkheid. 19 december 2026: beide taken op de live site met verzonnen gegevens, en beide taken met alleen het toetsenbord op 390 en 1100 px. Die eerdere toetsenbordcontrole gebeurde lokaal. Na publicatie zijn beide taken ook op de live site met alleen het toetsenbord doorlopen.

Volgens de cursuspagina evalueert Team 6 onze site. Wij evalueren Team 21. Ontvangen feedback is nog niet in dit verslag verwerkt.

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
| T3 | De locatietekst vermeldt De Krook. De kaart toont een speld aan de Kouter. De externe link gebruikt dezelfde coördinaten. | De gebruiker kan op de verkeerde plaats uitkomen. | Welke ingang het team precies wil aangeven. Zie [D5b](decisions/integration.md). |
| T4 | De drie fasepagina’s hebben elk een eigen hoofdtitel, maar dezelfde tabtitel ‘Marge’. | Meerdere geopende fases zijn moeilijk te onderscheiden. | Of gebruikers meerdere fases tegelijk openen. |
| T5 | Op 22 december was de tekst van ‘Bewaargeluid’ onderaan de live startpagina wit op wit, zowel vóór als na een klik. Bij aanwijzen bleef de tekst wit op een bijna witte achtergrond. | De gebruiker kan de functie en de stand niet aflezen. | Hoe vaak gebruikers deze instelling zoeken. |

## What we changed, and the retest

Op **19 december 2026** controleerde Codex de gepubliceerde [versie 702c2f5](https://github.com/CasperBekaert/marge-team9/commit/702c2f5af35531d3f562b5057a20fbe560c6eedf). De feedback uit de eerste twee rondes gaf aanleiding tot de aanpassingen aan het rooster, de uitleg en de planners. De resultaten hieronder zijn technische observaties.

| Bevinding | Besluit en wijziging | Resultaat en beperking |
|---|---|---|
| B3 | Opgelost voor bestandsimport via [#6](https://github.com/CasperBekaert/marge-team9/pull/6). De gebruiker kiest één week uit een .ics-bestand. | Lokaal een ongeldig bestand geweigerd, één les toegevoegd, een overlap overgeslagen en de les na herladen teruggevonden. Een origineel TimeEdit-bestand blijft te testen. Er is geen synchronisatie. |
| B1 en E1 | [#7](https://github.com/CasperBekaert/marge-team9/pull/7) vervangt de audio door video. | Live gecontroleerd dat de film stilstaat bij het openen, afspeelt op verzoek en een transcript en Nederlandse ondertitels heeft. Rond seconde 48 toont de opname nog de oude speler volgens de maker. |
| E2 en E3 | [#8](https://github.com/CasperBekaert/marge-team9/pull/8) drukt één planner af en schrapt de extra papiersectie. | In Chrome vier aparte afdrukken gemaakt met de live opmaak. Bij lege planners pasten week, deadlines en leerstof elk op één A4. De blokplanner gebruikte twee pagina’s. |
| E4 en E5 | [#8](https://github.com/CasperBekaert/marge-team9/pull/8) groepeert hoofdstukken per vak en toont alle halve uren. | Lokaal bleven oude hoofdstukken na omzetting en herladen bewaard. Live 336 vakjes geteld. Dinsdag 23.30 uur selecteren vulde de eindtijd 00.00 uur in. |
| B2 | Uitgesteld. De vraag naar meer afbeeldingen zegt nog niet welke beelden helpen. | Vraag bij de hertest waar een illustratie het kiezen gemakkelijker had gemaakt. |
| T1 | Opgelost. Het rooster is één tabstop. Pijltjes verplaatsen de focus, Spatie of Enter selecteert een halfuur. | Van zondag 15.00 uur naar bewaren ging eerst met 16 keer Shift+Tab. Bij de lokale hertest op 390 en 1100 px volstond één Tab. Shift+Tab keert terug naar het gekozen vakje. [Focus in het rooster op 1100 px](img/afspraak-rooster-1100.png). |
| T2 | Opgelost. Als er geen antwoord komt, blijft de keuze staan en verschijnt een Nederlandse uitleg bij de bewaarknop. | In Chrome de verbinding verbroken vóór het bewaren. Na herstel met Enter opnieuw bewaard en na herladen hetzelfde halfuur teruggevonden op beide breedtes. [Herstelmelding op 390 px](img/afspraak-herstel-390.png). |
| T3 | Opgelost door Anna in [#10](https://github.com/CasperBekaert/marge-team9/pull/10). De kaart en de externe link gebruiken één punt bij het gebouw, en de tekst noemt de hoofdingang. | Op 23 december 2026 op de live site een bibliotheekafspraak bevestigd en de kaart geladen: de speld staat bij De Krook, vlak bij Zuid, en niet meer aan de Kouter. Gecontroleerd op ongeveer 780 px breed; 390 px niet apart herhaald. |
| T4 | Open. Geef elke fase een onderscheidende tabtitel. | De inhoud en de hoofdtitels zijn wel verschillend. |
| T5 | De knop krijgt de donkere tekstkleur van de site. | Nog te testen op de live site. Ga met Tab naar de knop, wissel met Spatie en controleer tekst en focus in beide standen, ook bij aanwijzen. |

Ook gecontroleerd op 19 december: [#4](https://github.com/CasperBekaert/marge-team9/pull/4) geeft bij een leeg zoekresultaat een uitweg. Met ‘xyzxyz’ binnen Examens verdwenen de resultaten. Met behoud van die fase verschenen weer zeven methodes. Na [#5](https://github.com/CasperBekaert/marge-team9/pull/5) gaf `/clinics` een 404.

**Aanvullende lokale hertest van T1 en T2 op 19 december 2026.** In twee lokale voorbeeldgroepen op 390 en 1100 px lukte na de verbindingsproef telkens ook het voorstellen, bevestigen en annuleren. De [automatische browsertest](../tests/e2e/mentor-grid.spec.ts) onderschept het bewaarverzoek en controleert ook deselecteren, de terugweg met Shift+Tab en de toegankelijkheid van het geopende rooster met axe. Een schermlezer en een fysieke telefoon blijven aparte controles.

## The release check

- **Omgeving.** 19 december 2026, [live site](https://marge-team9.vercel.app/), productiecommit `702c2f5` op Vercel. Geautomatiseerde Chrome-sessies op macOS met breedtes 390 en 1100 px, toetsenbord en verzonnen gegevens. De smalle weergave is een browservenster op de laptop.
- **Resultaat.** Beide taken lukten op beide breedtes. De focus was zichtbaar op de gebruikte bedieningselementen. Geen horizontale paginaoverloop op de 24 gecontroleerde adressen. De kaart wijst naar de verkeerde plek. De opvolging van de verbindingstest en de toetsenbordroute staat bij T1 en T2.
- **Besluit.** Laat de oefenversie bereikbaar. Corrigeer de locatie vóór de finale beoordeling. Herhaal de twee taken na de correcties en noteer de productiecommit van de uiteindelijke versie.

### Technisch bewijs

| Controle | Wat werd waargenomen |
|---|---|
| Informatieve taak | Via het toetsenbord van het menu naar Plannen en Zelf doen, vijf resultaten, **Maak je weekplanning**, werkblad, testblok bewaren en herladen. De planner weigerde een overlap. |
| Transactionele taak | In een eigen voorbeeldgroep een halfuur gekozen, bewaard en voorgesteld. In de mentorrol bevestigd, in de menteerol opnieuw geopend en na herladen teruggevonden. Twee aparte browserprofielen konden met dezelfde persoonlijke code hetzelfde gesprek openen. De agenda-export bevatte het juiste startuur. Na het bekijken van de kaart slaagde een afzonderlijke lokale kliktest voor annuleren niet binnen 12 seconden. De standaardtest en de drie live annuleringen slaagden. Controleer de combinatie van kaart en annuleerknop bij de hertest. Alle drie aangemaakte proefafspraken zijn na de controles geannuleerd. De voorbeeldgroepen en hun testgeschiedenis blijven in de database. |
| Beschikbaarheid | Herhaling met hetzelfde verzoeknummer leverde één afspraak op. Een tweede voorstel voor hetzelfde bezette halfuur werd geweigerd. |
| Inhoud | Alle 24 publieke adressen uit de interne navigatie gaven HTTP 200, met taalcode nl, één hoofdtitel en de teamcode. Alle 22 koppelingen tussen methodes en fases waren wederkerig. Een onbekend adres gaf 404. |
| Technische teamroute | De openbare route `/api/course-check` herkende vijf eigen collecties, drie fases, dertien methodes en de koppeling. De status voor `appointments` was `ok`. Een geannuleerd testrecord kan nog als recentste record voorkomen. Dit resultaat zegt niets over de originele GitHub-template of de officiële indiening. |
| CMS en herstel | Op de lokale productiebuild in Payload de samenvatting van **Maak je weekplanning** gewijzigd, op `/methodes` gecontroleerd en hersteld. Ook de API-test slaagde. Een lokale Postgres-kopie is naar een tweede database teruggezet. De aantallen bij de controle waren gelijk (13 methodes, 3 fases, 2 testafspraken). |
| Meting en kaart | Zie [D5a](decisions/analytics.md) en [D5b](decisions/integration.md). De geautomatiseerde browser stuurde geen pageview. De kaarttest zocht eerst naar een element van een oudere kaartweergave. Bij de herhaling waren de bronvermelding en kaart zichtbaar. De positie bleef fout. |

[GitHub-controles voor deze versie](https://github.com/CasperBekaert/marge-team9/actions/runs/50515351318) zijn lokaal herhaald op Node 22.23.5 en PostgreSQL 16.15. Lint, typecontrole, gegenereerde types, acht migraties, voorbeeldinhoud, build en controle op ontbrekende migraties slaagden. Vitest telde 463 geslaagde tests en 7 overgeslagen tests in 57 bestanden. Alle 60 standaardbrowsercontroles slaagden. Axe vond op de tien onderzochte pagina’s bij beide breedtes geen ernstige of kritieke fouten. De aanvullende tests op de live site staan los van die zestig controles.

De [eerdere technische notities](https://github.com/CasperBekaert/marge-team9/blob/702c2f5af35531d3f562b5057a20fbe560c6eedf/docs/test-report.md) bewaren de controles en herstellingen uit november.

## Not tested yet

**Volgende test met een deelnemer.** Op 21 december 2026 lukten beide taken zonder hulp op een telefoon met Chrome (ronde 3). Nog niet door een gebruiker getest: beide taken op een computer na de wijzigingen, de lesrooster-import met een echt TimeEdit-bestand, en de vraag waar beelden zouden helpen (B2). Noteer bij een volgende test de datum, het toestel, de browser, wat er gebeurde en welke hulp nodig was.

Open bij de technische controle blijven een tweede fysiek toestel, een schermlezer, een echte TimeEdit-export, afdrukken in Safari, een wijziging via het live CMS en controle van de uitgaande analyticsaanvraag in een normale browser. Het herstel van de live database is niet beproefd. Zie [D2](requirements.md) en [D7](handover.md) voor de opvolging.

### Controle van afhankelijkheden

Op 19 december rapporteerde `npm audit` voor het vastgelegde pakketbestand 9 meldingen (1 kritiek, 1 hoog, 6 middelzwaar en 1 laag). Zonder ontwikkelpakketten bleven er 7 (1 kritiek, 1 hoog en 5 middelzwaar). De belangrijkste zijn [cross-spawn 7.0.6 op Windows](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) en [ws 8.22.0](https://github.com/advisories/GHSA-37g9-w4hg-h9qr). De audit beoordeelt pakketversies. Of een kwetsbare functie op deze site bereikbaar is, is hiermee niet vastgesteld. Het team moet een gerichte update apart testen. Deze documentatieronde veranderde geen pakketten.
