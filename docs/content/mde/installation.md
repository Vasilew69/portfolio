# Installation

1. Stop your server.
2. Install [Vault](https://www.spigotmc.org/resources/vault.34315/).
   On **Folia**, install [VaultUnlocked](https://modrinth.com/plugin/vaultunlocked) instead; the original Vault does not run on Folia.
3. Install an economy plugin that hooks into Vault, such as EssentialsX or CMI.
4. Optional: install [PlaceholderAPI](https://modrinth.com/plugin/placeholderapi) for placeholders.
5. Put `MDEconomy-<version>.jar` in your `plugins` folder.
6. Start the server. MDEconomy creates `plugins/MDEconomy/` with `config.yml`, `messages.yml` and `gui.yml`.
7. Check the console for:
   ```
   [MDEconomy] MDEconomy enabled (Bukkit scheduler, economy: EssentialsX Economy).
   ```

## Supported servers

| Server | Versions |
|---|---|
| Spigot, Paper, Purpur | 1.16.5 – 26.x |
| Folia | 1.19.4 – 26.x |

Use the Java version your Minecraft version needs (Java 8+ for 1.16, Java 21 for 1.20.5–1.21.x, Java 25 for 26.x).

## Using MySQL

Set this in `config.yml`, then restart (a `/ah reload` does not change the database):

```yaml
storage:
  type: mysql
  mysql:
    host: localhost
    port: 3306
    database: minecraft
    username: root
    password: "your-password"
```

MariaDB works with the same settings. The tables are created automatically, prefixed with `mde_`.
Already using SQLite? After switching, run `/ah migrate sqlite` once to copy everything over
(see [Networks](network.md#moving-an-existing-auction-house-to-mysql-or-mongodb)).

## Using MongoDB

```yaml
storage:
  type: mongodb
  mongodb:
    uri: "mongodb://localhost:27017"
    database: minecraft
```

Use a replica set (a single node is fine) so every change runs in a transaction.

## Networks (BungeeCord / Velocity)

To share one auction house between servers, see [Networks](network.md).

## Updating

Replace the jar and restart. Your listings, collection bins and history are kept.
New config options added by an update use their default value until you add them to your files.
