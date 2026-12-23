# D5b · De voorbeeldlocatie op de kaart

Written by: Casper, technisch bijgewerkt met Codex (AI) op 19 december 2026.

## The question

Hoe vindt een student de voorbeeldlocatie van een bevestigd gesprek zonder bij elk bezoek al kaartgegevens op te vragen?

## Options considered

- Een adres in tekst kost weinig onderhoud en werkt zonder externe dienst. De gebruiker moet zelf een route zoeken.
- Een kaart van OpenStreetMap kan op verzoek laden en vergt in deze uitvoering geen eigen sleutel. De externe dienst krijgt bij het openen een verzoek en de bron moet zichtbaar blijven.
- Google Maps is herkenbaar voor veel gebruikers. Een extra aanbieder vraagt opnieuw onderzoek naar instellingen, kosten en gegevensverwerking.

## The decision

Op 24 november kozen we een tekstueel adres met een optionele OpenStreetMap-kaart. [MentorPlanner](../../src/components/marge/MentorPlanner.tsx) toont die keuze bij een bevestigd gesprek in de bibliotheek. [MapEmbed](../../src/components/marge/StudyTools.tsx) bevat de kaart, de bron en een aparte link.

Op 19 december stond bij een bevestigde testafspraak eerst alleen het adres met de kaartknop. Na activering verschenen de kaart en de bronvermelding. De eerste technische controle zocht naar een kaartonderdeel dat niet meer aanwezig was. De herhaling controleerde de zichtbare bron en het kaartbeeld zelf.

**Locatiefout T3.** Op 19 december wezen beide kaartlinks naar de Kouter. In de voorgestelde wijziging gebruiken ze hetzelfde punt voor [het bibliotheekgebouw](https://mapcarta.com/W323711813) (51.04905, 3.7288). De tekst wijst naar de [hoofdingang aan het Miriam Makebaplein](https://www.ugent.be/de-krook/nl/contact), bereikbaar via de Kuiperskaai. De speld geeft het gebouw aan, niet de exacte deur. Deze wijziging is door Anna gemerged in [#10](https://github.com/CasperBekaert/marge-team9/pull/10). Op 23 december 2026 toonde de live kaart de speld bij De Krook; R9 is geslaagd.

## Why

Een student kan het adres lezen als de kaart traag laadt of geblokkeerd wordt. De technische proef toont ook waarom we de markering met de ingang moeten vergelijken.

## Consequences

De huidige uitvoering vraagt geen betaald abonnement. Bij het laden krijgt de kaartdienst technische gegevens zoals een IP-adres. Het kaartadres bevat geen naam, groepscode of afspraaknummer. De beheerder controleert bij elke locatiewijziging de tekst, markering en externe link. Bij stopzetting kan de ontwikkelaar de knop en de kaart weghalen en het adres laten staan. Marge reserveert geen lokaal.

## Facts read on

Op 24 november 2026 geraadpleegd: [OpenStreetMap-export](https://www.openstreetmap.org/export), [bronvermelding](https://www.openstreetmap.org/copyright) en [gebruiksbeleid](https://operations.osmfoundation.org/policies/tiles/). Op 19 december 2026 vergeleken met [De Krook bij UGent](https://humanitiesacademie.ugent.be/locaties/de-krook).

## Review when

Nu, wegens de afwijking in de markering. Herhaal de controle bij andere locaties, aangepaste voorwaarden of veel meer kaartverkeer.
