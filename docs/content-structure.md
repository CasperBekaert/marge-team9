# D3 · Inhoud en structuur

Written by: Casper en Gilles, met hulp van Claude en Codex (AI) · bijgewerkt op 19 december 2026

## Content inventory

De rollen staan in D0. "Geschreven" betekent dat de tekst op de site staat. Nog niemand buiten het team keek de inhoud na.

| Vraag van de gebruiker | Inhoud | Bron | Wie houdt ze bij | Waar | Status |
|---|---|---|---|---|---|
| Welke aanpak past bij waar ik nu sta? | 13 studiemethodes: titel, samenvatting, uitleg, soort, starttijd | Prototype van Ziel over coaching en diversiteit | Informational task (Gilles), in `/admin` | `/methodes`, `/methodes/[slug]` | geschreven |
| In welke fase zit ik? | 3 fases: Plannen, Lessen bijhouden, Examens | Prototype van Ziel | Informational task (Gilles), in `/admin` | `/fases/[slug]`, filter op `/methodes` | geschreven |
| Hoe begin ik aan mijn week, lessen of examens? | Uitleg en planners per fase | Prototype van Ziel | Informational task (Gilles), via een pull request | `/planning`, `/lessen`, `/examens` | geschreven |
| Hoe werkt Marge? | Uitlegvideo van 58 seconden met ondertitels en uitklapbare tekst | Gilles, met Claude en een synthetische stem van ElevenLabs | Informational task (Gilles), via een pull request | `/`, bestanden in `public/video` | live |
| Hoe krijg ik mijn lessen in de weekplanning? | Kalenderbestand kiezen, week kiezen en de passende lessen toevoegen | De student kiest zelf een .ics-bestand | Content model and data (Casper), voor de importcode | `/planning#weekplanner` | live |
| Werkt mijn manier van studeren? | Quiz met 6 stellingen, elk met een link naar onderzoek | De studies waar elke stelling naar linkt | Research and testing (Gilles), via een pull request | `/` | geschreven |
| Wanneer kunnen mijn mentor en ik allebei? | Vrije halfuren, voorstellen en gesprekken | De gebruikers zelf, met verzonnen gegevens | Niemand: gebruikers vullen dit in. De beheerder (Casper) wist oude testgroepen. | `/afspraak` | werkt |
| Waar spreken we af? | Adres van een voorbeeldlocatie en een kaart | OpenStreetMap | Transactional task (Anna) | `/afspraak`, na bevestiging | geschreven |
| Wat gebeurt er met mijn gegevens? | Privacytekst | De code en de diensten die we gebruiken | Releases and repository (Casper) | `/privacy` | geschreven |

## Content model

```mermaid
erDiagram
  studyMethods }o--o{ studyPhases : "past bij"
  mentorGroups ||--o{ participants : "heeft"
  mentorGroups ||--o{ appointments : "bevat"
  participants ||--o{ appointments : "stelt voor"
  participants ||--o{ appointments : "is partner in"
  studyMethods {
    text title
    text slug
    textarea summary
    textarea body
    select kind "uitleg of zelf"
    number minutes
    text href "pagina met de oefening"
  }
  studyPhases {
    text name
    text slug
    textarea description
  }
  mentorGroups {
    text name
    text inviteCode
  }
  participants {
    text name
    select role "mentor of mentee"
    json availability "vrije halfuren"
    text tokenHash
  }
  appointments {
    text name
    date startsAt
    select status "proposed, confirmed, cancelled"
    select place "online of bibliotheek"
    text requestId
  }
```

Vijf collecties over ons eigen onderwerp. De openbare technische route `/api/course-check` telde ze op 19 december 2026. De 13 methodes en 3 fases leverden 22 unieke koppelingen op. Elke koppeling was in beide richtingen te volgen.

**De many-to-many: methodes en fases.** Een methode past bij meerdere fases, en een fase heeft meerdere methodes. De link wordt één keer bewaard, in `studyMethods.phases`. `studyPhases.methods` leest ze terug. Je ziet ze langs twee kanten:

- `/methodes/weekplanning` toont onder "Past bij deze fases" de fases Plannen en Lessen bijhouden, elk als link.
- `/fases/plannen` toont alle methodes van die fase, elk als link terug.

**De mentorgesprekken.** Een deelnemer hoort bij één groep. Een gesprek koppelt twee deelnemers met een verschillende rol uit dezelfde groep. Alleen wie het voorstel kreeg, kan bevestigen. Groepen, deelnemers en gesprekken zijn niet publiek leesbaar.

