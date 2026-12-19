# D1 · Projectbrief

Written by: Gilles, met hulp van Claude en een technische aanvulling door Codex in opdracht van Casper · bijgewerkt op 19 december 2026

## What the site is for

Marge helpt eerstejaarsstudenten om overzicht te krijgen in een volle studieweek, zodat mentoren hun gesprekken kunnen gebruiken voor echte vragen in plaats van voor praktisch heen-en-weer.

Marge is een fictieve dienst: een zelfstandig studieproject van Team 9, geen officiële dienst van een universiteit. De site biedt korte studiemethodes, planners en een manier om samen een mentorgesprek vast te leggen. De inhoud bouwt voort op het Claude-prototype over coaching en diversiteit dat Ziel aanleverde.

Sinds 19 december kan een student met een kalenderbestand één lesweek overnemen. Het bestand blijft op het toestel. Wie een andere week wil toevoegen, kiest die zelf. Marge houdt geen verbinding met TimeEdit. De video op de startpagina toont hoe je begint. De gesproken tekst is ook leesbaar.

## Its users

- **Een eerstejaarsstudent** zoekt een studieaanpak die past bij waar hij nu staat, zodat hij vandaag kan beginnen.
- **Een mentee** legt een gesprek met zijn mentor vast, zodat beiden zeker weten wanneer en waar ze afspreken.
- **Een ouderejaarsmentor** deelt zijn vrije halfuren, zodat hij een moment vindt zonder losse berichten.

**Twee vergelijkbare sites**, bekeken op 19 december 2026:

- [UGent, Efficiënter studeren](https://www.ugent.be/student/nl/studieloopbaan/studeren/efficientstuderen.htm): bundelt een leerpad, een brochure, planningsdocumenten en contact met het monitoraat op één pagina. Geleerd: hulp van een persoon hoort naast de tools te staan. Dat bevestigt onze keuze om "Plan een gesprek" bovenaan elke pagina te zetten.
- [Universiteit Antwerpen, Een goede planning maken](https://www.uantwerpen.be/nl/studentenleven/welzijn-voor-studenten/succesvol-studeren/een-goede-planning-maken/): deelt het advies op per termijn (semester, week, examens). Geleerd: studenten zoeken vanuit hun situatie. Dat bevestigt onze keuze om methodes op fase te laten filteren.

**Wat we nog niet weten:**

- Vinden studenten zonder hulp een passende methode? Bij één persoon lukte dat op 19 december 2026 (D6, ronde 2). We kijken het opnieuw na in de hertest, vóór de finale hand-in.
- Begrijpen mentor en mentee het verschil tussen "voorgesteld" en "bevestigd"? Dat testen we in de hertest, met de tweede taak.
- Spaart het importeren van een lesrooster echt tijd uit? De gebruiker van 3 december vroeg erom (D6, B3). We vragen het aan de volgende testpersoon, vóór de finale hand-in.

## The two tasks, ranked

1. **Een passende studiemethode vinden** (informatief). Resultaat: de student opent een methode die past bij zijn fase en kan er meteen mee starten. Als dit mislukt, begint hij aan een aanpak die niet past, of stelt hij het uit.
2. **Samen een mentorgesprek plannen** (transactioneel). Resultaat: één bewaard gesprek dat mentor en mentee allebei als bevestigd zien. Als dit mislukt, ontstaan misverstanden of dubbele afspraken.

De eerste taak moet eerst werken, omdat elke student ze alleen kan gebruiken, ook zonder mentor. Wie geen afspraak kan maken, kan zijn mentor nog een bericht sturen. Wie geen methode vindt, heeft niets aan de site.

## Constraints

- Alleen testgegevens: verzonnen namen en afspraken, nooit echte persoonsgegevens.
- Geen betalingen.
- Alleen gratis plannen.
- Het team telt drie leden en heeft geen budget. De broncode is publiek en bevat geen sleutels.
- De site is in het Nederlands. Methodes lezen en filteren werkt ook zonder JavaScript.

## Not in this version

| Niet in deze versie | Waarom | Opnieuw bekijken als |
|---|---|---|
| Officiële registratie van mentoren en studentdossiers | We verwerken geen echte persoonsgegevens | een opleiding de site echt wil gebruiken |
| E-mails en herinneringen | Daarvoor zijn echte e-mailadressen nodig | gebruikers afspraken blijken te vergeten |
| Automatische videolinks | Mentor en mentee kunnen zelf een link afspreken | gebruikers in tests vastlopen bij een online gesprek |
| Een ruimte reserveren in de bibliotheek | De bibliotheek is enkel een voorbeeldlocatie | de bibliotheek wil meewerken |
| Automatisch gelijklopen met een agenda | Een bevestigd gesprek downloaden als agendabestand volstaat nu | testpersonen hun planner niet bijhouden zonder koppeling |
| Medische of psychologische begeleiding | Dat is werk voor professionals | niet gepland |
