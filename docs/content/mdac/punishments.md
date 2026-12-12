# Punishments

A player's violation level (VL) for a check rises with every flag and falls by the check's `decay`
every second. When it reaches the check's `punish-vl`, the punishment preset runs.

| `punishment-preset` | What happens at `punish-vl` |
|---|---|
| `none` | Alerts only, no one is punished |
| `kick` | Kick (the default) |
| `litebans` | LiteBans temp-ban for the checks in `punishment-ban-checks`, kick for the rest |
| `advancedban` | The same with AdvancedBan |

```yaml
punishment-preset: litebans
punishment-reason: "Unfair advantage (%check%)"
punishment-ban-duration: 7d          # 1h, 7d, 30d ...
punishment-ban-checks:               # the most reliable checks
  - Fly
  - Speed
  - Timer
  - Reach
  - KillAura
  - BadPackets
```

## punishments.yml: levels per check in one file

`config.yml` decides whether a player is flagged (settings, buffers, tolerances). `punishments.yml`
decides what happens afterwards, for every check ("module") in one compact file, with as many levels
as you like. The plugin writes a commented `plugins/MDAntiCheat/punishments.yml` on first start and
never overwrites it. Reload with `/ac reload`.

A **level** is: at this VL, run these commands (as the console), with this reason and ban time.

```yaml
# punishments.yml
enabled: true

default:                                  # what every module below inherits
  commands:
    - "tempban %player% %duration% %reason%"   # use your ban plugin's command here
  reason: "Unfair advantage (%cheat%)"
  duration: 7d
  levels:                                 # modules without their own levels get these
    - { vl: 20, commands: ["kick %player% %reason%"] }
    - { vl: 40, duration: 1d }
    - { vl: 80, duration: 7d }
    - { vl: 160, commands: ["ban %player% %reason%"] }

modules:
  Fly: 40                                 # one level at VL 40 with the default command
  Speed: default                          # just the default levels
  Scaffold: none                          # alerts only
  Reach: [20, 40, 60]                     # three levels with the default command
  KillAura:
    cheat: "Kill aura"                    # the name shown as %cheat%
    reason: "Combat hacks (%cheat%) at VL %vl%"
    levels:
      - { vl: 15, commands: ["kick %player% %reason%"] }
      - { vl: 30, duration: 1d }
      - { vl: 60, duration: 14d }
      - { vl: 120, commands: ["ban %player% %reason%"] }
```

A level can set `vl` (required, above 0), `commands` (or `command`), `reason` and `duration`. A level
inherits what it does not set from its module, then from `default`, then from `punishment-reason` and
`punishment-ban-duration` in `config.yml`. A module with `levels` replaces `default.levels` (they are not
merged). Duration is a number and a unit: `s`, `m`, `h`, `d`, `w`, `mo` or `y`.

| Placeholder | Filled in with |
|---|---|
| `%player%` | the player's name, or the UUID if the name has unusual characters |
| `%check%` | the module's name, e.g. `Fly` |
| `%cheat%` | the module's `cheat:` name (also available in the alert format); the module name by default |
| `%vl%` | the VL that was reached, as a whole number |
| `%duration%` | the level's ban time |
| `%reason%` | the level's reason (commands only) |

Only these are put into a command, in one pass (a placeholder inside a value is not expanded again).
Nothing a player chooses ends up in a command except their name, and a name that does not start with a
letter, digit, `_` or `.`, or has anything but letters, digits, `_`, `.` and `-` in it, is replaced by the UUID.
Commands must be one line (line and paragraph separators and zero-width spaces are not allowed either).

**Difference from the `config.yml` way:** `punishments.yml` also replaces a name containing `*` with the UUID
(a player named `Bob*` is punished as `<uuid>`), because some ban plugins read `*` as a wildcard. The old
`punish-vl` / `punishments:` / preset path is unchanged and still puts such a name in as it is. So the ban plugin
behind your commands must accept a UUID in place of the player name for these players (test this with your
ban plugin; it is not checked here).

### Precedence and moving over from config.yml

- A module you list under `modules:` is punished **only** by `punishments.yml`: its `punish-vl`,
  `punishments:` and `punishment-preset` in `config.yml` are not used for it (even with `none`).
- What counts as "no punishment" for a listed module is only an explicit opt-out: `none`, `off`, `never`, `false`
  or `0` (for example `Scaffold: none`), or `levels: []`. A module whose levels are all unusable because of a
  mistake (a typo like `Fly: 4O`, `Fly: on`, `Speed: default` while `default.levels` is not set, a level with no
  command anywhere, a bad VL) is **not** switched off: it is left to `config.yml` exactly as if it were not listed,
  and the console warns about it.
- A module you do not list keeps working exactly as `config.yml` says. A fresh `punishments.yml` lists
  nothing, so an existing server behaves exactly as before until you add modules.
