# D4 · Ontwerpverantwoording

Written by: Casper, met hulp van Claude en Codex (AI) · bijgewerkt op 19 december 2026

## Sketches

Het ontwerp bouwt voort op het klikbare Claude-prototype van Ziel. Er staat geen papieren schets in deze repository. De eerste opzet was:

- **Laptop:** links een grote tekstkolom, rechts een papieren week waar je lagen aan en uit kan zetten. Daaronder drie ingangen en een strook over het mentorgesprek.
- **Telefoon:** dezelfde volgorde, alles onder elkaar.

Wat daarna veranderde:

- De blokplanning was eerst een lijst. Ze werd opnieuw een kalender die je inkleurt, zoals in het prototype (pull request #2).
- De labels in de smalle kalender waren te klein en werden vergroot.

## Palette and type

De kleuren staan één keer, als variabelen, in `src/app/(site)/globals.css`. Het uitgangspunt is een werkboek: papier, donkere inkt en markeerstiften.

De contrasten zijn op 19 december 2026 berekend uit de kleurwaarden, met de formule van WCAG 2. Gewone tekst heeft minstens 4,5:1 nodig.

| Tekst | Achtergrond | Contrast | Gebruikt voor |
|---|---|---|---|
| Inkt `#1c2b29` | Papier `#fafbf7` | 14,2:1 | gewone tekst |
| Inkt | Wit `#ffffff` | 14,7:1 | tekst in planners en formulieren |
| Grijsgroen `#52605b` | Papier | 6,4:1 | inleidingen en kleine tekst |
| Grijsgroen | Wit | 6,6:1 | kleine tekst in planners |
| Wit | Inkt | 14,7:1 | knoppen en voettekst |
| Blauw `#254bdd` | Papier | 6,5:1 | accenten en focusrand |
| Wit | Blauw | 6,7:1 | een knop onder de muis |
| Inkt | Lichtblauw `#e7ecff` | 12,5:1 | lesblokken |
| Inkt | Roze `#f3d2d9` | 10,5:1 | activiteiten |
| Inkt | Groen `#d9e8cf` | 11,5:1 | studeeruren en gelukte acties |
| Inkt | Geel `#f1ef87` | 12,2:1 | reserve-uren en de status van een gesprek |
| Rood `#a22435` | Roze | 5,3:1 | foutmeldingen |

**Letters.** Hanken Grotesk voor alle tekst, 17 px als basis: rustig en goed leesbaar op een scherm. Instrument Serif, cursief, alleen voor één zinsdeel in een titel. Dat geeft het persoonlijke van een notitie in de marge.

**Waarom dit past.** Onze gebruiker heeft al een volle week. Veel lege ruimte en weinig kleur houden het rustig. Kleur krijgt pas betekenis in de planners, waar ze de soort aangeeft.

Ter inspiratie bekeken op 24 november 2026: [Siteinspire Education](https://www.siteinspire.com/websites?categories=13), [SuperHi](https://www.superhi.com/), [Una Europa](https://www.una-europa.eu/) en [Awwwards](https://www.awwwards.com/websites/education/). Geen ontwerp of tekst gekopieerd.

## Layout at phone and laptop width

| | Telefoon (390 px) | Laptop (1100 px) |
|---|---|---|
| Menu | onder **Menu**; de knop Plan een gesprek blijft zichtbaar | alle links naast elkaar |
| Startpagina | tekst boven, weekvoorbeeld eronder | twee kolommen |
| Weekplanner | zeven dagen in een horizontaal verschuifbaar rooster | zeven dagen naast elkaar |
| Rooster op `/afspraak` | schuift opzij binnen zijn eigen kader | alle zeven dagen in beeld |

Op 19 december 2026 pasten alle 24 publieke adressen op 390 en 1100 px zonder dat de hele pagina opzij schoof. Binnen het rooster mag je wel opzij schuiven.

De gebruiker van 19 december wilde meteen zien waar nog tijd vrij was (D6, E5). Daarom begint de week met 48 halve uren per dag. Wie klikt kiest meteen de dag en het uur. Wie het toetsenbord gebruikt, kan dezelfde gegevens in het formulier invullen zonder door 336 vakjes te gaan. Alle uren tonen maakt de pagina langer. Een hertest op een fysieke telefoon moet uitwijzen hoe vlot je je dag terugvindt.

Bij het afdrukken verdwijnen de andere planners en de navigatie (E2). De leerstoflijst groepeert hoofdstukken per vak zodat je de vaknaam één keer invoert (E4). De video met ondertitels en tekst vervangt de gesproken intro op vraag van beide deelnemers (B1 en E1).

Het afsprakenrooster op `/afspraak` heeft één tabstop voor alle halfuren. Met de pijltjestoetsen kies je een dag en uur. Met Enter of Spatie zet je “Vrij” aan of uit. Tab gaat naar de bewaarknop en Shift+Tab brengt je terug naar hetzelfde vakje. De dag en het uur blijven bij het scrollen zichtbaar. Zo blijft de route naar bewaren even kort, ongeacht het gekozen uur (D6, T1).

## The principles we applied

1. **Zichtbare status** (Nielsen). Elk gesprek zegt in woorden waar het staat: "Wacht op bevestiging", "Bevestigd" of "Geannuleerd". Waar: `/afspraak`, Jouw gesprekken.
2. **Fouten voorkomen** (Nielsen). Je kiest een halfuur uit een lijst met momenten waarop jullie allebei vrij zijn. Een bezet moment staat er niet in. Waar: `/afspraak`, Stel een gesprek voor.
3. **Herkennen in plaats van onthouden** (Nielsen). De fases zijn situaties die een student herkent. De gekozen filters blijven staan en zitten in het adres, zodat de terugknop werkt. Waar: `/methodes`.
4. **Duidelijke signalen** (affordances en signifiers). Knoppen zeggen wat er gebeurt: "Toon methodes", "Stuur voorstel". Kleur is nooit het enige signaal: een gekozen halfuur kleurt groen en zegt ook "Vrij". Waar: het rooster op `/afspraak`.
5. **Controle bij de gebruiker** (Nielsen). De video en de kaart starten pas als je erop klikt, en een gesprek kan je annuleren. Waar: `/` en `/afspraak`.

## Forms and feedback

### Een mentorgesprek voorstellen (`/afspraak`)

| Toestand | Wat de gebruiker ziet |
|---|---|
| Leeg | Is er nog geen gezamenlijk moment, dan legt een tekst uit wat eerst moet gebeuren. Daarna: halfuur, plaats en een naam. De naam mag leeg blijven. |
| Bezig | De knoppen staan uit tot het antwoord er is. |
| Ongeldig | Wie zijn beschikbaarheid wijzigde maar niet bewaarde, ziet "Bewaar eerst je gewijzigde beschikbaarheid." |
| Vol | "Een van jullie heeft op dit moment al een voorstel of afspraak. Kies een ander halfuur." |
| Mislukt | Zonder antwoord is het onzeker of de server de wijziging ontving. Bij het bewaren van halfuren staat bij de knop “Geen bevestiging ontvangen. Je keuze staat nog in het rooster. Controleer je internetverbinding en bewaar opnieuw.” Bij andere acties verschijnt “Geen antwoord ontvangen. Controleer je internetverbinding en probeer het opnieuw.” (D6, T2). |
| Herhaald | Hetzelfde verzoek twee keer sturen geeft één gesprek. |
| Bewaard | "Voorstel opgeslagen. De andere persoon kan nu bevestigen." Onder de knop staat dat er geen e-mail verstuurd wordt. |

### Aansluiten bij een groep (`/afspraak`)

| Toestand | Wat de gebruiker ziet |
|---|---|
| Leeg | Twee verplichte velden met een label: een verzonnen naam en de koppelcode van 12 tekens. |
| Bezig | De knop zegt "Even bewaren…" en staat uit. |
| Ongeldig | "Deze koppelcode klopt niet. Vraag je mentor om de volledige code." |
| Vol | "Deze groep is vol. Je mentor kan een nieuwe groep maken." |
| Mislukt | Zoals hierboven. |
| Herhaald | De knop staat uit zolang het verzoek loopt. Wie later opnieuw aansluit, wordt een extra groepslid. |
| Bewaard | Je ziet "Dag," met je naam, en je rooster. |

### Studiemethodes filteren (`/methodes`)

Dit formulier bewaart niets, dus vol, herhaald en bewaard bestaan hier niet. Leeg toont het alle 13 methodes. Zonder resultaat staat er "Geen methode gevonden." met het zoekwoord of uitleg over de combinatie van filters. Je kunt je fase behouden of alles wissen. Het werkt ook zonder JavaScript.

### Een blok in de weekplanner (`/planning`)

Dit bewaart in de browser, zonder verzoek. Bezig en herhaald bestaan hier dus niet.

| Toestand | Wat de gebruiker ziet |
|---|---|
| Leeg | Dag, begin, einde en omschrijving, met een voorbeeld. Het lege rooster toont 00.00 tot en met 23.30 uur. |
| Ongeldig | "Het einduur moet later zijn dan het beginuur." |
| Vol | "Dit blok overlapt met een ander blok. Kies een vrij tijdstip of pas dat blok aan." |
| Mislukt | "Bewaren op dit toestel lukt niet. Download je werk voordat je deze pagina sluit." |
| Bewaard | "Je blok is toegevoegd." en het blok staat in de week. |

## What makes it our own

- **Opbouw:** de startpagina opent met een week die je kan aanpassen, niet met een lijst van diensten.
- **Planners:** weekplanner, deadlines, blokkalender en leerstoflijst zitten niet in de starter.
- **Boeken met twee:** bij de starter kies je een vrij tijdslot. Bij ons stelt de ene voor en bevestigt de andere.
- **Vorm:** papier, inkt en markeerkleuren, eigen letters, en een weekvoorbeeld dat in CSS getekend is. Geen stockfoto's.
- **Taal:** in het Nederlands, in de jij-vorm, zonder druk: "Niets moet." Geen verzonnen cijfers of getuigenissen.
