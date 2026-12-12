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
Open `tasks.js`. The set contains 45 round cards and 20 challenge cards per difficulty level (145 cards total). Add an object with a unique ID to the appropriate array. Round fields: id, title, category, description, instructions, winner. Challenge fields: id, title, description, instructions. A new draw is random without repetition until the current deck is exhausted, within the current page session; a page reload resets the history.

## Notes
The original BLUFF logo is included. Each token page links to round cards, challenge cards and game rules. Token pages are intentionally publicly accessible, not cryptographically secret: privacy depends on players not showing screens or deliberately opening other token URLs. No deployment or NFC hardware testing is included.

## Reward pages (additional NFC URLs)
- `/coupon-5/` — 5% discount, code `BLUFF5`
- `/coupon-20/` — 20% discount, code `BLUFF20`
- `/instagram/` — follow Instagram for a mystery prize
- `/tiktok/` — follow TikTok for a mystery prize
- `/seller-task/` — seller chooses the task

These are URL paths, not separate DNS subdomains. If actual subdomains are desired, configure HTTPS redirects from e.g. `coupon-5.YOUR-DOMAIN` to `https://YOUR-DOMAIN/coupon-5/` (and equivalent for the other four). Do not change the existing token URLs. Reward pages are deliberately not listed on the home page and include noindex metadata, but are public URLs, not protected or single-use. Codes BLUFF5 and BLUFF20 are suggested fixed codes; the seller must approve them and apply discounts manually when processing the order. The page cannot validate or redeem coupons, verify social follows, or grant prizes automatically. To change the coupon codes, edit the corresponding coupon index.html file. Confirm purchase link and redemption rules before programming NFC tags. All logos link to the home page.