- `enabled: false`, or deleting the file, goes back to `config.yml` for every module.
- Stealth mode, test mode, bypass permissions and `evidence.commands` work as before.
- To move a module over, copy its `punish-vl` and commands into a level. The `kick` preset is a level
  `{ vl: <punish-vl>, commands: ["kick %player% %reason%"] }`; a `litebans` or `advancedban` ban is the same
  with `"tempban %player% %duration% %reason%"`.

### Checks on the file

Mistakes are logged as warnings when the plugin starts and on `/ac reload`, and never stop it: unknown
module names (with a "did you mean"), unknown settings, a `vl` that is negative, zero or not a number, two
levels at the same VL (the first is kept), a bad `duration` (the inherited one is used), a bad
`punishment-ban-duration` in `config.yml` (7d is used), a level with no command, commands with line breaks, and
unknown `%placeholders%`. A file that can not be read keeps the
previous punishments, so a typo does not switch punishments off.

## messages.yml: alerts, errors and warnings

`plugins/MDAntiCheat/messages.yml` (written on first start, never overwritten) holds the texts staff and
the console see: the alert format and its hover text, the suspicion alert, the update notice, the replies
to `/anticheat` commands (permission, usage, player not found, reload, logs) and the console warnings
(PacketEvents missing, unknown preset, ban plugin missing). Use `&` color codes; each message lists its
`%placeholders%`. An empty message (`""`) turns it off. Missing messages use the built-in text.

- `alert.format` and `prefix` are left unset in the shipped file: while unset, `alerts.format` and
  `messages.prefix` from `config.yml` still apply. Set them in `messages.yml` to move over.
- Values such as player names are always inserted as plain text: they can not add colors or formatting.
- Ban and kick screens show the punishment's **reason**; set it per level in `punishments.yml`.
- Not in the file (yet): the tables of `/ac info`, `/ac sim`, `/ac testlog` and the help list.

## Your own commands

Give a check a `punishments:` section in `config.yml` (or use [punishments.yml](#punishmentsyml-levels-per-check-in-one-file), which is more compact for many checks) to run your own commands (as the console) at the VLs you
choose. It replaces the preset for that check. Placeholders: `%player%`, `%check%`, `%vl%`, `%reason%`.

```yaml
checks:
  fly:
    punishments:
      20:
        - "kick %player% %reason%"
      50:
        - "ban %player% Cheating (%check%)"
```

## Evidence scoring

Every flag also adds to the player's **suspicion score**, weighted by the check's category, and
the score fades by half every `half-life-seconds`. A cheater who stays just under every check's
`punish-vl` still builds up evidence across checks.

- At `alert-score` staff get one message naming the checks behind it:
  `[MDAC] Steve has built up suspicion 16 from Speed 6, Reach 5, Aim 3`.
- At `punish-score`, if at least `min-checks` different checks contributed, the `commands` run.
  The list is empty by default, so evidence only alerts until you add commands.
- `/ac info <player>` and the [dashboard](dashboard.md) show the score.

```yaml
evidence:
  enabled: true
  half-life-seconds: 300
  alert-score: 15
  punish-score: 40
  min-checks: 3
  weights: { movement: 1.0, combat: 1.5, world: 1.0, player: 1.0, packet: 1.0 }
  commands:
    - "tempban %player% 7d Unfair advantage (%checks%)"   # placeholders: %player%, %score%, %checks%
```

## Stealth mode

With stealth mode on, cheaters get no feedback about what was detected:

- no setbacks, and no cancelled hits, clicks, blocks or throws
- punishments (from checks and from evidence) run after a random delay between
  `min-delay-seconds` and `max-delay-seconds`, so a ban can't be traced to one module or
  moment (ban waves)

Alerts, logs and Discord work as usual.

```yaml
stealth:
  enabled: false
  min-delay-seconds: 300
  max-delay-seconds: 900
```

## Escalation: kick, then tempban, then ban (`strike`)

A kick resets a player's VL (their data is dropped when they leave), so a ban level at a higher VL is
never reached. Give levels a `strike` to escalate by how often a player was punished instead:

```yaml
strike-expire: 30d        # strikes older than this start over; never = forever
modules:
  Fly:
    levels:
      - { vl: 30, strike: 1,  commands: ["kick %player% %reason%"] }
      - { vl: 30, strike: 2,  commands: ["tempban %player% 1d %reason%"] }
      - { vl: 30, strike: 3+, commands: ["ban %player% %reason%"] }
```

- `strike: 2` is only the player's 2nd punishment from that module, `3+` the 3rd and every later one.
- Counts are per player and per module, survive leaving and restarts (`strikes.dat`), and `%strike%` is
  available in commands.
- Levels without `strike` run every time, and nothing is counted until at least one level uses `strike`.
- Applies to `punishments.yml` modules only, not to the old `punish-vl` setting in config.yml.
