# Alerts, logs & Discord

## In-game alerts

Players with `mdanticheat.alerts` see an alert for every flag. Click it to teleport to the player.
Each staff member can mute alerts with `/ac alerts`.

```yaml
alerts:
  enabled: true
  console: true
  cooldown-ms: 500
  # Placeholders: %player%, %check%, %info%, %vl%, %ping%
  format: "&8[&cMDAC&8] &f%player% &7failed &c%check% &8(&7%info%&8) &7VL: &c%vl% &8[%ping%ms]"
```

## Violation history

Every flag is saved to `plugins/MDAntiCheat/violations.db` (SQLite). Review it with
`/ac logs <player> [page]`, also for players who are offline.

```yaml
logs:
  enabled: true
  retention-days: 30       # 0 = keep forever
```

### Sharing the history between servers (MySQL / MariaDB)

By default the history is an SQLite file on each server. To keep one history for several servers,
create an empty database and an account that can create tables in it, then:

```yaml
logs:
  storage: mysql           # needs a restart
  mysql:
    host: localhost
    port: 3306
    database: mdanticheat
    user: mdanticheat
    password: "..."
```

The table is created on the first start. The password is stored in `config.yml` in plain text, so
use an account that can only reach this database. MDAntiCheat uses the MySQL driver that Spigot and
Paper already include; if the database cannot be reached the history is turned off and the console
says why. Nothing is copied over from `violations.db`.

## Discord

In a Discord channel, open **Edit Channel → Integrations → Webhooks → New Webhook → Copy Webhook
URL** and paste it below.

```yaml
discord:
  enabled: true
  webhook-url: "https://discord.com/api/webhooks/..."
  server-name: "Survival"   # shown in each alert
  min-vl: 3.0               # only alert from this VL
  cooldown-seconds: 30      # per player and check
  max-per-minute: 20        # Discord allows 30
```
