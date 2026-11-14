# Configuration

Run `/ah reload` after editing any file (except `storage` and `sync` settings, which need a restart).
For `sync` (sharing one auction house across a network), see [Networks](network.md).

## config.yml

| Option | Default | Description |
|---|---|---|
| `language` | `en` | Language of new `messages.yml` and `gui.yml` files. See [Translations](discord.md#translations) |
| `metrics` | `true` | Anonymous bStats statistics. See [here](discord.md#usage-statistics) |
| `economy.*` | off | MDEconomy as the server economy. See [Built-in economy](economy.md) |
| `currency.use-vault-format` | `false` | Let your economy plugin format money instead of `currency.format` |
| `currency.format` | `&a${amount}` | How money is shown |
| `auction.listing-duration` | `48h` | How long listings stay up (`90m`, `48h`, `2d`, `1d12h`) |
| `auction.default-listing-limit` | `5` | Active listings per player unless a `mdeconomy.limit.<n>` permission says otherwise |
| `auction.max-items-per-listing` | `0` | Most items in ONE listing (a stack of 64 counts as 64); `0` = no limit. Raise it per group with `mdeconomy.itemlimit.<n>` or `mdeconomy.itemlimit.unlimited` |
| `stalls.confirm-seconds` | `30` | How long `/stall upgrade` and `/stall downgrade` can be confirmed, and how long the preview stays |
| `auction.min-price` / `max-price` | `1` / `1000000000` | Allowed price range |
| `auction.listing-fee.flat` / `.percent` | `0` / `0` | Paid when listing, not refunded |
| `auction.sales-tax-percent` | `5` | Taken from the seller's earnings |
| `auction.sales-tax-brackets` | `{}` | Higher tax for expensive sales. See [Money sinks](economy-health.md#money-sinks) |
| `auction.featured.*` | on, `500`, `6h` | Paid featured listings. See [Featured listings](economy-health.md#featured-listings) |
| `auction.price-history.*` | on, `30d` | Remember sale prices for listings, `/ah price` and `/ah top` |
| `auction.bump.*` | off, `100`, `1h` | Paid bump: a seller moves a listing to the top of the newest order. See [Bumping a listing](auctions.md#bumping-a-listing) |
| `auction.saved-searches.max` | `5` | Alerts (saved searches) per player. `0` = off. See [Alerts](auctions.md#alerts-saved-searches) |
| `auction.block-creative-mode` | `true` | Stop players in creative mode from selling |
| `auction.allow-damaged-items` | `true` | Allow tools and armor that are not at full durability |
| `auction.broadcast-new-listings` | `false` | Announce new listings in chat |
| `auction.hide-container-contents` | `true` | Hide shulker contents in the browse view (prevents "packet too large" kicks) |
| `auction.return-to-auction-house-after-purchase` | `true` | Reopen the browse menu after buying |
| `auction.sell-confirm` | `true` | Show the sell screen before listing. See [Auctions](auctions.md#the-sell-screen) |
| `auction.bidding.*` | | Bidding auctions: duration, minimum raise, anti-snipe, quick bids. See [Auctions](auctions.md#bidding-auctions) |
| `auction.search.chat-input` / `chat-timeout` | `true` / `30s` | The search button asks for the text in chat |
| `auction.disabled-worlds` | `[]` | Worlds where selling is not allowed |
| `auction.blacklist.*` | | Materials, name text or lore text that can't be sold |
| `auction.collection-bin.purge-after` | `0` | Delete unclaimed items after this long. `0` keeps them forever |
| `auction.collection-bin.auto-claim` | `false` | On join, move what fits from the collection bin into the inventory (permission `mdeconomy.collect.auto`, default true) |
| `auction.collection-bin.reminder-interval` | `0` | Also remind online players of unclaimed items this often, e.g. `15m`. `0` = only on join |
| `auction.safe-purchases` | `true` | Write each sale (with the item's place in the buyer's bin) before handing the item over, off the main thread. Always on with `sync.enabled`. See [Performance](performance.md) |
| `bedrock.forms` | `true` | Native forms for Bedrock players through Floodgate/Geyser. See [Bedrock players](bedrock.md) |
| `auction.history-size` | `45` | Sales and purchases remembered per player |
| `currencies.*` | Vault money | What listings can be priced in. See [Currencies](currencies.md) |
| `staff.log-keep` | `30d` | How long `/ah log` keeps entries. `0` = forever. See [Staff tools](staff.md) |
| `stats.enabled` | `true` | Daily totals for `/ah stats` |
| `stats.alert.net-above-percent` | `0` | Warn staff when the net money made since yesterday reaches this percent of the money in circulation. `0` = off. See [Inflation and wealth](economy-health.md#inflation-and-wealth) |
| `anti-abuse.*` | | Alt warnings, listing cooldown and daily limit, price warnings. See [Anti-abuse](economy-health.md#anti-abuse) |
| `discord.*` | off | Discord webhooks. See [Discord](discord.md) |
| `import.*` | | Where `/ah import` finds CrazyAuctions and zAuctionHouse data. See [Importing](staff.md#importing-from-another-auction-plugin) |
| `gui.click-cooldown-ms` | `200` | Minimum time between menu clicks |
| `stalls.*` | | Player stalls: rent, period, limits. See [Player stalls](stalls.md#settings-configyml) |
| `jobs.enabled` | `true` | Jobs on or off (restart). Everything else is in `jobs.yml`, see [Jobs](jobs.md#jobsyml) |
| `trade.*` | | Player trading: timeout, distance, countdown, money tax. See [Trading](trading.md#settings-configyml) |

### Listing limits by rank

Give groups a permission with your permissions plugin, e.g. with LuckPerms:

```
/lp group default permission set mdeconomy.limit.5
/lp group vip permission set mdeconomy.limit.15
/lp group mvp permission set mdeconomy.limit.unlimited
```

The highest number a player has wins.

### Categories

Categories are cycled with the category button. Each has a `name` and a list of `materials`:

```yaml
categories:
  ores:
    name: "&bOres"
    materials: ["*_ORE", "DIAMOND", "EMERALD", "*_INGOT", "RAW_*"]
```

`*` is a wildcard. Special tokens: `*` (everything), `@blocks`, `@edible`, `@other` (anything not in another category).

## Updating the files

When you update MDEconomy, the new settings are added to your `config.yml`, `messages.yml`, `gui.yml` and `jobs.yml`
on the next start (and on `/ah reload`), with their comments, at the end of the section they belong to. Your own values,
comments and line endings are never touched, nothing is removed, and the old file is copied to
`plugins/MDEconomy/backups/` before anything is written. The console lists what was added. If the new file did not
parse or did not keep every one of your settings, it is not written. Set `update-config: false` to turn this off.

A setting you deleted on purpose is added again with its default value (which is what the plugin used anyway).

## messages.yml

Every chat message and the lore added under listed items. Supports `&` color codes and hex colors (`&#ff8800`).
Set a message to `""` to disable it.

## gui.yml

Every menu has a `title`, `rows` and `items`. Each item supports:

```yaml
my-listings:
  material: GOLD_INGOT
  name: "&eYour Listings"
  lore: ["&7Active: &f{listings}&7/&f{limit}"]
  slot: 50              # or slots: "45-53" / slots: [45, 53]
  glow: true
  custom-model-data: 1001
```

Remove an item's section to hide that button. `content-slots` sets where listings appear (`"0-44"` by default).
