import { world, system, EquipmentSlot, EntityDamageCause } from "@minecraft/server";

// ---- Tunable settings ----
const SETTINGS = {
  range: 30,                 // laser ray length in blocks
  damage: 4,                 // damage per shot (2 = 1 heart)
  stepLength: 0.5,           // raycast step in blocks
  hitRadius: 1.2,            // how close a mob must be to the ray to be hit
  cooldownTicks: 10,         // delay between shots (20 ticks = 1 second)
  redstoneCost: 1,           // redstone dust consumed per shot
  activatorItem: "minecraft:clock", // item used as the "dedicated laser button"
  particle: "minecraft:redstone_wire_dust_particle"
};

const headGearOk = (player) => {
  const equip = player.getComponent("minecraft:equippable");
  if (!equip) return false;
  const head = equip.getEquipment(EquipmentSlot.Head);
  return head?.typeId === "minecraft:carved_pumpkin";
};

// Count and optionally consume redstone dust from the player's inventory
const takeRedstone = (player) => {
  const inv = player.getComponent("minecraft:inventory");
  if (!inv) return false;
  const container = inv.container;
  for (let i = 0; i < container.size; i++) {
    const item = container.getItem(i);
    if (item?.typeId === "minecraft:redstone") {
      if (item.amount > SETTINGS.redstoneCost) {
        item.amount -= SETTINGS.redstoneCost;
        container.setItem(i, item);
      } else {
        container.setItem(i, undefined);
      }
      return true;
    }
  }
  return false;
};

const hasRedstone = (player) => {
  const inv = player.getComponent("minecraft:inventory");
  if (!inv) return false;
  const container = inv.container;
  for (let i = 0; i < container.size; i++) {
    const item = container.getItem(i);
    if (item?.typeId === "minecraft:redstone") return true;
  }
  return false;
};

// Fire the laser ray from the player's eyes
function fireLaser(player) {
  if (!headGearOk(player)) return false;
  if (!hasRedstone(player)) {
    player.onScreenDisplay.setActionBar("§cNo redstone left to power the laser!");
    return false;
  }
  if (!takeRedstone(player)) return false;

  const dim = player.dimension;
  const origin = player.getHeadLocation();
  const dir = player.getViewDirection();

  const hitEntities = [];
  for (let d = 1; d <= SETTINGS.range; d += SETTINGS.stepLength) {
    const point = {
      x: origin.x + dir.x * d,
      y: origin.y + dir.y * d,
      z: origin.z + dir.z * d
    };
    // Stop the ray at solid blocks
    const block = dim.getBlock(point);
    if (block && !block.isAir && !block.isLiquid) break;

    dim.spawnParticle(SETTINGS.particle, point);

    for (const e of dim.getEntities({ location: point, maxDistance: SETTINGS.hitRadius })) {
      if (e.id !== player.id && !hitEntities.includes(e.id)) hitEntities.push(e.id);
    }
  }

  for (const id of hitEntities) {
    const target = dim.getEntity(id);
    if (target && target.isValid) {
      target.applyDamage(SETTINGS.damage, {
        cause: EntityDamageCause.magic,
        damagingEntity: player
      });
    }
  }

  player.playSound("beacon.activate");
  return true;
}

// ---- Trigger 1: dedicated button (use the activator item, e.g. right-click a clock) ----
world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack?.typeId !== SETTINGS.activatorItem) return;
  const player = event.source;
  if (!player || player.typeId !== "minecraft:player") return;
  system.run(() => fireLaser(player));
});

// ---- Trigger 2: crouch / sneak (touch screens: use the sneak button) ----
const sneakState = new Map(); // player.id -> last shot tick
let currentTick = 0;
system.runInterval(() => {
  currentTick++;
  for (const player of world.getAllPlayers()) {
    if (!player.isSneaking) continue;
    const last = sneakState.get(player.id) ?? -Infinity;
    if (currentTick - last < SETTINGS.cooldownTicks) continue;
    if (fireLaser(player)) sneakState.set(player.id, currentTick);
  }
}, 1);

world.sendMessage("§aLaser Eyes loaded: wear a carved pumpkin, carry redstone, sneak or use a clock to fire.");
