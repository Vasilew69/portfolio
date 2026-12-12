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
| `/ac exempt <player> <ticks>` | Skip the movement checks for a player for 1-200 ticks (20 = 1 second). For double-jump, launchpad and grapple plugins: run it from their command or click action right before they move the player. Plugins can call `MDAntiCheatPlugin#exempt(Player, int)` instead | `mdanticheat.command.exempt` |
| `/ac checks` | List the checks and whether they're on | `mdanticheat.command.checks` |
| `/ac reload` | Reload `config.yml` | `mdanticheat.command.reload` |
| `/ac sim <player>` | [Movement simulation](simulation.md) stats: moves simulated and skipped, how many were off vanilla, the largest offset | `mdanticheat.command.sim` |
| `/ac testlog` | What every check in test mode would have flagged since the server started: count, players, top players, time span | `mdanticheat.command.testlog` |
| `/ac testlog <check>` | One check in detail: top 10 players and its last 20 would-fail lines | `mdanticheat.command.testlog` |
| `/ac testlog reset` | Clear the test mode summary | `mdanticheat.command.testlog` |
| `/ac sim <player> live` | Show each of the player's moves in your chat with its offset from vanilla (green, yellow, red); run again to stop | `mdanticheat.command.sim` |

### Reviewing test mode

`/ac testlog` counts every would-fail event of a check in test mode, not only the one console line
per player per second. It shows, per check, how many times it would have failed, how many different
players, the three players with the most, and when the first and last one happened. `/ac testlog
triggerbot` adds the top 10 players and the last 20 would-fail lines (the same text as the console).

```
Test mode summary (memory only: since start or the last reset)
  TargetSwitch would-fail 14, players 3, first 2h ago, last 4m ago, span 1h56m
    Top: Alice x9, Bob x4, Carol x1
  TriggerBot would-fail 0
```

The summary is kept in memory only: it is empty after a restart or `/ac testlog reset`,
and it tracks at most 500 players per check (the oldest are dropped; the player count then shows
`>=`). Players with the `mdanticheat.bypass` permissions are not recorded.

### How to decide if a check is ready to leave test mode

1. Let it run through many real fights, on busy days, not one test session.
2. Read `/ac testlog` after each day, then `/ac testlog <check>` for the details.
3. A clean run means zero would-fail lines from players you know are legitimate. One legit player
   in the list is a reason to keep it in test mode (or loosen it), not a one-off to ignore.
4. Look at the top players: are they known cheaters, or just good players who fight a lot, lag, or
   click fast? Check them by watching their fights.
5. Only then set `test-mode: false` for that check. Leave `punish-vl` at 0 and watch the normal
   alerts for a while.
6. Only when those alerts also stay clean, add `punish-vl`.

## Permissions

| Permission | Gives | Default |
|---|---|---|
| `mdanticheat.admin` | Every command, plus alerts (not the bypasses) | op |
| `mdanticheat.alerts` | Receive staff alerts (and toggle them with `/ac alerts`) | op |
| `mdanticheat.command` | Use `/ac` at all (included in every command permission) | op |
| `mdanticheat.command.<name>` | One command: `alerts`, `info`, `logs`, `reset`, `exempt`, `checks`, `reload`, `sim`, `testlog` | op |
| `mdanticheat.bypass` | Bypass every check | no one |
| `mdanticheat.bypass.<check>` | Bypass one check, for example `mdanticheat.bypass.fly` or `mdanticheat.bypass.simulation` | no one |

> **Note:** bypass permissions are not given to operators. If your permissions plugin gives
> operators `*`, check that it doesn't also hand out `mdanticheat.bypass`.
