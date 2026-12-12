# Configuration

Everything lives in `plugins/MDAntiCheat/config.yml`. Apply changes with `/ac reload`.

## Settings every check has

| Key | Meaning |
|---|---|
| `enabled` | Turn the check on or off |
| `decay` | Violation level (VL) removed every second |
| `setback` | Movement checks: teleport the player back to their last legit position |
| `cancel` | Combat and world checks: cancel the hit, block or click |
| `test-mode` | `true`: try the check on real players safely (Timer also stops dropping packets). The check only logs what it would flag to the console, at most once a second per player: no VL, alerts, history, setbacks, cancels or punishments. Not in `config.yml` by default (Simulation has it); add `test-mode: true` to any check |
| `buffer` | How many suspicious events in a row are needed before a violation counts. Higher is more lenient |
| `tolerance` | Movement checks: extra blocks per tick allowed on top of the physics prediction |
| `punish-vl` | VL at which the punishment preset punishes (0 = never) |
| `punishments` | Optional: your own commands instead of the preset (see [Punishments](punishments.md)) |

## Check-specific settings

| Check | Setting | Default | Meaning |
|---|---|---|---|
| NoFall | `apply-damage` | `true` | Deal the avoided fall damage when the player lands |
| NoFall | `air-spoof-ticks` | `10` | Ticks a player may claim to be airborne while standing on the ground |
| NoSlow | `sneak`, `blocks` | `true` | Also check sneaking, and cobwebs, berry bushes, soul sand, honey and slime |
| NoSlow | `legacy-blocking-exempt` | `false` | Opt-in compatibility option, also read by Sprint and Simulation. For servers where a plugin or emulation layer gives 1.8 clients (through ViaVersion) a server-side shield or blocking state while the client itself moves unslowed. While `true`, a shield in use by a client of protocol below 107 (1.8 and older) is not judged: no 0.2 slowdown in NoSlow and Simulation, no "started sprinting while using an item" in Sprint. Trade-off: a 1.8 client cheating NoSlow while sword-blocking is then not detected. Eating, bows, other items and clients from 1.9 on are judged as before. Not verified with a real 1.8.9 client |
| Sprint | `max-angle` | `70` | Max angle (degrees) between where a sprinting player looks and where they accelerate |
| Phase | `margin` | `0.03` | Blocks (0 to 0.2) the player's box is shrunk on each side before testing it against blocks. Larger = fewer false positives, but players can clip further into blocks |
| Phase | `step-height` | `0.625` | Most a player may rise (0 to 1.0) in a forward move onto a stair, slab or head. 0 flags every step-up; 1.0 lets full-block steps through |
| Phase | `sample-spacing` | `0.25` | Blocks (0.05 to 0.5) between the points tested along a move. Larger = cheaper, but a thin wall can be stepped over |
| Jesus | `still-ticks` | `8` | Ticks a player may stay perfectly level on a liquid surface |
| Velocity | `vertical-ratio`, `horizontal-ratio` | `0.75`, `0.9` | Share of the knockback a player must take |
| ElytraFly | `hover-ticks` | `10` | Ticks of hovering allowed while gliding |
| BoatFly | `max-hover-ticks` | `5` | Ticks a boat may hover in the air |
| ImpulseCap | `test-mode` | `true` | Only log what it would flag, with the observed speed. Keep it on until you have watched the console on a live server, then tighten the limits to what real players reach |
| ImpulseCap | `max-horizontal`, `max-vertical` | `6.0`, `5.0` | Most blocks per tick sideways, and upwards, a move may cover in the window after a riptide, wind charge or piston push |
| ImpulseCap | `buffer` | `1` | Moves over a limit in a row before it flags |
| Reach | `precise-leeway` | `0.05` | With PacketEvents: blocks allowed beyond the attack range (3 blocks in survival) |
| Reach | `leeway` | `0.3` | Without PacketEvents: blocks allowed beyond the attack range |
| Reach | `max-lag-compensation` | `1.0` | Most extra distance granted for the target moving during the attacker's ping |
| HitBox | `leeway` | `0.05` | Blocks allowed beyond the attack range along the view ray |
| HitBox | `buffer` | `2` | Misses allowed before a flag |
| PacketOrder | `blink-ms` | `500` | Silence (no client ticks while still answering the server) that counts as Blink |
| KeepSprint | `min-gap` | `0.02` | How much better (blocks) the unslowed move must fit after a sprint hit |
| AutoCrystal | `min-reaction-ms` | `50` | Fastest crystal break after it appears, latency excluded |
| FastUse | `max-per-second` | `7` | Throws allowed per second (vanilla allows 5) |
| AutoFish | `min-reaction-ms` | `100` | Fastest reel after a bite, latency excluded |
| Backtrack | `min-delay-ms` | `150` | How long the client may hold back packets beyond its usual ping before a hit counts |
| Backtrack | `ratio` | `1.0` | ...and at least this many times its usual ping |
| Backtrack | `buffer` | `4` | Such hits allowed before a flag (one lag spike passes) |
| KillAura | `multi-target`, `aim`, `walls`, `autoblock` | `true` | Turn each part of the check on or off |
| KillAura | `aim-expansion` | `0.5` | How much the target's hitbox is grown for the aim test |
| TargetSwitch | `test-mode` | `true` | Only log what it would flag (it is a heuristic: watch the console first) |
| TargetSwitch | `max-gap-ticks` | `4` | A hit on another target this soon after the last one can be a snap switch |
| TargetSwitch | `min-angle` | `40` | ...if the view turned at least this many degrees between the two hits |
| TargetSwitch | `switches`, `window-ticks` | `3`, `40` | This many snap switches within this many ticks flag |
| TriggerBot | `test-mode` | `true` | Only log what it would flag (a heuristic: the replay uses the target's current position, so tracking a strafing target, lag, packet bunching and very fast clicking can look like instant arrivals; keep it on until an admin has watched the console in real fights). Needs PacketEvents |
| TriggerBot | `instant-ticks` | `1` | A hit this many ticks or fewer after the crosshair reached the target is "instant" |
| TriggerBot | `lookback-ticks` | `10` | How far back to look for the tick the aim arrived on the target |
| TriggerBot | `window`, `min-instant` | `12`, `11` | This many instant hits among the last `window` such attacks (crosshair arrived within `lookback-ticks`) flag |
| TriggerBot | `range` | `6.0` | Only count the aim as on target within this many blocks |
| AutoClicker | `max-cps` | `20` | Highest allowed clicks per second |
| AutoClicker | `constant-clicks` | `30` | Flag this many clicks in a row with exactly the same interval (0 = off) |
| AutoClicker | `constant-clicks-fast` | `10` | The same for a click every tick (20 CPS) |
| Aim | `max-repeats` | `8` | The same rotation repeated this many ticks in a row is robotic |
| Aim | `sensitivity` | `true` | Flag rotations without a mouse-sensitivity step. Cinematic camera and zoom mods can trip this |
| FastBreak | `ratio`, `latency-ms` | `0.85`, `50` | Blocks must take at least ratio × vanilla break time, minus latency-ms |
| FastPlace | `max-per-second` | `15` | Most blocks placed per second |
| Scaffold | `face-leeway` | `0.35` | How far behind a block face the eyes may be while still seeing it |
| Scaffold | `reach-leeway` | `1.0` | Blocks allowed beyond the block reach (4.5 in survival) |
| Scaffold | `max-look-angle` | `60` | Max angle between where the player looks and the clicked point |
| Interact | `buffer` | `0` | 0 cancels the very first click through a wall (stops chest aura from opening anything) |
| Nuker | `max-per-second`, `max-per-tick` | `25`, `4` | Most blocks broken per second and per tick |
| Inventory | `max-clicks-per-second` | `25` | Most inventory clicks per second |
| Inventory | `totem-reaction-ms` | `150` | A totem moved into the off-hand faster than this (plus ping) after one pops is flagged |
| Timer | `max-balance-ms` | `150` | How far ahead of real time (ms) a client may get |
| Timer | `lag-compensation-ms` | `2000` | How much lag is absorbed before a catch-up burst counts as timer |
| Timer | `cancel-excess-packets` | `false` | Drop movement packets beyond the allowed rate |
| BadPackets | `no-swing` | `true` | Flag attacks without an arm swing |
| Simulation | `test-mode` | `false` | `true`: only log to the console and `/ac sim`; no alerts, setbacks or punishments (the `test-mode` setting every check has; called `shadow` before, and still works) |
| Simulation | `threshold` | `0.001` | A move further than this (blocks) from every vanilla move counts as off |
| Simulation | `fluid-threshold` | `0.05` | Extra offset allowed in water and lava |
| Simulation | `log-threshold` | `0.03` | Offsets above this count towards the buffer, and as "large" in `/ac sim` |
| Simulation | `buffer` | `6` | Large offsets needed close together before a flag |
| Simulation | `instant-threshold` | `0.5` | Offsets above this flag at once |
| Simulation | `debug` | `false` | Log every off-vanilla move and a summary per player when they leave (for testing) |

## General settings

On start and on `/anticheat reload`, MDAntiCheat checks `config.yml` and writes a warning to the console for
unknown settings (with a "did you mean" hint for typos), values of the wrong type, and negative numbers
where the default is not negative. Nothing is changed; fix the line and reload.

| Key | Default | Meaning |
|---|---|---|
| `worlds` | `{}` | Checks turned off per world (see [Worlds & regions](worlds-and-regions.md)) |
| `punishment-preset` and `punishment-*` | `kick` | See [Punishments](punishments.md) |
| `settings.min-tps` | `17.0` | Checks pause while TPS over the last second is below this (lag causes false flags) |
| `settings.packet-movement` | `true` | With PacketEvents, run movement checks on every client tick |
| `bedrock.*` | `log-only-checks: []` | Includes the Bedrock log-only observation list. See [Bedrock players](bedrock.md) |
| `logs.*`, `discord.*` | | See [Alerts, logs & Discord](alerts-logs-discord.md) |
| `alerts.enabled` | `true` | Send staff alerts |
| `alerts.console` | `true` | Also print alerts in the console |
| `alerts.cooldown-ms` | `500` | Minimum time between alerts for the same player and check |
| `alerts.format` | see file | Alert text. Placeholders: `%player%`, `%check%`, `%info%`, `%vl%`, `%ping%` |
| `messages.prefix` | see file | Prefix of command messages (can also be set in `messages.yml`, see [Punishments](punishments.md#messagesyml-alerts-errors-and-warnings)) |
| `evidence.*` | | Suspicion scoring across checks, see [Punishments](punishments.md#evidence-scoring) |
| `stealth.*` | `enabled: false` | No setbacks or cancels, delayed punishments, see [Punishments](punishments.md#stealth-mode) |
| `dashboard.*` | `enabled: false` | The web dashboard, see [Web dashboard](dashboard.md) |
| `update-checker` | `true` | Tell the console and admins when a newer version is released |
