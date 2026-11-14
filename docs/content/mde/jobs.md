# Jobs

Players join jobs with `/jobs` and earn money and XP for working. Higher levels pay more.
Six jobs come ready to use, and everything about them is in `jobs.yml`.

| Job | Pays for |
|---|---|
| Miner | Mining stone and ores |
| Woodcutter | Chopping logs and stems |
| Farmer | Harvesting fully grown crops, breeding animals |
| Hunter | Killing mobs |
| Fisher | Catching fish and treasure |
| Builder | Placing blocks |

## How it works

- `/jobs` opens the jobs menu. Click a job to join it, shift + right-click to leave it.
- Every paying action gives money and XP. XP needed for the next level is `base * level ^ exponent`
  (100 · L^1.5 by default), and each level above 1 adds `money-per-level-percent` (2%) to the pay.
- Pay is added up and paid in one deposit every `pay-interval-seconds` (5), with a short note in the action bar.
- Players can hold `max-jobs` jobs at once (3). Give `mdeconomy.jobs.max.<n>` for more, e.g. `mdeconomy.jobs.max.5`.
- Leaving a job resets its level, so the command asks to confirm first.
- Each job can have a `daily-limit` on the money it pays a player per day. XP keeps counting.

## Anti-farming

- **Placed blocks don't pay.** Blocks a player placed are remembered (in the chunk data, saved with the world) and
  breaking them pays nothing, so place-and-mine farms earn nothing. Only blocks some job pays for are remembered.
- **Place-and-break doesn't pay.** If a block is broken within `place-break-window` (10 minutes) after a player
  was paid for placing it, that pay and XP are taken back.
- **Crops pay only when fully grown.**
- **Spawner mobs don't pay**, nor mobs from spawn eggs (`ignore-spawner-mobs`).
- **No pay in creative mode** or in `disabled-worlds`.
- Pay only happens for events that went through: a block break cancelled by a protection plugin pays nothing.

## Networks

Job levels are stored in the same database as the auction house (SQLite, MySQL/MariaDB or MongoDB), so with
`sync.enabled` a player's levels follow them to every server. Progress is saved every minute and when a player
leaves. The next server loads it a second after they join.

## Commands

| Command | Description | Permission |
|---|---|---|
| `/jobs` | Open the jobs menu | `mdeconomy.jobs` |
| `/jobs join <job>` / `leave <job>` | Join or leave a job | `mdeconomy.jobs` |
| `/jobs info <job>` | What a job pays | `mdeconomy.jobs` |
| `/jobs stats [player]` | Levels and XP | `mdeconomy.jobs` |
| `/jobs top <job>` | The 10 best players of a job | `mdeconomy.jobs` |
| `/jobs setlevel <player> <job> <level>` | Set a level | `mdeconomy.jobs.admin` |

Alias: `/job`. Placeholders: `%mdeconomy_jobs%` (the player's jobs) and `%mdeconomy_job_level_<job>%`.

## jobs.yml

```yaml
settings:
  max-jobs: 3
  max-level: 100
  xp: {base: 100, exponent: 1.5}
  money-per-level-percent: 2
  pay-interval-seconds: 5
  action-bar: true
  disabled-worlds: []
  anti-exploit:
    ignore-placed-blocks: true
    ignore-spawner-mobs: true
    block-creative-mode: true
    place-break-window: 10m

jobs:
  miner:
    name: "&7Miner"
    icon: IRON_PICKAXE
    description: ["&7Mine stone and ores."]
    daily-limit: 0          # money per day, 0 = no limit
    actions:
      break:
        DIAMOND_ORE: {money: 10.0, xp: 20}
        "*_ORE": {money: 1.5, xp: 4}   # wildcards; an exact name wins
```

Actions are `break`, `place`, `kill`, `fish` and `breed`. Targets are material names (`break`, `place`, `fish`)
or entity types (`kill`, `breed`). Add your own jobs by adding a section under `jobs:`, and remove a job by
deleting its section. Run `/ah reload` after editing. Turning jobs off entirely (`jobs.enabled` in `config.yml`)
needs a restart. The menu layout is in `gui.yml` under `jobs:`.
