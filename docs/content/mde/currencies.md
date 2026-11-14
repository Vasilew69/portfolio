# Currencies

Listings can be priced in more than one currency. Players pick one on the sell screen or with
`/ah sell <price> [amount] <currency>`. The browse menu shows each listing in its own currency and the
balance button lists every balance.

```yaml
currencies:
  money:
    type: vault
    name: "&aMoney"
    icon: GOLD_INGOT
  points:
    enabled: false
    type: playerpoints
    name: "&bPoints"
    icon: DIAMOND
    format: "&b{amount} points"
  tokens:
    enabled: false
    type: placeholder
    name: "&dTokens"
    icon: NETHER_STAR
    format: "&d{amount} tokens"
    decimals: false
    balance: "%tokenmanager_tokens%"
    take: "tokens remove {player} {amount}"
    give: "tokens add {player} {amount}"
```

The first currency is the default. With only one, nothing changes for players.

## Types

| Type | Needs | Notes |
|---|---|---|
| `vault` | Vault and an economy plugin | Leave `format` empty to use the `currency` section |
| `playerpoints` | [PlayerPoints](https://modrinth.com/plugin/playerpoints) | Whole numbers only |
| `excellenteconomy` | [ExcellentEconomy](https://www.spigotmc.org/resources/84121/) or the older CoinsEngine | `currency:` is the currency id in that plugin (e.g. `coins`) |
| `treasury` | [Treasury](https://github.com/ArcanePlugins/Treasury) and an economy that supports it (TheNewEconomy, CMI, ...) | `currency:` is the currency identifier there, empty for its primary currency. Works for offline players. Treasury accounts are read and written through its API, so no console commands are involved |
| `tokenmanager` | [TokenManager](https://www.spigotmc.org/resources/8610/) | Whole numbers only |
| `gemseconomy` | [GemsEconomy](https://www.spigotmc.org/resources/19655/) | `currency:` is the currency name there, empty for its default |
| `experience` | Nothing | The player's XP. `mode: levels` or `points`. Whole numbers only |
| `item` | Nothing | A physical item, such as diamonds or a custom coin: `material`, and optionally `item-name`, `item-lore` and `custom-model-data` that the item must match exactly. Whole numbers only |
| `placeholder` | PlaceholderAPI | Any other plugin: `balance` is a placeholder that returns the balance, `take` and `give` are console commands. `{player}`, `{uuid}` and `{amount}` are filled in. `decimals: false` keeps amounts whole |

Examples of the new types:

```yaml
currencies:
  coins:
    type: excellenteconomy
    currency: coins
    name: "&eCoins"
    icon: SUNFLOWER
    format: "&e{amount} coins"
  xp:
    type: experience
    mode: levels
    name: "&2XP Levels"
    icon: EXPERIENCE_BOTTLE
    format: "&2{amount} levels"
  diamonds:
    type: item
    material: DIAMOND
    name: "&bDiamonds"
    icon: DIAMOND
    format: "&b{amount} diamonds"
```

XP, items and TokenManager tokens can only be given to a player who is online. When a seller is offline, what
they earned waits in the database and is given to them when they next join (on any server of a network). Item
payments that don't fit in the inventory go to `/ah collect`.

A `placeholder` currency relies on the commands working: make sure `take` fails when the player can't pay, and test
it before players use it. Most plugins report success even when a take failed, so after `take` MDEconomy reads the
`balance` placeholder again and refuses the payment if it did not go down (`verify: true`, the default). Set
`verify: false` only if the placeholder updates late (cached), otherwise players could be charged for a failed buy.
On Folia the commands run later on the global thread, so this check is skipped there. Player names with spaces are
never put into a command.

## Per-currency options

| Option | Description |
|---|---|
| `enabled` | `false` hides the currency |
| `name`, `icon`, `format` | How it is shown. `{amount}` in `format` is the number |
| `permission` | Needed to sell in it. Empty = everyone |
| `min-price`, `max-price` | Defaults to `auction.min-price` and `max-price` |

The listing fee, the featured cost and sales tax are taken in the listing's currency. Stall rent, trades and
jobs always use Vault money (which can be MDEconomy's own, see [Built-in economy](economy.md)).

## Paying a stall item in another currency

Stall items are priced with `/stall sell <price> [amount] [currency]`. With `stalls.pay-with-other-currency: true`,
buyers can pay such an item in another currency, e.g. an item priced in money bought with gems. Give each currency an
`exchange-value` (what one unit is worth in any common unit you pick):

```yaml
currencies:
  money:
    exchange-value: 1
  gems:
    exchange-value: 1000   # 1 gem = 1000 money, so a 5000 money item costs 5 gems
```

On the purchase menu of a stall item a "Pay with" button cycles through the currencies (right-click goes back). The
price is rounded up to what the currency can hold. The seller is paid in the currency the buyer paid in, and sales
tax is taken from that. A currency without an `exchange-value` can't be paid with. Bedrock players' purchase form
always uses the item's own currency.

If a currency's plugin is missing, its listings stay up but can't be bought until it is back, and nobody is charged.
