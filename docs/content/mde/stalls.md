# Player stalls

Stalls turn a market area on your server into a place where players sell to each other in person.
An admin builds the market and marks the stalls. Players rent a stall, put items up for sale in its slots,
and the items float above the slot blocks with their price. Buyers walk up, right-click a slot and confirm.

Stall sales use the auction house rules: sales tax, min/max price, the blacklist, history, the collection
bin, and offline-sale messages. On a network (`sync.enabled`), stall sales are just as safe as auction
house sales.

## Stall models (automatic stalls)

`/stall create <name> [stand|stall|double|grand] [rent|default] [world]` builds a market stall in front of you, three
blocks ahead, facing the way you look, and creates its slots on the counter. You do nothing else: no `addslot`.

| Model | Slots | Shape | Default rent multiplier | Default price to buy |
|---|---|---|---|---|
| `stand` | 2 | A small counter | 0.5 | - |
| `stall` (default) | 3 | A three-block counter with a back wall | 1.0 | 500 |
| `double` | 6 | An L: a counter along the front and one along the side | 1.75 | 1500 |
| `grand` | 9 | A U: counters on three sides | 2.5 | 4000 |

Each model contains the one before it, so the items for sale keep their slot when a stall grows.
Nobody can walk through the counter or climb on it: it is made of barrier blocks (invisible, and survival
players cannot break them). The look depends on `stalls.model`:

- `auto` (default): on Minecraft 1.19.4 and newer a spinning-item stall of display entities (counter, posts, a
  striped roof, a "MARKET STALL" sign) on top of the barriers; on older servers a stall of real blocks (planks, fences,
  a red and white wool roof).
- `display`, `blocks`: force one look (`display` falls back to blocks when the server cannot show it).
- `off`: no model, stalls are set up by hand as below.

Changing `stalls.model` later between `display` and `blocks` (or `auto` on another server version) rebuilds the stalls that stand: within a few seconds the model is rebuilt in the new look and the old blocks are put back. Setting it to `off` leaves the stalls that stand as they are (their slots are the barrier blocks of the model), it only stops new ones from being built. Real-block roofs and fences are only placed where the space above the stall is free.

If something solid is in the way, `/stall create` tells you which block and builds nothing. Every block the model
replaces (snow, grass, air) is saved in `stalls.yml` before it changes and put back when you `/stall delete` the
stall. The saved list is written before the first block changes and keeps the positions of a bigger model after a stall shrinks, and the plugin puts back model blocks that went missing, so a crash is recoverable; the world itself only saves its blocks on its own schedule. Blocks of a model cannot be broken, blown up, burnt or moved
by pistons.

### Upgrades (renters)

A renter can buy the next model for their own stall: `/stall upgrade <stall>` shows the next model, its slots, the
price and the new rent; `/stall upgrade <stall> confirm` buys it. The model is rebuilt in place (it needs free room
around the stall; if there is none nothing is charged), the number of slots goes up and so does the rent per period
(the stall's rent times the model's multiplier). The price is paid in `stalls.upgrade-currency` (empty = the
default currency).

After `/stall upgrade <stall>` the renter has `stalls.confirm-seconds` (default 30) to confirm; after that the
confirm is refused and they ask again. Players with `mdeconomy.stall.preview` also see the new model as a picture
(fake blocks, nothing is built) for those seconds, and it disappears when the time is up or they confirm.

### Look and render distance

Each model has its own roof: `stand` light blue and white, `stall` red and white, `double` orange and white, `grand`
purple and yellow. Change them with `roof: [color, color]` under `stalls.upgrades.<model>` (any of the 16 dye colours).
A stall, its items and its title are only drawn within `stalls.view-distance` blocks (default 48), and the text on the
items within `stalls.card-range` (default 8). The text has no background unless `stalls.card-background: true`.

### Downgrades (renters)

A renter who is tight on money can give up the upgrade they bought: `/stall downgrade <stall>` shows the next smaller
model, its slots and its lower rent, and `/stall downgrade <stall> confirm` (within `stalls.confirm-seconds`) does it.
**There is no refund.** Whatever is for sale in the slots that go away is sent to the renter's collection bin
(`/ah collect`), never lost. A stall cannot go below the model the admin built it as, and the renter keeps the
remaining upgrade until the rent ends.

### Previews

`/stall preview` lists the four models (slots, upgrade price, rent multiplier) and `/stall preview <model>` shows one
three blocks in front of you for `stalls.confirm-seconds`, as fake blocks only you see. Server owners can use it to
show what each level looks like. It needs the permission `mdeconomy.stall.preview` (default: op).

**When the rent ends for any reason (it runs out, the renter leaves, an admin evicts, on any server), the stall goes
back to the model the admin chose** and the next renter starts small.

