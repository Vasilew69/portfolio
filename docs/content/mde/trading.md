# Trading

`/trade <player>` lets two players on the same server swap items and money in a shared trade window.

## How it works

1. `/trade <player>` sends a request. The other player types `/trade accept` (or `/trade deny`).
   If both players send each other a request, the trade starts right away.
2. A trade window opens for both. Your offer is on the left, theirs on the right.
   - Click an item in your inventory to offer the whole stack, right-click to offer one item.
   - Click one of your offered items to take it back.
   - The gold ingot sets the money you offer: left-click adds `money-step`, right-click removes it,
     shift-click uses `money-big-step`. `/trade money <amount>` sets an exact amount.
3. Both players press **Ready**. A short countdown runs (`countdown-seconds`), then the swap happens.
   Any change to either offer takes both players out of Ready, so nobody can swap an item at the last second.
   The other player is told when an offer changes.
4. Closing the window, `/trade cancel` or leaving the server cancels the trade, and everything goes back.

Items that don't fit in the inventory go to the collection bin (`/ah collect`).

## Safety

- Offered items are taken out of the inventory and saved in the database (as hidden collection bin entries)
  before they show up in the trade. The player file is saved right after, so a crash can't bring the item back
  in the inventory next to the database copy.
- The swap is one database transaction: both offers are claimed and handed over together, or not at all.
  Money moves first and is put back if the write fails.
- If the server crashes or the player loses connection during a trade, their offered items are returned
  to their collection bin, at the latest when they next join.
- The trade window blocks number keys, double-click collecting, dragging and dropping. Clicks are rate-limited
  like every other MDEconomy menu.
- On a network both players must be on the same server, but the items are stored in the shared database, so a
  player who leaves mid-trade finds them in `/ah collect` on any server.

## Commands

| Command | Description |
|---|---|
| `/trade <player>` | Ask a player to trade |
| `/trade accept [player]` | Accept a request (the newest one if no name is given) |
| `/trade deny [player]` | Turn a request down |
| `/trade money <amount>` | Set the money you offer (`1.5k`, `2m` work) |
| `/trade cancel` | Cancel your trade |
| `/trade toggle` | Stop or start receiving trade requests (until the server restarts) |

Permission: `mdeconomy.trade` (everyone by default). `mdeconomy.bypass.blacklist`, `mdeconomy.bypass.creative`
and `mdeconomy.bypass.world` work for trading too.

## Settings (config.yml)

| Option | Default | Description |
|---|---|---|
| `trade.enabled` | `true` | Turn trading on or off (needs a restart) |
| `trade.request-timeout` | `60s` | How long a request stays open |
| `trade.max-distance` | `0` | Maximum distance between the players in blocks. `0` = anywhere on the server |
| `trade.countdown-seconds` | `3` | Delay between both players being ready and the swap |
| `trade.money-tax-percent` | `0` | Percentage taken from money sent in a trade |
| `trade.money-step` / `money-big-step` | `100` / `1000` | What the money button adds or removes |
| `trade.max-money` | `1000000000` | Most money one player can offer |
| `trade.block-creative-mode` | `true` | Players in creative mode can't trade |
| `trade.use-auction-blacklist` | `true` | Items on `auction.blacklist` can't be traded |
| `trade.disabled-worlds` | `[]` | Worlds where trading is off |

The window layout is in `gui.yml` under `trade:` and the messages in `messages.yml` under `trade:`.
