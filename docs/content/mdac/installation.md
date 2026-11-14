# Installation

## Requirements

- **Paper** (or a Paper fork such as Purpur) or **Spigot**, from **1.16.5 to 26.3**. Paper is
  recommended, but every check works on Spigot.
- The Java version your server version needs:

  | Minecraft | Java |
  |---|---|
  | 1.16.5 – 1.17.1 | 16 or newer |
  | 1.18 – 1.20.4 | 17 or newer |
  | 1.20.5 – 1.21.11 | 21 or newer |
  | 26.x | 25 or newer |

- [PacketEvents](https://modrinth.com/plugin/packetevents) 2.14.0 or newer: optional but recommended
  (see [PacketEvents](packetevents.md)).
- Optional integrations: WorldGuard, LiteBans, AdvancedBan, Floodgate.

## Installing

1. Put `MDAntiCheat-2.1.0.jar` in your server's `plugins/` folder.
2. Recommended: also put `packetevents-spigot-2.14.0.jar` (or newer) in `plugins/`.
3. Start the server. No license key is needed. This creates `plugins/MDAntiCheat/config.yml`.
4. The console should show:
   ```
   PacketEvents found: packet checks (Timer, BadPackets) enabled.
   MDAntiCheat enabled with 35 checks.
   ```
5. Give your staff `mdanticheat.alerts` and the commands they need (see
   [Commands & permissions](commands-and-permissions.md)). Operators have everything by default.

## Updating

The console and admins (`mdanticheat.admin`) are told when a newer version is released
(`update-checker: true`).


Replace the jar and restart. Settings added in newer versions are merged into your existing
`config.yml` automatically; your own values are kept. See the [changelog](../CHANGELOG.md) for
what changed.

## Updating from 1.x (AntiCheat) to 2.0

The plugin is now called **MDAntiCheat**:

- **Files:** on the first start, `plugins/AntiCheat/` is moved to `plugins/MDAntiCheat/`, so your
  `config.yml` and violation history carry over. Delete the old `AntiCheat-1.x.jar` from `plugins/`.
- **Command:** `/mdanticheat`. `/mdac`, `/ac` and `/anticheat` still work.
- **Permissions:** every permission now starts with `mdanticheat.` instead of `anticheat.`
  (`mdanticheat.alerts`, `mdanticheat.command.logs`, `mdanticheat.bypass.fly`, ...). **Update
  them in your permissions plugin**, e.g. in LuckPerms: `/lp group staff permission set
  mdanticheat.alerts true`. Operators have the same permissions as before without changes.
- **WorldGuard:** the region flag is `mdanticheat-bypass`. Regions that use the old
  `anticheat-bypass` flag keep working.
- **Alerts:** the alert prefix is `[MDAC]` and the message prefix `[MDAntiCheat]`. If you never
  changed them, your config is updated automatically.
