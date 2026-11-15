# Bedrock players

Bedrock players joining through Geyser move, aim and click differently from Java players.
MDAntiCheat detects them through Floodgate (or Floodgate's UUID format and name prefix), skips the
checks that don't apply to touch screens and controllers, and loosens movement tolerances for them.

```yaml
bedrock:
  enabled: true
  name-prefix: "."          # Floodgate's username-prefix; "" to disable
  skip-checks: [Aim, AutoClicker, BadPackets, Sprint, NoSlow, Inventory]
  log-only-checks: []       # observation mode, see below
  tolerance-multiplier: 2.0
```

## Observing Bedrock players (log-only)

`skip-checks` is a blanket exemption, so it is also a place for a cheater to hide, and there is
little data on how Bedrock players really look to those checks. `bedrock.log-only-checks` lets you
look without risk:

1. Add the checks to the list, for example `log-only-checks: [Aim, AutoClicker]`, and reload.
2. Watch the console while Bedrock players play. Whenever such a check would flag a Bedrock player,
   it prints a line like `[Aim, Bedrock log-only] .Steve would fail: robotic yaw step=0.000`
   (at most once a second per check and player).
3. Decide from what you see: if only cheaters show up, the check could be taken off `skip-checks`;
   if ordinary players show up, leave it skipped.

A check in `log-only-checks` is not skipped for Bedrock players, but it only logs: no violation
level, alert, evidence, history entry, setback, cancel or punishment. If a check is in both
`log-only-checks` and `skip-checks`, `log-only-checks` wins. Checks in neither list, and Java
players, behave exactly as before. The list is empty by default. `tolerance-multiplier` still
applies to checks that are being observed. Timer never drops the packets of an observed Bedrock
player. Simulation and Scaffold always skip Bedrock players themselves, so listing them here does
nothing and prints no lines.

`/ac info <player>` shows whether a player is on Bedrock.
