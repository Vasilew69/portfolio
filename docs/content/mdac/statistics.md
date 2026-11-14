# Usage statistics (bStats)

MDAntiCheat reports anonymous usage statistics to [bStats](https://bstats.org) (plugin id 35032):

- what every plugin using bStats reports: server count, Minecraft and Java versions, player counts
- whether PacketEvents is installed
- the punishment preset
- whether the server runs Paper or Spigot
- which checks are switched off (check names only)
- which features are on: stealth mode, dashboard, evidence scoring, Discord alerts, update checker
- how hard the plugin acts: alerts only, punishments only, setbacks and cancels, or stealth mode
- how many flags each check raises per day, as a bucket (0, 1-10, 11-100, 100+), never the flags themselves
- how many moves the movement simulation could judge, as a bucket (>95%, 80-95%, <80%)
- which companion plugins are installed: WorldGuard, LiteBans, AdvancedBan, Floodgate, Geyser, ViaVersion
- whether you changed none, a few or many of the check, settings and evidence values from the defaults

No player names, IPs or violations are sent.

To turn bStats off for every plugin on your server, set `enabled: false` in
`plugins/bStats/config.yml` and restart.
