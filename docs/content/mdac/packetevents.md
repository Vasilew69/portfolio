# PacketEvents

MDAntiCheat works without [PacketEvents](https://modrinth.com/plugin/packetevents), but it's much
stronger with it. Install `packetevents-spigot-2.14.0.jar` or newer next to MDAntiCheat.

With PacketEvents:

- The **Timer**, **BadPackets**, **HitBox** and **Backtrack** checks run, and **Aim** sees every rotation.
- Movement checks run on every client tick. Without it, the server merges moves smaller than 1/16
  block, so Speed, Fly and NoSlow need wider tolerances and miss the subtlest cheats.
- Moves too small for the server to report (under 1/16 block, such as the fake mini-jumps used for
  criticals) are checked from the movement packets too.
- Latency is measured exactly with ping packets (inventory transactions before 1.17), instead of
  the server's slow keep-alive average. That makes Reach and Velocity fairer for players with
  unstable ping.
- Every entity position the server sends each player is tracked, and a ping after each tick's
  updates tells exactly when the player's client has them. **Reach** is then measured against
  where the target really was on the attacker's screen (strict, whatever the ping), the
  **HitBox** check tests the attacker's view ray against that box, and **Backtrack** catches
  clients that hold back packets while fighting.
- The **Simulation** check can run (see [Movement simulation](simulation.md)).

The console shows `PacketEvents found: packet checks (Timer, BadPackets) enabled.` at startup when
it's installed.
