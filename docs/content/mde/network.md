# Networks: one auction house on several servers

MDEconomy can share one auction house between every server on a BungeeCord or Velocity network.
A player can list an item on Survival, someone on Skyblock can buy it, and the seller is paid and told
about the sale on whichever server they are playing.

## What you need

- **A shared database** that every server connects to: **MySQL**, **MariaDB** or **MongoDB**.
  SQLite can't be shared.
- **A shared economy.** Money has to be the same on every server. The easiest way is MDEconomy's own
  economy (`economy.enabled: true`, see [Built-in economy](economy.md)): with `sync.enabled` its balances
  live in the shared database. Any economy plugin that stores balances in a shared database works too. With
  a separate economy per server, a seller would be paid on the buyer's server.
- Optional, for instant updates: **Redis**, or nothing at all with the **proxy** messenger.

## Setup

Do this on **every** server, then restart them:

```yaml
storage:
  type: mysql            # or mongodb
  table-prefix: "mde_"   # must be the same on every server
  mysql:
    host: db.example.com
    port: 3306
    database: minecraft
    username: mdeconomy
    password: "your-password"

sync:
  enabled: true
  messenger: none        # none, redis or proxy
```

For MongoDB, set `storage.type: mongodb` and the connection string:

```yaml
storage:
  type: mongodb
  mongodb:
    uri: "mongodb://user:password@db.example.com:27017/?authSource=admin"
    database: minecraft
```

Run MongoDB as a **replica set** (a single node is fine, and MongoDB Atlas always is one). Then every
change is one transaction. On a standalone MongoDB server items still can't be duplicated, but if the
database dies half way through a change, part of it (such as a history entry) can be missing. MDEconomy
warns about this on startup.

The console shows `Network sync on: storage MySQL, messenger ...` when it works.

## Messengers: how fast other servers see changes

| `sync.messenger` | Setup | Other servers update |
|---|---|---|
| `none` | Nothing | Within `poll-interval-ms` (default 1 second) |
| `redis` | A Redis server, settings under `sync.redis` | Instantly |
| `proxy` | Nothing. Uses BungeeCord's plugin messaging, which Velocity supports too (`bungee-plugin-message-channel = true`, the default) | Instantly, on servers with at least one player online |

Messengers only say "something changed". The data itself always comes from the database, so a missed
message only delays an update until the next check (`fallback-poll-interval-ms`, default 5 seconds).
Nothing needs to be installed on the proxy.

Redis settings:

```yaml
sync:
  messenger: redis
  redis:
    host: localhost
    port: 6379
    username: ""     # Redis 6+ ACL user, leave empty for the default user
    password: ""
    database: 0
    ssl: false
    channel: "mdeconomy"
```

## How items stay safe across servers

On a network, the database decides who wins. Buying, cancelling, claiming from the collection bin and
expiring a listing each start by removing the row from the database, in the same transaction that
records the result. Only the server whose removal succeeds hands out the item. If two players on two
servers buy the last item at the same moment, one gets it and the other sees "That listing is no longer
available" and is not charged. Every server checks expired listings, and only one of them moves each one
to the collection bin.

If the database can't be reached, nothing changes: the player sees a "can't be reached right now"
message, keeps their item and is not charged.

## Moving an existing auction house to MySQL or MongoDB

1. Stop the server and back up `plugins/MDEconomy/auctions.db`.
2. Change `storage.type` to `mysql` or `mongodb` and fill in the connection settings. Keep the
   `storage.sqlite` section as it is, since the migration reads the file from there.
3. Start the server, then run `/ah migrate sqlite` (from the console or as an admin).
4. Turn on `sync.enabled` and set up your other servers.

`/ah migrate` copies listings, collection bins, history and offline messages. It only copies into an
empty database, so it can't create duplicates if you run it twice. It works between any two storage types,
for example `/ah migrate mysql` after switching from MySQL to MongoDB.
