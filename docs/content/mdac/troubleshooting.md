# Troubleshooting

## Fixing false flags

If a legit player gets flagged:

1. Run `/ac logs <player>` and note the check and the details in brackets (they show the measured
   value and the limit).
2. Check for a plugin that moves players (launch pads, double jump, custom knockback, speed
   abilities). Turn the check off in that world or region (see [Worlds & regions](worlds-and-regions.md)),
   or give those players the check's bypass permission.
3. For a one-off case, raise the check's `buffer` by 1 or 2 first. Raise `tolerance` or the
   check-specific limit only if that isn't enough.
4. If you believe it's a real false flag, send support the `/ac logs` output, your server version,
   and what the player was doing. Reports like this are fixed fastest.

## Common messages

**Timer and BadPackets never flag anyone.**
They need [PacketEvents](packetevents.md). Check that the console shows `PacketEvents found` at startup.

**Players using a zoom mod or cinematic camera get Aim flags.**
Set `checks.aim.sensitivity: false`, or give those players `mdanticheat.bypass.aim`.

**Nothing is flagged while the server lags.**
That's on purpose: checks pause while TPS is below `settings.min-tps`, because lag makes legit
movement look like cheating.

## Limits

A server-side plugin can't see what only happens on the player's screen: X-ray, ESP, tracers,
freecam and fullbright. Use Paper's built-in anti-xray against ore finders. Very small advantages
and human-speed macros can stay within the leeway real players need, so treat alerts as evidence
for your staff and use automatic punishments for the clear-cut checks.
