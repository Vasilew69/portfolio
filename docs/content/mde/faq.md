# FAQ & Troubleshooting

**"Vault and an economy plugin are required. Disabling MDEconomy."**
Install Vault and an economy plugin (EssentialsX, CMI, ...). Vault alone is not an economy.

**It says Vault failed to enable on Folia.**
The original Vault does not support Folia. Replace it with VaultUnlocked.

**Can items be duplicated?**
Menus cancel every click type that moves items (shift-click, number keys, double-click, dragging, off-hand swap) and clicks are rate-limited.
Each purchase checks and moves the money and item under one lock, and the change is saved to the database right away.
Two players buying the same item at the same moment cannot both get it.

**What happens if the seller is offline?**
They are paid immediately. When they join they get a message for every sale.

**What happens if the buyer's inventory is full?**
The item goes to their collection bin (`/ah collect`).

**What happens to expired listings?**
They go to the seller's collection bin. Items there are never deleted unless you set `auction.collection-bin.purge-after`.

**Players with many shulker boxes get kicked in other auction plugins. Here?**
The browse menu does not send shulker contents to the client. Buyers right-click a shulker listing to preview what's inside.

**How do I see what was bought and sold?**
Every purchase and admin removal is logged in the console, e.g.
`[Transaction] Buyer bought 16x DIAMOND from Seller for 1000.0 (tax 50.0, listing ...)`.
Players can see their own history with `/ah history`.

**Does it work across multiple servers (BungeeCord/Velocity)?**
Yes. Point every server at the same MySQL, MariaDB or MongoDB database and set `sync.enabled: true`.
Updates arrive instantly with Redis or proxy messaging, or within a second without either.
See [Networks](network.md).

**Can two players on different servers buy the same item?**
No. The shared database decides which purchase goes through; the other player is told the listing is
gone and is not charged. This is tested with bots on two servers buying the same item at the same moment.

**Can I move from CrazyAuctions or zAuctionHouse?**
Yes. Stop the other plugin, then run `/ah import crazyauctions` or `/ah import zauctionhouse` to see what will be
imported and add `confirm` to do it. Listings come over with their price and end time, unclaimed items go to
`/ah collect`. See [Importing](staff.md#importing-from-another-auction-plugin).

**A staff member removed the wrong listing / an item was purged. Can I get it back?**
Open `/ah log <player>`, find the entry and left-click it: the item goes to that player's `/ah collect`.

**Can players sell for PlayerPoints or tokens?**
Yes. Turn on the `points` currency, or set up a `placeholder` currency for any plugin with a balance placeholder
and give/take commands. See [Currencies](currencies.md).

**What happens to my bid if someone outbids me?**
You get it back straight away. The money for a bid is only held while it is the highest.

**Where do I report a bug?**
Ask on our [Discord](https://discord.gg/chQDaW3QXc) and include your server version, MDEconomy version and the console error.