```yaml
stalls:
  model: auto
  default-model: stall
  upgrade-currency: ""
  upgrades:
    stand: { rent-multiplier: 0.5 }
    stall: { cost: 500, rent-multiplier: 1.0 }
    double: { cost: 1500, rent-multiplier: 1.75 }
    grand: { cost: 4000, rent-multiplier: 2.5 }
```

Stalls without a model (set up by hand) are not changed in any way.

## Setting up a stall by hand (admins)

1. Build the stall, for example a counter of a few blocks. Each block that should show an item is a **slot**.
2. `/stall create <name> [rent]` creates the stall in your world. Leave out the rent (or use `default`) to
   use `stalls.default-rent`.
3. Look at each slot block and run `/stall addslot <name>`.
4. Optional: place a sign, look at it and run `/stall setsign <name>`. The sign shows whether the stall is free
   and its rent, or who rents it and for how long. Players can rent a free stall by clicking the sign twice.

The slot blocks and the sign can't be broken, blown up or moved by pistons while they belong to a stall.
From the console, add `x y z` after the stall name, for example `/stall addslot market1 10 64 -3`, and give
the world when creating: `/stall create market1 default world`.

| Admin command | What it does |
|---|---|
| `/stall create <name> [stand|stall|double|grand] [rent|default] [world]` | Create a stall and build its model (see above) |
| `/stall upgrade <stall> [confirm]` | Renters: buy the next model for their stall |
| `/stall downgrade <stall> [confirm]` | Renters: go back one model (lower rent, no refund, items to the bin) |
| `/stall preview [model]` | Needs `mdeconomy.stall.preview`: list the models or see one for a few seconds |
| `/stall addslot <stall> [x y z]` | Add a slot (the block you look at) |
| `/stall removeslot <stall> [x y z]` | Remove a slot (only while the stall is free) |
| `/stall setsign <stall> [x y z]` | Use a sign to show the rent |
| `/stall setrent <stall> <amount\|default>` | Change the rent per period |
| `/stall evict <stall>` | End the rent now; items for sale go to the seller's `/ah collect` |
| `/stall delete <stall>` | Evict and delete the stall |

These need `mdeconomy.stall.admin` (included in `mdeconomy.admin`).

## Renting and selling (players)

| Command | What it does |
|---|---|
| `/stall list` | All stalls on this server and who rents them |
| `/stall info [stall]` | Details of a stall (or the one you look at) |
| `/stall rent <stall> [periods]` | Rent a free stall, or extend your own, paying in advance |
| `/stall leave <stall>` | Give the stall up; items for sale go to your `/ah collect` |
| `/stall sell <price> [amount]` | Sell the item in your hand in the slot you look at |

- Each slot holds one item stack. The stall item has no listing fee (the rent is the fee) and no expiry of
  its own: it stays for sale until it sells, you take it back, or the rent ends.
- Sneak + right-click your own item to take it back.
- When the rent ends, unsold items go to your collection bin and you get a message.
- Stall items don't count towards the auction house listing limit, and appear in **Your Listings**.
- Players need `mdeconomy.stall.use` to rent and sell (everyone by default) and `mdeconomy.use` to buy.

Rent is paid to nobody (a money sink), which helps keep a server's economy in check.

## Settings (config.yml)

| Option | Default | Description |
|---|---|---|
| `stalls.enabled` | `true` | Turn stalls on or off (restart needed) |
| `stalls.rent-period` | `1d` | What one rent payment buys (`12h`, `1d`, `7d`) |
| `stalls.default-rent` | `100` | Rent per period for stalls without their own rent |
| `stalls.max-rent-periods` | `7` | How far ahead a stall can be rented |
| `stalls.max-stalls-per-player` | `1` | Stalls one player may rent at once |
| `stalls.show-in-auction-house` | `false` | Also list stall items in `/ah` |
| `stalls.display-height` | `1.15` | Height of the floating item above the slot block |

The texts (help, sign lines, the floating name tag) are under `stall:` in `messages.yml`. The stalls
themselves are saved in `plugins/MDEconomy/stalls.yml`.

## How the floating items stay safe

The floating item is only a picture of what is for sale. The real item stays in the database until someone
buys it. The picture is never saved with the world, can't be picked up by players, hoppers or hopper
minecarts, can't merge with other items or despawn, and is put back automatically if something removes it.
Buying runs through the same checks as the auction house: the purchase is checked against the exact listing
and price shown, and two players can never buy the same item.

## Networks

Each server has its own stalls (in its own `stalls.yml`), while rents and items for sale are stored in the
shared database. With `show-in-auction-house: true`, players on every server can buy stall items through
`/ah`, and the stall display updates when an item sells elsewhere. Rents that run out are ended by exactly
one server. Update every server of a network to 1.2.0 at the same time.
