# Movement simulation

The **Simulation** check replays vanilla Minecraft physics for every tick a player moves. For each
tick it tries every key combination the player could have pressed (movement keys and jump, and
sprint, sneak and item use where the server's view of them may lag a tick), simulates each one
from the player's last position and velocity, and measures how far the real move is from the
closest prediction. A vanilla client lands at about 0; speed, fly and other movement cheats land
above it.

It needs [PacketEvents](packetevents.md): without it the server merges small moves, and there are
no single ticks to simulate.

## What it does when a move isn't vanilla

A single odd tick (a lag spike, a block changing under the player) never flags. When large
offsets (over `log-threshold`) come close together, the check:

- alerts staff, naming the likely cheat: `type=Speed`, `Fly/HighJump`, `Glide/SlowFall`,
  `FastFall/Step`, `FastClimb`, `Jesus/FastSwim`, `ElytraFly`, and the move against the closest
  vanilla move, for example
  `[MDAC] Steve failed Simulation (type=Speed offset=0.052 move=0.000,0.000,0.332 vanilla=0.000,0.000,0.280 keys=W+sprint)`
- sets the player back (`setback: true`)

An offset over `instant-threshold` (0.5 blocks) flags at once. By default the check doesn't
punish (`punish-vl: 0`): the other movement checks do, and this one adds alerts and setbacks for
the cheats they miss.

Players who bypass Fly, Speed or another movement check (by permission or a WorldGuard region
with `mdanticheat-bypass`) aren't flagged by it either.

On the test bots, with every other movement check turned off, it alone caught Speed (including
a 0.02 blocks-per-tick one), Fly, Hover, SlowFall, NoSlow in cobwebs, soul sand, slime and berry
bushes, Jesus, FastClimb and ElytraFly, while no legit scenario was flagged.

### Test mode

With `test-mode: true` (called `shadow` before; that name still works) it never alerts, sets back or punishes. It only logs moves it would flag to
the console, at most once a second per player (`[Simulation, test mode] <player> would fail: ...`),
and keeps statistics for `/ac sim <player>`. Players with the bypass permission, and players in a world or
region where the check is turned off, are not logged, but `/ac sim` still counts their moves.

## What it covers

| Simulated | Not simulated (those moves are skipped) |
|---|---|
| Walking, sprinting, jumping, sneaking (and stopping at edges), eating, blocking, using a bow | Flowing water and lava (their current pushes the player) |
| Stepping up blocks, knockback | Scaffolding, bubble columns, powder snow, dripleaf |
| Cobwebs, berry bushes, soul sand, honey, slime, ice, beds | Boats and other vehicles, riptide, mace hits (smash, Wind Burst), creative flying |
| Speed, Jump Boost, Slow Falling and Levitation; every movement attribute | |
| Still water and lava: swimming, sinking, swimming up, Depth Strider, Dolphin's Grace, climbing out at the edge | |
| Ladders, vines and other climbable blocks, open trapdoors on ladders | |
| Elytra gliding, firework boosts | |

Water and lava are judged against a looser limit (`fluid-threshold`), because their drag
compounds tiny differences from tick to tick.

It follows the rules of each client version: since 1.20, friction comes from the block that
actually holds the player up; since 1.21.2, the new rules for turning key presses into movement.

## Commands

| Command | What it does |
|---|---|
| `/ac sim <player>` | Moves simulated and skipped, how many were off vanilla (over `threshold`), how many were far off (over `log-threshold`), how many would have been flagged, and the largest offset |
| `/ac sim <player> live` | Shows each of the player's moves in your chat as it happens, with its offset: green is vanilla, yellow is slightly off, red is far off. Run it again to stop |

Permission: `mdanticheat.command.sim` (included in `mdanticheat.admin`). Bypass: `mdanticheat.bypass.simulation`.

## Settings

```yaml
checks:
  simulation:
    enabled: true
    test-mode: false         # true: only log; no alerts, setbacks or punishments
    setback: true
    threshold: 0.001         # blocks from every vanilla move to count as off (shown in /ac sim)
    fluid-threshold: 0.05    # extra offset allowed in water and lava
    log-threshold: 0.03      # offsets above this count towards the buffer
    buffer: 6                # large offsets needed close together before a flag
    instant-threshold: 0.5   # offsets above this flag at once
    ignore-types: []         # cheat types that never flag, e.g. [FastClimb] or [Step, Speed]
    punish-vl: 0
    debug: false             # log every off move and a summary per player (testing)
```

## Checking it on your server

Play on a test server with `/ac sim <yourname> live` on: walk, sprint-jump, sneak to edges, walk
on soul sand, slime and ice, and fight. Red lines during legit play are what needs tuning; send
them (or the `/ac sim` output) in a [false positive report](https://github.com/Vasilew69/MDAntiCheat-Issues-And-suggestions/issues/new?template=1-false_positive.yml).

## Ignoring a cheat type

If one type keeps false-flagging on your server (say ladders or vines with a plugin or client that
moves differently), list it in `ignore-types`; the other types still flag:

```yaml
simulation:
  ignore-types: [FastClimb]
```

Use the name after `type=` in the alert. A combined type like `Fly/HighJump` matches either name.

`threshold` is also the floor for flags: if you raise it above `log-threshold` or `instant-threshold`,
those are raised to it, so nothing flags below `threshold`.
