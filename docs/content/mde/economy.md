# Built-in economy

MDEconomy can be your server's economy, so you don't need EssentialsX or CMI just for money. It registers with
Vault, so every other plugin (shops, ranks, claims) uses it, and it adds `/balance`, `/pay`, `/baltop` and `/eco`.
On a network the balances are shared by every server.

It is off by default. Turn it on and restart:

```yaml
economy:
  enabled: true
  currency-name-singular: "Dollar"
  currency-name-plural: "Dollars"
  decimals: 2            # 0 = whole numbers only
  format: "${amount}"    # {amount} uses currency.number-pattern
  starting-balance: 100  # given once, when a player first joins
  max-balance: 1000000000000
  override-commands: true
  pay:
    min-amount: 1
    tax-percent: 0       # taken from every /pay
    allow-offline: true
  baltop:
    page-size: 10
    refresh: 60s
```

Vault is still needed, because that is how other plugins find the economy. If another economy plugin is
installed, MDEconomy takes Vault over from it and logs which one it moved aside.

## Commands

| Command | Description | Permission |
|---|---|---|
| `/balance [player]` (`/bal`, `/money`) | Your balance, or another player's | `mdeconomy.balance`, `mdeconomy.balance.others` |
| `/pay <player> <amount>` | Pay a player, online or offline | `mdeconomy.pay` |
| `/baltop [page]` (`/balancetop`, `/moneytop`) | The richest players and the total money | `mdeconomy.baltop` |
| `/eco give\|take\|set <player> <amount>` | Change a balance | `mdeconomy.eco` |
| `/eco reset <player>` | Back to the starting balance | `mdeconomy.eco` |
| `/eco import essentials\|vault [confirm]` | Copy balances from your old economy | `mdeconomy.eco` |

With `override-commands: true` these take `/balance`, `/pay` and the rest over from EssentialsX and other
plugins. `/mdeconomy:balance` and the others always work.

## Moving from EssentialsX, CMI or another economy

1. Turn on `economy.enabled` and restart. Keep the old economy plugin installed for now.
2. Run `/eco import essentials` (reads `plugins/Essentials/userdata`) or `/eco import vault` (asks the old
   economy plugin through Vault, which works for CMI and most others). It shows how many balances it found.
3. Run the same command with `confirm`. The balances in MDEconomy are replaced with the imported ones.
4. Remove the old economy plugin, or turn its economy off, whenever you like.

## Networks

With `sync.enabled` (see [Networks](network.md)) balances live in the shared database. Every change is one
checked database update, so a player can't spend the same money on two servers at once, and other servers see
the new balance within a second. Paying a player who is on another server works the same as paying one here.

## Placeholders

`%mdeconomy_balance%`, `%mdeconomy_balance_formatted%`, `%mdeconomy_baltop_<n>_name%`,
`%mdeconomy_baltop_<n>_balance%` (e.g. `%mdeconomy_baltop_1_name%`).
