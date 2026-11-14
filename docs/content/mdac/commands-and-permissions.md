# Commands & permissions

## Commands

The command is `/mdanticheat`, with the alias `/ac`. `/ac` on its own lists the commands you're
allowed to use.

| Command | What it does | Permission |
|---|---|---|
| `/ac alerts` | Turn staff alerts on or off for yourself | `mdanticheat.command.alerts` |
| `/ac info <player>` | Ping, Bedrock status and current violation levels | `mdanticheat.command.info` |
| `/ac logs <player> [page]` | Violation history, also for offline players. Hover a row for time, ping and location; click to change page | `mdanticheat.command.logs` |
| `/ac reset <player>` | Reset a player's violation levels | `mdanticheat.command.reset` |
| `/ac checks` | List the checks and whether they're on | `mdanticheat.command.checks` |
| `/ac reload` | Reload `config.yml` | `mdanticheat.command.reload` |
| `/ac sim <player>` | [Movement simulation](simulation.md) stats: moves simulated and skipped, how many were off vanilla, the largest offset | `mdanticheat.command.sim` |
| `/ac sim <player> live` | Show each of the player's moves in your chat with its offset from vanilla (green, yellow, red); run again to stop | `mdanticheat.command.sim` |

## Permissions

| Permission | Gives | Default |
|---|---|---|
| `mdanticheat.admin` | Every command, plus alerts (not the bypasses) | op |
| `mdanticheat.alerts` | Receive staff alerts (and toggle them with `/ac alerts`) | op |
| `mdanticheat.command` | Use `/ac` at all (included in every command permission) | op |
| `mdanticheat.command.<name>` | One command: `alerts`, `info`, `logs`, `reset`, `checks`, `reload`, `sim` | op |
| `mdanticheat.bypass` | Bypass every check | no one |
| `mdanticheat.bypass.<check>` | Bypass one check, for example `mdanticheat.bypass.fly` or `mdanticheat.bypass.simulation` | no one |

> **Note:** bypass permissions are not given to operators. If your permissions plugin gives
> operators `*`, check that it doesn't also hand out `mdanticheat.bypass`.
