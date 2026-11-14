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

## Your own commands

Give a check a `punishments:` section to run your own commands (as the console) at the VLs you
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
