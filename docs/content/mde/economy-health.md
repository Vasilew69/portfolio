# Economy health and anti-abuse

Tools to see where your money comes from and goes, take money out of the economy, and stop players from
gaming the auction house.

## Economy report

`/ah stats [days]` (permission `mdeconomy.staff`) shows for the last 7 days, or the days you give:

- the money in circulation and the number of accounts (with the [built-in economy](economy.md))
- money made (jobs, starting balances, staff `/eco give`) and money removed (sales tax, listing fees, featured
  listings, stall rent, trade tax, pay tax, staff `/eco take`), and the difference
- auction sales, trades and payments, with their totals
- the top sellers and the richest players

The totals are counted per day in the database (`stats.enabled`), so on a network they cover every server.

### Inflation and wealth

With the built-in economy, `/ah stats` also shows:

- **Net change**: the money made minus the money removed over the period, as a percent of the money in circulation.
  A steady positive number means prices will creep up. Only the money MDEconomy itself makes and removes is counted
  (jobs, starting balances, staff `/eco`, taxes, fees, rent), so money other plugins pay in is not in it.
- **Spread**: the Gini coefficient of all balances (0 = everybody has the same, 1 = one account has everything) and
  how much of the money the richest 10% hold.

To be told instead of checking, set `stats.alert.net-above-percent` in `config.yml`, for example `5`. Staff with
`mdeconomy.staff.alerts` (and the Discord alert webhook) get a warning when the net money made since yesterday reaches
that percent of the money in circulation. It checks hourly and warns at most once every 6 hours. Starting balances
count as money made, so choose a number above what a busy day of new players adds. `0` turns it off (the default).

## Price history

Every sale is remembered (`auction.price-history`, kept for 30 days by default). Listings and the sell screen
show what the item usually sells for, and players can look it up:

- `/ah price`: what the item in your hand sold for over 1, 7 and 30 days (average, lowest, highest), and whether the 7-day average is up or down against the 7 days before
- `/ah top [days]`: the players who sold the most
- `%mdeconomy_price_<material>%`: the average price of one item over 7 days, e.g. `%mdeconomy_price_diamond%`

Items are grouped by material, custom model data, enchanted book enchantments and potion type.

## Money sinks

| Setting | What it does |
|---|---|
| `auction.sales-tax-brackets` | Higher tax on expensive sales, e.g. `10000: 7` and `100000: 10` |
| `mdeconomy.tax.<percent>` | Ranks pay less tax, e.g. `mdeconomy.tax.2` for VIPs. The lowest one wins |
| `auction.featured` | Players pay to show a listing first, with a glow and a badge |
| `economy.pay.tax-percent` | A cut of every `/pay` |
| `trade.money-tax-percent`, `auction.listing-fee`, stall rent | As before |

The tax is fixed when an item is listed, so changing the brackets or a player's rank later doesn't change it.

### Featured listings

```yaml
auction:
  featured:
    enabled: true
    cost: 500          # plus cost-percent of the price, in the listing's currency
    cost-percent: 0
    duration: 6h
    max: 5             # featured listings at once, 0 = no limit
    glow: true
```

Players turn it on with the Featured button on the sell screen, or right-click a listing in `/ah listings`.
The cost is not refunded. Permission `mdeconomy.feature`.

## Anti-abuse

```yaml
anti-abuse:
  alts:
    enabled: true
    action: warn          # or block
    ignore-local: true
    salt: ""              # empty = random, kept in plugins/MDEconomy/alt-salt.txt
  listing-cooldown: 0     # e.g. 10s
  max-listings-per-day: 0
  price-warning-multiplier: 10
```

- **Alt accounts**: when two players whose last join came from the same address buy from each other, bid,
  trade or pay each other, staff with `mdeconomy.staff.alerts` are told. With `action: block` it is also
  refused. Only a salted hash of the address is stored. The salt is a secret that is not in the database (by default
  a random one in `plugins/MDEconomy/alt-salt.txt`), so the hashes can't be turned back into addresses. **On a
  network, set the same `anti-abuse.alts.salt` on every server** (copy it from `alt-salt.txt`), or alts on different
  servers won't be matched. `/ah alts <player>` lists the accounts that share an
  address. Players joining from `127.0.0.1` are skipped (`ignore-local`), because behind a proxy without IP
  forwarding every player comes from there. `mdeconomy.bypass.alts` skips the check.
- **Listing cooldown** and **daily listing limit** slow down spam listings. `mdeconomy.bypass.limits` skips both.
- **Price warnings**: when something sells for many times its usual price (with at least 5 earlier sales),
  staff are told. That is often money being moved between accounts.

Staff alerts can also go to a Discord channel, see [Discord](discord.md).
