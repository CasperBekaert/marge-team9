# D7 · Overdracht van Marge

Written by: Casper, technisch bijgewerkt met Codex (AI) op 19 december 2026.

[Website](https://marge-team9.vercel.app/) · [Beheer](https://marge-team9.vercel.app/admin) · [Code](https://github.com/CasperBekaert/marge-team9) · [Technische controle](test-report.md)

## Who owns what

Marge is een studieproject van Team 9. Gebruik verzonnen gegevens. De rollen hieronder volgen [D0](team-agreement.md). Een rol in het team geeft op zichzelf geen account bij een dienst.

| Dienst | Inhoud | Beherend account of project |
|---|---|---|
| GitHub | Broncode, documentatie, pull requests en CI | `CasperBekaert/marge-team9`. Casper is eigenaar en Gilles heeft schrijfrechten. |
| Vercel | Publicatie, domein, instellingen en Web Analytics | `casperbekaerts-projects/marge-team9`, beheerd door Casper |
| Neon | Postgres met studiemethodes, fases, afspraken en CMS-accounts | Door Casper gekoppeld aan het Vercel-project. Controleer het afzonderlijke Neon-account bij een overdracht. |
| Vercel Blob | Opslag voor CMS-media. De uitlegvideo staat in Git onder `public/video`. | Gekoppeld aan Caspers Vercel-project. Controleer de toegang bij overdracht. |

| Responsibility | Verantwoordelijke rol | Wie heeft toegang? | Laatste controle |
|---|---|---|---|
| Content | Informational task | Een Payload-redacteur voor methodes en fases. Voor vaste pagina’s een GitHub-medewerker. | 19 december 2026, samenvatting lokaal via het beheerscherm aangepast en hersteld. Een live wijziging is nog niet getest. |
| Access | Releases and repository | De eigenaar beheert GitHub en Vercel. Een bestaande CMS-redacteur maakt redacteuren aan. | 19 december 2026, GitHub en controles-app gecontroleerd. De uitnodigingen voor Anna en de docent stonden nog open. |
| Updates | Releases and repository | GitHub-medewerkers werken via pull requests. Alleen de rol Content model and data maakt migraties. | 19 december 2026, versies, bouwproces en pakketmeldingen gecontroleerd. De updates zelf staan open. |
| Monitoring | Research and testing | Iedereen kan de publieke taken testen. De Vercel-beheerder leest statistieken en de redacteur controleert afspraakstatussen. | 19 december 2026, taken, technische teamroute en dashboard gecontroleerd. |
| Backup and restore | Content model and data | De beheerder van Neon herstelt de database. De Vercel-beheerder controleert afzonderlijk de mediabestanden. | 19 december 2026, lokale kopie naar aparte database hersteld. Voor herstel van Neon en Blob ontbreekt bewijs. |
| Ownership | Releases and repository | Casper beheert de accounts. Er is nog geen geteste opvolger. | 19 december 2026, GitHub en Vercel nagekeken. Voor een accountoverdracht ontbreekt bewijs. |

**Een methode verbeteren.** Laat een bestaande redacteur in Payload onder Users een eigen account voor de nieuwe redacteur aanmaken. Deel geen logins in documenten. Open Studiemethodes, kies een methode en bewaar de aangepaste tekst. Controleer de samenvatting in de lijst, de uitleg op de detailpagina en de links in beide richtingen. De vaste pagina’s, de opmaak, de video en de logica van de planners veranderen via code.

**Bij overdracht.** Laat de opvolger eerst zelf de repository, een preview, het CMS, Neon en Blob openen. Test herstel naar een aparte omgeving. Verwijder oude toegang pas zodra de nieuwe eigenaar aantoonbaar kan publiceren, herstellen en inloggen. De persoonlijke planners blijven op het toestel van de gebruiker. De database bevat daar geen kopie van.

## Left out, and in which order

1. **Locatie, R9 en T3.** Herstel de markering en de kaartlink voor De Krook. Een verkeerde ingang of straat kan een student een gesprek doen missen. Gebruik intussen het geschreven adres.
2. **Pakketonderhoud.** Onderzoek eerst de meldingen over `cross-spawn` en `ws` in [D6](test-report.md). Werk de afhankelijkheden gericht bij op een branch, voer de volledige suite uit en vergelijk de audit met de vorige versie.
3. **Afspraken, R5.** Test het terugkomen op een tweede fysiek toestel. Herhaal bij roosterwijzigingen de [toetsenbord- en verbindingsproef](test-report.md) van T1 en T2.
4. **Toegang en continuïteit, R8 en R13.** Controleer de redactiewijziging met een live redacteursaccount. Rond de open uitnodigingen af. Anna koppelt zelf GitHub, dateert haar akkoord en levert een eigen gemergede codewijziging. Test een herstelkopie in een aparte omgeving vóór afhankelijkheid van één beheerder een probleem wordt.
5. **Beelden en import, B2.** Beide taken zijn op 21 december zonder hulp hertest (R14). Vraag bij een volgende test op welke plaats beeld hielp of ontbrak. Test de import met een echte, geanonimiseerde TimeEdit-export. Verbeter de tabtitels van de fases (T4) en het verouderde beeld in de video.
6. **Meting, R10.** Controleer in een gewone browser de uitgaande pageview na een zoekopdracht en kijk of het pad in Vercel verschijnt. Bewaar geen toegangscodes of ingevoerde tekst als bewijs.

Voor later gelden de grenzen uit [D1](brief.md). Automatische agendasynchronisatie, herinneringen, officiële registratie en reservaties vragen extra beheer en gegevens. Medische begeleiding valt buiten het project.

## How you will know it works

Dit zijn voorgestelde controlemomenten voor de beheerder.

| Wanneer | Wat controleren? | Wanneer ingrijpen? |
|---|---|---|
| Bij elke publicatie | Voer beide taken uit in een schone browser, ook op telefoonbreedte. | Eén onbereikbaar eindpunt, onzichtbare focus of verdwenen bevestiging is reden om de wijziging te onderzoeken. |
| Wekelijks zolang de site in gebruik is | Maak met verzonnen gegevens een testgesprek, bevestig, herlaad en annuleer. Controleer in het CMS dat er één record is. | Onderzoek meteen elk ontbrekend of dubbel record. Een bezoek aan de afspraakpagina bewijst geen bevestiging. |
| Maandelijks | Vergelijk in Web Analytics het verkeer naar de startpagina, methodes en planning. | Zijn er minstens tien bezoeken op de startpagina maar nul bij methodes of planning, controleer eerst het menu en daarna de teller. |

### Ontwikkelen en publiceren

1. Gebruik Node 22 vanaf 22.23.5, `npm ci`, een eigen `.env.local` en de [lokale installatie](guides/local-setup.md). Start met `npm run dev`. Gebruik voor tests uitsluitend een wegwerpdatabase op de eigen computer.
2. Voor een wijziging aan het model maakt de verantwoordelijke met `npm run migrate:create` een migratie. Lees ze na, voer `npm run migrate` en `npm run generate` uit en voeg de migratie en gegenereerde bestanden toe.
3. Code gaat via een branch en een pull request met AI-notitie. De maker controleert de preview op 390 en 1100 px, leest de resultaten van lint, types, tests, migraties, voorbeeldinhoud en browsercontroles en voegt daarna samen. Documentatie mag rechtstreeks op `main`.
4. Controleer dat Vercel voor de laatste commit op `main` de productiestatus **Ready** toont. Lees het bouwlog en zoek bij de migraties naar `MIGRATIONS: verified committed migrations`. Gebruik voor een nieuwe build **Redeploy**. Controleer de publieke URL en de productiecommit.
5. Vergelijk bij een fout de laatste werkende versie met de recente wijziging. Open de gemergede pull request op GitHub en kies **Revert**. Controleer de herstel-PR, inclusief de compatibiliteit met het actuele databaseschema. Een codewijziging draait geen gegevens terug. Gebruik bij een gewijzigde tabel zo nodig een voorwaartse correctie. Voeg de geteste herstel-PR samen en controleer beide taken opnieuw. Vermijd **Instant Rollback** en **Promote to Production** op Vercel.

### Cursuscontrole

De technische route op de site controleert het model en een afspraak met de teamcode. De afzonderlijke cursuskaart beoordeelt ook de GitHub-herkomst. De [officiële startercommit](https://github.com/buildingbetterwebsites/campuscycle-starter/tree/course-2026-autumn) staat [in de geschiedenis van Marge](https://github.com/CasperBekaert/marge-team9/compare/939f46b97a7086b3d336c23b6bda7ab87c2e7ff2...main). GitHub toont geen koppeling met een template. De officiële herkenning staat nog open.

Op 19 december waren de vier teamkaarten nog niet ingediend. Team 9 evalueert Team 21. Team 6 evalueert Team 9. De [teamkaart](https://betterwebsitesv2.vercel.app/learn/me/team?course=building-better-websites-ugent) vermeldt voor de finale zondag 17 januari 2027 om 23.59 uur. Leg bij de uiteindelijke indiening vast welke productiecommit de kaart registreert.
