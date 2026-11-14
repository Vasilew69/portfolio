# Staff tools and importing

## Auction log

`/ah log [player]` (permission `mdeconomy.staff`) opens a menu with everything that happened, newest first:

- auction actions: listings, sales, bids, auctions won, cancellations, staff removals, expiries, items purged from
  the collection bin, restores and imports
- items taken out of a collection bin (and why they were there)
- trades: every item each side gave, and the money each side received
- money: `/pay` (what the receiver got) and `/eco give|take|set|reset` (with the staff member)

With a player name it shows everything that player took part in, as the seller or the buyer, the giver or the
receiver. Entries logged before 1.7.0 only show up under the player they belonged to.

Hover over an entry for who, the other player, the price and when. In the bottom row:

- **Filter** (hopper): everything, auctions, trades, money or restores
- **Search** (name tag): type a player, an item (name, material, lore, enchantment) or an action in chat (Bedrock
  players get a text box); right-click to clear it

### Giving items back

Sold, won, staff-removed, purged and traded items can be given back:

- **Left-click**: the item goes to the original player's `/ah collect`
- **Right-click**: the item goes to your own `/ah collect`

`mdeconomy.staff.restore` is enough only for *purged* items, which no longer exist anywhere. Every other restore makes a
copy (the buyer, receiver or the seller's own bin keeps theirs), so it needs `mdeconomy.staff.restore.create`.

### Giving money back

Money from a trade or `/pay` can be given back to the player who paid it (permission `mdeconomy.staff.restore`):

- **Left-click**: take it from the player who received it and give it back. Refused if they no longer have it.
- **Shift-click**: give it back without taking it from the receiver (new money, e.g. after a scam whose money is
  already spent). Needs `mdeconomy.staff.restore.create`.

A restore puts a *copy* of the item in a bin; the player who bought or received it keeps theirs. Restoring any item
other than a purged one, and giving money without taking it back, therefore create new items or money, so they need the separate permission
`mdeconomy.staff.restore.create` (op by default, included in `mdeconomy.admin`). Give moderators only
`mdeconomy.staff.restore` if they should not be able to do that.

The amount is what the receiver got, so a trade or `/pay` tax is not refunded. Money goes back in the server's
default currency (Vault), the one trades and `/pay` use.

Each entry can be given back once, also across a network, and the restore is logged too.

The log is kept for `staff.log-keep` (default `30d`; `0` keeps it forever).

### Exporting the log

`/ah log export [days]` (permission `mdeconomy.staff`; default 30 days, at most 365) writes the log to
`plugins/MDEconomy/exports/ledger-<date>.csv`, newest first, for a spreadsheet or your own tools. Columns:
`time_utc, action, player, other, item, amount, price, currency`. The file holds up to the latest 100,000 log lines.
Values that start with `=`, `+`, `-` or `@` get a leading `'` so a spreadsheet never runs them as a formula.

## Importing from another auction plugin

`/ah import <crazyauctions|zauctionhouse>` (permission `mdeconomy.admin`) reads the other plugin's data and shows
what it found. `/ah import <plugin> confirm` adds it to MDEconomy in one go:

- Listings still for sale are put up again with their price, seller and end time.
- Expired, cancelled and bought-but-unclaimed items go to their owner's `/ah collect`.
- Listings that can't be sold here (an economy MDEconomy has no currency for, several stacks at once) also go to
  the seller's `/ah collect`, so nothing is lost.

The other plugin's files are only read. Stop it (or remove it and restart) before you import so nothing changes
meanwhile. A file `imported-<plugin>.txt` in the MDEconomy folder stops the same data being imported twice;
delete it to import again.

### CrazyAuctions

Reads `plugins/CrazyAuctions/data.yml` (`Data.yml` on old versions). Bidding items become MDEconomy auctions at
their current price, without bids, because CrazyAuctions doesn't hold the bidders' money.

### zAuctionHouse

Reads V3 (SQLite `database.db`, JSON files or MySQL) and V4 (SQLite or MySQL). For MySQL set
`import.zauctionhouse.source: mysql` and the connection below it. When their economy names differ from your
currency ids, map them:

```yaml
import:
  currency-map:
    PLAYERPOINTS: points
    VAULT: money
```

Items from Paper's byte format (CrazyAuctions on Paper) can only be read on Paper.