**Niet in de database.** Weekblokken, deadlines, blokplanning en leerstoflijst blijven in de browser van de student. Het roosterbestand wordt daar ingelezen. Alleen de gekozen lessen worden als blokken bewaard. Een vak groepeert de bijbehorende hoofdstukken en hun voortgang. Uitlegpagina's staan in de code en wijzigen via een pull request.

**Van de starter.** `clinics`, `timeSlots` en `bookings` staan nog in de code, omdat tests van de starter ze gebruiken. Ze zijn leeg en geen deel van ons model.

## Sitemap

| Pagina | Adres | Taak van de pagina | Leidt naar |
|---|---|---|---|
| Start | `/` | Toont wat Marge doet en laat je kiezen waar je nu staat | alle pagina's uit het menu |
| Plannen | `/planning` | Je week, deadlines en blok invullen | methodes, via het menu |
| Lessen | `/lessen` | Mee blijven tijdens het semester | Examens |
| Examens | `/examens` | Van herlezen naar oefenen | de methodes voor de fase Examens |
| Studiemethodes | `/methodes` | Een methode zoeken op fase, soort of zoekwoord | elke methode en elke fase |
| Eén methode | `/methodes/[slug]` | Uitleggen hoe je begint | de oefening en de fases |
| Eén fase | `/fases/[slug]` | Alle methodes van één fase tonen | elke methode |
| Plan een gesprek | `/afspraak` | Samen een mentorgesprek vastleggen | de kaart, na bevestiging |
| Over Marge | `/project` | Uitleggen wie dit maakte en waarom | de broncode |

Dat zijn negen soorten inhoudspagina’s. De twee detailweergaven krijgen een eigen adres per methode en per fase. Samen met de privacypagina geeft dat 24 publieke adressen. Privacy (`/privacy`) en de pagina voor een onbekend adres tellen niet mee.

## Navigation labels

**Plannen, Lessen, Examens, Studiemethodes** en de knop **Plan een gesprek**. Op een telefoon staan de eerste vier onder **Menu**, samen met Over Marge. De knop blijft altijd zichtbaar.

De eerste drie zijn de situaties waarin een student hulp zoekt, in gewone woorden. "Plan een gesprek" zegt wat je doet; "Afspraken" zou klinken als een lijst.

## Each user task, step by step

### Taak 1: een passende studiemethode vinden

1. Open `/`. Klik in het menu op **Studiemethodes**. Op een telefoon open je eerst **Menu**. Je ziet "13 methodes gevonden."
2. Kies bij **Fase** de optie "Plannen" en bij **Soort** de optie "Zelf doen".
3. Klik op **Toon methodes**. Je ziet "5 methodes gevonden voor plannen."
4. Klik op **Maak je weekplanning**. Je ziet de uitleg, de starttijd en de fases waar de methode bij past.
5. Klik op **Bekijk de uitleg en probeer het**. Je komt bij de weekplanner op `/planning`.

Bij nul resultaten legt de pagina uit welke zoekopdracht niets opleverde. Via **Toon alle methodes voor examens** blijft bijvoorbeeld de fase behouden. **Wis alle filters** brengt alle 13 methodes terug.

Resultaat: je hebt een methode gevonden die bij je fase past en kan er meteen mee beginnen.

### Taak 2: samen een mentorgesprek plannen

Deze stappen gebruiken de voorbeeldgroep, zodat één persoon beide rollen kan spelen.

1. Open `/` en klik bovenaan op **Plan een gesprek**.
2. Klik op **Open een eigen voorbeeldgroep**. Je ziet "Dag, Mentee Voorbeeld."
3. Onder "Wanneer kan jij?" staat wanneer Mentor Voorbeeld kan. Onthoud het eerste moment. Ligt die dag niet in het rooster, klik dan op **Volgende week**.
4. Klik in het rooster op dat halfuur. Er staat nu "Vrij".
5. Klik op **Bewaar beschikbaarheid**. Je ziet "Je beschikbaarheid is opgeslagen."
6. Onder "Stel een gesprek voor" staat het halfuur al klaar. Typ bij **Naam van het testgesprek** een verzonnen naam.
7. Klik op **Stuur voorstel**. Het gesprek staat bij "Jouw gesprekken" met "Wacht op bevestiging".
8. Klik op **Wissel naar mentor** en daarna op **Bevestig afspraak**.

Resultaat: je ziet "Afspraak bevestigd voor jullie allebei." Het gesprek staat bij mentor en mentee als "Bevestigd", ook na herladen.
