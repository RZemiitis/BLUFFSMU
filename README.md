# BLUFF

Static, mobile-first Latvian website. No AI API, database, framework, build process or account is required.

## Run locally
From this directory, run `python -m http.server 8000` and open http://localhost:8000/.

## Publish and program NFC tags
Deploy the contents of this directory (not the ZIP itself) to any static HTTPS hosting service with directory index support. Choose a stable domain before writing tags. Replace `https://YOUR-DOMAIN` below with the published domain. Write each address as an NDEF URL record, not plain text, using an NFC writing app. The physical tag must be readable by the intended phone. Test on iOS and Android before locking the tags.

- 2 × `https://YOUR-DOMAIN/tokens/winner/`
- 1 × `https://YOUR-DOMAIN/tokens/level-1/`
- 1 × `https://YOUR-DOMAIN/tokens/level-2/`
- 1 × `https://YOUR-DOMAIN/tokens/level-3/`
- 2 × `https://YOUR-DOMAIN/tokens/level-4/`
- 1 × `https://YOUR-DOMAIN/tokens/level-5/`

## Edit the task decks
Open `tasks.js`. The starter set contains six round cards and two challenge cards per difficulty level. Add an object with a unique ID to the appropriate array. Round fields: id, title, category, description, instructions, winner. Challenge fields: id, title, description, instructions. A new draw is random without repetition until the current deck is exhausted, within the current page session; a page reload resets the history.

## Notes
The text wordmark is temporary because no original logo image was supplied. Token pages are intentionally publicly accessible, not cryptographically secret: privacy depends on players not showing screens or deliberately opening other token URLs. No deployment or NFC hardware testing is included.
