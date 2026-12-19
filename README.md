# Marge · Team 9

[Marge openen](https://marge-team9.vercel.app/) · [Studiemethodes](https://marge-team9.vercel.app/methodes) · [Weekplanner](https://marge-team9.vercel.app/planning#weekplanner) · [Mentorgesprek](https://marge-team9.vercel.app/afspraak)

Marge is een Nederlandstalig werkboek voor eerstejaarsstudenten. Het bouwt voort op het prototype van Ziel over coaching en diversiteit en op de Next.js- en Payload-starter van de cursus. Dit is een studieproject. Gebruik uitsluitend verzonnen gegevens.

## Probeer de twee taken

1. Kies bij **Studiemethodes** de fase **Plannen** en de soort **Zelf doen**. Open **Maak je weekplanning**. Vul zelf een blok in of lees een week uit een kalenderbestand (.ics). De vier planners blijven in je browser. Met **Afdrukken / PDF** druk je de gekozen planner apart af.
2. Kies **Plan een gesprek** en open een eigen voorbeeldgroep. Kies een vrij halfuur van de mentor, bewaar het en stuur een voorstel. Wissel naar de mentor om te bevestigen. Het gesprek staat in de database. Deel bij een gewone groep alleen de koppelcode en houd de persoonlijke toegangscode geheim.

## Stand op 19 december 2026

De zoekhulp, het lesrooster, de uitlegvideo met Nederlandse ondertitels en de vernieuwde planners staan live. De [technische controle](docs/test-report.md) beschrijft de geteste versie, de twee eerdere gebruikersrondes en de resterende hertest. De kaartmarkering wijkt af van het adres van De Krook. Gebruik voorlopig het geschreven adres.

## Projectdocumenten

| Vraag | Document |
|---|---|
| Wie doet wat? | [D0 · Teamafspraken](docs/team-agreement.md) |
| Voor wie bouwen we en wanneer werkt het? | [D1 · Projectbrief](docs/brief.md) en [D2 · Eisen](docs/requirements.md) |
| Hoe hangen pagina’s en gegevens samen? | [D3 · Inhoud en structuur](docs/content-structure.md) |
| Waarom ziet het er zo uit? | [D4 · Ontwerp](docs/design-rationale.md) |
| Welke diensten gebruiken we? | [D5 · Analytics](docs/decisions/analytics.md), [kaart](docs/decisions/integration.md) en [video](docs/decisions/video.md) |
| Wat is getest en hoe beheren we de site? | [D6 · Testverslag](docs/test-report.md) en [D7 · Overdracht](docs/handover.md) |

## Lokaal werken

Gebruik Node 22 vanaf 22.23.5. Volg de [lokale installatie](docs/guides/local-setup.md), met een eigen `.env.local` en een lokale database. Installeer met `npm ci` en start met `npm run dev`. Controleer met `npm run lint`, `npm run typecheck`, `npm test` en `node scripts/ci/leftovers.mjs`. De browsertests van `npm run check` schrijven testdata en vereisen een aparte lokale testomgeving. Volg hiervoor [de CI-configuratie](.github/workflows/ci.yml).

## Starter-erfgoed

Node 22 (the LTS this starter is tested on). De oorspronkelijke oefenmarker blijft in de bron bewaard: `// W4: put your own name in this tagline`. Die warming-up maakt geen deel uit van deze eindtaak.
