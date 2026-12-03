# D5b · External integration

Written by: Casper (English version: Gilles)

## The question

How do we show the chosen example location without automatic map tracking?

## Options considered

Only an address (little external dependency, less spatial context), an OpenStreetMap embed (no API key, clear attribution) or Google Maps (more dependency on an account, and more privacy concerns). Chosen: OpenStreetMap with click-to-load. The iframe only loads after `Toon kaart` (Show map). The location in text and an external route link stay available if the map does not load.

## The decision

OpenStreetMap with click-to-load, a location in text and visible attribution.

## Why

No API key or paid map service needed; the map only loads after a deliberate click.

## Consequences

When the map loads, the browser sends its IP address and technical request data to the map provider, but no joining code or appointment name. No geolocation permission, tracking pixel or automatically fetched user location. Keep the visible OpenStreetMap attribution. De Krook is an example, not a partner and not a booked room.

## Facts read on

Sources, read on 24 November 2026: [OpenStreetMap export](https://www.openstreetmap.org/export), [Copyright and attribution](https://www.openstreetmap.org/copyright), [Tile usage policy](https://operations.osmfoundation.org/policies/tiles/).

## Review when

At a real launch, with more traffic, or when the terms change. The audio is hosted locally, without any call to ElevenLabs from the site.
