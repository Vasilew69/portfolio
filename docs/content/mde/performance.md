# Performance and safety

## Load test

`test/run-load.sh` fills the auction house with **50,000 listings** from 500 sellers (common items, plus named and
enchanted tools so search has work to do) and connects **50 bot players** who, for two minutes, all at the same time
open `/ah`, turn pages, change the sort order, search and buy. It measures each action as the player sees it (from
the click or command until the server sends the new window) and the server's tick time with Paper's `/mspt`.

Paper 1.21.11, one machine with 4 CPU cores running the server and all 50 bots, SQLite:

| | Before (1.6.1 menu code) | 1.7.0 |
|---|---|---|
| Server tick time (average) | 1,084 ms (server frozen) | **21 ms** (20 TPS needs under 50) |
| Open `/ah` (median / 95%) | 704 ms / 7.4 s | **12 ms / 30 ms** |
| Next page, sort (median / 95%) | | **11 ms / 27 ms** |
| `/ah search` (median / 95%) | 4.8 s / 8.8 s | **14 ms / 35 ms** |
| Buy, click to "You bought" (median / 95%) | 6.1 s / 9.0 s | **61 ms / 96 ms** |
| Purchases in two minutes | 158 (49 timed out) | **789** (none failed) |
| Startup with 50,000 listings | | 1.5 s to load |

The idle tick time with nobody online was 0.8 ms in both. The bots themselves (50 players moving packets on the
same 4 cores) are part of the 21 ms.

What changed in 1.7.0:

- Every menu click used to copy and sort every listing. Now each sort order is kept sorted and only rebuilt when a
  listing is added or changed; a sale doesn't trigger a rebuild.
- The text that search matches (name, lore, enchantments, seller) is worked out once per listing instead of on every
  search, and category matching is remembered per material.
- Turning pages reuses the result of the last click while no listing changed.
- Menus no longer copy each listing's item just to look at its material.

Run it yourself: `test/run-load.sh [listings] [bots] [seconds]` (defaults `50000 50 120`). The result is written to
`test/.work/load-result.json`.

## Crash-safe purchases

With `auction.safe-purchases: true` (the default) a purchase works like this:

1. The listing is checked and the money moves (buyer charged, seller paid minus tax).
2. One database transaction marks the listing sold and puts the item in the **buyer's collection bin**, with the
   history, log and notification rows. This runs on the database thread, so the server never waits for it.
3. When the database answers, the item moves from the bin into the buyer's inventory if it fits (otherwise it stays
   in `/ah collect`). If the database said no (sold on another server first, or the database is down) the money
   moves back and the buyer is told.

A crash at any point leaves the item in exactly one place: still listed, or in the buyer's bin. The listing is
hidden while it is being bought, so a second buyer, an expiry or a cancel on the same server can't touch it.

`safe-purchases: false` keeps the 1.6 behaviour on a single server: the item is handed over at once and the write
follows a few milliseconds later. With `sync.enabled` purchases are always safe.

## Networks

On a network the database round trip of a purchase and of collection bin claims no longer runs on the main thread,
so a remote or slow database can't freeze the server. Bids and staff restores still wait for the database (they are
rare and must be answered at once).
