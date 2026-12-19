# D5c · Uitlegvideo met ondertitels

Written by: Casper met Codex (AI), op basis van Gilles’ [pull request #7](https://github.com/CasperBekaert/marge-team9/pull/7) en [D6](../test-report.md). 19 december 2026.

## The question

Hoe laten we zien waar je begint, ook als iemand zonder geluid kijkt?

## Options considered

De bestaande audio met tekst was klein en eenvoudig te beheren. Stilstaande beelden zouden enkele stappen tonen. Een korte video kan de overgang van de uitleg naar het werkblad tonen, maar vraagt meer opslag en montage.

## The decision

Gilles leverde een video met Nederlandse ondertitels aan. Casper voegde die via #7 samen. De [speler](../../src/components/marge/VideoGuide.tsx) gebruikt [lokale bestanden](../../public/video/CREDITS.txt) en [de gesproken tekst](../../src/content/video.ts). De film vervangt de [losse audio-intro](audio.md).

Op 19 december begon de video gepauzeerd. De live speler speelde op verzoek af met 19 Nederlandse ondertitelblokken. De transcriptie kon apart open. Het bestand bevat circa 57,6 seconden beeld en een audiospoor met gemeten geluid. De technische test beoordeelt de begrijpelijkheid van de stem niet.

## Why

Beide deelnemers vroegen om te tonen wat de website doet (B1 en E1). In de hertest moet nog blijken of studenten nu sneller aan een methode beginnen.

## Consequences

De MP4 is ongeveer 3,7 MB. Er is geen extra videoservice nodig tijdens het kijken. Na een wijziging moeten beelden, ondertitels en tekst opnieuw vergeleken worden. Volgens de maker verschijnt rond seconde 48 nog de oude audiospeler. De tekst kan zelfstandig blijven staan als de film wegvalt.

## Facts read on

Op 19 december 2026 gecontroleerd aan de hand van de bestandscredits, de pull request en de productieversie. Het project gebruikt een getekende presentatrice en een synthetische stem met vermelding van ElevenLabs.

## Review when

Herbekijk de opname bij een gewijzigde startpagina, verouderde uitleg of problemen met ondertitels of mobiele laadtijd.
