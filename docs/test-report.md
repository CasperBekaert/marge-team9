# D6 · Testverslag

Written by: Gilles Lambert (rol research and testing), met hulp van Claude (AI) · Team 9 · T09-7LPS · 3 december 2026

## What was tested, and how

**Taak 1, zoals voorgelezen:** "Je bent eerstejaarsstudent en je hebt moeite met plannen. Zoek via Studiemethodes een zelf-doenmethode voor planning, open de uitleg en begin het werkblad. Gebruik verzonnen gegevens."

**Deelnemer:** geen mens. Er was niemand buiten het team beschikbaar. Daarom voerde Claude (AI-agent) de taak uit als een eerstejaarsstudent die de site nog nooit had gezien. Gilles gaf de opdracht en las de stappen na. Niemand anders werd bekeken. Dit is dus geen menselijke gebruikerstest (zie "Not tested yet").

**Succes:** zonder hulp een passende zelf-doenmethode vinden, de uitleg zien en een eerste blok in het werkblad zetten.

**Omstandigheden:** live site https://marge-team9.vercel.app (productie op 3 december 2026), laptop met de ingebouwde Chromium-browser van de Claude-desktopapp op desktopbreedte, daarna 390 px breed. Testdatum: 3 december 2026.

**Heuristische evaluatie:** geen ontvangen.

**Daarnaast technisch:** CI-run [45396809191](https://github.com/CasperBekaert/marge-team9/actions/runs/45396809191): 446 tests en 48 browserchecks op 390 en 1100 px geslaagd, inclusief axe, toetsenbord, filters zonder JavaScript en de tweerollenflow van taak 2.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | De deelnemer typte eerst een zoekwoord in plaats van de filters te gebruiken. "planning" gaf 1 methode. "plannen", exact de naam van de fase, gaf "Geen methode gevonden." Ook "plan" gaf er maar 2, terwijl de fase Plannen 6 methodes heeft. | Het zoekveld zoekt alleen in titel en samenvatting, niet in de fases. Wie het woord van een fase typt, denkt dat er niets is, en mist 5 van de 6 planningsmethodes. | Of echte studenten eerst zoeken of eerst filteren: we zagen één AI-deelnemer, geen mens. |
| 2 | De knop "Bekijk de uitleg en probeer het" bracht de deelnemer meteen naar het werkblad (`/planning#weekplanner`). De uitleg met de vier lagen staat hoger op de pagina en was niet in beeld. | De knop belooft uitleg, maar slaat die over. Een student begint misschien zonder de volgorde (eerst lessen, dan leven, studie, reserve) te kennen. | Of dat erg is: de tabbladen van het werkblad volgen dezelfde vier lagen. |
| 3 | Het blok "Bedrijfseconomie" werd zonder hulp toegevoegd en verscheen op maandag. De naam werd midden in het woord afgebroken ("Bedrijfsecono-mie"). | De taak zelf lukt. Het afbreken is een kleine leesbaarheidskwestie in smalle dagkolommen. | Hoe lange vaknamen er op een telefoon uitzien, hebben we niet apart bekeken. |
| 4 | Boven de uitleg staat "Zo pakt Ziel het aan". De deelnemer wist niet wie Ziel is. | Een naam zonder uitleg kan een nieuwe student verwarren. | Mogelijk is het voor anderen duidelijk uit de context. |

Resultaat taak 1: **gelukt zonder hulp**, maar via een omweg (bevinding 1).

## What we changed, and the retest

1. **Zoeken op een fase vond niets: opgelost** in pull request #PR_NUMMER. Een zoekwoord dat in de naam van een fase staat ("plannen", "examens") toont nu ook de methodes van die fase. Een nieuwe browsertest controleert dat `/methodes?q=plannen` "Maak je weekplanning" toont. Gekozen als belangrijkste bevinding omdat ze de kern van taak 1 raakt: een passende methode vinden.
2. **Knop slaat de uitleg over: niet opgelost.** Laag risico en de tabbladen volgen dezelfde vier lagen. Opgenomen als opvolgpunt in D7.
3. **Woordafbreking in het weekschema: niet opgelost.** Bewuste keuze: afbreken voorkomt overloop op 390 px (zie de kalenderfix in de vorige ronde).
4. **"Ziel" zonder uitleg: niet opgelost.** Tekstkeuze voor het team. Opgenomen als opvolgpunt in D7.

**Hertest:** volgt na het mergen en deployen van #PR_NUMMER: dezelfde taak, dezelfde omstandigheden, met datum.

## The release check

Toestel en browser: laptop met de Chromium-browser van de Claude-desktopapp, en een telefoonbreedte van 390 px. Beide taken ook in CI met Playwright op 390 en 1100 px.

Toetsenbord en telefoonbreedte: taak 1 op 390 px zonder horizontaal scrollen (pagina exact 390 px breed); de focusrand is zichtbaar op het menu. Taak 2 enkel met toetsenbord en op telefoonbreedte is gecontroleerd door de CI-browserchecks, niet met de hand.

Beslissing: release, met opvolgpunten: een test met een echte eerstejaarsstudent en de hertest na #PR_NUMMER.

## Not tested yet

- **Een echte persoon.** Alleen een AI-agent deed taak 1. Een student kan anders zoeken, twijfelen of opgeven op plekken die wij niet zagen.
- **Taak 2 met een mens.** Het verschil tussen "voorgesteld" en "bevestigd", en tussen lokaal bewaard werk en gedeelde afspraken, is alleen technisch getest. Misverstanden over een afspraak blijven mogelijk.
- **Een schermlezer** (VoiceOver of TalkBack) op een telefoon. Iemand die erop vertrouwt, hoort misschien niet dat een filter iets veranderde.
- **Echte telefoons en Safari.** Getest in Chromium en met een nagebootste breedte, niet op een iPhone.
- **Afhankelijkheden:** vijf middelzware npm-meldingen in de esbuild-keten van drizzle-kit, zonder upstreamreparatie. Alleen in de ontwikkeltool; volg op bij updates.
