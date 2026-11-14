# Bedrock players

Bedrock players joining through Geyser move, aim and click differently from Java players.
MDAntiCheat detects them through Floodgate (or Floodgate's UUID format and name prefix), skips the
checks that don't apply to touch screens and controllers, and loosens movement tolerances for them.

```yaml
bedrock:
  enabled: true
  name-prefix: "."          # Floodgate's username-prefix; "" to disable
  skip-checks: [Aim, AutoClicker, BadPackets, Sprint, NoSlow, Inventory]
  tolerance-multiplier: 2.0
```

`/ac info <player>` shows whether a player is on Bedrock.
