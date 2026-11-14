# Auctions, the sell screen and search

## The sell screen

With `auction.sell-confirm: true` (the default), `/ah sell <price> [amount] [currency]` opens a screen before
anything is listed. It shows the item, the price, the listing fee, the tax and how long it stays up, and has:

- **List it** (slots 10 and 11) and **Cancel** (slots 15 and 16)
- **Currency** (slot 4): left-click for the next currency, right-click for the previous one. Only shown when the
  player can sell in more than one currency. See [Currencies](currencies.md).
- **Type** (slot 22): switch between a fixed price ("Buy Now") and a bidding auction. Only shown when bidding is
  on and the player has `mdeconomy.sell.auction`.

The item stays in the player's hand until they press List it. Set `sell-confirm: false` to list straight away.
Every button is in the `sell-confirm` section of `gui.yml`.

## Bidding auctions

`/ah auction <starting bid> [amount] [currency]`, or the type button on the sell screen.

- Players click an auction in `/ah` to open the bid menu: three quick bids and "bid another amount", which asks
  for the amount in chat.
- A bid takes the money straight away and holds it. When someone bids higher, the previous bidder gets their
  money back at once and a message.
- Each bid must beat the last one by `min-increment-percent` and by at least `min-increment`.
- A bid close to the end moves the end back (`anti-snipe`), so nobody can win by bidding in the last second.
- When the auction ends, the highest bidder finds the item in `/ah collect` and the seller is paid the bid minus
  the sales tax. With no bids the item goes back to the seller's collection bin, like an expired listing.
- The seller can't cancel an auction once it has a bid. Staff can still remove it (shift + right-click); the
  bidder then gets their money back.
- Two players bidding at the same moment can't both win the bid: the second one is told someone bid first and is
  not charged. This also holds across a network.

```yaml
auction:
  bidding:
    enabled: true
    duration: 24h
    min-increment-percent: 5
    min-increment: 1
    anti-snipe: 30s      # 0 = off
    quick-bids: [0, 10, 50]   # percent above the lowest allowed bid
```

The browse menu's **Show** button (slot 49) filters to buy-now listings, auctions, or one currency.

## Search

Search matches every word the player types against the item name, material, lore, enchantments and seller.
Enchantment levels work as numbers or roman numerals, so `sharpness 5`, `sharpness v` and `sharp` all find a
Sharpness V sword, and enchanted books are found by their stored enchantments.

Two operators narrow a search by price and seller. Mix them with ordinary words:

| Search | Finds |
|---|---|
| `diamond price<500` | diamond listings that cost under 500 |
| `sharpness 5 price<=1.5k` | Sharpness V items at 1,500 or less (`k`, `m` and `b` work) |
| `seller:Steve` | everything Steve sells (part of a name is enough) |
| `price>=100 price<=200` | listings from 100 to 200 |

`price` accepts `<`, `<=`, `>`, `>=` and `=`, and compares with what the listing costs now (the highest bid, for an
auction with bids). It compares the number only, so combine it with the currency filter when the server has several
currencies.

### Alerts (saved searches)

Save a search and you are told in chat when a new listing matches it, whichever server of the network it was listed on:

- `/ah alert add <name> <search>`: for example `/ah alert add swords sharpness 5 diamond`
- `/ah alert list` and `/ah alert remove <name>`

Players get at most one alert every 30 seconds, never for their own listings, and only while online. How many alerts a
player can have is `auction.saved-searches.max` in `config.yml` (default 5, `0` turns alerts off).

### Bumping a listing

With `auction.bump.enabled: true`, a seller can pay to list an item again as of now: **shift + right-click** the
listing in `/ah listings`. It moves to the top of the "newest" order; its end time does not change, and featured
listings still come first. The cost is `auction.bump.cost` plus `cost-percent` of the price, in the listing's
currency, and is not refunded, so it is a money sink (shown as "bumps" in `/ah stats`). A listing can be bumped again
`auction.bump.cooldown` (default 1 hour) after it was listed or last bumped. The permission is `mdeconomy.bump`
(default on). Bedrock players, who use the chest menu with taps, cannot shift-click, so they cannot bump from it.

The search button asks for the text in chat (`auction.search.chat-input`); typing `cancel` or waiting
`chat-timeout` goes back without searching. Right-click the button to clear a search. `/ah search <text>` works
too.
