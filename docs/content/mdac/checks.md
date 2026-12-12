# Checks

MDAntiCheat has 38 checks. Each check has its own section under `checks:` in `config.yml`, named in lower case (for example
`checks.killaura`), and its own bypass permission `mdanticheat.bypass.<check>`. The settings of each
check are listed in [Configuration](configuration.md).

## Movement

| Check | Catches | Response |
|---|---|---|
| Speed | Moving faster than physics allows, including speed hacks only ~0.02 blocks per tick over | Setback |
| Fly | Flying, hovering, gliding, air jumps, wall climbing (Spider), low-hop, fast fall | Setback |
| NoFall | Faking ground to avoid fall damage; claiming to be airborne on the ground (anti-hunger) | Fall damage applied |
| NoSlow | Full speed while eating, blocking, drawing a bow or sneaking, and through cobwebs, berry bushes, soul sand, honey and slime. Opt-in `checks.noslow.legacy-blocking-exempt` (off by default) stops NoSlow, Sprint and Simulation from judging a shield in use by a 1.8 client, see [Configuration](configuration.md) | Setback |
| Sprint | Sprinting sideways or backwards (omni-sprint), sprinting while starving, Rage sprint without the forward key, starting to sprint while using an item (not for a shield in use by a 1.8 client when `checks.noslow.legacy-blocking-exempt` is on) | Setback |
| Jesus | Walking or running on water and lava | Setback |
| FastClimb | Climbing ladders, vines and scaffolding too fast | Setback |
| Criticals | Critical hits from fake mini-jumps | Hit cancelled |
| Velocity | Anti-knockback (taking less knockback than vanilla) | Flag |
| ElytraFly | Elytra flight cheats: speeding, hovering, flying up without fireworks | Setback |
| BoatFly | Flying or hovering in boats and other vehicles | Ejected |
| Phase | Moving into or through solid blocks (NoClip, vclip through floors) | Setback |
| ImpulseCap | Needs one-tick moves (PacketEvents). Moving faster than any vanilla impulse allows (6 blocks/tick sideways, 5 up) while the other movement checks stand down for a while after a riptide, a wind charge or a piston push. Closes the gap a cheater could hide in. Starts in [test mode](configuration.md): it only logs what it would flag | Flag |

## Combat

| Check | Catches | Response |
|---|---|---|
| Reach | Hitting from too far away. With PacketEvents it's measured against where the target really was on the attacker's screen, whatever the ping, so even 3.1 blocks is caught | Hit cancelled |
| HitBox | Needs PacketEvents. Hitting a target the attacker's view ray doesn't meet: hitbox expanders and aimbots that hit without looking | Flag |
| KeepSprint | Needs PacketEvents. Keeping full speed after a sprint hit (vanilla slows the attacker to 60%) | Flag |
| SuperKnockback | Needs PacketEvents. Stop- and start-sprint packets in the tick of an attack, for sprint knockback on every hit | Flag |
| AutoCrystal | Breaking end crystals sooner after they appear than a human reacts (CrystalAura) | Hit cancelled |
| Backtrack | Needs PacketEvents. Holding back the server's packets while fighting (backtrack, fake lag), to hit targets where they were | Hit cancelled |
| KillAura | Hitting several targets at once, hitting what you don't look at, hitting through walls, attacking while blocking | Hit cancelled |
| TargetSwitch | Kill aura that cycles through targets: repeated hits on a different target soon after the last, with the view snapping around in between. Starts in [test mode](configuration.md): it only logs what it would flag | Flag |
| TriggerBot | Needs PacketEvents. Attacks that land within a tick of the crosshair arriving on the target, again and again (a triggerbot). The replay uses the target's current position, so tracking a strafing or circling target can look like an instant arrival, and lag, packet bunching and very fast clicking can too. Keep it in test mode until an admin has watched the console in real fights. Starts in [test mode](configuration.md): it only logs what it would flag | Flag |
| Aim | Robotic rotations and smooth aimbots without mouse-sensitivity steps | Flag |
| AutoClicker | Clicking above the CPS limit, and perfectly even click timing at any speed | Flag |

## World

| Check | Catches | Response |
|---|---|---|
| FastBreak | Breaking blocks faster than vanilla allows | Break cancelled |
| FastPlace | Placing blocks too quickly | Place cancelled |
| Scaffold | Clicking hidden block faces, placing against air, code-perfect clicks, placing without looking | Place cancelled |
| Interact | GhostHand and ChestAura (interacting through walls) | Click cancelled |
| Nuker | Breaking many blocks at once | Break cancelled |

## Player

| Check | Catches | Response |
|---|---|---|
| Inventory | InventoryMove, AutoArmor, ChestStealer (too many clicks per second), AutoTotem (a totem into the off hand faster than a human reacts after one pops) | Click cancelled |
| FastUse | Throwing experience bottles, snowballs, eggs or potions faster than vanilla allows (FastXP) | Throw cancelled |
| XCarry | Keeping items in the crafting grid as extra storage | Action cancelled |
| AutoFish | Reeling in faster than a human reacts to a bite | Flag |

## Movement simulation (needs [PacketEvents](packetevents.md))

| Check | Catches | Response |
|---|---|---|
| Simulation | Moves that vanilla physics can't produce: for every player tick it replays vanilla movement for every key combination the player could have pressed, and measures how far the real move is from the closest one. Catches speed, fly, step, high jump, glide, NoSlow, Jesus, fast climbing and elytra cheats, and names the type in the alert (for example `type=Step` or `type=Fly/HighJump`) | Setback |

It covers walking, sprinting, jumping, sneaking, item use, knockback, cobwebs, berry bushes, soul
sand, honey, slime, ice, still water and lava, ladders and vines, and elytra gliding. Flowing
fluids, scaffolding and vehicles are skipped. One odd tick never flags; repeated large offsets do.
See [Movement simulation](simulation.md).

## Packets (need [PacketEvents](packetevents.md))

| Check | Catches | Response |
|---|---|---|
| Timer | Speeding up the game clock | Flag |
| BadPackets | Impossible packets, attacking without swinging | Flag |
| NoRotate | Ignoring the rotation the server sets on a teleport | Flag |
| PacketOrder | 1.21.2+ clients. Actions sent after the movement packet in a tick (post aura), two movement packets in a tick, and Blink (holding back movement while still answering the server) | Flag |

"Setback" means the player is teleported back to their last legit position. Every response can be
changed per check with the `setback` and `cancel` settings.
