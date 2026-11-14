# MDAntiCheat documentation

MDAntiCheat is a physics-based anticheat for Paper and Spigot. Instead of fixed speed limits, it predicts what
vanilla movement allows on every tick, so it catches cheaters without flagging your players.

- Paper (and forks such as Purpur) and Spigot, **1.16.5 – 26.3**, Java 16+
- 37 checks: movement, combat, building, inventory and packets, plus a movement simulation engine
- Evidence scoring across checks, stealth mode, a web dashboard
- Staff alerts, Discord alerts, violation history, automatic punishments
- Bedrock / Geyser aware, WorldGuard region support
- Everything runs on your server: nothing leaves it except anonymous bStats statistics, which
  you can turn off

## Pages

| Page | What's in it |
|---|---|
| [Installation](installation.md) | Requirements, installing, updating |
| [Checks](checks.md) | All 37 checks: what each catches and does |
| [Commands & permissions](commands-and-permissions.md) | Every `/ac` command and permission |
| [Configuration](configuration.md) | Every setting in `config.yml` |
| [Punishments](punishments.md) | Presets, LiteBans, AdvancedBan, your own commands, evidence scoring, stealth mode |
| [Worlds & regions](worlds-and-regions.md) | Turning checks off per world or WorldGuard region |
| [Alerts, logs & Discord](alerts-logs-discord.md) | Staff alerts, `/ac logs`, Discord webhooks |
| [Web dashboard](dashboard.md) | Players, live alerts and history in the browser |
| [Bedrock players](bedrock.md) | Geyser / Floodgate support |
| [PacketEvents](packetevents.md) | What the optional PacketEvents plugin adds |
| [Movement simulation](simulation.md) | The Simulation check and `/ac sim` |
| [Usage statistics](statistics.md) | What bStats reports and how to turn it off |
| [Troubleshooting](troubleshooting.md) | False flags, limits, common console messages |
| [Coming in the next update](upcoming.md) | Features in review, not released yet |

These pages describe the current release (2.1.0). New features are documented here as they're
added.
