# Laser Eyes (Minecraft Bedrock Add-on)

Laser Eyes is a Minecraft Bedrock Edition behavior pack add-on that lets players shoot a temporary laser ray from their eyes. While wearing a carved pumpkin in the helmet slot and carrying redstone dust, players can fire a damaging beam in the direction they are looking, using either a dedicated activator item (a clock, used as the laser button) or by sneaking — which makes it work on touch screens via the sneak button. The ray damages mobs up to 30 blocks away, stops at solid blocks, and consumes redstone dust per shot.

## Install

1. Get the packed `.mcaddon` file of this project.
2. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition. Minecraft will import the behavior pack automatically.
3. Create or edit a world and add the "Laser Eyes" behavior pack to it.
4. Enable Cheats and the Beta APIs experiment for the world (required by Script API behavior packs).
5. Start the world. A chat message confirms the add-on is loaded.

## Use

1. Put a carved pumpkin in your helmet slot.
2. Carry at least 1 redstone dust in your inventory (1 redstone is consumed per shot).
3. Fire the laser with either trigger:
   - **Dedicated button:** use (right-click on PC, long-press on touch) a **clock**, the activator item.
   - **Sneak:** crouch on any device; on touch screens, use the sneak button while looking at your target.
4. The laser ray fires from your eyes up to 30 blocks ahead, damages any mobs near the beam, and stops at solid blocks. If you have no redstone left, an action bar message warns you.

## Settings

All behavior values live in `scripts/main.js` under the `SETTINGS` object: laser range, damage per shot, raycast step, hit radius, cooldown between shots, redstone cost per shot, the activator item, and the particle used for the beam. Edit these values and reload the world to customize the laser.

## Notes

- No resource pack is needed; the laser uses vanilla redstone particles and vanilla sounds.
- Works in multiplayer worlds; each player needs their own pumpkin and redstone.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/12d6745a-3a24-48f3-a4ba-f19cc9b13923?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=12d6745a-3a24-48f3-a4ba-f19cc9b13923
