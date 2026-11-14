# Discord, translations and statistics

## Discord webhooks

Post new listings, sales, won auctions, featured listings, trades, payments and staff alerts to Discord.

1. In Discord, open the channel's settings, then **Integrations → Webhooks → New Webhook**, and copy its URL.
2. Paste it under `discord.url` in `config.yml`, set `discord.enabled: true` and run `/ah reload`.

```yaml
discord:
  enabled: true
  url: "https://discord.com/api/webhooks/..."
  username: "MDEconomy"
  events:
    listed:
      enabled: true
      url: ""           # empty = discord.url; use another webhook to post this event elsewhere
      embed: true       # false = plain text
      color: "#5865F2"
      message: "**{player}** listed **{amount}x {item}** for **{price}**"
```

Events: `listed`, `sold`, `auction-won`, `featured`, `trade`, `payment` and `alert` (staff alerts; send those to
a staff-only channel). The placeholders of each event are listed in `config.yml`. Messages are sent in the
background, one at a time, and wait when Discord asks to slow down. They never ping `@everyone` or roles.

## Translations

`language` in `config.yml` picks the language of `messages.yml` and `gui.yml`: `en`, `es`, `de`, `fr`, `pt_BR`,
`ru` or `zh_CN`. It is used when those files are created, so to switch an existing server, rename or delete
both files and run `/ah reload`. Messages missing from your files are taken from the chosen language.

## Usage statistics

MDEconomy sends anonymous usage statistics to [bStats](https://bstats.org/): the server software and version,
player count, and how MDEconomy is set up: storage type, network sync and its messenger, built-in economy (or which
economy plugin serves Vault), language, currency types, which optional features are on, Bedrock forms, a rough range
of the listing count (such as "101-1k"), the sales tax range, which importers were used, and the number of sales
every 30 minutes. No player names, UUIDs, IP addresses, balances or prices. Turn it off with `metrics: false`, or
for every plugin in `plugins/bStats/config.yml`.

