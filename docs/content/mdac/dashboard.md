# Web dashboard

MDAntiCheat can serve a small web page for staff. It only shows data, with one exception: importing a
history file, which is off unless you turn it on:

- online players with their ping, violation levels and suspicion score (hover the score for the
  checks behind it), highest suspicion first
- the live alert feed (the last 100 alerts)
- flags per check over the last 24 hours (all players), as a bar chart, to see which checks flag most
- violation history for any player name, including offline players, with a filter by check and an
  **Export CSV** button (up to the last 5000 entries; names and details that start with `=`, `+`,
  `-` or `@` get a leading `'` so spreadsheets do not run them as formulas)
- **Import / export** of the whole history, see below

## Turning it on

```yaml
dashboard:
  enabled: true
  host: "127.0.0.1" # this machine only; "0.0.0.0" to open it to the network
  port: 8085
  token: ""         # generated on first start; anyone with it can open the dashboard
  allow-import: false  # true to let the page add violations from a file
```

Run `/ac reload` (or restart). The console shows
`Dashboard running on http://127.0.0.1:8085/#token=<dashboard.token in config.yml>`. Open that
address with the token from `config.yml`: `http://your-server:8085/#token=<token>`. The token
after `#` stays in your browser: it's sent in a header, never in the address, so it doesn't end up
in proxy or server logs.

## Import and export

- **Export all (CSV / JSON)** downloads the history, oldest first, at most the newest 100,000 rows. The
  address `/api/export?format=json&days=7` does the same for the last 7 days. Columns: `time`, `uuid`,
  `player`, `check`, `vl`, `info`, `ping`, `world`, `x`, `y`, `z`.
- **Import** adds the violations of a CSV or JSON file in that format (the file you exported, or one you
  made with the same columns; `time` is milliseconds or an ISO date, `info`, `ping`, `world`, `x`, `y`, `z`
  may be left out). It is off by default: set `dashboard.allow-import: true` and run `/ac reload`.
  - A row that is already in the history (same player, time, check and details) is skipped, so importing the
    same file twice adds nothing.
  - A bad row (not a UUID, negative or missing VL, a time in the future, ...) is skipped and counted; the page
    shows the first reasons. If the database fails, nothing from the file is added.
  - At most 8 MB and 50,000 rows per file. Text is cut to a sane length.
  - This is a way to move a history between servers or from a backup. It is not a way to check imported
    flags: imported rows do not change anyone's violation level or suspicion score, and no punishment runs.
  - Every import is written to the console.

## Security

- Every request needs the token (144 random bits, compared in constant time). Change it and reload if it leaks.
- By default it only listens on `127.0.0.1` (this machine). Set `host: "0.0.0.0"` to reach it from elsewhere.
- The dashboard can't run commands. It only shows data, except for the import, which is off by default and only
  adds history rows (the token is sent in a header, so another web page cannot trigger it from your browser).
- It serves plain HTTP. Before opening the port to the internet, put it behind HTTPS (a reverse
  proxy such as nginx or Caddy), or keep `host: "127.0.0.1"` and reach it through an SSH tunnel.
- Shared hosts often allow only one port: use one your host gives you, or leave the dashboard off.
