# Worlds & regions

Turn checks off where the rules of the game are different, for example a parkour world or a minigame.

## Per world

```yaml
worlds:
  parkour: [Fly, Speed, NoFall]
  minigames: [all]
```

## Per WorldGuard region

With WorldGuard installed, MDAntiCheat adds the region flag `mdanticheat-bypass`:

```
/rg flag spawn mdanticheat-bypass fly,speed
/rg flag arena mdanticheat-bypass all
```

Turned-off checks still track movement, and stay off for one second after a player leaves the world
or region, so being launched out of one doesn't cause a flag.
