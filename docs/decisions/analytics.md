# D5a · Paginabezoeken meten

Written by: Casper, technisch bijgewerkt met Codex (AI) op 19 december 2026.

## The question

Bereiken studenten de methodes, de planners en de afspraakpagina, en op welke schermen moeten we die vooral testen?

## Options considered

- Zonder teller hebben we geen extra dienst nodig. Dan zien we alleen de mensen die meedoen aan tests.
- Vercel Web Analytics telt bezochte paden en toesteltypes binnen de bestaande hosting. Op ons plan kunnen we geen eigen gebeurtenissen meten.
- Bij een zelfgehoste Matomo-installatie beheren we de meting zelf. Dat vraagt een aparte installatie, updates en opvolging.

## The decision

Op 24 november kozen we Vercel Web Analytics. Het project staat aan in [Vercel](https://vercel.com/casperbekaerts-projects/marge-team9/analytics). De productie-instelling `NEXT_PUBLIC_ANALYTICS=vercel` schakelt [SiteAnalytics](../../src/components/marge/SiteAnalytics.tsx) in. De functie `beforeSend` verwijdert de zoekparameters en het fragment uit het pagina-adres.

Op 19 december doorliepen we in Chrome de route van de gefilterde methodes via **Maak je weekplanning** naar de planner. Het dashboard over de laatste 24 uur toonde onder meer `/methodes`, `/planning` en `/afspraak`, met bezoeken vanaf desktop en mobiel. De telling bevat ook technische tests. We konden de drie stappen van deze specifieke sessie niet afzonderlijk toeschrijven.

In een rechtstreekse test van de functie werd `/methodes?q=mindmap#proef` gereduceerd tot `/methodes`. De combinatie van fase en soort verdween ook, net als het fragment van `/planning#weekplanner`. Het geladen meetscript slaat geautomatiseerde browsers over, dus in de automatische proef vertrok geen meetverzoek. Op 23 december 2026 is het echte uitgaande verzoek wel bekeken in de ingebouwde browser van de Claude-desktopapp: voor `/methodes?q=geheimwoord&fase=examens&soort=zelf#proef` bevatte het alleen het pad `/methodes`. [R10](../requirements.md) is daarmee geslaagd.

## Why

Het bezoek aan de drie paden helpt bepalen welke pagina’s aandacht verdienen. Alleen de afspraakstatus in het CMS laat zien of iemand een gesprek heeft bevestigd. Voor het vinden van een methode zonder hulp blijft observatie nodig.

## Consequences

De huidige meting gebruikt het bestaande Hobby-plan. We kopen geen extra gebeurtenissen of langere bewaartijd. Bij een andere provider moeten we opnieuw nagaan welke gegevens vertrekken. Bij stopzetting schakelt de beheerder de teller in Vercel uit, verwijdert de ontwikkelaar de instelling en de component en past het team de privacytekst aan.

## Facts read on

Op 24 november 2026 geraadpleegd voor de oorspronkelijke keuze: [limieten en prijs](https://vercel.com/docs/analytics/limits-and-pricing), [privacy](https://vercel.com/docs/analytics/privacy-policy) en [gevoelige URL-gegevens verwijderen](https://vercel.com/docs/analytics/redacting-sensitive-data). Op 19 december is het projectdashboard gecontroleerd.

## Review when

Herbekijk de keuze als de kost verandert, het meetvolume de limiet bereikt, een zoekterm in een verzoek opduikt of we afgeronde taken moeten meten.
