# Bedrock players (Geyser)

Players who join from Bedrock Edition through [Geyser](https://geysermc.org/) can use every menu, but chest menus
are awkward on a phone or console: there is no right-click or shift-click, and typing in chat closes the menu. With
Floodgate (or Geyser installed on the same server) MDEconomy shows them native Bedrock forms instead where it matters:

| Where | Java players | Bedrock players |
|---|---|---|
| Buying a listing | Confirm menu | A **Buy / Cancel** window with the item, seller, price and their balance |
| `/ah sell` with `auction.sell-confirm` | Sell screen with buttons for currency, auction and featured | **One window** with a currency dropdown and switches for auction and featured; submit to list, close to cancel |
| Search, custom bid, log search | Type the text in chat | A **text box** |

Everything else (browsing, the collection bin, history, jobs, trades) stays a chest menu, which works on Bedrock
with taps. Bedrock players set trade money with `/trade money <amount>`, since they can't right-click to lower it.

## Setup

1. Install Geyser and Floodgate the usual way (on a network: Geyser on the proxy, Floodgate on the proxy and on every
   server).
2. That's it: MDEconomy finds Floodgate (2.2 or newer) on start, or Geyser itself when it runs on the same server
   without Floodgate. The console says `Bedrock players get native forms (through Floodgate).`

Neither is needed: without them MDEconomy runs as before, and Java players never see a form.

## Settings

```yaml
bedrock:
  forms: true    # false = Bedrock players get the chest menus like everyone else
```

The texts are under `forms:` in `messages.yml` (titles, buttons and the lines shown in the windows) and are
translated like every other message.
