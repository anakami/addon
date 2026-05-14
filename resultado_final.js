/**
 * Utilitários para operações matemáticas em 3D
 */
class VectorMath {
  static equal(a, b) {
    return a.x === b.x && a.y === b.y && a.z === b.z;
  }

  static add(a, b) {
    return { x: a.x + (b.x ?? 0), y: a.y + (b.y ?? 0), z: a.z + (b.z ?? 0) };
  }

  static subtract(a, b) {
    return { x: a.x - (b.x ?? 0), y: a.y - (b.y ?? 0), z: a.z - (b.z ?? 0) };
  }

  static scale(v, factor) {
    return { x: v.x * factor, y: v.y * factor, z: v.z * factor };
  }

  static dot(a, b) {
    return a.x * b.x + a.y * b.y + a.z * b.z;
  }

  static cross(a, b) {
    return {
      x: a.y * b.z - a.z * b.y,
      y: a.z * b.x - a.x * b.z,
      z: a.x * b.y - a.y * b.x,
    };
  }

  static magnitude(v) {
    return Math.sqrt(v.x ** 2 + v.y ** 2 + v.z ** 2);
  }

  static distance(a, b) {
    return this.magnitude(this.subtract(a, b));
  }

  static normalize(v) {
    const mag = this.magnitude(v);
    return { x: v.x / mag, y: v.y / mag, z: v.z / mag };
  }

  static floor(v) {
    return { x: Math.floor(v.x), y: Math.floor(v.y), z: Math.floor(v.z) };
  }

  static lerp(a, b, t) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
    };
  }

  static rotateX(v, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: v.x, y: v.y * cos - v.z * sin, z: v.z * cos + v.y * sin };
  }

  static rotateY(v, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: v.x * cos + v.z * sin, y: v.y, z: v.z * cos - v.x * sin };
  }

  static rotateZ(v, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return { x: v.x * cos - v.y * sin, y: v.y * cos + v.x * sin, z: v.z };
  }
}
class InventoryUtils {
  /**
   * Diminui a quantidade de um item na mão do jogador (ex: ao consumir)
   */
  static decrementStack(player) {
    if (player.getGameMode() === "creative") return;
    const equippable = player.getComponent("minecraft:equippable");
    if (equippable) {
      const slot = equippable.getEquipmentSlot("Mainhand");
      if (slot.hasItem()) {
        if (slot.amount > 1) slot.amount--;
        else slot.setItem(undefined);
      }
    }
  }

  /**
   * Aplica dano a um item de equipamento
   */
  static damageItem(player, amount) {
    const equippable = player.getComponent("minecraft:equippable");
    const item = equippable?.getEquipmentSlot("Mainhand");
    if (!item) return false;

    const durability = item.getComponent("minecraft:durability");
    if (durability) {
      durability.damage = Math.min(
        durability.damage + amount,
        durability.maxDurability,
      );
      if (durability.damage >= durability.maxDurability) {
        player.playSound("random.break");
        equippable.setEquipment("Mainhand", undefined);
      } else {
        equippable.setEquipment("Mainhand", item);
      }
      return true;
    }
    return false;
  }
}

class ChatUtils {
  /**
   * Envia uma sequência de mensagens com intervalo (delay)
   */
  static async sendSequence(player, messages, options) {
    const { delayBetweenMessages, popSound } = options;
    for (const msg of messages) {
      player.sendMessage(msg);
      if (popSound) player.playSound(popSound);
      if (delayBetweenMessages) {
        // Aguarda o tempo definido (ticks)
        await new Promise((resolve) =>
          system.runTimeout(resolve, delayBetweenMessages),
        );
      }
    }
  }
}
const Biomes = {
  BambooJungle: "minecraft:bamboo_jungle",
  CherryGrove: "minecraft:cherry_grove",
  DeepFrozenOcean: "minecraft:deep_frozen_ocean",
  Desert: "minecraft:desert",
  // ... abreviado por brevidade, mas segue o padrão de mapear IDs do Minecraft
};

const Blocks = {
  AcaciaButton: "minecraft:acacia_button",
  AcaciaDoor: "minecraft:acacia_door",
  AncientDebris: "minecraft:ancient_debris",
  // ... mapeia os nomes das propriedades para as strings de ID do jogo
};
kM["BambooButton"] = "minecraft:bamboo_button";
kM["BambooDoor"] = "minecraft:bamboo_door";
kM["BambooFence"] = "minecraft:bamboo_fence";
kM["BambooFenceGate"] = "minecraft:bamboo_fence_gate";
kM["BambooHangingSign"] = "minecraft:bamboo_hanging_sign";
kM["BambooMosaic"] = "minecraft:bamboo_mosaic";
kM["BambooMosaicSlab"] = "minecraft:bamboo_mosaic_slab";
kM["BambooMosaicStairs"] = "minecraft:bamboo_mosaic_stairs";
kM["BambooPlanks"] = "minecraft:bamboo_planks";
kM["BambooPressurePlate"] = "minecraft:bamboo_pressure_plate";
kM["BambooRaft"] = "minecraft:bamboo_raft";
kM["BambooSign"] = "minecraft:bamboo_sign";
kM["BambooSlab"] = "minecraft:bamboo_slab";
kM["BambooStairs"] = "minecraft:bamboo_stairs";
kM["BambooTrapdoor"] = "minecraft:bamboo_trapdoor";
kM["Barrel"] = "minecraft:barrel";
kM["Basalt"] = "minecraft:basalt";
kM["Beacon"] = "minecraft:beacon";
kM["Bedrock"] = "minecraft:bedrock";
kM["BeeNest"] = "minecraft:bee_nest";
kM["Beehive"] = "minecraft:beehive";
kM["Beetroot"] = "minecraft:beetroot";
kM["BeetrootSeeds"] = "minecraft:beetroot_seeds";
kM["BirchBoat"] = "minecraft:birch_boat";
kM["BirchDoor"] = "minecraft:birch_door";
kM["BirchHangingSign"] = "minecraft:birch_hanging_sign";
kM["BirchPlanks"] = "minecraft:birch_planks";
kM["BirchPressurePlate"] = "minecraft:birch_pressure_plate";
kM["BirchSapling"] = "minecraft:birch_sapling";
kM["BirchShelf"] = "minecraft:birch_shelf";
kM["BlackConcretePowder"] = "minecraft:black_concrete_powder";
kM["BlackHarness"] = "minecraft:black_harness";
kM["BlackStainedGlass"] = "minecraft:black_stained_glass";
kM["Blackstone"] = "minecraft:blackstone";
kM["BlackstoneStairs"] = "minecraft:blackstone_stairs";
kM["BladePotterySherd"] = "minecraft:blade_pottery_sherd";
kM["BlazePowder"] = "minecraft:blaze_powder";
kM["BlueEgg"] = "minecraft:blue_egg";
kM["BlueShulkerBox"] = "minecraft:blue_shulker_box";
kM["BlueStainedGlass"] = "minecraft:blue_stained_glass";
kM["BlueWool"] = "minecraft:blue_wool";
kM["BoggedSpawnEgg"] = "minecraft:bogged_spawn_egg";
kM["BoneBlock"] = "minecraft:bone_block";
kM["BoneMeal"] = "minecraft:bone_meal";
kM["Bowl"] = "minecraft:bowl";
kM["BrainCoral"] = "minecraft:brain_coral";
kM["BrainCoralBlock"] = "minecraft:brain_coral_block";
kM["BrewerPotterySherd"] = "minecraft:brewer_pottery_sherd";
kM["BrickBlock"] = "minecraft:brick_block";
kM["BrickSlab"] = "minecraft:brick_slab";
kM["BrownBundle"] = "minecraft:brown_bundle";
kM["BrownCandle"] = "minecraft:brown_candle";
kM["BrownCarpet"] = "minecraft:brown_carpet";
kM["BrownConcretePowder"] = "minecraft:brown_concrete_powder";
kM["BrownDye"] = "minecraft:brown_dye";
kM["BrownMushroom"] = "minecraft:brown_mushroom";
kM["BrownStainedGlass"] = "minecraft:brown_stained_glass";
kM["BrownStainedGlassPane"] = "minecraft:brown_stained_glass_pane";
kM["BrownTerracotta"] = "minecraft:brown_terracotta";
kM["BubbleCoral"] = "minecraft:bubble_coral";
kM["Bucket"] = "minecraft:bucket";
kM["BuddingAmethyst"] = "minecraft:budding_amethyst";
kM["Bush"] = "minecraft:bush";
kM["CactusFlower"] = "minecraft:cactus_flower";
kM["Cake"] = "minecraft:cake";
kM["CamelHuskSpawnEgg"] = "minecraft:camel_husk_spawn_egg";
kM["CarrotOnAStick"] = "minecraft:carrot_on_a_stick";
kM["CarvedPumpkin"] = "minecraft:carved_pumpkin";
kM["ChainmailChestplate"] = "minecraft:chainmail_chestplate";
kM["Charcoal"] = "minecraft:charcoal";
kM["CherryBoat"] = "minecraft:cherry_boat";
kM["CherryButton"] = "minecraft:cherry_button";
kM["CherryLeaves"] = "minecraft:cherry_leaves";
kM["CherryLog"] = "minecraft:cherry_log";
kM["CherryPressurePlate"] = "minecraft:cherry_pressure_plate";
kM["CherryShelf"] = "minecraft:cherry_shelf";
kM["CherryTrapdoor"] = "minecraft:cherry_trapdoor";
kM["Chest"] = "minecraft:chest";
kM["Chicken"] = "minecraft:chicken";
kM["ChickenSpawnEgg"] = "minecraft:chicken_spawn_egg";
kM["ChiseledCopper"] = "minecraft:chiseled_copper";
kM["ChiseledDeepslate"] = "minecraft:chiseled_deepslate";
kM["ChiseledPolishedBlackstone"] = "minecraft:chiseled_polished_blackstone";
kM["ChiseledQuartzBlock"] = "minecraft:chiseled_quartz_block";
kM["ChiseledRedSandstone"] = "minecraft:chiseled_red_sandstone";
kM["ChiseledSandstone"] = "minecraft:chiseled_sandstone";
kM["ChiseledStoneBricks"] = "minecraft:chiseled_stone_bricks";
kM["ChorusFruit"] = "minecraft:chorus_fruit";
kM["ChorusPlant"] = "minecraft:chorus_plant";
kM["Clay"] = "minecraft:clay";
kM["ClosedEyeblossom"] = "minecraft:closed_eyeblossom";
kM["Coal"] = "minecraft:coal";
kM["CoarseDirt"] = "minecraft:coarse_dirt";
kM["CobbledDeepslateSlab"] = "minecraft:cobbled_deepslate_slab";
kM["Cobblestone"] = "minecraft:cobblestone";
kM["CobblestoneWall"] = "minecraft:cobblestone_wall";
kM["CodBucket"] = "minecraft:cod_bucket";
kM["Compass"] = "minecraft:compass";
kM["CookedBeef"] = "minecraft:cooked_beef";
kM["CookedChicken"] = "minecraft:cooked_chicken";
kM["CookedSalmon"] = "minecraft:cooked_salmon";
kM["CopperBars"] = "minecraft:copper_bars";
kM["CopperBlock"] = "minecraft:copper_block";
kM["CopperChest"] = "minecraft:copper_chest";
kM["CopperDoor"] = "minecraft:copper_door";
kM["CopperHoe"] = "minecraft:copper_hoe";
kM["CopperIngot"] = "minecraft:copper_ingot";
kM["CopperLantern"] = "minecraft:copper_lantern";
kM["CopperOre"] = "minecraft:copper_ore";
kM["CopperSpear"] = "minecraft:copper_spear";
kM["CowSpawnEgg"] = "minecraft:cow_spawn_egg";
kM["CrackedDeepslateBricks"] = "minecraft:cracked_deepslate_bricks";
kM["Crafter"] = "minecraft:crafter";
kM["CreeperBannerPattern"] = "minecraft:creeper_banner_pattern";
kM["CreeperHead"] = "minecraft:creeper_head";
kM["CrimsonDoor"] = "minecraft:crimson_door";
kM["CrimsonFenceGate"] = "minecraft:crimson_fence_gate";
kM["CrimsonFungus"] = "minecraft:crimson_fungus";
kM["CrimsonHangingSign"] = "minecraft:crimson_hanging_sign";
kM["CrimsonPlanks"] = "minecraft:crimson_planks";
kM["CrimsonPressurePlate"] = "minecraft:crimson_pressure_plate";
kM["CrimsonRoots"] = "minecraft:crimson_roots";
kM["CrimsonSlab"] = "minecraft:crimson_slab";
kM["CrimsonStem"] = "minecraft:crimson_stem";
kM["CrimsonTrapdoor"] = "minecraft:crimson_trapdoor";
kM["CryingObsidian"] = "minecraft:crying_obsidian";
kM["CutCopper"] = "minecraft:cut_copper";
kM["CutRedSandstone"] = "minecraft:cut_red_sandstone";
kM["CyanCarpet"] = "minecraft:cyan_carpet";
kM["CyanGlazedTerracotta"] = "minecraft:cyan_glazed_terracotta";
kM["CyanStainedGlassPane"] = "minecraft:cyan_stained_glass_pane";
kM["CyanWool"] = "minecraft:cyan_wool";
kM["DarkOakBoat"] = "minecraft:dark_oak_boat";
kM["DarkOakButton"] = "minecraft:dark_oak_button";
kM["DarkOakDoor"] = "minecraft:dark_oak_door";
kM["DarkOakFence"] = "minecraft:dark_oak_fence";
kM["DarkOakLeaves"] = "minecraft:dark_oak_leaves";
kM["DarkOakLog"] = "minecraft:dark_oak_log";
kM["DarkOakPressurePlate"] = "minecraft:dark_oak_pressure_plate";
kM["DarkOakSapling"] = "minecraft:dark_oak_sapling";
kM["DarkOakSign"] = "minecraft:dark_oak_sign";
kM["DarkOakSlab"] = "minecraft:dark_oak_slab";
kM["DarkPrismarineSlab"] = "minecraft:dark_prismarine_slab";
kM["DeadBrainCoralBlock"] = "minecraft:dead_brain_coral_block";
kM["DeadBubbleCoral"] = "minecraft:dead_bubble_coral";
kM["DeadFireCoral"] = "minecraft:dead_fire_coral";
kM["DeadFireCoralFan"] = "minecraft:dead_fire_coral_fan";
kM["DeadHornCoral"] = "minecraft:dead_horn_coral";
kM["DeadHornCoralBlock"] = "minecraft:dead_horn_coral_block";
kM["DeadTubeCoral"] = "minecraft:dead_tube_coral";
kM["Deadbush"] = "minecraft:deadbush";
kM["DeepslateBrickSlab"] = "minecraft:deepslate_brick_slab";
kM["DeepslateBrickStairs"] = "minecraft:deepslate_brick_stairs";
kM["DeepslateBrickWall"] = "minecraft:deepslate_brick_wall";
kM["DeepslateEmeraldOre"] = "minecraft:deepslate_emerald_ore";
kM["DeepslateGoldOre"] = "minecraft:deepslate_gold_ore";
kM["DeepslateLapisOre"] = "minecraft:deepslate_lapis_ore";
kM["DeepslateRedstoneOre"] = "minecraft:deepslate_redstone_ore";
kM["DeepslateTileStairs"] = "minecraft:deepslate_tile_stairs";
kM["DeepslateTiles"] = "minecraft:deepslate_tiles";
kM["Diamond"] = "minecraft:diamond";
kM["DiamondBlock"] = "minecraft:diamond_block";
kM["DiamondBoots"] = "minecraft:diamond_boots";
kM["DiamondChestplate"] = "minecraft:diamond_chestplate";
kM["DiamondHorseArmor"] = "minecraft:diamond_horse_armor";
kM["DiamondSword"] = "minecraft:diamond_sword";
kM["Diorite"] = "minecraft:diorite";
kM["DioriteSlab"] = "minecraft:diorite_slab";
kM["DioriteWall"] = "minecraft:diorite_wall";
kM["Dirt"] = "minecraft:dirt";
kM["DonkeySpawnEgg"] = "minecraft:donkey_spawn_egg";
kM["DragonHead"] = "minecraft:dragon_head";
kM["DriedKelpBlock"] = "minecraft:dried_kelp_block";
kM["EchoShard"] = "minecraft:echo_shard";
kM["Egg"] = "minecraft:egg";
kM["ElderGuardianSpawnEgg"] = "minecraft:elder_guardian_spawn_egg";
kM["Elytra"] = "minecraft:elytra";
kM["EmptyMap"] = "minecraft:empty_map";
kM["EnchantedBook"] = "minecraft:enchanted_book";
kM["EndBrickStairs"] = "minecraft:end_brick_stairs";
kM["EndBricks"] = "minecraft:end_bricks";
kM["EnderEye"] = "minecraft:ender_eye";
kM["EnderPearl"] = "minecraft:ender_pearl";
kM["EndermanSpawnEgg"] = "minecraft:enderman_spawn_egg";
kM["EndermiteSpawnEgg"] = "minecraft:endermite_spawn_egg";
kM["ExposedCopperBars"] = "minecraft:exposed_copper_bars";
kM["ExposedCopperBulb"] = "minecraft:exposed_copper_bulb";
kM["ExposedCopperChest"] = "minecraft:exposed_copper_chest";
kM["EyeArmorTrimSmithingTemplate"] =
  "minecraft:eye_armor_trim_smithing_template";
kM["Farmland"] = "minecraft:farmland";
kM["FieldMasonedBannerPattern"] = "minecraft:field_masoned_banner_pattern";
kM["FireflyBush"] = "minecraft:firefly_bush";
kM["FireworkRocket"] = "minecraft:firework_rocket";
kM["FireworkStar"] = "minecraft:firework_star";
kM["FishingRod"] = "minecraft:fishing_rod";
kM["FletchingTable"] = "minecraft:fletching_table";
kM["Flint"] = "minecraft:flint";
kM["FlowerBannerPattern"] = "minecraft:flower_banner_pattern";
kM["FlowerPot"] = "minecraft:flower_pot";
kM["FloweringAzalea"] = "minecraft:flowering_azalea";
kM["FoxSpawnEgg"] = "minecraft:fox_spawn_egg";
kM["FrogSpawn"] = "minecraft:frog_spawn";
kM["FrogSpawnEgg"] = "minecraft:frog_spawn_egg";
kM["FrostedIce"] = "minecraft:frosted_ice";
kM["GhastTear"] = "minecraft:ghast_tear";
kM["GlowInkSac"] = "minecraft:glow_ink_sac";
kM["GlowLichen"] = "minecraft:glow_lichen";
kM["GoatHorn"] = "minecraft:goat_horn";
kM["GoldBlock"] = "minecraft:gold_block";
kM["GoldIngot"] = "minecraft:gold_ingot";
kM["GoldOre"] = "minecraft:gold_ore";
kM["GoldenHoe"] = "minecraft:golden_hoe";
kM["Granite"] = "minecraft:granite";
kM["GraniteStairs"] = "minecraft:granite_stairs";
kM["GrassBlock"] = "minecraft:grass_block";
kM["Gravel"] = "minecraft:gravel";
kM["GrayBundle"] = "minecraft:gray_bundle";
kM["GrayCandle"] = "minecraft:gray_candle";
kM["GrayCarpet"] = "minecraft:gray_carpet";
kM["GrayShulkerBox"] = "minecraft:gray_shulker_box";
kM["GrayTerracotta"] = "minecraft:gray_terracotta";
kM["GreenBundle"] = "minecraft:green_bundle";
kM["GreenCandle"] = "minecraft:green_candle";

function bb(kM) {
  const nN = lI;
  return !!kM[nN(1058)][nN(6285)]()[nN(1338)];
}
function bc(kM) {
  const nO = lI;
  let kN = kM["permutation"][nO(6285)]()[
      nO(3700)
    ]
      ? kM["below"]()
      : kM[nO(5681)](),
    kO = bb(kM),
    kQ = kO ? nO(3192) : nO(2025);
  kN &&
    (kN[nO(5769)](
      kN[nO(1058)]["withState"](
        "solariscore:open_bit",
        !kO,
      ),
    ),
    kM[nO(5769)](
      kM[nO(1058)]["withState"](nO(1338), !kO),
    ),
    kM[nO(4138)][nO(364)](kQ, kM[nO(1072)]));
}
var bf = class {
    constructor() {
      const nP = lI;
      ((this[nP(5557)] = this[nP(5557)]["bind"](this)),
        (this[
          "onPlayerInteract"
        ] = this[nP(753)]["bind"](this)),
        (this[nP(593)] = this[nP(593)][nP(4779)](this)));
    }
    [lI(5557)](kM) {
      const nQ = lI;
      let { block: kN, permutationToPlace: kO } = kM,
        kQ = kO[nQ(6285)](),
        kR = kQ[nQ(3564)],
        kS = kN[nQ(2963)](),
        kT = kN[nQ(4648)](),
        kV = kN[nQ(2975)](),
        kW = kN[nQ(2983)](),
        kY = (l1, l2) => ({
          "left": [
            !l1?.["isAir"],
            !l1?.[nQ(5681)]()?.[nQ(1456)],
          ][nQ(3166)](Boolean)[nQ(1769)],
          "right": [
            !l2?.["isAir"],
            !l2?.["above"]()?.[nQ(1456)],
          ][nQ(3166)](Boolean)[nQ(1769)],
        }),
        kZ,
        l0;
      switch (kR) {
        case nQ(4648):
          ((kZ = kS), (l0 = kW));
          break;
        case nQ(2963):
          ((kZ = kV), (l0 = kT));
          break;
        case nQ(2975):
          ((kZ = kW), (l0 = kS));
          break;
        case "west":
          ((kZ = kT), (l0 = kV));
          break;
      }
      if (kZ && l0) {
        let { left: l1, right: l2 } = kY(kZ, l0);
        (l1 > l2 || l0?.[nQ(4944)] === kO["type"]["id"]) &&
          (kQ[nQ(4583)] = true);
      }
      kM[nQ(1506)] = ag[nQ(2253)](kO["type"]["id"], kQ);
    }
    [lI(593)]({ block: kM, powerLevel: kN }) {
      let kO = bb(kM);
      ((kN && !kO) || (!kN && kO)) && bc(kM);
    }
    [lI(753)]({ block: kM }) {
      bc(kM);
    }
  },
  bg = 1 / 3,
  bh = 1 / 100;
function bj(kM, kN) {
  const nR = lI;
  let { hatch_only_at_night: kO, nest_block: kQ } = kN;
  if (kQ && kM[nR(4841)]()?.[nR(4944)] !== kQ) return false;
  if (kO) {
    let kR = am[nR(5697)]();
    if (kR >= 21600 && kR <= 22550) return true;
  }
  return Math["random"]() < 0.002;
}
function bk(kM, kN) {
  const nS = lI;
  if (kN["sensitive"]) {
    let { permutation: kO } = kM,
      kQ = kM[nS(1592)](),
      kR = Number(kO["getState"](nS(3307)));
    if (kR <= 0) {
      kM[nS(4138)][nS(4705)](
        nS(1855) +
          kQ["x"] +
          " " +
          kQ["y"] +
          " " +
          kQ["z"] +
          nS(5724),
      );
      return;
    }
    let kS = kO["withState"](
      "solariscore:egg_count",
      kR - 1,
    );
    (kM[nS(5769)](kS),
      kM["dimension"][nS(364)](
        kN["break_sound"] ?? nS(1783),
        kQ,
      ));
  }
}
var bp = class {
    constructor() {
      const nT = lI;
      ((this[nT(5557)] = this[nT(5557)][nT(4779)](this)),
        (this[nT(5117)] = this[nT(5117)][nT(4779)](this)),
        (this[nT(2730)] =
          this["onPlayerBreak"][
            nT(4779)
          ](this)),
        (this[nT(753)] = this[nT(753)][nT(4779)](this)),
        (this[nT(3959)] = this[nT(3959)]["bind"](this)),
        (this[nT(2698)] = this[nT(2698)][nT(4779)](this)));
    }
    [lI(5557)]({ block: kM, player: kN }, { params: kO }) {
      const nU = lI;
      if (kN) {
        let { nest_block: kQ } = kO;
        if (kM[nU(4841)]()?.[nU(4944)] === kQ) {
          let kR = kM[nU(1592)]();
          ak["run"](() =>
            kM[nU(4138)][nU(3842)](
              "minecraft:crop_growth_emitter",
              kR,
            ),
          );
        }
      }
    }
    [lI(5117)]({ block: kM, entity: kN }, { params: kO }) {
      const nV = lI;
      if (kN) {
        let kQ = kO;
        !kQ[
          "ignored_entities"
        ]?.[nV(1544)](kN?.[nV(4944)]) &&
          Math[nV(2667)]() < bg &&
          bk(kM, kQ);
      }
    }
    [lI(2730)]({ block: kM, brokenBlockPermutation: kN, player: kO }) {
      const nW = lI;
      if (kO && kO[nW(1479)]() === aj[nW(470)]) {
        let kQ = kM["center"](),
          kR = Number(
            kN[nW(2294)](
              "solariscore:egg_count",
            ),
          ),
          kS = aM[nW(2607)](kO, ah["Mainhand"]),
          kT = [];
        for (let kV = 0; kV < kR; kV++) {
          let kW = am[
            "getLootTableManager"
          ]()[nW(6415)](kN, kS);
          kW && kT[nW(4079)](...kW);
        }
        for (let kY of kT) kM[nW(4138)][nW(2836)](kY, kQ);
      }
    }
    ["onPlayerInteract"](
      { block: kM, dimension: kN, player: kO },
      { params: kQ },
    ) {
      const nX = lI;
      if (
        kO &&
        aM["getEquippedItem"](
          kO,
          ah[nX(1866)],
        )?.[nX(4944)] === kM["typeId"]
      ) {
        let { add_egg_sound: kR, max_eggs_per_block: kS } = kQ,
          { permutation: kT } = kM,
          kV = Number(
            kT[nX(2294)](
              "solariscore:egg_count",
            ),
          );
        if (++kV >= (kS ?? 1)) return;
        let kW = kT["withState"](nX(3307), kV),
          kY = kM["center"]();
        (kM[nX(5769)](kW),
          kN[nX(364)](kR ?? nX(1783), kY),
          aP[nX(4815)](kO));
      }
    }
    [lI(3959)]({ block: kM, dimension: kN }, { params: kO }) {
      const nY = lI;
      let kQ = kO,
        { crack_sound: kR, drop_sound: kS, entity_id: kT } = kQ;
      if (bj(kM, kQ)) {
        let { permutation: kV } = kM,
          kW = kM[nY(1592)](),
          kY = String(kV[nY(2294)](nY(2173)));
        if (kY === "max_cracked") {
          let l0 = Number(kV[nY(2294)](nY(3307)));
          (kN["playSound"](kS ?? "", kW),
            kN[nY(4705)](
              nY(1855) +
                kW["x"] +
                " " +
                kW["y"] +
                " " +
                kW["z"] +
                " air [] destroy",
            ));
          for (let l1 = 0; l1 <= l0; l1++)
            kN["spawnEntity"](kT, kW);
          return;
        }
        let kZ = kV[nY(1559)](
          "solariscore:cracked_state",
          kY === nY(1871) ? nY(4426) : nY(4458),
        );
        (kM[nY(5769)](kZ), kN[nY(364)](kR ?? "", kW));
      }
    }
    ["onStepOn"](
      { block: kM, entity: kN },
      { params: kO },
    ) {
      const nZ = lI;
      if (kN) {
        let kQ = kO;
        !kQ[nZ(4072)]?.[nZ(1544)](kN?.[nZ(4944)]) &&
          Math[nZ(2667)]() < bh &&
          bk(kM, kQ);
      }
    }
  },
  bq = [
    new aC(1, 0, 0),
    new aC(-1, 0, 0),
    new aC(0, 0, 1),
    new aC(0, 0, -1),
  ];
function br(kM, kN) {
  const o0 = lI;
  if (Math[o0(2667)]() > 0.25) return;
  let kO = bq[Math[o0(5272)](Math[o0(2667)]() * bq[o0(1769)])],
    kQ = kM[o0(3757)](kO);
  kQ?.[o0(4944)] === kN[o0(4022)] &&
    kQ["above"]()?.[o0(1456)] &&
    kQ[o0(4475)](kM[o0(4944)]);
}
var bu = class {
    constructor() {
      const o1 = lI;
      this[o1(3959)] = this[o1(3959)][o1(4779)](this);
    }
    [lI(3959)]({ block: kM }, { params: kN }) {
      const o2 = lI;
      let kO = kM[o2(5681)]();
      if (kO && kO[o2(4368)]() === 0) {
        let { dead_block: kQ } = kN;
        kM[o2(4475)](kQ);
      } else br(kM, kN);
    }
  },
  bv = class {
    constructor() {
      const o3 = lI;
      this[o3(3959)] = this[o3(3959)][o3(4779)](this);
    }
    [lI(3959)]({ block: kM, dimension: kN }, { params: kO }) {
      const o4 = lI;
      if (
        Math[o4(2667)]() *
          aq[o4(4964)][
            "randomTickSpeed"
          ] <=
          0.2 &&
        kM[o4(4841)]()[o4(1456)]
      ) {
        let { color: kQ } = kO,
          kR = new ap();
        (kQ && kR[o4(3528)](o4(1589), aH[o4(950)](kQ)),
          kN[o4(3842)](o4(2360), kM[o4(1592)](), kR));
      }
    }
  },
  bw = class {
    constructor() {
      const o5 = lI;
      this[o5(3959)] =
        this["onRandomTick"][o5(4779)](
          this,
        );
    }
    ["onRandomTick"](
      { block: kM, dimension: kN },
      { params: kO },
    ) {
      const o6 = lI;
      let { particle: kQ, spawn_rate: kR } = kO;
      if (
        Math[o6(2667)]() *
          au["gameRules"][o6(2433)] <=
        kR
      )
        try {
          kM["above"]()["isAir"] &&
            kN["spawnParticle"](
              kQ,
              kM["center"](),
            );
        } catch {}
    }
  };
function bx(kM, kN) {
  const o7 = lI;
  let { feature: kO } = kN;
  kM[o7(4138)][o7(2271)](kO, kM[o7(1072)]) && kM[o7(4475)](o7(1422));
}
var by = class {
    constructor() {
      const o8 = lI;
      ((this[
        "onPlayerInteract"
      ] = this[o8(753)][o8(4779)](this)),
        (this[o8(3959)] = this[o8(3959)]["bind"](this)));
    }
    [lI(753)]({ block: kM, player: kN }, { params: kO }) {
      const o9 = lI;
      if (kN) {
        let kQ = aM[
          "getEquippedItem"
        ](kN, av[o9(1866)]);
        if (
          !kQ ||
          kQ[o9(4944)] !==
            "minecraft:bone_meal"
        )
          return;
        let { permutation: kR } = kM,
          kS = Number(kR[o9(2294)](o9(5864)));
        if (
          (b6(kM),
          aP["decrementStack"](kN),
          kN[o9(1479)]() === aw[o9(6336)])
        ) {
          bx(kM, kO);
          return;
        }
        if (Math[o9(2667)]() < 0.45) {
          let kT = Math[o9(501)](1, kS + 1),
            kV = kR[o9(1559)](o9(5864), kT);
          (kM[o9(5769)](kV), kT === 1 && bx(kM, kO));
        }
      }
    }
    [lI(3959)]({ block: kM }, { params: kN }) {
      const ob = lI;
      let { permutation: kO } = kM,
        kQ = Number(kO[ob(2294)](ob(5864)));
      if (kQ === 1) bx(kM, kN);
      else {
        let kR = kO[ob(1559)](ob(5864), kQ + 1);
        kM[ob(5769)](kR);
      }
    }
  },
  bz = class {
    constructor() {
      const oc = lI;
      ((this[oc(1695)] =
        this["onHitEntity"][oc(4779)](this)),
        (this[oc(5901)] =
          this["onMineBlock"][oc(4779)](
            this,
          )));
    }
    ["onHitEntity"]({ hitEntity: kM }) {
      const of = lI;
      aP[of(5644)](kM, 1);
    }
    ["onMineBlock"]({ source: kM }) {
      const og = lI;
      aP[og(5644)](kM, 1);
    }
  },
  bA = class l3 {
    constructor(kM, kN) {
      const oh = lI;
      ((this[oh(4431)] = kM), (this[oh(4788)] = kN));
      let kO = this["provider"][oh(5491)](kN);
      this[oh(1715)] = typeof kO == oh(3205) ? this[oh(3749)](kO) : {};
    }
    static [lI(4040)] = new WeakMap();
    [lI(1715)];
    [lI(2094)] = false;
    [lI(2160)];
    static [lI(5816)](kM, kN) {
      const oj = lI;
      if (kM instanceof ax && !kM[oj(1617)]) return;
      this["instances"][oj(6223)](kM) ||
        this[oj(4040)]["set"](kM, new Map());
      let kO = this[oj(4040)][oj(754)](kM);
      return (
        kO[oj(6223)](kN) || kO[oj(2561)](kN, new l3(kM, kN)),
        kO[oj(754)](kN)
      );
    }
    get ["id"]() {
      return this["dataId"];
    }
    [lI(2772)]() {
      const ok = lI;
      ((this[ok(1715)] = {}), this[ok(1141)]());
    }
    [lI(1140)](kM) {
      const om = lI;
      this[om(6223)](kM) &&
        (delete this["data"][kM], this[om(3174)]());
    }
    ["forEach"](kM) {
      const op = lI;
      for (let kN in this["data"]) kM(kN, this[op(1715)][kN]);
    }
    ["get"](kM) {
      const oq = lI;
      return this[oq(1715)][kM];
    }
    [lI(6210)]() {
      const ou = lI;
      return { ...this[ou(1715)] };
    }
    [lI(6223)](kM) {
      return kM in this["data"];
    }
    [lI(4366)]() {
      const ov = lI;
      return Object["keys"](this[ov(1715)]);
    }
    [lI(2561)](kM, kN) {
      const ow = lI;
      ((this[ow(1715)][kM] = kN), this[ow(3174)]());
    }
    [lI(1141)]() {
      const ox = lI;
      if (
        this[ox(4431)] instanceof az ||
        this["provider"][ox(1617)]
      ) {
        let kM = this[ox(4657)]();
        if (kM === this[ox(2160)]) return;
        ((this[ox(2160)] = kM),
          this["provider"][ox(679)](
            this[ox(4788)],
            kM,
          ));
      }
    }
    [lI(4657)]() {
      const oy = lI;
      return JSON[oy(2328)](this[oy(1715)]);
    }
    [lI(3749)](kM) {
      const oz = lI;
      try {
        return JSON[oz(3874)](kM);
      } catch {
        return {};
      }
    }
    [lI(3174)]() {
      const oA = lI;
      this[oA(2094)] ||
        ((this[oA(2094)] = true),
        ay["runTimeout"](() => {
          const oB = oA;
          (this["save"](), (this[oB(2094)] = false));
        }, 2));
    }
  };
function bB(kM, kN) {
  const oC = lI;
  let kO = bA[oC(5816)](kM, kN);
  if (kO instanceof bA) return kO;
  throw new Error(
    "Inst\u00e2ncia de DynamicDatabase n\u00e3o encontrada para o provedor fornecido.",
  );
}
var bC = {
    "solariscore:crop": b9,
    "solariscore:door": bf,
    "solariscore:egg": bp,
    "solariscore:grass": bu,
    "solariscore:leaves":
      bv,
    "solariscore:particle_emitter":
      bw,
    "solariscore:sapling":
      by,
  },
  bD = {
    "solariscore:durability_sensor":
      bz,
  },
  bE = class {
    [lI(595)](kM) {
      const oD = lI;
      S[oD(4007)][oD(5792)][oD(3424)](({ blockComponentRegistry: kN }) => {
        const oE = oD;
        for (let kO of kM) {
          let kQ = bC[kO];
          kQ && kN[oE(668)](kO, new kQ());
        }
      });
    }
    [lI(964)](kM) {
      const oF = lI;
      S["beforeEvents"][oF(5792)][
        oF(3424)
      ](({ itemComponentRegistry: kN }) => {
        const oG = oF;
        for (let kO of kM) {
          let kQ = bD[kO];
          kQ && kN[oG(668)](kO, new kQ());
        }
      });
    }
  },
  bF = new bE(),
  bG = class {
    [lI(2752)] = new Map();
    [lI(4679)](kM, kN) {
      const oH = lI;
      let kO = this["eventsMap"][oH(754)](kM);
      if (kO) {
        for (let kQ of kO) kQ(kN);
      }
    }
    ["on"](kM, kN) {
      const oI = lI;
      let kO = this["eventsMap"][oI(754)](kM);
      (kO || ((kO = new Set()), this[oI(2752)][oI(2561)](kM, kO)),
        kO[oI(1468)](kN));
    }
    [lI(3667)](kM, kN) {
      const oJ = lI;
      let kO = this[oJ(2752)][oJ(754)](kM);
      kO &&
        (kO[oJ(1140)](kN),
        kO[oJ(2006)] ||
          this["eventsMap"][oJ(1140)](kM));
    }
  },
  bH = new bG();
import {
  EntityDamageCause as bI,
  EquipmentSlot as bJ,
  Player as bK,
  system as bL,
} from "@minecraft/server";
import {
  EquipmentSlot as bM,
  GameMode as bN,
  InputPermissionCategory as bO,
  system as bP,
  world as bQ,
} from "@minecraft/server";
var bR = ((kM) => (
    (kM[lI(5605)] =
      "minecraft:bamboo_jungle"),
    (kM[lI(1666)] =
      "minecraft:bamboo_jungle_hills"),
    (kM[lI(658)] = lI(1035)),
    (kM["Beach"] = lI(5636)),
    (kM["BirchForest"] = lI(1583)),
    (kM[lI(4126)] = lI(3486)),
    (kM[
      "BirchForestHillsMutated"
    ] = lI(6414)),
    (kM[lI(4997)] = lI(5473)),
    (kM[lI(1827)] =
      "minecraft:cherry_grove"),
    (kM[lI(4894)] = lI(2880)),
    (kM[lI(1623)] = lI(5977)),
    (kM[lI(3489)] = lI(1328)),
    (kM[lI(1051)] = lI(1803)),
    (kM["ColdTaigaMutated"] =
      lI(6175)),
    (kM[lI(5161)] =
      "minecraft:crimson_forest"),
    (kM[lI(1915)] = lI(3124)),
    (kM[lI(1032)] = lI(6399)),
    (kM[lI(3970)] = lI(3428)),
    (kM[
      "DeepLukewarmOcean"
    ] = lI(2837)),
    (kM["DeepOcean"] = lI(4748)),
    (kM[lI(3366)] =
      "minecraft:deep_warm_ocean"),
    (kM[lI(2242)] = lI(1746)),
    (kM[lI(2585)] = lI(2485)),
    (kM[lI(1093)] = lI(3248)),
    (kM[lI(2205)] = lI(5884)),
    (kM["ExtremeHills"] =
      "minecraft:extreme_hills"),
    (kM["ExtremeHillsEdge"] =
      lI(4055)),
    (kM[lI(576)] =
      "minecraft:extreme_hills_mutated"),
    (kM[lI(3595)] = lI(1103)),
    (kM[lI(2299)] = lI(1144)),
    (kM["FlowerForest"] = lI(3165)),
    (kM[lI(6266)] = lI(5878)),
    (kM[lI(3596)] =
      "minecraft:forest_hills"),
    (kM[lI(2284)] = lI(1939)),
    (kM[lI(4109)] =
      "minecraft:frozen_peaks"),
    (kM["FrozenRiver"] = lI(1407)),
    (kM[lI(3249)] = lI(3112)),
    (kM[lI(5963)] = lI(1997)),
    (kM[lI(1982)] = lI(6026)),
    (kM[lI(5212)] = lI(4596)),
    (kM["IcePlainsSpikes"] =
      lI(4369)),
    (kM[lI(1049)] =
      "minecraft:jagged_peaks"),
    (kM["Jungle"] = lI(1682)),
    (kM[lI(5419)] = lI(1253)),
    (kM[lI(3125)] = lI(4755)),
    (kM["JungleHills"] =
      "minecraft:jungle_hills"),
    (kM[lI(1905)] = lI(5115)),
    (kM[lI(1659)] =
      "minecraft:legacy_frozen_ocean"),
    (kM["LukewarmOcean"] = lI(956)),
    (kM[lI(3969)] = lI(3423)),
    (kM["MangroveSwamp"] = lI(3146)),
    (kM[lI(613)] = lI(5059)),
    (kM[lI(5946)] = lI(6419)),
    (kM[lI(499)] = lI(2301)),
    (kM[lI(3213)] =
      "minecraft:mesa"),
    (kM[lI(5091)] = lI(1148)),
    (kM[lI(4876)] =
      "minecraft:mesa_plateau"),
    (kM[
      "MesaPlateauMutated"
    ] = lI(4752)),
    (kM["MesaPlateauStone"] =
      "minecraft:mesa_plateau_stone"),
    (kM[lI(5506)] =
      "minecraft:mesa_plateau_stone_mutated"),
    (kM[lI(2869)] =
      "minecraft:mushroom_island"),
    (kM[lI(3459)] = lI(3357)),
    (kM[lI(2550)] =
      "minecraft:ocean"),
    (kM[lI(2727)] = lI(4437)),
    (kM[lI(4086)] = lI(5657)),
    (kM[
      "RedwoodTaigaHillsMutated"
    ] = lI(6444)),
    (kM[lI(5732)] = lI(5323)),
    (kM[lI(2103)] = lI(3227)),
    (kM[lI(2003)] = lI(2724)),
    (kM[lI(2017)] = lI(1492)),
    (kM[lI(1530)] = lI(1334)),
    (kM[lI(5077)] = lI(3666)),
    (kM["SavannaPlateau"] =
      "minecraft:savanna_plateau"),
    (kM[lI(4766)] = lI(5383)),
    (kM[lI(4288)] = lI(6110)),
    (kM[lI(2717)] = lI(6130)),
    (kM[lI(808)] = lI(5821)),
    (kM[lI(6318)] = lI(5591)),
    (kM[lI(826)] = lI(4088)),
    (kM[lI(3406)] = lI(3572)),
    (kM["SwamplandMutated"] =
      lI(1323)),
    (kM[lI(6320)] = lI(4543)),
    (kM["TaigaHills"] = lI(6391)),
    (kM[lI(3202)] =
      "minecraft:taiga_mutated"),
    (kM[lI(3795)] = lI(4824)),
    (kM[lI(913)] = lI(2942)),
    (kM[lI(4266)] = lI(3986)),
    kM
  ))(bR || {}),
  bS = ((kM) => (
    (kM[lI(929)] = lI(862)),
    (kM[lI(4867)] = lI(4793)),
    (kM["AcaciaDoubleSlab"] =
      lI(2654)),
    (kM["AcaciaFence"] = lI(2696)),
    (kM[lI(2243)] = lI(931)),
    (kM[lI(5453)] = lI(3892)),
    (kM[lI(3417)] = lI(1526)),
    (kM["AcaciaLog"] =
      "minecraft:acacia_log"),
    (kM["AcaciaPlanks"] = lI(1632)),
    (kM[lI(442)] = lI(563)),
    (kM[lI(984)] = lI(2048)),
    (kM[lI(2729)] =
      "minecraft:acacia_shelf"),
    (kM[lI(5317)] =
      "minecraft:acacia_slab"),
    (kM[lI(5596)] = lI(2882)),
    (kM[lI(2184)] = lI(5135)),
    (kM[lI(3735)] = lI(4564)),
    (kM[lI(5216)] = lI(883)),
    (kM["AcaciaWood"] =
      "minecraft:acacia_wood"),
    (kM[lI(666)] =
      "minecraft:activator_rail"),
    (kM[lI(6222)] = lI(1422)),
    (kM[lI(829)] = lI(5222)),
    (kM[lI(6335)] = lI(404)),
    (kM[lI(5070)] =
      "minecraft:amethyst_block"),
    (kM[lI(5385)] = lI(3217)),
    (kM[lI(4051)] = lI(5826)),
    (kM["Andesite"] = lI(4883)),
    (kM[lI(3178)] = lI(3371)),
    (kM[lI(551)] = lI(1764)),
    (kM[lI(3334)] = lI(5246)),
    (kM[lI(3932)] = lI(4213)),
    (kM["Anvil"] = lI(820)),
    (kM["Azalea"] = lI(2751)),
    (kM[lI(2537)] = lI(2126)),
    (kM[lI(5746)] = lI(6020)),
    (kM[lI(3845)] = lI(6331)),
    (kM[lI(3893)] = lI(3314)),
    (kM[lI(3622)] =
      "minecraft:bamboo_block"),
    (kM["BambooButton"] = lI(2712)),
    (kM[lI(4773)] = lI(414)),
    (kM["BambooDoubleSlab"] =
      "minecraft:bamboo_double_slab"),
    (kM[lI(4332)] = lI(1562)),
    (kM["BambooFenceGate"] =
      lI(6350)),
    (kM[lI(3452)] = lI(4030)),
    (kM[lI(1429)] = lI(1680)),
    (kM[lI(6096)] = lI(4525)),
    (kM[lI(936)] = lI(5068)),
    (kM[
      "BambooMosaicStairs"
    ] = lI(2715)),
    (kM["BambooPlanks"] =
      "minecraft:bamboo_planks"),
    (kM[lI(6030)] =
      "minecraft:bamboo_pressure_plate"),
    (kM[lI(1755)] =
      "minecraft:bamboo_sapling"),
    (kM["BambooShelf"] = lI(2197)),
    (kM[lI(3049)] =
      "minecraft:bamboo_slab"),
    (kM[lI(4742)] = lI(3254)),
    (kM[lI(2846)] = lI(6376)),
    (kM[lI(2307)] = lI(1657)),
    (kM["BambooWallSign"] =
      lI(4133)),
    (kM["Barrel"] = lI(5928)),
    (kM[lI(1600)] = lI(735)),
    (kM[lI(2948)] = lI(1494)),
    (kM[lI(4271)] =
      "minecraft:beacon"),
    (kM[lI(3113)] = lI(6119)),
    (kM[lI(1364)] = lI(3695)),
    (kM[lI(3216)] =
      "minecraft:bee_nest"),
    (kM["Beehive"] = lI(2116)),
    (kM[lI(1498)] = lI(5301)),
    (kM["Bell"] = lI(1949)),
    (kM[lI(3614)] = lI(2646)),
    (kM[lI(1370)] = lI(3014)),
    (kM["BirchDoor"] = lI(2001)),
    (kM["BirchDoubleSlab"] =
      lI(1876)),
    (kM[lI(4802)] =
      "minecraft:birch_fence"),
    (kM[lI(3570)] = lI(1609)),
    (kM["BirchHangingSign"] =
      lI(530)),
    (kM[lI(5333)] = lI(2258)),
    (kM[lI(1236)] = lI(6039)),
    (kM[lI(6173)] = lI(5485)),
    (kM[
      "BirchPressurePlate"
    ] = lI(2526)),
    (kM[lI(3259)] =
      "minecraft:birch_sapling"),
    (kM[lI(3676)] = lI(356)),
    (kM[lI(6185)] = lI(954)),
    (kM[lI(897)] =
      "minecraft:birch_stairs"),
    (kM[lI(1226)] = lI(6373)),
    (kM["BirchTrapdoor"] = lI(565)),
    (kM["BirchWallSign"] = lI(5278)),
    (kM[lI(2860)] =
      "minecraft:birch_wood"),
    (kM["BlackCandle"] = lI(3657)),
    (kM[lI(2309)] =
      "minecraft:black_candle_cake"),
    (kM["BlackCarpet"] = lI(3793)),
    (kM[lI(1306)] = lI(5168)),
    (kM[lI(3446)] = lI(5043)),
    (kM[lI(5219)] = lI(926)),
    (kM[lI(2331)] =
      "minecraft:black_shulker_box"),
    (kM[lI(2298)] = lI(5102)),
    (kM[lI(5381)] = lI(3077)),
    (kM[lI(5881)] = lI(518)),
    (kM[lI(4249)] = lI(3866)),
    (kM[lI(4392)] = lI(6151)),
    (kM[lI(4913)] = lI(1772)),
    (kM[lI(3577)] = lI(5588)),
    (kM["BlackstoneStairs"] =
      "minecraft:blackstone_stairs"),
    (kM[lI(1285)] = lI(3448)),
    (kM["BlastFurnace"] = lI(4356)),
    (kM[lI(4907)] = lI(3847)),
    (kM[lI(4269)] = lI(3442)),
    (kM["BlueCarpet"] = lI(6241)),
    (kM[lI(3437)] = lI(3869)),
    (kM[lI(4670)] = lI(4513)),
    (kM[lI(6229)] = lI(535)),
    (kM[lI(2065)] =
      "minecraft:blue_ice"),
    (kM["BlueOrchid"] = lI(3203)),
    (kM[lI(5745)] = lI(434)),
    (kM[lI(2023)] = lI(513)),
    (kM[lI(3573)] = lI(2495)),
    (kM[lI(4292)] = lI(2641)),
    (kM[lI(1424)] = lI(6107)),
    (kM[lI(4318)] = lI(6041)),
    (kM[lI(3402)] = lI(4934)),
    (kM[lI(4532)] = lI(1480)),
    (kM[lI(2247)] = lI(2688)),
    (kM[lI(3121)] = lI(3474)),
    (kM["BrainCoralFan"] =
      "minecraft:brain_coral_fan"),
    (kM[lI(4418)] = lI(3488)),
    (kM[lI(6236)] = lI(524)),
    (kM[lI(4522)] = lI(5667)),
    (kM["BrickDoubleSlab"] =
      lI(5125)),
    (kM[lI(6074)] = lI(3368)),
    (kM[lI(5702)] = lI(3061)),
    (kM["BrickWall"] = lI(3586)),
    (kM[lI(1067)] = lI(2541)),
    (kM[lI(1645)] = lI(6271)),
    (kM["BrownCarpet"] = lI(1576)),
    (kM["BrownConcrete"] =
      "minecraft:brown_concrete"),
    (kM[lI(5345)] = lI(4711)),
    (kM[lI(5660)] = lI(905)),
    (kM[lI(4068)] = lI(3076)),
    (kM[
      "BrownMushroomBlock"
    ] =
      "minecraft:brown_mushroom_block"),
    (kM["BrownShulkerBox"] =
      lI(573)),
    (kM[lI(2333)] = lI(1631)),
    (kM[lI(6053)] = lI(5389)),
    (kM[lI(1242)] = lI(4524)),
    (kM[lI(896)] = lI(3247)),
    (kM[lI(6378)] = lI(1973)),
    (kM["BubbleCoral"] = lI(3936)),
    (kM[lI(2428)] = lI(6403)),
    (kM["BubbleCoralFan"] =
      lI(497)),
    (kM[
      "BubbleCoralWallFan"
    ] =
      "minecraft:bubble_coral_wall_fan"),
    (kM[lI(4188)] =
      "minecraft:budding_amethyst"),
    (kM[lI(5774)] = lI(4092)),
    (kM["Cactus"] =
      "minecraft:cactus"),
    (kM["CactusFlower"] = lI(2119)),
    (kM["Cake"] = lI(3742)),
    (kM[lI(3791)] =
      "minecraft:calcite"),
    (kM[lI(4627)] = lI(2008)),
    (kM["Camera"] = lI(4402)),
    (kM[lI(6126)] =
      "minecraft:campfire"),
    (kM[lI(4424)] = lI(5927)),
    (kM[lI(5187)] =
      "minecraft:candle_cake"),
    (kM[lI(2000)] =
      "minecraft:carrots"),
    (kM[lI(2813)] =
      "minecraft:cartography_table"),
    (kM[lI(4019)] =
      "minecraft:carved_pumpkin"),
    (kM[lI(1053)] = lI(2430)),
    (kM[lI(4673)] =
      "minecraft:cave_vines"),
    (kM[lI(1590)] =
      "minecraft:cave_vines_body_with_berries"),
    (kM[lI(4662)] =
      "minecraft:cave_vines_head_with_berries"),
    (kM[lI(6253)] = lI(1584)),
    (kM[lI(4637)] =
      "minecraft:chemical_heat"),
    (kM[lI(3372)] = lI(3575)),
    (kM["CherryDoor"] = lI(2811)),
    (kM[lI(3316)] = lI(2628)),
    (kM[lI(4778)] = lI(809)),
    (kM[lI(3634)] = lI(2864)),
    (kM[
      "CherryHangingSign"
    ] = lI(6035)),
    (kM[lI(5253)] = lI(2824)),
    (kM[lI(3409)] = lI(3173)),
    (kM["CherryPlanks"] = lI(3044)),
    (kM[lI(6085)] = lI(3347)),
    (kM[lI(5386)] =
      "minecraft:cherry_sapling"),
    (kM[lI(6341)] = lI(5700)),
    (kM["CherrySlab"] =
      "minecraft:cherry_slab"),
    (kM[lI(1969)] = lI(2684)),
    (kM[lI(1484)] = lI(1204)),
    (kM[lI(5350)] =
      "minecraft:cherry_trapdoor"),
    (kM["CherryWallSign"] =
      lI(1634)),
    (kM["CherryWood"] = lI(521)),
    (kM["Chest"] = lI(5873)),
    (kM[lI(3884)] = lI(4987)),
    (kM[lI(2315)] =
      "minecraft:chiseled_bookshelf"),
    (kM[lI(377)] = lI(3407)),
    (kM[
      "ChiseledDeepslate"
    ] = lI(6182)),
    (kM[lI(6080)] = lI(5809)),
    (kM[
      "ChiseledPolishedBlackstone"
    ] = lI(5475)),
    (kM[lI(6294)] = lI(6118)),
    (kM[lI(5207)] = lI(3266)),
    (kM[
      "ChiseledResinBricks"
    ] = lI(4367)),
    (kM[lI(4281)] = lI(6323)),
    (kM[
      "ChiseledStoneBricks"
    ] = lI(425)),
    (kM["ChiseledTuff"] = lI(2817)),
    (kM[lI(2137)] =
      "minecraft:chiseled_tuff_bricks"),
    (kM[lI(6009)] =
      "minecraft:chorus_flower"),
    (kM[lI(3013)] = lI(4792)),
    (kM[lI(5360)] = lI(5531)),
    (kM["ClosedEyeblossom"] =
      lI(5921)),
    (kM[lI(793)] = lI(2924)),
    (kM[lI(1703)] = lI(967)),
    (kM[lI(1626)] = lI(4056)),
    (kM[lI(2639)] =
      "minecraft:cobbled_deepslate"),
    (kM[
      "CobbledDeepslateDoubleSlab"
    ] = lI(5065)),
    (kM[lI(3957)] = lI(3504)),
    (kM[lI(4410)] = lI(469)),
    (kM[lI(5151)] = lI(5276)),
    (kM[lI(367)] = lI(6032)),
    (kM[lI(5966)] = lI(2721)),
    (kM[lI(1165)] = lI(4004)),
    (kM[lI(2800)] =
      "minecraft:cobblestone_wall"),
    (kM[lI(5312)] = lI(3882)),
    (kM[lI(4296)] =
      "minecraft:colored_torch_blue"),
    (kM[lI(2026)] = lI(2756)),
    (kM[lI(403)] = lI(1644)),
    (kM[lI(899)] = lI(1595)),
    (kM[lI(2521)] = lI(775)),
    (kM[lI(1273)] =
      "minecraft:composter"),
    (kM["CompoundCreator"] =
      lI(1694)),
    (kM[lI(555)] = lI(4933)),
    (kM[lI(5009)] = lI(1628)),
    (kM[lI(3534)] = lI(4932)),
    (kM["CopperBulb"] =
      "minecraft:copper_bulb"),
    (kM["CopperChain"] = lI(1985)),
    (kM[lI(596)] = lI(873)),
    (kM["CopperDoor"] = lI(1998)),
    (kM[lI(5704)] = lI(5978)),
    (kM[lI(3069)] =
      "minecraft:copper_grate"),
    (kM["CopperLantern"] = lI(1178)),
    (kM["CopperOre"] = lI(1307)),
    (kM[lI(5003)] = lI(3394)),
    (kM["CopperTrapdoor"] =
      lI(2581)),
    (kM[lI(2038)] = lI(4834)),
    (kM[lI(3678)] =
      "minecraft:cracked_deepslate_bricks"),
    (kM[
      "CrackedDeepslateTiles"
    ] = lI(767)),
    (kM[lI(5337)] = lI(3309)),
    (kM[lI(1137)] = lI(3475)),
    (kM[lI(5048)] = lI(4777)),
    (kM[lI(5576)] = lI(4937)),
    (kM[lI(3432)] = lI(2107)),
    (kM[lI(2028)] =
      "minecraft:creaking_heart"),
    (kM[lI(4923)] = lI(4587)),
    (kM[lI(5302)] = lI(2445)),
    (kM[lI(3851)] = lI(5294)),
    (kM[lI(4137)] =
      "minecraft:crimson_double_slab"),
    (kM[lI(683)] = lI(3439)),
    (kM[lI(2832)] = lI(5906)),
    (kM[lI(1873)] =
      "minecraft:crimson_fungus"),
    (kM[lI(6200)] = lI(4225)),
    (kM[lI(5776)] = lI(429)),
    (kM[lI(3865)] = lI(3105)),
    (kM[lI(2902)] = lI(1756)),
    (kM[
      "CrimsonPressurePlate"
    ] =
      "minecraft:crimson_pressure_plate"),
    (kM[lI(1353)] = lI(727)),
    (kM[lI(901)] = lI(2680)),
    (kM[lI(1159)] = lI(5010)),
    (kM[lI(4473)] = lI(5131)),
    (kM[lI(3950)] = lI(2787)),
    (kM["CrimsonStem"] = lI(444)),
    (kM[lI(5835)] = lI(6380)),
    (kM[lI(3385)] = lI(2829)),
    (kM[lI(5814)] = lI(4978)),
    (kM[lI(605)] =
      "minecraft:cut_copper"),
    (kM[lI(4006)] =
      "minecraft:cut_copper_slab"),
    (kM[lI(5045)] = lI(4272)),
    (kM["CutRedSandstone"] =
      lI(3815)),
    (kM[lI(1079)] =
      "minecraft:cut_red_sandstone_double_slab"),
    (kM[lI(6142)] =
      "minecraft:cut_red_sandstone_slab"),
    (kM[lI(5830)] =
      "minecraft:cut_sandstone"),
    (kM[lI(2695)] = lI(2499)),
    (kM[lI(3991)] = lI(5199)),
    (kM["CyanCandle"] = lI(4136)),
    (kM[lI(6351)] = lI(3530)),
    (kM[lI(3015)] = lI(1656)),
    (kM[lI(3551)] = lI(2719)),
    (kM[lI(5610)] = lI(4811)),
    (kM[lI(2097)] = lI(3662)),
    (kM[lI(5113)] = lI(1490)),
    (kM[lI(2706)] = lI(4474)),
    (kM[
      "CyanStainedGlassPane"
    ] = lI(4187)),
    (kM[lI(4355)] = lI(3677)),
    (kM[lI(1992)] =
      "minecraft:cyan_wool"),
    (kM[lI(3261)] =
      "minecraft:damaged_anvil"),
    (kM["Dandelion"] = lI(3507)),
    (kM[lI(3361)] = lI(1757)),
    (kM[lI(1850)] = lI(2576)),
    (kM[lI(2245)] = lI(4881)),
    (kM[lI(6264)] = lI(3561)),
    (kM[lI(4566)] =
      "minecraft:dark_oak_fence_gate"),
    (kM[lI(4430)] = lI(677)),
    (kM[lI(1324)] = lI(502)),
    (kM[lI(550)] = lI(4346)),
    (kM[lI(772)] = lI(2683)),
    (kM[lI(5527)] = lI(6314)),
    (kM[lI(5624)] = lI(2414)),
    (kM[lI(1063)] = lI(4870)),
    (kM[lI(1987)] =
      "minecraft:dark_oak_slab"),
    (kM["DarkOakStairs"] = lI(957)),
    (kM[lI(3685)] =
      "minecraft:dark_oak_trapdoor"),
    (kM[lI(3910)] = lI(3772)),
    (kM[lI(3687)] = lI(3613)),
    (kM[lI(2638)] =
      "minecraft:dark_prismarine_double_slab"),
    (kM[
      "DarkPrismarineSlab"
    ] = lI(4586)),
    (kM[lI(2664)] = lI(3767)),
    (kM[
      "DarkoakStandingSign"
    ] = lI(1254)),
    (kM["DarkoakWallSign"] =
      lI(5840)),
    (kM["DaylightDetector"] =
      lI(1677)),
    (kM[
      "DaylightDetectorInverted"
    ] =
      "minecraft:daylight_detector_inverted"),
    (kM[lI(5561)] = lI(1245)),
    (kM[
      "DeadBrainCoralBlock"
    ] = lI(2552)),
    (kM[
      "DeadBrainCoralFan"
    ] = lI(1731)),
    (kM[lI(6006)] = lI(1942)),
    (kM["DeadBubbleCoral"] =
      "minecraft:dead_bubble_coral"),
    (kM[lI(5755)] = lI(2823)),
    (kM[
      "DeadBubbleCoralFan"
    ] =
      "minecraft:dead_bubble_coral_fan"),
    (kM[lI(1739)] = lI(2716)),
    (kM["DeadFireCoral"] = lI(3697)),
    (kM[lI(5392)] = lI(1298)),
    (kM[lI(2397)] =
      "minecraft:dead_fire_coral_fan"),
    (kM[lI(642)] =
      "minecraft:dead_fire_coral_wall_fan"),
    (kM["DeadHornCoral"] = lI(580)),
    (kM[
      "DeadHornCoralBlock"
    ] =
      "minecraft:dead_horn_coral_block"),
    (kM[lI(1573)] = lI(4759)),
    (kM[lI(6349)] = lI(6272)),
    (kM[lI(5627)] = lI(1781)),
    (kM[
      "DeadTubeCoralBlock"
    ] = lI(5347)),
    (kM["DeadTubeCoralFan"] =
      lI(3734)),
    (kM[lI(1091)] =
      "minecraft:dead_tube_coral_wall_fan"),
    (kM[lI(5743)] = lI(5488)),
    (kM[lI(2015)] = lI(5240)),
    (kM["Deepslate"] = lI(2620)),
    (kM[lI(6043)] = lI(4639)),
    (kM[lI(2131)] = lI(1197)),
    (kM[
      "DeepslateBrickStairs"
    ] = lI(4372)),
    (kM[lI(2709)] =
      "minecraft:deepslate_brick_wall"),
    (kM[lI(2349)] = lI(1232)),
    (kM[lI(5912)] =
      "minecraft:deepslate_coal_ore"),
    (kM[
      "DeepslateCopperOre"
    ] = lI(3420)),
    (kM[lI(525)] = lI(654)),
    (kM[
      "DeepslateEmeraldOre"
    ] = lI(1345)),
    (kM[lI(4212)] = lI(5244)),
    (kM["DeepslateIronOre"] =
      lI(1543)),
    (kM[lI(5169)] = lI(5042)),
    (kM[
      "DeepslateRedstoneOre"
    ] = lI(2228)),
    (kM[lI(2366)] = lI(616)),
    (kM[lI(3972)] = lI(716)),
    (kM[lI(5522)] = lI(2743)),
    (kM[lI(6178)] =
      "minecraft:deepslate_tile_wall"),
    (kM[lI(2355)] =
      "minecraft:deepslate_tiles"),
    (kM[lI(4436)] = lI(3418)),
    (kM["DetectorRail"] = lI(4897)),
    (kM[lI(5367)] = lI(5292)),
    (kM[lI(4882)] = lI(2710)),
    (kM[lI(3861)] = lI(1451)),
    (kM[lI(2489)] = lI(4608)),
    (kM[lI(1725)] = lI(917)),
    (kM[lI(1295)] = lI(6215)),
    (kM["DioriteWall"] = lI(2604)),
    (kM[lI(4395)] =
      "minecraft:dirt"),
    (kM[lI(3708)] =
      "minecraft:dirt_with_roots"),
    (kM["Dispenser"] = lI(4391)),
    (kM[
      "DoubleCutCopperSlab"
    ] = lI(5686)),
    (kM[lI(549)] = lI(2690)),
    (kM[lI(1088)] = lI(2555)),
    (kM[lI(5586)] = lI(2648)),
    (kM[lI(2879)] = lI(4104)),
    (kM[lI(4762)] =
      "minecraft:dripstone_block"),
    (kM["Dropper"] =
      "minecraft:dropper"),
    (kM[lI(5501)] = lI(5197)),
    (kM[lI(3849)] = lI(4123)),
    (kM["Element10"] = lI(3629)),
    (kM["Element100"] = lI(3627)),
    (kM[lI(983)] = lI(4846)),
    (kM[lI(2764)] =
      "minecraft:element_102"),
    (kM[lI(4990)] =
      "minecraft:element_103"),
    (kM["Element104"] = lI(1164)),
    (kM["Element105"] = lI(2468)),
    (kM[lI(5959)] =
      "minecraft:element_106"),
    (kM[lI(5779)] = lI(3297)),
    (kM[lI(3621)] =
      "minecraft:element_108"),
    (kM[lI(2123)] = lI(5242)),
    (kM[lI(3376)] =
      "minecraft:element_11"),
    (kM[lI(6295)] = lI(3531)),
    (kM[lI(4218)] = lI(3313)),
    (kM[lI(3260)] = lI(2605)),
    (kM[lI(4588)] = lI(3644)),
    (kM[lI(6456)] = lI(686)),
    (kM[lI(4982)] = lI(2754)),
    (kM[lI(1290)] = lI(813)),
    (kM[lI(3255)] = lI(5655)),
    (kM[lI(682)] = lI(2111)),
    (kM[lI(4957)] = lI(5869)),
    (kM[lI(4025)] = lI(2681)),
    (kM["Element14"] = lI(5851)),
    (kM["Element15"] = lI(3938)),
    (kM[lI(1136)] = lI(3024)),
    (kM["Element17"] = lI(3430)),
    (kM["Element18"] = lI(1862)),
    (kM[lI(1350)] = lI(5132)),
    (kM["Element2"] =
      "minecraft:element_2"),
    (kM[lI(6068)] =
      "minecraft:element_20"),
    (kM[lI(5812)] = lI(2974)),
    (kM[lI(4077)] = lI(4098)),
    (kM[lI(4000)] = lI(951)),
    (kM[lI(680)] = lI(3168)),
    (kM[lI(5985)] = lI(1835)),
    (kM[lI(2100)] = lI(3983)),
    (kM[lI(3821)] = lI(1191)),
    (kM["Element28"] =
      "minecraft:element_28"),
    (kM[lI(1545)] = lI(2172)),
    (kM[lI(963)] = lI(2096)),
    (kM["Element30"] =
      "minecraft:element_30"),
    (kM[lI(935)] = lI(1701)),
    (kM["Element32"] = lI(3471)),
    (kM[lI(3107)] =
      "minecraft:element_33"),
    (kM[lI(4256)] = lI(5114)),
    (kM["Element35"] = lI(5742)),
    (kM[lI(4399)] =
      "minecraft:element_36"),
    (kM[lI(3225)] = lI(842)),
    (kM["Element38"] = lI(4940)),
    (kM["Element39"] = lI(4122)),
    (kM[lI(5354)] = lI(5548)),
    (kM[lI(453)] = lI(3312)),
    (kM[lI(1779)] = lI(4293)),
    (kM["Element42"] = lI(5291)),
    (kM[lI(635)] = lI(5650)),
    (kM[lI(4562)] = lI(810)),
    (kM[lI(1431)] = lI(3655)),
    (kM[lI(1667)] = lI(3563)),
    (kM[lI(886)] =
      "minecraft:element_47"),
    (kM[lI(2456)] = lI(2693)),
    (kM[lI(3167)] = lI(1432)),
    (kM[lI(3965)] =
      "minecraft:element_5"),
    (kM[lI(5893)] = lI(4451)),
    (kM[lI(6220)] = lI(2188)),
    (kM["Element52"] = lI(4730)),
    (kM[lI(4046)] = lI(2134)),
    (kM[lI(4998)] = lI(2630)),
    (kM[lI(2408)] =
      "minecraft:element_55"),
    (kM[lI(6003)] = lI(4434)),
    (kM[lI(2702)] = lI(5956)),
    (kM["Element58"] = lI(5581)),
    (kM[lI(1869)] = lI(2185)),
    (kM[lI(6420)] = lI(2457)),
    (kM[lI(5754)] =
      "minecraft:element_60"),
    (kM[lI(2330)] =
      "minecraft:element_61"),
    (kM[lI(4127)] =
      "minecraft:element_62"),
    (kM[lI(1202)] = lI(2305)),
    (kM[lI(4909)] =
      "minecraft:element_64"),
    (kM["Element65"] = lI(5031)),
    (kM[lI(5802)] = lI(4893)),
    (kM[lI(681)] = lI(1829)),
    (kM[lI(3804)] = lI(722)),
    (kM["Element69"] = lI(4306)),
    (kM["Element7"] =
      "minecraft:element_7"),
    (kM["Element70"] = lI(4155)),
    (kM[lI(751)] = lI(5573)),
    (kM[lI(2828)] = lI(5180)),
    (kM[lI(5127)] =
      "minecraft:element_73"),
    (kM[lI(3196)] =
      "minecraft:element_74"),
    (kM[lI(2530)] = lI(1522)),
    (kM["Element76"] =
      "minecraft:element_76"),
    (kM["Element77"] = lI(1222)),
    (kM["Element78"] =
      "minecraft:element_78"),
    (kM["Element79"] = lI(4334)),
    (kM[lI(3600)] = lI(2807)),
    (kM[lI(5621)] = lI(2332)),
    (kM["Element81"] = lI(2182)),
    (kM[lI(6131)] = lI(5121)),
    (kM[lI(2281)] = lI(6364)),
    (kM["Element84"] = lI(3175)),
    (kM[lI(1963)] = lI(5715)),
    (kM[lI(975)] = lI(1139)),
    (kM[lI(6123)] =
      "minecraft:element_87"),
    (kM[lI(6379)] = lI(4697)),
    (kM[lI(2481)] = lI(1413)),
    (kM[lI(1123)] =
      "minecraft:element_9"),
    (kM["Element90"] = lI(3317)),
    (kM[lI(4553)] = lI(5698)),
    (kM[lI(5876)] = lI(1729)),
    (kM[lI(2415)] = lI(4477)),
    (kM[lI(1708)] = lI(667)),
    (kM[lI(432)] = lI(2872)),
    (kM[lI(1852)] = lI(5690)),
    (kM["Element97"] = lI(1390)),
    (kM[lI(6189)] =
      "minecraft:element_98"),
    (kM[lI(4327)] = lI(1967)),
    (kM[lI(5287)] = lI(5543)),
    (kM[lI(5184)] = lI(2455)),
    (kM[lI(4529)] = lI(4895)),
    (kM[lI(2796)] = lI(4722)),
    (kM[lI(1515)] = lI(1276)),
    (kM["EndBricks"] = lI(3754)),
    (kM[lI(3327)] = lI(4080)),
    (kM[lI(3532)] = lI(2470)),
    (kM[lI(2324)] = lI(1994)),
    (kM["EndStone"] =
      "minecraft:end_stone"),
    (kM[lI(1320)] = lI(5988)),
    (kM[lI(6027)] = lI(2108)),
    (kM[lI(798)] = lI(3142)),
    (kM[lI(2215)] = lI(2166)),
    (kM[
      "ExposedChiseledCopper"
    ] = lI(4614)),
    (kM["ExposedCopper"] = lI(5996)),
    (kM[lI(2923)] = lI(1970)),
    (kM[lI(2399)] = lI(2163)),
    (kM[lI(3921)] = lI(652)),
    (kM[
      "ExposedCopperChest"
    ] = lI(2955)),
    (kM[lI(5748)] =
      "minecraft:exposed_copper_door"),
    (kM[lI(5662)] = lI(2988)),
    (kM[lI(1549)] = lI(2078)),
    (kM[lI(4036)] = lI(5296)),
    (kM[lI(6089)] = lI(2925)),
    (kM["ExposedCutCopper"] =
      lI(2217)),
    (kM[
      "ExposedCutCopperSlab"
    ] = lI(6402)),
    (kM[
      "ExposedCutCopperStairs"
    ] = lI(2665)),
    (kM[lI(2149)] = lI(1244)),
    (kM[
      "ExposedLightningRod"
    ] = lI(5635)),
    (kM[lI(1068)] =
      "minecraft:farmland"),
    (kM[lI(4763)] =
      "minecraft:fence_gate"),
    (kM["Fern"] = lI(3922)),
    (kM[lI(1551)] = lI(2367)),
    (kM[lI(6273)] = lI(3827)),
    (kM[lI(5021)] = lI(4067)),
    (kM[lI(773)] = lI(3383)),
    (kM["FireCoralWallFan"] =
      lI(4832)),
    (kM[lI(5613)] =
      "minecraft:firefly_bush"),
    (kM[lI(4905)] = lI(3888)),
    (kM[lI(1233)] =
      "minecraft:flower_pot"),
    (kM[lI(4193)] =
      "minecraft:flowering_azalea"),
    (kM[lI(850)] = lI(3023)),
    (kM[lI(819)] = lI(1124)),
    (kM[lI(3962)] = lI(5174)),
    (kM[lI(1675)] =
      "minecraft:frog_spawn"),
    (kM[lI(3737)] = lI(4042)),
    (kM[lI(378)] = lI(4309)),
    (kM["GildedBlackstone"] =
      lI(2663)),
    (kM["Glass"] = lI(5437)),
    (kM[lI(1931)] = lI(3668)),
    (kM["GlowFrame"] =
      "minecraft:glow_frame"),
    (kM[lI(2361)] = lI(2162)),
    (kM[lI(2793)] =
      "minecraft:glowstone"),
    (kM[lI(1520)] = lI(2072)),
    (kM[lI(3526)] = lI(6166)),
    (kM[lI(4669)] = lI(4145)),
    (kM[lI(1366)] = lI(2842)),
    (kM[lI(2389)] = lI(792)),
    (kM[lI(2337)] = lI(1710)),
    (kM["GraniteSlab"] =
      "minecraft:granite_slab"),
    (kM[lI(743)] =
      "minecraft:granite_stairs"),
    (kM[lI(1836)] = lI(5034)),
    (kM[lI(5365)] =
      "minecraft:grass_block"),
    (kM["GrassPath"] = lI(675)),
    (kM[lI(6451)] = lI(5461)),
    (kM[lI(3276)] = lI(4059)),
    (kM[lI(1513)] = lI(2024)),
    (kM["GrayCarpet"] =
      "minecraft:gray_carpet"),
    (kM[lI(3348)] = lI(4511)),
    (kM[lI(562)] =
      "minecraft:gray_concrete_powder"),
    (kM[
      "GrayGlazedTerracotta"
    ] = lI(5693)),
    (kM[lI(355)] = lI(3686)),
    (kM[lI(4853)] = lI(5498)),
    (kM[lI(5861)] = lI(2054)),
    (kM[lI(5508)] =
      "minecraft:gray_terracotta"),
    (kM[lI(1568)] = lI(4739)),
    (kM[lI(710)] = lI(4604)),
    (kM["GreenCandleCake"] =
      lI(3891)),
    (kM[lI(3333)] = lI(6386)),
    (kM[lI(2052)] =
      "minecraft:green_concrete"),
    (kM[lI(6021)] = lI(4807)),
    (kM[
      "GreenGlazedTerracotta"
    ] =
      "minecraft:green_glazed_terracotta"),
    (kM["GreenShulkerBox"] =
      lI(2303)),
    (kM[lI(2658)] = lI(4408)),
    (kM[lI(3548)] = lI(6165)),
    (kM[lI(6447)] =
      "minecraft:green_terracotta"),
    (kM[lI(3684)] = lI(384)),
    (kM["Grindstone"] = lI(1597)),
    (kM[lI(492)] = lI(471)),
    (kM[
      "HardBlackStainedGlass"
    ] = lI(6319)),
    (kM[lI(3395)] = lI(3562)),
    (kM[lI(4699)] =
      "minecraft:hard_blue_stained_glass"),
    (kM[lI(2080)] = lI(5523)),
    (kM[lI(1891)] = lI(4936)),
    (kM[
      "HardBrownStainedGlassPane"
    ] = lI(3679)),
    (kM[lI(2448)] =
      "minecraft:hard_cyan_stained_glass"),
    (kM[
      "HardCyanStainedGlassPane"
    ] = lI(4037)),
    (kM[lI(3963)] = lI(5897)),
    (kM[lI(3089)] = lI(1394)),
    (kM[lI(3033)] =
      "minecraft:hard_gray_stained_glass"),
    (kM[lI(2380)] = lI(5234)),
    (kM[lI(5440)] =
      "minecraft:hard_green_stained_glass"),
    (kM[lI(4899)] =
      "minecraft:hard_green_stained_glass_pane"),
    (kM[lI(5920)] = lI(5241)),
    (kM[lI(5672)] = lI(2079)),
    (kM[lI(5600)] = lI(4223)),
    (kM[lI(4943)] =
      "minecraft:hard_light_gray_stained_glass_pane"),
    (kM[lI(3209)] =
      "minecraft:hard_lime_stained_glass"),
    (kM[lI(1655)] =
      "minecraft:hard_lime_stained_glass_pane"),
    (kM[lI(2471)] = lI(2919)),
    (kM[lI(4095)] = lI(5995)),
    (kM[
      "HardOrangeStainedGlass"
    ] =
      "minecraft:hard_orange_stained_glass"),
    (kM[lI(5474)] =
      "minecraft:hard_orange_stained_glass_pane"),
    (kM[
      "HardPinkStainedGlass"
    ] =
      "minecraft:hard_pink_stained_glass"),
    (kM[
      "HardPinkStainedGlassPane"
    ] = lI(2514)),
    (kM[lI(5097)] = lI(737)),
    (kM[
      "HardPurpleStainedGlassPane"
    ] = lI(3224)),
    (kM[lI(5284)] = lI(5436)),
    (kM[lI(3364)] = lI(2900)),
    (kM[lI(1601)] = lI(1169)),
    (kM[lI(2282)] = lI(4452)),
    (kM[
      "HardYellowStainedGlass"
    ] = lI(2531)),
    (kM[lI(4985)] = lI(5676)),
    (kM[lI(1022)] = lI(973)),
    (kM[lI(3696)] = lI(2507)),
    (kM["HeavyCore"] = lI(5438)),
    (kM[lI(3726)] = lI(3762)),
    (kM["HoneyBlock"] = lI(4206)),
    (kM["HoneycombBlock"] =
      lI(2676)),
    (kM["Hopper"] = lI(5340)),
    (kM["HornCoral"] = lI(5515)),
    (kM[lI(1740)] = lI(5942)),
    (kM[lI(5176)] = lI(3558)),
    (kM[lI(1238)] = lI(4862)),
    (kM["Ice"] = lI(4671)),
    (kM[lI(2364)] =
      "minecraft:infested_chiseled_stone_bricks"),
    (kM[lI(1151)] = lI(1170)),
    (kM[lI(2627)] = lI(1596)),
    (kM[
      "InfestedDeepslate"
    ] =
      "minecraft:infested_deepslate"),
    (kM[lI(3305)] = lI(3071)),
    (kM[lI(4425)] = lI(4855)),
    (kM[lI(5917)] = lI(2417)),
    (kM[lI(6371)] = lI(1539)),
    (kM[lI(4979)] =
      "minecraft:iron_block"),
    (kM[lI(962)] =
      "minecraft:iron_chain"),
    (kM["IronDoor"] = lI(5007)),
    (kM[lI(5480)] = lI(4688)),
    (kM[lI(2866)] = lI(3620)),
    (kM[lI(1180)] = lI(3374)),
    (kM[lI(5739)] = lI(417)),
    (kM[lI(4598)] = lI(5448)),
    (kM["JungleDoor"] =
      "minecraft:jungle_door"),
    (kM["JungleDoubleSlab"] =
      "minecraft:jungle_double_slab"),
    (kM[lI(2560)] = lI(5537)),
    (kM["JungleFenceGate"] =
      "minecraft:jungle_fence_gate"),
    (kM[lI(5540)] = lI(382)),
    (kM[lI(2854)] = lI(3738)),
    (kM[lI(3310)] = lI(2692)),
    (kM[lI(724)] = lI(4031)),
    (kM[lI(1948)] =
      "minecraft:jungle_pressure_plate"),
    (kM[lI(6259)] = lI(3490)),
    (kM[lI(4467)] = lI(4325)),
    (kM["JungleSlab"] = lI(839)),
    (kM[lI(6164)] = lI(3041)),
    (kM[lI(2021)] = lI(1910)),
    (kM[lI(2998)] = lI(1792)),
    (kM[lI(514)] = lI(4774)),
    (kM[lI(5631)] = lI(2129)),
    (kM[lI(791)] = lI(418)),
    (kM[lI(2907)] = lI(5599)),
    (kM[lI(5369)] =
      "minecraft:ladder"),
    (kM[lI(5820)] = lI(1485)),
    (kM["LapisBlock"] = lI(790)),
    (kM[lI(5937)] =
      "minecraft:lapis_ore"),
    (kM[lI(2467)] = lI(4496)),
    (kM["LargeFern"] =
      "minecraft:large_fern"),
    (kM[lI(4094)] = lI(1311)),
    (kM[lI(1885)] = lI(3642)),
    (kM["Lectern"] = lI(709)),
    (kM["Lever"] =
      "minecraft:lever"),
    (kM[lI(740)] = lI(6048)),
    (kM["LightBlock1"] = lI(1174)),
    (kM[lI(1012)] = lI(498)),
    (kM["LightBlock11"] = lI(4806)),
    (kM[lI(1550)] =
      "minecraft:light_block_12"),
    (kM[lI(1594)] = lI(3237)),
    (kM[lI(6301)] =
      "minecraft:light_block_14"),
    (kM[lI(460)] =
      "minecraft:light_block_15"),
    (kM["LightBlock2"] = lI(2713)),
    (kM[lI(3853)] = lI(3493)),
    (kM["LightBlock4"] = lI(2462)),
    (kM[lI(4863)] = lI(1428)),
    (kM[lI(920)] = lI(2081)),
    (kM["LightBlock7"] = lI(2074)),
    (kM[lI(6338)] = lI(6381)),
    (kM[lI(876)] =
      "minecraft:light_block_9"),
    (kM["LightBlueCandle"] =
      lI(564)),
    (kM[lI(3468)] = lI(1951)),
    (kM["LightBlueCarpet"] =
      lI(3567)),
    (kM[
      "LightBlueConcrete"
    ] = lI(5334)),
    (kM[lI(649)] =
      "minecraft:light_blue_concrete_powder"),
    (kM[lI(5269)] = lI(5560)),
    (kM[lI(3993)] =
      "minecraft:light_blue_shulker_box"),
    (kM[
      "LightBlueStainedGlass"
    ] = lI(805)),
    (kM[lI(4052)] = lI(2377)),
    (kM[lI(1392)] =
      "minecraft:light_blue_terracotta"),
    (kM[lI(2877)] =
      "minecraft:light_blue_wool"),
    (kM[lI(6184)] = lI(3758)),
    (kM[
      "LightGrayCandleCake"
    ] = lI(1621)),
    (kM[lI(2929)] = lI(4687)),
    (kM[lI(1846)] = lI(4142)),
    (kM[
      "LightGrayConcretePowder"
    ] = lI(5159)),
    (kM[lI(3756)] = lI(2114)),
    (kM[
      "LightGrayStainedGlass"
    ] = lI(5258)),
    (kM[lI(5280)] = lI(1833)),
    (kM[lI(3362)] = lI(4951)),
    (kM[lI(2266)] = lI(6042)),
    (kM[lI(5257)] = lI(894)),
    (kM[lI(2735)] = lI(2615)),
    (kM[lI(5974)] = lI(2661)),
    (kM[lI(3281)] = lI(2033)),
    (kM[lI(5064)] = lI(764)),
    (kM[lI(4148)] =
      "minecraft:lime_candle_cake"),
    (kM[lI(598)] = lI(2248)),
    (kM["LimeConcrete"] = lI(2590)),
    (kM[lI(5852)] = lI(3521)),
    (kM[
      "LimeGlazedTerracotta"
    ] = lI(5035)),
    (kM["LimeShulkerBox"] =
      lI(711)),
    (kM[lI(1300)] = lI(4167)),
    (kM[lI(824)] = lI(2845)),
    (kM["LimeTerracotta"] =
      "minecraft:lime_terracotta"),
    (kM[lI(1812)] =
      "minecraft:lime_wool"),
    (kM[lI(1887)] = lI(5500)),
    (kM[lI(3597)] = lI(6167)),
    (kM[lI(6375)] = lI(1102)),
    (kM["LitPumpkin"] = lI(3706)),
    (kM[lI(2773)] = lI(5981)),
    (kM[lI(1382)] = lI(1814)),
    (kM[lI(3359)] =
      "minecraft:lit_smoker"),
    (kM[lI(5105)] = lI(5846)),
    (kM[lI(1932)] =
      "minecraft:loom"),
    (kM[lI(4700)] =
      "minecraft:magenta_candle"),
    (kM[lI(6002)] = lI(4121)),
    (kM[lI(3379)] =
      "minecraft:magenta_carpet"),
    (kM[lI(6411)] = lI(3943)),
    (kM[lI(5999)] = lI(5256)),
    (kM[
      "MagentaGlazedTerracotta"
    ] = lI(3387)),
    (kM[
      "MagentaShulkerBox"
    ] = lI(2161)),
    (kM[lI(5640)] =
      "minecraft:magenta_stained_glass"),
    (kM[lI(1563)] =
      "minecraft:magenta_stained_glass_pane"),
    (kM[
      "MagentaTerracotta"
    ] = lI(3353)),
    (kM["MagentaWool"] = lI(1782)),
    (kM[lI(6348)] = lI(3623)),
    (kM[lI(6050)] = lI(1663)),
    (kM["MangroveDoor"] = lI(1409)),
    (kM[lI(6121)] = lI(3635)),
    (kM["MangroveFence"] =
      "minecraft:mangrove_fence"),
    (kM[lI(3443)] =
      "minecraft:mangrove_fence_gate"),
    (kM[lI(5619)] = lI(3580)),
    (kM[lI(3935)] = lI(3811)),
    (kM["MangroveLog"] =
      "minecraft:mangrove_log"),
    (kM[lI(2391)] = lI(6297)),
    (kM[lI(2616)] = lI(6362)),
    (kM[lI(5318)] =
      "minecraft:mangrove_propagule"),
    (kM[lI(1541)] =
      "minecraft:mangrove_roots"),
    (kM[lI(3670)] = lI(1860)),
    (kM["MangroveSlab"] =
      "minecraft:mangrove_slab"),
    (kM[lI(2912)] = lI(2044)),
    (kM[
      "MangroveStandingSign"
    ] = lI(2350)),
    (kM[lI(966)] = lI(1950)),
    (kM[lI(2019)] = lI(4771)),
    (kM[lI(2540)] = lI(4991)),
    (kM[lI(457)] = lI(5577)),
    (kM[lI(6445)] = lI(4906)),
    (kM[lI(6224)] = lI(4952)),
    (kM[lI(4796)] = lI(1511)),
    (kM["MobSpawner"] = lI(5669)),
    (kM["MossBlock"] =
      "minecraft:moss_block"),
    (kM[lI(719)] =
      "minecraft:moss_carpet"),
    (kM[lI(2966)] = lI(451)),
    (kM[lI(1237)] = lI(5785)),
    (kM[
      "MossyCobblestoneSlab"
    ] = lI(765)),
    (kM[lI(1146)] = lI(1639)),
    (kM[lI(4180)] =
      "minecraft:mossy_cobblestone_wall"),
    (kM[lI(3358)] = lI(5116)),
    (kM[lI(1788)] = lI(2252)),
    (kM[lI(3332)] =
      "minecraft:mossy_stone_brick_stairs"),
    (kM[lI(5379)] = lI(3473)),
    (kM[lI(882)] = lI(6205)),
    (kM[lI(3219)] = "minecraft:mud"),
    (kM[lI(5890)] =
      "minecraft:mud_brick_double_slab"),
    (kM[lI(5803)] = lI(4230)),
    (kM[lI(5916)] = lI(3693)),
    (kM["MudBrickWall"] = lI(4210)),
    (kM["MudBricks"] = lI(2979)),
    (kM[lI(2222)] =
      "minecraft:muddy_mangrove_roots"),
    (kM["MushroomStem"] = lI(5364)),
    (kM[lI(1448)] = lI(5085)),
    (kM[lI(1097)] = lI(1310)),
    (kM[
      "NetherBrickDoubleSlab"
    ] = lI(4510)),
    (kM[lI(2318)] = lI(2384)),
    (kM[lI(2625)] = lI(2733)),
    (kM[lI(3416)] = lI(2644)),
    (kM[lI(2965)] = lI(5342)),
    (kM[lI(5396)] = lI(707)),
    (kM[lI(3283)] = lI(732)),
    (kM["NetherWart"] = lI(5095)),
    (kM["NetherWartBlock"] =
      "minecraft:nether_wart_block"),
    (kM[lI(5566)] = lI(3140)),
    (kM[lI(1496)] = lI(3356)),
    (kM[lI(4581)] = lI(2402)),
    (kM[lI(2016)] = lI(5570)),
    (kM[
      "NormalStoneStairs"
    ] = lI(2102)),
    (kM[lI(1505)] = lI(3137)),
    (kM[lI(5719)] =
      "minecraft:oak_double_slab"),
    (kM["OakFence"] = lI(3624)),
    (kM[lI(4254)] =
      "minecraft:oak_hanging_sign"),
    (kM[lI(1158)] = lI(4329)),
    (kM[lI(4833)] = lI(5228)),
    (kM["OakPlanks"] =
      "minecraft:oak_planks"),
    (kM[lI(4765)] = lI(3232)),
    (kM[lI(6260)] = lI(5220)),
    (kM[lI(1918)] =
      "minecraft:oak_slab"),
    (kM[lI(4186)] = lI(2905)),
    (kM["OakWood"] = lI(1660)),
    (kM["Observer"] = lI(4723)),
    (kM[lI(3408)] = lI(3220)),
    (kM[lI(3132)] = lI(4559)),
    (kM["OpenEyeblossom"] =
      lI(6097)),
    (kM[lI(2201)] = lI(2121)),
    (kM[lI(4263)] = lI(2034)),
    (kM[lI(2798)] = lI(4710)),
    (kM[lI(4321)] = lI(1613)),
    (kM[
      "OrangeConcretePowder"
    ] = lI(1240)),
    (kM[lI(2903)] = lI(5142)),
    (kM[lI(6256)] = lI(2914)),
    (kM[
      "OrangeStainedGlass"
    ] = lI(3445)),
    (kM[lI(4747)] = lI(4082)),
    (kM[lI(2407)] = lI(1070)),
    (kM[lI(1257)] = lI(678)),
    (kM["OrangeWool"] = lI(4916)),
    (kM[lI(5205)] = lI(5750)),
    (kM[lI(6193)] =
      "minecraft:oxidized_chiseled_copper"),
    (kM[lI(3904)] = lI(5268)),
    (kM[
      "OxidizedCopperBars"
    ] = lI(2987)),
    (kM[lI(1374)] = lI(1842)),
    (kM[lI(2183)] = lI(2799)),
    (kM[lI(373)] = lI(4427)),
    (kM[
      "OxidizedCopperDoor"
    ] =
      "minecraft:oxidized_copper_door"),
    (kM[lI(3286)] =
      "minecraft:oxidized_copper_golem_statue"),
    (kM[lI(1981)] = lI(2967)),
    (kM[
      "OxidizedCopperLantern"
    ] =
      "minecraft:oxidized_copper_lantern"),
    (kM[lI(5960)] =
      "minecraft:oxidized_copper_trapdoor"),
    (kM[
      "OxidizedCutCopper"
    ] = lI(439)),
    (kM[
      "OxidizedCutCopperSlab"
    ] =
      "minecraft:oxidized_cut_copper_slab"),
    (kM[lI(5683)] =
      "minecraft:oxidized_cut_copper_stairs"),
    (kM[
      "OxidizedDoubleCutCopperSlab"
    ] = lI(365)),
    (kM[
      "OxidizedLightningRod"
    ] = lI(2203)),
    (kM[lI(904)] = lI(4064)),
    (kM[lI(5050)] =
      "minecraft:packed_mud"),
    (kM[lI(3981)] = lI(5227)),
    (kM[lI(4531)] = lI(2276)),
    (kM[lI(1593)] = lI(1225)),
    (kM[lI(6155)] = lI(1745)),
    (kM[lI(4888)] =
      "minecraft:pale_oak_door"),
    (kM[lI(3296)] =
      "minecraft:pale_oak_double_slab"),
    (kM[lI(2599)] = lI(4517)),
    (kM[lI(1375)] = lI(6086)),
    (kM[
      "PaleOakHangingSign"
    ] = lI(4100)),
    (kM[lI(1930)] = lI(3096)),
    (kM[lI(5718)] = lI(3123)),
    (kM[lI(4727)] = lI(5645)),
    (kM[
      "PaleOakPressurePlate"
    ] = lI(5218)),
    (kM[lI(5918)] = lI(4995)),
    (kM[lI(2940)] = lI(1602)),
    (kM[lI(2177)] = lI(3234)),
    (kM[lI(5099)] = lI(1454)),
    (kM[lI(1497)] = lI(5685)),
    (kM[lI(2136)] = lI(6180)),
    (kM[lI(3744)] =
      "minecraft:pale_oak_wall_sign"),
    (kM[lI(1381)] = lI(3400)),
    (kM[lI(2365)] =
      "minecraft:pearlescent_froglight"),
    (kM[lI(5393)] = lI(3571)),
    (kM[lI(6312)] =
      "minecraft:petrified_oak_double_slab"),
    (kM["PetrifiedOakSlab"] =
      lI(2146)),
    (kM["PiglinHead"] = lI(1086)),
    (kM["PinkCandle"] = lI(6265)),
    (kM[lI(877)] = lI(2551)),
    (kM[lI(1748)] =
      "minecraft:pink_carpet"),
    (kM[lI(5578)] =
      "minecraft:pink_concrete"),
    (kM[lI(6213)] = lI(5096)),
    (kM[lI(5286)] = lI(371)),
    (kM[lI(2714)] = lI(3265)),
    (kM[lI(509)] =
      "minecraft:pink_shulker_box"),
    (kM[lI(1519)] = lI(6450)),
    (kM[lI(3763)] = lI(2490)),
    (kM[lI(1971)] =
      "minecraft:pink_terracotta"),
    (kM[lI(5086)] = lI(1890)),
    (kM["PinkWool"] = lI(3185)),
    (kM["Piston"] = lI(2816)),
    (kM[lI(6240)] = lI(2411)),
    (kM[lI(5456)] = lI(2994)),
    (kM[lI(3102)] = lI(4021)),
    (kM[lI(3344)] = lI(1361)),
    (kM["Podzol"] = lI(4901)),
    (kM["PointedDripstone"] =
      "minecraft:pointed_dripstone"),
    (kM[lI(665)] = lI(933)),
    (kM[lI(1964)] = lI(4345)),
    (kM[lI(5409)] = lI(4102)),
    (kM[
      "PolishedAndesiteStairs"
    ] =
      "minecraft:polished_andesite_stairs"),
    (kM["PolishedBasalt"] =
      lI(1611)),
    (kM[lI(1875)] = lI(4199)),
    (kM[lI(2473)] = lI(4968)),
    (kM[lI(6066)] = lI(5756)),
    (kM[lI(6029)] = lI(1763)),
    (kM[lI(5736)] = lI(5018)),
    (kM[lI(3070)] = lI(713)),
    (kM[lI(2010)] =
      "minecraft:polished_blackstone_button"),
    (kM[lI(746)] = lI(1462)),
    (kM[
      "PolishedBlackstonePressurePlate"
    ] = lI(2518)),
    (kM[lI(2186)] = lI(1065)),
    (kM[lI(2544)] = lI(4459)),
    (kM[lI(3054)] =
      "minecraft:polished_blackstone_wall"),
    (kM[lI(5694)] =
      "minecraft:polished_deepslate"),
    (kM[lI(5888)] =
      "minecraft:polished_deepslate_double_slab"),
    (kM[lI(4397)] = lI(5124)),
    (kM[lI(4625)] = lI(2792)),
    (kM[lI(4568)] =
      "minecraft:polished_deepslate_wall"),
    (kM[lI(1521)] = lI(1117)),
    (kM[lI(2257)] = lI(1461)),
    (kM[lI(5823)] =
      "minecraft:polished_diorite_slab"),
    (kM[lI(3659)] = lI(2606)),
    (kM[lI(6146)] = lI(2660)),
    (kM[lI(662)] = lI(2220)),
    (kM[
      "PolishedGraniteSlab"
    ] = lI(4505)),
    (kM[lI(695)] =
      "minecraft:polished_granite_stairs"),
    (kM["PolishedTuff"] = lI(3436)),
    (kM[
      "PolishedTuffDoubleSlab"
    ] =
      "minecraft:polished_tuff_double_slab"),
    (kM[lI(5973)] = lI(4384)),
    (kM[lI(1692)] = lI(2535)),
    (kM[lI(6427)] = lI(3099)),
    (kM[lI(5563)] =
      "minecraft:poppy"),
    (kM[lI(6358)] = lI(3117)),
    (kM[lI(3035)] =
      "minecraft:potatoes"),
    (kM[lI(1309)] = lI(2947)),
    (kM[
      "PoweredComparator"
    ] = lI(5791)),
    (kM[lI(2135)] =
      "minecraft:powered_repeater"),
    (kM[lI(2325)] =
      "minecraft:prismarine"),
    (kM[lI(638)] = lI(5597)),
    (kM[lI(1212)] = lI(586)),
    (kM[lI(5078)] = lI(870)),
    (kM[lI(4557)] = lI(3204)),
    (kM[lI(3172)] = lI(2810)),
    (kM[lI(3599)] =
      "minecraft:prismarine_slab"),
    (kM[lI(2645)] = lI(3967)),
    (kM[lI(3390)] = lI(3057)),
    (kM["Pumpkin"] = lI(4840)),
    (kM[lI(5477)] = lI(623)),
    (kM[lI(6058)] = lI(3127)),
    (kM[lI(5867)] = lI(5233)),
    (kM[lI(3529)] = lI(2060)),
    (kM["PurpleConcrete"] =
      lI(1417)),
    (kM[lI(5642)] = lI(5266)),
    (kM[lI(4075)] = lI(3476)),
    (kM[lI(5680)] = lI(1585)),
    (kM[lI(5520)] =
      "minecraft:purple_stained_glass"),
    (kM[lI(1616)] = lI(1775)),
    (kM[lI(374)] = lI(942)),
    (kM[lI(1978)] = lI(2583)),
    (kM[lI(6013)] =
      "minecraft:purpur_block"),
    (kM[lI(2534)] = lI(413)),
    (kM["PurpurPillar"] =
      "minecraft:purpur_pillar"),
    (kM[lI(4283)] = lI(3736)),
    (kM[lI(4892)] =
      "minecraft:purpur_stairs"),
    (kM[lI(2786)] = lI(3648)),
    (kM[lI(5859)] = lI(1387)),
    (kM[lI(5980)] =
      "minecraft:quartz_double_slab"),
    (kM[lI(1941)] = lI(1341)),
    (kM[lI(5858)] = lI(2231)),
    (kM[lI(691)] = lI(3808)),
    (kM["QuartzStairs"] =
      "minecraft:quartz_stairs"),
    (kM["Rail"] = lI(6268)),
    (kM[lI(3434)] =
      "minecraft:raw_copper_block"),
    (kM[lI(5346)] = lI(523)),
    (kM[lI(893)] = lI(3631)),
    (kM[lI(3552)] = lI(6203)),
    (kM["RedCandleCake"] = lI(3009)),
    (kM[lI(761)] = lI(5319)),
    (kM[lI(4032)] =
      "minecraft:red_concrete"),
    (kM[
      "RedConcretePowder"
    ] =
      "minecraft:red_concrete_powder"),
    (kM[lI(4570)] = lI(4854)),
    (kM[lI(3170)] =
      "minecraft:red_mushroom"),
    (kM[lI(4038)] = lI(3952)),
    (kM[lI(1274)] =
      "minecraft:red_nether_brick"),
    (kM[lI(4874)] = lI(3180)),
    (kM[lI(4011)] = lI(4106)),
    (kM[lI(4154)] =
      "minecraft:red_nether_brick_stairs"),
    (kM[lI(362)] = lI(3250)),
    (kM[lI(4295)] = lI(978)),
    (kM[lI(4439)] = lI(1817)),
    (kM[lI(2031)] = lI(4751)),
    (kM["RedSandstoneSlab"] =
      lI(881)),
    (kM[
      "RedSandstoneStairs"
    ] = lI(694)),
    (kM["RedSandstoneWall"] =
      "minecraft:red_sandstone_wall"),
    (kM[lI(5397)] = lI(5998)),
    (kM[lI(1804)] = lI(3703)),
    (kM[lI(2997)] =
      "minecraft:red_stained_glass_pane"),
    (kM[lI(4063)] = lI(5883)),
    (kM[lI(5807)] = lI(2762)),
    (kM[lI(906)] =
      "minecraft:red_wool"),
    (kM[lI(538)] = lI(4390)),
    (kM[lI(2847)] = lI(2340)),
    (kM[lI(1784)] = lI(1732)),
    (kM[lI(4552)] = lI(614)),
    (kM[lI(6226)] = lI(2564)),
    (kM[lI(6344)] = lI(5620)),
    (kM[lI(1116)] = lI(1203)),
    (kM[lI(2488)] = lI(5494)),
    (kM[lI(968)] = lI(3051)),
    (kM[lI(6304)] =
      "minecraft:resin_brick_double_slab"),
    (kM[lI(5331)] = lI(1122)),
    (kM[lI(1443)] = lI(415)),
    (kM["ResinBrickWall"] =
      lI(3036)),
    (kM[lI(2482)] = lI(6103)),
    (kM[lI(5418)] = lI(474)),
    (kM[lI(2440)] = lI(5109)),
    (kM[lI(1284)] = lI(1403)),
    (kM["Sand"] =
      "minecraft:sand"),
    (kM[lI(472)] = lI(6434)),
    (kM[lI(6056)] =
      "minecraft:sandstone_double_slab"),
    (kM["SandstoneSlab"] = lI(4910)),
    (kM[lI(3565)] = lI(396)),
    (kM[lI(4258)] =
      "minecraft:sandstone_wall"),
    (kM[lI(1214)] =
      "minecraft:scaffolding"),
    (kM[lI(2523)] = lI(2159)),
    (kM[lI(5182)] = lI(5432)),
    (kM[lI(1857)] = lI(6221)),
    (kM[lI(3515)] = lI(489)),
    (kM[lI(5929)] =
      "minecraft:sculk_vein"),
    (kM[lI(5089)] = lI(4612)),
    (kM[lI(5016)] = lI(2649)),
    (kM[lI(4267)] =
      "minecraft:seagrass"),
    (kM[lI(5691)] = lI(5353)),
    (kM[lI(4043)] = lI(4217)),
    (kM[lI(2095)] = lI(3698)),
    (kM[
      "SilverGlazedTerracotta"
    ] = lI(4891)),
    (kM[lI(6442)] =
      "minecraft:skeleton_skull"),
    (kM[lI(3593)] = lI(4694)),
    (kM["SmallAmethystBud"] =
      lI(3431)),
    (kM[lI(5882)] =
      "minecraft:small_dripleaf_block"),
    (kM["SmithingTable"] = lI(1669)),
    (kM[lI(3513)] = lI(5020)),
    (kM[lI(4785)] =
      "minecraft:smooth_basalt"),
    (kM["SmoothQuartz"] = lI(3584)),
    (kM[lI(6108)] = lI(2741)),
    (kM["SmoothQuartzSlab"] =
      lI(3546)),
    (kM[lI(3295)] =
      "minecraft:smooth_quartz_stairs"),
    (kM[
      "SmoothRedSandstone"
    ] = lI(945)),
    (kM[
      "SmoothRedSandstoneDoubleSlab"
    ] = lI(2310)),
    (kM[lI(5979)] = lI(4808)),
    (kM[lI(4125)] = lI(1252)),
    (kM[lI(1816)] = lI(3441)),
    (kM[
      "SmoothSandstoneDoubleSlab"
    ] = lI(2546)),
    (kM[lI(3739)] = lI(4464)),
    (kM[lI(4250)] = lI(1717)),
    (kM[lI(1638)] =
      "minecraft:smooth_stone"),
    (kM[lI(1173)] = lI(1528)),
    (kM["SmoothStoneSlab"] =
      lI(3106)),
    (kM[lI(5431)] =
      "minecraft:sniffer_egg"),
    (kM[lI(2268)] =
      "minecraft:snow"),
    (kM["SnowLayer"] = lI(5957)),
    (kM[lI(3008)] =
      "minecraft:soul_campfire"),
    (kM["SoulFire"] = lI(3968)),
    (kM[lI(1293)] = lI(3478)),
    (kM[lI(6197)] =
      "minecraft:soul_sand"),
    (kM[lI(3940)] = lI(5534)),
    (kM[lI(3046)] = lI(6359)),
    (kM["Sponge"] = lI(981)),
    (kM[lI(6412)] =
      "minecraft:spore_blossom"),
    (kM[lI(1477)] = lI(5930)),
    (kM["SpruceDoor"] = lI(5648)),
    (kM[lI(3262)] = lI(2777)),
    (kM["SpruceFence"] = lI(3451)),
    (kM[lI(3386)] = lI(2559)),
    (kM[lI(2138)] =
      "minecraft:spruce_hanging_sign"),
    (kM["SpruceLeaves"] =
      "minecraft:spruce_leaves"),
    (kM[lI(5002)] = lI(5442)),
    (kM[lI(3912)] = lI(946)),
    (kM[lI(3138)] = lI(5688)),
    (kM[lI(4460)] = lI(4239)),
    (kM[lI(2891)] = lI(1055)),
    (kM["SpruceSlab"] = lI(2642)),
    (kM[lI(4012)] = lI(3131)),
    (kM[lI(3207)] = lI(5237)),
    (kM[lI(5592)] = lI(5824)),
    (kM["SpruceWallSign"] =
      lI(4702)),
    (kM["SpruceWood"] = lI(1205)),
    (kM[lI(3267)] =
      "minecraft:standing_banner"),
    (kM[lI(909)] =
      "minecraft:standing_sign"),
    (kM[lI(2734)] = lI(2237)),
    (kM[lI(2120)] = lI(6169)),
    (kM["Stone"] = lI(5408)),
    (kM[lI(2372)] =
      "minecraft:stone_brick_double_slab"),
    (kM[lI(5717)] =
      "minecraft:stone_brick_slab"),
    (kM[lI(4939)] = lI(4642)),
    (kM["StoneBrickWall"] =
      lI(5905)),
    (kM[lI(5775)] = lI(5604)),
    (kM[lI(3059)] = lI(1469)),
    (kM[lI(3197)] = lI(4351)),
    (kM[lI(3083)] = lI(5574)),
    (kM[lI(5497)] = lI(1529)),
    (kM[lI(3544)] = lI(1790)),
    (kM[lI(3454)] = lI(2189)),
    (kM[lI(4544)] = lI(1822)),
    (kM[lI(1163)] =
      "minecraft:stripped_birch_log"),
    (kM[lI(6330)] =
      "minecraft:stripped_birch_wood"),
    (kM[lI(3011)] = lI(6401)),
    (kM[
      "StrippedCherryWood"
    ] = lI(763)),
    (kM[lI(1920)] = lI(1078)),
    (kM[lI(3304)] = lI(1143)),
    (kM[lI(5375)] = lI(3028)),
    (kM[
      "StrippedDarkOakWood"
    ] = lI(570)),
    (kM[
      "StrippedJungleLog"
    ] =
      "minecraft:stripped_jungle_log"),
    (kM[
      "StrippedJungleWood"
    ] = lI(3900)),
    (kM[lI(778)] = lI(2256)),
    (kM[lI(4149)] = lI(3480)),
    (kM[lI(4487)] = lI(3731)),
    (kM["StrippedOakWood"] =
      "minecraft:stripped_oak_wood"),
    (kM[lI(3691)] =
      "minecraft:stripped_pale_oak_log"),
    (kM[lI(1030)] = lI(914)),
    (kM[lI(3688)] = lI(796)),
    (kM[lI(2042)] = lI(4743)),
    (kM[
      "StrippedWarpedHyphae"
    ] = lI(3199)),
    (kM[lI(1630)] =
      "minecraft:stripped_warped_stem"),
    (kM["StructureBlock"] =
      lI(1076)),
    (kM[lI(3025)] =
      "minecraft:structure_void"),
    (kM[lI(3111)] = lI(5324)),
    (kM[lI(689)] = lI(1464)),
    (kM[lI(4852)] = lI(1504)),
    (kM[lI(3311)] = lI(1881)),
    (kM[lI(3926)] =
      "minecraft:tall_dry_grass"),
    (kM[lI(2953)] = lI(6374)),
    (kM[lI(5865)] =
      "minecraft:target"),
    (kM["TintedGlass"] = lI(6129)),
    (kM[lI(1867)] = "minecraft:tnt"),
    (kM["Torch"] =
      "minecraft:torch"),
    (kM[lI(380)] = lI(536)),
    (kM[lI(4456)] = lI(2889)),
    (kM[lI(1690)] = lI(2618)),
    (kM[lI(3980)] = lI(4017)),
    (kM["TrialSpawner"] = lI(4221)),
    (kM["TripWire"] = lI(1684)),
    (kM[lI(1965)] =
      "minecraft:tripwire_hook"),
    (kM[lI(5990)] = lI(1962)),
    (kM[lI(2327)] =
      "minecraft:tube_coral_block"),
    (kM[lI(1564)] =
      "minecraft:tube_coral_fan"),
    (kM[lI(3907)] = lI(5192)),
    (kM[lI(4609)] = lI(2308)),
    (kM[lI(3755)] = lI(4816)),
    (kM["TuffBrickSlab"] = lI(5862)),
    (kM["TuffBrickStairs"] =
      lI(5297)),
    (kM[lI(4880)] =
      "minecraft:tuff_brick_wall"),
    (kM[lI(480)] = lI(2976)),
    (kM["TuffDoubleSlab"] =
      lI(1636)),
    (kM[lI(476)] =
      "minecraft:tuff_slab"),
    (kM["TuffStairs"] = lI(2341)),
    (kM[lI(3345)] = lI(1089)),
    (kM[lI(3095)] = lI(2302)),
    (kM["TwistingVines"] = lI(2346)),
    (kM[lI(1986)] = lI(2678)),
    (kM[lI(5343)] =
      "minecraft:underwater_torch"),
    (kM["UndyedShulkerBox"] =
      lI(1557)),
    (kM["Unknown"] = lI(2175)),
    (kM[lI(6148)] = lI(4624)),
    (kM[
      "UnpoweredComparator"
    ] = lI(5315)),
    (kM[lI(2386)] =
      "minecraft:unpowered_repeater"),
    (kM["Vault"] = lI(5952)),
    (kM[lI(3710)] = lI(3152)),
    (kM["Vine"] =
      "minecraft:vine"),
    (kM["WallBanner"] =
      "minecraft:wall_banner"),
    (kM[lI(542)] = lI(2920)),
    (kM[lI(609)] =
      "minecraft:warped_button"),
    (kM[lI(5773)] = lI(5466)),
    (kM[lI(4028)] = lI(6010)),
    (kM["WarpedFence"] = lI(452)),
    (kM[lI(5726)] = lI(6390)),
    (kM[lI(4404)] = lI(1419)),
    (kM[lI(5355)] = lI(5107)),
    (kM[lI(5553)] = lI(1912)),
    (kM[lI(3887)] = lI(3108)),
    (kM["WarpedPlanks"] = lI(6418)),
    (kM[lI(2601)] = lI(1010)),
    (kM[lI(2352)] = lI(2336)),
    (kM[lI(1082)] =
      "minecraft:warped_shelf"),
    (kM[lI(6112)] = lI(6172)),
    (kM["WarpedStairs"] = lI(2933)),
    (kM[lI(1340)] = lI(804)),
    (kM[lI(2769)] = lI(421)),
    (kM[lI(3997)] = lI(1674)),
    (kM[lI(4097)] = lI(2339)),
    (kM["WarpedWartBlock"] =
      "minecraft:warped_wart_block"),
    (kM[lI(4445)] = lI(5304)),
    (kM[lI(2249)] = lI(1727)),
    (kM[
      "WaxedChiseledCopper"
    ] = lI(1995)),
    (kM[lI(2647)] =
      "minecraft:waxed_copper"),
    (kM[lI(868)] =
      "minecraft:waxed_copper_bars"),
    (kM["WaxedCopperBulb"] =
      lI(3284)),
    (kM["WaxedCopperChain"] =
      "minecraft:waxed_copper_chain"),
    (kM["WaxedCopperChest"] =
      lI(5856)),
    (kM[lI(4683)] = lI(2553)),
    (kM[
      "WaxedCopperGolemStatue"
    ] = lI(416)),
    (kM[lI(5423)] = lI(5074)),
    (kM[lI(5788)] = lI(5603)),
    (kM[lI(5290)] =
      "minecraft:waxed_copper_trapdoor"),
    (kM[lI(3039)] = lI(1880)),
    (kM[lI(4645)] = lI(4667)),
    (kM[lI(1535)] = lI(3037)),
    (kM[lI(6245)] = lI(4147)),
    (kM[lI(1217)] = lI(6302)),
    (kM[lI(6154)] =
      "minecraft:waxed_exposed_copper"),
    (kM[lI(4065)] = lI(938)),
    (kM[
      "WaxedExposedCopperBulb"
    ] = lI(3945)),
    (kM[
      "WaxedExposedCopperChain"
    ] =
      "minecraft:waxed_exposed_copper_chain"),
    (kM[lI(1351)] = lI(3939)),
    (kM[lI(4062)] = lI(508)),
    (kM[lI(2235)] = lI(5969)),
    (kM[lI(5487)] = lI(4493)),
    (kM[lI(2899)] = lI(1190)),
    (kM[lI(4514)] = lI(5590)),
    (kM[lI(2577)] = lI(1652)),
    (kM[
      "WaxedExposedCutCopperSlab"
    ] = lI(834)),
    (kM[lI(5490)] = lI(6361)),
    (kM[lI(2691)] =
      "minecraft:waxed_exposed_double_cut_copper_slab"),
    (kM[lI(802)] = lI(3498)),
    (kM[
      "WaxedLightningRod"
    ] = lI(4984)),
    (kM[lI(4444)] = lI(3626)),
    (kM[lI(419)] = lI(1109)),
    (kM[lI(1488)] = lI(5992)),
    (kM[
      "WaxedOxidizedCopperBulb"
    ] = lI(599)),
    (kM[lI(3917)] = lI(603)),
    (kM[lI(6299)] = lI(1184)),
    (kM[lI(6233)] = lI(4413)),
    (kM[lI(5790)] = lI(493)),
    (kM[lI(5144)] =
      "minecraft:waxed_oxidized_copper_grate"),
    (kM[lI(4442)] = lI(657)),
    (kM[lI(2742)] = lI(4819)),
    (kM[lI(1210)] =
      "minecraft:waxed_oxidized_cut_copper"),
    (kM[lI(4674)] = lI(2199)),
    (kM[lI(766)] = lI(5186)),
    (kM[lI(5313)] = lI(6452)),
    (kM[lI(2901)] =
      "minecraft:waxed_oxidized_lightning_rod"),
    (kM[lI(440)] =
      "minecraft:waxed_weathered_chiseled_copper"),
    (kM[
      "WaxedWeatheredCopper"
    ] = lI(5044)),
    (kM[lI(4417)] = lI(2835)),
    (kM[lI(1085)] = lI(2153)),
    (kM[lI(5936)] =
      "minecraft:waxed_weathered_copper_chain"),
    (kM[
      "WaxedWeatheredCopperChest"
    ] = lI(2319)),
    (kM[
      "WaxedWeatheredCopperDoor"
    ] = lI(4602)),
    (kM[
      "WaxedWeatheredCopperGolemStatue"
    ] = lI(3881)),
    (kM[lI(5689)] = lI(1101)),
    (kM[lI(3020)] =
      "minecraft:waxed_weathered_copper_lantern"),
    (kM[
      "WaxedWeatheredCopperTrapdoor"
    ] = lI(3367)),
    (kM[lI(3825)] = lI(970)),
    (kM[
      "WaxedWeatheredCutCopperSlab"
    ] = lI(6409)),
    (kM[lI(5552)] = lI(1031)),
    (kM[lI(2353)] =
      "minecraft:waxed_weathered_double_cut_copper_slab"),
    (kM[
      "WaxedWeatheredLightningRod"
    ] = lI(912)),
    (kM[
      "WeatheredChiseledCopper"
    ] = lI(2230)),
    (kM[lI(739)] = lI(3393)),
    (kM[lI(3382)] = lI(3458)),
    (kM[lI(3300)] = lI(5987)),
    (kM[lI(2883)] = lI(1187)),
    (kM[lI(1074)] = lI(540)),
    (kM[
      "WeatheredCopperDoor"
    ] =
      "minecraft:weathered_copper_door"),
    (kM[lI(5232)] = lI(1493)),
    (kM[lI(2109)] = lI(2196)),
    (kM[lI(6440)] = lI(1991)),
    (kM[lI(5320)] = lI(1408)),
    (kM[lI(2486)] = lI(2524)),
    (kM[lI(1486)] = lI(3838)),
    (kM[lI(4462)] = lI(2575)),
    (kM[lI(2806)] = lI(4784)),
    (kM[
      "WeatheredLightningRod"
    ] = lI(1612)),
    (kM["Web"] =
      "minecraft:web"),
    (kM[lI(2092)] = lI(2171)),
    (kM[lI(2701)] =
      "minecraft:wet_sponge"),
    (kM["Wheat"] =
      "minecraft:wheat"),
    (kM[lI(844)] = lI(4827)),
    (kM[lI(1966)] =
      "minecraft:white_candle_cake"),
    (kM[lI(2686)] = lI(4970)),
    (kM[lI(1687)] = lI(4848)),
    (kM[
      "WhiteConcretePowder"
    ] =
      "minecraft:white_concrete_powder"),
    (kM[lI(1449)] = lI(6088)),
    (kM["WhiteShulkerBox"] =
      lI(5426)),
    (kM[lI(6202)] = lI(4034)),
    (kM[lI(1015)] = lI(4071)),
    (kM[lI(4805)] = lI(6363)),
    (kM[lI(3129)] = lI(5632)),
    (kM[lI(4313)] = lI(1947)),
    (kM["Wildflowers"] = lI(5434)),
    (kM[lI(2358)] =
      "minecraft:wither_rose"),
    (kM[lI(3985)] = lI(1316)),
    (kM[lI(3218)] =
      "minecraft:wooden_button"),
    (kM[lI(2444)] = lI(2110)),
    (kM[lI(4753)] = lI(1161)),
    (kM[lI(4354)] = lI(4858)),
    (kM[lI(5413)] = lI(5510)),
    (kM["YellowCarpet"] = lI(2833)),
    (kM["YellowConcrete"] =
      "minecraft:yellow_concrete"),
    (kM[lI(3093)] = lI(3871)),
    (kM[
      "YellowGlazedTerracotta"
    ] = lI(5388)),
    (kM["YellowShulkerBox"] =
      lI(3924)),
    (kM[lI(2822)] =
      "minecraft:yellow_stained_glass"),
    (kM[
      "YellowStainedGlassPane"
    ] = lI(5378)),
    (kM[lI(5908)] =
      "minecraft:yellow_terracotta"),
    (kM[lI(2127)] = lI(2157)),
    (kM[lI(1263)] = lI(902)),
    kM
  ))(bS || {}),
  bT = ((kM) => (
    (kM[lI(3019)] =
      "minecraft:control_scheme_camera"),
    (kM[lI(5053)] = lI(4902)),
    (kM[lI(632)] = lI(5880)),
    (kM[lI(6317)] =
      "minecraft:follow_orbit"),
    (kM[lI(687)] = lI(428)),
    (kM["ThirdPerson"] = lI(759)),
    (kM[lI(1646)] =
      "minecraft:third_person_front"),
    kM
  ))(bT || {}),
  bU = ((kM) => (
    (kM[lI(866)] = lI(3846)),
    (kM["EnderPearl"] = lI(4786)),
    (kM["GoatHorn"] = lI(3210)),
    (kM[lI(6276)] = lI(2091)),
    (kM["Spear"] = lI(2388)),
    (kM["WindCharge"] = lI(4887)),
    kM
  ))(bU || {}),
  bV = ((kM) => (
    (kM[lI(1724)] = lI(4857)),
    (kM["Overworld"] = lI(1107)),
    (kM[lI(3795)] = lI(4824)),
    kM
  ))(bV || {}),
  bW = ((kM) => (
    (kM[lI(491)] = lI(2803)),
    (kM[lI(1313)] = lI(1362)),
    (kM[lI(6352)] = lI(4663)),
    (kM[lI(1447)] = lI(4209)),
    (kM["ConduitPower"] = lI(6329)),
    (kM["Darkness"] = lI(4961)),
    (kM[lI(3067)] = lI(4349)),
    (kM[lI(1491)] =
      "minecraft:fire_resistance"),
    (kM[lI(4776)] = lI(2697)),
    (kM[lI(5136)] = lI(2395)),
    (kM[lI(4262)] = lI(545)),
    (kM["Infested"] =
      "minecraft:infested"),
    (kM["InstantDamage"] = lI(5848)),
    (kM["InstantHealth"] =
      "minecraft:instant_health"),
    (kM[lI(4908)] =
      "minecraft:invisibility"),
    (kM[lI(477)] = lI(4130)),
    (kM[lI(1957)] = lI(1041)),
    (kM[lI(5513)] = lI(3086)),
    (kM[lI(771)] = lI(3941)),
    (kM["NightVision"] =
      "minecraft:night_vision"),
    (kM[lI(2548)] =
      "minecraft:oozing"),
    (kM[lI(3971)] = lI(2937)),
    (kM[lI(3064)] = lI(3230)),
    (kM[lI(3598)] = lI(3728)),
    (kM["Resistance"] = lI(5843)),
    (kM[lI(2211)] = lI(5546)),
    (kM[lI(3330)] =
      "minecraft:slow_falling"),
    (kM[lI(5479)] = lI(4775)),
    (kM[lI(481)] = lI(2834)),
    (kM[lI(2849)] = lI(1818)),
    (kM[lI(2856)] = lI(4486)),
    (kM[lI(4925)] = lI(3449)),
    (kM[lI(2484)] = lI(2219)),
    (kM[lI(6438)] = lI(6204)),
    (kM["Weaving"] = lI(1359)),
    (kM[lI(2393)] = lI(2617)),
    (kM["Wither"] =
      "minecraft:wither"),
    kM
  ))(bW || {}),
  bX = ((kM) => (
    (kM["AquaAffinity"] = lI(2154)),
    (kM[lI(5695)] = lI(6014)),
    (kM[lI(5760)] = lI(3462)),
    (kM[lI(2105)] = lI(1017)),
    (kM[lI(4949)] = lI(4328)),
    (kM["Breach"] = lI(2850)),
    (kM[lI(2321)] =
      "minecraft:channeling"),
    (kM["Density"] =
      "minecraft:density"),
    (kM[lI(3909)] = lI(4160)),
    (kM["Efficiency"] = lI(2442)),
    (kM["FeatherFalling"] =
      lI(2999)),
    (kM[lI(3702)] = lI(459)),
    (kM[lI(4280)] = lI(2463)),
    (kM[lI(2991)] = lI(1057)),
    (kM["Fortune"] = lI(1532)),
    (kM[lI(3587)] = lI(5254)),
    (kM[lI(639)] = lI(6015)),
    (kM[lI(2227)] = lI(5521)),
    (kM[lI(1780)] = lI(4170)),
    (kM[lI(3775)] = lI(2682)),
    (kM[lI(5093)] =
      "minecraft:luck_of_the_sea"),
    (kM[lI(837)] =
      "minecraft:lunge"),
    (kM[lI(5564)] = lI(3324)),
    (kM[lI(2329)] = lI(2441)),
    (kM[lI(2881)] = lI(4804)),
    (kM[lI(720)] = lI(5734)),
    (kM["Power"] = lI(6062)),
    (kM[lI(2938)] =
      "minecraft:projectile_protection"),
    (kM[lI(1579)] = lI(4364)),
    (kM[lI(5951)] = lI(3862)),
    (kM[lI(4174)] = lI(2083)),
    (kM[lI(4956)] = lI(5083)),
    (kM[lI(2383)] = lI(1179)),
    (kM[lI(2234)] = lI(4829)),
    (kM[lI(2133)] =
      "minecraft:silk_touch"),
    (kM["Smite"] = lI(5710)),
    (kM[lI(4403)] = lI(5970)),
    (kM[lI(3722)] =
      "minecraft:swift_sneak"),
    (kM[lI(4216)] = lI(4374)),
    (kM[lI(3796)] = lI(1892)),
    (kM[lI(2878)] =
      "minecraft:vanishing"),
    (kM[lI(1906)] = lI(2759)),
    kM
  ))(bX || {}),
  bY = ((kM) => (
    (kM[lI(3455)] = lI(6237)),
    (kM[lI(3553)] = lI(1052)),
    (kM["AreaEffectCloud"] =
      lI(1216)),
    (kM[lI(2909)] =
      "minecraft:armadillo"),
    (kM[lI(853)] = lI(4691)),
    (kM["Arrow"] =
      "minecraft:arrow"),
    (kM[lI(5608)] = lI(4134)),
    (kM[lI(1168)] = "minecraft:bat"),
    (kM[lI(529)] = lI(6293)),
    (kM[lI(1635)] =
      "minecraft:blaze"),
    (kM[lI(4131)] = lI(6232)),
    (kM[lI(2085)] = lI(2619)),
    (kM[lI(5863)] = lI(2969)),
    (kM[
      "BreezeWindChargeProjectile"
    ] = lI(5729)),
    (kM[lI(3610)] =
      "minecraft:camel"),
    (kM[lI(3773)] = lI(5833)),
    (kM[lI(6394)] = "minecraft:cat"),
    (kM[lI(1459)] =
      "minecraft:cave_spider"),
    (kM["ChestBoat"] = lI(3566)),
    (kM[lI(3819)] =
      "minecraft:chest_minecart"),
    (kM[lI(1785)] = lI(1405)),
    (kM[lI(1439)] = lI(3768)),
    (kM[lI(4760)] =
      "minecraft:command_block_minecart"),
    (kM["CopperGolem"] =
      "minecraft:copper_golem"),
    (kM[lI(4352)] = "minecraft:cow"),
    (kM[lI(1111)] = lI(3933)),
    (kM[lI(3711)] = lI(4547)),
    (kM[lI(5555)] = lI(6150)),
    (kM[lI(6258)] =
      "minecraft:donkey"),
    (kM[lI(712)] =
      "minecraft:dragon_fireball"),
    (kM[lI(5330)] =
      "minecraft:drowned"),
    (kM[lI(3992)] = lI(6365)),
    (kM[lI(4029)] = lI(1883)),
    (kM[lI(3081)] = lI(4083)),
    (kM[lI(5914)] = lI(1820)),
    (kM[lI(4780)] =
      "minecraft:ender_pearl"),
    (kM[lI(3162)] = lI(6369)),
    (kM[lI(2207)] = lI(5751)),
    (kM[lI(4931)] = lI(2971)),
    (kM["EyeOfEnderSignal"] =
      "minecraft:eye_of_ender_signal"),
    (kM["Fireball"] = lI(2176)),
    (kM["FireworksRocket"] =
      lI(4317)),
    (kM[lI(1989)] = lI(3947)),
    (kM[lI(3231)] = "minecraft:fox"),
    (kM[lI(6436)] = lI(3713)),
    (kM[lI(3038)] = lI(4432)),
    (kM[lI(3245)] = lI(1383)),
    (kM["Goat"] = lI(3342)),
    (kM["Guardian"] = lI(4725)),
    (kM[lI(1776)] = lI(617)),
    (kM[lI(4927)] = lI(3927)),
    (kM[lI(3457)] =
      "minecraft:hopper_minecart"),
    (kM[lI(1819)] = lI(5223)),
    (kM[lI(1185)] = lI(3824)),
    (kM[lI(2225)] = lI(1607)),
    (kM[lI(381)] = lI(6455)),
    (kM[lI(803)] = lI(2226)),
    (kM["Llama"] = lI(2896)),
    (kM[lI(2316)] =
      "minecraft:llama_spit"),
    (kM[lI(3263)] =
      "minecraft:magma_cube"),
    (kM["Minecart"] = lI(4844)),
    (kM[lI(6426)] =
      "minecraft:mooshroom"),
    (kM[lI(6093)] = lI(5762)),
    (kM[lI(582)] = lI(6136)),
    (kM["Npc"] = lI(3785)),
    (kM[lI(4630)] = lI(5221)),
    (kM[
      "OminousItemSpawner"
    ] = lI(1624)),
    (kM[lI(4099)] =
      "minecraft:panda"),
    (kM["Parched"] =
      "minecraft:parched"),
    (kM[lI(2732)] = lI(2493)),
    (kM[lI(1100)] = lI(2452)),
    (kM[lI(6288)] = "minecraft:pig"),
    (kM[lI(2093)] = lI(1620)),
    (kM["PiglinBrute"] =
      "minecraft:piglin_brute"),
    (kM["Pillager"] =
      "minecraft:pillager"),
    (kM[lI(5047)] = lI(3421)),
    (kM[lI(1565)] =
      "minecraft:polar_bear"),
    (kM["Pufferfish"] =
      "minecraft:pufferfish"),
    (kM[lI(2610)] = lI(721)),
    (kM["Ravager"] = lI(6449)),
    (kM[lI(1802)] = lI(5133)),
    (kM[lI(1927)] = lI(601)),
    (kM[lI(1720)] = lI(4033)),
    (kM[lI(4946)] = lI(1317)),
    (kM[lI(2214)] =
      "minecraft:silverfish"),
    (kM[lI(1679)] =
      "minecraft:skeleton"),
    (kM[lI(2202)] =
      "minecraft:skeleton_horse"),
    (kM[lI(3593)] = lI(4694)),
    (kM["SmallFireball"] = lI(831)),
    (kM[lI(3073)] =
      "minecraft:sniffer"),
    (kM[lI(2995)] = lI(1147)),
    (kM["Snowball"] =
      "minecraft:snowball"),
    (kM["Spider"] = lI(2946)),
    (kM[lI(3856)] = lI(3022)),
    (kM[lI(762)] =
      "minecraft:squid"),
    (kM[lI(2053)] =
      "minecraft:stray"),
    (kM[lI(5158)] = lI(2390)),
    (kM[lI(482)] = lI(3000)),
    (kM[lI(2763)] = lI(5011)),
    (kM[lI(1867)] = lI(1343)),
    (kM[lI(2179)] =
      "minecraft:tnt_minecart"),
    (kM[lI(4575)] =
      "minecraft:trader_llama"),
    (kM[lI(1848)] =
      "minecraft:tripod_camera"),
    (kM[lI(3724)] = lI(672)),
    (kM[lI(5668)] = lI(5255)),
    (kM[lI(6354)] = lI(4975)),
    (kM[lI(960)] =
      "minecraft:villager"),
    (kM["VillagerV2"] =
      "minecraft:villager_v2"),
    (kM[lI(6355)] = lI(5336)),
    (kM[lI(4542)] = lI(4150)),
    (kM[lI(4974)] = lI(1243)),
    (kM[
      "WindChargeProjectile"
    ] = lI(448)),
    (kM[lI(6153)] = lI(2502)),
    (kM[lI(4360)] =
      "minecraft:wither"),
    (kM["WitherSkeleton"] =
      "minecraft:wither_skeleton"),
    (kM[lI(2194)] = lI(2076)),
    (kM[lI(4461)] = lI(1379)),
    (kM[lI(856)] =
      "minecraft:wolf"),
    (kM[lI(4719)] =
      "minecraft:xp_bottle"),
    (kM[lI(5955)] =
      "minecraft:xp_orb"),
    (kM[lI(5541)] = lI(3760)),
    (kM[lI(6387)] = lI(2296)),
    (kM[lI(2906)] = lI(3525)),
    (kM[lI(3727)] = lI(2122)),
    (kM[lI(3426)] = lI(3901)),
    (kM[lI(3616)] = lI(597)),
    (kM[lI(5949)] = lI(3886)),
    kM
  ))(bY || {}),
  bZ = ((kM) => (
    (kM[lI(4938)] = lI(2653)),
    (kM[lI(794)] = lI(995)),
    (kM["BuriedTreasure"] =
      lI(4405)),
    (kM[lI(4182)] = lI(4091)),
    (kM[lI(5451)] = lI(4278)),
    (kM["Mansion"] = lI(1265)),
    (kM["Mineshaft"] = lI(1753)),
    (kM[lI(3701)] = lI(6405)),
    (kM[lI(511)] = lI(1641)),
    (kM[lI(5638)] = lI(1615)),
    (kM[lI(2861)] = lI(4954)),
    (kM["Shipwreck"] = lI(5445)),
    (kM["Stronghold"] = lI(5678)),
    (kM[lI(1075)] = lI(5178)),
    (kM[lI(3363)] =
      "minecraft:trail_ruins"),
    (kM[lI(4999)] = lI(949)),
    (kM[lI(4983)] = lI(3154)),
    kM
  ))(bZ || {}),
  c0 = ((kM) => (
    (kM[lI(2238)] = lI(3633)),
    (kM[lI(929)] = lI(862)),
    (kM[lI(1096)] = lI(5039)),
    (kM["AcaciaDoor"] =
      "minecraft:acacia_door"),
    (kM[lI(1014)] = lI(2696)),
    (kM[lI(2243)] = lI(931)),
    (kM[
      "AcaciaHangingSign"
    ] = lI(3892)),
    (kM["AcaciaLeaves"] = lI(1526)),
    (kM["AcaciaLog"] = lI(4942)),
    (kM[lI(2843)] =
      "minecraft:acacia_planks"),
    (kM[lI(442)] = lI(563)),
    (kM[lI(984)] = lI(2048)),
    (kM[lI(2729)] =
      "minecraft:acacia_shelf"),
    (kM[lI(2927)] = lI(734)),
    (kM["AcaciaSlab"] = lI(575)),
    (kM[lI(5596)] = lI(2882)),
    (kM["AcaciaTrapdoor"] =
      lI(4564)),
    (kM[lI(4736)] = lI(4220)),
    (kM["ActivatorRail"] =
      "minecraft:activator_rail"),
    (kM[lI(3797)] = lI(4996)),
    (kM[lI(829)] = lI(5222)),
    (kM[lI(6335)] =
      "minecraft:allow"),
    (kM[lI(5070)] =
      "minecraft:amethyst_block"),
    (kM["AmethystCluster"] =
      lI(3217)),
    (kM[lI(3145)] = lI(6087)),
    (kM[lI(4051)] = lI(5826)),
    (kM[lI(4009)] = lI(4883)),
    (kM[lI(551)] =
      "minecraft:andesite_slab"),
    (kM[lI(3334)] = lI(5246)),
    (kM[lI(3932)] = lI(4213)),
    (kM[lI(6261)] = lI(3999)),
    (kM[lI(5181)] = lI(820)),
    (kM[lI(6212)] = lI(3103)),
    (kM[lI(2964)] = lI(2047)),
    (kM[lI(4574)] = lI(2240)),
    (kM[lI(6098)] = lI(2830)),
    (kM[lI(853)] =
      "minecraft:armor_stand"),
    (kM[lI(3834)] = lI(1228)),
    (kM[lI(1854)] = lI(2061)),
    (kM[lI(583)] = lI(1872)),
    (kM[lI(5511)] =
      "minecraft:axolotl_spawn_egg"),
    (kM[lI(4733)] = lI(2751)),
    (kM[lI(2537)] = lI(2126)),
    (kM[
      "AzaleaLeavesFlowered"
    ] = lI(6020)),
    (kM[lI(3845)] = lI(6331)),
    (kM[lI(5723)] = lI(3720)),
    (kM[lI(3893)] = lI(3314)),
    (kM[lI(3622)] = lI(1774)),
    (kM[lI(4950)] = lI(2712)),
    (kM[lI(2423)] = lI(5961)),
    (kM[lI(4773)] = lI(414)),
    (kM["BambooFence"] =
      "minecraft:bamboo_fence"),
    (kM["BambooFenceGate"] =
      lI(6350)),
    (kM[lI(3452)] =
      "minecraft:bamboo_hanging_sign"),
    (kM["BambooMosaic"] =
      "minecraft:bamboo_mosaic"),
    (kM["BambooMosaicSlab"] =
      lI(5068)),
    (kM[lI(6263)] =
      "minecraft:bamboo_mosaic_stairs"),
    (kM[lI(546)] =
      "minecraft:bamboo_planks"),
    (kM[
      "BambooPressurePlate"
    ] = lI(992)),
    (kM[lI(872)] = lI(5653)),
    (kM[lI(2511)] = lI(2197)),
    (kM[lI(3277)] = lI(5502)),
    (kM[lI(3049)] = lI(3251)),
    (kM[lI(4742)] = lI(3254)),
    (kM[lI(2307)] = lI(1657)),
    (kM[lI(424)] = lI(4873)),
    (kM[lI(2591)] = lI(5928)),
    (kM[lI(1600)] = lI(735)),
    (kM["Basalt"] = lI(1494)),
    (kM["BatSpawnEgg"] = lI(2480)),
    (kM["Beacon"] = lI(987)),
    (kM["Bed"] =
      "minecraft:bed"),
    (kM[lI(1364)] =
      "minecraft:bedrock"),
    (kM["BeeNest"] = lI(3751)),
    (kM[lI(4438)] = lI(5898)),
    (kM["Beef"] = lI(5415)),
    (kM["Beehive"] =
      "minecraft:beehive"),
    (kM["Beetroot"] = lI(5301)),
    (kM[lI(5390)] = lI(4915)),
    (kM[lI(1154)] = lI(588)),
    (kM[lI(2374)] = lI(1949)),
    (kM[lI(3614)] =
      "minecraft:big_dripleaf"),
    (kM["BirchBoat"] = lI(2993)),
    (kM[lI(1370)] = lI(3014)),
    (kM[lI(6347)] = lI(4211)),
    (kM["BirchDoor"] =
      "minecraft:birch_door"),
    (kM["BirchFence"] = lI(6196)),
    (kM[lI(3570)] = lI(1609)),
    (kM[lI(5703)] = lI(530)),
    (kM[lI(5333)] = lI(2258)),
    (kM[lI(1236)] = lI(6039)),
    (kM["BirchPlanks"] = lI(5485)),
    (kM[lI(4485)] =
      "minecraft:birch_pressure_plate"),
    (kM[lI(3259)] = lI(420)),
    (kM[lI(3676)] = lI(356)),
    (kM[lI(1863)] = lI(2368)),
    (kM[lI(6185)] = lI(954)),
    (kM[lI(897)] = lI(3689)),
    (kM["BirchTrapdoor"] =
      "minecraft:birch_trapdoor"),
    (kM["BirchWood"] = lI(1524)),
    (kM["BlackBundle"] = lI(1289)),
    (kM["BlackCandle"] =
      "minecraft:black_candle"),
    (kM["BlackCarpet"] = lI(3793)),
    (kM[lI(1306)] = lI(5168)),
    (kM[
      "BlackConcretePowder"
    ] = lI(5043)),
    (kM[lI(6211)] =
      "minecraft:black_dye"),
    (kM[lI(5219)] = lI(926)),
    (kM[lI(955)] =
      "minecraft:black_harness"),
    (kM[lI(2331)] = lI(998)),
    (kM[lI(2298)] = lI(5102)),
    (kM[lI(5381)] = lI(3077)),
    (kM[lI(5881)] = lI(518)),
    (kM[lI(4249)] =
      "minecraft:black_wool"),
    (kM[lI(4392)] =
      "minecraft:blackstone"),
    (kM[lI(3577)] = lI(5588)),
    (kM[lI(3194)] = lI(6183)),
    (kM[lI(1285)] = lI(3448)),
    (kM[lI(3800)] =
      "minecraft:blade_pottery_sherd"),
    (kM[lI(479)] = lI(4356)),
    (kM[lI(1261)] = lI(6034)),
    (kM[lI(3812)] = lI(2345)),
    (kM[lI(884)] =
      "minecraft:blaze_spawn_egg"),
    (kM[lI(6448)] = lI(6366)),
    (kM[lI(4907)] = lI(3847)),
    (kM[lI(2911)] = lI(6241)),
    (kM[lI(3437)] = lI(3869)),
    (kM[
      "BlueConcretePowder"
    ] = lI(4513)),
    (kM[lI(2516)] = lI(1034)),
    (kM[lI(5152)] =
      "minecraft:blue_egg"),
    (kM[lI(6229)] = lI(535)),
    (kM["BlueHarness"] = lI(1095)),
    (kM[lI(2065)] = lI(1115)),
    (kM[lI(2005)] =
      "minecraft:blue_orchid"),
    (kM["BlueShulkerBox"] =
      "minecraft:blue_shulker_box"),
    (kM["BlueStainedGlass"] =
      "minecraft:blue_stained_glass"),
    (kM[lI(3573)] = lI(2495)),
    (kM[lI(4292)] = lI(2641)),
    (kM[lI(1424)] = lI(6107)),
    (kM[lI(3790)] =
      "minecraft:bogged_spawn_egg"),
    (kM[lI(5783)] = lI(5924)),
    (kM["Bone"] = lI(1865)),
    (kM[lI(4318)] = lI(6041)),
    (kM["BoneMeal"] = lI(898)),
    (kM[lI(390)] =
      "minecraft:book"),
    (kM["Bookshelf"] = lI(4934)),
    (kM["BorderBlock"] = lI(1480)),
    (kM[lI(1958)] =
      "minecraft:bordure_indented_banner_pattern"),
    (kM[lI(4959)] = lI(2449)),
    (kM[lI(5738)] = lI(4435)),
    (kM[lI(2247)] =
      "minecraft:brain_coral"),
    (kM[lI(3121)] = lI(3474)),
    (kM["BrainCoralFan"] = lI(5933)),
    (kM[lI(3961)] =
      "minecraft:bread"),
    (kM[lI(2580)] = lI(3990)),
    (kM["BreezeSpawnEgg"] =
      lI(1537)),
    (kM[lI(1389)] = lI(2931)),
    (kM[lI(6236)] = lI(524)),
    (kM[lI(447)] = lI(760)),
    (kM["BrickBlock"] = lI(5667)),
    (kM["BrickSlab"] = lI(3368)),
    (kM[lI(5702)] = lI(3061)),
    (kM[lI(3298)] =
      "minecraft:brick_wall"),
    (kM[lI(1899)] = lI(3783)),
    (kM[lI(1067)] = lI(2541)),
    (kM["BrownCarpet"] = lI(1576)),
    (kM[lI(2022)] = lI(1672)),
    (kM[
      "BrownConcretePowder"
    ] = lI(4711)),
    (kM["BrownDye"] =
      "minecraft:brown_dye"),
    (kM[lI(925)] = lI(2916)),
    (kM[lI(5660)] = lI(905)),
    (kM["BrownHarness"] = lI(5656)),
    (kM["BrownMushroom"] = lI(3076)),
    (kM[lI(2740)] = lI(2420)),
    (kM["BrownShulkerBox"] =
      lI(573)),
    (kM[
      "BrownStainedGlass"
    ] = lI(1631)),
    (kM[lI(6053)] = lI(5389)),
    (kM["BrownTerracotta"] =
      "minecraft:brown_terracotta"),
    (kM[lI(896)] = lI(3247)),
    (kM[lI(2758)] = lI(3293)),
    (kM[lI(4605)] =
      "minecraft:bubble_coral"),
    (kM["BubbleCoralBlock"] =
      lI(6403)),
    (kM[lI(4822)] = lI(497)),
    (kM[lI(4563)] = lI(5204)),
    (kM[lI(4188)] = lI(5075)),
    (kM[lI(2275)] = lI(841)),
    (kM[lI(2483)] = lI(1826)),
    (kM[lI(5774)] =
      "minecraft:bush"),
    (kM[lI(3607)] = lI(370)),
    (kM["CactusFlower"] = lI(2119)),
    (kM[lI(1637)] = lI(3742)),
    (kM[lI(3791)] = lI(5622)),
    (kM[lI(4627)] = lI(2008)),
    (kM[
      "CamelHuskSpawnEgg"
    ] = lI(6000)),
    (kM[lI(2392)] =
      "minecraft:camel_spawn_egg"),
    (kM[lI(6126)] = lI(2451)),
    (kM[lI(4424)] = lI(5927)),
    (kM["Carrot"] = lI(2809)),
    (kM[lI(2533)] = lI(6057)),
    (kM[lI(2813)] = lI(2839)),
    (kM[lI(4019)] = lI(4454)),
    (kM[lI(3672)] =
      "minecraft:cat_spawn_egg"),
    (kM[lI(1053)] =
      "minecraft:cauldron"),
    (kM[lI(3673)] =
      "minecraft:cave_spider_spawn_egg"),
    (kM[
      "ChainCommandBlock"
    ] = lI(1584)),
    (kM["ChainmailBoots"] =
      lI(1501)),
    (kM[lI(4255)] = lI(5094)),
    (kM[lI(4797)] = lI(5965)),
    (kM[lI(5073)] = lI(2720)),
    (kM[lI(821)] = lI(1314)),
    (kM["CherryBoat"] = lI(757)),
    (kM["CherryButton"] = lI(3575)),
    (kM[lI(5239)] = lI(552)),
    (kM[lI(1976)] =
      "minecraft:cherry_door"),
    (kM[lI(4778)] = lI(809)),
    (kM[lI(3634)] = lI(2864)),
    (kM[lI(1004)] = lI(6035)),
    (kM[lI(5253)] = lI(2824)),
    (kM["CherryLog"] = lI(3173)),
    (kM["CherryPlanks"] = lI(3044)),
    (kM[lI(6085)] = lI(3347)),
    (kM[lI(5386)] = lI(6431)),
    (kM[lI(6341)] = lI(5700)),
    (kM["CherrySign"] = lI(2593)),
    (kM[lI(1877)] = lI(4070)),
    (kM[lI(1969)] = lI(2684)),
    (kM[lI(5350)] = lI(5582)),
    (kM[lI(3337)] =
      "minecraft:cherry_wood"),
    (kM[lI(1292)] = lI(5873)),
    (kM["ChestMinecart"] = lI(5012)),
    (kM[lI(1785)] =
      "minecraft:chicken"),
    (kM[lI(5203)] =
      "minecraft:chicken_spawn_egg"),
    (kM[lI(3884)] =
      "minecraft:chipped_anvil"),
    (kM[lI(2315)] = lI(5682)),
    (kM[lI(377)] = lI(3407)),
    (kM[lI(4741)] = lI(6182)),
    (kM[lI(6080)] =
      "minecraft:chiseled_nether_bricks"),
    (kM[lI(2200)] = lI(5475)),
    (kM[lI(6294)] = lI(6118)),
    (kM[lI(5207)] =
      "minecraft:chiseled_red_sandstone"),
    (kM[lI(832)] = lI(4367)),
    (kM[lI(4281)] = lI(6323)),
    (kM[
      "ChiseledStoneBricks"
    ] = lI(425)),
    (kM[lI(1001)] = lI(2817)),
    (kM[lI(2137)] = lI(3692)),
    (kM["ChorusFlower"] =
      "minecraft:chorus_flower"),
    (kM["ChorusFruit"] = lI(4603)),
    (kM[lI(3013)] =
      "minecraft:chorus_plant"),
    (kM["Clay"] = lI(5531)),
    (kM["ClayBall"] = lI(6037)),
    (kM[lI(5699)] =
      "minecraft:clock"),
    (kM[lI(4666)] =
      "minecraft:closed_eyeblossom"),
    (kM[lI(3646)] = lI(2151)),
    (kM[lI(793)] =
      "minecraft:coal_block"),
    (kM[lI(1703)] =
      "minecraft:coal_ore"),
    (kM["CoarseDirt"] = lI(4056)),
    (kM[lI(971)] =
      "minecraft:coast_armor_trim_smithing_template"),
    (kM["CobbledDeepslate"] =
      lI(5338)),
    (kM[lI(3957)] = lI(3504)),
    (kM[lI(4410)] =
      "minecraft:cobbled_deepslate_stairs"),
    (kM[lI(5151)] = lI(5276)),
    (kM["Cobblestone"] =
      "minecraft:cobblestone"),
    (kM["CobblestoneSlab"] =
      lI(4004)),
    (kM["CobblestoneWall"] =
      lI(3759)),
    (kM[lI(4768)] = lI(3645)),
    (kM[lI(1439)] = lI(3768)),
    (kM[lI(1619)] =
      "minecraft:cod_bucket"),
    (kM[lI(4911)] =
      "minecraft:cod_spawn_egg"),
    (kM[lI(2521)] =
      "minecraft:command_block"),
    (kM[lI(4760)] = lI(5593)),
    (kM[lI(5177)] =
      "minecraft:comparator"),
    (kM[lI(3829)] = lI(5529)),
    (kM[lI(1273)] = lI(5398)),
    (kM[lI(555)] =
      "minecraft:conduit"),
    (kM[lI(880)] = lI(2608)),
    (kM[lI(5575)] = lI(4922)),
    (kM[lI(5962)] = lI(1566)),
    (kM[lI(2960)] = lI(1629)),
    (kM[lI(2996)] = lI(5923)),
    (kM[lI(3721)] =
      "minecraft:cooked_rabbit"),
    (kM[lI(4731)] =
      "minecraft:cooked_salmon"),
    (kM[lI(4519)] = lI(2623)),
    (kM["CopperAxe"] = lI(456)),
    (kM[lI(5009)] = lI(1628)),
    (kM["CopperBlock"] = lI(4932)),
    (kM["CopperBoots"] = lI(4803)),
    (kM[lI(3176)] = lI(2767)),
    (kM[lI(1736)] = lI(1985)),
    (kM[lI(596)] = lI(873)),
    (kM[lI(3238)] =
      "minecraft:copper_chestplate"),
    (kM["CopperDoor"] = lI(1998)),
    (kM[lI(5243)] = lI(1106)),
    (kM[lI(5704)] = lI(5978)),
    (kM[lI(3069)] = lI(2421)),
    (kM["CopperHelmet"] = lI(4527)),
    (kM[lI(847)] = lI(1235)),
    (kM["CopperHorseArmor"] =
      "minecraft:copper_horse_armor"),
    (kM[lI(359)] =
      "minecraft:copper_ingot"),
    (kM[lI(3745)] = lI(1178)),
    (kM[lI(4357)] = lI(2190)),
    (kM[lI(1346)] = lI(3770)),
    (kM[lI(2633)] = lI(2602)),
    (kM[lI(2140)] = lI(1307)),
    (kM["CopperPickaxe"] = lI(3683)),
    (kM[lI(368)] = lI(663)),
    (kM[lI(5673)] = lI(1553)),
    (kM[lI(1002)] =
      "minecraft:copper_sword"),
    (kM[lI(5003)] = lI(3394)),
    (kM[lI(1944)] = lI(2581)),
    (kM["Cornflower"] = lI(4834)),
    (kM[lI(5344)] =
      "minecraft:cow_spawn_egg"),
    (kM[lI(3678)] =
      "minecraft:cracked_deepslate_bricks"),
    (kM[lI(2802)] = lI(767)),
    (kM[lI(5337)] =
      "minecraft:cracked_nether_bricks"),
    (kM[
      "CrackedPolishedBlackstoneBricks"
    ] = lI(3475)),
    (kM[lI(5048)] =
      "minecraft:cracked_stone_bricks"),
    (kM[lI(5576)] = lI(4937)),
    (kM["CraftingTable"] = lI(2107)),
    (kM["CreakingHeart"] = lI(6248)),
    (kM[lI(3786)] = lI(6045)),
    (kM[lI(5449)] = lI(4420)),
    (kM[lI(4923)] = lI(4587)),
    (kM[lI(3243)] = lI(2370)),
    (kM["CrimsonButton"] = lI(2445)),
    (kM[lI(3851)] =
      "minecraft:crimson_door"),
    (kM["CrimsonFence"] =
      "minecraft:crimson_fence"),
    (kM["CrimsonFenceGate"] =
      "minecraft:crimson_fence_gate"),
    (kM[lI(1873)] =
      "minecraft:crimson_fungus"),
    (kM[lI(6200)] = lI(4225)),
    (kM[lI(5776)] = lI(429)),
    (kM[lI(3865)] =
      "minecraft:crimson_nylium"),
    (kM[lI(2902)] = lI(1756)),
    (kM[
      "CrimsonPressurePlate"
    ] = lI(3769)),
    (kM[lI(1353)] =
      "minecraft:crimson_roots"),
    (kM[lI(901)] = lI(2680)),
    (kM["CrimsonSign"] = lI(1730)),
    (kM["CrimsonSlab"] = lI(5010)),
    (kM[lI(4473)] =
      "minecraft:crimson_stairs"),
    (kM[lI(685)] = lI(444)),
    (kM[lI(5835)] = lI(6380)),
    (kM[lI(4655)] = lI(1984)),
    (kM[lI(5814)] = lI(4978)),
    (kM["CutCopper"] = lI(5400)),
    (kM[lI(4006)] = lI(2848)),
    (kM["CutCopperStairs"] =
      lI(4272)),
    (kM[lI(4610)] =
      "minecraft:cut_red_sandstone"),
    (kM[
      "CutRedSandstoneSlab"
    ] = lI(4060)),
    (kM["CutSandstone"] = lI(2542)),
    (kM[lI(3991)] =
      "minecraft:cut_sandstone_slab"),
    (kM[lI(5129)] = lI(1172)),
    (kM["CyanCandle"] = lI(4136)),
    (kM[lI(3015)] = lI(1656)),
    (kM[lI(3551)] = lI(2719)),
    (kM[lI(5610)] = lI(4811)),
    (kM[lI(4680)] = lI(947)),
    (kM[
      "CyanGlazedTerracotta"
    ] = lI(3662)),
    (kM["CyanHarness"] =
      "minecraft:cyan_harness"),
    (kM[lI(5113)] = lI(1490)),
    (kM[lI(2706)] = lI(4474)),
    (kM[
      "CyanStainedGlassPane"
    ] = lI(4187)),
    (kM[lI(4355)] = lI(3677)),
    (kM[lI(1992)] = lI(5230)),
    (kM[lI(3261)] = lI(5008)),
    (kM[lI(6104)] =
      "minecraft:dandelion"),
    (kM[lI(2624)] = lI(401)),
    (kM[lI(1322)] = lI(3066)),
    (kM[lI(3361)] = lI(1757)),
    (kM["DarkOakChestBoat"] =
      lI(4664)),
    (kM[lI(1850)] = lI(2576)),
    (kM[lI(6264)] =
      "minecraft:dark_oak_fence"),
    (kM[lI(4566)] = lI(1420)),
    (kM[lI(4430)] = lI(677)),
    (kM["DarkOakLeaves"] = lI(502)),
    (kM["DarkOakLog"] = lI(4346)),
    (kM[lI(772)] = lI(2683)),
    (kM[
      "DarkOakPressurePlate"
    ] =
      "minecraft:dark_oak_pressure_plate"),
    (kM["DarkOakSapling"] =
      lI(2414)),
    (kM[lI(1063)] =
      "minecraft:dark_oak_shelf"),
    (kM["DarkOakSign"] = lI(5273)),
    (kM["DarkOakSlab"] = lI(438)),
    (kM[lI(2922)] = lI(957)),
    (kM[lI(3685)] = lI(4277)),
    (kM[lI(3910)] = lI(3772)),
    (kM[lI(3687)] = lI(3613)),
    (kM[lI(1874)] = lI(4586)),
    (kM[lI(2664)] = lI(3767)),
    (kM[lI(1332)] =
      "minecraft:daylight_detector"),
    (kM["DeadBrainCoral"] =
      "minecraft:dead_brain_coral"),
    (kM[lI(579)] = lI(2552)),
    (kM[lI(4651)] = lI(1731)),
    (kM[lI(3916)] = lI(1162)),
    (kM[lI(5755)] = lI(2823)),
    (kM[
      "DeadBubbleCoralFan"
    ] =
      "minecraft:dead_bubble_coral_fan"),
    (kM[lI(4282)] =
      "minecraft:dead_fire_coral"),
    (kM[lI(5392)] = lI(1298)),
    (kM[lI(2397)] = lI(5758)),
    (kM[lI(1040)] =
      "minecraft:dead_horn_coral"),
    (kM[lI(4758)] = lI(3084)),
    (kM[lI(1573)] =
      "minecraft:dead_horn_coral_fan"),
    (kM[lI(5627)] =
      "minecraft:dead_tube_coral"),
    (kM[
      "DeadTubeCoralBlock"
    ] =
      "minecraft:dead_tube_coral_block"),
    (kM["DeadTubeCoralFan"] =
      "minecraft:dead_tube_coral_fan"),
    (kM["Deadbush"] = lI(5488)),
    (kM["DecoratedPot"] = lI(5240)),
    (kM["Deepslate"] =
      "minecraft:deepslate"),
    (kM[lI(2131)] = lI(1197)),
    (kM[lI(4196)] = lI(4372)),
    (kM[lI(2709)] =
      "minecraft:deepslate_brick_wall"),
    (kM["DeepslateBricks"] =
      lI(1232)),
    (kM["DeepslateCoalOre"] =
      lI(5450)),
    (kM[lI(1260)] = lI(3420)),
    (kM[
      "DeepslateDiamondOre"
    ] = lI(654)),
    (kM[
      "DeepslateEmeraldOre"
    ] =
      "minecraft:deepslate_emerald_ore"),
    (kM[lI(4212)] = lI(5244)),
    (kM[lI(494)] = lI(1543)),
    (kM[
      "DeepslateLapisOre"
    ] = lI(5042)),
    (kM[
      "DeepslateRedstoneOre"
    ] = lI(2228)),
    (kM[
      "DeepslateTileSlab"
    ] =
      "minecraft:deepslate_tile_slab"),
    (kM[lI(5522)] = lI(2743)),
    (kM[
      "DeepslateTileWall"
    ] = lI(5056)),
    (kM["DeepslateTiles"] =
      "minecraft:deepslate_tiles"),
    (kM[lI(4436)] = lI(3418)),
    (kM[lI(1952)] =
      "minecraft:detector_rail"),
    (kM[lI(5808)] = lI(4654)),
    (kM[lI(6024)] =
      "minecraft:diamond_axe"),
    (kM[lI(5367)] = lI(5292)),
    (kM[lI(5651)] = lI(2375)),
    (kM[lI(4273)] = lI(2255)),
    (kM["DiamondHelmet"] = lI(566)),
    (kM["DiamondHoe"] = lI(2040)),
    (kM[lI(5026)] = lI(3285)),
    (kM[lI(723)] = lI(422)),
    (kM[
      "DiamondNautilusArmor"
    ] = lI(3707)),
    (kM[lI(4882)] = lI(2710)),
    (kM["DiamondPickaxe"] =
      lI(4963)),
    (kM[lI(1312)] = lI(2915)),
    (kM[lI(4912)] =
      "minecraft:diamond_spear"),
    (kM["DiamondSword"] =
      "minecraft:diamond_sword"),
    (kM[lI(3861)] = lI(1451)),
    (kM[lI(1725)] =
      "minecraft:diorite_slab"),
    (kM[lI(1295)] = lI(6215)),
    (kM[lI(5483)] =
      "minecraft:diorite_wall"),
    (kM[lI(4395)] = lI(3778)),
    (kM[lI(3708)] = lI(4521)),
    (kM[lI(4826)] = lI(2143)),
    (kM["Dispenser"] = lI(4391)),
    (kM["DolphinSpawnEgg"] =
      lI(2884)),
    (kM[lI(5789)] =
      "minecraft:donkey_spawn_egg"),
    (kM["DragonBreath"] =
      "minecraft:dragon_breath"),
    (kM[lI(549)] = lI(2690)),
    (kM["DragonHead"] = lI(2555)),
    (kM[lI(5586)] = lI(2648)),
    (kM[lI(892)] = lI(5111)),
    (kM[lI(2879)] = lI(4104)),
    (kM[lI(4762)] =
      "minecraft:dripstone_block"),
    (kM["Dropper"] = lI(1935)),
    (kM["DrownedSpawnEgg"] =
      "minecraft:drowned_spawn_egg"),
    (kM[lI(4969)] = lI(779)),
    (kM[lI(3021)] =
      "minecraft:echo_shard"),
    (kM[lI(3992)] = lI(6365)),
    (kM[lI(718)] = lI(4941)),
    (kM[lI(3896)] = lI(409)),
    (kM[lI(3159)] =
      "minecraft:emerald"),
    (kM["EmeraldBlock"] = lI(2455)),
    (kM[lI(4529)] = lI(4895)),
    (kM["EmptyMap"] =
      "minecraft:empty_map"),
    (kM[lI(3639)] =
      "minecraft:enchanted_book"),
    (kM[lI(3994)] = lI(2657)),
    (kM[lI(2796)] = lI(4722)),
    (kM[lI(1515)] = lI(1276)),
    (kM["EndBricks"] = lI(3754)),
    (kM["EndCrystal"] =
      "minecraft:end_crystal"),
    (kM["EndPortalFrame"] =
      lI(2470)),
    (kM[lI(2324)] = lI(1994)),
    (kM[lI(3885)] = lI(4506)),
    (kM[lI(6027)] = lI(2108)),
    (kM[
      "EndStoneBrickWall"
    ] = lI(3142)),
    (kM[lI(2215)] =
      "minecraft:ender_chest"),
    (kM[lI(1175)] =
      "minecraft:ender_dragon_spawn_egg"),
    (kM[lI(4520)] =
      "minecraft:ender_eye"),
    (kM[lI(4780)] = lI(4786)),
    (kM[lI(5714)] = lI(4304)),
    (kM[lI(3799)] = lI(572)),
    (kM[lI(4646)] = lI(4158)),
    (kM[lI(3929)] = lI(2312)),
    (kM[lI(6343)] = lI(6144)),
    (kM[lI(3653)] = lI(4614)),
    (kM[lI(2612)] =
      "minecraft:exposed_copper"),
    (kM[lI(2923)] =
      "minecraft:exposed_copper_bars"),
    (kM[lI(2399)] =
      "minecraft:exposed_copper_bulb"),
    (kM[
      "ExposedCopperChain"
    ] = lI(652)),
    (kM[
      "ExposedCopperChest"
    ] =
      "minecraft:exposed_copper_chest"),
    (kM[
      "ExposedCopperDoor"
    ] = lI(3557)),
    (kM[
      "ExposedCopperGolemStatue"
    ] = lI(2988)),
    (kM[lI(1549)] = lI(2078)),
    (kM[lI(4036)] =
      "minecraft:exposed_copper_lantern"),
    (kM[
      "ExposedCopperTrapdoor"
    ] = lI(2925)),
    (kM[lI(3777)] = lI(2217)),
    (kM[
      "ExposedCutCopperSlab"
    ] = lI(6402)),
    (kM[lI(4002)] = lI(2665)),
    (kM[lI(673)] = lI(5635)),
    (kM[lI(3429)] =
      "minecraft:eye_armor_trim_smithing_template"),
    (kM["Farmland"] = lI(5300)),
    (kM[lI(4861)] =
      "minecraft:feather"),
    (kM["FenceGate"] = lI(644)),
    (kM[lI(2961)] = lI(1131)),
    (kM[lI(3877)] = lI(3922)),
    (kM[lI(5410)] = lI(2046)),
    (kM[lI(2662)] = lI(5261)),
    (kM["FireCharge"] = lI(5057)),
    (kM[lI(6273)] =
      "minecraft:fire_coral"),
    (kM[lI(5021)] =
      "minecraft:fire_coral_block"),
    (kM[lI(773)] = lI(3383)),
    (kM[lI(5613)] = lI(3615)),
    (kM[lI(3003)] = lI(567)),
    (kM[lI(3303)] =
      "minecraft:firework_star"),
    (kM[lI(6044)] =
      "minecraft:fishing_rod"),
    (kM[lI(4905)] = lI(3888)),
    (kM[lI(5428)] = lI(5405)),
    (kM[lI(3582)] = lI(1705)),
    (kM[lI(1365)] = lI(1398)),
    (kM[lI(3151)] = lI(2670)),
    (kM[lI(2951)] = lI(878)),
    (kM[
      "FlowerBannerPattern"
    ] =
      "minecraft:flower_banner_pattern"),
    (kM[lI(1233)] =
      "minecraft:flower_pot"),
    (kM["FloweringAzalea"] =
      "minecraft:flowering_azalea"),
    (kM["FoxSpawnEgg"] = lI(2198)),
    (kM[lI(3962)] = lI(5174)),
    (kM[lI(6342)] = lI(4783)),
    (kM[lI(1675)] = lI(4546)),
    (kM[lI(2674)] = lI(4794)),
    (kM[lI(3737)] = lI(4042)),
    (kM[lI(378)] = lI(4309)),
    (kM[lI(2437)] = lI(6100)),
    (kM[lI(4207)] = lI(5062)),
    (kM[lI(3857)] = lI(2663)),
    (kM[lI(2208)] = lI(5437)),
    (kM[lI(4146)] = lI(5943)),
    (kM[lI(1931)] =
      "minecraft:glass_pane"),
    (kM[lI(2236)] =
      "minecraft:glistering_melon_slice"),
    (kM[lI(4790)] =
      "minecraft:globe_banner_pattern"),
    (kM[lI(5976)] = lI(5799)),
    (kM[lI(2422)] = lI(838)),
    (kM[lI(5195)] = lI(3761)),
    (kM[lI(2361)] =
      "minecraft:glow_lichen"),
    (kM[
      "GlowSquidSpawnEgg"
    ] = lI(397)),
    (kM[lI(2793)] = lI(2498)),
    (kM[lI(6337)] = lI(5516)),
    (kM["GoatHorn"] =
      "minecraft:goat_horn"),
    (kM[lI(3533)] =
      "minecraft:goat_spawn_egg"),
    (kM[lI(1520)] = lI(2072)),
    (kM[lI(670)] = lI(1765)),
    (kM[lI(1221)] =
      "minecraft:gold_nugget"),
    (kM[lI(3526)] = lI(6166)),
    (kM[lI(2655)] = lI(3235)),
    (kM[lI(2314)] = lI(2142)),
    (kM[lI(5464)] = lI(4689)),
    (kM[lI(5175)] = lI(3201)),
    (kM[lI(1183)] = lI(4205)),
    (kM[lI(4669)] = lI(4145)),
    (kM[lI(1928)] = lI(2239)),
    (kM["GoldenHoe"] = lI(5900)),
    (kM[lI(3189)] = lI(5126)),
    (kM[lI(1934)] = lI(4541)),
    (kM[lI(705)] = lI(922)),
    (kM[lI(4039)] =
      "minecraft:golden_pickaxe"),
    (kM[lI(1366)] = lI(2842)),
    (kM[lI(6156)] = lI(5907)),
    (kM["GoldenSpear"] = lI(2379)),
    (kM[lI(1227)] =
      "minecraft:golden_sword"),
    (kM[lI(2389)] = lI(792)),
    (kM[lI(4118)] = lI(594)),
    (kM[lI(743)] =
      "minecraft:granite_stairs"),
    (kM[lI(1836)] = lI(5034)),
    (kM[lI(5365)] =
      "minecraft:grass_block"),
    (kM[lI(3215)] = lI(675)),
    (kM[lI(6451)] =
      "minecraft:gravel"),
    (kM[lI(2020)] = lI(5377)),
    (kM[lI(3276)] = lI(4059)),
    (kM["GrayCarpet"] = lI(5139)),
    (kM[lI(3348)] =
      "minecraft:gray_concrete"),
    (kM[lI(562)] = lI(6031)),
    (kM[lI(2801)] = lI(1778)),
    (kM[
      "GrayGlazedTerracotta"
    ] = lI(5693)),
    (kM[lI(3477)] = lI(2371)),
    (kM["GrayShulkerBox"] =
      lI(3686)),
    (kM[lI(4853)] =
      "minecraft:gray_stained_glass"),
    (kM[lI(5861)] =
      "minecraft:gray_stained_glass_pane"),
    (kM[lI(5508)] = lI(5015)),
    (kM[lI(1568)] = lI(4739)),
    (kM[lI(2982)] = lI(4027)),
    (kM["GreenCandle"] = lI(4604)),
    (kM[lI(3333)] = lI(6386)),
    (kM["GreenConcrete"] = lI(1303)),
    (kM[
      "GreenConcretePowder"
    ] = lI(4807)),
    (kM[lI(3650)] =
      "minecraft:green_dye"),
    (kM[lI(5810)] =
      "minecraft:green_glazed_terracotta"),
    (kM["GreenHarness"] = lI(6133)),
    (kM[lI(6040)] = lI(2303)),
    (kM[
      "GreenStainedGlass"
    ] = lI(4408)),
    (kM[lI(3548)] = lI(6165)),
    (kM[lI(6447)] = lI(1331)),
    (kM[lI(3684)] =
      "minecraft:green_wool"),
    (kM[lI(4526)] = lI(1597)),
    (kM[lI(5024)] = lI(5938)),
    (kM[lI(5154)] = lI(3636)),
    (kM[lI(3771)] = lI(2985)),
    (kM[lI(4955)] = lI(4866)),
    (kM[lI(492)] = lI(471)),
    (kM[lI(2875)] = lI(5572)),
    (kM["HardenedClay"] =
      "minecraft:hardened_clay"),
    (kM[lI(3696)] =
      "minecraft:hay_block"),
    (kM["HeartOfTheSea"] = lI(5793)),
    (kM[
      "HeartPotterySherd"
    ] = lI(5191)),
    (kM[lI(3638)] =
      "minecraft:heartbreak_pottery_sherd"),
    (kM["HeavyCore"] = lI(5438)),
    (kM[lI(3726)] = lI(3762)),
    (kM["HoglinSpawnEgg"] =
      lI(3494)),
    (kM[lI(1841)] = lI(4206)),
    (kM[lI(5720)] = lI(3119)),
    (kM["Honeycomb"] = lI(4787)),
    (kM[lI(4977)] = lI(2676)),
    (kM["Hopper"] = lI(5340)),
    (kM["HopperMinecart"] =
      lI(6083)),
    (kM[lI(3658)] = lI(5515)),
    (kM["HornCoralBlock"] =
      "minecraft:horn_coral_block"),
    (kM[lI(5176)] = lI(3558)),
    (kM[lI(6060)] = lI(4184)),
    (kM[
      "HostArmorTrimSmithingTemplate"
    ] = lI(6181)),
    (kM[lI(1538)] =
      "minecraft:howl_pottery_sherd"),
    (kM[lI(4791)] = lI(2400)),
    (kM[lI(5733)] = lI(4671)),
    (kM[lI(2364)] =
      "minecraft:infested_chiseled_stone_bricks"),
    (kM[lI(1151)] = lI(1170)),
    (kM[lI(2627)] =
      "minecraft:infested_cracked_stone_bricks"),
    (kM[lI(4735)] = lI(1839)),
    (kM[
      "InfestedMossyStoneBricks"
    ] = lI(3071)),
    (kM[lI(4425)] =
      "minecraft:infested_stone"),
    (kM[lI(5917)] = lI(2417)),
    (kM["InkSac"] = lI(4500)),
    (kM[lI(2934)] = lI(4869)),
    (kM[lI(6371)] = lI(1539)),
    (kM[lI(4979)] =
      "minecraft:iron_block"),
    (kM[lI(2895)] = lI(1500)),
    (kM[lI(962)] = lI(4799)),
    (kM[lI(3705)] =
      "minecraft:iron_chestplate"),
    (kM["IronDoor"] = lI(5007)),
    (kM[lI(5412)] =
      "minecraft:iron_golem_spawn_egg"),
    (kM[lI(736)] = lI(2574)),
    (kM[lI(3578)] = lI(2643)),
    (kM[lI(4533)] = lI(1064)),
    (kM[lI(1171)] =
      "minecraft:iron_ingot"),
    (kM[lI(3241)] =
      "minecraft:iron_leggings"),
    (kM[lI(6001)] = lI(5363)),
    (kM[lI(3612)] =
      "minecraft:iron_nugget"),
    (kM[lI(5480)] = lI(4688)),
    (kM[lI(1686)] = lI(2815)),
    (kM["IronShovel"] = lI(3120)),
    (kM["IronSpear"] =
      "minecraft:iron_spear"),
    (kM[lI(1155)] = lI(5831)),
    (kM[lI(2866)] = lI(3620)),
    (kM[lI(1180)] = lI(3374)),
    (kM[lI(5739)] = lI(417)),
    (kM["JungleBoat"] = lI(6122)),
    (kM[lI(4598)] = lI(5448)),
    (kM[lI(2062)] = lI(592)),
    (kM[lI(5547)] = lI(4363)),
    (kM["JungleFence"] = lI(5537)),
    (kM[lI(4066)] = lI(4986)),
    (kM[
      "JungleHangingSign"
    ] =
      "minecraft:jungle_hanging_sign"),
    (kM[lI(2854)] = lI(3738)),
    (kM[lI(3310)] = lI(2692)),
    (kM[lI(724)] =
      "minecraft:jungle_planks"),
    (kM[lI(1948)] = lI(5737)),
    (kM[lI(6259)] = lI(3490)),
    (kM[lI(4467)] = lI(4325)),
    (kM["JungleSign"] = lI(5832)),
    (kM[lI(6063)] =
      "minecraft:jungle_slab"),
    (kM[lI(6164)] = lI(3041)),
    (kM[lI(2998)] =
      "minecraft:jungle_trapdoor"),
    (kM["JungleWood"] = lI(2129)),
    (kM[lI(791)] = lI(418)),
    (kM[lI(5369)] = lI(5786)),
    (kM["Lantern"] =
      "minecraft:lantern"),
    (kM[lI(2669)] = lI(790)),
    (kM[lI(5140)] = lI(4622)),
    (kM[lI(5937)] = lI(584)),
    (kM[lI(2467)] = lI(4496)),
    (kM["LargeFern"] = lI(4001)),
    (kM["LavaBucket"] = lI(4576)),
    (kM[lI(4616)] =
      "minecraft:lead"),
    (kM[lI(1885)] =
      "minecraft:leaf_litter"),
    (kM[lI(6127)] =
      "minecraft:leather"),
    (kM[lI(4307)] =
      "minecraft:leather_boots"),
    (kM[lI(5571)] =
      "minecraft:leather_chestplate"),
    (kM[lI(2545)] = lI(1347)),
    (kM[lI(5595)] = lI(4665)),
    (kM[lI(1487)] = lI(5712)),
    (kM["Lectern"] = lI(709)),
    (kM["Lever"] =
      "minecraft:lever"),
    (kM["LightBlock0"] = lI(6048)),
    (kM[lI(3568)] = lI(1174)),
    (kM[lI(1012)] = lI(498)),
    (kM[lI(797)] = lI(4806)),
    (kM[lI(1550)] = lI(4839)),
    (kM[lI(1594)] = lI(3237)),
    (kM[lI(6301)] = lI(5033)),
    (kM[lI(460)] = lI(392)),
    (kM[lI(1258)] = lI(2713)),
    (kM["LightBlock3"] = lI(3493)),
    (kM["LightBlock4"] = lI(2462)),
    (kM["LightBlock5"] =
      "minecraft:light_block_5"),
    (kM[lI(920)] = lI(2081)),
    (kM["LightBlock7"] = lI(2074)),
    (kM[lI(6338)] = lI(6381)),
    (kM[lI(876)] = lI(2039)),
    (kM[lI(1758)] = lI(6227)),
    (kM[lI(700)] = lI(564)),
    (kM[lI(4054)] = lI(3567)),
    (kM[lI(4830)] =
      "minecraft:light_blue_concrete"),
    (kM[lI(649)] = lI(5293)),
    (kM["LightBlueDye"] = lI(3890)),
    (kM[lI(5269)] = lI(5560)),
    (kM[lI(5274)] = lI(3499)),
    (kM[lI(3993)] = lI(1296)),
    (kM[lI(5735)] = lI(805)),
    (kM[
      "LightBlueStainedGlassPane"
    ] = lI(2377)),
    (kM[lI(1392)] = lI(5072)),
    (kM[lI(2877)] = lI(1809)),
    (kM[lI(1709)] = lI(2774)),
    (kM[lI(6184)] =
      "minecraft:light_gray_candle"),
    (kM[lI(2929)] = lI(4687)),
    (kM[
      "LightGrayConcrete"
    ] =
      "minecraft:light_gray_concrete"),
    (kM[lI(6360)] = lI(5159)),
    (kM[lI(4708)] = lI(5322)),
    (kM[lI(5079)] =
      "minecraft:light_gray_harness"),
    (kM[lI(3756)] = lI(2114)),
    (kM[
      "LightGrayStainedGlass"
    ] = lI(5258)),
    (kM[lI(5280)] = lI(1833)),
    (kM[lI(3362)] = lI(4951)),
    (kM["LightGrayWool"] = lI(6042)),
    (kM[lI(5257)] = lI(894)),
    (kM[lI(2735)] = lI(2615)),
    (kM[lI(5974)] = lI(2661)),
    (kM[lI(3281)] = lI(2033)),
    (kM["LimeBundle"] = lI(4449)),
    (kM["LimeCandle"] = lI(764)),
    (kM[lI(598)] = lI(2248)),
    (kM[lI(3100)] =
      "minecraft:lime_concrete"),
    (kM[lI(5852)] =
      "minecraft:lime_concrete_powder"),
    (kM["LimeDye"] =
      "minecraft:lime_dye"),
    (kM[lI(5054)] = lI(5035)),
    (kM[lI(4107)] =
      "minecraft:lime_harness"),
    (kM[lI(889)] = lI(711)),
    (kM[lI(1300)] =
      "minecraft:lime_stained_glass"),
    (kM[lI(824)] = lI(2845)),
    (kM["LimeTerracotta"] =
      lI(5196)),
    (kM[lI(1812)] = lI(5674)),
    (kM[lI(803)] =
      "minecraft:lingering_potion"),
    (kM["LitPumpkin"] =
      "minecraft:lit_pumpkin"),
    (kM[lI(1213)] = lI(1882)),
    (kM["Lodestone"] = lI(5846)),
    (kM[lI(5275)] = lI(1337)),
    (kM[lI(1932)] = lI(5953)),
    (kM[lI(2863)] = lI(3918)),
    (kM[lI(1224)] =
      "minecraft:magenta_bundle"),
    (kM[lI(4700)] =
      "minecraft:magenta_candle"),
    (kM[lI(3379)] = lI(1606)),
    (kM["MagentaConcrete"] =
      lI(3943)),
    (kM[
      "MagentaConcretePowder"
    ] =
      "minecraft:magenta_concrete_powder"),
    (kM["MagentaDye"] =
      "minecraft:magenta_dye"),
    (kM[
      "MagentaGlazedTerracotta"
    ] = lI(3387)),
    (kM[lI(5646)] = lI(463)),
    (kM[lI(1009)] =
      "minecraft:magenta_shulker_box"),
    (kM[lI(5640)] = lI(4229)),
    (kM[lI(1563)] = lI(2562)),
    (kM[
      "MagentaTerracotta"
    ] = lI(3353)),
    (kM[lI(1578)] = lI(1782)),
    (kM[lI(6348)] = lI(3623)),
    (kM["MagmaCream"] = lI(640)),
    (kM[
      "MagmaCubeSpawnEgg"
    ] = lI(999)),
    (kM[lI(1026)] =
      "minecraft:mangrove_boat"),
    (kM[lI(6050)] = lI(1663)),
    (kM[
      "MangroveChestBoat"
    ] = lI(4302)),
    (kM[lI(4556)] = lI(1409)),
    (kM["MangroveFence"] = lI(2944)),
    (kM[lI(3443)] = lI(1446)),
    (kM[lI(5619)] = lI(3580)),
    (kM[lI(3935)] =
      "minecraft:mangrove_leaves"),
    (kM[lI(4898)] = lI(2980)),
    (kM[lI(2391)] = lI(6297)),
    (kM[lI(2616)] =
      "minecraft:mangrove_pressure_plate"),
    (kM[lI(5318)] = lI(3681)),
    (kM["MangroveRoots"] =
      "minecraft:mangrove_roots"),
    (kM[lI(3670)] = lI(1860)),
    (kM[lI(2347)] = lI(2722)),
    (kM["MangroveSlab"] = lI(3179)),
    (kM[lI(2912)] = lI(2044)),
    (kM[lI(966)] = lI(1950)),
    (kM[lI(2540)] = lI(4991)),
    (kM[lI(6445)] = lI(4906)),
    (kM["MelonBlock"] = lI(4952)),
    (kM[lI(6332)] = lI(548)),
    (kM["MelonSlice"] = lI(6397)),
    (kM[lI(6461)] = lI(1588)),
    (kM[lI(2304)] = lI(4844)),
    (kM[lI(5468)] = lI(2221)),
    (kM[lI(4549)] = lI(5669)),
    (kM[
      "MojangBannerPattern"
    ] = lI(650)),
    (kM[lI(3669)] = lI(3576)),
    (kM[lI(5201)] = lI(3641)),
    (kM["MossCarpet"] = lI(692)),
    (kM["MossyCobblestone"] =
      lI(451)),
    (kM[lI(5850)] =
      "minecraft:mossy_cobblestone_slab"),
    (kM[lI(1146)] =
      "minecraft:mossy_cobblestone_stairs"),
    (kM[
      "MossyCobblestoneWall"
    ] = lI(3501)),
    (kM[lI(1788)] = lI(2252)),
    (kM[lI(3332)] = lI(3840)),
    (kM[lI(5379)] = lI(3473)),
    (kM[lI(882)] = lI(6205)),
    (kM[lI(3495)] = lI(5416)),
    (kM[lI(3219)] = lI(5224)),
    (kM[lI(5803)] = lI(4230)),
    (kM["MudBrickStairs"] =
      lI(3693)),
    (kM[lI(3601)] = lI(4210)),
    (kM[lI(4172)] = lI(2979)),
    (kM[lI(2222)] =
      "minecraft:muddy_mangrove_roots"),
    (kM["MuleSpawnEgg"] = lI(4489)),
    (kM[lI(3301)] =
      "minecraft:mushroom_stem"),
    (kM[lI(5441)] = lI(3391)),
    (kM[lI(3837)] = lI(4312)),
    (kM["MusicDisc13"] = lI(3958)),
    (kM[lI(1560)] = lI(2679)),
    (kM["MusicDiscBlocks"] =
      lI(3031)),
    (kM[lI(1099)] = lI(2874)),
    (kM["MusicDiscChirp"] =
      lI(4073)),
    (kM[lI(2917)] = lI(4370)),
    (kM[
      "MusicDiscCreatorMusicBox"
    ] = lI(953)),
    (kM[lI(3381)] = lI(1280)),
    (kM[
      "MusicDiscLavaChicken"
    ] =
      "minecraft:music_disc_lava_chicken"),
    (kM[lI(5263)] = lI(5309)),
    (kM["MusicDiscMellohi"] =
      "minecraft:music_disc_mellohi"),
    (kM[lI(943)] = lI(3539)),
    (kM[lI(5836)] = lI(4809)),
    (kM[lI(2723)] = lI(5503)),
    (kM[lI(4152)] = lI(3682)),
    (kM[lI(4685)] = lI(4234)),
    (kM["MusicDiscStrad"] =
      "minecraft:music_disc_strad"),
    (kM[lI(2317)] = lI(1907)),
    (kM["MusicDiscWait"] = lI(738)),
    (kM[lI(5545)] = lI(5335)),
    (kM[lI(4960)] = lI(3326)),
    (kM[lI(1448)] = lI(5085)),
    (kM["NameTag"] = lI(3001)),
    (kM["NautilusShell"] =
      "minecraft:nautilus_shell"),
    (kM["NautilusSpawnEgg"] =
      lI(6322)),
    (kM[lI(1097)] = lI(1310)),
    (kM[lI(2318)] =
      "minecraft:nether_brick_fence"),
    (kM[lI(2625)] = lI(2733)),
    (kM[lI(3416)] = lI(2644)),
    (kM[lI(2965)] = lI(5342)),
    (kM[lI(5396)] = lI(707)),
    (kM[lI(3283)] = lI(732)),
    (kM["NetherStar"] =
      "minecraft:nether_star"),
    (kM[lI(5991)] = lI(5095)),
    (kM[lI(2748)] =
      "minecraft:nether_wart_block"),
    (kM[lI(4600)] =
      "minecraft:netherbrick"),
    (kM[lI(2556)] = lI(4406)),
    (kM[lI(5566)] = lI(3140)),
    (kM[lI(3511)] = lI(660)),
    (kM[lI(1339)] = lI(2990)),
    (kM["NetheriteHelmet"] =
      lI(1575)),
    (kM[lI(1092)] = lI(2543)),
    (kM[
      "NetheriteHorseArmor"
    ] = lI(510)),
    (kM[lI(3934)] = lI(4681)),
    (kM[lI(5163)] = lI(5210)),
    (kM[lI(3654)] = lI(4712)),
    (kM[lI(2745)] = lI(4658)),
    (kM[lI(3280)] = lI(1723)),
    (kM[lI(2259)] = lI(3960)),
    (kM[lI(1599)] = lI(5722)),
    (kM[lI(3128)] =
      "minecraft:netherite_sword"),
    (kM[lI(2935)] =
      "minecraft:netherite_upgrade_smithing_template"),
    (kM[lI(1496)] = lI(3356)),
    (kM["NormalStoneSlab"] =
      lI(5570)),
    (kM[lI(5800)] = lI(2102)),
    (kM[lI(1505)] = lI(3137)),
    (kM[lI(6291)] = lI(3536)),
    (kM["OakChestBoat"] =
      "minecraft:oak_chest_boat"),
    (kM[lI(1938)] =
      "minecraft:oak_fence"),
    (kM[lI(4254)] = lI(2749)),
    (kM[lI(1158)] = lI(4329)),
    (kM[lI(4833)] =
      "minecraft:oak_log"),
    (kM[lI(1747)] =
      "minecraft:oak_planks"),
    (kM[lI(4765)] =
      "minecraft:oak_sapling"),
    (kM[lI(6260)] = lI(5220)),
    (kM[lI(4917)] =
      "minecraft:oak_sign"),
    (kM[lI(1918)] = lI(2603)),
    (kM[lI(4186)] = lI(2905)),
    (kM[lI(777)] =
      "minecraft:oak_wood"),
    (kM[lI(1754)] =
      "minecraft:observer"),
    (kM[lI(3408)] = lI(3220)),
    (kM[lI(1847)] = lI(1853)),
    (kM["OchreFroglight"] =
      lI(4559)),
    (kM[lI(1706)] = lI(5069)),
    (kM[lI(1614)] = lI(4537)),
    (kM[lI(4652)] = lI(6097)),
    (kM["OrangeBundle"] = lI(4850)),
    (kM[lI(2201)] = lI(2121)),
    (kM[lI(2798)] = lI(4710)),
    (kM[lI(4321)] = lI(1613)),
    (kM[lI(5815)] =
      "minecraft:orange_concrete_powder"),
    (kM[lI(1028)] =
      "minecraft:orange_dye"),
    (kM[lI(2903)] = lI(5142)),
    (kM["OrangeHarness"] = lI(2465)),
    (kM["OrangeShulkerBox"] =
      lI(2914)),
    (kM[
      "OrangeStainedGlass"
    ] =
      "minecraft:orange_stained_glass"),
    (kM[
      "OrangeStainedGlassPane"
    ] = lI(4082)),
    (kM["OrangeTerracotta"] =
      lI(1070)),
    (kM[lI(1257)] = lI(678)),
    (kM["OrangeWool"] = lI(4916)),
    (kM["OxeyeDaisy"] = lI(5750)),
    (kM[
      "OxidizedChiseledCopper"
    ] = lI(6269)),
    (kM["OxidizedCopper"] =
      "minecraft:oxidized_copper"),
    (kM[
      "OxidizedCopperBars"
    ] = lI(2987)),
    (kM[lI(1374)] =
      "minecraft:oxidized_copper_bulb"),
    (kM[
      "OxidizedCopperChain"
    ] = lI(2799)),
    (kM[
      "OxidizedCopperChest"
    ] = lI(4427)),
    (kM[
      "OxidizedCopperDoor"
    ] = lI(676)),
    (kM[lI(3286)] =
      "minecraft:oxidized_copper_golem_statue"),
    (kM[
      "OxidizedCopperGrate"
    ] =
      "minecraft:oxidized_copper_grate"),
    (kM[
      "OxidizedCopperLantern"
    ] = lI(2438)),
    (kM[lI(5960)] = lI(1937)),
    (kM[lI(4971)] = lI(439)),
    (kM[
      "OxidizedCutCopperSlab"
    ] = lI(4904)),
    (kM[lI(5683)] = lI(2447)),
    (kM[lI(5817)] =
      "minecraft:oxidized_lightning_rod"),
    (kM[lI(904)] = lI(4064)),
    (kM[lI(5050)] = lI(4492)),
    (kM["Painting"] = lI(3048)),
    (kM["PaleHangingMoss"] =
      lI(5227)),
    (kM[lI(4531)] = lI(2276)),
    (kM[lI(1593)] = lI(1225)),
    (kM[lI(2354)] = lI(2970)),
    (kM[lI(6155)] =
      "minecraft:pale_oak_button"),
    (kM[lI(2288)] = lI(702)),
    (kM[lI(4888)] = lI(1145)),
    (kM["PaleOakFence"] = lI(4517)),
    (kM[lI(1375)] = lI(6086)),
    (kM[
      "PaleOakHangingSign"
    ] = lI(4100)),
    (kM[lI(1930)] = lI(3096)),
    (kM["PaleOakLog"] = lI(3123)),
    (kM[lI(4727)] = lI(5645)),
    (kM[lI(4141)] =
      "minecraft:pale_oak_pressure_plate"),
    (kM[lI(5918)] = lI(4995)),
    (kM[lI(2940)] = lI(1602)),
    (kM[lI(815)] = lI(1186)),
    (kM[lI(2177)] = lI(3234)),
    (kM[lI(5099)] = lI(1454)),
    (kM[lI(2136)] = lI(6180)),
    (kM[lI(1381)] = lI(3400)),
    (kM[lI(3187)] = lI(3998)),
    (kM["Paper"] = lI(6243)),
    (kM["ParchedSpawnEgg"] =
      lI(6313)),
    (kM[lI(2557)] = lI(5213)),
    (kM[lI(2365)] =
      "minecraft:pearlescent_froglight"),
    (kM[lI(5393)] = lI(3571)),
    (kM["PetrifiedOakSlab"] =
      lI(2146)),
    (kM[lI(2904)] = lI(6219)),
    (kM[lI(3092)] = lI(6252)),
    (kM[lI(2213)] =
      "minecraft:pig_spawn_egg"),
    (kM[lI(4994)] =
      "minecraft:piglin_banner_pattern"),
    (kM[lI(2113)] = lI(4297)),
    (kM[lI(4879)] = lI(1086)),
    (kM[lI(4061)] = lI(731)),
    (kM[lI(4085)] = lI(3899)),
    (kM["PinkBundle"] = lI(3481)),
    (kM[lI(3264)] =
      "minecraft:pink_candle"),
    (kM[lI(1748)] = lI(5103)),
    (kM[lI(5578)] = lI(1406)),
    (kM[lI(6213)] = lI(5096)),
    (kM[lI(4168)] = lI(5444)),
    (kM[
      "PinkGlazedTerracotta"
    ] = lI(371)),
    (kM[lI(4548)] = lI(5028)),
    (kM[lI(2714)] = lI(3265)),
    (kM["PinkShulkerBox"] =
      lI(5119)),
    (kM[lI(1519)] = lI(6450)),
    (kM[lI(3763)] = lI(2490)),
    (kM[lI(1971)] = lI(3660)),
    (kM[lI(5086)] = lI(1890)),
    (kM[lI(5629)] = lI(3185)),
    (kM["Piston"] = lI(2816)),
    (kM["PitcherPlant"] =
      "minecraft:pitcher_plant"),
    (kM["PitcherPod"] = lI(1864)),
    (kM[lI(3344)] =
      "minecraft:player_head"),
    (kM[
      "PlentyPotterySherd"
    ] = lI(2726)),
    (kM[lI(2950)] = lI(4901)),
    (kM[lI(1714)] = lI(3114)),
    (kM[lI(5744)] = lI(5288)),
    (kM[lI(5252)] =
      "minecraft:polar_bear_spawn_egg"),
    (kM[lI(665)] = lI(933)),
    (kM[lI(5409)] = lI(4102)),
    (kM[lI(1255)] = lI(1685)),
    (kM[lI(1283)] = lI(1611)),
    (kM[lI(1875)] =
      "minecraft:polished_blackstone"),
    (kM[lI(6066)] = lI(5756)),
    (kM[lI(6029)] =
      "minecraft:polished_blackstone_brick_stairs"),
    (kM[lI(5736)] = lI(5018)),
    (kM[lI(3070)] =
      "minecraft:polished_blackstone_bricks"),
    (kM[lI(2010)] = lI(4684)),
    (kM[lI(1671)] = lI(2518)),
    (kM[lI(2186)] = lI(1065)),
    (kM[
      "PolishedBlackstoneStairs"
    ] =
      "minecraft:polished_blackstone_stairs"),
    (kM[lI(3054)] = lI(6274)),
    (kM[lI(5694)] =
      "minecraft:polished_deepslate"),
    (kM[lI(4397)] = lI(5124)),
    (kM[lI(4625)] = lI(2792)),
    (kM[lI(4568)] =
      "minecraft:polished_deepslate_wall"),
    (kM[lI(1521)] =
      "minecraft:polished_diorite"),
    (kM[lI(5823)] = lI(5895)),
    (kM[lI(3659)] = lI(2606)),
    (kM[lI(6146)] =
      "minecraft:polished_granite"),
    (kM[lI(2064)] = lI(4505)),
    (kM[
      "PolishedGraniteStairs"
    ] = lI(2419)),
    (kM[lI(577)] = lI(3436)),
    (kM[lI(5973)] = lI(4384)),
    (kM[lI(1692)] = lI(2535)),
    (kM["PolishedTuffWall"] =
      lI(3099)),
    (kM[lI(4171)] = lI(3873)),
    (kM[lI(5563)] = lI(4479)),
    (kM["Porkchop"] = lI(2789)),
    (kM[lI(2871)] =
      "minecraft:potato"),
    (kM[lI(2572)] = lI(2913)),
    (kM[lI(4200)] =
      "minecraft:powder_snow_bucket"),
    (kM["Prismarine"] = lI(6392)),
    (kM[
      "PrismarineBrickSlab"
    ] = lI(586)),
    (kM[lI(5078)] =
      "minecraft:prismarine_bricks"),
    (kM[
      "PrismarineBricksStairs"
    ] =
      "minecraft:prismarine_bricks_stairs"),
    (kM[lI(5122)] = lI(4924)),
    (kM["PrismarineShard"] =
      lI(1861)),
    (kM[lI(3599)] = lI(5879)),
    (kM["PrismarineStairs"] =
      lI(3967)),
    (kM[lI(3390)] = lI(3057)),
    (kM[lI(3325)] = lI(4572)),
    (kM[lI(3397)] = lI(4656)),
    (kM["PufferfishBucket"] =
      "minecraft:pufferfish_bucket"),
    (kM[
      "PufferfishSpawnEgg"
    ] = lI(3079)),
    (kM[lI(556)] = lI(4840)),
    (kM[lI(4358)] = lI(5411)),
    (kM[lI(3354)] = lI(3351)),
    (kM["PurpleBundle"] = lI(3906)),
    (kM[lI(6058)] = lI(3127)),
    (kM[lI(3529)] = lI(2060)),
    (kM[lI(1787)] = lI(1417)),
    (kM[lI(5642)] = lI(5266)),
    (kM["PurpleDye"] = lI(2378)),
    (kM[lI(4075)] = lI(3476)),
    (kM[lI(4401)] = lI(4592)),
    (kM["PurpleShulkerBox"] =
      lI(1585)),
    (kM[lI(5520)] = lI(2501)),
    (kM[lI(1616)] = lI(1775)),
    (kM[lI(374)] = lI(942)),
    (kM[lI(1978)] = lI(2583)),
    (kM[lI(6013)] = lI(1591)),
    (kM[lI(5885)] = lI(1661)),
    (kM[lI(4283)] =
      "minecraft:purpur_slab"),
    (kM["PurpurStairs"] = lI(6134)),
    (kM["Quartz"] =
      "minecraft:quartz"),
    (kM[lI(2786)] = lI(3648)),
    (kM[lI(5859)] =
      "minecraft:quartz_bricks"),
    (kM[lI(1941)] = lI(1341)),
    (kM[lI(5858)] =
      "minecraft:quartz_pillar"),
    (kM[lI(691)] = lI(3808)),
    (kM[lI(2450)] = lI(4189)),
    (kM["Rabbit"] = lI(721)),
    (kM[lI(1442)] = lI(3719)),
    (kM[lI(5247)] =
      "minecraft:rabbit_hide"),
    (kM["RabbitSpawnEgg"] =
      lI(4589)),
    (kM[lI(5040)] = lI(888)),
    (kM[lI(5029)] = lI(6268)),
    (kM[
      "RaiserArmorTrimSmithingTemplate"
    ] = lI(5402)),
    (kM["RavagerSpawnEgg"] =
      lI(4958)),
    (kM["RawCopper"] = lI(2563)),
    (kM[lI(3434)] = lI(1437)),
    (kM[lI(2090)] = lI(5594)),
    (kM[lI(5346)] =
      "minecraft:raw_gold_block"),
    (kM[lI(4621)] = lI(1587)),
    (kM[lI(893)] = lI(3631)),
    (kM[lI(5664)] =
      "minecraft:recovery_compass"),
    (kM[lI(1277)] =
      "minecraft:red_bundle"),
    (kM[lI(3552)] = lI(6203)),
    (kM[lI(761)] =
      "minecraft:red_carpet"),
    (kM[lI(4032)] = lI(3143)),
    (kM[lI(1426)] = lI(2594)),
    (kM[lI(2487)] = lI(618)),
    (kM[lI(4570)] = lI(4854)),
    (kM[lI(4886)] = lI(2261)),
    (kM[lI(3170)] = lI(2002)),
    (kM[lI(4038)] = lI(3952)),
    (kM[lI(1274)] =
      "minecraft:red_nether_brick"),
    (kM[lI(4011)] = lI(4106)),
    (kM[lI(4154)] = lI(1517)),
    (kM[lI(362)] = lI(3250)),
    (kM["RedSand"] = lI(978)),
    (kM[lI(4439)] = lI(1817)),
    (kM[lI(3549)] = lI(881)),
    (kM[lI(1396)] = lI(694)),
    (kM[lI(787)] = lI(2295)),
    (kM["RedShulkerBox"] = lI(5998)),
    (kM[lI(1804)] =
      "minecraft:red_stained_glass"),
    (kM[lI(2997)] = lI(466)),
    (kM[lI(4063)] =
      "minecraft:red_terracotta"),
    (kM[lI(5807)] = lI(2762)),
    (kM[lI(906)] = lI(941)),
    (kM[lI(1894)] = lI(2071)),
    (kM[lI(538)] = lI(4390)),
    (kM[lI(2847)] =
      "minecraft:redstone_lamp"),
    (kM["RedstoneOre"] =
      "minecraft:redstone_ore"),
    (kM[lI(4552)] = lI(614)),
    (kM[lI(1116)] = lI(1203)),
    (kM["Repeater"] = lI(4856)),
    (kM[lI(2488)] = lI(5494)),
    (kM["ResinBlock"] = lI(3051)),
    (kM[lI(1580)] = lI(3535)),
    (kM[lI(5331)] =
      "minecraft:resin_brick_slab"),
    (kM["ResinBrickStairs"] =
      lI(415)),
    (kM["ResinBrickWall"] =
      lI(3036)),
    (kM[lI(2482)] = lI(6103)),
    (kM["ResinClump"] = lI(474)),
    (kM[lI(2440)] = lI(5109)),
    (kM[lI(4567)] = lI(3350)),
    (kM[lI(1284)] =
      "minecraft:rose_bush"),
    (kM[lI(830)] =
      "minecraft:rotten_flesh"),
    (kM["Saddle"] = lI(4246)),
    (kM["Salmon"] = lI(5133)),
    (kM[lI(5439)] = lI(3223)),
    (kM[lI(4732)] = lI(4013)),
    (kM[lI(5854)] = lI(2512)),
    (kM[lI(472)] = lI(6434)),
    (kM[lI(2117)] =
      "minecraft:sandstone_slab"),
    (kM[lI(3565)] = lI(396)),
    (kM[lI(4258)] = lI(5041)),
    (kM[lI(1214)] = lI(1372)),
    (kM[
      "ScrapePotterySherd"
    ] = lI(1268)),
    (kM[lI(2523)] = lI(2159)),
    (kM["SculkCatalyst"] = lI(5432)),
    (kM[lI(1857)] = lI(6221)),
    (kM[lI(3515)] =
      "minecraft:sculk_shrieker"),
    (kM[lI(5929)] = lI(6242)),
    (kM[lI(5089)] = lI(4612)),
    (kM["SeaPickle"] = lI(2649)),
    (kM[lI(4267)] = lI(1482)),
    (kM[lI(5262)] = lI(5061)),
    (kM[
      "ShaperArmorTrimSmithingTemplate"
    ] = lI(2744)),
    (kM[lI(5940)] = lI(5972)),
    (kM[lI(2479)] =
      "minecraft:shears"),
    (kM[lI(3270)] =
      "minecraft:sheep_spawn_egg"),
    (kM[lI(1953)] = lI(1510)),
    (kM[lI(6276)] = lI(2091)),
    (kM[lI(5691)] = lI(5353)),
    (kM[lI(4043)] = lI(4217)),
    (kM["Shroomlight"] = lI(3698)),
    (kM["ShulkerShell"] =
      "minecraft:shulker_shell"),
    (kM["ShulkerSpawnEgg"] =
      lI(3979)),
    (kM[lI(2785)] = lI(2492)),
    (kM[
      "SilverGlazedTerracotta"
    ] = lI(4891)),
    (kM[
      "SilverfishSpawnEgg"
    ] = lI(4048)),
    (kM[lI(2246)] = lI(475)),
    (kM[lI(6442)] = lI(5414)),
    (kM[lI(5910)] = lI(1018)),
    (kM[lI(4738)] =
      "minecraft:skull_banner_pattern"),
    (kM[lI(855)] = lI(3503)),
    (kM[lI(3593)] = lI(4694)),
    (kM[lI(357)] = lI(5486)),
    (kM[lI(3810)] = lI(4053)),
    (kM[lI(2831)] =
      "minecraft:small_amethyst_bud"),
    (kM[lI(5882)] = lI(879)),
    (kM[lI(3288)] = lI(1669)),
    (kM[lI(3513)] = lI(5020)),
    (kM[lI(4785)] = lI(5147)),
    (kM[lI(6138)] = lI(3584)),
    (kM["SmoothQuartzSlab"] =
      lI(3546)),
    (kM[lI(3295)] = lI(789)),
    (kM[lI(1373)] = lI(945)),
    (kM[lI(5979)] =
      "minecraft:smooth_red_sandstone_slab"),
    (kM[lI(4125)] =
      "minecraft:smooth_red_sandstone_stairs"),
    (kM[lI(1816)] = lI(3441)),
    (kM[lI(3739)] = lI(4464)),
    (kM[lI(4250)] =
      "minecraft:smooth_sandstone_stairs"),
    (kM[lI(1638)] =
      "minecraft:smooth_stone"),
    (kM["SmoothStoneSlab"] =
      lI(3106)),
    (kM[lI(5431)] = lI(5193)),
    (kM["SnifferSpawnEgg"] =
      lI(4285)),
    (kM[lI(3163)] =
      "minecraft:snort_pottery_sherd"),
    (kM[lI(2262)] =
      "minecraft:snout_armor_trim_smithing_template"),
    (kM[lI(2268)] = lI(2672)),
    (kM[lI(2084)] = lI(2290)),
    (kM[lI(3798)] = lI(5957)),
    (kM["Snowball"] = lI(3836)),
    (kM[lI(3008)] = lI(944)),
    (kM[lI(1293)] = lI(3478)),
    (kM[lI(6197)] =
      "minecraft:soul_sand"),
    (kM[lI(3940)] = lI(5534)),
    (kM["SoulTorch"] = lI(6359)),
    (kM[lI(5314)] = lI(6377)),
    (kM["SpiderSpawnEgg"] =
      "minecraft:spider_spawn_egg"),
    (kM[
      "SpireArmorTrimSmithingTemplate"
    ] =
      "minecraft:spire_armor_trim_smithing_template"),
    (kM["SplashPotion"] = lI(3022)),
    (kM[lI(2098)] = lI(981)),
    (kM[lI(6412)] =
      "minecraft:spore_blossom"),
    (kM[lI(823)] = lI(1259)),
    (kM["SpruceButton"] = lI(5930)),
    (kM[lI(645)] = lI(2152)),
    (kM[lI(6120)] =
      "minecraft:spruce_door"),
    (kM[lI(454)] = lI(3451)),
    (kM[lI(3386)] = lI(2559)),
    (kM[
      "SpruceHangingSign"
    ] =
      "minecraft:spruce_hanging_sign"),
    (kM[lI(6209)] = lI(4864)),
    (kM[lI(5002)] = lI(5442)),
    (kM["SprucePlanks"] = lI(946)),
    (kM[
      "SprucePressurePlate"
    ] = lI(5688)),
    (kM[lI(4460)] = lI(4239)),
    (kM[lI(2891)] = lI(1055)),
    (kM[lI(1342)] = lI(3844)),
    (kM[lI(2819)] = lI(2642)),
    (kM["SpruceStairs"] =
      "minecraft:spruce_stairs"),
    (kM["SpruceTrapdoor"] =
      lI(5824)),
    (kM[lI(2782)] = lI(1205)),
    (kM[lI(3640)] =
      "minecraft:spyglass"),
    (kM["SquidSpawnEgg"] = lI(5778)),
    (kM[lI(5172)] =
      "minecraft:stick"),
    (kM[lI(2734)] = lI(2237)),
    (kM[lI(2018)] =
      "minecraft:stone"),
    (kM[lI(423)] = lI(1230)),
    (kM[lI(5717)] = lI(4173)),
    (kM["StoneBrickStairs"] =
      lI(4642)),
    (kM[lI(2814)] = lI(5905)),
    (kM["StoneBricks"] = lI(5604)),
    (kM["StoneButton"] = lI(1469)),
    (kM[lI(1278)] =
      "minecraft:stone_hoe"),
    (kM[lI(5950)] = lI(977)),
    (kM[
      "StonePressurePlate"
    ] = lI(4351)),
    (kM[lI(2873)] = lI(3766)),
    (kM[lI(496)] = lI(1425)),
    (kM[lI(3083)] = lI(5574)),
    (kM["StoneSword"] = lI(1452)),
    (kM["StonecutterBlock"] =
      "minecraft:stonecutter_block"),
    (kM["StraySpawnEgg"] = lI(3714)),
    (kM[lI(3320)] = lI(3158)),
    (kM["String"] = lI(6230)),
    (kM[
      "StrippedAcaciaLog"
    ] = lI(1790)),
    (kM[lI(3454)] =
      "minecraft:stripped_acacia_wood"),
    (kM[lI(4544)] =
      "minecraft:stripped_bamboo_block"),
    (kM[lI(1163)] = lI(446)),
    (kM[lI(6330)] = lI(2888)),
    (kM[lI(3011)] = lI(6401)),
    (kM[lI(5090)] = lI(763)),
    (kM[
      "StrippedCrimsonHyphae"
    ] = lI(1078)),
    (kM[lI(3304)] = lI(1143)),
    (kM[lI(5375)] = lI(3028)),
    (kM[lI(6170)] = lI(570)),
    (kM[lI(6340)] = lI(4721)),
    (kM[lI(3198)] = lI(3900)),
    (kM[
      "StrippedMangroveLog"
    ] = lI(2256)),
    (kM[lI(4149)] = lI(3480)),
    (kM[lI(4487)] = lI(3731)),
    (kM[lI(4660)] = lI(4353)),
    (kM[lI(3691)] = lI(3463)),
    (kM[
      "StrippedPaleOakWood"
    ] = lI(914)),
    (kM[lI(3688)] =
      "minecraft:stripped_spruce_log"),
    (kM[lI(2042)] = lI(4743)),
    (kM[lI(3809)] = lI(3199)),
    (kM[
      "StrippedWarpedStem"
    ] =
      "minecraft:stripped_warped_stem"),
    (kM[lI(569)] = lI(1076)),
    (kM[lI(3025)] = lI(4972)),
    (kM["Sugar"] =
      "minecraft:sugar"),
    (kM["SugarCane"] =
      "minecraft:sugar_cane"),
    (kM["Sunflower"] = lI(5324)),
    (kM[lI(689)] =
      "minecraft:suspicious_gravel"),
    (kM["SuspiciousSand"] =
      lI(1504)),
    (kM["SuspiciousStew"] =
      lI(5366)),
    (kM[lI(3592)] = lI(4989)),
    (kM[lI(402)] =
      "minecraft:tadpole_bucket"),
    (kM[lI(3139)] =
      "minecraft:tadpole_spawn_egg"),
    (kM[lI(3926)] =
      "minecraft:tall_dry_grass"),
    (kM[lI(2953)] = lI(6374)),
    (kM[lI(5865)] = lI(376)),
    (kM[lI(5512)] = lI(1120)),
    (kM[lI(750)] =
      "minecraft:tinted_glass"),
    (kM["Tnt"] = lI(1343)),
    (kM["TntMinecart"] =
      "minecraft:tnt_minecart"),
    (kM[lI(1207)] =
      "minecraft:torch"),
    (kM[lI(380)] = lI(536)),
    (kM[lI(4112)] = lI(1922)),
    (kM[lI(3602)] =
      "minecraft:totem_of_undying"),
    (kM[
      "TraderLlamaSpawnEgg"
    ] = lI(3725)),
    (kM[lI(1690)] =
      "minecraft:trapdoor"),
    (kM[lI(3980)] =
      "minecraft:trapped_chest"),
    (kM["TrialKey"] = lI(3583)),
    (kM[lI(5616)] = lI(4221)),
    (kM[lI(2570)] = lI(2805)),
    (kM["TripwireHook"] = lI(940)),
    (kM[lI(395)] =
      "minecraft:tropical_fish"),
    (kM[lI(3781)] =
      "minecraft:tropical_fish_bucket"),
    (kM[lI(4291)] = lI(5567)),
    (kM["TubeCoral"] = lI(1962)),
    (kM[lI(2327)] = lI(1608)),
    (kM[lI(1564)] = lI(908)),
    (kM[lI(4609)] = lI(2308)),
    (kM[lI(3872)] = lI(5862)),
    (kM[lI(5705)] = lI(5297)),
    (kM[lI(4880)] = lI(3628)),
    (kM[lI(480)] = lI(2976)),
    (kM["TuffSlab"] = lI(4129)),
    (kM[lI(4628)] = lI(2341)),
    (kM[lI(3345)] = lI(1089)),
    (kM[lI(3095)] = lI(2302)),
    (kM[lI(3094)] = lI(3155)),
    (kM[lI(5327)] = lI(1722)),
    (kM["TurtleSpawnEgg"] =
      "minecraft:turtle_spawn_egg"),
    (kM[lI(990)] =
      "minecraft:twisting_vines"),
    (kM["UndyedShulkerBox"] =
      "minecraft:undyed_shulker_box"),
    (kM["Vault"] = lI(5952)),
    (kM[lI(3710)] = lI(3152)),
    (kM[
      "VexArmorTrimSmithingTemplate"
    ] = lI(633)),
    (kM[lI(6192)] = lI(6228)),
    (kM[lI(3228)] =
      "minecraft:villager_spawn_egg"),
    (kM[lI(620)] = lI(703)),
    (kM[lI(5321)] = lI(5707)),
    (kM[lI(928)] =
      "minecraft:wandering_trader_spawn_egg"),
    (kM[lI(3422)] = lI(3318)),
    (kM[lI(4314)] = lI(1743)),
    (kM[lI(609)] = lI(5326)),
    (kM["WarpedDoor"] = lI(5466)),
    (kM[lI(6152)] =
      "minecraft:warped_fence"),
    (kM[lI(5726)] = lI(6390)),
    (kM[lI(4404)] = lI(1419)),
    (kM[lI(4953)] = lI(5067)),
    (kM[lI(5355)] = lI(5107)),
    (kM[lI(5553)] = lI(1912)),
    (kM[lI(3887)] = lI(3108)),
    (kM[lI(4676)] = lI(6418)),
    (kM[lI(2601)] = lI(1010)),
    (kM[lI(2352)] = lI(2336)),
    (kM[lI(1082)] = lI(2984)),
    (kM[lI(3433)] = lI(5260)),
    (kM["WarpedSlab"] = lI(6172)),
    (kM[lI(5829)] = lI(2933)),
    (kM[lI(2769)] =
      "minecraft:warped_stem"),
    (kM["WarpedTrapdoor"] =
      lI(1674)),
    (kM[lI(2297)] = lI(3072)),
    (kM[lI(4606)] = lI(4615)),
    (kM[lI(2249)] = lI(1727)),
    (kM[lI(5519)] = lI(1995)),
    (kM["WaxedCopper"] = lI(959)),
    (kM[lI(868)] =
      "minecraft:waxed_copper_bars"),
    (kM[lI(3157)] =
      "minecraft:waxed_copper_bulb"),
    (kM[lI(4661)] = lI(1007)),
    (kM["WaxedCopperChest"] =
      "minecraft:waxed_copper_chest"),
    (kM[lI(4683)] =
      "minecraft:waxed_copper_door"),
    (kM[lI(4232)] = lI(416)),
    (kM[lI(5423)] =
      "minecraft:waxed_copper_grate"),
    (kM[lI(5788)] = lI(5603)),
    (kM[
      "WaxedCopperTrapdoor"
    ] = lI(6028)),
    (kM["WaxedCutCopper"] =
      lI(1880)),
    (kM[lI(4645)] =
      "minecraft:waxed_cut_copper_slab"),
    (kM[lI(1535)] = lI(3037)),
    (kM[lI(1217)] =
      "minecraft:waxed_exposed_chiseled_copper"),
    (kM[lI(6154)] = lI(4400)),
    (kM[lI(4065)] = lI(938)),
    (kM[lI(558)] =
      "minecraft:waxed_exposed_copper_bulb"),
    (kM[lI(2885)] =
      "minecraft:waxed_exposed_copper_chain"),
    (kM[
      "WaxedExposedCopperChest"
    ] =
      "minecraft:waxed_exposed_copper_chest"),
    (kM[lI(4062)] = lI(508)),
    (kM[lI(2235)] = lI(5969)),
    (kM[lI(5487)] = lI(4493)),
    (kM[lI(2899)] = lI(1190)),
    (kM[lI(4514)] = lI(5590)),
    (kM[
      "WaxedExposedCutCopper"
    ] = lI(1652)),
    (kM[lI(3467)] = lI(834)),
    (kM[lI(5490)] =
      "minecraft:waxed_exposed_cut_copper_stairs"),
    (kM[lI(802)] =
      "minecraft:waxed_exposed_lightning_rod"),
    (kM[
      "WaxedLightningRod"
    ] = lI(4984)),
    (kM[lI(4444)] = lI(3626)),
    (kM[lI(419)] =
      "minecraft:waxed_oxidized_copper"),
    (kM[
      "WaxedOxidizedCopperBars"
    ] = lI(5992)),
    (kM[
      "WaxedOxidizedCopperBulb"
    ] =
      "minecraft:waxed_oxidized_copper_bulb"),
    (kM[lI(3917)] = lI(603)),
    (kM[lI(6299)] =
      "minecraft:waxed_oxidized_copper_chest"),
    (kM[lI(6233)] =
      "minecraft:waxed_oxidized_copper_door"),
    (kM[lI(5790)] = lI(493)),
    (kM[lI(5144)] =
      "minecraft:waxed_oxidized_copper_grate"),
    (kM[lI(4442)] =
      "minecraft:waxed_oxidized_copper_lantern"),
    (kM[
      "WaxedOxidizedCopperTrapdoor"
    ] = lI(4819)),
    (kM[
      "WaxedOxidizedCutCopper"
    ] = lI(1440)),
    (kM[lI(4674)] = lI(2199)),
    (kM[lI(766)] =
      "minecraft:waxed_oxidized_cut_copper_stairs"),
    (kM[lI(2901)] = lI(5663)),
    (kM[
      "WaxedWeatheredChiseledCopper"
    ] = lI(6326)),
    (kM[lI(1460)] = lI(5044)),
    (kM[lI(4417)] =
      "minecraft:waxed_weathered_copper_bars"),
    (kM[lI(1085)] = lI(2153)),
    (kM[lI(5936)] = lI(1193)),
    (kM[lI(708)] = lI(2319)),
    (kM[lI(4290)] = lI(4602)),
    (kM[lI(2104)] = lI(3881)),
    (kM[lI(5689)] =
      "minecraft:waxed_weathered_copper_grate"),
    (kM[lI(3020)] = lI(3190)),
    (kM[lI(5249)] =
      "minecraft:waxed_weathered_copper_trapdoor"),
    (kM[lI(3825)] =
      "minecraft:waxed_weathered_cut_copper"),
    (kM[lI(1241)] = lI(6409)),
    (kM[lI(5552)] = lI(1031)),
    (kM[
      "WaxedWeatheredLightningRod"
    ] = lI(912)),
    (kM[lI(1071)] = lI(4584)),
    (kM[
      "WeatheredChiseledCopper"
    ] = lI(2230)),
    (kM[lI(739)] =
      "minecraft:weathered_copper"),
    (kM[lI(3382)] = lI(3458)),
    (kM[lI(3300)] =
      "minecraft:weathered_copper_bulb"),
    (kM[
      "WeatheredCopperChain"
    ] =
      "minecraft:weathered_copper_chain"),
    (kM[lI(1074)] =
      "minecraft:weathered_copper_chest"),
    (kM[
      "WeatheredCopperDoor"
    ] =
      "minecraft:weathered_copper_door"),
    (kM[lI(5232)] = lI(1493)),
    (kM[lI(2109)] = lI(2196)),
    (kM[lI(6440)] =
      "minecraft:weathered_copper_lantern"),
    (kM[
      "WeatheredCopperTrapdoor"
    ] =
      "minecraft:weathered_copper_trapdoor"),
    (kM[lI(2486)] =
      "minecraft:weathered_cut_copper"),
    (kM[lI(1486)] = lI(3838)),
    (kM[
      "WeatheredCutCopperStairs"
    ] =
      "minecraft:weathered_cut_copper_stairs"),
    (kM[
      "WeatheredLightningRod"
    ] = lI(1612)),
    (kM[lI(5549)] = lI(2668)),
    (kM[lI(2092)] = lI(2171)),
    (kM[lI(2701)] = lI(915)),
    (kM["Wheat"] =
      "minecraft:wheat"),
    (kM[lI(6061)] = lI(4387)),
    (kM["WhiteBundle"] = lI(3075)),
    (kM[lI(844)] = lI(4827)),
    (kM[lI(2686)] = lI(4970)),
    (kM[lI(1687)] = lI(4848)),
    (kM[lI(4396)] =
      "minecraft:white_concrete_powder"),
    (kM["WhiteDye"] = lI(2254)),
    (kM[lI(1449)] =
      "minecraft:white_glazed_terracotta"),
    (kM["WhiteHarness"] = lI(1113)),
    (kM[lI(4169)] = lI(5426)),
    (kM[lI(6202)] =
      "minecraft:white_stained_glass"),
    (kM[lI(1015)] =
      "minecraft:white_stained_glass_pane"),
    (kM[lI(4805)] =
      "minecraft:white_terracotta"),
    (kM[lI(3129)] = lI(5632)),
    (kM[lI(4313)] =
      "minecraft:white_wool"),
    (kM[lI(4644)] = lI(1761)),
    (kM[lI(5853)] =
      "minecraft:wildflowers"),
    (kM[lI(1977)] = lI(4887)),
    (kM[lI(4243)] =
      "minecraft:witch_spawn_egg"),
    (kM["WitherRose"] = lI(4516)),
    (kM[
      "WitherSkeletonSkull"
    ] = lI(1316)),
    (kM[lI(6179)] =
      "minecraft:wither_skeleton_spawn_egg"),
    (kM["WitherSpawnEgg"] =
      lI(4590)),
    (kM[lI(5120)] = lI(5740)),
    (kM["WolfSpawnEgg"] =
      "minecraft:wolf_spawn_egg"),
    (kM[lI(3043)] = lI(2589)),
    (kM["WoodenButton"] =
      "minecraft:wooden_button"),
    (kM[lI(2444)] = lI(2110)),
    (kM[lI(4918)] = lI(4422)),
    (kM[lI(5903)] = lI(6171)),
    (kM[lI(4753)] = lI(1161)),
    (kM["WoodenShovel"] = lI(5565)),
    (kM[lI(2477)] =
      "minecraft:wooden_spear"),
    (kM[lI(6235)] = lI(6410)),
    (kM[lI(5633)] = lI(5305)),
    (kM[lI(3765)] =
      "minecraft:yellow_bundle"),
    (kM[lI(4354)] =
      "minecraft:yellow_candle"),
    (kM[lI(3540)] =
      "minecraft:yellow_carpet"),
    (kM[lI(5780)] =
      "minecraft:yellow_concrete"),
    (kM[lI(3093)] = lI(3871)),
    (kM[lI(1849)] = lI(671)),
    (kM[lI(522)] = lI(5388)),
    (kM[lI(2650)] = lI(1878)),
    (kM[lI(4468)] = lI(3924)),
    (kM[lI(2822)] = lI(3903)),
    (kM[lI(1640)] =
      "minecraft:yellow_stained_glass_pane"),
    (kM[lI(5908)] = lI(5544)),
    (kM[lI(2127)] = lI(2157)),
    (kM["ZoglinSpawnEgg"] =
      lI(4734)),
    (kM[lI(1263)] = lI(902)),
    (kM[lI(2731)] = lI(1558)),
    (kM[
      "ZombieNautilusSpawnEgg"
    ] = lI(4528)),
    (kM[lI(1696)] =
      "minecraft:zombie_pigman_spawn_egg"),
    (kM["ZombieSpawnEgg"] =
      "minecraft:zombie_spawn_egg"),
    (kM[
      "ZombieVillagerSpawnEgg"
    ] = lI(5579)),
    kM
  ))(c0 || {}),
  c1 = ((kM) => (
    (kM["Consume"] = lI(6290)),
    (kM[lI(3764)] = lI(3764)),
    (kM["ThrownSplash"] = lI(2145)),
    kM
  ))(c1 || {}),
  c2 = ((kM) => (
    (kM[lI(4176)] =
      "minecraft:awkward"),
    (kM[lI(1491)] =
      "minecraft:fire_resistance"),
    (kM[lI(5481)] =
      "minecraft:harming"),
    (kM[lI(5395)] = lI(1858)),
    (kM[lI(2528)] = lI(1266)),
    (kM[lI(4908)] =
      "minecraft:invisibility"),
    (kM[lI(3712)] = lI(4502)),
    (kM[lI(1138)] =
      "minecraft:long_fire_resistance"),
    (kM[lI(3948)] = lI(4498)),
    (kM[lI(1603)] = lI(1741)),
    (kM["LongMundane"] = lI(400)),
    (kM[lI(2351)] = lI(1691)),
    (kM[lI(4601)] = lI(2089)),
    (kM["LongRegeneration"] =
      "minecraft:long_regeneration"),
    (kM[lI(6262)] = lI(4409)),
    (kM[lI(4156)] = lI(4491)),
    (kM[lI(1509)] = lI(3875)),
    (kM[lI(5339)] = lI(1503)),
    (kM["LongTurtleMaster"] =
      lI(5932)),
    (kM[
      "LongWaterBreathing"
    ] =
      "minecraft:long_water_breathing"),
    (kM[lI(2115)] =
      "minecraft:long_weakness"),
    (kM[lI(2459)] = lI(1936)),
    (kM[lI(1438)] =
      "minecraft:nightvision"),
    (kM["Oozing"] = lI(1472)),
    (kM[lI(3971)] = lI(2937)),
    (kM[lI(3598)] =
      "minecraft:regeneration"),
    (kM[lI(3330)] =
      "minecraft:slow_falling"),
    (kM["Slowness"] = lI(4775)),
    (kM[lI(2849)] =
      "minecraft:strength"),
    (kM[lI(4421)] = lI(2385)),
    (kM[lI(3774)] = lI(625)),
    (kM[lI(2538)] = lI(2027)),
    (kM[lI(2613)] =
      "minecraft:strong_poison"),
    (kM[lI(6075)] = lI(5348)),
    (kM[lI(2689)] = lI(4843)),
    (kM["StrongStrength"] =
      lI(1436)),
    (kM[lI(4087)] =
      "minecraft:strong_swiftness"),
    (kM[lI(5874)] = lI(2797)),
    (kM["Swiftness"] = lI(2857)),
    (kM["Thick"] = lI(3674)),
    (kM[lI(5311)] = lI(2405)),
    (kM["Water"] = lI(5304)),
    (kM["WaterBreathing"] =
      lI(2219)),
    (kM[lI(6438)] = lI(6204)),
    (kM["Weaving"] = lI(1359)),
    (kM[lI(2393)] = lI(2617)),
    (kM[lI(4360)] = lI(1577)),
    kM
  ))(c2 || {}),
  c3 = class {
    ["registeredForms"] =
      new Map();
    async [lI(2600)](kM, kN, kO = false, ...kQ) {
      const oK = lI;
      if (this[oK(4772)]["has"](kN)) {
        let kR =
          this["registeredForms"][
            oK(754)
          ](kN);
        if (kR) {
          let kS = new kR(kM, ...kQ);
          if (kS[oK(2939)]()) return kS[oK(851)](kO);
        }
      }
      return null;
    }
    ["getRegisteredFormIds"]() {
      const oL = lI;
      return [...this[oL(4772)][oL(4366)]()];
    }
    [lI(5958)](kM, kN) {
      this["registeredForms"][
        "set"
      ](kM, kN);
    }
  },
  c4 = new c3();
import {
  InputPermissionCategory as c5,
  system as c6,
  world as c7,
} from "@minecraft/server";
import { ModalFormData as c8 } from "@minecraft/server-ui";
var c9 = class {
    [lI(6162)] = new WeakMap();
    [lI(621)](kM, kN) {
      const oM = lI;
      let kO =
        this[
          "playerBlockedPermissions"
        ][oM(754)](kM);
      (kO || ((kO = new Map()), this[oM(6162)][oM(2561)](kM, kO)),
        kO[oM(2561)](kN["id"], kN),
        this[oM(3141)](kM));
    }
    [lI(5308)](kM, kN) {
      const oN = lI;
      let kO = this[oN(6162)][oN(754)](kM);
      if (!kO) return;
      let kQ = kO[oN(754)](kN);
      kQ &&
        (kO["delete"](kN),
        this[oN(1112)](kM, kQ[oN(6316)], true),
        this[
          "updatePermissions"
        ](kM));
    }
    [lI(1112)](kM, kN, kO) {
      if (!kN["length"]) return;
      let { inputPermissions: kQ } = kM;
      for (let kR of kN)
        kQ[
          "setPermissionCategory"
        ](kR, kO);
    }
    [lI(3141)](kM) {
      const oO = lI;
      let kN = this[oO(6162)][oO(754)](kM);
      if (!kN) return;
      let kO = [...kN["values"]()];
      for (let { permissionCategories: kQ } of kO)
        this[oO(1112)](kM, kQ, false);
    }
  },
  cb = new c9(),
  cc = class {
    ["earlyAccessType"] =
      lI(2725);
    ["isEarlyAccessEnabled"] =
      false;
    ["worldLocked"] = false;
    [lI(6353)];
    get ["isExpired"]() {
      const oP = lI;
      return this[oP(6353)]
        ? Date["now"]() >= this[oP(6353)][oP(5504)]()
        : false;
    }
    [lI(3026)](kM) {
      const oQ = lI;
      if (!this[oQ(2978)] || !this[oQ(3256)]) return;
      let { isExpired: kN } = this;
      if (
        (this[oQ(4244)](kM["redeem"]) ||
          this[oQ(5518)] === oQ(3803)) &&
        !kN
      ) {
        this[oQ(3256)] = false;
        return;
      }
      let { player: kO } = kM,
        kQ = () => {
          const oR = oQ;
          let kS = new c8();
          (kS["title"](oR(1990)),
            kS[oR(2343)](
              kN
                ? oR(5165) +
                    (this[oR(6353)]
                      ? " (" + this[oR(6353)][oR(4657)]() + ")"
                      : "") +
                    ". Procure uma nova ou aguarde o lan\u00e7amento oficial."
                : "Voc\u00ea est\u00e1 jogando uma vers\u00e3o de acesso antecipado. Para continuar, insira seu c\u00f3digo (sem aspas). O mundo ser\u00e1 liberado ap\u00f3s o resgate e voc\u00ea, junto com os demais, poder\u00e1 jogar.",
            ),
            kN ||
              kS["textField"](
                oR(4597),
                oR(6385),
              ),
            kS[oR(3492)](kO)["then"](({ formValues: kT }) => {
              const oS = oR;
              if (kT) {
                let kV = kT[1];
                if (typeof kV == oS(3205)) {
                  let kW = kV[oS(3188)](" ", "");
                  kM[oS(3574)][oS(1604)](kW);
                }
              }
              this[oS(4244)](kM[oS(3574)]) || c6[oS(3012)](() => kQ(), 10);
            }));
        };
      kQ();
      let kR = kM["runInterval"](() => {
        const oT = oQ;
        let { camera: kS, onScreenDisplay: kT } = kO;
        (kT[oT(2504)](),
          cb[
            "blockInputPermission"
          ](kM[oT(6460)], {
            "id": oT(1196),
            "permissionCategories":
              [c5[oT(3730)], c5[oT(1536)]],
          }),
          kS[oT(5433)]({
            "fadeColor": {
              "blue": 0,
              "green": 0,
              "red": 0,
            },
            "fadeTime": {
              "fadeInTime": 1,
              "fadeOutTime": 1,
              "holdTime": 1,
            },
          }),
          (this[oT(4244)](kM[oT(3574)]) || !this[oT(3256)]) &&
            (kM[oT(1128)](kR),
            cb[
              "unblockInputPermission"
            ](kM[oT(6460)], oT(1196)),
            kT[oT(398)](),
            (this[oT(3256)] = false)));
      }, 20);
    }
    [lI(2049)](kM, kN) {
      const oU = lI;
      if (
        ((this[oU(5518)] = kM),
        (this[oU(2978)] = true),
        (this[oU(3256)] = true),
        (this["expirationDate"] = kN),
        kN)
      ) {
        let kO =
          Math[oU(5272)](
            Math["max"](
              (kN[oU(5504)]() - Date["now"]()) / 50,
              0,
            ),
          ) + 20;
        c6["runTimeout"](() => {
          const oV = oU;
          this[oV(3256)] = true;
          for (let kQ of c7[oV(4530)]()) {
            let kR = gk(kQ);
            this[oV(3026)](kR);
          }
        }, kO);
      }
    }
    [lI(4244)](kM) {
      const oW = lI;
      return kM[oW(4836)](oW(741));
    }
  },
  cf = new cc();
import { ItemStack as cg } from "@minecraft/server";
function ch(kM) {
  const oX = lI;
  let kN = oX(3937);
  kM = kM[oX(3188)](/=+$/, "");
  let kO = "",
    kQ = 0,
    kR = 0;
  for (let kS of kM) {
    let kT = kN[oX(4550)](kS);
    kT !== -1 &&
      ((kQ = (kQ << 6) | kT),
      (kR += 6),
      kR >= 8 && ((kR -= 8), (kO += String[oX(2794)]((kQ >> kR) & 255))));
  }
  return kO;
}
var cj = class {
    constructor(kM) {
      const oY = lI;
      ((this[oY(4362)] = kM),
        (this[oY(3589)] = kM[oY(2277)][oY(754)](oY(1430)) || []));
    }
    ["claimedCodes"];
    [lI(1653)](kM) {
      const oZ = lI;
      let kN = ck["get"](kM);
      kN &&
        (this[oZ(4362)][
          "updateNameTag"
        ](),
        kN["onActivate"](this[oZ(4362)]),
        this[oZ(3589)][oZ(4079)](kM),
        this[oZ(5941)]());
    }
    ["hasCode"](kM) {
      const p0 = lI;
      return this[p0(3589)][p0(1544)](kM);
    }
    ["redeemCode"](kM) {
      const p1 = lI;
      let kN = this["validateCode"](kM),
        kO = kN[p1(3920)];
      kN["valid"] &&
        (this[p1(4362)][p1(6460)][p1(3447)]({
          "translate": p1(1393) + kN[p1(1808)],
        }),
        this[p1(1653)](kO));
    }
    [lI(5941)]() {
      const p2 = lI;
      this["dbePlayer"][
        "serverData"
      ][p2(2561)]("claimed_codes", [
        ...this[p2(3589)],
      ]);
    }
    [lI(4726)](kM) {
      const p3 = lI;
      let kN = this[p3(1821)](kM),
        kO;
      try {
        kO = ch(kN);
      } catch (kV) {
        return (
          console["warn"](kV),
          {
            "valid": false,
            "reason": "Invalid",
          }
        );
      }
      let [kQ, kR, kS] = kO["split"]("|"),
        kT = parseInt(kS);
      return kQ !== this[p3(4362)][p3(6460)]["name"]
        ? {
            "valid": false,
            "reason": p3(5768),
            "rewardId": kR,
          }
        : this[p3(3589)][p3(1544)](kR)
          ? {
              "valid": false,
              "reason": p3(2058),
              "rewardId": kR,
            }
          : Date[p3(6357)]() > kT
            ? {
                "valid": false,
                "reason": p3(2401),
                "rewardId": kR,
              }
            : {
                "valid": true,
                "reason": p3(5299),
                "rewardId": kR,
              };
    }
    [lI(1821)](kM) {
      const p4 = lI;
      let kN = kM[p4(1104)](""),
        kO = kN[p4(1769)];
      for (let kQ = 1; kQ < kO; kQ++) {
        let kR = (kQ * 31) % kO;
        [kN[kQ], kN[kR]] = [kN[kR], kN[kQ]];
      }
      return kN["join"]("");
    }
  },
  ck = class {
    static ["codes"] = new Map();
    static [lI(2280)](kM) {
      const p5 = lI;
      this["codes"][p5(2561)](kM[p5(782)], kM);
    }
    static ["get"](kM) {
      const p6 = lI;
      return this[p6(4222)]["get"](kM);
    }
    static ["has"](kM) {
      const p7 = lI;
      return this[p7(4222)]["has"](kM);
    }
    static [lI(4259)]() {
      const p8 = lI;
      this[p8(4222)]["clear"]();
    }
    static [lI(3814)]() {
      const p9 = lI;
      return Array[p9(1206)](this[p9(4222)][p9(1264)]());
    }
  };
function cm(kM, kN, kO) {
  const pb = lI;
  let kQ =
      kM["serverData"]["get"](
        pb(871),
      ) ?? {},
    kR = new Set(kQ[kN] ?? []),
    kS = kM[pb(6460)][pb(5583)](pb(441))?.[pb(1843)];
  if (!kS) return;
  let { dimension: kT, location: kV } = kM["player"],
    kW = [];
  for (let [kY, kZ] of Object[pb(5670)](kO)) {
    if (kR[pb(6223)](kY)) continue;
    let l0 = new cg(kY, kZ);
    ((l0["keepOnDeath"] = true),
      l0["setLore"]([
        {
          "translate": pb(2766),
          "with": [kM[pb(6460)][pb(1728)]],
        },
      ]),
      kW[pb(4079)](kY),
      kS[pb(3369)]
        ? kS["addItem"](l0)
        : kT[pb(2836)](l0, kV));
  }
  kW["length"] > 0 &&
    ((kQ[kN] = [...kR, ...kW]),
    kM[pb(2277)][pb(2561)](
      "claimed_items",
      kQ,
    ));
}
import { EntityTypes as cp } from "@minecraft/server";
import { system as cq } from "@minecraft/server";
var cu = class {
    ["check"](kM, kN) {
      const pc = lI;
      let {
        alignment: kO,
        completedQuests: kQ,
        hasQuests: kR,
        master: kS,
        masteries: kT,
        modifiers: kV,
        notRaces: kW,
        notSkills: kY,
        notTags: kZ,
        skills: l0,
        race: l1,
        tags: l2,
        timeOfDay: l4,
        transformation: l5,
        zLevel: l6,
      } = kM;
      if (kO) {
        let l7 =
          kN[pc(4103)]["getAlignment"]();
        if (!(Array[pc(591)](kO) ? kO : [kO])[pc(1544)](l7)) return false;
      }
      if (kQ && kN instanceof gj) {
        let l8 = kN["quests"][pc(1531)]();
        if (!kQ["every"]((l9) => l8[pc(1544)](l9))) return false;
      }
      if (kR && kN instanceof gj) {
        let { quests: l9 } = kN;
        if (!kR[pc(3331)]((lb) => l9["hasQuest"](lb)))
          return false;
      }
      if (kS && kN instanceof gj) {
        let lb = kN[pc(1904)][pc(2425)](kS[pc(4716)]);
        if (lb) {
          let lc = lb[pc(2041)]();
          if (kS[pc(3690)] > lc) return false;
        } else return false;
      }
      if (kV) {
        for (let lf of kV)
          if (
            !kN["attributes"][pc(4340)][
              pc(1301)
            ](lf)
          )
            return false;
      }
      if (kW) {
        let lg = kN["race"]?.["id"];
        if (lg === void 0 || kW[pc(1544)](lg)) return false;
      }
      if (kZ && kN instanceof gj) {
        for (let lh of kZ)
          if (kN["player"][pc(5173)](lh)) return false;
      }
      if (l1) {
        let lj = kN[pc(4782)]?.["id"];
        if (
          lj === void 0 ||
          !(Array[pc(591)](l1) ? l1 : [l1])[pc(1544)](lj)
        )
          return false;
      }
      if (l2 && kN instanceof gj) {
        for (let lk of l2) if (!kN[pc(6460)][pc(5173)](lk)) return false;
      }
      if (l4) {
        let lm = b5[pc(5697)](),
          lp = lm === "Night" || lm === pc(5525),
          lq = lm === pc(2515) || lm === pc(3273);
        if (
          !(
            kN["entity"][pc(4138)]["id"] === pc(1107)
          ) ||
          (l4 === pc(4124) && !lp) ||
          (l4 === pc(4078) && !lq)
        )
          return false;
      }
      if (l5) {
        let { transformations: lu } = kN;
        if (
          !(Array[pc(591)](l5) ? l5 : [l5])["every"]((lv) =>
            lu[pc(4585)](lv),
          )
        )
          return false;
      }
      return !(
        (l6 && kN instanceof gj && kN[pc(2464)][pc(1840)] < l6) ||
        !this["hasMasteries"](kN, kT) ||
        !this[pc(1269)](kN, l0) ||
        !this["notSkills"](kN, kY)
      );
    }
    [lI(1319)](kM, kN) {
      const pf = lI;
      if (!kN) return true;
      for (let kO of kN) {
        let kQ = Object[pf(4366)](kO)[0],
          kR = kO[kQ],
          kS = kM[pf(2928)][pf(2753)](kQ);
        if (!kS) return false;
        let { masteryPercent: kT } = kS;
        if (kT < kR[pf(501)] || kT > kR[pf(3506)]) return false;
      }
      return true;
    }
    [lI(1269)](kM, kN) {
      const pg = lI;
      if (!kN) return true;
      for (let kO of kN)
        if (typeof kO == pg(3205)) {
          if (
            !kM["skills"]["hasSkill"](
              kO,
            )
          )
            return false;
        } else {
          let kQ = Object[pg(4366)](kO)[0],
            kR = kO[kQ],
            kS = kM[pg(5607)][pg(5183)](kQ);
          if (!kS) return false;
          let { level: kT } = kS;
          if (kT < kR["min"] || kT > kR["max"]) return false;
        }
      return true;
    }
    [lI(4558)](kM, kN) {
      const ph = lI;
      if (!kN) return true;
      for (let kO of kN)
        if (typeof kO == ph(3205)) {
          if (kM[ph(5607)][ph(1786)](kO)) return false;
        } else {
          let kQ = Object[ph(4366)](kO)[0],
            kR = kO[kQ],
            kS = kM[ph(5607)]["getSkill"](kQ);
          if (!kS) continue;
          let { level: kT } = kS;
          if (kT >= kR[ph(501)] || kT <= kR[ph(3506)]) return false;
        }
      return true;
    }
  },
  cv = new cu(),
  cw = class {
    constructor(kM) {
      const pj = lI;
      this[pj(4626)] = kM;
    }
    get ["amount"]() {
      const pk = lI;
      return Math[pk(5272)](this[pk(4626)][pk(6137)] ?? 1);
    }
    get [lI(2155)]() {
      const pm = lI;
      return this[pm(4626)][pm(2155)] ?? pm(2687);
    }
    [lI(1377)]() {
      return { "rawtext": void 0 };
    }
    [lI(6132)]() {}
    [lI(3820)](kM) {}
    [lI(6018)](kM) {
      const pp = lI;
      this[pp(4626)][pp(6137)] = kM;
    }
  },
  cx = class {
    static [lI(3496)] = new Map();
    static [lI(754)](kM) {
      const pq = lI;
      return this[pq(3496)][pq(754)](kM);
    }
    static [lI(2280)](kM, kN) {
      const pu = lI;
      this[pu(3496)][pu(2561)](kM, kN);
    }
  },
  cy = {
    "Challenge": lI(1048),
    "Main": lI(1142),
    "Mentor": lI(2973),
    "Side": lI(372),
  },
  cz = class {
    [lI(6145)] = {
      "challenge": [],
      "main": [],
      "mentor": [],
      "side": [],
    };
    [lI(6250)](kM) {
      const pv = lI;
      this[pv(6145)][kM[pv(6158)]][pv(4079)](kM);
    }
    [lI(3911)](kM) {
      const pw = lI;
      let kN = this[pw(6145)][pw(1142)],
        kO =
          (kN["findIndex"](
            (kQ) => kQ["id"] === kM,
          ) +
            1) %
          kN[pw(1769)];
      return kN[kO];
    }
    [lI(6188)](kM) {
      const px = lI;
      for (let kN in this["questsData"]) {
        let kO = this[px(6145)][kN][px(1157)]((kQ) => kQ["id"] === kM);
        if (kO) return kO;
      }
    }
    [lI(1219)](kM, kN) {
      const py = lI;
      let kO = this["questsData"][kN];
      if (!kO || kM < 0 || kM >= kO[py(1769)]) throw new Error(py(5179));
      return kO[kM];
    }
    [lI(600)]() {
      const pz = lI;
      let kM = [];
      for (let kN in this["questsData"])
        kM["push"](...this[pz(6145)][kN]);
      return kM;
    }
  },
  cA = new cz();
import {
  DimensionTypes as cB,
  system as cC,
  world as cD,
} from "@minecraft/server";
import {
  GameMode as cE,
  Player as cF,
  PlayerPermissionLevel as cG,
  system as cH,
  world as cI,
} from "@minecraft/server";
var cJ = 32,
  cK = class {
    constructor(kM, kN) {
      const pA = lI;
      ((this[pA(2517)] = kM), (this[pA(1955)] = kN));
    }
    get [lI(1118)]() {
      const pB = lI;
      return this[pB(1955)]["allowPvP"] ?? true;
    }
    get [lI(1917)]() {
      const pC = lI;
      return this[pC(1955)][pC(1917)] ?? true;
    }
    get [lI(2051)]() {
      const pD = lI;
      return this[pD(1955)][pD(2051)] ?? false;
    }
    get [lI(4138)]() {
      const pE = lI;
      return this[
        "dimensionRegionManager"
      ][pE(4138)];
    }
    get [lI(1592)]() {
      const pF = lI;
      return new l(
        (this["pos1"]["x"] + this[pF(1423)]["x"]) / 2,
        (this[pF(1043)]["y"] + this[pF(1423)]["y"]) / 2,
        (this[pF(1043)]["z"] + this["pos2"]["z"]) / 2,
      );
    }
    get ["density"]() {
      const pG = lI;
      return this[pG(1955)]["density"] ?? 0;
    }
    get ["id"]() {
      const pH = lI;
      return this[pH(1955)]["id"];
    }
    get [lI(2035)]() {
      const pI = lI;
      return this[pI(1955)][pI(2035)] || [];
    }
    get ["ownerId"]() {
      const pJ = lI;
      return this[pJ(1955)][pJ(6168)];
    }
    get ["pos1"]() {
      const pK = lI;
      return this["options"][pK(1043)];
    }
    get [lI(1423)]() {
      const pL = lI;
      return this[pL(1955)]["pos2"];
    }
    get [lI(4878)]() {
      const pM = lI;
      return this[pM(1955)][pM(4878)] ?? 0;
    }
    get ["spawnPoint"]() {
      const pN = lI;
      return (
        this[pN(1955)][
          "spawnLocation"
        ] || this[pN(1592)]
      );
    }
    [lI(2313)](kM) {
      const pO = lI;
      return this[pO(1955)][pO(6168)]
        ? false
        : ((this[pO(1955)][pO(6168)] = kM["id"]),
          this[pO(2517)]["save"](),
          true);
    }
    [lI(4617)](kM) {
      const pP = lI;
      return ["x", "y", "z"][pP(3331)]((kN) => {
        const pQ = pP;
        let kO = Math[pQ(5272)](kM[kN]),
          kQ = Math["min"](
            this[pQ(1043)][kN],
            this["pos2"][kN],
          ),
          kR = Math[pQ(3506)](this[pQ(1043)][kN], this[pQ(1423)][kN]);
        return kO >= kQ && kO <= kR;
      });
    }
    ["setSpawnPoint"](kM) {
      const pR = lI;
      ((this[pR(1955)][pR(464)] = kM),
        this[pR(2517)]["save"]());
    }
    [lI(2263)](kM) {
      cH["run"](async () => {
        const pS = d;
        this[pS(3931)] &&
          (kM instanceof cF && (await gk(kM)[pS(3484)]()?.[pS(3741)]()),
          kM[pS(5443)](this["spawnPoint"], {
            "dimension": this[pS(4138)],
          }));
      });
    }
  },
  cL = class lw {
    constructor(kM) {
      const pT = lI;
      ((this[pT(4138)] = kM), cH[pT(3239)](this[pT(4441)]()));
    }
    static [lI(4040)] = new Map();
    ["regions"] = new Map();
    [lI(1126)];
    [lI(5209)] = new Map();
    [lI(6246)] = new WeakMap();
    [lI(5295)] = false;
    static [lI(3814)]() {
      const pU = lI;
      return [...this[pU(4040)]["values"]()];
    }
    static [lI(5816)](kM) {
      const pV = lI;
      return (
        this[pV(4040)][pV(6223)](kM) ||
          this["instances"][pV(2561)](
            kM,
            new lw(kM),
          ),
        this[pV(4040)]["get"](kM)
      );
    }
    [lI(4228)](kM, kN) {
      const pW = lI;
      let kO = this[pW(5915)](kN);
      return !kO || !kO[pW(2051)]
        ? this[pW(5295)]
        : kO["ownerId"] === kM["id"] ||
            kO[pW(2035)][pW(1544)](kM["id"]) ||
            (kM[pW(2768)] === cG["Operator"] &&
              kM["getGameMode"]() ===
                cE[pW(6336)]);
    }
    [lI(1742)](kM) {
      const pX = lI;
      return this[pX(5156)][pX(754)](kM);
    }
    [lI(3814)]() {
      const pY = lI;
      return [...this[pY(5156)][pY(1264)]()];
    }
    ["getChunkRegions"](kM) {
      const pZ = lI;
      let kN =
          Math["floor"](kM["x"] / cJ) +
          "." +
          Math[pZ(5272)](kM["z"] / cJ),
        kO = this[pZ(5209)][pZ(754)](kN);
      return this["globalRegion"]
        ? kO
          ? [...kO, this[pZ(1126)]]
          : [this[pZ(1126)]]
        : (kO ?? []);
    }
    [lI(5915)](kM) {
      const q0 = lI;
      return this[
        "getChunkRegions"
      ](kM)
        [q0(3166)]((kN) => kN[q0(4617)](kM))
        ["sort"]((kN, kO) => kO[q0(4878)] - kN[q0(4878)])[0];
    }
    [lI(3944)](kM) {
      const q1 = lI;
      return this["regions"][q1(6223)](kM);
    }
    [lI(3253)](kM) {
      const q2 = lI;
      return this[q2(5915)](kM)?.[q2(2051)] ?? !this[q2(5295)];
    }
    [lI(2382)](kM) {
      const q3 = lI;
      return this[q3(5915)](kM)?.[q3(1118)] ?? !this[q3(5295)];
    }
    [lI(5526)](kM) {
      const q4 = lI;
      let kN = this[q4(5156)][q4(754)](kM);
      kN &&
        (this[q4(5156)][q4(1140)](kM),
        this[q4(3090)](kN),
        this[q4(1141)]());
    }
    [lI(1141)]() {
      const q5 = lI;
      bB(cI, q5(5156))[q5(2561)](
        this["dimension"]["id"],
        this[q5(3814)]()[q5(6251)](({ options: kM }) => kM),
      );
    }
    async [lI(6082)](kM) {
      const q6 = lI;
      for (; !this["regionsLoaded"]; )
        await cH["waitTicks"](1);
      this["hasRegion"](kM["id"]) &&
        this[q6(5526)](kM["id"]);
      let kN = new cK(this, kM);
      (this[q6(5156)]["set"](kN["id"], kN),
        cH[q6(3239)](this[q6(1908)](kN)),
        bH[q6(4679)](q6(2043), { "region": kN }),
        cH["run"](() => this[q6(1141)]()));
    }
    ["updateEntityRegions"](
      kM,
    ) {
      const q7 = lI;
      let kN = k["floor"](kM[q7(1072)]),
        kO = this[q7(3605)](kN),
        kQ = new Set(),
        kR = this[q7(6246)][q7(754)](kM);
      kR || ((kR = new Set()), this[q7(6246)]["set"](kM, kR));
      for (let kS of kO)
        kS["isInside"](kN) &&
          (kQ[q7(1468)](kS),
          kR[q7(6223)](kS) || cH[q7(5106)](() => this[q7(5994)](kS, kM)));
      for (let kT of kR)
        kQ[q7(6223)](kT) ||
          cH[q7(5106)](() =>
            this[
              "removeEntityFromRegion"
            ](kT, kM),
          );
      this[q7(6246)][q7(2561)](kM, kQ);
    }
    [lI(5994)](kM, kN) {
      const q8 = lI;
      (bH["dispatch"](q8(864), {
        "entity": kN,
        "region": kM,
      }),
        kN instanceof cF &&
          !kM["allowPvP"] &&
          kN[q8(3447)]({
            "rawtext": [
              {
                "translate":
                  "message.safeRegion.join",
                "with": {
                  "rawtext": [
                    {
                      "translate":
                        q8(3527) + kM["id"] + q8(3663),
                    },
                  ],
                },
              },
            ],
          }));
    }
    *[lI(1908)](kM) {
      const q9 = lI;
      let kN = Math[q9(5272)](
          Math[q9(501)](
            kM["pos1"]["x"],
            kM[q9(1423)]["x"],
          ) / cJ,
        ),
        kO = Math[q9(5272)](
          Math[q9(3506)](kM[q9(1043)]["x"], kM[q9(1423)]["x"]) / cJ,
        ),
        kQ = Math[q9(5272)](
          Math[q9(501)](kM[q9(1043)]["z"], kM[q9(1423)]["z"]) / cJ,
        ),
        kR = Math["floor"](
          Math["max"](kM[q9(1043)]["z"], kM[q9(1423)]["z"]) /
            cJ,
        );
      yield;
      for (let kS = kN; kS <= kO; kS++) {
        for (let kT = kQ; kT <= kR; kT++) {
          let kV = kS + "." + kT;
          (this[q9(5209)][q9(6223)](kV) ||
            this[q9(5209)][q9(2561)](kV, []),
            this[q9(5209)]["get"](kV)[q9(4079)](kM),
            yield);
        }
        yield;
      }
    }
    *[lI(4441)]() {
      const qb = lI;
      let kM = bB(cI, qb(5156))[qb(754)](this[qb(4138)]["id"]);
      if (Array[qb(591)](kM))
        for (let kN of kM) {
          let kO = new cK(this, kN);
          (this["regions"][qb(2561)](kO["id"], kO),
            yield* this[qb(1908)](kO));
        }
      for (let kQ of this[qb(5156)]["values"]())
        bH["dispatch"](qb(2043), {
          "region": kQ,
        });
      this[qb(5295)] = true;
    }
    [lI(4928)](kM, kN) {
      const qc = lI;
      (bH[qc(4679)](
        "entity_exit_region",
        { "entity": kN, "region": kM },
      ),
        kN instanceof cF &&
          !kM[qc(1118)] &&
          kN["sendMessage"]({
            "rawtext": [
              {
                "translate": qc(1834),
                "with": {
                  "rawtext": [
                    {
                      "translate":
                        qc(3527) + kM["id"] + ".name",
                    },
                  ],
                },
              },
            ],
          }));
    }
    [lI(3090)](kM) {
      const qf = lI;
      let kN = Math["floor"](
          Math["min"](
            kM[qf(1043)]["x"],
            kM["pos2"]["x"],
          ) / cJ,
        ),
        kO = Math[qf(5272)](
          Math[qf(3506)](
            kM[qf(1043)]["x"],
            kM["pos2"]["x"],
          ) / cJ,
        ),
        kQ = Math["floor"](
          Math[qf(501)](kM[qf(1043)]["z"], kM[qf(1423)]["z"]) / cJ,
        ),
        kR = Math[qf(5272)](
          Math[qf(3506)](
            kM["pos1"]["z"],
            kM[qf(1423)]["z"],
          ) / cJ,
        );
      for (let kS = kN; kS <= kO; kS++)
        for (let kT = kQ; kT <= kR; kT++) {
          let kV = kS + "." + kT,
            kW = this[qf(5209)][qf(754)](kV);
          kW &&
            this[qf(5209)][qf(2561)](
              kV,
              kW[qf(3166)]((kY) => kY !== kM),
            );
        }
    }
  },
  cM = class {
    [lI(6429)] = new WeakMap();
    [lI(1704)]() {
      const qg = lI;
      let kM = [];
      for (let kN of cL[qg(3814)]()) kM[qg(4079)](...kN[qg(3814)]());
      return kM;
    }
    [lI(4560)](kM) {
      const qh = lI;
      let kN = this[qh(6429)][qh(754)](kM);
      (kN !== kM[qh(4138)] &&
        (kN && cN(kN)[qh(467)](kM),
        this[qh(6429)][qh(2561)](kM, kM[qh(4138)])),
        cN(kM["dimension"])[
          "updateEntityRegions"
        ](kM));
    }
  };
function cN(kM) {
  const qj = lI;
  let kN = cL[qj(5816)](kM);
  if (kN instanceof cL) return kN;
  throw new Error(qj(1000));
}
var cO = new cM();
import { system as cP } from "@minecraft/server";
var cQ = class {
    constructor(kM, kN, kO) {
      const qk = lI;
      ((this["objective"] = kM),
        (this[qk(748)] = kN),
        (this[qk(4607)] = {
          "isCompleted":
            kO?.[qk(3550)] ?? false,
          "value": kO?.["value"] ?? 0,
        }));
    }
    ["progress"];
    get [lI(6254)]() {
      return true;
    }
    get [lI(4388)]() {
      return true;
    }
    get ["currentProgress"]() {
      const qm = lI;
      return this[qm(4607)][qm(5770)];
    }
    get ["id"]() {
      const qp = lI;
      return (
        this[qp(828)][qp(854)]["id"] +
        "_" +
        this[qp(828)]["index"] +
        "_" +
        (this[qp(4695)] + 1)
      );
    }
    get ["index"]() {
      const qq = lI;
      return this["objective"]
        [qq(6356)]()
        [qq(4550)](this[qq(748)]);
    }
    get ["isCompleted"]() {
      const qu = lI;
      return this[qu(4607)]["isCompleted"];
    }
    get [lI(4108)]() {
      const qv = lI;
      return (
        this[qv(4649)] >=
        this["requiredProgress"]
      );
    }
    get ["requiredProgress"]() {
      return 1;
    }
    get [lI(2635)]() {
      const qw = lI;
      return this[qw(748)][qw(2635)] ?? {};
    }
    get ["type"]() {
      const qx = lI;
      return this[qx(748)][qx(6158)];
    }
    [lI(2011)]() {
      const qy = lI;
      this["isCompleted"] ||
        ((this[qy(4607)]["isCompleted"] =
          true),
        (this[qy(4607)]["value"] = this[qy(5926)]),
        this[qy(828)][qy(854)][qy(3360)][qy(895)](),
        this[qy(1167)](),
        this["onComplete"](),
        cP[qy(3012)](() =>
          this[qy(828)][qy(854)][qy(3360)][qy(1716)](),
        ));
    }
    [lI(557)](kM) {
      const qz = lI;
      this[qz(1060)](this[qz(4649)] + kM);
    }
    [lI(1377)]() {
      return { "rawtext": void 0 };
    }
    ["getFormatedDescription"]() {
      const qA = lI;
      let kM = this[qA(1377)]();
      if (!kM[qA(4252)]) return kM;
      let kN = this["objective"][qA(647)]();
      return {
        "rawtext": [
          this["getDescription"](),
          ...(this[qA(828)][qA(4818)]
            ? [
                { "text": " " },
                ...(aL[qA(1859)](kN)[qA(4252)] ?? []),
              ]
            : []),
          ...(this[qA(5926)] > 1
            ? [
                { "text": " " },
                ...(this[
                  "getCounterText"
                ]()[qA(4252)] ?? []),
              ]
            : []),
        ],
      };
    }
    [lI(2223)]() {
      const qB = lI;
      return this[qB(4607)];
    }
    [lI(2897)]() {
      return 1;
    }
    ["isValid"]() {
      return true;
    }
    [lI(1060)](kM) {
      const qC = lI;
      this[qC(4649)] !== kM &&
        ((this[qC(4607)][qC(5770)] = Math[qC(501)](kM, this[qC(5926)])),
        this[qC(828)][qC(854)][
          "questManager"
        ]["saveProgress"](),
        this[qC(6254)] && this[qC(4108)] && this[qC(2011)]());
    }
    [lI(5332)]() {
      const qD = lI;
      this[qD(5101)]();
    }
    [lI(1167)]() {
      const qE = lI;
      (this[qE(3550)] ||
        this["setProgress"](0),
        this[qE(2326)]());
    }
    [lI(360)]() {}
    [lI(5101)]() {}
    ["onStop"]() {}
    [lI(4333)]() {}
    [lI(1059)]() {
      const qF = lI;
      return {
        "rawtext": [
          {
            "text":
              this[qF(5926)] > 1
                ? "\u00a7u" +
                  this[
                    "currentProgress"
                  ] +
                  "/" +
                  this[qF(5926)] +
                  "\u00a7r"
                : "",
          },
        ],
      };
    }
  },
  cR = class {
    static [lI(5157)] = new Map();
    static [lI(754)](kM) {
      const qG = lI;
      return this["taskTypesMap"][
        qG(754)
      ](kM);
    }
    static [lI(2280)](kM, kN) {
      const qH = lI;
      this[qH(5157)]["set"](kM, kN);
    }
  },
  cS = (kM, kN) => {
    const qI = lI;
    let kO =
      aL[
        "convertTimeToRawText"
      ](kN);
    kM[qI(3447)]({
      "translate": qI(1569),
      "with": { "rawtext": [{ ...kO }] },
    });
  },
  cT = class {
    constructor(kM, kN, kO) {
      const qJ = lI;
      ((this[qJ(854)] = kM),
        (this["objectiveData"] = kN),
        ((this[qJ(4607)] = {
          "isCompleted":
            kO?.[qJ(3550)] ?? false,
          "isStarted":
            kO?.["isStarted"] ?? false,
          "tasks": kO?.[qJ(5562)] ?? [],
        }),
        this[qJ(4476)]()));
    }
    [lI(5562)] = new Set();
    ["progress"];
    get [lI(6454)]() {
      const qK = lI;
      return (
        this["objectiveData"][
          qK(6454)
        ] ?? true
      );
    }
    get [lI(4388)]() {
      const qL = lI;
      return this[qL(860)]()["every"](
        ({ canStart: kM }) => kM,
      );
    }
    get [lI(4818)]() {
      const qM = lI;
      return this[qM(5781)][qM(4818)];
    }
    get ["id"]() {
      const qN = lI;
      return (
        this["quest"]["id"] +
        qN(1831) +
        (this[qN(4695)] + 1)
      );
    }
    get [lI(4695)]() {
      const qO = lI;
      return this[qO(854)][qO(4919)]()[qO(4550)](this[qO(5781)]);
    }
    get [lI(693)]() {
      const qP = lI;
      return this[qP(5781)][qP(693)] ?? true;
    }
    get [lI(3550)]() {
      const qQ = lI;
      return this[qQ(4607)][qQ(3550)];
    }
    get [lI(4108)]() {
      const qR = lI;
      return this[qR(860)]()[qR(3331)](({ isCompleted: kM }) => kM);
    }
    get [lI(903)]() {
      const qS = lI;
      return this["progress"][qS(903)];
    }
    get [lI(3664)]() {
      return (
        this["objectiveData"][
          "pausable"
        ] ?? true
      );
    }
    get [lI(2635)]() {
      const qT = lI;
      return this[qT(5781)][qT(2635)] ?? {};
    }
    get [lI(2755)]() {
      const qU = lI;
      return this[qU(5781)][qU(2755)] ?? 150000;
    }
    get [lI(5038)]() {
      const qV = lI;
      return this[qV(5781)][
        "teleportOnFinish"
      ];
    }
    get [lI(1688)]() {
      const qW = lI;
      return this[qW(5781)][qW(412)];
    }
    [lI(5615)]() {
      const qX = lI;
      ((this[qX(4607)][qX(3550)] = true),
        this["quest"][qX(3360)][
          "saveProgress"
        ](),
        this[qX(1391)](),
        this[qX(2677)]());
    }
    [lI(2840)]() {
      const qY = lI;
      (this["quest"]["stopQuest"](),
        this[qY(854)]["dbePlayer"][qY(6460)][
          "sendMessage"
        ]({
          "translate": qY(3339),
          "with": {
            "rawtext": [
              {
                "translate":
                  this[qY(854)][qY(1045)],
              },
            ],
          },
        }));
    }
    [lI(6356)]() {
      const qZ = lI;
      return this[qZ(5781)][qZ(5562)];
    }
    [lI(3637)]() {
      const r0 = lI;
      let kM = this["getTasks"](),
        kN = [];
      if (kM[r0(1769)] === 1) return kM[0][r0(3637)]();
      for (let kO of kM) {
        let kQ = kO[r0(3637)]()["rawtext"];
        kQ &&
          kN[r0(4079)]({
            "rawtext": [
              { "text": r0(626) },
              ...kQ,
              ...(kO["isCompleted"]
                ? [
                    { "text": r0(4507) },
                    { "translate": r0(2244) },
                    { "text": "\u00a7r" },
                  ]
                : []),
            ],
          });
      }
      return { "rawtext": kN[r0(1769)] ? kN : void 0 };
    }
    [lI(647)]() {
      const r1 = lI;
      return this[r1(4818)]
        ? (this[r1(854)][r1(4362)][r1(728)]
            ["getCooldown"](this["id"])
            ?.[r1(647)]() ?? this["duration"])
        : this["restartCooldown"];
    }
    [lI(2223)]() {
      const r2 = lI;
      return {
        ...this["progress"],
        "tasks": this[r2(860)]()[r2(6251)]((kM) =>
          kM[r2(2223)](),
        ),
      };
    }
    ["getTasks"]() {
      const r3 = lI;
      return [...this[r3(5562)][r3(1264)]()];
    }
    [lI(2338)]() {
      const r4 = lI;
      return this[r4(4818)] ? this[r4(647)]() <= 0 : false;
    }
    ["restart"]() {
      const r5 = lI;
      if (this["isRestartable"]) {
        let { cooldowns: kM, player: kN } = this[r5(854)][r5(4362)],
          kO = kM["getCooldown"](
            this["id"],
          );
        if (kO && !kO["isExpired"]()) {
          cS(kN, kO[r5(647)]());
          return;
        }
        (this[r5(1391)](),
          this["startObjective"]());
      }
    }
    async [lI(2066)]() {
      const r6 = lI;
      this[r6(4388)] &&
        ((this[r6(4607)][r6(903)] = true),
        this["quest"][
          "questManager"
        ][r6(895)](),
        this[r6(1688)] &&
          (this[r6(2263)](this[r6(1688)]), await cC[r6(3214)](100)),
        this["quest"][r6(4362)][
          "cooldowns"
        ][r6(5634)](
          this["id"],
          this[r6(4818)] ??
            this[
              "restartCooldown"
            ],
        ),
        this[r6(860)]()[r6(3294)]((kM) =>
          kM["startTask"](),
        ));
    }
    ["stopObjective"]() {
      const r7 = lI;
      ((this[r7(4607)][r7(903)] = false),
        this[r7(854)][r7(3360)][r7(895)](),
        this["quest"][r7(4362)][r7(728)][
          "clearCooldown"
        ](this["id"]),
        this[r7(860)]()[r7(3294)]((kM) => kM[r7(1167)]()));
    }
    [lI(4333)]() {
      const r8 = lI;
      if (
        (this[r8(860)]()[r8(3294)]((kM) => kM[r8(4333)]()),
        this[r8(2338)]())
      ) {
        this[r8(2840)]();
        return;
      }
      this[r8(4108)] && this[r8(5615)]();
    }
    async [lI(2677)]() {
      const r9 = lI;
      if (this[r9(854)]["ordered"]) {
        let kM = this[r9(854)][r9(1923)]();
        (this[r9(5038)] &&
          (this[r9(2263)](this[r9(5038)]), await cC[r9(3214)](100)),
          kM &&
            (kM["autoStart"]
              ? kM[r9(2066)]()
              : this["quest"][
                  "stopQuest"
                ](),
            cC["run"](() => {
              const rb = r9;
              let { player: kN } =
                this[rb(854)]["dbePlayer"];
              (kN[rb(364)](rb(6106)),
                kN[rb(3447)]({
                  "translate":
                    "message.quest.objectiveUpdated",
                  "with": {
                    "rawtext": [
                      {
                        "translate":
                          this[rb(854)]["title"],
                      },
                    ],
                  },
                }));
            })));
      }
    }
    ["loadTasks"]() {
      const rc = lI;
      for (
        let kM = 0;
        kM < this[rc(5781)][rc(5562)]["length"];
        kM++
      ) {
        let kN = this[rc(5781)][rc(5562)][kM],
          kO = cR[rc(754)](kN[rc(6158)]);
        if (kO) {
          let kQ = this[rc(4607)][rc(5562)][kM],
            kR = new kO(this, kN, kQ);
          if (
            !cv[rc(1223)](
              kR[rc(2635)],
              this["quest"][
                "dbePlayer"
              ],
            ) ||
            !kR["isValid"]()
          )
            continue;
          this[rc(5562)][rc(1468)](kR);
        }
      }
    }
    ["teleportToRegion"](kM) {
      const rf = lI;
      for (let kN of cB["getAll"]()) {
        let kO = cD[rf(1054)](kN[rf(4944)]),
          kQ = cN(kO)[rf(1742)](kM);
        if (kQ) {
          kQ[rf(2263)](this["quest"][rf(4362)][rf(6460)]);
          break;
        }
      }
    }
  };
import { CONFIG as cU } from "./config/config.js";
import {
  DimensionTypes as cV,
  Player as cW,
  system as cX,
  world as cY,
} from "@minecraft/server";
import { CONFIG as cZ } from "./config/config.js";
import { entity_data as d0 } from "./data/entities_data.js";
import { ki_colors_data as d1 } from "./data/ki_colors_data.js";
import {
  EntityTypes as d2,
  EquipmentSlot as d3,
  InputPermissionCategory as d4,
  Player as d5,
  system as d6,
} from "@minecraft/server";
import { Player as d7 } from "@minecraft/server";
function d8(kM) {
  const rg = lI;
  return kM[rg(4944)][rg(3750)](rg(5460)) || kM instanceof d7;
}
function d9(kM, kN, kO = "8") {
  const rh = lI;
  return {
    "rawtext": [
      { "text": "\u00a7" + kO + "(" + kM + " " },
      {
        "translate":
          kN === rh(2224)
            ? rh(2224)
            : "trainingPoints.abbreviation",
      },
      { "text": ")\u00a7r" },
    ],
  };
}
import {
  EntityDamageCause as db,
  Player as dc,
  system as df,
  world as dg,
} from "@minecraft/server";
var dh = class {
    [lI(4316)] = [
      lI(1422),
      lI(5304),
      "minecraft:flowing_water",
      "minecraft:lava",
      lI(3023),
    ];
    [lI(2050)] = [
      lI(2472),
      "not_feature_replaceable",
    ];
    [lI(1220)](kM, kN, kO, kQ) {
      const rj = lI;
      let kR = this[rj(5236)](kM, kN, kO * 4),
        kS = cN(kM)[rj(3253)](kN);
      (kM["playSound"](
        kQ?.[rj(4375)] || rj(2778),
        kN,
        { "volume": kO * 4 },
      ),
        dg[rj(4964)]["mobGriefing"] &&
          !kS &&
          kQ?.["breaksBlocks"] &&
          this[
            "createSphericalHole"
          ](kM, kN, kO, kQ?.[rj(3169)]));
      for (let { distance: kT, entity: kV } of kR) {
        let kW = kV[rj(5583)](
          "minecraft:type_family",
        );
        if (kW ? !kW[rj(5532)](rj(4010)) : true) {
          let kY = Math[rj(3506)](0, 1 - kT / kO) * 10,
            kZ = k[rj(3291)](k[rj(2827)](kV[rj(1072)], kN));
          try {
            kV["applyKnockback"](
              { "x": kZ["x"] * kY, "z": kZ["z"] * kY },
              0,
            );
          } catch {}
        }
        if (kV instanceof dc) {
          let l0 = Math[rj(501)](0.025 * kO, 0.5);
          aM[rj(2746)](kV, l0, l0, true);
        }
        kV !== kQ?.[rj(3618)] &&
          (kQ?.[rj(4323)]?.[rj(1544)](kV) ||
            (kT <= kO &&
              kQ?.[rj(4577)] &&
              kV[rj(3966)](kQ?.["damage"], {
                "cause": db[rj(6388)],
                "damagingEntity":
                  kQ?.[rj(3618)],
              })));
      }
    }
    async [lI(4728)](kM, kN, kO, kQ = 1) {
      const rk = lI;
      let kR = kO * kO,
        kS = 0;
      for (let kT = -kO; kT <= kO; kT++) {
        let kV = kT * kT;
        for (let kW = -kO; kW <= kO; kW++) {
          let kY = kW * kW;
          for (let kZ = -kO; kZ <= kO; kZ++) {
            let l0 = kZ * kZ;
            if (!(kY + kV + l0 > kR))
              try {
                let l1 = new l(
                    kN["x"] + kW,
                    kN["y"] + kT,
                    kN["z"] + kZ,
                  ),
                  l2 = kM[rk(3377)](l1);
                l2 && (this[rk(6311)](l2), kS++);
              } catch {}
          }
        }
        await df[rk(3214)](kQ);
      }
    }
    ["getEntitiesInRadius"](
      kM,
      kN,
      kO,
    ) {
      const rm = lI;
      let kQ = [],
        kR = kM[rm(1024)]({
          "location": kN,
          "maxDistance": kO,
        });
      for (let kS of kR)
        kQ[rm(4079)]({
          "entity": kS,
          "distance": k[
            "distance"
          ](kN, kS["location"]),
        });
      return kQ;
    }
    [lI(6311)](kM) {
      const rp = lI;
      kM &&
        (kM[rp(5138)]()["some"]((kN) =>
          this[rp(2050)][rp(1544)](kN),
        ) ||
          this[rp(4316)][rp(1544)](kM[rp(4944)]) ||
          kM["setType"](
            "minecraft:air",
          ));
    }
  },
  dj = class {
    static [lI(4020)](kM, kN, kO) {
      const rq = lI;
      let kQ = kM["spawnEntity"](
        rq(4536),
        kN,
      );
      ((kQ[rq(2547)] = kO),
        kQ[rq(3995)](
          new l(aN[rq(2667)](0, 0.01), 0.05, aN[rq(2667)](0, 0.01)),
        ));
    }
  },
  dk = new dh(),
  dm = class {
    constructor(kM, kN) {
      const ru = lI;
      ((this[ru(4457)] = kN),
        ((this["id"] = kM["id"]),
        (this[ru(6141)] = kM[ru(6141)]),
        (this[ru(5770)] = kM[ru(5770)])));
    }
    ["id"];
    [lI(6141)];
    ["value"];
    [lI(6210)]() {
      const rv = lI;
      return {
        "id": this["id"],
        "startTime": this[rv(6141)],
        "value": this[rv(5770)],
      };
    }
    ["getElapsedTime"]() {
      const rw = lI;
      return Date[rw(6357)]() - this[rw(6141)];
    }
    [lI(647)]() {
      const rx = lI;
      return Math[rx(3506)](
        0,
        this["value"] -
          this["getElapsedTime"](),
      );
    }
    [lI(6367)]() {
      const ry = lI;
      return Math[ry(3864)](this[ry(647)]() / 50);
    }
    [lI(2338)]() {
      const rz = lI;
      return this[rz(4162)]() >= this[rz(5770)];
    }
    [lI(3482)]() {
      const rA = lI;
      ((this["startTime"] = Date[rA(6357)]()),
        this[rA(4457)][rA(1980)]());
    }
  },
  dp = class lx {
    constructor(kM) {
      const rB = lI;
      ((this[rB(2707)] = kM),
        (this[rB(3171)](), lx[rB(4040)]["set"](kM, this)));
    }
    static [lI(4040)] = new WeakMap();
    [lI(1546)] = new Map();
    static [lI(5816)](kM) {
      const rC = lI;
      return (
        this[rC(4040)][rC(6223)](kM) ||
          this[rC(4040)][rC(2561)](kM, new lx(kM)),
        this["instances"][rC(754)](kM)
      );
    }
    ["clearCooldown"](kM) {
      const rD = lI;
      (this[rD(1546)][rD(1140)](kM), this[rD(1980)]());
    }
    [lI(634)](kM) {
      const rE = lI;
      return this[rE(1546)][rE(754)](kM);
    }
    [lI(5868)]() {
      const rF = lI;
      return [...this[rF(1546)]["values"]()];
    }
    [lI(4047)](kM) {
      const rG = lI;
      return this[rG(1546)][rG(6223)](kM);
    }
    [lI(2808)](kM) {
      const rH = lI;
      return (
        this["getCooldown"](kM)?.[
          rH(2338)
        ]() ?? true
      );
    }
    ["saveCooldowns"]() {
      const rI = lI;
      let kM = this[rI(5868)]()[rI(6251)]((kN) => kN[rI(6210)]());
      this[rI(2707)]["set"](rI(728), kM);
    }
    [lI(5634)](kM, kN) {
      const rJ = lI;
      let kO = this["getCooldown"](kM);
      if (kO) return ((kO[rJ(5770)] = kN), kO[rJ(3482)](), kO);
      {
        let kQ = new dm(
          {
            "id": kM,
            "startTime": Date[rJ(6357)](),
            "value": kN,
          },
          this,
        );
        return (
          this[rJ(1546)]["set"](kQ["id"], kQ),
          this[rJ(1980)](),
          kQ
        );
      }
    }
    [lI(3171)]() {
      const rK = lI;
      let kM = this[rK(2707)]["get"](
          "cooldowns",
        ),
        kN = Array["isArray"](kM) ? kM : [];
      for (let kO of kN)
        this[rK(1546)][rK(2561)](kO["id"], new dm(kO, this));
    }
  },
  dq = class {
    constructor(kM, kN, kO) {
      const rL = lI;
      ((this[rL(6281)] = kM),
        (this[rL(5023)] = kO),
        (this[rL(3222)] = kN));
    }
    ["masteryPercent"];
    get ["id"]() {
      const rM = lI;
      return this[rM(6281)];
    }
    get [lI(4623)]() {
      const rN = lI;
      return parseFloat((this[rN(3222)] / 100 + 1)[rN(1902)](2));
    }
    [lI(4411)](kM) {
      const rO = lI;
      this[rO(5316)](this[rO(3222)] + kM);
    }
    ["removePercentage"](kM) {
      const rP = lI;
      this[rP(5316)](this[rP(3222)] - kM);
    }
    [lI(5316)](kM) {
      const rQ = lI;
      let kN = i(kM, 0, 100);
      kN != this[rQ(3222)] &&
        ((this[rQ(3222)] = kN),
        this["masteryManager"][
          "saveMasteries"
        ]());
    }
  },
  du = class {
    constructor(kM) {
      const rR = lI;
      ((this[rR(2707)] = kM),
        ((this[rR(5006)] =
          this[rR(2707)]["get"](
            "masteries",
          ) || {}),
        this[rR(1571)]()));
    }
    ["masteriesMap"] = new Map();
    [lI(5006)];
    [lI(6012)](kM) {
      const rS = lI;
      if (!this[rS(4163)][rS(6223)](kM)) {
        let kN = new dq(kM, 0, this);
        this[rS(4163)]["set"](kM, kN);
      }
    }
    ["getMastery"](kM) {
      const rT = lI;
      return this[rT(4163)][rT(754)](kM);
    }
    [lI(4509)]() {
      const rU = lI;
      (this[rU(4163)][rU(3294)](
        (kM) => (this[rU(5006)][kM["id"]] = kM[rU(3222)]),
      ),
        this[rU(2707)]["set"](rU(2928), this[rU(5006)]));
    }
    [lI(1571)]() {
      const rV = lI;
      for (let kM in this[
        "masteriesData"
      ])
        if (!this[rV(4163)][rV(6223)](kM)) {
          let kN = new dq(
            kM,
            this["masteriesData"][kM],
            this,
          );
          this[rV(4163)]["set"](kM, kN);
        }
    }
  };
import { system as dv } from "@minecraft/server";
var dw = class {
    constructor(kM, kN) {
      const rW = lI;
      ((this[rW(788)] = kM),
        (this[rW(5784)] = kN),
        (this[rW(3989)] = kM[rW(3989)]));
    }
    [lI(3989)];
    [lI(2158)] = Date[lI(6357)]();
    ["cooldownDuration"] = 1000;
    [lI(4878)] = 0;
    [lI(974)] = 1;
    get [lI(3134)]() {
      const rX = lI;
      return this[rX(5919)]?.[rX(1617)]
        ? k[rX(858)](
            this[rX(3989)][rX(1072)],
            this["target"][rX(1072)],
          )
        : 0;
    }
    get [lI(5997)]() {
      const rY = lI;
      return (
        this[
          "lastExecutionTime"
        ] +
          this[rY(391)] >
        Date[rY(6357)]()
      );
    }
    get [lI(5919)]() {
      const rZ = lI;
      return this["dbeEntity"][rZ(5919)];
    }
    [lI(4565)]() {}
    [lI(4860)]() {
      const s0 = lI;
      this[s0(2158)] = Date[s0(6357)]();
    }
  },
  dx = class extends dw {
    constructor(kM, kN) {
      const s1 = lI;
      (super(kM, kN), (this[s1(391)] = 3000), (this[s1(974)] = 0.7));
    }
    [lI(4565)]() {
      const s2 = lI;
      if (
        !this["target"] ||
        this[s2(788)][s2(6064)] ||
        this[s2(3134)] >= 16
      )
        return;
      let kM = this[s2(788)][s2(5607)]["getSkill"](
        s2(2311),
      );
      if (!kM) return;
      (kM[s2(1651)](),
        this["startCooldown"]());
      let kN = 0,
        kO = this["dbeEntity"][s2(560)](() => {
          const s3 = s2;
          ((kN >= 60 || this[s3(3134)] <= 2) &&
            (kM[s3(3859)](), dv["clearRun"](kO)),
            kN++);
        });
    }
  };
import { system as dy } from "@minecraft/server";
import {
  Player as dz,
  system as dA,
} from "@minecraft/server";
var dB = class extends dw {
  constructor(kM, kN) {
    (super(kM, kN),
      (this[
        "cooldownDuration"
      ] = 8000),
      (this["triggerChance"] = 0.2));
  }
  [lI(4565)]() {
    const s4 = lI;
    if (
      !this[s4(5919)] ||
      this[s4(788)][
        "isLoadingAttack"
      ] ||
      this[s4(3134)] <= 4 ||
      this[s4(3134)] > 8 ||
      this[s4(788)][s4(934)][
        "currentTransformation"
      ][s4(5569)]
    )
      return;
    let kM = this[s4(788)][s4(5607)][s4(5183)](
      "rapid_movement",
    );
    kM instanceof dO && (kM[s4(6249)](this[s4(5919)]), this[s4(4860)]());
  }
};
import { skills_data as dC } from "./data/skills_data.js";
import { skills_data as dD } from "./data/skills_data.js";
import {
  Player as dE,
  system as dF,
} from "@minecraft/server";
import { skills_data as dG } from "./data/skills_data.js";
import { system as dH } from "@minecraft/server";
var dI = (kM) =>
    kM[lI(3447)]({ "translate": lI(5507) }),
  dJ = class {
    constructor(
      kM,
      kN,
      kO = { "enabled": false },
      kQ = 1,
    ) {
      const s5 = lI;
      ((this["dbeEntity"] = kM),
        (this[s5(786)] = kN),
        (this[s5(1357)] = kO),
        (this[s5(5556)] = kQ));
      let kR = dG[s5(1157)]((kS) => kS["id"] === this["id"]);
      if (!kR)
        throw new Error(
          s5(587) +
            this["id"] +
            "' n\u00e3o foi definida.",
        );
      ((this[s5(1434)] = kR),
        dH[s5(5106)](() => {
          const s6 = s5;
          if (this[s6(5904)] && this[s6(3594)])
            try {
              kM[s6(3989)][s6(874)](this[s6(3594)], true);
            } catch {}
        }),
        this["masteryOptions"] &&
          this[s5(788)][s5(2928)][
            "addMastery"
          ](this["id"]));
    }
    [lI(1434)];
    [lI(5524)] = false;
    get ["canBeUpgraded"]() {
      const s7 = lI;
      return this[s7(4714)] > 1;
    }
    get ["costPerLevel"]() {
      const s8 = lI;
      return this[s8(410)]?.[s8(3052)] ?? 0;
    }
    get [lI(5399)]() {
      const s9 = lI;
      return this[s9(1434)][s9(2855)] ?? void 0;
    }
    get ["id"]() {
      return this["skillId"];
    }
    get [lI(5904)]() {
      const sb = lI;
      return this[sb(1357)]["enabled"] ?? false;
    }
    get ["kiDrain"]() {
      const sc = lI;
      return this[sc(1434)][sc(4745)] ?? 0;
    }
    get ["kiDrainTrigger"]() {
      const sf = lI;
      return this[sf(1434)][sf(6239)] ?? sf(1605);
    }
    get [lI(4623)]() {
      const sg = lI;
      return (
        this["dbeEntity"][sg(2928)][sg(2753)](
          this["id"],
        )?.[sg(4623)] ?? 1
      );
    }
    get [lI(5614)]() {
      const sh = lI;
      return this[sh(1434)][sh(5614)];
    }
    get [lI(4714)]() {
      const sj = lI;
      return Math["max"](
        ...this[sj(3226)][sj(6251)]((kM) => kM[sj(2272)][1]),
      );
    }
    get [lI(539)]() {
      const sk = lI;
      return this[sk(1434)][sk(539)] ?? false;
    }
    get [lI(2635)]() {
      const sm = lI;
      return this[sm(1434)][sm(2635)] ?? {};
    }
    get ["propertyId"]() {
      const sp = lI;
      return this[sp(1434)][sp(3594)];
    }
    get ["spawnChance"]() {
      const sq = lI;
      return this["skillData"][sq(369)] ?? 0;
    }
    get [lI(6158)]() {
      const su = lI;
      return this[su(1434)][su(6158)];
    }
    [lI(3859)]() {
      const sv = lI;
      (this[sv(1357)] && (this[sv(1357)][sv(4764)] = false),
        this["propertyId"] &&
          this[sv(788)]["entity"][sv(874)](
            this[sv(3594)],
            false,
          ),
        this["saveState"]());
    }
    [lI(1651)]() {
      const sw = lI;
      if (
        this[sw(4745)] > 0 &&
        this[sw(788)]["ki"][sw(4191)] <= 0
      ) {
        this["dbeEntity"] instanceof gj &&
          dI(this[sw(788)][sw(6460)]);
        return;
      }
      (this["skillState"] &&
        (this[sw(1357)][sw(4764)] = true),
        this["propertyId"] &&
          this[sw(788)][sw(3989)][sw(874)](this[sw(3594)], true),
        this["saveState"]());
    }
    [lI(1414)]() {
      const sx = lI;
      return this["level"] < this[sx(4714)]
        ? (this[sx(1349)](this["level"] + 1), true)
        : false;
    }
    ["setLevel"](kM) {
      const sy = lI;
      this[sy(4714)] > 0 &&
        ((this[sy(5556)] = Math[sy(501)](
          this["maxLevel"],
          kM,
        )),
        this[sy(2067)]());
    }
    ["onTick"]() {}
    get ["tierIndex"]() {
      const sz = lI;
      let { currentTier: kM } = this;
      return kM ? this[sz(3226)][sz(4550)](kM) : -1;
    }
    get [lI(3226)]() {
      const sA = lI;
      return this["skillData"][sA(3226)] || [];
    }
    get [lI(410)]() {
      const sB = lI;
      return this[sB(3226)][sB(1157)](
        (kM) =>
          this["level"] >=
            kM["levelRange"][0] &&
          this[sB(5556)] <= kM[sB(2272)][1],
      );
    }
    [lI(2067)]() {
      const sC = lI;
      let kM =
          this[sC(788)][sC(1715)][sC(754)]("skills") ??
          [],
        kN = kM["find"](
          (kO) => kO["id"] === this["id"],
        );
      (kN &&
        ((kN[sC(5556)] = this[sC(5556)]),
        (kN[sC(6345)] = this[sC(1357)]),
        this[sC(788)][sC(1715)][sC(2561)]("skills", kM)),
        this[sC(788)]["ki"][
          "updateAuraColor"
        ](),
        this[sC(788)][sC(3647)][sC(684)](),
        this[sC(788)][sC(6207)][sC(887)]());
    }
  },
  dK = class {
    static ["skillTypesMap"] = new Map();
    static ["get"](kM) {
      const sD = lI;
      return this[sD(4501)][sD(754)](kM);
    }
    static ["has"](kM) {
      const sE = lI;
      return this[sE(4501)][sE(6223)](kM);
    }
    static [lI(2280)](kM, kN) {
      const sF = lI;
      this[sF(4501)]["set"](kM, kN);
    }
  },
  dL = class {
    constructor(kM) {
      const sG = lI;
      this[sG(788)] = kM;
    }
    [lI(4484)] = 0;
    get ["selectedSkill"]() {
      const sH = lI;
      return (
        this[sH(6404)]()[
          this[
            "selectedSlotIndex"
          ]
        ] || void 0
      );
    }
    [lI(386)]() {
      const sI = lI;
      let kM =
        this[
          "getEquippedSkills"
        ]()["length"];
      kM && ((this[sI(4484)] = ++this[sI(4484)] % kM), this[sI(1552)]());
    }
    ["getEquippedSkills"]() {
      const sJ = lI;
      return this[sJ(788)][sJ(5607)]
        [sJ(6008)](sJ(5145))
        [sJ(3166)](({ isEnabled: kM }) => kM);
    }
    [lI(1552)]() {
      const sK = lI;
      if (this[sK(788)] instanceof gj) {
        let { title: kM } = this[sK(788)],
          kN = this[sK(6404)]();
        kN["length"] &&
          (kM[sK(2561)](sK(4469), this[sK(4484)]),
          kN[sK(3294)](({ id: kO }, kQ) => {
            kM["set"](
              "technique_slot_" +
                kQ,
              kO,
            );
          }));
      }
    }
  },
  dM = class {
    constructor(kM) {
      const sL = lI;
      ((this["dbeEntity"] = kM),
        ((this[sL(4035)] = kM[sL(1715)][sL(754)](sL(5607)) || []),
        this[sL(5170)]()));
      try {
        kM[sL(3989)][sL(874)](sL(1759), 0);
      } catch {}
      kM[sL(560)](() => {
        const sM = sL;
        let kN = this[sM(6289)]();
        if (
          (kN[sM(3294)]((kO) => kO[sM(4837)]()),
          dF[sM(5267)] % 50 === 0)
        ) {
          let { attributes: kO, masteries: kQ } =
              this["dbeEntity"],
            kR = false;
          for (let kS of kN) {
            let { isEnabled: kT, masteryOptions: kV } = kS;
            !kT ||
              !kV ||
              (kV[sM(4696)] === sM(5844) &&
                (kQ["getMastery"](
                  kS["id"],
                )?.["addPercentage"](
                  1,
                ),
                (kR = true)),
              kV["hasDecay"] &&
                (kQ["getMastery"](
                  kS["id"],
                )?.[sM(629)](1),
                (kR = true)));
          }
          kR && kO[sM(887)]();
        }
      });
    }
    [lI(4035)];
    ["skillsMap"] = new Map();
    ["addSkill"](kM) {
      const sN = lI;
      this[sN(4035)][sN(4079)]({ "id": kM });
      let kN = this[sN(5183)](kM);
      (this["loadSkills"](),
        this[sN(2067)](),
        this[sN(788)] instanceof gj &&
          this[sN(788)][sN(1108)][sN(1552)](),
        kN &&
          bH[sN(4679)](sN(4416), {
            "dbeEntity": this[sN(788)],
            "skill": kN,
          }));
    }
    [lI(4320)](kM) {
      const sO = lI;
      let kN = dD["find"](({ id: kO }) => kO === kM);
      return kN && kN[sO(2635)]
        ? cv[sO(1223)](
            kN[sO(2635)],
            this["dbeEntity"],
          )
        : true;
    }
    [lI(5166)]() {
      const sP = lI;
      this[sP(6289)]()[sP(3294)]((kM) => {
        const sQ = sP;
        kM[sQ(5904)] && kM[sQ(6158)] !== sQ(5145) && kM[sQ(3859)]();
      });
    }
    ["getSkill"](kM) {
      const sR = lI;
      return this[sR(3329)][sR(754)](kM);
    }
    [lI(6008)](kM) {
      const sS = lI;
      return this[sS(6289)]()["filter"](
        (kN) => kN[sS(6158)] === kM,
      );
    }
    [lI(6289)]() {
      const sT = lI;
      return [...this[sT(3329)][sT(1264)]()];
    }
    [lI(2363)]() {
      const sU = lI;
      let kM = {},
        kN = this[sU(6008)](sU(6143))["filter"](
          ({ isEnabled: kR }) => kR,
        ),
        kO =
          this[sU(788)][sU(934)][sU(3987)][sU(6296)]?.[
            "overridableByLegendary"
          ];
      for (let kR of kN) {
        let { colorPriority: kS, colorOverrides: kT, id: kV } = kR;
        if (!(kV === sU(2406) && !kO))
          for (let kW in kT) {
            let kY = kM[kW];
            (!kY || kS > kY[sU(4878)]) &&
              (kM[kW] = {
                "priority": kS,
                "color": kT[kW],
              });
          }
      }
      let kQ = {};
      for (let kZ in kM) kQ[kZ] = kM[kZ][sU(1589)];
      return kQ;
    }
    [lI(1786)](kM) {
      const sV = lI;
      return this[sV(3329)][sV(6223)](kM);
    }
    [lI(4165)](kM) {
      const sW = lI;
      return (
        this["skillsMap"]["get"](kM)?.[
          sW(5904)
        ] ?? false
      );
    }
    [lI(1697)](kM) {
      const sX = lI;
      if (this[sX(1786)](kM)) {
        let kN = this[sX(4035)][sX(2014)](({ id: kQ }) => kQ === kM);
        this[sX(4035)]["splice"](kN, 1);
        let kO = this["skillsMap"][sX(754)](kM);
        if (kO) {
          if (
            (kO[sX(3859)](),
            this[sX(3329)]["delete"](kM),
            kO["propertyId"])
          )
            try {
              this[sX(788)][sX(3989)][sX(874)](
                kO["propertyId"],
                false,
              );
            } catch {}
          this[sX(788)] instanceof gj &&
            kO instanceof dN &&
            kO["showHudIcon"] &&
            this[sX(788)][
              "statusIndicator"
            ][sX(4573)](kO["id"]);
        }
        this["saveState"]();
      }
    }
    [lI(1886)]() {
      const sY = lI;
      let kM = this["getAllSkills"]();
      for (let { id: kN, spawnChance: kO } of kM)
        this[sY(4320)](kN) &&
          Math[sY(2667)]() * 100 < kO &&
          this[sY(1791)](kN);
    }
    ["tryLearnSkill"](kM) {
      const sZ = lI;
      if (dK[sZ(6223)](kM)) {
        if (this[sZ(1786)](kM))
          this[sZ(788)][sZ(3989)] instanceof dE &&
            this[sZ(788)][sZ(3989)][sZ(3447)]({
              "translate": sZ(4494),
            });
        else
          return (
            this[sZ(5052)](kM),
            this[sZ(788)] instanceof gj &&
              this[sZ(788)][sZ(3989)][
                "sendMessage"
              ]({
                "rawtext": [
                  {
                    "translate": sZ(5935),
                    "with": {
                      "rawtext": [
                        {
                          "translate":
                            "skill." + kM,
                        },
                      ],
                    },
                  },
                ],
              }),
            this[sZ(5183)](kM)
          );
      }
    }
    [lI(5170)]() {
      const t0 = lI;
      for (let kM of this[
        "unlockedSkills"
      ])
        if (!this[t0(3329)][t0(6223)](kM["id"])) {
          let kN = dK["get"](kM["id"]);
          kN &&
            this[t0(3329)][t0(2561)](
              kM["id"],
              new kN(
                this["dbeEntity"],
                kM["id"],
                kM[t0(6345)],
                kM[t0(5556)],
              ),
            );
        }
    }
    ["saveState"]() {
      const t1 = lI;
      this["dbeEntity"]["data"][
        t1(2561)
      ](t1(5607), this[t1(4035)]);
    }
  };
bH["on"](lI(2918), ({ dbeEntity: kM }) => {
  const t2 = lI;
  if (!kM) return;
  let { skills: kN } = kM;
  kN[t2(5166)]();
  for (let kO of kN["getAllSkills"]())
    kO[t2(539)] && kN[t2(1697)](kO["id"]);
});
var dN = class extends dJ {
    ["skillData"];
    constructor(kM, kN, kO, kQ) {
      const t3 = lI;
      super(kM, kN, kO, kQ);
      let kR = dC[t3(1157)]((kS) => kS["id"] === this["id"]);
      if (!kR || kR[t3(6158)] !== "common")
        throw new Error(t3(587) + this["id"] + t3(641));
      this[t3(1434)] = kR;
    }
    get [lI(6296)]() {
      return this["skillData"][
        "auraProperties"
      ];
    }
    get [lI(4868)]() {
      const t4 = lI;
      return this[t4(410)]?.[t4(4868)] || {};
    }
    get [lI(6163)]() {
      const t5 = lI;
      return (
        this[t5(1434)][
          "colorPriority"
        ] ?? 0
      );
    }
    get [lI(5904)]() {
      const t6 = lI;
      return this[t6(3675)] || this[t6(1357)]["enabled"];
    }
    get ["isPassive"]() {
      const t7 = lI;
      return this[t7(1434)]["isPassive"];
    }
    get [lI(4478)]() {
      const t8 = lI;
      return this[t8(410)] && this[t8(410)][t8(4478)]
        ? this[t8(410)][t8(4478)]
        : this[t8(1434)][t8(4478)];
    }
    get [lI(4849)]() {
      const t9 = lI;
      return this["skillData"][t9(4849)] ?? false;
    }
  },
  dO = class extends dN {
    [lI(462)];
    constructor(kM, kN, kO) {
      const tb = lI;
      super(kM, kN, kO);
      let { cooldowns: kQ } = kM;
      if (
        ((this[tb(462)] =
          kQ[tb(634)](tb(911)) || kQ[tb(5634)](tb(911), 1000)),
        !(kM[tb(3989)] instanceof dz))
      ) {
        let { combatManager: kR } = kM;
        kR &&
          kR[tb(2853)](
            "rapid_movement",
            new dB(kM, kR),
          );
      }
    }
    async [lI(6249)](kM) {
      const tc = lI;
      if (
        (this[tc(646)](),
        await dA["waitTicks"](3),
        kM["isValid"])
      ) {
        let { location: kN } = kM,
          kO = this[tc(5692)](kM);
        this[tc(788)][tc(3989)][
          "tryTeleport"
        ](kO, {
          "checkForBlocks": true,
          "facingLocation": new l(
            kN["x"],
            kN["y"] - 0.5,
            kN["z"],
          ),
        }) &&
          (await dA[tc(3214)](3),
          this[tc(788)]["entity"][tc(1617)] &&
            this[tc(646)]());
      }
    }
    ["tryTeleportToLocation"](
      kM,
    ) {
      const te = lI;
      this[te(646)]();
      let kN = this["dbeEntity"][te(3989)][
        te(833)
      ](kM, {
        "checkForBlocks": true,
      });
      return (kN && dA[te(3012)](() => this[te(646)](), 3), kN);
    }
    [lI(4837)]() {
      const tf = lI;
      if (
        this[tf(788)] instanceof gj &&
        this[tf(462)][tf(2338)]() &&
        this["dbeEntity"][
          "player"
        ][tf(3472)]
      ) {
        let kM = this[tf(788)][tf(3989)][tf(965)]();
        for (let kN of kM) {
          let { distance: kO, entity: kQ } = kN;
          this[tf(1798)](kQ) &&
            (kO > 32 ||
              (this[tf(6249)](kQ),
              this[
                "rapidMovementCooldown"
              ][tf(3482)]()));
        }
      }
    }
    [lI(646)]() {
      const tg = lI;
      if (this[tg(788)][tg(3989)][tg(1617)]) {
        let { dimension: kM, location: kN } = this[tg(788)][tg(3989)];
        (kM[tg(3842)](tg(1676), kN),
          kM["playSound"](tg(3410), kN));
      }
    }
    [lI(5692)](kM) {
      const th = lI;
      let kN = kM[th(1473)]();
      kN["y"] = 0;
      let { dimension: kO, location: kQ } = kM,
        kR = k[th(2827)](kQ, k["scale"](kN, -2));
      for (let kS = 0; kS <= 2; kS++) {
        let kT = new l(kR["x"], kR["y"] + kS, kR["z"]);
        if (kO[th(3377)](kT)?.[th(1456)]) return kT;
      }
      return kR;
    }
    [lI(1798)](kM) {
      const tj = lI;
      return kM instanceof gj ? true : fy(kM)?.[tj(4377)] === true;
    }
  };
import { skills_data as dP } from "./data/skills_data.js";
import {
  InputPermissionCategory as dQ,
  system as dR,
} from "@minecraft/server";
import { system as dS } from "@minecraft/server";
var dT = class ly {
  constructor(kM) {
    const tk = lI;
    ((this[tk(3989)] = kM),
      ((this[tk(1715)] = bB(kM, tk(5374))),
      (this[
        "kiAttackProperties"
      ] = this["data"][tk(754)](tk(5019)))));
  }
  static [lI(4040)] = new WeakMap();
  ["data"];
  [lI(653)];
  static [lI(1008)](kM) {
    const tm = lI;
    this[tm(4040)]["has"](kM) &&
      this["instances"]["delete"](
        kM,
      );
  }
  static [lI(5816)](kM) {
    const tp = lI;
    if (kM["isValid"]) {
      if (!this[tp(4040)][tp(6223)](kM)) {
        let kN = new ly(kM);
        this[tp(4040)][tp(2561)](kM, kN);
      }
      return this[tp(4040)][tp(754)](kM);
    }
  }
  get ["attackSpeed"]() {
    const tq = lI;
    return (
      this[
        "kiAttackProperties"
      ][tq(2278)] ?? 1
    );
  }
  get ["baseDamage"]() {
    const tt = lI;
    return this[tt(653)][tt(1972)] ?? 1;
  }
  get [lI(568)]() {
    const tu = lI;
    return this[tu(653)][tu(568)] ?? 1;
  }
  get ["breaksBlocks"]() {
    const tv = lI;
    return this[tv(653)][tv(3807)] ?? true;
  }
  get [lI(3537)]() {
    const tw = lI;
    return this[tw(653)][tw(6158)] === tw(4859)
      ? (this[
          "kiAttackProperties"
        ][tw(3537)] ?? false)
      : false;
  }
  get [lI(2936)]() {
    const tx = lI;
    return this[tx(653)][tx(2936)];
  }
  get [lI(4226)]() {
    const ty = lI;
    return this[ty(653)][ty(4226)];
  }
  get [lI(4577)]() {
    const tz = lI;
    return this[tz(1972)] * this[tz(4890)];
  }
  get [lI(4890)]() {
    const tA = lI;
    return (
      this[
        "kiAttackProperties"
      ][tA(4890)] ?? 1
    );
  }
  get ["explosionPower"]() {
    const tB = lI;
    return this[
      "kiAttackProperties"
    ][tB(4337)];
  }
  get [lI(1726)]() {
    return !!(
      this["color0"] || this["color1"]
    );
  }
  get ["isMoving"]() {
    const tC = lI;
    return (
      k[tC(1974)](
        this[tC(3989)]["getVelocity"](),
      ) !== 0
    );
  }
  get ["owner"]() {
    const tD = lI;
    let kM = this[tD(3989)][tD(5583)](
      "minecraft:projectile",
    )?.[tD(2954)];
    return kM?.[tD(1617)] ? kM : void 0;
  }
  [lI(814)](kM) {
    const tE = lI;
    ((this[
      "kiAttackProperties"
    ][tE(2936)] = kM[tE(2936)]),
      (this[
        "kiAttackProperties"
      ][tE(4226)] = kM[tE(4226)]),
      this[tE(526)]());
  }
  ["setPowerPercent"](kM) {
    const tF = lI;
    ((this[tF(653)][tF(4890)] = (this[tF(3340)]() * kM) / 100),
      this[tF(526)]());
  }
  [lI(2666)](kM) {
    const tG = lI;
    ((this[tG(653)] = { ...kM }),
      this["saveProperties"](),
      this[tG(3989)]["setProperty"](
        "dbe:attack_type",
        this[tG(653)][tG(6158)],
      ),
      this[tG(3989)][tG(874)](
        "dbe:has_spiral",
        this[
          "kiAttackProperties"
        ]["hasSpiral"] ?? false,
      ),
      this[tG(3989)][tG(4074)](
        "dbe:become_" +
          this[tG(653)]["type"],
      ),
      kM["type"] === "beam" && this[tG(3405)]());
  }
  [lI(1618)](kM) {
    const tH = lI;
    let kN = i(Math["round"](kM), 1, 20);
    this[tH(3989)]["triggerEvent"](
      "dbe:scale_" + kN,
    );
  }
  ["calculateDamageMultiplier"]() {
    const tI = lI;
    if (this[tI(2954)]) {
      let kM = fy(this[tI(2954)]);
      if (kM) {
        let { attributes: kN } = kM,
          kO = kN[tI(1248)](tI(3512));
        if (kO) return kO[tI(4770)];
      }
    }
    return 1;
  }
  ["saveProperties"]() {
    const tJ = lI;
    (this[tJ(1715)][tJ(2561)](
      "properties",
      this[tJ(653)],
    ),
      this[tJ(3116)]());
  }
  [lI(3405)]() {
    const tK = lI;
    let kM = this["entity"][tK(1072)],
      { baseScale: kN } = this,
      kO = dS["runInterval"](() => {
        const tL = tK;
        if (!this[tL(3989)][tL(1617)]) {
          dS["clearRun"](kO);
          return;
        }
        if (this[tL(5471)]) {
          let kQ = k[tL(858)](
              this[tL(3989)]["location"],
              kM,
            ),
            kR = i(kQ / kN, 0, 128);
          this["entity"][tL(874)](tL(455), kR);
        }
      });
  }
  ["updateColors"]() {
    const tM = lI;
    let kM = (kQ) => i(Math["floor"](kQ * 255), 0, 255),
      { color0: kN, color1: kO } = this;
    if (kN) {
      let kQ = aH[tM(950)](kN);
      (this[tM(3989)][tM(874)](
        "dbe:color_1_r",
        kM(kQ[tM(5877)]),
      ),
        this["entity"][tM(874)](
          tM(1005),
          kM(kQ[tM(2685)]),
        ),
        this[tM(3989)][tM(874)](tM(3747), kM(kQ[tM(5277)])));
    }
    if (kO) {
      let kR = aH[tM(950)](kO);
      (this[tM(3989)][tM(874)](
        "dbe:color_2_r",
        kM(kR[tM(5877)]),
      ),
        this["entity"][tM(874)](
          tM(744),
          kM(kR["green"]),
        ),
        this[tM(3989)][tM(874)](tM(1476), kM(kR[tM(5277)])));
    }
  }
};
function dU(kM) {
  const tN = lI;
  return dT[tN(5816)](kM);
}
var dV = class {
    [lI(3302)](kM) {
      const tO = lI;
      let kN = dU(kM);
      if (!kN) return;
      let kO = this[tO(5798)](
        kM[tO(4138)],
        kM[tO(1072)],
        kN[tO(568)] * 2,
      );
      for (let kQ of kO)
        kN !== kQ &&
          kQ &&
          kN[tO(4577)] > kQ[tO(4577)] &&
          kQ[tO(3989)][tO(833)](kM["location"], {
            "keepVelocity": true,
          });
    }
    [lI(5798)](kM, kN, kO) {
      const tP = lI;
      let kQ = kM[tP(1024)]({
          "type": tP(2539),
          "location": kN,
          "maxDistance": kO,
        }),
        kR = [];
      for (let kS of kQ) {
        let kT = dU(kS);
        kT && kR[tP(4079)](kT);
      }
      return kR;
    }
  },
  dW = new dV(),
  dX = class extends dJ {
    [lI(1434)];
    [lI(5524)] = true;
    ["isLoadingAttack"] = false;
    ["kiAttackProperties"];
    constructor(kM, kN, kO) {
      const tQ = lI;
      super(kM, kN, kO);
      let kQ = dP[tQ(1157)]((kS) => kS["id"] === this["id"]);
      if (!kQ || kQ[tQ(6158)] !== tQ(5145))
        throw new Error(
          "Skill '" + this["id"] + tQ(641),
        );
      this[tQ(1434)] = kQ;
      let kR =
        this[tQ(1434)][tQ(6158)] === tQ(5145) &&
        this[tQ(1434)][tQ(653)];
      if (!kR) throw new Error(tQ(587) + this["id"] + tQ(4812));
      this[
        "kiAttackProperties"
      ] = JSON[tQ(3874)](JSON[tQ(2328)](kR));
    }
    get [lI(6396)]() {
      const tR = lI;
      return this[tR(1434)][tR(6396)] ?? false;
    }
    get ["chargeSpeed"]() {
      const tS = lI;
      return this[tS(653)][tS(5838)] ?? 1;
    }
    get [lI(2936)]() {
      const tT = lI;
      let { color0: kM } =
        this[
          "kiAttackProperties"
        ];
      return kM ?? this[tT(788)]["ki"][tT(6300)]();
    }
    get ["color1"]() {
      const tU = lI;
      let { color1: kM } = this[tU(653)];
      return kM ?? this[tU(788)]["ki"][tU(6300)]();
    }
    get [lI(4240)]() {
      const tV = lI;
      return this[tV(653)][tV(4240)] ?? false;
    }
    get [lI(5904)]() {
      return true;
    }
    get ["propertyIndex"]() {
      return this[
        "kiAttackProperties"
      ]["propertyIndex"];
    }
    ["getAttackOffset"]() {
      const tW = lI;
      let { location: kM } =
          this["dbeEntity"][tW(3989)],
        kN =
          this["dbeEntity"][tW(3989)][tW(1473)](),
        kO = this[tW(653)][tW(3757)] ?? [1, 1, 0],
        kQ = kO[0] * (this[tW(653)][tW(568)] ?? 1),
        kR = { "x": 0, "y": 1, "z": 0 },
        kS = {
          "x": kN["z"] * kR["y"] - kN["y"] * kR["z"],
          "y": kN["x"] * kR["z"] - kN["z"] * kR["x"],
          "z": kN["y"] * kR["x"] - kN["x"] * kR["y"],
        };
      return {
        "x":
          kM["x"] +
          kN["x"] * kQ +
          kR["x"] * kO[1] +
          kS["x"] * kO[2],
        "y":
          kM["y"] +
          kN["y"] * kQ +
          kR["y"] * kO[1] +
          kS["y"] * kO[2],
        "z":
          kM["z"] +
          kN["z"] * kQ +
          kR["z"] * kO[1] +
          kS["z"] * kO[2],
      };
    }
    [lI(6017)](kM) {
      const tX = lI;
      try {
        let kN = this[tX(788)][tX(3989)][
            "dimension"
          ][tX(5264)](
            "dbe:ki_attack",
            this[tX(5782)](),
          ),
          kO = kN["getComponent"](
            tX(5082),
          ),
          kQ = dU(kN);
        if (kQ && kO) {
          ((kO[tX(848)] = 0),
            (kO["airInertia"] = 1),
            (kO[tX(3508)] = 1),
            (kO[tX(2954)] = this[tX(788)][tX(3989)]),
            kQ[tX(2666)](this[tX(653)]),
            kQ["setPowerPercent"](
              kM,
            ),
            kQ[tX(1618)](kQ["baseScale"]),
            kQ["setColor"]({
              "color0": this["color0"],
              "color1": this[tX(4226)],
            }));
          let kR = this[
            "getAttackVelocity"
          ](this[tX(5206)](), kQ[tX(2431)]);
          kO[tX(4003)](kR);
        }
      } catch {}
    }
    [lI(2513)]() {
      const tY = lI;
      let { chargeBar: kM, ki: kN } = this[tY(788)];
      if (kN[tY(4191)] <= 0) return;
      let { startChargeSound: kO } =
          this[
            "kiAttackProperties"
          ],
        kQ = this[tY(788)] instanceof gj && this[tY(788)][tY(4538)];
      if (
        (this[tY(3275)](),
        this["dbeEntity"][tY(3989)][
          "setProperty"
        ](tY(1759), this[tY(5100)]),
        (this[tY(6064)] = true),
        this[tY(6396)] ||
          (this["dbeEntity"] instanceof gj
            ? cb[tY(621)](this[tY(788)]["entity"], {
                "id":
                  "charge_ki_attack",
                "permissionCategories":
                  [dQ[tY(1536)]],
              })
            : this[tY(788)][tY(3989)][
                "triggerEvent"
              ](tY(1272))),
        kO)
      ) {
        let { dimension: kR, location: kS } =
          this[tY(788)]["entity"];
        kR[tY(364)](kO, kS);
      }
      dR[tY(3012)](() => {
        const tZ = tY;
        if (!this["dbeEntity"][tZ(3989)][tZ(1617)])
          return;
        let { location: kT } = this[tZ(788)]["entity"],
          kV = 0;
        (kM[tZ(6280)](this["chargeSpeed"]),
          kM[tZ(5589)]((kW) => {
            const u0 = tZ;
            let { target: kY } = this[u0(788)],
              kZ =
                !(this[u0(788)] instanceof gj) &&
                Math["random"]() < 0.05 &&
                kW >= 50,
              l0 = kZ;
            (this["dbeEntity"] instanceof gj ||
              this["dbeEntity"][u0(3989)][
                u0(5443)
              ](kT, {
                "facingLocation":
                  kY?.[u0(1072)],
              }),
              this[
                "ignoreAttackBar"
              ] && kW >= 100
                ? (this[u0(2949)](kW), kN[u0(4380)](kV), kM[u0(3482)]())
                : (!this[
                    "isLoadingAttack"
                  ] ||
                    kZ) &&
                  ((l0 = true),
                  kW >= 50 &&
                    (kN[u0(4380)](kV),
                    this["useSkill"](kW))),
              kQ && kW < 100 && (kV = (this[u0(4745)] * kW) / 100),
              (l0 ||
                kN["currentValue"] - kV <=
                  0) &&
                (kM[u0(5231)](), this[u0(6070)]()));
          }));
      }, 2);
    }
    ["stopCharge"]() {
      const u1 = lI;
      ((this[u1(6064)] = false),
        dR[u1(3012)](
          () =>
            this["dbeEntity"][u1(3989)][u1(874)](
              u1(1759),
              0,
            ),
          5,
        ),
        this[u1(6396)] ||
          dR[u1(3012)](() => {
            const u2 = u1;
            this[
              "isLoadingAttack"
            ] ||
              (this["dbeEntity"] instanceof gj
                ? cb[
                    "unblockInputPermission"
                  ](this[u2(788)][u2(3989)], u2(2578))
                : this[u2(788)][u2(3989)][
                    "triggerEvent"
                  ](u2(996)));
          }, 10));
    }
    [lI(2949)](kM) {
      const u3 = lI;
      let { shootSound: kN } =
        this[
          "kiAttackProperties"
        ];
      (this[u3(788)]["entity"][u3(874)](u3(1759), -1),
        this[u3(6017)](kM),
        this[u3(4240)] &&
          dR["runTimeout"](
            () =>
              this[u3(788)][u3(3989)][u3(874)](
                u3(1759),
                this[u3(5100)],
              ),
            1,
          ),
        kN &&
          this[u3(788)][u3(3989)][u3(4138)][u3(364)](
            kN,
            this[u3(788)]["entity"][u3(1072)],
          ));
    }
    [lI(5206)]() {
      const u4 = lI;
      let { target: kM } = this[u4(788)];
      if (!(this[u4(788)] instanceof gj) && kM) {
        let kN = {
          "x": kM[u4(1072)]["x"],
          "y": kM[u4(1072)]["y"] + 1,
          "z": kM[u4(1072)]["z"],
        };
        return k[u4(3291)](
          k[u4(2827)](
            kN,
            this[
              "getAttackOffset"
            ](),
          ),
        );
      }
      return this[u4(788)][u4(3989)][u4(1473)]();
    }
    [lI(6036)](kM, kN) {
      return {
        "x": kM["x"] * kN,
        "y": kM["y"] * kN,
        "z": kM["z"] * kN,
      };
    }
    [lI(3275)]() {
      const u5 = lI;
      (this[u5(788)][u5(3647)][
        "setColorProperty"
      ](
        0,
        this[u5(2936)],
        "dbe:ki_attack_color",
      ),
        this["dbeEntity"][u5(3647)][u5(3928)](
          1,
          this[u5(4226)],
          u5(2216),
        ));
    }
  },
  dY = class extends dw {
    constructor(kM, kN) {
      const u6 = lI;
      (super(kM, kN), (this[u6(391)] = 5000), (this[u6(974)] = 0.5));
    }
    async [lI(4565)]() {
      const u7 = lI;
      if (
        !this[u7(5919)] ||
        this[u7(788)][u7(934)][u7(3987)][u7(5569)] ||
        this["dbeEntity"][u7(6064)]
      )
        return;
      let { distanceToTarget: kM } = this;
      if (kM > 48) return;
      if (
        (!!this[u7(5919)]["getProperty"](
          u7(1759),
        ) &&
          kM < 16) ||
        kM < 16
      ) {
        if (this["trySpread"]())
          await dy["waitTicks"](1);
        else return;
      }
      let { skills: kN } = this[u7(788)],
        kO = kN[u7(6008)](u7(5145)),
        kQ = Math[u7(5272)](
          Math["random"]() * kO[u7(1769)],
        ),
        kR = kO[kQ];
      kR instanceof dX && (this[u7(4860)](), kR[u7(2513)]());
    }
    [lI(6071)]() {
      const u8 = lI;
      if (!this[u8(5919)]) return false;
      let kM = this["dbeEntity"][u8(5607)][
          u8(5183)
        ](u8(911)),
        kN = 24,
        kO = {
          "x": aN[u8(2667)](-kN, kN),
          "y": 0,
          "z": aN[u8(2667)](-kN, kN),
        };
      if (kM instanceof dO) {
        let kQ = k[u8(1468)](this[u8(5919)][u8(1072)], kO);
        return kM[u8(3518)](kQ);
      }
      return false;
    }
  };
import { system as dZ } from "@minecraft/server";
var e0 = class extends dw {
    constructor(kM, kN) {
      super(kM, kN);
    }
    [lI(4565)]() {
      const u9 = lI;
      if (!this[u9(5919)] || this[u9(788)][u9(6064)]) return;
      let kM = this[u9(3989)][
          "getComponent"
        ]("minecraft:riding"),
        kN = this["target"][u9(3193)],
        { isFlying: kO } = this[u9(5784)];
      if (kM) {
        (kM[u9(2989)][u9(5526)](),
          this["startCooldown"]());
        return;
      }
      if (kN && kO && this[u9(3134)] < 16) {
        this[u9(3346)]();
        return;
      }
      if (!kN && !kO && this[u9(3134)] >= 16) {
        this[u9(1069)]();
        return;
      }
    }
    [lI(3346)]() {
      const ub = lI;
      (this[ub(3989)]["triggerEvent"](
        ub(486),
      ),
        this[ub(3989)]["dimension"][ub(364)](
          ub(1689),
          this[ub(3989)][ub(1072)],
        ),
        this[ub(4860)](),
        dZ[ub(5106)](() =>
          this["entity"][
            "clearVelocity"
          ](),
        ));
    }
    [lI(1069)]() {
      const uc = lI;
      (this[uc(3989)][uc(4074)](uc(4798)),
        this[uc(3989)]["dimension"][uc(364)](
          "common.bukujyutsu_up",
          this["entity"][uc(1072)],
        ),
        this[uc(4860)]());
    }
  },
  e1 = class extends dw {
    constructor(kM, kN) {
      const uf = lI;
      (super(kM, kN),
        (this[
          "cooldownDuration"
        ] = 6000),
        (this[uf(974)] = 0.4));
    }
    ["onTimedExecution"]() {
      const ug = lI;
      this[ug(5919)] &&
        this[
          "distanceToTarget"
        ] >= 4 &&
        this[ug(3134)] <= 15 &&
        (this[ug(3989)][ug(4074)](ug(6457)),
        this["startCooldown"]());
    }
  },
  e2 = class extends dw {
    constructor(kM, kN) {
      super(kM, kN);
    }
    ["onTimedExecution"]() {
      const uh = lI;
      if (
        !this[uh(5919)] ||
        this["dbeEntity"][uh(6064)] ||
        this["dbeEntity"][uh(934)][
          "currentTransformation"
        ][uh(5569)]
      )
        return;
      let { attributes: kM, transformations: kN } = this[uh(788)],
        kO = kN[uh(6303)](),
        kQ = kO[uh(1769)];
      if (kQ) {
        let kR = kO[uh(4550)](
          kN[
            "currentTransformation"
          ],
        );
        if (kQ - kR - 1 <= 0) return;
        let kS = fy(this[uh(5919)]);
        if (kS ? kM[uh(1570)] < kS[uh(6207)][uh(1570)] : false) {
          let kT = kO[uh(4550)](kN[uh(3987)]);
          (kO[Math[uh(501)](kQ - 1, kT + 1)][uh(4845)](),
            this[uh(4860)]());
        }
      }
    }
  },
  e3 = class {
    constructor(kM) {
      const uj = lI;
      this["dbeEntity"] = kM;
      try {
        (this[uj(788)]["entity"][uj(4074)](uj(996)),
          kM[uj(560)](() => {
            const uk = uj;
            this[uk(3183)]()[uk(3294)]((kN) => {
              const um = uk;
              !kN["isInCooldown"] &&
                Math["random"]() < kN[um(974)] &&
                kN[
                  "onTimedExecution"
                ]();
            });
          }, 20));
      } catch (kN) {
        console[uj(4245)](kN);
      }
    }
    static [lI(4040)] = new Set();
    [lI(2634)] = new Map();
    [lI(4497)] = null;
    [lI(3338)];
    get [lI(5721)]() {
      const up = lI;
      return !!this[up(788)][up(3989)][
        "getProperty"
      ](up(1412));
    }
    [lI(2853)](kM, kN) {
      const uq = lI;
      (this["behaviorsMap"]["set"](
        kM,
        kN,
      ),
        (this[uq(4497)] = null));
    }
    [lI(6111)](kM) {
      const uu = lI;
      return this[uu(2634)][uu(754)](kM);
    }
    [lI(3183)]() {
      const uv = lI;
      return (
        this[uv(4497)] ||
          (this[uv(4497)] = [...this[uv(2634)][uv(1264)]()][uv(4920)](
            (kM, kN) => kM[uv(4878)] - kN["priority"],
          )),
        this["cachedBehaviors"]
      );
    }
  };
import { system as e4 } from "@minecraft/server";
var e5 = class {
  constructor(kM, kN) {
    const uw = lI;
    ((this[uw(788)] = kM), (this[uw(6424)] = kN));
  }
  ["increaseCallbacks"] =
    new Set();
  [lI(4466)] = 1;
  ["barValue"] = 0;
  [lI(1291)] = false;
  get [lI(5514)]() {
    const ux = lI;
    return Math[ux(5272)](this[ux(4191)] / 2);
  }
  get [lI(4191)]() {
    const uy = lI;
    return Math[uy(5272)](this[uy(6218)]);
  }
  [lI(3482)]() {
    const uz = lI;
    this[uz(6218)] = 0;
  }
  [lI(5589)](kM) {
    const uA = lI;
    this[uA(4153)][uA(1468)](kM);
  }
  [lI(6280)](kM) {
    const uB = lI;
    if (this[uB(1291)]) return;
    ((this[uB(1291)] = true), kM && (this[uB(4466)] = kM));
    let kN = e4[uB(560)](() => {
      const uC = uB;
      if (
        !this[
          "increaseCallbacks"
        ][uC(2006)] ||
        !this[uC(788)][uC(3989)][uC(1617)]
      ) {
        e4[uC(1128)](kN);
        return;
      }
      (this[uC(4153)][uC(3294)]((kO) =>
        kO(this["barValue"]),
      ),
        this[uC(1291)] &&
          ((this["barValue"] = Math[uC(501)](
            this[uC(6218)] + this[uC(4466)],
            100,
          )),
          this["update"]()));
    });
  }
  [lI(5231)]() {
    const uD = lI;
    (this[uD(3482)](),
      (this[uD(1291)] = false),
      this[uD(4153)]["clear"](),
      this[uD(788)] instanceof gj &&
        this[uD(788)][uD(1045)][uD(2561)](
          this["barId"] + uD(6443),
        ));
  }
  ["update"]() {
    const uE = lI;
    this[uE(788)] instanceof gj &&
      this[uE(788)]["title"][uE(2561)](
        this[uE(6424)] + uE(6443),
        this[uE(5514)],
      );
  }
};
import { system as e6 } from "@minecraft/server";
var e7 = 20,
  e8 = 4,
  e9 = 5,
  eb = class {
    constructor(kM) {
      const uF = lI;
      ((this["dbeEntity"] = kM),
        kM[uF(560)](() => {
          const uG = uF;
          let { currentTick: kN } = e6;
          this[uG(3411)] < kN - e7 && this[uG(6422)]();
        }));
    }
    ["comboTickLock"] = false;
    ["lastComboTicks"] =
      e6[lI(5267)];
    [lI(3545)] = 0;
    ["lastDamageMultiplier"] = 1;
    [lI(6234)](kM) {
      const uH = lI;
      if (!this[uH(2771)]) {
        ((this[uH(2771)] = true),
          e6[uH(5106)](() => (this[uH(2771)] = false)),
          this[uH(1625)]());
        for (let kN of kM) kN?.[uH(1617)] && this[uH(3118)](kN);
      }
    }
    ["increaseMultiplier"]() {
      const uI = lI;
      let { currentTick: kM } = e6;
      (this[uI(3545)]++,
        (this[uI(1893)] = 1 + this[uI(3545)] / 2),
        (this[uI(3411)] = kM));
    }
    [lI(6422)]() {
      const uJ = lI;
      this[uJ(3545)] = 0;
    }
    [lI(1916)](kM, kN, kO) {
      const uK = lI;
      let kQ = kM[uK(5583)](uK(5749));
      (!kQ || !kQ[uK(5532)](uK(4010))) &&
        ((kO = kO ?? this[uK(788)][uK(3989)][uK(1473)]()),
        kM[uK(918)](
          { "x": kO["x"] * kN, "z": kO["z"] * kN },
          0.1,
        ));
    }
    async [lI(3118)](kM) {
      const uL = lI;
      let kN = fy(kM),
        { dimension: kO } = kM,
        kQ =
          kM["getHeadLocation"]();
      if (
        (this[uL(1533)](),
        kN &&
          kN["guard"][uL(2532)] &&
          kN["guard"][uL(6279)](
            this["dbeEntity"][uL(3989)],
          ),
        this[uL(3545)] >= e8)
      ) {
        let kR = this["dbeEntity"][uL(5607)][
          uL(5183)
        ](uL(911));
        (kR instanceof dO &&
          (await e6[uL(3214)](20),
          k["distance"](
            this[uL(788)][uL(3989)][uL(1072)],
            kM[uL(1072)],
          ) > 8 &&
            kR[
              "teleportToEntity"
            ](kM)),
          this[uL(1916)](kM, e9),
          this[uL(6422)]());
      }
      (kO[uL(3842)](
        "dbe:sword_impact_circle",
        kQ,
      ),
        kO[uL(3842)](uL(2867), kQ),
        aM[uL(2746)](
          this["dbeEntity"][uL(3989)],
          0.1,
          0.1,
        ));
    }
    ["playComboSoundEffects"]() {
      const uM = lI;
      let { dimension: kM, location: kN } = this[uM(788)][uM(3989)],
        kO = uM(6194);
      switch (this[uM(3545)]) {
        case 2:
          kO = uM(1209);
          break;
        case 3:
          kO = uM(5080);
          break;
        case 4:
          kO = uM(1166);
          break;
      }
      (kM[uM(364)](uM(430), kN), kM[uM(364)](kO, kN));
    }
  },
  ec = class {
    constructor(kM) {
      const uN = lI;
      ((this[uN(788)] = kM),
        (this[uN(4482)] = kM[uN(1715)]["get"](uN(4103)) ?? 0));
    }
    [lI(4482)];
    [lI(3949)]() {
      const uO = lI;
      return this[uO(4482)] < -25
        ? uO(3229)
        : this["alignmentValue"] >
            25
          ? uO(1215)
          : uO(2898);
    }
    [lI(1898)](kM) {
      const uP = lI;
      this[uP(655)](this[uP(4482)] + kM);
    }
    [lI(3164)](kM) {
      this["setAlignment"](
        this["alignmentValue"] - kM,
      );
    }
    [lI(655)](kM) {
      const uQ = lI;
      if (typeof kM != uQ(2055)) throw new TypeError(uQ(730));
      if (isNaN(kM)) throw new TypeError(uQ(3776));
      ((this[uQ(4482)] = i(kM, -100, 100)),
        this[uQ(788)]["data"]["set"](
          "alignment",
          this[uQ(4482)],
        ));
    }
  };
import { CONFIG as ef } from "./config/config.js";
import {
  Player as eg,
  system as eh,
} from "@minecraft/server";
var ej = class {
    constructor(kM, kN) {
      const uR = lI;
      ((this[uR(5602)] = kM),
        (this[uR(2707)] = kN),
        (this[uR(5770)] =
          this["dataManager"][uR(754)](kM)));
    }
    [lI(5770)];
    [lI(1983)] = true;
    get [lI(4191)]() {
      const uS = lI;
      return (
        this[uS(483)] !== void 0 &&
          this["value"] > this[uS(483)] &&
          this[uS(4820)](),
        this[uS(5770)] === void 0
          ? this["defaultValue"]
          : this["value"]
      );
    }
    get [lI(816)]() {
      const uT = lI;
      return this[uT(483)] ?? 0;
    }
    get ["id"]() {
      return this["valueId"];
    }
    get [lI(483)]() {}
    get [lI(5137)]() {}
    [lI(2293)](kM) {
      const uU = lI;
      this[uU(503)](this[uU(4191)] + kM);
    }
    [lI(4380)](kM) {
      const uV = lI;
      this["setCurrent"](this[uV(4191)] - kM);
    }
    [lI(4820)]() {
      const uW = lI;
      this[uW(483)] !== void 0 &&
        this["setCurrent"](this[uW(483)]);
    }
    [lI(503)](kM) {
      const uX = lI;
      if (typeof kM != uX(2055)) throw new TypeError(uX(730));
      if (isNaN(kM))
        throw new TypeError(
          "O valor fornecido n\u00e3o \u00e9 um n\u00famero v\u00e1lido.",
        );
      kM !== this[uX(5770)] &&
        (this[uX(1983)] && (kM = Math[uX(5272)](kM)),
        this[uX(483)] !== void 0 && kM > this[uX(483)]
          ? (this[uX(5770)] = this[uX(483)])
          : this["minValue"] !== void 0 &&
              kM < this[uX(5137)]
            ? (this["value"] = this[uX(5137)])
            : (this[uX(5770)] = kM),
        this[uX(2707)][uX(2561)](
          this["id"],
          this["value"],
        ),
        this[uX(5568)]());
    }
    [lI(5568)]() {}
  },
  ek = class extends ej {
    constructor(kM) {
      const uY = lI;
      (super(uY(2086), kM[uY(1715)]), (this[uY(788)] = kM));
    }
    [lI(3858)] = new Map();
    get [lI(1457)]() {
      const uZ = lI;
      return (this[uZ(4191)] * 100) / this[uZ(483)];
    }
    get ["maxValue"]() {
      const v0 = lI;
      let { stats: kM } =
        this["dbeEntity"][v0(6207)];
      return (
        kM["getStat"]("body")?.[v0(5770)] ||
        20
      );
    }
    get [lI(5137)]() {
      return 0;
    }
    [lI(3966)](kM, kN) {
      const v1 = lI;
      if (
        this[v1(788)] instanceof gj &&
        !this["dbeEntity"][
          "isInActiveMode"
        ]
      )
        return 0;
      let kO = Math[v1(5272)](kM - this[v1(5643)](kM)),
        kQ = this[v1(4191)] - kO;
      if ((kN && this[v1(4014)](), kN instanceof eg)) {
        let kR = this[v1(3858)]["get"](kN) ?? 0;
        this[v1(3858)][v1(2561)](kN, kR + 1);
      }
      if (kQ <= 0) {
        let kS = kN?.[v1(1617)],
          kT = kS ? fy(kN) : void 0,
          kV =
            this[v1(788)] instanceof gj &&
            kT?.[v1(5607)][v1(4165)](v1(5281)),
          kW = kS && fy(kN)?.[v1(1933)];
        ((kV || kW) &&
          ((kQ = 1),
          eh[v1(5106)](() => {
            const v2 = v1;
            (this["dbeEntity"] instanceof gj &&
              this[v2(788)][v2(6309)](),
              kW &&
                kN[v2(1617)] &&
                (kN[v2(4138)][v2(364)](v2(4750), kN[v2(1072)]),
                kN[v2(5526)]()));
          })),
          kV || this[v1(3848)]());
      }
      this[v1(503)](kQ);
    }
    [lI(5643)](kM) {
      const v3 = lI;
      let {
          attributes: kN,
          ki: kO,
          masteries: kQ,
          skills: kR,
        } = this[v3(788)],
        kS = kR[v3(6289)]();
      for (let kV of kS)
        kV[v3(5904)] &&
          (kV[v3(6239)] === v3(5098) &&
            (kO[v3(4191)] >= kV[v3(4745)]
              ? kO[v3(4380)](kV[v3(4745)])
              : kV[v3(3859)]()),
          kV[v3(5614)] &&
            kV["masteryOptions"][
              v3(4696)
            ] === v3(5098) &&
            (kQ["getMastery"](kV["id"])?.[
              v3(4411)
            ](1),
            kN["updateStats"]()));
      let kT = kN[v3(1121)][v3(1856)](v3(4299))?.[v3(5770)] || 1;
      return kM - kM / kT;
    }
    ["onValueChanged"]() {
      const v4 = lI;
      this[v4(1256)]();
    }
    [lI(2780)](kM) {
      const v5 = lI;
      let kN =
          this[v5(788)][v5(6207)]["stats"][v5(1856)](
            "regen_rate",
          )?.[v5(5770)] ?? 1,
        kO =
          Math[v5(3506)](
            1,
            (this["maxValue"] * kM) / 100,
          ) * kN;
      this[v5(2293)](kO);
    }
    [lI(1188)]() {
      const v6 = lI;
      this["currentValue"] <
        this[v6(483)] &&
        !this[v6(788)][v6(6207)][v6(4340)][
          "hasModifier"
        ](v6(4634)) &&
        this[v6(2780)](2);
    }
    [lI(1256)]() {
      const v7 = lI;
      if (this[v7(788)] instanceof gj) {
        let kM = Math["floor"](
            this["currentValue"],
          ),
          kN = Math[v7(5272)](this["maxValue"]),
          kO = Math[v7(5272)]((kM * 50) / kN);
        (this["dbeEntity"][v7(1045)][
          "updateSubtitle"
        ](
          v7(5325),
          "\u00a7r" +
            kM +
            "/" +
            kN +
            v7(2099) +
            aN[v7(5328)](this[v7(788)][v7(6207)][v7(1570)]),
        ),
          this[v7(788)][v7(1045)][v7(2561)](v7(2977), kO));
      }
    }
    [lI(3848)]() {
      const v8 = lI;
      (this[v8(3858)][v8(3294)]((kM, kN) => {
        const v9 = v8;
        if (kN[v9(1617)]) {
          let { zLevel: kO } = gk(kN),
            kQ = Math[v9(5272)](
              Math["min"](kM, this[v9(483)]) *
                ef[
                  "REWARD_MODIFIERS"
                ][v9(1681)],
            );
          kO[v9(755)](kQ);
        }
      }),
        this[v8(3858)][v8(2772)]());
    }
    [lI(4014)]() {
      const vb = lI;
      if (this[vb(788)] instanceof gj) {
        let {
            masteries: kM,
            skills: kN,
            transformations: kO,
          } = this[vb(788)],
          kQ = kM["getMastery"](
            kO[vb(3987)]["id"],
          );
        if (
          kQ &&
          !kN["isSkillActive"](
            "kaioken",
          )
        ) {
          let kR = kQ[vb(3222)] + ef[vb(948)][vb(1294)];
          kQ[vb(5316)](kR);
        }
      }
    }
  };
import { ki_colors_data as ep } from "./data/ki_colors_data.js";
import { system as eq } from "@minecraft/server";
import { CONFIG as eu } from "./config/config.js";
var ev = class extends dN {
    ["skillState"];
    constructor(kM, kN, kO, kQ) {
      (super(kM, kN, kO, kQ),
        (this["skillState"] = {
          "currentIndex": 0,
          "enabled": false,
          ...kO,
        }));
    }
    get [lI(5904)]() {
      const vc = lI;
      return (
        this[vc(1357)]["currentIndex"] >
        0
      );
    }
    get ["currentMultiplier"]() {
      const vf = lI;
      return eu[vf(2251)][
        this["skillState"][vf(3608)] - 1
      ];
    }
    [lI(3859)]() {
      const vg = lI;
      ((this["skillState"][vg(3608)] = 0),
        this["updateState"]());
    }
    [lI(1925)]() {
      const vh = lI;
      return this[vh(5904)]
        ? {
            "translate": vh(4383),
            "with": ["" + this[vh(1358)]],
          }
        : {
            "rawtext": [
              {
                "translate":
                  vh(5470) + this["id"],
              },
              { "text": " " },
              { "translate": vh(4111) },
            ],
          };
    }
    [lI(1625)]() {
      const vj = lI;
      ((this[vj(1357)][vj(3608)] =
        ++this[vj(1357)][vj(3608)] %
        (Math[vj(501)](
          eu["KAIOKEN_TIMES"][vj(1769)],
          this[vj(624)] + 1,
        ) +
          1)),
        this["skillState"][vj(3608)] > 0
          ? (this[vj(788)][vj(3989)][vj(4138)][vj(3842)](
              "dbe:kaioken_sphere",
              this["dbeEntity"][
                "entity"
              ][vj(1072)],
            ),
            this[vj(3788)]())
          : this[vj(3859)](),
        this[vj(788)] instanceof gj &&
          this[vj(788)][vj(6460)][
            "sendMessage"
          ]([{ "text": "\u00a76" }, this[vj(1925)]()]));
    }
    ["updateState"]() {
      const vk = lI;
      (this[vk(3594)] &&
        this[vk(788)] instanceof gj &&
        this[vk(788)][vk(6460)][
          "setProperty"
        ](this[vk(3594)], this[vk(5904)]),
        this[vk(5904)]
          ? this[vk(788)][vk(6207)][vk(4340)][vk(3181)](vk(4634))
          : this[vk(788)][vk(6207)][vk(4340)][vk(1262)](vk(4634)),
        this[vk(2067)]());
    }
  },
  ew = class extends ej {
    constructor(kM) {
      const vp = lI;
      (super("ki", kM[vp(1715)]),
        (this[vp(788)] = kM),
        ((this[
          "currentAuraProperties"
        ] = kM[vp(1715)][vp(754)](vp(5811)) || void 0),
        this[vp(1514)](),
        this[vp(5406)]()));
    }
    [lI(1888)];
    get [lI(2588)]() {
      const vq = lI;
      return this[vq(788)] instanceof gj &&
        this["dbeEntity"][vq(6460)][vq(5875)]
        ? true
        : this[vq(788)][vq(5607)][vq(4165)](vq(2311));
    }
    get ["defaultKiColor"]() {
      const vu = lI;
      return this[vu(788)][vu(3647)][vu(6324)]("ki");
    }
    get [lI(1642)]() {
      const vv = lI;
      return (this[vv(4191)] * 100) / this[vv(483)];
    }
    get [lI(483)]() {
      const vw = lI;
      let { stats: kM } =
        this[vw(788)]["attributes"];
      return (
        kM["getStat"](vw(2362))?.[vw(5770)] ?? 100
      );
    }
    get [lI(5137)]() {
      return 0;
    }
    [lI(2699)]() {
      const vx = lI;
      let kM = this[vx(788)]["skills"]
          [vx(6008)](vx(6143))
          [vx(3166)](({ isEnabled: kO }) => kO),
        kN;
      for (let { auraProperties: kO, id: kQ } of kM)
        if (kO) {
          if (
            kQ === "legendary" &&
            this[vx(1888)]
          ) {
            let { currentTransformation: kR } = this[vx(788)][vx(934)];
            if (!(kR[vx(6296)]?.[vx(5983)] ?? false)) continue;
          }
          kN = kO;
          break;
        }
      return (
        kN ||
        this[
          "currentAuraProperties"
        ]
      );
    }
    ["getCurrentKiColor"]() {
      const vy = lI;
      return this[vy(2699)]()?.[vy(1589)] ?? this[vy(1453)]();
    }
    [lI(1453)]() {
      const vz = lI;
      return this[vz(3133)] ?? ep["blue"];
    }
    [lI(5568)]() {
      const vA = lI;
      (this[vA(1256)](),
        this["currentValue"] <= 0 &&
          this[vA(4872)]());
    }
    ["setCurrentAura"](kM) {
      const vB = lI;
      if (
        (kM
          ? this[vB(788)][vB(1715)][vB(2561)](vB(5811), kM)
          : this[vB(788)][vB(1715)][vB(1140)](vB(5811)),
        this[vB(788)] instanceof gj)
      ) {
        let kN = kM?.["soundIndex"],
          kO = kM?.[vB(6158)];
        (this[vB(788)]["player"][
          "setProperty"
        ](vB(1516), kN || 0),
          this[vB(788)][vB(6460)][
            "setProperty"
          ](
            "dbe:aura_type",
            kO || "normal",
          ));
      }
      ((this[vB(1888)] = kM), this[vB(1514)]());
    }
    [lI(5837)](kM) {
      const vC = lI;
      (this[vC(788)][vC(3647)][vC(5647)]("ki", kM),
        this["updateAuraColor"]());
    }
    [lI(1514)]() {
      const vD = lI;
      eq[vD(5106)](() => {
        const vE = vD;
        let kM = this[vE(6300)]();
        this["dbeEntity"][
          "colors"
        ]["setColorProperty"](
          0,
          kM,
        );
      });
    }
    [lI(1256)]() {
      const vF = lI;
      if (this[vF(788)] instanceof gj) {
        let kM = Math[vF(5272)](this[vF(4191)]),
          kN = Math[vF(5272)](this[vF(483)]),
          kO = Math[vF(5272)]((kM * 50) / kN),
          kQ =
            this[vF(2699)]()?.["kiBarColor"] ||
            vF(5277);
        (this["dbeEntity"][vF(1045)][vF(3450)](
          vF(1368),
          "\u00a7r" + kM + "/" + kN,
        ),
          this[vF(788)][vF(1045)][vF(2561)](vF(1868), kO),
          this[vF(788)][vF(1045)][vF(2561)](
            "ki_bar_color",
            kQ,
          ));
      }
    }
    [lI(4378)]() {
      const vG = lI;
      let kM = this[vG(788)][vG(5607)][vG(5183)](
        "kaioken",
      );
      if (kM instanceof ev && kM[vG(5904)]) {
        let { health: kN } = this[vG(788)],
          { currentMultiplier: kO } = kM;
        kN[vG(3966)](kO);
      }
    }
    [lI(6025)]() {
      const vH = lI;
      if (this[vH(4191)]) {
        let kM = this["dbeEntity"][vH(6207)][
          vH(1121)
        ][vH(1856)](vH(3104));
        if (kM) {
          let kN = kM["value"];
          kN && this[vH(4380)](kN);
        }
      }
    }
    [lI(5406)]() {
      const vI = lI;
      let kM = this[vI(788)];
      kM instanceof gj &&
        kM[vI(560)](() => {
          const vJ = vI;
          if (!kM[vJ(2908)]) {
            if (
              Math[vJ(2667)]() < 0.25 &&
              this[vJ(2588)] &&
              kM[vJ(934)][
                "currentTransformation"
              ][vJ(6296)]?.["sparks"]
            ) {
              let { dimension: kN, location: kO } =
                kM["player"];
              (kN[vJ(3842)](vJ(1929), kO),
                kN[vJ(364)](vJ(6216), kO, {
                  "volume": 0.15,
                }));
            }
            if (kM[vJ(6460)][vJ(5875)]) {
              let kQ = Math[vJ(3506)](this[vJ(483)] / 25, 1);
              this[vJ(2293)](kQ);
            }
            kM[vJ(4538)] && (this[vJ(4378)](), this[vJ(6025)]());
          }
        }, 5);
    }
    [lI(4872)]() {
      const vK = lI;
      let { skills: kM, transformations: kN } = this[vK(788)];
      kN[vK(2529)]() && kN["untransform"]();
      for (let kO of kM[vK(6289)]())
        kO[vK(5904)] &&
          kO[vK(4745)] > 0 &&
          kO["disable"]();
    }
  };
import { CONFIG as ex } from "./config/config.js";
var ey = class extends ej {
  constructor(kM) {
    const vL = lI;
    (super(vL(827), kM[vL(1715)]),
      (this[vL(788)] = kM),
      ((this["cooldown"] =
        kM["cooldowns"][vL(634)](
          "stamina",
        ) || kM[vL(728)][vL(5634)](vL(827), ex[vL(4057)][vL(5013)])),
      ex[vL(4057)][vL(4208)] &&
        kM[vL(560)](() => {
          const vM = vL;
          this[vM(4414)] ||
            this[
              "restoreStaminaByPercent"
            ](2);
        }, 2)));
  }
  [lI(4540)];
  get [lI(4414)]() {
    const vN = lI;
    return !this[vN(4540)][vN(2338)]();
  }
  get [lI(483)]() {
    const vO = lI;
    let { stats: kM } =
      this["dbeEntity"][vO(6207)];
    return kM["getStat"](vO(827))?.[vO(5770)] ?? 0;
  }
  get [lI(5137)]() {
    return 0;
  }
  get [lI(5341)]() {
    const vP = lI;
    return (this[vP(4191)] * 100) / this[vP(483)];
  }
  [lI(5568)]() {
    const vQ = lI;
    this[vQ(1256)]();
  }
  [lI(4380)](kM) {
    const vR = lI;
    (this[vR(788)] instanceof gj && !this[vR(788)][vR(4538)]) ||
      !ex["STAMINA"][vR(4208)] ||
      this[vR(788)][vR(1673)] ||
      (this[vR(503)](this[vR(4191)] - kM),
      this[vR(788)][vR(728)][vR(5634)](
        vR(827),
        ex[vR(4057)][vR(5013)],
      ));
  }
  ["restoreStaminaByPercent"](
    kM,
  ) {
    const vS = lI;
    let kN = this[vS(483)] * (kM / 100);
    this["addCurrent"](kN);
  }
  [lI(1256)]() {
    const vT = lI;
    if (this["dbeEntity"] instanceof gj) {
      let kM = Math["floor"](
        (this[vT(4191)] * 50) / this[vT(483)],
      );
      this[vT(788)][vT(1045)][vT(2561)](vT(5825), kM);
    }
  }
};
import { system as ez } from "@minecraft/server";
import { races_data as eA } from "./data/races_data.js";
import { global_transformations_data as eB } from "./data/global_transformations_data.js";
import {
  EquipmentSlot as eC,
  system as eD,
} from "@minecraft/server";
import {
  EntityDamageCause as eE,
  system as eF,
} from "@minecraft/server";
var eG = class extends dN {
    [lI(1357)];
    constructor(kM, kN, kO, kQ) {
      (super(kM, kN, kO, kQ),
        (this["skillState"] = {
          "enabled": false,
          "isComplete": false,
          ...kO,
        }));
    }
    ["disable"]() {
      const vU = lI;
      ((this[vU(1357)][vU(4764)] = false),
        (this["skillState"][vU(3290)] = false),
        this[vU(3788)]());
    }
    [lI(1651)]() {
      const vV = lI;
      if (this["dbeEntity"] instanceof gj) {
        let { concentrationBar: kM } = this[vV(788)];
        (kM[vV(6280)](1),
          kM["onIncrease"]((kN) => {
            const vW = vV;
            let kO =
              this[vW(788)]["entity"][
                "getVelocity"
              ]();
            (k[vW(1974)](kO) && kM[vW(5231)](),
              kN >= 100 &&
                ((this[vW(1357)][vW(4764)] = true),
                (this[vW(1357)]["isComplete"] =
                  this[vW(5556)] === 2),
                this["updateState"](),
                kM[vW(5231)]()));
          }));
      }
    }
    [lI(3788)]() {
      const vX = lI;
      (this[vX(788)][vX(3989)][
        "setProperty"
      ](
        "dbe:ultra_instinct",
        this[vX(1357)]["enabled"]
          ? this[vX(1357)][vX(3290)]
            ? 2
            : 1
          : 0,
      ),
        this[vX(2067)]());
    }
  },
  eH = class {
    constructor(kM, kN) {
      const vY = lI;
      ((this[vY(788)] = kM),
        (this[vY(622)] = kN),
        this[vY(383)] ||
          this["dbeEntity"][
            "masteries"
          ][vY(6012)](this["id"]));
    }
    get [lI(6296)]() {
      const vZ = lI;
      return this[
        "transformationData"
      ][vZ(6296)];
    }
    get [lI(5289)]() {
      const w0 = lI;
      return this[w0(622)][w0(5289)] ?? w0(3603);
    }
    get [lI(4868)]() {
      const w1 = lI;
      return this[w1(622)][w1(4868)] ?? {};
    }
    get [lI(6149)]() {
      const w2 = lI;
      return cv[w2(1223)](
        this["requirements"],
        this[w2(788)],
      );
    }
    get [lI(4253)]() {
      const w3 = lI;
      return (
        this[
          "transformationData"
        ][w3(4253)] ?? true
      );
    }
    get [lI(383)]() {
      return this["id"] === "base";
    }
    get [lI(5569)]() {
      const w4 = lI;
      return this[w4(811)][w4(1544)](w4(5058));
    }
    get ["id"]() {
      const w5 = lI;
      return this[w5(622)]["id"];
    }
    get [lI(4745)]() {
      const w6 = lI;
      return this[w6(622)][w6(4745)] ?? 1;
    }
    get [lI(4478)]() {
      const w7 = lI;
      return (
        this[
          "transformationData"
        ][w7(4478)] ?? {}
      );
    }
    get [lI(2635)]() {
      const w8 = lI;
      return (
        this[
          "transformationData"
        ][w8(2635)] ?? {}
      );
    }
    get [lI(4849)]() {
      const w9 = lI;
      return (
        this[
          "transformationData"
        ][w9(4849)] ?? false
      );
    }
    get [lI(811)]() {
      const wb = lI;
      return this[wb(622)][wb(811)] || [];
    }
    [lI(533)]() {
      const wc = lI;
      let { transformations: kM, skills: kN, attributes: kO } = this[wc(788)],
        { currentTransformation: kQ } = kM;
      if (
        (this["dbeEntity"] instanceof gj &&
          (this[wc(788)]["player"][wc(874)](
            wc(1996),
            this[wc(5289)],
          ),
          kQ[wc(4849)] &&
            this[wc(788)][wc(571)][wc(4573)](kQ["id"])),
        this[wc(5569)])
      ) {
        let kS = kN[wc(5183)](wc(5188));
        kS instanceof eG && kS[wc(3859)]();
      }
      let kR =
        kM[
          "getTransformationOrder"
        ](this);
      (kM[wc(3130)](kR),
        kO["updateStats"](),
        this[wc(788)][wc(3647)][
          "updateColorOverrides"
        ](),
        this[wc(4203)]());
    }
    ["transform"]() {
      const wf = lI;
      if (this[wf(788)] instanceof gj) {
        let { isFused: kM, transformations: kN } = this[wf(788)],
          { currentTransformation: kO } = kN;
        if (
          ((this[wf(788)][wf(4253)] = !kM && this[wf(4253)]),
          kO[wf(5569)])
        ) {
          let { camera: kQ } = this[wf(788)][wf(6460)];
          eF["run"](() => kQ["clear"]());
        }
      }
      (this[
        "applyTransformation"
      ](),
        this[
          "applyTransformationEffects"
        ]());
    }
    ["applyTransformationEffects"]() {
      const wg = lI;
      let { dimension: kM, location: kN } = this[wg(788)][wg(3989)];
      this[wg(383)]
        ? kM[wg(364)](wg(6433), kN)
        : (kM[wg(364)](
            "common.transform",
            kN,
          ),
          this[wg(788)][wg(3989)][wg(5939)](wg(1125)),
          this[wg(788)] instanceof gj &&
            this[wg(788)][wg(6460)][wg(4705)](
              "camerashake add @s 0.1 0.4 rotational",
            ));
    }
    ["updateAura"]() {
      const wh = lI;
      let { ki: kM } = this[wh(788)];
      this[wh(383)]
        ? kM[wh(3863)](void 0)
        : kM[wh(3863)](this[wh(6296)]);
    }
  };
function eI(kM) {
  const wj = lI;
  let { combo: kN, entity: kO } = kM,
    kQ =
      kO["getViewDirection"](),
    kR = k["add"](kO[wj(1072)], kQ),
    kS = {
      "x": 0,
      "y": kO["getAABB"]()[wj(3883)]["y"],
      "z": 0,
    },
    kT = k["add"](kR, kS),
    kV = b5[wj(487)](kO[wj(4138)], kT, 2 * kS["y"], 1, {
      "damagingEntity": kO,
      "cause":
        eE["entityAttack"],
    });
  kN[wj(6234)](kV);
}
function eJ(kM) {
  const wk = lI;
  let kN = [];
  for (let kO of kM) {
    if (typeof kO != wk(3205)) {
      kN[wk(4079)](kO);
      continue;
    }
    let kQ = eB[wk(1157)]((kR) => kR["id"] === kO);
    kQ && kN[wk(4079)](kQ);
  }
  return kN;
}
var eK = class {
  constructor(kM, kN) {
    const wm = lI;
    ((this[wm(788)] = kM),
      (this[wm(1574)] = kN),
      (this[wm(4294)] =
        Number(
          this[wm(788)]["entity"][wm(4289)](wm(3470)),
        ) || 0));
  }
  [lI(1195)] = new Map();
  [lI(5087)] = new Set();
  [lI(5358)] = new Set();
  ["currentTransformationIndex"] = 0;
  [lI(919)] = lI(5839);
  get [lI(3987)]() {
    const wp = lI;
    return this[wp(4117)](this[wp(4294)]);
  }
  get ["selectedTransformation"]() {
    const wq = lI;
    return this[wq(5934)](this[wq(919)]) ?? this[wq(3987)];
  }
  get ["transformationsData"]() {
    const wu = lI;
    let { race: kM } = this[wu(788)],
      kN = kM?.[wu(1707)] || [],
      kO = this[wu(1574)]?.[wu(934)] || [],
      kQ = [...kN, ...kO];
    return eJ(kQ);
  }
  ["checkCurrentTransformation"]() {
    const wv = lI;
    let { transformations: kM } = this["dbeEntity"],
      { currentTransformation: kN } = kM;
    kN[wv(5569)] && this[wv(1534)]();
  }
  [lI(4981)]() {
    const ww = lI;
    (this[ww(1195)]["clear"](),
      this[ww(5087)][ww(2772)](),
      this[
        "unlockedTransformationIds"
      ][ww(2772)](),
      this["dbeEntity"][ww(1715)][
        "delete"
      ](ww(3509)),
      this[ww(5711)](),
      this[ww(4331)]()[ww(533)]());
  }
  [lI(5421)]() {
    const wx = lI;
    return [...this[wx(1195)]["values"]()];
  }
  [lI(6303)]() {
    const wy = lI;
    return this[
      "getAllTransformations"
    ]()["filter"](({ id: kM }) =>
      this[wy(5087)][wy(6223)](kM),
    );
  }
  [lI(4331)]() {
    const wz = lI;
    return this[wz(5934)](wz(5839)) ?? this[wz(2781)]();
  }
  ["getTransformationById"](
    kM,
  ) {
    const wA = lI;
    return this[wA(1195)]["get"](kM);
  }
  [lI(4117)](kM) {
    const wB = lI;
    let kN = this[wB(5421)](),
      kO = i(kM, 0, kN[wB(1769)] - 1);
    return kN[kO] ?? this[wB(4331)]();
  }
  [lI(2168)](kM) {
    const wC = lI;
    return this[wC(5421)]()[wC(4550)](kM);
  }
  [lI(1003)]() {
    const wD = lI;
    return this[
      "transformationsData"
    ][wD(3166)]((kM) => {
      const wE = wD;
      if (this[wE(4585)](kM["id"])) return false;
      let kN = kM[wE(2635)];
      return !kN ||
        !kN[wE(2464)] ||
        (this[wE(788)] instanceof gj &&
          this["dbeEntity"][wE(2464)][wE(1840)] >=
            kN[wE(2464)])
        ? false
        : cv["check"](
            { ...kN, "zLevel": 0 },
            this["dbeEntity"],
          );
    });
  }
  [lI(4585)](kM) {
    const wF = lI;
    let kN = this[wF(5934)](kM);
    return kN ? kN[wF(6149)] : false;
  }
  ["isTransformed"]() {
    return !this[
      "currentTransformation"
    ]["isBase"];
  }
  ["setAvailableTransformations"](
    kM,
  ) {
    const wG = lI;
    this[
      "availableTransformationIds"
    ][wG(2772)]();
    for (let kN of kM) this[wG(5087)][wG(1468)](kN);
  }
  [lI(3130)](kM) {
    const wH = lI;
    try {
      ((this[
        "currentTransformationIndex"
      ] = kM),
        this[wH(788)]["entity"][
          "setProperty"
        ](
          "dbe:transformation",
          this[
            "currentTransformationIndex"
          ],
        ));
    } catch {}
  }
  [lI(3004)]() {
    const wI = lI;
    if ((this[wI(5711)](), this[wI(788)] instanceof gj)) {
      let { dbeEntity: kM } = this;
      kM[wI(560)](() => {
        const wJ = wI;
        if (kM[wJ(2908)]) return;
        let kN =
          aM[wJ(2607)](
            kM[wJ(6460)],
            eC["Mainhand"],
          )?.[wJ(4944)] === wJ(845);
        (this[
          "checkCurrentTransformation"
        ](),
          kM[wJ(6460)][wJ(5875)] && kN && this[wJ(4265)]());
      });
    }
  }
  [lI(5954)]() {
    const wK = lI;
    let kM = this[wK(4331)]();
    this[
      "currentTransformation"
    ] !== kM && kM[wK(4845)]();
  }
  [lI(1499)]() {
    const wL = lI;
    if (
      !(
        this[wL(788)] instanceof gj &&
        !this[wL(788)][
          "hasInitialized"
        ]
      )
    )
      for (let kM of this[wL(5421)]()) {
        let kN = this[wL(4585)](kM["id"]),
          kO = this[wL(5087)][wL(6223)](kM["id"]);
        (kN &&
          !kO &&
          (this[wL(5087)][wL(1468)](kM["id"]),
          !kM["isBase"] &&
            !this[wL(5358)][wL(6223)](kM["id"]) &&
            (this[wL(3007)](kM["id"]),
            bH["dispatch"](wL(6270), {
              "dbeEntity": this[wL(788)],
              "transformation": kM,
            }))),
          !kN &&
            kO &&
            (this[
              "availableTransformationIds"
            ][wL(1140)](kM["id"]),
            kM === this[wL(3987)] && this[wL(5954)]()));
      }
  }
  [lI(5728)](kM) {
    const wM = lI;
    if (!this[wM(1195)][wM(6223)](kM["id"])) {
      let kN = new eH(this[wM(788)], kM);
      this[wM(1195)]["set"](kM["id"], kN);
    }
  }
  [lI(2781)]() {
    const wN = lI;
    return (
      this[wN(1195)][wN(6223)]("base") ||
        this[wN(5728)]({
          "id": wN(5839),
          "kiDrain": 0,
        }),
      this[wN(1195)][wN(754)](wN(5839))
    );
  }
  [lI(6325)]() {
    const wO = lI;
    if (
      this[wO(788)][wO(934)][
        "selectedTransformation"
      ]["isOozaru"]
    ) {
      let { dimension: kM, location: kN } =
        this["dbeEntity"][
          "entity"
        ];
      (kM[wO(364)](
        "common.looking_full_moon",
        kN,
      ),
        aM["applyCameraShake"](
          this[wO(788)][wO(3989)],
          0.2,
          1,
        ));
    }
  }
  ["initializeTransformations"]() {
    const wP = lI;
    let kM = this[wP(788)][wP(1715)][wP(754)](wP(3509)) ?? [];
    ((this[wP(5358)] = new Set(kM)), this[wP(2781)]());
    for (let kN of this[wP(1707)]) this[wP(5728)](kN);
    this[
      "selectedTransformationId"
    ] = this[wP(3987)]["id"];
  }
  [lI(3007)](kM) {
    const wQ = lI;
    if (!(this[wQ(788)] instanceof gj)) return;
    let { player: kN, race: kO } = this["dbeEntity"];
    (this[
      "unlockedTransformationIds"
    ][wQ(1468)](kM),
      this[wQ(788)][wQ(1715)]["set"](
        "unlocked_transformation_ids",
        [...this[wQ(5358)]],
      ),
      eD[wQ(5106)](() => {
        const wR = wQ;
        kN[wR(3447)]({
          "rawtext": [
            {
              "translate": wR(3487),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      kO["id"] + wR(5931) + kM,
                  },
                ],
              },
            },
          ],
        });
      }));
  }
  [lI(1534)]() {
    const wS = lI;
    this["dbeEntity"] instanceof gj &&
      this[wS(788)][wS(6460)][wS(4705)](wS(2694));
  }
  async [lI(4265)]() {
    const wT = lI;
    let { concentrationBar: kM, ki: kN } = this[wT(788)],
      { currentTransformation: kO, selectedTransformation: kQ } = this;
    if (
      !kM["isLoading"] &&
      kO["id"] !== kQ["id"] &&
      kQ[wT(6149)]
    ) {
      if (kQ["isBase"]) {
        this[wT(5954)]();
        return;
      }
      if (kN["currentValue"] >= 20) {
        let kR =
          this[wT(788)][wT(2928)][wT(2753)](kQ["id"])?.[
            "masteryMultiplier"
          ] || 1;
        (kM[wT(6280)](2.5 * kR),
          kM[wT(5589)]((kS) => {
            const wU = wT;
            ((kS === 25 || kS === 75) && this[wU(6325)](),
              this[wU(788)]["entity"][wU(5875)] ||
                (kS >= 100 && kQ[wU(4845)](), kM[wU(5231)]()));
          }));
      }
    }
  }
};
bH["on"](
  "entity_died",
  ({ dbeEntity: kM }) => {
    const wV = lI;
    kM && kM[wV(934)][wV(5954)]();
  },
);
var eL = class extends Error {
    constructor(kM) {
      const wW = lI;
      (super(
        "Ra\u00e7a inv\u00e1lida: " + kM,
      ),
        (this[wW(1728)] = wW(3040)));
    }
  },
  eM = class {
    constructor(kM) {
      const wX = lI;
      this[wX(4825)] = kM;
    }
    get ["id"]() {
      return this["typeName"];
    }
    ["getData"]() {
      const wY = lI;
      return eA[wY(1157)](({ id: kM }) => kM === this[wY(4825)]);
    }
  },
  eN = class {
    static [lI(4877)] = new Map();
    static [lI(3814)]() {
      const wZ = lI;
      return (
        this["raceTypesCache"][
          wZ(2006)
        ] ||
          eA[wZ(6251)](({ id: kM }) =>
            this[wZ(4877)]["set"](kM, new eM(kM)),
          ),
        [...this[wZ(4877)][wZ(1264)]()]
      );
    }
    static ["getAvailableRaces"]() {
      const x0 = lI;
      return this[x0(3814)]()["filter"](
        (kM) => kM[x0(6210)]()?.[x0(916)] !== true,
      );
    }
    static [lI(754)](kM) {
      const x1 = lI;
      return this[x1(3814)]()[x1(1157)](({ id: kN }) => kN === kM);
    }
    static [lI(3743)](kM) {
      const x2 = lI;
      return this[x2(3814)]()[kM];
    }
    static [lI(3547)](kM) {
      const x3 = lI;
      let kN = this[x3(754)](kM);
      return kN ? this[x3(3814)]()[x3(4550)](kN) : void 0;
    }
  },
  eO = class {
    constructor(kM) {
      const x4 = lI;
      this[x4(6257)] = kM;
    }
    get [lI(4620)]() {
      const x5 = lI;
      return this[x5(6257)][x5(4620)] || {};
    }
    get [lI(3045)]() {
      const x6 = lI;
      let kM = this[x6(6257)][x6(4611)]?.[x6(1955)],
        kN = {};
      for (let kO in kM) {
        let kQ = kM[kO];
        kQ[x6(6158)] === x6(1589) &&
          (kN[kQ[x6(2369)]] = kQ[x6(4157)][0]);
      }
      return kN;
    }
    get [lI(4740)]() {
      const x7 = lI;
      return (
        this[x7(6257)][
          "defaultSkills"
        ] ?? []
      );
    }
    get ["id"]() {
      const x8 = lI;
      return this[x8(6257)]["id"];
    }
    get ["modifierIds"]() {
      const x9 = lI;
      return this[x9(6257)][x9(4340)] ?? [];
    }
    get ["multipliers"]() {
      const xb = lI;
      return this[xb(6257)][xb(4478)];
    }
    get [lI(5265)]() {
      const xc = lI;
      return this[xc(6257)]["regenRate"];
    }
    get [lI(1707)]() {
      const xf = lI;
      return eJ(
        this[xf(6257)][
          "transformations"
        ],
      );
    }
  },
  eP = class {
    constructor(kM) {
      const xg = lI;
      ((this[xg(788)] = kM),
        (this[xg(3647)] = kM[xg(1715)][xg(754)](xg(3647)) ?? {}));
    }
    ["colors"];
    get [lI(4620)]() {
      const xh = lI;
      if (this[xh(788)] instanceof gj) {
        let { raceIndex: kM } = this[xh(788)][xh(4135)];
        return (
          eN["getByIndex"](kM)[xh(6210)]()?.[
            xh(4620)
          ] || {}
        );
      }
      return this[xh(788)][xh(4782)]?.[xh(4620)] || {};
    }
    ["getColorIndex"](kM) {
      const xj = lI;
      let kN =
        this[xj(788)][xj(4782)]?.[
          "colorIndexes"
        ];
      if (kN)
        return (
          this[xj(788)] instanceof gj &&
            !this[xj(788)][
              "hasInitialized"
            ] &&
            (kN =
              eN[xj(3743)](
                this[xj(788)][xj(4135)][
                  "raceIndex"
                ],
              )[xj(6210)]()?.[xj(4620)] || {}),
          kN[kM]
        );
    }
    [lI(6324)](kM) {
      const xk = lI;
      return this[xk(3647)][kM];
    }
    ["resetAllColors"]() {
      const xm = lI;
      ((this[xm(3647)] = {}),
        this["dbeEntity"][xm(1715)][xm(2561)](
          xm(3647),
          this[xm(3647)],
        ));
    }
    ["setColorProperty"](
      kM,
      kN,
      kO = "dbe:color",
    ) {
      const xp = lI;
      let kQ = aH[xp(950)](kN),
        kR = (kT) => i(Math[xp(5272)](kT * 255) + 100, 100, 355),
        kS = +(
          "" +
          kR(kQ[xp(5877)]) +
          kR(kQ[xp(2685)]) +
          kR(kQ[xp(5277)])
        );
      ez[xp(5106)](() => {
        const xq = xp;
        try {
          this[xq(788)][xq(3989)][xq(874)](kO + "_" + kM, kS);
        } catch {}
      });
    }
    [lI(5647)](kM, kN) {
      const xu = lI;
      (kN ? (this[xu(3647)][kM] = kN) : delete this[xu(3647)][kM],
        this[xu(788)]["data"][xu(2561)](
          xu(3647),
          this[xu(3647)],
        ),
        this[xu(684)]());
    }
    [lI(684)]() {
      const xv = lI;
      let { skills: kM, transformations: kN } = this[xv(788)],
        { currentTransformation: kO } = kN,
        { colorOverrides: kQ } = kO,
        kR = [xv(1825), xv(1760), "hair", xv(5944)],
        kS = kM[xv(2363)](),
        { colorIndexes: kT } = this;
      for (let kV of kR) {
        if (!Object[xv(3032)](kT, kV)) continue;
        let kW =
          kS[kV] ||
          kQ?.[kV] ||
          this["getDefaultColor"](
            kV,
          ) ||
          this[xv(788)][xv(4782)]?.[xv(3045)][kV];
        if (!kW) continue;
        let kY =
          this["getColorIndex"](kV);
        kY && this[xv(3928)](kY, kW);
      }
    }
  };
import { CONFIG as eQ } from "./config/config.js";
import { system as eR } from "@minecraft/server";
import { system as eS } from "@minecraft/server";
var eT = class {
    constructor(kM, kN, kO) {
      const xw = lI;
      ((this["id"] = kM),
        (this[xw(6370)] = kN),
        (this["modifierData"] = kO));
    }
    get [lI(3594)]() {
      const xx = lI;
      return this[xx(3349)]?.[xx(3594)];
    }
    [lI(5149)](kM, kN) {
      const xy = lI;
      this[xy(6370)](kM, {
        "get": (kO) => kN[kO] ?? 0,
        "multiply": (kO, kQ) => {
          kN[kO] = (kN[kO] ?? 0) * kQ;
        },
      });
    }
  },
  eU = class lz {
    constructor(kM, kN) {
      const xz = lI;
      ((this[xz(788)] = kM),
        (this[xz(6207)] = kN),
        (this[xz(3419)] =
          kM[xz(1715)]["get"](
            "modifiers",
          ) || []));
    }
    static ["modifiersMap"] = new Map();
    ["modifierIds"];
    [lI(4478)] = {};
    static ["registerModifier"](
      kM,
    ) {
      const xA = lI;
      this[xA(5847)][xA(2561)](kM["id"], kM);
    }
    ["applyDefaultModifiers"]() {
      const xB = lI;
      (this[xB(3181)](xB(4782)),
        this[xB(3181)](xB(5607)),
        this[xB(3181)](xB(2952)));
    }
    [lI(543)]() {
      const xC = lI;
      if (this[xC(788)][xC(4782)]) {
        for (let kM of this["dbeEntity"][xC(4782)][
          "modifierIds"
        ])
          this[xC(3181)](kM);
      }
    }
    ["getMultiplier"](kM) {
      const xD = lI;
      return this[xD(4478)][kM] ?? 1;
    }
    [lI(5777)]() {
      const xE = lI;
      let kM = this[xE(6207)][xE(6306)](),
        kN = this[xE(6207)][xE(1121)][xE(5076)]();
      for (let { id: kO } of [...kM, ...kN])
        this["multipliers"][kO] = 1;
      for (let kQ of this[
        "getModifierIds"
      ]()) {
        let kR = lz[xE(5847)][xE(754)](kQ);
        kR &&
          kR["applyModifier"](
            this[xE(788)],
            this[xE(4478)],
          );
      }
      for (let kS of kM) {
        let kT = this[xE(4478)][kS["id"]];
        kT &&
          kS[
            "setModifiedValue"
          ](kT * kS[xE(5770)]);
      }
      this[xE(6207)][xE(1121)]["update"]();
    }
    [lI(4629)]() {
      const xF = lI;
      return this[xF(3419)];
    }
    [lI(1301)](kM) {
      const xG = lI;
      return this[xG(3419)][xG(1544)](kM);
    }
    [lI(988)]() {
      const xH = lI;
      for (let kM of this[xH(3419)])
        this["removeModifier"](kM);
      this[xH(1050)]();
    }
    [lI(1262)](kM) {
      const xI = lI;
      let kN = lz[xI(5847)][xI(754)](kM);
      if (kN && this[xI(3419)][xI(1544)](kM)) {
        let kO = this[xI(3419)][xI(4550)](kM);
        (this["modifierIds"][xI(3221)](
          kO,
          1,
        ),
          this["dbeEntity"]["data"][
            xI(2561)
          ](
            "modifiers",
            this["modifierIds"],
          ),
          this[xI(6207)][xI(887)]());
        try {
          eS[xI(5106)](() => {
            const xJ = xI;
            kN[xJ(3594)] &&
              this[xJ(788)][xJ(3989)][xJ(874)](
                kN["propertyId"],
                false,
              );
          });
        } catch {}
      }
    }
    [lI(3181)](kM) {
      const xK = lI;
      let kN =
        lz["modifiersMap"]["get"](
          kM,
        );
      kN &&
        (this[xK(3419)]["includes"](kM) ||
          (this[xK(3419)][xK(4079)](kM),
          this[xK(788)][xK(1715)][xK(2561)](xK(4340), this[xK(3419)])),
        eS[xK(5106)](() => {
          const xL = xK;
          let { propertyId: kO } = kN;
          if (kO)
            try {
              this[xL(788)][xL(3989)][xL(874)](kO, true);
            } catch {}
        }),
        this[xK(6207)][xK(887)]());
    }
  },
  eV = class {
    [lI(1038)] = new Map();
    [lI(4248)](kM) {
      const xM = lI;
      this[xM(1038)]["set"](kM["id"], kM);
    }
    [lI(1856)](kM) {
      const xN = lI;
      return this[xN(1038)]["get"](kM);
    }
    ["getStats"]() {
      const xO = lI;
      return [...this[xO(1038)][xO(1264)]()];
    }
    [lI(2178)]() {
      const xP = lI;
      this["getStats"]()[xP(3294)]((kM) =>
        kM["update"](),
      );
    }
  },
  eW = [
    lI(6160),
    "dexterity",
    lI(4503),
    "strength",
    lI(3512),
  ],
  eX = class {
    constructor(kM, kN, kO, kQ) {
      const xQ = lI;
      ((this[xQ(788)] = kM),
        (this["attributeId"] = kN),
        (this[xQ(6191)] = kO),
        ((this[xQ(5528)] = aN[xQ(2013)](kQ, 1)),
        (this[xQ(3876)] = this[xQ(5528)])));
    }
    ["_value"];
    ["_modifiedValue"];
    get ["id"]() {
      const xR = lI;
      return this[xR(2592)];
    }
    get [lI(483)]() {
      const xS = lI;
      return eQ[xS(5037)][this["id"]];
    }
    get [lI(4770)]() {
      return this["_modifiedValue"];
    }
    get [lI(5770)]() {
      const xT = lI;
      return this[xT(5528)];
    }
    [lI(6368)](kM) {
      const xU = lI;
      if (
        (this[xU(6018)](this[xU(5528)] + kM), this[xU(788)] instanceof gj)
      ) {
        let kN = Math["floor"](this[xU(5770)] % 3) + 1;
        this["dbeEntity"][xU(6460)][xU(3447)]({
          "translate":
            xU(6161) + this["id"] + xU(4591) + kN,
          "with": ["" + kM],
        });
      }
    }
    ["getUpgradeCost"]() {
      const xV = lI;
      return (
        Math[xV(5272)](
          (this["value"] *
            eQ["ATTRIBUTE_COST"]) /
            100,
        ) + 1
      );
    }
    [lI(4580)]() {
      const xW = lI;
      this[xW(3876)] = this[xW(5528)];
    }
    [lI(2147)](kM) {
      const xX = lI;
      this[xX(3876)] = i(kM, 0, this["maxValue"]);
    }
    [lI(6018)](kM) {
      const xY = lI;
      ((this["_value"] = Math["floor"](
        i(kM, 0, this[xY(483)]),
      )),
        this[
          "attributeManager"
        ][xY(6140)]());
    }
  },
  eY = class {
    constructor(kM) {
      const xZ = lI;
      ((this["dbeEntity"] = kM),
        ((this[
          "storedAttributes"
        ] = kM[xZ(1715)][xZ(754)](xZ(6207)) || {}),
        this[xZ(2069)](),
        (this[xZ(4340)] = new eU(kM, this))));
    }
    ["storedAttributes"];
    [lI(5356)] = new Map();
    [lI(5454)] = false;
    [lI(3604)] = 0;
    [lI(3585)] = 1;
    [lI(1121)] = new eV();
    [lI(4340)];
    get ["battlePower"]() {
      const y0 = lI;
      return this[y0(3604)];
    }
    [lI(4569)](kM) {
      const y1 = lI;
      if (!this[y1(5356)]["has"](kM)) {
        let kN = new eX(
          this[y1(788)],
          kM,
          this,
          this[
            "storedAttributes"
          ][kM],
        );
        this[y1(5356)][y1(2561)](kM, kN);
      }
    }
    [lI(1248)](kM) {
      const y2 = lI;
      return this[y2(5356)][y2(754)](kM);
    }
    [lI(6306)]() {
      const y3 = lI;
      return [
        ...this["attributesMap"][
          y3(1264)
        ](),
      ];
    }
    [lI(6140)]() {
      const y4 = lI;
      (this[y4(5356)][y4(3294)](
        (kM) => (this[y4(1895)][kM["id"]] = kM[y4(5770)]),
      ),
        this[y4(788)][y4(1715)][y4(2561)](
          "attributes",
          this[y4(1895)],
        ),
        this[y4(887)]());
    }
    [lI(631)](kM) {
      const y5 = lI;
      this[y5(5356)][y5(3294)]((kN) =>
        kN["setValue"](kM[kN["id"]]),
      );
    }
    [lI(887)](kM = true) {
      const y6 = lI;
      if (kM && this[y6(788)] instanceof gj) {
        let kN =
          this[y6(788)][
            "getCurrentFusion"
          ]()?.[y6(6159)];
        kN && gk(kN)[y6(6207)][y6(887)](false);
      }
      (this["modifiers"][
        "applyModifiers"
      ](),
        this[y6(1121)][y6(2178)](),
        this[y6(5845)]());
    }
    ["loadAttributes"]() {
      const y7 = lI;
      let kM = Object["entries"](this[y7(1895)]);
      for (let [kN, kO] of kM) {
        let kQ = new eX(this[y7(788)], kN, this, kO);
        this[y7(5356)][y7(2561)](kN, kQ);
      }
    }
    async [lI(5845)]() {
      const y8 = lI;
      let kM =
          this[y8(1248)](y8(1234))?.[
            "modifiedValue"
          ] ?? 1,
        kN = this[y8(1248)](y8(6160))?.[y8(4770)] ?? 1,
        kO =
          this["getAttribute"](
            y8(4503),
          )?.[y8(4770)] ?? 1,
        kQ =
          this[y8(1248)]("dexterity")?.[
            "modifiedValue"
          ] ?? 1,
        kR =
          this["getAttribute"](y8(3512))?.[
            y8(4770)
          ] ?? 1,
        kS = kM * 1.4 + kR * 1.3 + kN * 1.2 + kQ * 1 + kO * 1;
      ((this[
        "targetBattlePower"
      ] = Math["floor"](Math["pow"](kS, 2.05))),
        this[y8(5454)] || this[y8(379)](this[y8(1570)]));
    }
    async [lI(379)](kM) {
      const y9 = lI;
      let { health: kN } = this[y9(788)];
      for (this[y9(5454)] = true; this[y9(3604)] !== this[y9(3585)]; ) {
        let kO = Math["max"](
          1,
          Math["abs"](kM - this[y9(3585)]) / 50,
        );
        (this[y9(3604)] <
          this[
            "targetBattlePower"
          ] &&
          (this[y9(3604)] = Math[y9(501)](
            Math[y9(5272)](this[y9(3604)] + kO),
            this[
              "targetBattlePower"
            ],
          )),
          this[y9(3604)] > this[y9(3585)] &&
            (this[
              "cachedBattlePower"
            ] = Math[y9(3506)](
              Math[y9(5272)](this[y9(3604)] - kO),
              this[
                "targetBattlePower"
              ],
            )),
          kN["updateBar"](),
          await eR[y9(3214)](1));
      }
      this[y9(5454)] = false;
    }
  },
  eZ = class {
    constructor(kM) {
      const yb = lI;
      this[yb(3740)] = kM;
    }
    [lI(5528)] = 0;
    get ["id"]() {
      const yc = lI;
      return this[yc(3740)];
    }
    get [lI(5770)]() {
      const yf = lI;
      return this[yf(5528)];
    }
    [lI(6018)](kM) {
      const yg = lI;
      this[yg(5528)] = kM;
    }
    [lI(2178)]() {}
  },
  f0 = class extends eZ {
    constructor(kM) {
      const yh = lI;
      (super(yh(5899)), (this[yh(788)] = kM));
    }
    [lI(2178)]() {
      const yj = lI;
      let kM =
        this["dbeEntity"][
          "attributes"
        ]["getAttribute"](yj(6160))?.[
          yj(4770)
        ] || 1;
      this[yj(6018)](kM * 20);
    }
  },
  f1 = class extends eZ {
    constructor(kM) {
      const yk = lI;
      (super(yk(4299)), (this[yk(788)] = kM));
    }
    [lI(2178)]() {
      const ym = lI;
      let { attributes: kM } = this[ym(788)],
        kN =
          kM["getAttribute"](ym(5772))?.[
            "modifiedValue"
          ] || 1,
        kO = this[ym(4465)]();
      this["setValue"]((kN * kO) / 500 + 1);
    }
    ["getKiProtectBonus"]() {
      const yp = lI;
      let { skills: kM } = this[yp(788)],
        kN = kM[yp(5183)](yp(1913));
      return 1 + (kN?.[yp(5904)] ? kN[yp(5556)] : 0) * 0.05;
    }
  },
  f2 = class extends eZ {
    constructor(kM) {
      const yq = lI;
      (super(yq(5872)), (this[yq(788)] = kM));
    }
    ["update"]() {
      const yu = lI;
      let kM = this[yu(788)][yu(6207)][yu(4340)][
        "getMultiplier"
      ](yu(5872));
      this[yu(6018)](kM);
    }
  },
  f3 = class extends eZ {
    constructor(kM) {
      const yv = lI;
      (super(yv(2004)), (this[yv(788)] = kM));
    }
    [lI(2178)]() {
      const yw = lI;
      let kM = this["dbeEntity"][yw(2587)](),
        kN =
          1 +
          (this[yw(788)][yw(5607)][yw(5183)](yw(3823))?.[yw(5556)] ??
            0) /
            100;
      this[yw(6018)]((0.15 * kN) / kM);
    }
  };
import {
  ButtonState as f4,
  EntityDamageCause as f5,
  InputButton as f6,
} from "@minecraft/server";
var f7 = 2,
  f8 = 1.25,
  f9 = class extends eZ {
    constructor(kM) {
      const yx = lI;
      (super("jump"),
        (this[yx(788)] = kM),
        kM[yx(560)](() => this[yx(628)]()));
    }
    ["isMidAir"] = false;
    ["ticks"] = 0;
    ["handleJump"]() {
      const yy = lI;
      if (this[yy(788)] instanceof gj) {
        let { player: kM, stamina: kN, transformations: kO } = this[yy(788)];
        if (
          (kM["isJumping"] &&
            !this[yy(5198)] &&
            (this[yy(5198)] = true),
          this["isMidAir"])
        ) {
          let { inputInfo: kQ } = kM,
            kR = kM[yy(2851)](),
            kS =
              kQ[yy(3630)](f6[yy(6416)]) ===
              f4["Pressed"],
            kT = kR["y"] >= 0 && this[yy(1395)] <= this[yy(5770)],
            kV = kN[yy(4191)] >= f7;
          (kS &&
            kT &&
            kV &&
            (kN[yy(4380)](f7),
            kM["applyKnockback"](
              { "x": kR["x"] * f8, "z": kR["z"] * f8 },
              0.5,
            ),
            this[yy(1395)]++),
            kM["isOnGround"] &&
              ((this[yy(5198)] = false),
              (this["ticks"] = 0),
              kO[yy(3987)]["isOozaru"] &&
                this[
                  "triggerOozaruStomp"
                ]()));
        }
      }
    }
    [lI(2178)]() {
      const yz = lI;
      let { attributes: kM, skills: kN } = this[yz(788)],
        kO = this["dbeEntity"][yz(2587)](),
        kQ = kN[yz(5183)]("jump")?.[yz(5556)] ?? 1,
        kR = kM["modifiers"][yz(4084)](
          this["id"],
        );
      this[yz(6018)](((kQ * kR) / kO) * 2);
    }
    [lI(4298)]() {
      const yA = lI;
      let { entity: kM } = this["dbeEntity"],
        kN = kM[yA(4138)][yA(1024)]({
          "location": kM[yA(1072)],
          "maxDistance": 4,
        });
      for (let kO of kN) {
        if (kO === kM) continue;
        let kQ = k[yA(3291)](
          k[yA(2827)](kO[yA(1072)], kM["location"]),
        );
        try {
          (kO[yA(3966)](1, {
            "damagingEntity": kM,
            "cause":
              f5["entityAttack"],
          }),
            kO[yA(918)](
              { "x": kQ["x"] * 5, "z": kQ["z"] * 5 },
              0,
            ));
        } catch {}
      }
    }
  },
  fb = class extends eZ {
    constructor(kM) {
      const yB = lI;
      (super("ki_consume"),
        (this[yB(788)] = kM));
    }
    [lI(2178)]() {
      const yC = lI;
      let kM = this[yC(788)][yC(6207)][yC(4340)][yC(4084)](yC(3104)),
        kN =
          this[
            "getTotalSkillKiDrain"
          ](),
        kO =
          this[
            "getTransformationKiDrain"
          ]();
      this[yC(6018)]((kN + kO) * kM);
    }
    [lI(4490)]() {
      const yD = lI;
      return this["dbeEntity"][yD(5607)]
        [yD(6289)]()
        [yD(3166)](({ isEnabled: kM, type: kN }) => kM && kN !== yD(5145))
        [yD(5162)](
          (kM, { kiDrain: kN, kiDrainTrigger: kO }) =>
            kN > 0 && kO === "always" ? kM + kN : kM,
          0,
        );
    }
    [lI(5143)]() {
      const yE = lI;
      return this[yE(788)][
        "transformations"
      ][yE(3987)]["kiDrain"];
    }
  },
  fc = class extends eZ {
    constructor(kM) {
      const yF = lI;
      (super(yF(2362)), (this["dbeEntity"] = kM));
    }
    [lI(2178)]() {
      const yG = lI;
      let kM =
        this[yG(788)][yG(6207)][
          "getAttribute"
        ]("spirit")?.[yG(4770)] || 1;
      this[yG(6018)](kM * 50);
    }
  },
  ff = class extends eZ {
    constructor(kM) {
      const yH = lI;
      (super("melee_damage"),
        (this[yH(788)] = kM));
    }
    [lI(2178)]() {
      const yI = lI;
      let { attributes: kM } = this[yI(788)],
        kN = kM[yI(1248)](yI(1234))?.[yI(4770)] || 1,
        kO = this[yI(3438)]();
      this[yI(6018)](kN * kO);
    }
    [lI(3438)]() {
      const yJ = lI;
      let { skills: kM } = this[yJ(788)],
        kN = kM[yJ(5183)]("ki_fist");
      return 1 + (kN?.[yJ(5904)] ? kN[yJ(5556)] : 0) * 0.05;
    }
  },
  fg = class extends eZ {
    constructor(kM) {
      const yK = lI;
      (super(yK(1127)), (this[yK(788)] = kM));
    }
    [lI(2178)]() {
      const yL = lI;
      let kM = this[yL(788)][yL(6207)][yL(4340)][yL(4084)](yL(1127)),
        kN = (this[yL(788)]["race"]?.[yL(5265)] ?? 1) * kM;
      this[yL(6018)](kN);
    }
  };
import { system as fh } from "@minecraft/server";
var fj = class extends eZ {
  constructor(kM) {
    const yM = lI;
    (super("running_speed"),
      (this[yM(788)] = kM),
      ((this[yM(6400)] = kM instanceof gj),
      this[yM(6400)] && kM[yM(560)](() => this[yM(478)]())));
  }
  [lI(1039)] = false;
  [lI(6400)];
  get [lI(4555)]() {
    return Math["floor"](
      this["value"] * 2 + 1,
    );
  }
  [lI(1979)](kM) {
    const yN = lI;
    let { entity: kN } = this[yN(788)],
      kO = this[yN(1445)](kM),
      kQ = kN["getComponent"](yN(4640)),
      kR = kN[yN(5583)](yN(3244));
    if (!kQ || !kR) return;
    let kS = this[
      "normalizeSpeedValue"
    ](kQ[yN(4191)]);
    kO !== kS &&
      fh[yN(5106)](() => {
        const yO = yN;
        kN[yO(1617)] && (kR[yO(4703)](kO / 5), kQ[yO(4703)](kO));
      });
  }
  [lI(2178)]() {
    const yP = lI;
    let { attributes: kM } = this[yP(788)],
      kN = kM[yP(1248)](yP(5772))?.[yP(4770)] || 1,
      kO = kM[yP(4340)][yP(4084)](this["id"]),
      kQ = this[yP(788)][yP(2587)](),
      kR = Math["min"](((kN / 1000 + 0.1) * kO) / kQ, 0.2);
    (this[yP(6018)](kR),
      this["dbeEntity"] instanceof gj
        ? this[yP(3619)]()
        : this[yP(1979)](
            this["dbeEntity"][yP(3830)][yP(2532)]
              ? this[yP(5770)] / 2
              : this["value"],
          ));
  }
  ["handleSpeed"]() {
    const yQ = lI;
    let { entity: kM, stamina: kN } = this[yQ(788)],
      { isSprinting: kO } = kM,
      kQ = this[yQ(4555)],
      kR = kN["currentValue"] >= kQ;
    (kO &&
      (kN[yQ(4380)](kQ),
      !this["wasSprinting"] &&
        kN[yQ(4191)] &&
        ((this[yQ(1039)] = true), this[yQ(3619)]())),
      this[yQ(1039)] &&
        (!kO || !kR) &&
        ((this[yQ(1039)] = false), this[yQ(3619)]()));
  }
  ["normalizeSpeedValue"](
    kM,
  ) {
    const yR = lI;
    let kN = Math[yR(3864)](kM * 5000) / 5000;
    return this[yR(6400)] ? kN : kN + 0.2;
  }
  [lI(3619)]() {
    const yS = lI;
    let { entity: kM, stamina: kN } = this[yS(788)],
      { isSprinting: kO } = kM;
    this["setSpeed"](
      (kO && kN["currentValue"]) ||
        !this[yS(6400)]
        ? this[yS(5770)] * 1.5
        : this[yS(5770)],
    );
  }
};
import { system as fk } from "@minecraft/server";
var fm = class extends eZ {
    constructor(kM) {
      const yT = lI;
      (super(yT(2006)), (this[yT(788)] = kM));
    }
    ["inTransition"] = false;
    [lI(6308)] = 1;
    [lI(2178)]() {
      const yU = lI;
      let kM = this[yU(788)][yU(6207)][
          "modifiers"
        ][yU(4084)](this["id"]),
        kN = (this[yU(788)][yU(5753)] ?? 1) * kM;
      if (
        (this["setValue"](kN),
        this["dbeEntity"] instanceof gj)
      ) {
        let kO = this[yU(788)][yU(3484)]();
        if (kO && !kO[yU(1665)]) {
          this[yU(1618)](0);
          return;
        }
      }
      if (
        ((this[yU(6308)] = i(this["value"], 0, 2)),
        !this[yU(3097)])
      ) {
        let kQ =
          this["dbeEntity"][yU(3989)][yU(5583)](
            "minecraft:scale",
          )?.["value"] ?? 1;
        this[yU(4677)](kQ);
      }
    }
    ["setScale"](kM) {
      const yV = lI;
      let kN = Math[yV(3864)](kM * 100);
      fk["run"](() => {
        const yW = yV;
        try {
          this[yW(788)][yW(3989)][yW(4074)](
            "dbe:scale_" + kN,
          );
        } catch {
          this[yW(3097)] = false;
        }
      });
    }
    async ["transitionSize"](kM) {
      const yX = lI;
      let kN = kM;
      for (this[yX(3097)] = true; this[yX(3097)]; ) {
        (this[yX(6308)] > kN
          ? (kN = Math[yX(501)](kN + 0.05, this[yX(6308)]))
          : this[yX(6308)] < kN &&
            (kN = Math[yX(3506)](kN - 0.05, this[yX(6308)])),
          this["setScale"](kN));
        let kO = i(this[yX(5770)], 0, 2);
        if (kN === this[yX(6308)] || this[yX(6308)] !== kO) {
          this[yX(3097)] = false;
          break;
        }
        await fk[yX(3214)](1);
      }
    }
  },
  fp = class extends eZ {
    constructor(kM) {
      const yY = lI;
      (super("stamina"), (this[yY(788)] = kM));
    }
    [lI(2178)]() {
      const yZ = lI;
      let kM =
        this["dbeEntity"][yZ(6207)][yZ(1248)](
          yZ(6160),
        )?.[yZ(4770)] || 1;
      this[yZ(6018)](Math[yZ(3506)](kM * 20, 200));
    }
  };
import { EquipmentSlot as fq } from "@minecraft/server";
var fu = class {
    constructor(kM) {
      const z0 = lI;
      ((this["dbeEntity"] = kM),
        (this[z0(2532)] = !!this[z0(788)][z0(3989)][z0(4289)](
          z0(3833),
        )));
    }
    [lI(6287)] = false;
    get [lI(2532)]() {
      return this["_isGuarding"];
    }
    set ["isGuarding"](kM) {
      const z1 = lI;
      if (kM !== this[z1(2532)])
        try {
          ((this["_isGuarding"] = kM),
            this[z1(788)][z1(3989)][z1(874)](z1(3833), kM),
            this["dbeEntity"][
              "toggleMovement"
            ](!kM));
          let { dimension: kN, location: kO } = this[z1(788)][z1(3989)];
          kN["playSound"](
            "common.swing",
            kO,
          );
        } catch {}
    }
    ["applyDodgeEffects"]() {
      const z2 = lI;
      let { entity: kM } = this[z2(788)],
        { dimension: kN, location: kO } = kM,
        kQ = [
          z2(5357),
          "animation.player.dodge_left_1",
          z2(5329),
          z2(4966),
          z2(1297),
        ],
        kR = kQ[Math[z2(5272)](Math[z2(2667)]() * kQ[z2(1769)])];
      (kM[z2(5939)](kR), kN[z2(364)](z2(581), kO));
    }
    [lI(1325)](kM) {
      const z3 = lI;
      let { cooldowns: kN } = this[z3(788)];
      (kM
        ? kN[z3(5634)](z3(3830), kM ?? 1000)
        : kN[z3(1084)]("guard"),
        (this["isGuarding"] = false));
    }
    ["shouldDodge"](kM) {
      const z4 = lI;
      if (this[z4(788)][z4(6064)]) return false;
      let kN = fy(kM),
        kO = this["dbeEntity"][z4(6207)][
          z4(4340)
        ]["getMultiplier"](z4(5872)),
        kQ = 0;
      if (kN) {
        let kR =
            this["dbeEntity"][
              "attributes"
            ]["getAttribute"](z4(5772))?.[
              z4(4770)
            ] ?? 1,
          kS =
            kN["attributes"][
              "getAttribute"
            ](z4(1234))?.[
              "modifiedValue"
            ] ?? 1;
        kQ = ((kR - kS) / (kS + kR)) * kO * 0.25;
      }
      return ((kQ = i(kQ, 0, 1)), Math[z4(2667)]() < kQ);
    }
    [lI(6279)](kM) {
      const z5 = lI;
      let kN = fy(kM);
      if (kN) {
        let { entity: kO, stamina: kQ } = this[z5(788)],
          kR =
            (kN[z5(6207)][z5(1121)][z5(1856)](z5(4851))?.[
              "value"
            ] ?? 1) * 25;
        (kQ[z5(4380)](kR),
          this[z5(5637)](),
          kQ[z5(4191)] ||
            (this[z5(1325)](2000),
            kO["dimension"][z5(364)](
              "common.guard_brake",
              kO[z5(1072)],
            )));
      }
    }
    [lI(5251)]() {
      const z6 = lI;
      let { cooldowns: kM, stamina: kN } =
          this["dbeEntity"],
        kO = kM[z6(634)]("guard");
      if (kO && !kO[z6(2338)]()) return;
      let kQ =
          aM[z6(2607)](
            this["dbeEntity"][
              "entity"
            ],
            fq[z6(1866)],
          )?.["typeId"] === z6(1844),
        { currentValue: kR, staminaPercent: kS } = kN;
      (!this["isGuarding"] &&
        kQ &&
        kS >= 50 &&
        (this[z6(2532)] = true),
        this["isGuarding"] &&
          (!kQ || !kR) &&
          (this[z6(2532)] = false));
    }
    [lI(5637)]() {
      const z7 = lI;
      let { entity: kM } = this[z7(788)],
        { dimension: kN, location: kO } = kM,
        kQ = kM[z7(1473)](),
        kR = 1.1;
      (kM[z7(918)](
        { "x": -kQ["x"] * kR, "z": -kQ["z"] * kR },
        0,
      ),
        kM[z7(5939)](
          "animation.player.defense_impact",
        ),
        kN[z7(364)]("common.guard", kO));
    }
  },
  fv = class {
    [lI(2476)] = new Map();
    constructor() {
      d6["run"](() => {
        const z8 = d;
        let kM = d2[z8(3814)]()["filter"](({ id: kO }) =>
            kO[z8(3750)](z8(5460)),
          ),
          kN = [];
        for (let kO of kM)
          d0["some"](({ id: kQ }) => kQ === kO["id"]) ||
            kN[z8(4079)](kO["id"]);
        kN["length"] > 0 &&
          console["warn"](
            z8(3110) + kN["join"](z8(473)),
          );
      });
    }
    [lI(6307)](kM) {
      const z9 = lI;
      return this["entitiesData"][
        z9(754)
      ](kM);
    }
    [lI(4749)](kM) {
      const zb = lI;
      this[zb(2476)]["set"](kM["id"], kM);
    }
  },
  fw = new fv(),
  fx = class lA {
    constructor(kM) {
      const zc = lI;
      ((this[zc(3989)] = kM),
        ((this[zc(1715)] = bB(kM, "dbe")),
        (this[zc(1574)] = fw[zc(6307)](kM["typeId"])),
        (this[
          "entityDefinitions"
        ] =
          this[zc(1715)][zc(754)](zc(4310)) ??
          this[zc(1574)]?.[zc(891)]),
        this[zc(891)] && this[zc(5081)](this[zc(891)])));
    }
    static [lI(4040)] = new WeakMap();
    ["data"];
    ["runIds"] = new Set();
    [lI(891)];
    [lI(1574)];
    [lI(1960)];
    [lI(3704)];
    [lI(5455)];
    ["_color"];
    [lI(2571)];
    [lI(4049)];
    [lI(4756)];
    [lI(1993)];
    [lI(2626)];
    ["_guard"];
    [lI(1903)];
    [lI(3581)];
    [lI(2412)];
    [lI(3091)];
    [lI(5727)];
    [lI(1246)];
    static ["deleteInstance"](kM) {
      const zf = lI;
      this[zf(4040)]["has"](kM) &&
        (fy(kM)?.["clearAllRuns"](),
        this[zf(4040)][zf(1140)](kM));
    }
    static [lI(5816)](kM) {
      const zg = lI;
      if (!(!kM["isValid"] || !d8(kM))) {
        if (!this["instances"][zg(6223)](kM)) {
          let kN;
          if (kM instanceof d5) kN = new gj(kM);
          else {
            kN = new lA(kM);
            let { combatManager: kO } = kN;
            kO &&
              (kO[zg(2853)](zg(4884), new dx(kN, kO)),
              kO[zg(2853)](zg(5145), new dY(kN, kO)),
              kO[zg(2853)](zg(1189), new e0(kN, kO)),
              kO["addBehavior"](
                zg(2952),
                new e2(kN, kO),
              ),
              kM[zg(4944)] === zg(3524) &&
                kO[zg(2853)](
                  "pirate_gun",
                  new e1(kN, kO),
                ));
          }
          this["instances"][zg(2561)](kM, kN);
        }
        return this["instances"][zg(754)](kM);
      }
    }
    get ["alignment"]() {
      const zh = lI;
      return (
        this[zh(1960)] || (this[zh(1960)] = new ec(this)),
        this["_alignment"]
      );
    }
    get [lI(6207)]() {
      const zj = lI;
      if (!this[zj(3704)]) {
        this[zj(3704)] = new eY(this);
        let { modifiers: kM } = this[zj(3704)];
        (this[zj(3704)][zj(4569)](zj(6160)),
          this["_attributes"][zj(4569)](
            zj(5772),
          ),
          this["_attributes"][zj(4569)](
            zj(4503),
          ),
          this[zj(3704)]["addAttribute"](
            zj(1234),
          ),
          this["_attributes"][zj(4569)](
            "willpower",
          ),
          this[zj(3704)]["stats"][
            "addStat"
          ](new f0(this)),
          this[zj(3704)]["stats"][zj(4248)](new f1(this)),
          this[zj(3704)]["stats"][zj(4248)](new f2(this)),
          this[zj(3704)][zj(1121)][zj(4248)](new f3(this)),
          this[zj(3704)][zj(1121)]["addStat"](
            new f9(this),
          ),
          this[zj(3704)][zj(1121)][zj(4248)](new fb(this)),
          this[zj(3704)][zj(1121)][zj(4248)](new fc(this)),
          this["_attributes"][zj(1121)][
            zj(4248)
          ](new ff(this)),
          this[zj(3704)][zj(1121)]["addStat"](
            new fg(this),
          ),
          this[zj(3704)][zj(1121)][zj(4248)](new fj(this)),
          this[zj(3704)][zj(1121)][zj(4248)](new fm(this)),
          this[zj(3704)][zj(1121)]["addStat"](
            new fp(this),
          ),
          kM[zj(1050)](),
          this[zj(6207)][zj(887)]());
      }
      return this[zj(3704)];
    }
    get [lI(4980)]() {
      const zk = lI;
      return (
        this[zk(5455)] || (this[zk(5455)] = new e5(this, zk(1795))),
        this["_chargeBar"]
      );
    }
    get [lI(3647)]() {
      const zm = lI;
      return (
        this[zm(2037)] || (this[zm(2037)] = new eP(this)),
        this[zm(2037)]
      );
    }
    get [lI(4535)]() {
      const zp = lI;
      if (this["entity"] instanceof d5)
        throw new Error(zp(2804));
      return (
        !this["_combatManager"] &&
          this[zp(4377)] &&
          (this[zp(2571)] = new e3(this)),
        this["_combatManager"]
      );
    }
    get [lI(5945)]() {
      const zq = lI;
      return (
        this[zq(4049)] || (this["_combo"] = new eb(this)),
        this[zq(4049)]
      );
    }
    get [lI(6339)]() {
      const zu = lI;
      return (
        this[zu(4756)] || (this[zu(4756)] = new e5(this, zu(5891))),
        this[zu(4756)]
      );
    }
    get [lI(728)]() {
      const zv = lI;
      return (
        this["_cooldowns"] ||
          (this[zv(1993)] = new dp(this[zv(1715)])),
        this["_cooldowns"]
      );
    }
    get ["defaultScale"]() {
      return (
        this["entityData"]?.[
          "scale"
        ] ?? 1
      );
    }
    get ["guard"]() {
      const zw = lI;
      return (
        this[zw(3200)] || (this["_guard"] = new fu(this)),
        this["_guard"]
      );
    }
    get [lI(2086)]() {
      const zx = lI;
      return (
        this[zx(2626)] || (this[zx(2626)] = new ek(this)),
        this[zx(2626)]
      );
    }
    get ["ki"]() {
      const zy = lI;
      return (
        this[zy(1903)] || (this[zy(1903)] = new ew(this)),
        this[zy(1903)]
      );
    }
    get ["masteries"]() {
      const zz = lI;
      return (
        this[zz(3581)] || (this[zz(3581)] = new du(this[zz(1715)])),
        this[zz(3581)]
      );
    }
    get ["race"]() {
      const zA = lI;
      return (
        this[zA(2412)] || this["loadRace"](),
        this[zA(2412)]
      );
    }
    get [lI(5607)]() {
      const zB = lI;
      return (
        this[zB(3091)] ||
          (this["_skills"] = new dM(this)),
        this[zB(3091)]
      );
    }
    get ["stamina"]() {
      const zC = lI;
      return (
        this[zC(5727)] || (this[zC(5727)] = new ey(this)),
        this["_stamina"]
      );
    }
    get ["transformations"]() {
      const zD = lI;
      return (
        this[zD(1246)] ||
          ((this[zD(1246)] = new eK(this, this[zD(1574)])),
          this[
            "_transformations"
          ]["start"]()),
        this[zD(1246)]
      );
    }
    get ["advancedCombat"]() {
      const zE = lI;
      return this[zE(3989)] instanceof d5 || !!this[zE(891)];
    }
    get [lI(756)]() {
      const zF = lI;
      return (
        this["entity"] instanceof d5 ||
        this[zF(6207)][zF(1570)] > 0
      );
    }
    get [lI(4632)]() {
      const zG = lI;
      return this[zG(6207)][zG(4340)][
        "hasModifier"
      ](zG(3085));
    }
    get [lI(698)]() {
      const zH = lI;
      return this[zH(1574)]?.["isAndroid"] ?? false;
    }
    get ["isDeath"]() {
      const zI = lI;
      return !!this[zI(3989)]["getProperty"](
        zI(2750),
      );
    }
    get ["isFriendlyDamage"]() {
      const zJ = lI;
      return (
        this[
          "entityDefinitions"
        ]?.[zJ(606)] ?? false
      );
    }
    get [lI(6292)]() {
      const zK = lI;
      return !!this[zK(3989)][zK(4289)](
        "dbe:is_knocked_out",
      );
    }
    get [lI(6064)]() {
      const zL = lI;
      return !!this["entity"][
        "getProperty"
      ](zL(1759));
    }
    get ["target"]() {
      const zM = lI;
      return this[zM(3989)][zM(5919)];
    }
    get [lI(554)]() {
      const zN = lI;
      return !!this["entity"][zN(4289)](zN(1444));
    }
    get [lI(3365)]() {
      const zO = lI;
      return (
        (this["getDensity"]() / 4 + 0.75) *
        cZ[zO(948)][zO(958)]
      );
    }
    ["addTail"]() {
      const zP = lI;
      (this[zP(4782)]?.["id"] === "saiyan" &&
        this["attributes"][zP(4340)][zP(3181)](
          zP(3085),
        ),
        this[zP(728)][zP(1084)](zP(450)));
    }
    [lI(1128)](kM) {
      const zQ = lI;
      (d6[zQ(1128)](kM), this[zQ(742)][zQ(1140)](kM));
    }
    ["getDensity"]() {
      const zR = lI;
      let kM = aM[zR(2607)](this[zR(3989)], d3[zR(3058)]),
        kN = 0;
      if (kM) {
        let kR = kM[zR(5583)](zR(5429));
        kR &&
          (kN =
            kR[zR(1988)]["params"]["value"] ??
            0);
      }
      let kO = kN + 1,
        kQ = 0;
      for (let kS of cN(this[zR(3989)][zR(4138)])[zR(3605)](
        this[zR(3989)]["location"],
      ))
        if (kS[zR(4617)](this[zR(3989)][zR(1072)])) {
          if (kS["id"][zR(3750)](zR(5200))) {
            let kT =
              kS[zR(627)] *
              cZ[zR(5894)][
                "REWARD_MODIFIER"
              ];
            kQ = Math["max"](kQ, kT);
          } else kO += kS["density"];
        }
      return ((kO += kQ), kO);
    }
    [lI(3813)]() {
      const zS = lI;
      (this[zS(2086)][zS(4820)](),
        this["ki"][zS(4820)](),
        this[zS(827)][zS(4820)](),
        this["attributes"][zS(887)]());
    }
    [lI(2636)](kM = false) {
      const zT = lI;
      (this["race"]?.["id"] === "saiyan" &&
        this[zT(6207)][zT(4340)][
          "removeModifier"
        ](zT(3085)),
        kM
          ? this[zT(728)][zT(1084)](
              "tail_regeneration",
            )
          : this[zT(728)][zT(5634)](
              "tail_regeneration",
              600000,
            ),
        this[zT(3989)][zT(4138)]["playSound"](
          zT(4224),
          this[zT(3989)][zT(1072)],
        ));
    }
    [lI(560)](kM, kN) {
      const zV = lI;
      let kO = d6["runInterval"](() => {
        const zU = d;
        this[zU(3989)][zU(1617)]
          ? kM(this)
          : (this[zU(5027)](),
            lA["instances"][zU(1140)](
              this["entity"],
            ));
      }, kN);
      return (this["runIds"][zV(1468)](kO), kO);
    }
    [lI(5081)](kM) {
      const zW = lI;
      if (
        ((this[zW(891)] = JSON["parse"](
          JSON["stringify"]({
            ...this[
              "entityDefinitions"
            ],
            ...kM,
          }),
        )),
        this[zW(891)] && !(this[zW(3989)] instanceof d5))
      ) {
        if (
          (this[zW(1715)][zW(2561)](zW(4310), this[zW(891)]),
          this[zW(891)][zW(6207)])
        ) {
          let kN = this[zW(4965)](
            this[zW(891)][zW(6207)][zW(2566)],
            this[zW(891)][zW(6207)]["focus"],
          );
          this["attributes"][zW(631)](kN);
        }
        if (
          this[
            "entityDefinitions"
          ][zW(4194)]
        ) {
          if (typeof this[zW(891)][zW(4194)] == zW(3205)) {
            let kO = d1[this[zW(891)][zW(4194)]];
            this["ki"][zW(5837)](kO);
          } else
            this["ki"][zW(5837)](
              this[
                "entityDefinitions"
              ]["kiColor"],
            );
        }
        if (
          this[
            "entityDefinitions"
          ][zW(5607)]
        ) {
          for (let kQ of this[zW(891)][zW(5607)])
            this[zW(5607)][
              "tryLearnSkill"
            ](kQ);
        }
        if (this[zW(891)][zW(3115)]) {
          let kR = this[zW(891)][zW(3115)][0];
          (this[zW(934)][zW(4179)](this[zW(891)][zW(3115)]),
            this["transformations"]
              [zW(5934)](kR)
              ?.[
                "applyTransformation"
              ]());
        }
      }
    }
    [lI(4921)](kM) {
      const zX = lI;
      this[zX(3989)] instanceof d5 &&
        (kM
          ? cb[zX(5308)](
              this[zX(3989)],
              "general_movement",
            )
          : cb[zX(621)](this[zX(3989)], {
              "id":
                "general_movement",
              "permissionCategories":
                [d4[zX(1536)]],
            }));
    }
    [lI(5027)]() {
      const zY = lI;
      for (let kM of this[zY(742)]) this[zY(1128)](kM);
    }
    [lI(4965)](kM, kN) {
      const zZ = lI;
      let kO = Object["values"](kN)[
          "reduce"
        ]((kR, kS) => kR + kS, 0),
        kQ = {};
      for (let [kR, kS] of Object["entries"](kN))
        kQ[kR] = Math[zZ(3864)]((kS / kO) * kM);
      return kQ;
    }
    [lI(3098)]() {
      const A0 = lI;
      let kM =
        this[A0(3989)] instanceof d5
          ? String(
              this[A0(3989)]["getProperty"](
                "dbe:race",
              ),
            )
          : this["entityData"]?.[A0(4782)];
      if (kM) {
        let kN = eN[A0(754)](kM)?.["getData"]();
        if (kN) this[A0(2412)] = new eO(kN);
        else throw new eL(kM);
      }
    }
  };
function fy(kM) {
  const A1 = lI;
  return fx[A1(5816)](kM);
}
var fz = class extends cQ {
  [lI(748)];
  [lI(3149)] = [];
  constructor(kM, kN, kO) {
    const A2 = lI;
    (super(kM, kN, kO), (this[A2(748)] = kN));
  }
  get ["canStart"]() {
    const A3 = lI;
    if (this[A3(4181)]) {
      let { player: kM } = this[A3(828)]["quest"][A3(4362)],
        { dimension: kN, location: kO } = kM,
        kQ =
          cN(kN)["getTopRegionAt"](
            kO,
          )?.[A3(1917)] ?? true,
        kR = b5[
          "isValidSpawnLocation"
        ](kN, kO);
      if (!kQ)
        return (
          kM[A3(3447)]({ "translate": A3(4322) }),
          false
        );
      if (!kR)
        return (
          kM["sendMessage"]({
            "translate": A3(4235),
          }),
          false
        );
    }
    return true;
  }
  get [lI(891)]() {
    const A4 = lI;
    return (
      this[A4(748)][
        "entityDefinitions"
      ] ||
      fw[
        "getDBEEntityDataByTypeId"
      ](this["entityTypeId"])?.[A4(891)]
    );
  }
  get ["entityTypeId"]() {
    const A5 = lI;
    return this[A5(748)][A5(3989)];
  }
  get [lI(5926)]() {
    const A6 = lI;
    return this[A6(748)]["count"] ?? 1;
  }
  get [lI(4058)]() {
    const A7 = lI;
    return (
      this[A7(748)][
        "entityDefinitions"
      ]?.["spawnEvent"] || void 0
    );
  }
  get [lI(4181)]() {
    const A8 = lI;
    return this[A8(748)][A8(4181)] ?? false;
  }
  [lI(1377)]() {
    const A9 = lI;
    return {
      "rawtext": [
        {
          "translate": this[A9(828)][A9(4818)]
            ? "quest.objective.defeat_enemy_time"
            : A9(406),
          "with": {
            "rawtext": [
              {
                "translate":
                  A9(656) +
                  this[A9(5696)][A9(3188)](A9(6067), "") +
                  ".name",
              },
            ],
          },
        },
      ],
    };
  }
  ["onStart"]() {
    const Ab = lI;
    this[Ab(4181)] &&
      (this[Ab(4388)]
        ? this["spawnEntities"]()
        : this[Ab(828)][
            "failObjective"
          ]());
  }
  [lI(2326)]() {
    const Ac = lI;
    this[Ac(3606)]();
  }
  [lI(2897)]() {
    const Af = lI;
    let kM = this[Af(891)]?.[Af(6207)]?.["total"] ?? 0;
    return Math[Af(5272)](
      ((kM * this[Af(5926)]) / cU[Af(2890)][Af(2565)]) * 0.5,
    );
  }
  [lI(3606)]() {
    const Ag = lI;
    let { player: kM } = this[Ag(828)]["quest"][Ag(4362)],
      kN = [...this[Ag(3149)]];
    if (!this[Ag(3149)]["length"])
      for (let kO of cV[Ag(3814)]()) {
        let kQ = cY["getDimension"](
          kO["typeId"],
        );
        for (let kR of kQ[Ag(1024)]())
          kR[Ag(5491)](Ag(5387)) ===
            this["id"] + "_" + kM["id"] &&
            kN["push"](kR);
      }
    cX[Ag(3012)](() => {
      const Ah = Ag;
      this[Ah(3149)] = [];
      for (let kS of kN) kS[Ah(1617)] && kS[Ah(5526)]();
    }, 20);
  }
  [lI(3378)]() {
    const Aj = lI;
    let { dbePlayer: kM } = this[Aj(828)][Aj(854)],
      { player: kN } = kM;
    this[Aj(3606)]();
    for (let kO = 0; kO < this[Aj(5926)]; kO++) {
      let kQ =
          this["entityTypeId"] ===
          "dbe:shadow_dummy",
        kR;
      if (kQ) kR = kM[Aj(843)]();
      else {
        ((kR = kN[Aj(4138)]["spawnEntity"](
          this[Aj(5696)],
          kN[Aj(1072)],
        )),
          kR["applyKnockback"](
            {
              "x": (Math[Aj(2667)]() < 0.5 ? -1 : 1) * 4,
              "z": (Math[Aj(2667)]() < 0.5 ? -1 : 1) * 4,
            },
            0,
          ));
        let kS = fy(kR);
        kS &&
          this[
            "entityDefinitions"
          ] &&
          kS[Aj(5081)](this[Aj(891)]);
      }
      (this["spawnEvent"] &&
        kR[Aj(4074)](this[Aj(4058)]),
        kR[Aj(679)](Aj(5387), this["id"] + "_" + kN["id"]),
        this[Aj(3149)][Aj(4079)](kR));
    }
  }
};
bH["on"](
  "entity_died",
  ({ damageSource: kM, entity: kN }) => {
    const Ak = lI;
    if (
      kM["damagingEntity"] instanceof
      cW
    ) {
      let { quests: kO } = gk(kM[Ak(3618)]),
        kQ =
          kO["getActiveQuests"]();
      for (let kR of kQ) {
        let kS = kR[Ak(696)]();
        for (let kT of kS)
          kT instanceof fz &&
            kN[Ak(4944)] === kT[Ak(5696)] &&
            kT["addProgress"](1);
      }
    }
  },
);
import { system as fA } from "@minecraft/server";
import { ActionFormData as fB } from "@minecraft/server-ui";
async function fC(kM, kN, kO) {
  let kQ = kO["length"];
  if (!kQ) return true;
  let kR = 0;
  return new Promise((kS) => {
    fA["run"](async () => {
      const Am = d;
      for (;;) {
        let kT = new fB();
        (kT["title"](kN),
          kT[Am(5899)](kO[kR]),
          kT["button"](kR > 0 ? Am(6428) : ""),
          kT["button"](">>"));
        let kV = await kT[Am(3492)](kM);
        if (kV[Am(817)]) {
          kS(false);
          return;
        }
        if ((kV[Am(4647)] === 0 && kR--, kV[Am(4647)] === 1)) {
          if (kR >= kQ - 1) {
            kS(true);
            return;
          } else kR++;
        }
      }
    });
  });
}
var fD = class extends cQ {
    [lI(748)];
    constructor(kM, kN, kO) {
      (super(kM, kN, kO), (this["taskData"] = kN));
    }
    get [lI(4342)]() {
      const Ap = lI;
      return this["taskData"][Ap(4342)] ?? 0;
    }
    get [lI(1006)]() {
      const Aq = lI;
      return this[Aq(748)][Aq(3989)];
    }
    [lI(4005)]() {
      const Au = lI;
      let kM = [];
      for (let kN = 0; kN < this[Au(4342)]; kN++)
        kM[Au(4079)](
          Au(4242) +
            this[Au(828)][Au(854)]["id"] +
            Au(715) +
            (this[Au(828)][Au(4695)] + 1) +
            Au(2124) +
            (kN + 1),
        );
      return kM;
    }
    ["getDescription"]() {
      const Av = lI;
      return {
        "rawtext": [
          {
            "translate": Av(1752),
            "with": {
              "rawtext": [
                {
                  "translate":
                    Av(656) +
                    this[Av(1006)][Av(3188)](Av(6067), "") +
                    Av(3663),
                },
              ],
            },
          },
        ],
      };
    }
    async [lI(6065)]() {
      const Aw = lI;
      let kM = await fC(
        this["objective"]["quest"][
          Aw(4362)
        ][Aw(6460)],
        Aw(2986),
        this[Aw(4005)](),
      );
      return (kM && this[Aw(2011)](), kM);
    }
  },
  fE = class {
    constructor(kM, kN, kO) {
      const Ax = lI;
      ((this["questData"] = kM),
        (this[Ax(3360)] = kN),
        ((this["progress"] = {
          "id": kM["id"],
          "started":
            kO?.["started"] ?? false,
          "objectives":
            kO?.["objectives"] || [],
        }),
        cq[Ax(5106)](() => {
          const Ay = Ax;
          (this[Ay(1287)](), this[Ay(2082)]());
        })));
    }
    ["objectivesSet"] = new Set();
    [lI(4315)] = new Set();
    [lI(4607)];
    get [lI(6454)]() {
      const Az = lI;
      return this[Az(3252)]["autoStart"] ?? false;
    }
    get [lI(2818)]() {
      const AA = lI;
      return (
        this[AA(3252)][AA(2818)] ?? AA(4242) + this["id"] + AA(2029)
      );
    }
    get [lI(4362)]() {
      const AB = lI;
      return this["questManager"][
        AB(4362)
      ];
    }
    get ["id"]() {
      return this["questData"]["id"];
    }
    get [lI(2283)]() {
      return (
        this["questData"][
          "isHiddenActive"
        ] ?? false
      );
    }
    get ["isStarted"]() {
      const AC = lI;
      return this[AC(4607)][AC(5238)];
    }
    get ["ordered"]() {
      const AD = lI;
      return this[AD(3252)][AD(5270)] ?? true;
    }
    get [lI(4251)]() {
      const AE = lI;
      return (
        this[AE(3252)][
          "preDialogCount"
        ] ?? 0
      );
    }
    get [lI(1045)]() {
      const AF = lI;
      return (
        this[AF(3252)]["title"] ??
        "quest." + this["id"] + AF(1943)
      );
    }
    get [lI(6158)]() {
      const AG = lI;
      return this["questData"][AG(6158)];
    }
    [lI(3854)]() {
      const AH = lI;
      let { player: kM } =
        this[AH(3360)]["dbePlayer"];
      if (
        (kM[AH(364)](AH(6176)),
        kM["sendMessage"]({
          "rawtext": [
            {
              "translate": AH(2292),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      this["title"],
                  },
                ],
              },
            },
          ],
        }),
        this[AH(6158)] === AH(1142))
      ) {
        let kO = cA[AH(3911)](this["id"]);
        kO &&
          (this[AH(3360)][AH(1404)](kO["id"]),
          kO ===
            cA[
              "getQuestDataByIndex"
            ](0, AH(1142)) &&
            this["questManager"][
              AH(4678)
            ]++);
      }
      this[AH(2359)]();
      let kN = this["type"] !== AH(1142);
      (this[AH(3360)][AH(426)](this["id"], kN),
        bH["dispatch"](
          "quest_completed",
          { "quest": this },
        ));
    }
    [lI(1762)]() {
      const AI = lI;
      return [...this[AI(3569)][AI(1264)]()];
    }
    [lI(4919)]() {
      const AJ = lI;
      return this[AJ(3252)]["objectives"];
    }
    ["getDialogueKeys"]() {
      const AK = lI;
      let kM = [];
      for (let kN = 0; kN < this[AK(4251)]; kN++)
        kM[AK(4079)](AK(4242) + this["id"] + AK(2124) + (kN + 1));
      return kM;
    }
    [lI(2009)]() {
      const AL = lI;
      let kM = this[AL(1762)]()["filter"](
        ({ isCompleted: kN }) => !kN,
      );
      return kM[AL(1769)] ? (this[AL(5270)] ? [kM[0]] : kM) : [];
    }
    [lI(696)]() {
      const AM = lI;
      let kM = [];
      for (let kN of this[AM(2009)]()) {
        let kO = kN[AM(860)]()[AM(3166)](({ isCompleted: kQ }) => !kQ);
        kM["push"](...kO);
      }
      return kM;
    }
    [lI(1923)]() {
      const AN = lI;
      return this[AN(2009)]()[0];
    }
    ["getProgress"]() {
      const AO = lI;
      return {
        ...this[AO(4607)],
        "objectives": this[AO(1762)]()[
          AO(6251)
        ]((kM) => kM[AO(2223)]()),
      };
    }
    [lI(2897)]() {
      const AP = lI;
      return Math[AP(3506)](
        ...this["getAllTasks"]()[AP(6251)](
          (kM) => kM[AP(2897)](),
        ),
      );
    }
    [lI(389)]() {
      const AQ = lI;
      return [...this[AQ(4315)][AQ(1264)]()];
    }
    [lI(1735)]() {
      const AR = lI;
      return this[AR(1762)]()[AR(427)]((kM) => kM[AR(860)]());
    }
    [lI(2776)](kM) {
      const AS = lI;
      return this[AS(696)]()[AS(3828)]((kN) =>
        kN instanceof fD
          ? kN[AS(1006)] === kM[AS(4944)]
          : kN instanceof fz
            ? kN["entityTypeId"] ===
              kM["typeId"]
            : false,
      );
    }
    [lI(2621)]() {
      const AT = lI;
      let kM = [],
        kN = this[AT(903)] ? this[AT(2009)]() : this[AT(1762)](),
        kO = 1;
      for (let kQ of kN) {
        let kR = kQ[AT(3637)]()[AT(4252)],
          kS = [];
        (kR
          ? (kS = [
              {
                "text":
                  "
 " +
                  (this[AT(5270)] ? kQ[AT(4695)] + kO + "." : "-") +
                  " ",
              },
              ...kR,
            ])
          : kO--,
          kM[AT(4079)]({ "rawtext": kS }));
      }
      return { "rawtext": kM };
    }
    ["listRewards"]() {
      const AU = lI;
      let kM = [];
      return (
        kM[AU(4079)](
          ...this["getRewards"]()[AU(6251)](
            (kN) => {
              const AV = AU;
              let kO =
                  kN[
                    "getDescription"
                  ]()[AV(4252)],
                kQ = [];
              return (
                kO && (kQ = [{ "text": AV(626) }, ...kO]),
                { "rawtext": kQ }
              );
            },
          ),
        ),
        { "rawtext": kM }
      );
    }
    [lI(927)]() {
      const AW = lI;
      return this[AW(1762)]()["every"](
        ({ isCompleted: kM }) => kM,
      );
    }
    ["restartInProgressObjectives"]() {
      const AX = lI;
      if (this[AX(903)]) {
        let kM = this[AX(2009)]();
        for (let kN of kM) kN["restart"]();
      }
    }
    [lI(3955)]() {
      const AY = lI;
      let { player: kM } =
          this["questManager"][AY(4362)],
        kN = this[AY(2009)]();
      if (this[AY(3360)][AY(1427)](this["type"])) {
        kM["sendMessage"]({
          "rawtext": [
            {
              "translate": AY(1013),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      AY(4242) +
                      this[AY(6158)] +
                      ".plural",
                  },
                ],
              },
            },
          ],
        });
        return;
      }
      if (
        ((this[AY(4607)]["started"] = true),
        this["questManager"][
          "saveProgress"
        ](),
        kN["length"] > 0)
      ) {
        if (this[AY(5270)]) {
          let kO = this[AY(1923)]();
          kO?.[AY(6454)] && kO[AY(2066)]();
        } else {
          for (let kQ of kN) kQ[AY(2066)]();
        }
      }
      this["isStarted"] &&
        kM[AY(3447)]({
          "rawtext": [
            {
              "translate": AY(2439),
              "with": {
                "rawtext": [
                  { "translate": this[AY(1045)] },
                ],
              },
            },
          ],
        });
    }
    [lI(1016)]() {
      const AZ = lI;
      for (let kM of this[
        "getAllObjectives"
      ]())
        kM[AZ(3664)] && kM[AZ(1391)]();
      ((this["progress"][AZ(5238)] = false),
        this["questManager"][AZ(895)]());
    }
    [lI(4381)]() {
      const B1 = lI;
      return (
        this["getAllTasks"]()[
          "reduce"
        ]((kM, kN) => {
          const B0 = d;
          if (kN instanceof fz) {
            let kO = kN[B0(891)]?.[B0(6207)]?.[B0(2566)] ?? 0;
            return kM + kO * kN[B0(5926)];
          }
          return kM;
        }, 0) /
        (this[B1(3360)][B1(4678)] + 1)
      );
    }
    async [lI(2359)]() {
      const B2 = lI;
      let { player: kM } = this[B2(4362)],
        kN = [];
      for (let kO of this[B2(389)]()) {
        if (kO[B2(6137)] <= 0) continue;
        let kQ = kO[B2(6132)]();
        kQ && kN["push"](kQ);
        try {
          kO["grantReward"](this[B2(4362)]);
        } catch (kR) {
          console["warn"](B2(6286), kR);
        }
      }
      (await cq[B2(3214)](40),
        aQ["sendSequence"](kM, kN, {
          "delayBetweenMessages": 20,
          "popSound": B2(6106),
        }));
    }
    [lI(1287)]() {
      const B3 = lI;
      for (
        let kM = 0;
        kM <
        this[B3(3252)]["objectives"][B3(1769)];
        kM++
      ) {
        let kN =
            this["questData"][
              "objectives"
            ][kM],
          kO = this[B3(4607)][B3(4450)][kM],
          kQ = new cT(this, kN, kO);
        cv[B3(1223)](
          kQ["requirements"],
          this[B3(4362)],
        ) && this[B3(3569)][B3(1468)](kQ);
      }
    }
    [lI(2082)]() {
      const B4 = lI;
      for (let kM of this[B4(3252)][B4(785)]) {
        let kN = this[B4(4381)](),
          kO = cx[B4(754)](kM[B4(6158)]);
        if (kO) {
          let kQ = new kO(kM);
          (this[B4(4315)][B4(1468)](kQ),
            kQ[B4(2155)] ===
              "based_on_enemies" &&
              kQ[B4(6018)](kN));
        }
      }
    }
  },
  fF = class extends fE {
    constructor(kM, kN, kO) {
      const B5 = lI;
      (super(kM, kN, kO), (this[B5(3360)] = kN), (this[B5(3252)] = kM));
    }
    ["questData"];
    get [lI(924)]() {
      const B6 = lI;
      return this["questData"][B6(924)];
    }
    get [lI(3053)]() {
      const B7 = lI;
      return this["questData"][B7(3053)];
    }
  },
  fG = class {
    constructor(kM, kN, kO) {
      const B8 = lI;
      ((this[B8(2204)] = kM), (this[B8(1904)] = kN), (this[B8(1896)] = kO));
    }
    get ["id"]() {
      const B9 = lI;
      return this[B9(1896)][B9(4716)];
    }
    get ["friendshipPoints"]() {
      const Bb = lI;
      return this[Bb(1896)][
        "friendshipPoints"
      ];
    }
    ["addFriendshipPoints"](
      kM,
    ) {
      const Bc = lI;
      ((this["masterProgress"][
        Bc(1083)
      ] += kM),
        this[Bc(1904)][Bc(895)]());
    }
    [lI(2041)]() {
      const Bf = lI;
      return Math[Bf(5272)](this[Bf(1083)] / 100);
    }
    [lI(6174)]() {
      const Bg = lI;
      return this[Bg(1904)][Bg(4362)]["quests"]
        [Bg(2460)]()
        [
          Bg(3166)
        ]((kM) => kM instanceof fF && kM[Bg(924)] === this["id"]);
    }
    ["getProgress"]() {
      const Bh = lI;
      return this[Bh(1896)];
    }
    [lI(3258)]() {
      const Bj = lI;
      let { dbePlayer: kM } = this[Bj(1904)],
        { quests: kN } = kM,
        kO = this[Bj(2041)]();
      for (let { requiredFriendshipLevel: kQ, trialQuestId: kR } of this[
        Bj(2204)
      ][Bj(504)])
        kN[Bj(1924)](kR) ||
          kN[Bj(1531)]()[Bj(1544)](kR) ||
          (kO >= kQ && kN[Bj(1404)](kR));
    }
  },
  fH = class {
    constructor(kM) {
      const Bk = lI;
      ((this[Bk(4362)] = kM),
        ((this[Bk(2274)] = kM[Bk(1715)]["get"](
          "masters",
        ) ?? {
          "currentMasterId": "",
          "oldMasterId": "",
          "masters": [],
        }),
        this["loadMasters"]()));
    }
    [lI(2274)];
    [lI(399)] = new Map();
    [lI(1371)]() {
      const Bm = lI;
      return [...this["masters"][Bm(1264)]()];
    }
    [lI(4398)]() {
      const Bp = lI;
      return this[Bp(399)]["get"](this[Bp(2274)][Bp(4257)]);
    }
    [lI(2425)](kM) {
      return this["masters"]["get"](kM);
    }
    [lI(4672)]() {
      const Bq = lI;
      let kM = this[Bq(4398)]();
      if (!kM) return Bq(5459);
      let kN = cp[Bq(754)](kM["id"]);
      return kN
        ? kN["localizationKey"]
        : Bq(5459);
    }
    [lI(5066)](kM) {
      const Bu = lI;
      return this[Bu(399)][Bu(6223)](kM);
    }
    [lI(1304)](kM) {
      const Bv = lI;
      ((this["mastersData"][Bv(1547)] =
        this[Bv(2274)][Bv(4257)]),
        (this[Bv(2274)][Bv(4257)] = kM),
        this["hasMaster"](kM) ||
          (this[Bv(2274)][Bv(399)][Bv(4079)]({
            "masterId": kM,
            "friendshipPoints": 0,
          }),
          this[Bv(461)]()),
        this[Bv(895)]());
    }
    [lI(461)]() {
      const Bw = lI;
      for (let kM of this[Bw(2274)][Bw(399)]) {
        let kN = fJ[Bw(4633)](kM[Bw(4716)]);
        if (kN) {
          let kO = new fG(kN, this, kM);
          this["masters"][Bw(2561)](kO["id"], kO);
        }
      }
    }
    [lI(895)]() {
      const Bx = lI;
      ((this[Bx(2274)][Bx(399)] = this[Bx(1371)]()["map"]((kM) =>
        kM[Bx(2223)](),
      )),
        this[Bx(4362)][Bx(1715)][Bx(2561)](
          "masters",
          this[Bx(2274)],
        ));
    }
    [lI(6298)]() {
      const By = lI;
      this[By(1371)]()["forEach"]((kM) =>
        kM[By(3258)](),
      );
    }
  },
  fI = class {
    [lI(989)] = new Map();
    ["registerMaster"](kM) {
      const Bz = lI;
      this[
        "masterDefinitions"
      ][Bz(2561)](kM["id"], kM);
    }
    [lI(4633)](kM) {
      const BA = lI;
      return this[BA(989)][BA(754)](kM);
    }
  },
  fJ = new fI(),
  fK = class {
    constructor(kM) {
      const BB = lI;
      ((this[BB(4362)] = kM),
        (this["_value"] =
          kM["data"][BB(754)](BB(2224)) ?? 0));
    }
    [lI(5528)];
    get [lI(5770)]() {
      return this["_value"];
    }
    [lI(6368)](kM) {
      const BC = lI;
      this[BC(6018)](this[BC(5528)] + kM);
    }
    ["removeValue"](kM) {
      const BD = lI;
      this[BD(6018)](this["_value"] - kM);
    }
    [lI(6018)](kM) {
      const BE = lI;
      kM !== this["_value"] &&
        ((this["_value"] = kM),
        this["dbePlayer"][BE(1715)][BE(2561)](
          BE(2224),
          kM,
        ),
        this[BE(5797)]());
    }
    ["transferValue"](kM, kN) {
      const BF = lI;
      try {
        return this[BF(5770)] < kM
          ? BF(3984)
          : (this[BF(2558)](kM), kN[BF(6368)](kM), BF(5299));
      } catch (kO) {
        return (console[BF(4245)](BF(6049), kO), "Error");
      }
    }
    [lI(5797)]() {
      const BG = lI;
      this[BG(4362)][BG(1045)][BG(3450)](
        BG(1581),
        "\u00a7r" + aN[BG(5328)](this[BG(5770)]),
      );
    }
  },
  fL = class {
    constructor(kM) {
      const BH = lI;
      ((this[BH(4362)] = kM),
        ((this["raceIndex"] =
          eN["getIndex"](kM[BH(4782)]["id"]) ??
          0),
        (this[BH(6038)] = kM[BH(6460)][BH(4289)](BH(6417))
          ? BH(4114)
          : "male"),
        this[BH(4441)]()));
    }
    [lI(2972)] = new Map();
    [lI(5484)] = 0;
    [lI(6038)];
    static [lI(4024)]() {
      const BI = lI;
      let kM = new Set();
      for (let kN of eN["getAll"]()) {
        let kO = kN[BI(6210)]()?.[BI(4611)]?.[BI(1955)] ?? {};
        Object[BI(4366)](kO)["forEach"]((kQ) =>
          kM[BI(1468)](kQ),
        );
      }
      return (kM[BI(1468)](BI(6038)), Array[BI(1206)](kM));
    }
    get [lI(3370)]() {
      const BJ = lI;
      return (
        eN["getByIndex"](this[BJ(5484)])[
          BJ(6210)
        ]()?.[BJ(4611)] || {}
      );
    }
    [lI(5889)](kM) {
      const BK = lI;
      return this[BK(2972)][BK(754)](kM) ?? 0;
    }
    [lI(1299)](kM) {
      const BL = lI;
      let { options: kN } = this[BL(3370)];
      return kN?.[kM];
    }
    ["setOptionValue"](kM, kN) {
      const BM = lI;
      if (kM === "gender") {
        this[BM(3161)](kN ? "female" : BM(651));
        return;
      }
      let kO = this["getOption"](kM);
      if (!kO) return;
      let kQ =
          kO["type"] === BM(4903)
            ? kO[BM(4279)]
            : kO[BM(4157)][BM(1769)],
        kR = kN !== 0 ? ((kN % kQ) + kQ) % kQ : 0;
      if (kO[BM(6158)] === "variant")
        try {
          this[BM(4362)][BM(6460)][BM(874)](
            BM(4177) + kO[BM(5100)],
            kR,
          );
        } catch {}
      else
        this[BM(4362)]["colors"][BM(5647)](
          kO[BM(2369)],
          kO[BM(4157)][kR],
        );
      this[BM(2972)][BM(2561)](kM, kR);
    }
    ["reset"]() {
      const BN = lI;
      let { options: kM } = this[BN(3370)];
      if (kM) {
        for (let kN in kM) this[BN(5447)](kN, 0);
      }
      (this[BN(3161)]("male"),
        this["dbePlayer"][BN(3647)][
          "resetAllColors"
        ](),
        this[BN(2972)][BN(2772)]());
    }
    [lI(3161)](kM) {
      const BO = lI;
      ((this[BO(6038)] = kM),
        this[BO(4362)][BO(6460)][BO(874)](
          "dbe:gender",
          kM === BO(651) ? 0 : 1,
        ));
      let { options: kN } = this[BO(3370)];
      if (kN) {
        for (let [kO, kQ] of Object[BO(5670)](kN))
          kQ[BO(2598)] &&
            !kQ[BO(2598)][BO(1544)](kM) &&
            this[BO(5447)](kO, 0);
      }
    }
    ["load"]() {
      const BP = lI;
      let { options: kM } = this[BP(3370)];
      if (kM)
        for (let kN in kM) {
          let kO = kM[kN];
          if (kO && kO[BP(6158)] === BP(4903)) {
            let kQ = Number(
              this["dbePlayer"][BP(6460)][
                BP(4289)
              ](
                BP(4177) +
                  kO["propertyIndex"],
              ) ?? 0,
            );
            this[BP(2972)]["set"](kN, kQ);
          }
        }
    }
  };
import { system as fM } from "@minecraft/server";
import {
  EquipmentSlot as fN,
  InputPermissionCategory as fO,
  Player as fP,
  system as fQ,
} from "@minecraft/server";
import {
  InputPermissionCategory as fR,
  system as fS,
} from "@minecraft/server";
var fT = class {
  [lI(3082)](kM) {
    const BQ = lI;
    let kN = kM[BQ(3484)]();
    kN
      ? (!kN[BQ(6159)] || !kN[BQ(1617)]) && kN["exit"]()
      : fW["tryFusion"](kM);
  }
  [lI(2180)](kM, kN, kO, kQ) {
    const BR = lI;
    let kR = this[
      "createFusionName"
    ](kN[BR(1728)], kO[BR(1728)]);
    (this["setFusion"](kN, kO, {
      "type": kM,
      "compatibility": kQ,
      "fusionName": kR,
      "isController": true,
      "partnerId": kO["id"],
    }),
      this[BR(2320)](kO, kN, {
        "type": kM,
        "compatibility": kQ,
        "fusionName": kR,
        "isController": false,
        "partnerId": kN["id"],
      }));
  }
  [lI(6125)](kM, kN) {
    const BS = lI;
    let kO =
      kM["slice"](0, 4) +
      kN["slice"](0, 4);
    return (kO[0][BS(1698)]() +
      kO["slice"](1)[BS(6437)]())[BS(3188)](" ", "");
  }
  [lI(2320)](kM, kN, kO) {
    const BT = lI;
    let kQ = gk(kM),
      { attributes: kR, data: kS } = kQ;
    (kM[BT(874)](BT(2218), kO["type"]),
      kM[BT(4074)](BT(3453) + (kO[BT(1665)] ? 1 : 2)),
      kO[BT(1665)]
        ? ((kQ[BT(4253)] = false),
          kM[BT(4138)][BT(364)](BT(3068), kM[BT(1072)]),
          kM[BT(4138)][BT(3842)](BT(3543), kM[BT(1072)]))
        : (kM["camera"][BT(585)](BT(759)),
          fS[BT(3012)](
            () =>
              kN[BT(4705)](
                "ride @p[name="" +
                  kM["name"] +
                  BT(3505),
              ),
            10,
          ),
          cb[BT(621)](kM, {
            "id": BT(2404),
            "permissionCategories":
              [fR[BT(1536)]],
          })),
      kS[BT(2561)](BT(2404), kO),
      fS["run"](() => kR[BT(4340)][BT(3181)](BT(2404))),
      kQ[BT(5623)]());
  }
};
bH["on"](lI(2918), ({ dbeEntity: kM }) => {
  const BU = lI;
  if (kM instanceof gj) {
    let kN =
      kM["getCurrentFusion"]();
    kN && kN[BU(3741)]();
  }
});
var fU = new fT(),
  fV = class {
    [lI(3306)] = false;
    ["isWearingPotara"](kM) {
      const BV = lI;
      return aM[BV(2607)](kM, fN[BV(5922)])?.[BV(4944)] === BV(5909);
    }
    async ["tryFusion"](kM) {
      const BW = lI;
      let kN = kM["player"];
      if (
        this[
          "checkMetamoranConditions"
        ](kM)
      ) {
        let kO = this[BW(3191)](kN);
        if (
          kO &&
          this[
            "checkMetamoranConditions"
          ](gk(kO))
        ) {
          this[BW(4582)](kN, kO);
          return;
        }
      }
      if (this[BW(1110)](kN)) {
        let kQ = this[BW(3191)](kN);
        if (!kQ) return;
        let kR = gk(kQ),
          kS = 0;
        for (
          ;
          this[BW(6244)](kM) && this[BW(6244)](kR) && !(kS >= 100);
        ) {
          if (
            k[BW(858)](
              kQ["location"],
              kN[BW(1072)],
            ) <= 0.1
          ) {
            fU[BW(2180)](BW(2174), kN, kQ, 1);
            break;
          }
          (this["moveToward"](kN, kQ[BW(1072)]),
            await fQ[BW(3214)](1),
            kS++);
        }
      }
    }
    [lI(2233)](kM) {
      const BX = lI;
      return (
        !kM[BX(4875)] &&
        kM[BX(5607)][BX(4165)](
          "metamoran_dance",
        )
      );
    }
    ["checkCompatibility"](
      kM,
      kN,
    ) {
      const BY = lI;
      let kO =
          kM[BY(6207)][BY(1121)][BY(1856)](BY(2006))?.[BY(5770)] ?? 0,
        kQ =
          kN[BY(6207)]["stats"][BY(1856)](
            "size",
          )?.["value"] ?? 0,
        kR = Math[BY(4926)](kO - kQ),
        kS = Math[BY(4926)](
          kM[BY(6460)][BY(1072)]["y"] - kN[BY(6460)][BY(1072)]["y"],
        ),
        kT = 0.2,
        kV = 0.0625,
        kW = 1 - Math[BY(501)](kR / kT, 1),
        kY = 1 - Math[BY(501)](kS / kV, 1);
      return (kW + kY) / 2;
    }
    [lI(6244)](kM) {
      const BZ = lI;
      return (
        kM[BZ(6460)]["isValid"] &&
        !kM[BZ(4875)] &&
        this["isWearingPotara"](
          kM[BZ(6460)],
        )
      );
    }
    [lI(3191)](kM) {
      const C0 = lI;
      return kM[C0(4138)]
        [
          "getEntities"
        ]({ "location": kM[C0(1072)], "maxDistance": 5 })
        [C0(1157)]((kN) => kN instanceof fP && kN !== kM);
    }
    [lI(4935)](kM, kN) {
      const C1 = lI;
      let kO = k[C1(3291)](k[C1(2827)](kN, kM[C1(1072)])),
        kQ = 0.1;
      kM[C1(3995)]({
        "x": kO["x"] * kQ,
        "y": kO["y"] * kQ,
        "z": kO["z"] * kQ,
      });
    }
    ["startMetamoranFusion"](
      kM,
      kN,
    ) {
      const C2 = lI;
      if (this[C2(3306)]) return;
      this[C2(3306)] = true;
      let kO = kM["location"],
        kQ = k[C2(3291)](kM[C2(1473)]()),
        kR = { "x": 0, "y": 1, "z": 0 },
        kS = k["normalize"](
          k["cross"](kQ, kR),
        ),
        kT = 1.55,
        kV = -5,
        kW = 1,
        kY = {
          "x": kO["x"] - kS["x"] * kT,
          "y": kO["y"],
          "z": kO["z"] - kS["z"] * kT,
        },
        kZ = {
          "x": kO["x"] + kS["x"] * kT,
          "y": kO["y"],
          "z": kO["z"] + kS["z"] * kT,
        },
        l0 = {
          "x": (kY["x"] + kZ["x"]) / 2,
          "y": kO["y"],
          "z": (kY["z"] + kZ["z"]) / 2,
        },
        l1 = {
          "x": l0["x"] - kQ["x"] * kV,
          "y": l0["y"] + kW,
          "z": l0["z"] - kQ["z"] * kV,
        },
        l2 = {
          "x": kY["x"] + kQ["x"],
          "y": kY["y"] + kQ["y"],
          "z": kY["z"] + kQ["z"],
        },
        l4 = {
          "x": kZ["x"] + kQ["x"],
          "y": kZ["y"] + kQ["y"],
          "z": kZ["z"] + kQ["z"],
        };
      (kM[C2(5443)](kY, {
        "facingLocation": l2,
      }),
        kN[C2(5443)](kZ, {
          "facingLocation": l4,
        }),
        kM[C2(5939)](C2(6267)),
        kN[C2(5939)](C2(3398)),
        kM[C2(3715)][C2(585)](bT[C2(687)], {
          "location": l1,
          "facingLocation": l0,
        }),
        kN[C2(3715)]["setCamera"](bT[C2(687)], {
          "location": l1,
          "facingLocation": l0,
        }),
        this["setInputLock"](kM, true),
        this[C2(3319)](kN, true),
        fQ[C2(3012)](() => {
          const C3 = C2;
          (kM["camera"][C3(2772)](),
            kN[C3(3715)][C3(2772)](),
            this["setInputLock"](kM, false),
            this[C3(3319)](kN, false),
            (this[C3(3306)] = false));
          let l5 = gk(kM),
            l6 = gk(kN),
            l7 = this[C3(2410)](l5, l6);
          if (l7 < 0.8) {
            (l5[C3(5607)]
              [
                "getSkill"
              ]("metamoran_dance")
              ?.[C3(3859)](),
              l6["skills"]
                [C3(5183)](C3(2536))
                ?.[C3(3859)]());
            return;
          }
          (kM[C3(5443)](l0),
            kN[C3(5443)](l0),
            fU[C3(2180)](C3(5870), kM, kN, l7));
        }, 100));
    }
    [lI(3319)](kM, kN) {
      const C4 = lI;
      kN
        ? cb[C4(621)](kM, {
            "id": "fusion_scene",
            "permissionCategories":
              [
                fO["Camera"],
                fO["Movement"],
              ],
          })
        : cb[C4(5308)](kM, C4(758));
    }
  },
  fW = new fV(),
  fX = class {
    constructor(kM) {
      const C5 = lI;
      ((this[C5(4362)] = kM),
        (this[C5(4428)] = this["dbePlayer"][
          C5(1715)
        ][C5(754)](C5(2404))));
    }
    [lI(4428)];
    get [lI(6114)]() {
      const C6 = lI;
      return this[C6(4428)][C6(6114)];
    }
    get ["isController"]() {
      const C7 = lI;
      return this["fusionData"][C7(1665)];
    }
    get [lI(1617)]() {
      const C8 = lI;
      return this[C8(6158)] === "metamoran"
        ? this[C8(4362)][C8(5607)][C8(4165)](C8(2536))
        : fW[C8(1110)](this[C8(4362)][C8(6460)]);
    }
    get [lI(1728)]() {
      const C9 = lI;
      return this[C9(4428)][C9(5866)];
    }
    get [lI(2376)]() {
      const Cb = lI;
      return this["fusionData"][Cb(2376)];
    }
    get [lI(6159)]() {
      const Cc = lI;
      let { dimension: kM } = this[Cc(4362)][Cc(6460)];
      for (let kN of kM[Cc(3323)]())
        if (kN["id"] === this[Cc(2376)])
          return gk(kN)[Cc(3484)]()?.[Cc(2376)] ===
            this[Cc(4362)][Cc(6460)]["id"]
            ? kN
            : void 0;
    }
    get ["type"]() {
      const Cf = lI;
      return this[Cf(4428)][Cf(6158)];
    }
    async [lI(3741)]() {
      const Cg = lI;
      let {
        attributes: kM,
        data: kN,
        player: kO,
        skills: kQ,
        transformations: kR,
      } = this["dbePlayer"];
      (kN[Cg(1140)](Cg(2404)),
        kO["setProperty"](
          Cg(2218),
          Cg(4236),
        ),
        kO[Cg(4074)](Cg(1150)),
        kQ[Cg(5166)](),
        kR[Cg(5954)](),
        kM[Cg(4340)][Cg(1262)](Cg(2404)),
        this[Cg(1665)] ||
          (kO[Cg(3715)][Cg(2772)](),
          cb[Cg(5308)](kO, Cg(2404)),
          fM[Cg(5106)](() => kO[Cg(4705)](Cg(4128)))),
        this["dbePlayer"][Cg(5623)](),
        (this[Cg(4362)][Cg(4253)] = kR[Cg(3987)][Cg(4253)]),
        await fM[Cg(3214)](50));
    }
  };
import { system as fY } from "@minecraft/server";
bH["on"](lI(1066), ({ quest: kM }) => {
  const Ch = lI;
  if (kM["id"] === Ch(3299)) {
    let kN = [
      {
        "translate":
          "tutorial.message.npc_1",
      },
      {
        "translate":
          "tutorial.message.npc_2",
      },
      {
        "translate":
          "tutorial.message.npc_3",
      },
      { "translate": Ch(3271) },
    ];
    fY[Ch(3012)](() => {
      const Cj = Ch;
      aQ[Cj(1198)](kM[Cj(4362)][Cj(6460)], kN, {
        "delayBetweenMessages": 80,
      });
    }, 40);
  }
});
var fZ = class {
    constructor(kM) {
      const Ck = lI;
      ((this[Ck(4362)] = kM),
        ((this[Ck(6328)] = kM["data"][Ck(754)](
          "quests_info",
        ) || {
          "quests": [],
          "completedQuests": [],
          "mainSagaRestartCount": 0,
        }),
        fY[Ck(5106)](() => {
          const Cm = Ck;
          (this["loadQuests"](),
            kM[Cm(560)](() => this[Cm(1716)](), 50));
        })));
    }
    [lI(6328)];
    [lI(541)] = new Map();
    get ["mainSagaRestartCount"]() {
      const Cp = lI;
      return this[Cp(6328)][Cp(4678)];
    }
    set [lI(4678)](kM) {
      const Cq = lI;
      ((this[Cq(6328)][
        "mainSagaRestartCount"
      ] = kM),
        this["saveProgress"]());
    }
    async [lI(1404)](kM) {
      const Cu = lI;
      if (!this[Cu(1924)](kM)) {
        let kN = cA[Cu(6188)](kM);
        if (kN) {
          let kO = kN[Cu(6158)] === Cu(2973) ? fF : fE,
            kQ = new kO(kN, this[Cu(4362)]["quests"]);
          return kQ[Cu(4251)] &&
            !(await fC(
              this[Cu(4362)][Cu(6460)],
              Cu(2986),
              kQ[Cu(4005)](),
            ))
            ? void 0
            : (this["dbePlayer"][Cu(6460)][
                Cu(3447)
              ]({
                "rawtext": [
                  {
                    "translate": Cu(1797),
                    "with": {
                      "rawtext": [
                        {
                          "translate": kQ[Cu(1045)],
                        },
                      ],
                    },
                  },
                ],
              }),
              !this[Cu(1427)](kQ[Cu(6158)]) &&
                kQ["autoStart"] &&
                !kQ[Cu(903)] &&
                kQ[Cu(3955)](),
              this[Cu(541)][Cu(2561)](kM, kQ),
              this["saveProgress"](),
              kQ);
        } else throw new Error(Cu(3841) + kM + Cu(1805));
      }
    }
    ["deleteQuest"](kM, kN = false) {
      const Cv = lI;
      let kO = this[Cv(541)]["get"](kM);
      if (kO) {
        kN && this[Cv(6328)][Cv(3723)]["push"](kM);
        for (let kQ of kO[Cv(1762)]()) kQ[Cv(1391)]();
        (this[Cv(541)][Cv(1140)](kM), this[Cv(895)]());
      }
    }
    [lI(4319)](kM) {
      const Cw = lI;
      let kN = [],
        kO =
          this[
            "getActiveQuests"
          ]();
      for (let kQ of kO) {
        if (!kM && kQ[Cw(2283)]) continue;
        let kR = kQ[Cw(2621)]()[Cw(4252)];
        kR &&
          kN[Cw(4079)](
            { "translate": kQ[Cw(1045)] },
            ...kR,
            { "text": "

" },
          );
      }
      return { "rawtext": kN };
    }
    [lI(5055)]() {
      const Cx = lI;
      return this[Cx(2460)]()["filter"](
        ({ isStarted: kM }) => kM,
      );
    }
    [lI(2460)]() {
      const Cy = lI;
      return [...this[Cy(541)][Cy(1264)]()];
    }
    [lI(1531)]() {
      const Cz = lI;
      return this["questsInfo"][Cz(3723)];
    }
    ["hasActiveQuestOfType"](
      kM,
    ) {
      const CA = lI;
      return this[
        "getActiveQuests"
      ]()[CA(3828)](({ type: kN }) => kN !== CA(1048) && kN === kM);
    }
    [lI(1924)](kM) {
      const CB = lI;
      return this["questsMap"][CB(6223)](kM);
    }
    [lI(2193)]() {
      const CC = lI;
      for (let kM of this[CC(6328)][CC(6109)])
        if (
          !this["questsMap"][CC(6223)](
            kM["id"],
          )
        ) {
          let kN = cA[CC(6188)](kM["id"]);
          if (kN) {
            let kO = kN[CC(6158)] === CC(2973) ? fF : fE,
              kQ = new kO(kN, this[CC(4362)][CC(6109)], kM);
            this["questsMap"][CC(2561)](
              kQ["id"],
              kQ,
            );
          }
        }
    }
    [lI(895)]() {
      const CD = lI;
      ((this["questsInfo"][
        "quests"
      ] = this[CD(2460)]()[CD(6251)]((kM) =>
        kM["getProgress"](),
      )),
        this[CD(4362)]["data"][CD(2561)](
          CD(1327),
          this["questsInfo"],
        ));
    }
    [lI(1716)]() {
      const CE = lI;
      let kM = this[CE(5055)]();
      for (let kN of kM) {
        for (let kO of kN[
          "getInProgressObjectives"
        ]())
          kO[CE(4333)]();
        kN[CE(927)]() && kN[CE(3854)]();
      }
    }
  },
  g0 = class {
    constructor(kM) {
      const CF = lI;
      this[CF(4362)] = kM;
    }
    [lI(3415)] = new Set();
    ["addIcon"](kM) {
      const CG = lI;
      this[CG(3415)][CG(6223)](kM) || this[CG(3415)][CG(1468)](kM);
    }
    [lI(4573)](kM) {
      const CH = lI;
      this[CH(3415)]["has"](kM) && this[CH(3415)][CH(1140)](kM);
    }
    [lI(4499)]() {
      const CI = lI;
      let { skills: kM, transformations: kN } = this[CI(4362)],
        { currentTransformation: kO } = kN,
        kQ = this["dbePlayer"][CI(3484)](),
        kR = {
          "moon": cv["check"](
            {
              "race": CI(5701),
              "timeOfDay": CI(4124),
            },
            this[CI(4362)],
          ),
          "metamoran_fusion":
            kQ?.[CI(6158)] === CI(5870),
          "potara_fusion":
            kQ?.[CI(6158)] === CI(2174),
        };
      kO["showHudIcon"] &&
        this[CI(590)](kO["id"]);
      for (let kS of kM[CI(6008)](CI(6143)))
        kS[CI(4849)] && kS[CI(5904)]
          ? this[CI(590)](kS["id"])
          : this[CI(4573)](kS["id"]);
      for (let kT in kR) kR[kT] ? this[CI(590)](kT) : this[CI(4573)](kT);
      this[CI(3523)]();
    }
    [lI(3523)]() {
      const CJ = lI;
      for (let kM = 0; kM < 4; kM++) {
        let kN = CJ(610) + kM,
          kO = [...this[CJ(3415)][CJ(1264)]()][kM];
        this["dbePlayer"]["title"][
          CJ(2561)
        ](kN, kO);
      }
    }
  },
  g1 = class {
    constructor(kM) {
      ((this["dbePlayer"] = kM),
        kM["runInterval"](
          () => this["load"](),
          5,
        ));
    }
    [lI(443)] = new Map();
    [lI(6011)] = new Map();
    [lI(3450)](kM, kN) {
      const CK = lI;
      this[
        "subtitlesQueueMap"
      ][CK(2561)](kM, kN ?? " ");
    }
    [lI(2561)](kM, kN) {
      const CL = lI;
      kN === void 0
        ? this[CL(443)]["delete"](kM)
        : this["titlesMap"][CL(2561)](
            kM,
            kM + ":" + kN,
          );
    }
    [lI(4441)]() {
      const CM = lI;
      if (
        this[
          "subtitlesQueueMap"
        ][CM(2006)]
      ) {
        let [kM, kN] = this[CM(6011)][CM(5670)]()[CM(4190)]()[CM(5770)];
        (this["dbePlayer"][
          "player"
        ][CM(4865)][
          "updateSubtitle"
        ](kM + ":" + kN),
          this[CM(6011)]["delete"](kM));
      }
      if (this[CM(443)][CM(2006)]) {
        let kO = [...this[CM(443)]["values"]()];
        this[CM(4362)]["player"][
          "onScreenDisplay"
        ][CM(3752)](kO["join"](""), {
          "fadeInDuration": 0,
          "fadeOutDuration": 0,
          "stayDuration": 0,
        });
      }
    }
  };
import {
  EquipmentSlot as g2,
  Player as g3,
} from "@minecraft/server";
var g4 = 60000,
  g5 = class {
    constructor(kM) {
      const CN = lI;
      this[CN(4362)] = kM;
    }
    [lI(1662)] = new WeakMap();
    get ["canSenseKi"]() {
      const CO = lI;
      return (
        this[CO(4362)][CO(5607)][CO(1786)](CO(531)) ||
        !!this[
          "hasKiDetectorEquipped"
        ]()
      );
    }
    get [lI(6073)]() {
      const CP = lI;
      if (this[CP(5871)]()) return 5;
      let { skills: kM } = this[CP(4362)];
      return kM[CP(5183)](CP(531))?.["level"] ?? 0;
    }
    [lI(5871)]() {
      const CQ = lI;
      return aM[CQ(2607)](
        this[CQ(4362)][CQ(6460)],
        g2["Head"],
      )?.[CQ(5828)](CQ(4382));
    }
    [lI(2820)]() {
      const CR = lI;
      let { attributes: kM } = this["dbePlayer"],
        { battlePower: kN } = kM,
        kO = Date[CR(6357)](),
        kQ = {
          "location":
            this[CR(4362)][CR(6460)][CR(1072)],
          "maxDistance":
            this[CR(6073)] * 25.6,
          "excludeFamilies": [
            CR(589),
          ],
        };
      for (let kR of this["dbePlayer"][CR(6460)][
        CR(4138)
      ][CR(1024)](kQ)) {
        let kS = fy(kR);
        if (
          !kS ||
          !kS[CR(756)] ||
          kR === this[CR(4362)][CR(6460)] ||
          (kS instanceof gj && kS[CR(2908)])
        )
          continue;
        let { battlePower: kT } = kS[CR(6207)],
          kV = this[CR(1662)]["get"](kR) ?? 0;
        return (
          kT > kN &&
            kO - kV >= g4 &&
            (this[
              "scannedEntities"
            ][CR(2561)](kR, kO),
            this[CR(5871)]()
              ? this["dbePlayer"][
                  "player"
                ][CR(364)](CR(5130))
              : this["dbePlayer"][CR(6460)][
                  "playSound"
                ](CR(2812))),
          kR
        );
      }
    }
    ["getDescription"](kM) {
      const CS = lI;
      let kN = [];
      if (d8(kM)) {
        let kO = fy(kM);
        if (kO) {
          let { kiSenseLevel: kQ } = this,
            kR = aN["shortenNumber"](
              kO[CS(6207)][CS(1570)],
            ),
            kS =
              kM instanceof g3
                ? kM["name"]
                : "entity." +
                  kM[CS(4944)] +
                  ".name",
            kT =
              kQ >= 2
                ? kO["health"][CS(4191)] +
                  CS(1176) +
                  kO[CS(2086)][CS(483)]
                : "",
            kV = kQ >= 4 ? CS(1250) + kR : "";
          kN[CS(4079)](
            { "text": CS(1555) },
            { "translate": "" + kS },
            { "text": CS(2036) },
            { "text": "" + kT + kV + "\u00a7r" },
          );
        }
      }
      return { "rawtext": kN };
    }
  },
  g6 = class extends ej {
    constructor(kM) {
      const CT = lI;
      (super(CT(4781), kM[CT(1715)]),
        (this[CT(4362)] = kM),
        (this["isInteger"] = false));
    }
    [lI(3915)](kM) {
      const CU = lI;
      return this[CU(4191)] < kM
        ? (this[CU(4362)][CU(6460)][CU(3447)]({
            "translate": CU(2609),
          }),
          false)
        : (this["removeCurrent"](kM),
          true);
    }
  };
import { CONFIG as g7 } from "./config/config.js";
import { system as g8 } from "@minecraft/server";
var g9 = class {
  constructor(kM) {
    const CV = lI;
    ((this[CV(4362)] = kM),
      (this[CV(4247)] = kM[CV(1715)]["get"](CV(5556)) || {
        "level": g7[CV(2890)][CV(6225)],
        "points": g7[CV(2890)][CV(2139)],
      }));
  }
  [lI(4247)];
  get [lI(1840)]() {
    const CW = lI;
    return this[CW(4247)][CW(5556)];
  }
  get ["currentPoints"]() {
    const CX = lI;
    return this["levelData"][CX(5639)];
  }
  [lI(755)](kM) {
    const CY = lI;
    let kN =
      kM *
      this[CY(4362)][
        "trainingMultiplier"
      ] *
      g7["REWARD_MODIFIERS"][
        CY(3050)
      ];
    this[CY(1077)](kN);
  }
  [lI(1077)](kM) {
    const CZ = lI;
    ((this[CZ(4247)][CZ(5639)] += Math["floor"](kM)),
      this[CZ(2862)] >= this[CZ(4795)]() &&
        this["updateLevel"](),
      this[CZ(1141)]());
  }
  ["updateLevel"]() {
    const D0 = lI;
    let { player: kM, trainingPoints: kN } = this[D0(4362)];
    for (; this[D0(2862)] >= this[D0(4795)](); )
      ((this["levelData"][D0(5639)] -=
        this[D0(4795)]()),
        this[D0(4247)][D0(5556)]++,
        kN[D0(2293)](g7[D0(2890)][D0(2565)]));
    g8[D0(5106)](() => {
      const D1 = D0;
      (kM[D1(364)]("ui.level_up"),
        kM["sendMessage"]({
          "translate": D1(5759),
          "with": [
            this["currentLevel"][
              D1(4657)
            ](),
          ],
        }));
    });
  }
  [lI(4795)]() {
    const D2 = lI;
    return this[D2(1840)] * g7[D2(2890)][D2(4724)];
  }
  [lI(1349)](kM) {
    const D3 = lI;
    if (typeof kM != D3(2055))
      throw new TypeError(
        "O valor precisa ser um n\u00famero.",
      );
    if (isNaN(kM))
      throw new TypeError(
        "O valor fornecido n\u00e3o \u00e9 um n\u00famero v\u00e1lido.",
      );
    ((this["levelData"]["level"] =
      kM),
      this[D3(1141)]());
  }
  [lI(1141)]() {
    const D4 = lI;
    this["dbePlayer"][D4(1715)][D4(2561)](
      D4(5556),
      this[D4(4247)],
    );
  }
};
import { CONFIG as gb } from "./config/config.js";
import { system as gc } from "@minecraft/server";
var gf = class extends cw {
    constructor(kM) {
      super(kM);
    }
    [lI(1377)]() {
      const D5 = lI;
      return {
        "rawtext": [
          {
            "translate": D5(1380),
            "with": ["" + this[D5(6137)]],
          },
        ],
      };
    }
    ["getRewardMessage"]() {
      const D6 = lI;
      return {
        "translate": D6(5380),
        "with": ["" + this[D6(6137)]],
      };
    }
    [lI(3820)](kM) {
      const D7 = lI;
      let { trainingPoints: kN } = kM;
      kN[D7(2293)](this["amount"]);
    }
  },
  gg = 1,
  gh = class {
    constructor(kM) {
      const D8 = lI;
      ((this["dbePlayer"] = kM),
        (this[D8(1715)] = kM[D8(1715)][D8(754)](
          "concentration_training",
        ) || {
          "highScore": 0,
          "remainingAttempts": 3,
        }));
    }
    [lI(1715)];
    [lI(1954)] = new Set();
    [lI(4016)] = 0;
    [lI(1367)] = false;
    get [lI(5194)]() {
      const D9 = lI;
      return this[D9(1715)][D9(5194)];
    }
    get [lI(5641)]() {
      const Db = lI;
      return Math[Db(5272)](this["score"] / 5);
    }
    get [lI(2508)]() {
      const Dc = lI;
      return i(
        Math[Dc(5272)](20 - this["score"] / 5),
        1,
        20,
      );
    }
    ["checkAndUpdateAttempts"]() {
      const Df = lI;
      let { cooldowns: kM } = this["dbePlayer"],
        kN = kM[Df(634)](Df(5030));
      kN
        ? kN[Df(2338)]() &&
          (kM[Df(1084)](Df(5030)),
          (this[Df(1715)][Df(5194)] = 3),
          this[Df(1141)]())
        : this[Df(5194)] <= 0 &&
          kM[Df(5634)](
            "concentration_training",
            gb[Df(2491)],
          );
    }
    [lI(1474)](kM) {
      const Dg = lI;
      if (!kM[Dg(1617)]) return;
      let { dimension: kN, location: kO } = kM,
        kQ = kM["getProperty"](
          "dbe:color",
        );
      if (kQ === 0) {
        ((this[Dg(4016)] += 1),
          kN["playSound"](Dg(5666), kO, {
            "pitch": 1.7,
          }));
        return;
      }
      if (
        (kQ === 1 &&
          ((this["score"] = Math["max"](
            this[Dg(4016)] - 1,
            0,
          )),
          aM[Dg(2746)](
            this["dbePlayer"][Dg(6460)],
            0.1,
            0.1,
          ),
          kN[Dg(364)](Dg(5666), kO, { "pitch": 1.5 })),
        kQ === 2)
      ) {
        (this[Dg(3034)](),
          kN[Dg(364)](Dg(5666), kO, { "pitch": 0.8 }));
        return;
      }
      kM["remove"]();
    }
    [lI(2510)]() {
      const Dh = lI;
      ((this[Dh(1367)] = true),
        --this[Dh(1715)][Dh(5194)],
        this[Dh(6453)](),
        this[Dh(1141)]());
      let kM = this["dbePlayer"][Dh(560)](() => {
        const Dj = Dh;
        if (!this[Dj(1367)]) {
          gc[Dj(1128)](kM);
          return;
        }
        gc["currentTick"] % this[Dj(2508)] ===
          0 && this["updateOrbs"]();
      });
    }
    [lI(3034)]() {
      const Dk = lI;
      (this[Dk(4016)] >
        this[Dk(1715)]["highScore"] &&
        (this[Dk(1715)][Dk(5271)] = this["score"]),
        this[Dk(3820)](),
        (this["score"] = 0),
        (this[Dk(1367)] = false),
        this[Dk(5229)](),
        this[Dk(2289)](),
        this[Dk(1141)]());
    }
    [lI(1377)]() {
      const Dm = lI;
      return {
        "rawtext": [
          {
            "translate": Dm(5887),
            "with": {
              "rawtext": [
                { "text": this[Dm(4016)] + "
" },
                { "text": this[Dm(5641)] + " " },
                { "text": "
" },
                { "text": "" + this[Dm(5194)] },
              ],
            },
          },
        ],
      };
    }
    [lI(3820)]() {
      const Dp = lI;
      let kM = new gf({
        "type":
          "training_points",
        "amount": this[Dp(5641)],
      });
      (kM["grantReward"](this[Dp(4362)]),
        this[Dp(4362)][Dp(6460)][Dp(3447)](kM[Dp(6132)]()));
    }
    [lI(2289)]() {
      const Dq = lI;
      (this[Dq(1954)][Dq(3294)]((kM) => {
        kM["isValid"] && kM["remove"]();
      }),
        this[Dq(1954)][Dq(2772)]());
    }
    [lI(1141)]() {
      const Du = lI;
      this["dbePlayer"][Du(1715)]["set"](
        Du(5030),
        this[Du(1715)],
      );
    }
    async [lI(5046)](kM = 1, kN) {
      const Dv = lI;
      for (let kO = 0; kO < kM; kO++) {
        let kQ = this[Dv(4362)][Dv(6460)][Dv(1473)]();
        kQ = k[Dv(3291)]({
          "x": kQ["x"],
          "y": 0,
          "z": kQ["z"],
        });
        let kR = k[Dv(4093)](kQ, gg + 1),
          kS = k[Dv(1468)](
            this[Dv(4362)]["player"][Dv(1072)],
            kR,
          ),
          kT = new l(
            aN["random"](-gg, gg),
            aN[Dv(2667)](1, 2),
            aN[Dv(2667)](-gg, gg),
          ),
          kV = k[Dv(1468)](kS, kT),
          kW = this[Dv(4362)][Dv(6460)][Dv(4138)][
            "spawnEntity"
          ](
            "dbe:training_orb",
            kV,
          );
        (kW[Dv(3995)](
          new l(aN[Dv(2667)](0, 0.01), 0, aN[Dv(2667)](0, 0.01)),
        ),
          kW[Dv(874)](Dv(3392), kN),
          this[Dv(1954)][Dv(1468)](kW),
          this[Dv(4362)][Dv(6460)][Dv(4138)][Dv(364)](Dv(5666), kV, {
            "pitch": 3,
          }),
          await gc["waitTicks"](2));
      }
    }
    [lI(6453)]() {
      const Dw = lI;
      (this[Dw(2289)](),
        this[Dw(5046)](1, 0),
        this["spawnOrb"](2, 1),
        this["spawnOrb"](2, 2));
    }
  },
  gj = class extends fx {
    constructor(kM) {
      const Dx = lI;
      (super(kM),
        (this[Dx(6460)] = kM),
        ((this["entity"] = kM),
        (this[Dx(2277)] = bB(kM, Dx(3412))),
        kM["triggerEvent"](Dx(5706)),
        cf[Dx(3026)](this),
        this["updateNameTag"](),
        this[Dx(6292)] && this[Dx(5708)](false),
        kM[Dx(1728)] === "About04" &&
          this[Dx(3574)]["activateCode"](
            Dx(3279),
          )));
    }
    ["entity"];
    [lI(2277)];
    [lI(869)];
    [lI(2959)];
    ["_masterManager"];
    ["_playerCustomization"];
    [lI(4635)];
    [lI(3522)];
    [lI(3236)];
    [lI(4814)];
    ["_title"];
    [lI(4842)];
    ["_zLevel"];
    [lI(4270)];
    [lI(2106)];
    get [lI(5155)]() {
      const Dy = lI;
      return (
        this[Dy(869)] || (this[Dy(869)] = new gh(this)),
        this[Dy(869)]
      );
    }
    get [lI(2921)]() {
      const Dz = lI;
      return (
        this["_kiSense"] ||
          (this[Dz(2959)] = new g5(this)),
        this["_kiSense"]
      );
    }
    get [lI(1904)]() {
      const DA = lI;
      return (
        this[DA(729)] || (this[DA(729)] = new fH(this)),
        this["_masterManager"]
      );
    }
    get [lI(4135)]() {
      const DB = lI;
      return (
        this[
          "_playerCustomization"
        ] || (this[DB(1027)] = new fL(this)),
        this[DB(1027)]
      );
    }
    get ["quests"]() {
      const DC = lI;
      return (
        this[DC(4635)] || (this[DC(4635)] = new fZ(this)),
        this["_quests"]
      );
    }
    get ["race"]() {
      const DD = lI;
      return (
        this[DD(2412)] || this["loadRace"](),
        this[DD(2412)]
      );
    }
    get [lI(3574)]() {
      const DE = lI;
      return (
        this[DE(3522)] || (this[DE(3522)] = new cj(this)),
        this[DE(3522)]
      );
    }
    get ["skillsContainer"]() {
      const DF = lI;
      return (
        this[DF(3236)] ||
          ((this[DF(3236)] = new dL(this)),
          this[DF(3236)][
            "updateSideBar"
          ]()),
        this[DF(3236)]
      );
    }
    get ["statusIndicator"]() {
      const DG = lI;
      return (
        this[DG(4814)] || (this[DG(4814)] = new g0(this)),
        this[DG(4814)]
      );
    }
    get [lI(1045)]() {
      const DH = lI;
      return (
        this["_title"] || (this[DH(701)] = new g1(this)),
        this[DH(701)]
      );
    }
    get ["trainingPoints"]() {
      const DI = lI;
      return (
        this["_trainingPoints"] ||
          (this[
            "_trainingPoints"
          ] = new g6(this)),
        this[DI(4842)]
      );
    }
    get [lI(2464)]() {
      const DJ = lI;
      return (
        this[DJ(1828)] ||
          (this["_zLevel"] = new g9(this)),
        this[DJ(1828)]
      );
    }
    get [lI(2224)]() {
      const DK = lI;
      return (
        this[DK(4270)] || (this[DK(4270)] = new fK(this)),
        this[DK(4270)]
      );
    }
    get ["hasInitialized"]() {
      const DL = lI;
      return !!this[DL(1715)][DL(754)](DL(2267));
    }
    get [lI(2908)]() {
      const DM = lI;
      let kM = this[DM(3484)](),
        kN = kM ? kM[DM(1665)] === false : false,
        kO = this[DM(6460)][DM(1479)]() === bN[DM(5819)];
      return this[DM(6292)] || kN || kO;
    }
    get [lI(4253)]() {
      const DN = lI;
      return !!this[DN(6460)]["getProperty"](
        "dbe:is_armor_visible",
      );
    }
    set [lI(4253)](kM) {
      const DO = lI;
      this[DO(6460)][DO(874)](
        "dbe:is_armor_visible",
        kM,
      );
    }
    get [lI(4538)]() {
      const DP = lI;
      return [bN[DP(5499)], bN["Survival"]][
        DP(1544)
      ](this[DP(6460)][DP(1479)]());
    }
    get [lI(4875)]() {
      return !!this[
        "getCurrentFusion"
      ]();
    }
    [lI(3484)]() {
      const DQ = lI;
      if (this[DQ(1715)][DQ(6223)](DQ(2404))) return new fX(this);
    }
    [lI(519)]() {
      const DR = lI;
      return aM[DR(2607)](this[DR(3989)], bM["Offhand"]);
    }
    [lI(6309)]() {
      const DS = lI;
      if (this[DS(6292)]) return;
      (this["setKnockoutState"](
        true,
      ),
        this[DS(934)][DS(5954)](),
        this[DS(5607)][DS(5166)]());
      let kM = this["runInterval"](() => {
        const DT = DS;
        this[DT(2086)][DT(1457)] >= 15 &&
          (this[DT(5708)](false), this[DT(1128)](kM));
      }, 20);
    }
    async ["initialize"]() {
      const DU = lI;
      let { quests: kM } = this,
        kN = cA[DU(1219)](0, cy["Main"]);
      (kN && kM[DU(1404)](kN["id"]),
        this[DU(5607)][DU(1886)](),
        this[
          "recoverConstitution"
        ](),
        this[DU(1715)][DU(2561)](DU(2267), true),
        c4["displayForm"](
          this["player"],
          DU(561),
        ));
    }
    ["reset"]() {
      const DV = lI;
      bP[DV(5106)](() => {
        const DW = DV;
        let kM = [
          DW(5665),
          DW(4287),
          DW(3272),
          DW(4769),
          "dbe:customization_1",
          "dbe:customization_2",
          "dbe:customization_3",
          DW(520),
          "dbe:ki_attack_color_1",
          DW(4341),
          "dbe:aura_sound",
          DW(2779),
          DW(1996),
          DW(1759),
          "dbe:dragon_radar_location",
          DW(2218),
          DW(6417),
          DW(1897),
          "dbe:is_armor_visible",
          DW(2750),
          "dbe:is_defending",
          DW(4668),
          "dbe:is_knocked_out",
          "dbe:kaioken",
          "dbe:ki_scythe",
          "dbe:race",
          DW(1444),
          DW(3470),
          DW(6372),
        ];
        for (let kN of kM) this["entity"][DW(930)](kN);
        for (let kO of this[DW(6460)][DW(5138)]())
          kO["startsWith"](DW(5554)) &&
            this[DW(6460)][DW(5118)](kO);
        (this["data"]["clear"](),
          fx[DW(1008)](this[DW(6460)]));
      });
    }
    [lI(5141)](kM) {
      const DX = lI;
      let kN = eN[DX(754)](kM)?.[DX(6210)]();
      if (kN) {
        ((this[DX(2412)] = new eO(kN)),
          this["attributes"][DX(4340)][
            DX(988)
          ](),
          this["attributes"][DX(4340)][
            DX(1050)
          ](),
          this[DX(6207)]["modifiers"][
            "applyRacialModifiers"
          ](),
          this[DX(934)][DX(4981)](),
          this[DX(5607)][DX(5166)]());
        for (let kO of this[DX(2412)][DX(4740)])
          this[DX(5607)][DX(5052)](kO);
        bP[DX(5106)](() => {
          const DY = DX;
          (this[DY(3989)][DY(874)](DY(781), kM),
            (this[
              "playerCustomization"
            ][DY(5484)] = eN[DY(3547)](kM) ?? 0));
        });
      } else throw new eL(kM);
    }
    ["spawnShadowDummy"]() {
      const DZ = lI;
      let kM = this[DZ(6460)][DZ(4138)][DZ(5264)](
          DZ(1418),
          this[DZ(6460)]["location"],
        ),
        kN = fy(kM);
      if (kN) {
        let kO = this["ki"][DZ(2699)]();
        kN["ki"][
          "setCurrentAura"
        ](kO);
        for (let kR of kN["attributes"][
          DZ(6306)
        ]()) {
          let kS = this[DZ(6207)][DZ(1248)](kR["id"]);
          kR["setValue"](
            kS?.["modifiedValue"] ?? 1,
          );
        }
        let kQ = this[DZ(6460)][DZ(1473)]();
        ((kM[DZ(2547)] = this["player"][DZ(2547)]),
          kM[DZ(918)](
            { "x": kQ["x"] * 5, "z": kQ["z"] * 5 },
            0,
          ));
      }
      return kM;
    }
    ["teleportToSpawnPoint"]() {
      const E0 = lI;
      let kM = b5[E0(5303)]["overworld"],
        kN = this[E0(6460)][E0(1021)]() || bQ[E0(2130)](),
        kO =
          kM["getTopmostBlock"](
            kN,
          );
      if (kO) {
        let kQ = {
          "x": kO["x"],
          "y": kO["y"] + 1,
          "z": kO["z"],
        };
        this["player"][E0(5443)](kQ, {
          "dimension": kM,
        });
      }
    }
    [lI(5623)]() {
      const E1 = lI;
      let kM = this[E1(3574)][E1(4836)](E1(741)) ? E1(4508) : "",
        kN = this[E1(3484)](),
        kO = kN ? kN[E1(1728)] : this["player"][E1(1728)];
      bP[E1(5106)](
        () => (this[E1(6460)]["nameTag"] = "" + kO + kM),
      );
    }
    ["updateTrainingWeight"]() {
      const E2 = lI;
      let kM = this[E2(519)]()?.[E2(4944)];
      this[E2(2106)] !== kM &&
        ((this[
          "currentTrainingWeight"
        ] = kM),
        this[E2(6207)][E2(887)]());
    }
    [lI(5708)](kM) {
      const E3 = lI;
      bP[E3(5106)](() => {
        const E4 = E3;
        let { player: kN } = this;
        (kM
          ? cb[E4(621)](this["player"], {
              "id": "knocked",
              "permissionCategories":
                [bO[E4(3730)], bO[E4(1536)]],
            })
          : cb[E4(5308)](this[E4(6460)], E4(1713)),
          kM
            ? kN[E4(3715)][E4(585)](
                bT["ThirdPerson"],
              )
            : kN[E4(3715)][E4(2772)](),
          kN[E4(874)](E4(5971), kM));
      });
    }
  };
function gk(kM) {
  const E5 = lI;
  let kN = fx[E5(5816)](kM);
  if (kN instanceof gj) return kN;
  throw new Error(E5(5371));
}
var gm = class {
    [lI(6186)](kM) {
      const E6 = lI;
      let { damageSource: kN, hurtEntity: kO } = kM,
        { cause: kQ, damagingEntity: kR } = kN,
        { dimension: kS, location: kT } = kO,
        kV = fy(kO),
        kW = kQ === bI["entityAttack"];
      if (kW && kR) {
        let kY = fy(kR);
        kY &&
          (kY[E6(756)] &&
            (kM[E6(4577)] = gp[
              "calculateModifiedMeleeDamage"
            ](kY, kM["damage"])),
          kY[E6(4377)] &&
            bL["run"](() => {
              const E7 = E6;
              kM[E7(4045)] || kY[E7(5945)][E7(6234)]([kO]);
            }));
      }
      if (kV) {
        let { combo: kZ, guard: l0, health: l1 } = kV;
        if (kQ === bI[E6(2640)]) {
          kM["cancel"] = true;
          return;
        }
        if (kW && kR) {
          if (kV[E6(3830)][E6(2532)]) {
            ((kM[E6(4045)] = true),
              bL[E6(5106)](() =>
                l0["tryBreakGuard"](kR),
              ));
            return;
          }
          if (l0[E6(4284)](kR)) {
            ((kM[E6(4045)] = true), bL[E6(5106)](() => l0[E6(3491)]()));
            return;
          }
        }
        if (kV instanceof gj) {
          let { dimension: l2, location: l4 } = kO;
          if (
            kV[
              "getCurrentFusion"
            ]()?.["isController"] === false
          ) {
            kM[E6(4045)] = true;
            return;
          }
          if (
            kR instanceof bK &&
            cN(l2)[
              "isSafeZoneLocation"
            ](l4)
          ) {
            kM[E6(4045)] = true;
            return;
          }
        }
        (l1[E6(3966)](kM[E6(4577)], kR),
          kZ[E6(6422)](),
          l1[E6(4191)]
            ? bL["run"](() => {
                const E8 = E6;
                (kO[E8(5583)](E8(4914))?.[E8(4191)] ?? 0) <= 0 ||
                  kO[E8(5583)](E8(4914))?.[E8(4820)]();
              })
            : (kM[E6(4577)] = 2000000000));
      }
      bL[E6(5106)](() => {
        const E9 = E6;
        kM[E9(4577)] !== 2000000000 &&
          dj[E9(4020)](
            kS,
            kT,
            E9(5403) + Math[E9(5272)](kM["damage"]),
          );
      });
    }
    [lI(4018)](kM, kN) {
      const Eb = lI;
      let { attributes: kO, combo: kQ, ki: kR, masteries: kS, skills: kT } = kM,
        kV = kO[Eb(1121)][Eb(1856)](
          "melee_damage",
        ),
        kW = kT[Eb(6289)]();
      for (let kY of kW)
        kY[Eb(5904)] &&
          (kY["kiDrainTrigger"] ===
            Eb(1793) &&
            (kR[Eb(4191)] >= kY[Eb(4745)]
              ? kR[Eb(4380)](kY[Eb(4745)])
              : kY[Eb(3859)]()),
          kY["masteryOptions"] &&
            kY[Eb(5614)][Eb(4696)] === "on_hit" &&
            (kS["getMastery"](kY["id"])?.[
              "addPercentage"
            ](1),
            kO[Eb(887)]()));
      if (kV instanceof ff) {
        let kZ =
          this[
            "getModifiedSkillDamage"
          ](kM);
        return (kN + kV["value"] + kZ) * kQ[Eb(1893)];
      }
      return kN;
    }
    [lI(608)](kM) {
      const Ec = lI;
      if (aM[Ec(2607)](kM[Ec(3989)], bJ["Mainhand"]))
        return 0;
      let kN = kM[Ec(5607)]
          [Ec(6008)]("weapon")
          [Ec(3166)](({ baseDamage: kR, isEnabled: kS }) => kS && kR > 0)
          [Ec(5162)]((kR, kS) => kR + kS[Ec(1972)], 0),
        { attributes: kO } = kM,
        kQ = kO[Ec(1248)](Ec(3512))?.[Ec(4770)] ?? 1;
      return kN * kQ;
    }
  },
  gp = new gm();
import {
  Block as gq,
  EquipmentSlot as gu,
  Player as gv,
  world as gw,
} from "@minecraft/server";
var gx = class lB {
    static [lI(3816)](kM) {
      const Ef = lI;
      return !!kM[Ef(5491)](Ef(1693));
    }
    static [lI(5967)]() {
      const Eg = lI;
      let kM = Math[Eg(5272)](Math[Eg(2667)]() * 1000000);
      return Eg(5460) + Date[Eg(6357)]() + "_" + kM;
    }
    static ["generateLore"](kM) {
      const Eh = lI;
      if (kM instanceof gq)
        return [
          {
            "rawtext": [
              { "text": "\u00a7r\u00a77" },
              { "translate": kM[Eh(5536)] },
            ],
          },
        ];
      let kN = kM[Eh(5162)]((kO, kQ) => {
        const Ej = Eh;
        let kR = kQ[Ej(2547)] || kQ[Ej(5536)];
        return ((kO[kR] = (kO[kR] || 0) + 1), kO);
      }, {});
      return Object[Eh(5670)](kN)[Eh(6251)](([kO, kQ]) => ({
        "rawtext": [
          { "text": Eh(717) },
          { "translate": kO },
          { "text": " x" + kQ },
        ],
      }));
    }
    static [lI(2141)](kM) {
      const Ek = lI;
      let kN = String(kM[Ek(5491)](Ek(1693)));
      return gw[
        "structureManager"
      ][Ek(754)](kN);
    }
    static [lI(4139)](kM, kN, kO, kQ) {
      const Em = lI;
      let kR = lB[Em(2141)](kN);
      kR &&
        (gw[Em(1879)][Em(5049)](kR, kO, kQ),
        kN[Em(1737)](void 0),
        kN[Em(679)](Em(1693)),
        kO[Em(3842)](
          "dbe:hoi_poi_capsule_spawn",
          kQ,
        ),
        kO[Em(364)](
          "common.explode",
          kQ,
          { "pitch": 2 },
        ),
        aP[
          "tryDamageHeldItem"
        ](kM, 1),
        kM[Em(5583)](Em(547))?.[Em(6407)](gu[Em(1866)], kN));
    }
    static [lI(5352)](kM, kN, kO) {
      const Ep = lI;
      if (kO["length"]) {
        let { dimension: kQ, location: kR } = kO[0],
          kS = this[Ep(5967)](),
          kT = gw[Ep(1879)][Ep(6079)](kS, kQ, kR, kR, {
            "includeBlocks": false,
          });
        (kN["setLore"](this[Ep(4197)](kO)),
          kN[Ep(679)](Ep(1693), kS),
          kT[Ep(2747)](),
          kM[Ep(5583)](Ep(547))?.[Ep(6407)](gu[Ep(1866)], kN));
        for (let kV of kO) kV["remove"]();
      }
    }
    static ["tryStoreBlock"](
      kM,
      kN,
      kO,
    ) {
      const Eq = lI;
      let kQ = cN(kM["dimension"])[Eq(4228)](
          kM,
          kO[Eq(1072)],
        ),
        kR = kN[Eq(5583)](
          "dbe:hoi_poi_capsule",
        );
      if (kQ && kR) {
        let { dimension: kS, location: kT } = kO,
          kV = this[Eq(5967)](),
          kW = gw[
            "structureManager"
          ]["createFromWorld"](
            kV,
            kS,
            kT,
            kT,
            {
              "includeEntities":
                false,
            },
          );
        (kN["setLore"](this[Eq(4197)](kO)),
          kN[Eq(679)](Eq(1693), kV),
          kW[Eq(2747)](),
          kO[Eq(5583)](
            "minecraft:inventory",
          )?.[Eq(1843)]?.[Eq(4259)](),
          kO["setType"](Eq(1422)),
          kM[Eq(5583)](Eq(547))?.[Eq(6407)](
            gu["Mainhand"],
            kN,
          ));
      }
    }
    static [lI(4008)](kM, kN, kO) {
      const Eu = lI;
      let kQ = cN(kM["dimension"])[Eu(4228)](
          kM,
          kO,
        ),
        kR = kN[Eu(5583)](
          "dbe:hoi_poi_capsule",
        );
      if (kQ && kR) {
        let kS = kN[Eu(5583)](Eu(4276)),
          { exclude_families: kT } = kR[Eu(1988)][Eu(1062)];
        if (kS?.[Eu(6117)](kM) || this[Eu(3816)](kN)) return;
        let { dimension: kV } = kM,
          kW = k[Eu(5272)](kO),
          kY = kV[Eu(1024)]({
            "excludeTypes": [Eu(3421)],
            "excludeFamilies": kT,
            "location": kW,
            "volume": new l(1, 1, 1),
          });
        (kY["forEach"]((kZ) => kZ[Eu(5443)](kO)),
          this[Eu(5352)](kM, kN, kY),
          kS?.[Eu(4860)](kM));
      }
    }
  },
  gy = class {
    constructor() {
      const Ev = lI;
      this[Ev(5283)] = this[Ev(5283)]["bind"](this);
    }
    [lI(5283)]({ block: kM, blockFace: kN, itemStack: kO, source: kQ }) {
      const Ew = lI;
      if (kQ instanceof gv) {
        if (
          !cN(kM[Ew(4138)])[Ew(4228)](
            kQ,
            kM["location"],
          )
        )
          return;
        let kR = kO["getComponent"](
          Ew(4276),
        );
        if (kR?.[Ew(6117)](kQ)) return;
        if (
          (kR?.[Ew(4860)](kQ), gx["isStoring"](kO))
        ) {
          let kS = k[Ew(1468)](
            kM["location"],
            aS[Ew(3818)](kN),
          );
          gx[Ew(4139)](
            kQ,
            kO,
            kM["dimension"],
            kS,
          );
        } else
          gx["tryStoreBlock"](
            kQ,
            kO,
            kM,
          );
      }
    }
  };
import { dragonBallsData as gz } from "./data/dragon_balls_data.js";
import {
  system as gA,
  world as gB,
} from "@minecraft/server";
var gC = class {
    constructor(kM, kN, kO) {
      const Ex = lI;
      ((this[
        "dragonBallConfig"
      ] = kM),
        (this[Ex(6345)] = kN),
        (this[Ex(358)] = kO));
    }
    get ["cooldown"]() {
      const Ey = lI;
      return this[Ey(2509)]["cooldownMs"];
    }
    get ["detectableByRadar"]() {
      const Ez = lI;
      return this[Ez(2509)][Ez(1231)] ?? true;
    }
    get ["id"]() {
      const EA = lI;
      return this[
        "dragonBallConfig"
      ][EA(4650)];
    }
    get [lI(3978)]() {
      const EB = lI;
      return this[EB(6345)]["isPetrified"];
    }
    get [lI(5530)]() {
      const EC = lI;
      return this[EC(6345)][EC(2992)]
        ? Date[EC(6357)]() - this[EC(6345)][EC(2992)] >= this[EC(4540)]
        : true;
    }
    get ["isUsed"]() {
      const ED = lI;
      return typeof this[ED(6345)][ED(2992)] == ED(2055);
    }
    get [lI(6459)]() {
      const EE = lI;
      return (
        this[
          "dragonBallConfig"
        ][EE(6459)] ?? 1
      );
    }
    get [lI(6327)]() {
      const EF = lI;
      return this[EF(2509)][EF(6327)];
    }
    get [lI(5842)]() {
      const EG = lI;
      return this[
        "dragonBallConfig"
      ][EG(5842)];
    }
    get [lI(431)]() {
      const EH = lI;
      return this[EH(2509)][EH(431)];
    }
    get [lI(4579)]() {
      const EI = lI;
      return this[EI(2509)][EI(4579)];
    }
    [lI(1177)](kM) {
      const EJ = lI;
      return this[EJ(6345)][EJ(3538)][EJ(3166)](
        (kN) => kN[EJ(2413)] === kM["id"],
      );
    }
    [lI(5248)]() {
      const EK = lI;
      return this[EK(6345)][EK(3538)][EK(1769)];
    }
    [lI(2294)]() {
      const EL = lI;
      return this[EL(6345)];
    }
    [lI(3591)]() {
      const EM = lI;
      ((this[EM(6345)]["isPetrified"] =
        true),
        (this[EM(6345)][EM(2992)] = Date[EM(6357)]()),
        this[EM(358)]["save"]());
    }
    ["restore"]() {
      const EN = lI;
      ((this[EN(6345)][EN(3978)] = false),
        delete this[EN(6345)][EN(2992)],
        this[EN(358)][EN(1141)]());
    }
    ["spawnInstance"](kM, kN) {
      const EO = lI;
      (this[EO(6345)][EO(3538)][EO(4079)]({
        "dimensionId": kM["id"],
        "location": kN,
        "placed": false,
        "typeId": this["id"],
      }),
        this[
          "dragonBallManager"
        ][EO(1141)]());
    }
    [lI(1061)]() {
      const EP = lI;
      let { isPetrified: kM, isPetrificationExpired: kN, isUsed: kO } = this,
        kQ = this[EP(5248)](),
        kR = false;
      ((kQ === 0 || (kM && kN)) &&
        (this["restore"](),
        this["spawnAll"]()),
        !kM && kO && this[EP(3591)]());
      for (let kS of this[EP(6345)]["tracked"]) {
        let kT = gB["getDimension"](
            kS[EP(2413)],
          ),
          kV = kT[EP(3377)](kS[EP(1072)]);
        kV &&
          (kS[EP(5628)] &&
            kV[EP(4944)] !== this["id"] &&
            (kV[EP(4475)](EP(1422)),
            this[EP(6345)][EP(3538)][EP(3221)](
              this[EP(6345)]["tracked"][EP(4550)](kS),
              1,
            ),
            (kR = true)),
          kS[EP(5628)] ||
            (kR = this[
              "tryPlaceDragonBall"
            ](kT, kS)));
      }
      kR && this[EP(358)][EP(1141)]();
    }
    [lI(4237)](kM) {
      const EQ = lI;
      return (
        gB[EQ(1054)](kM[EQ(2413)])
          [EQ(2790)](kM[EQ(1072)])
          ?.[EQ(5681)]() || kM[EQ(1072)]
      );
    }
    [lI(3801)](kM) {
      const ER = lI;
      let kN = Math["random"]() * (kM * 2) - kM,
        kO = Math[ER(2667)]() * (kM * 2) - kM,
        kQ = new l(kN, 0, kO);
      return k["floor"](kQ);
    }
    ["spawnAll"]() {
      const ES = lI;
      let kM = this[ES(5248)]();
      for (let kN of this[
        "dragonBallConfig"
      ]["spawnRules"])
        for (
          let kO = kM;
          kO < this["requiredBalls"];
          kO++
        ) {
          let kQ = this[ES(3801)](kN[ES(4335)]),
            kR = gB[ES(1054)](
              kN["dimensionId"],
            );
          this[ES(2614)](kR, kQ);
        }
    }
    [lI(5362)](kM, kN) {
      const ET = lI;
      let kO =
        this[
          "findValidSpawnLocation"
        ](kN);
      ((kN["location"] = kO),
        (kN["placed"] = true));
      try {
        return (kM?.[ET(3380)](kO, this["id"]), true);
      } catch {
        return false;
      }
    }
  },
  gD = class {
    [lI(4737)];
    [lI(4828)] = new Map();
    [lI(6345)] = [];
    constructor() {
      gA["run"](() => {
        const EU = d;
        this[EU(4737)] = bB(gB, EU(5374));
        let kM = this[EU(4737)]["get"](
          "dragon_balls",
        );
        (Array[EU(591)](kM) && (this[EU(6345)] = kM),
          this[
            "loadDragonBalls"
          ]());
      });
    }
    [lI(5687)](kM) {
      const EV = lI;
      return this[EV(4828)]["get"](kM);
    }
    ["getDragonBallBySourceTypeId"](
      kM,
    ) {
      const EW = lI;
      return this[EW(4116)]()[EW(1157)](({ sourceId: kN }) => kN === kM);
    }
    [lI(4116)]() {
      const EX = lI;
      return [...this[EX(4828)][EX(1264)]()];
    }
    [lI(1489)](kM, kN) {
      const EY = lI;
      let kO =
          this["getDragonBalls"](),
        kQ = [];
      for (let kR of kO)
        !kR[EY(1231)] || kR[EY(3978)] || kQ[EY(4079)](...kR[EY(1177)](kM));
      return kQ[EY(4920)]((kS, kT) => {
        const EZ = EY;
        let kV = k[EZ(858)](kN, kS[EZ(1072)]),
          kW = k[EZ(858)](kN, kT[EZ(1072)]);
        return kV - kW;
      });
    }
    ["save"]() {
      const F0 = lI;
      ((this["state"] = this[
        "getDragonBalls"
      ]()["map"]((kM) => kM["getState"]())),
        this[F0(4737)]?.["set"](F0(1421), this[F0(6345)]));
    }
    [lI(5032)]() {
      const F1 = lI;
      for (let kM of gz) {
        let kN = this[F1(6345)][F1(1157)](
            ({ typeId: kQ }) => kQ === kM[F1(4650)],
          ) ?? {
            "isPetrified": false,
            "tracked": [],
            "typeId": kM[F1(4650)],
          },
          kO = new gC(kM, kN, this);
        this["dragonBallMap"][F1(2561)](
          kM["blockId"],
          kO,
        );
      }
    }
  },
  gE = new gD();
import {
  ItemStack as gF,
  system as gG,
} from "@minecraft/server";
var gH = class extends cQ {
  [lI(748)];
  [lI(5536)];
  constructor(kM, kN, kO) {
    const F2 = lI;
    (super(kM, kN, kO), (this["taskData"] = kN));
    try {
      this["localizationKey"] =
        new gF(kN[F2(1824)])[F2(5536)];
    } catch {
      this["localizationKey"] =
        kN[F2(1824)];
    }
  }
  get [lI(6254)]() {
    return false;
  }
  get [lI(1270)]() {
    const F3 = lI;
    return this[F3(748)][F3(1270)];
  }
  get [lI(3055)]() {
    const F4 = lI;
    return this[F4(748)][F4(1824)];
  }
  get ["removeItemsOnComplete"]() {
    const F5 = lI;
    return (
      this[F5(748)][
        "removeItemsOnComplete"
      ] ?? true
    );
  }
  get [lI(5926)]() {
    const F6 = lI;
    return this[F6(748)]["count"] ?? 1;
  }
  [lI(1377)]() {
    const F7 = lI;
    let { deliverToNpc: kM } = this;
    return {
      "rawtext": [
        {
          "translate": kM
            ? F7(1081)
            : "quest.objective.collect_item",
          "with": {
            "rawtext": [
              { "translate": this[F7(5536)] },
              kM
                ? {
                    "translate":
                      F7(656) +
                      kM["replace"](F7(6067), "") +
                      F7(3663),
                  }
                : {},
            ],
          },
        },
      ],
    };
  }
  ["onComplete"]() {
    const F8 = lI;
    this[
      "removeItemsOnComplete"
    ] &&
      gG[F8(5106)](() => {
        const F9 = F8;
        let { player: kM } =
          this[F9(828)][F9(854)]["dbePlayer"];
        kM[F9(4705)](
          F9(5025) + this[F9(3055)] + F9(2671) + this[F9(5926)],
        );
      });
  }
  [lI(4333)]() {
    const Fb = lI;
    if (!this["isCompleted"]) {
      let kM = this[Fb(1080)]();
      this["setProgress"](kM);
    }
  }
  [lI(1080)]() {
    const Fc = lI;
    let { player: kM } =
        this[Fc(828)][Fc(854)]["dbePlayer"],
      kN = kM[Fc(5583)](Fc(441)),
      kO = 0;
    if (kN) {
      let { container: kQ } = kN;
      aP[Fc(5911)](kQ, (kR, kS) => {
        const Ff = Fc;
        kS["typeId"] === this[Ff(3055)] &&
          (kO += kS[Ff(6137)]);
      });
    }
    return kO;
  }
};
import {
  Player as gI,
  system as gJ,
} from "@minecraft/server";
function d(b, c) {
  b = b - 354;
  const e = a();
  let f = e[b];
  return f;
}
import { system as gK } from "@minecraft/server";
var gL = class lC {
  constructor(kM) {
    const Fg = lI;
    ((this[Fg(3989)] = kM),
      ((this[Fg(2427)] = { "steering": 0 }),
      gK[Fg(560)](() => {
        const Fh = Fg;
        kM[Fh(1617)] && this[Fh(1044)]();
      })));
  }
  static [lI(4040)] = new WeakMap();
  [lI(2427)];
  [lI(488)];
  [lI(867)] = 0;
  ["rollDiff"] = 0;
  [lI(5716)] = {
    "frontLeft": 0,
    "frontRight": 0,
    "backLeft": 0,
    "backRight": 0,
    "center": 0,
  };
  get [lI(1838)]() {
    return 40;
  }
  static [lI(5816)](kM) {
    const Fj = lI;
    if (!this[Fj(4040)]["has"](kM)) {
      let kN = new lC(kM);
      lC["instances"][Fj(2561)](kM, kN);
    }
    return lC["instances"][Fj(754)](kM);
  }
  get ["isDrifting"]() {
    const Fk = lI;
    return (
      this[Fk(907)][Fk(4233)]["y"] < 0 &&
      this[Fk(907)][Fk(2278)] > 0.2
    );
  }
  get ["movement"]() {
    const Fm = lI;
    return (
      this["_movement"] ||
        (this[Fm(488)] = new gP(this)),
      this[Fm(488)]
    );
  }
  [lI(4523)]() {
    const Fp = lI;
    let kM = this[Fp(3989)][Fp(5583)](Fp(5307));
    return kM ? kM["getRiders"]() : [];
  }
  ["setSteering"](kM) {
    const Fq = lI;
    ((this[Fq(2427)][Fq(5022)] = i(kM, -1, 1)),
      this["entity"][Fq(874)](
        Fq(1801),
        this[Fq(2427)][Fq(5022)] * this[Fq(1838)],
      ));
  }
  [lI(1945)]() {
    const Fu = lI;
    return this[Fu(2427)][Fu(5022)];
  }
  async [lI(1044)]() {
    const Fv = lI;
    let { location: kM } = this[Fv(3989)],
      kN = this[Fv(3989)]["getRotation"](),
      kO = {},
      kQ = {
        "frontLeft": {
          "x": -0.75,
          "y": 2,
          "z": 0.5,
        },
        "frontRight": {
          "x": 0.75,
          "y": 2,
          "z": 0.5,
        },
        "backLeft": {
          "x": -0.75,
          "y": 2,
          "z": -0.5,
        },
        "backRight": {
          "x": 0.75,
          "y": 2,
          "z": -0.5,
        },
        "center": { "x": 0, "y": 2, "z": 0 },
      };
    for (let [kY, kZ] of Object["entries"](kQ)) {
      let l0 = k["rotateY"](
          kZ,
          -(kN["y"] * (Math["PI"] / 180)),
        ),
        l1 = k[Fv(1468)](kM, l0),
        l2 = this[Fv(3989)][Fv(4138)][Fv(5264)](
          "dbe:location",
          l1,
        );
      (l2[Fv(3995)]({ "x": 0, "y": -100, "z": 0 }),
        (kO[kY] = l2));
    }
    await gK[Fv(3214)](1);
    let kR =
        kO[Fv(5827)][Fv(1072)]["y"] - this[Fv(3989)][Fv(1072)]["y"],
      kS =
        kO[Fv(4140)][Fv(1072)]["y"] - this[Fv(3989)][Fv(1072)]["y"],
      kT =
        kO["backLeft"][
          "location"
        ]["y"] - this[Fv(3989)][Fv(1072)]["y"],
      kV =
        kO[Fv(2894)]["location"]["y"] -
        this[Fv(3989)]["location"]["y"],
      kW =
        kO[Fv(1592)][Fv(1072)]["y"] - this[Fv(3989)][Fv(1072)]["y"];
    ((this[Fv(5716)][Fv(5827)] = i(kR, -1, 1)),
      (this[Fv(5716)][Fv(4140)] = i(kS, -1, 1)),
      (this[Fv(5716)][Fv(861)] = i(kT, -1, 1)),
      (this[Fv(5716)][Fv(2894)] = i(kV, -1, 1)),
      (this["sensors"][Fv(1592)] = i(kW, -1, 1)),
      (this[Fv(867)] = (kR + kS) / 2 - (kT + kV) / 2),
      (this["rollDiff"] =
        (kS + kV) / 2 - (kR + kT) / 2));
    for (let l4 of Object[Fv(1264)](kO)) l4[Fv(5526)]();
  }
};
function gM(kM) {
  const Fw = lI;
  return gL[Fw(5816)](kM);
}
var gN = 0.5;
function gO(kM) {
  const Fx = lI;
  let kN = kM[Fx(5583)](Fx(1508));
  if (kN) {
    let { entityRidingOn: kO } = kN;
    if (kO[Fx(4944)] === Fx(3056)) {
      let kQ = gM(kO);
      if (kQ) {
        let kR = kM["inputInfo"][Fx(5860)]();
        kQ[Fx(907)][Fx(3087)](kR);
      }
    }
  }
}
var gP = class {
  constructor(kM) {
    const Fy = lI;
    ((this[Fy(825)] = kM),
      gJ[Fy(560)](() => {
        const Fz = Fy;
        (this[Fz(5630)](), this[Fz(4838)]());
        for (let kN of this[Fz(825)][Fz(4523)]())
          kN instanceof gI &&
            kN[Fz(4865)]["setActionBar"](
              Fz(1308) +
                kM["sensors"][Fz(1592)][Fz(1902)](2) +
                Fz(2859) +
                this[Fz(2278)][Fz(1902)](2) +
                Fz(611) +
                kM["pitchDiff"][Fz(1902)](2) +
                Fz(553) +
                kM["rollDiff"][
                  "toFixed"
                ](2),
            );
      }));
  }
  ["direction"] = { "x": 0, "y": 0 };
  [lI(2278)] = 0;
  get [lI(5471)]() {
    const FA = lI;
    return this[FA(4233)]["x"] !== 0;
  }
  [lI(4219)](kM) {
    const FB = lI;
    this[FB(1979)](this[FB(2278)] + kM);
  }
  [lI(3087)](kM) {
    const FC = lI;
    this[FC(4233)] = kM;
  }
  [lI(1979)](kM) {
    const FD = lI;
    ((this[FD(2278)] = i(kM, -0.1, gN)),
      this[FD(825)][FD(3989)][FD(874)](FD(3632), kM));
  }
  ["applyFriction"](kM, kN) {
    const FE = lI;
    return kM > 0
      ? Math[FE(3506)](0, kM - kN)
      : kM < 0
        ? Math[FE(501)](0, kM + kN)
        : 0;
  }
  [lI(602)]() {
    const FF = lI;
    let { entity: kM, pitchDiff: kN, rollDiff: kO } = this[FF(825)],
      kQ = kM[FF(4069)](),
      kR = 0.05,
      kS = i(Math["abs"](kN) > kR ? kN : 0, -1, 1),
      kT = Math[FF(4926)](kO) > kR ? kO : 0,
      kV =
        this[FF(825)][FF(1945)]() *
        this[FF(825)][
          "maxSteeringAngle"
        ] *
        this["speed"];
    ((kQ["y"] += kV),
      (kQ["x"] = kS * 45),
      this["vehicle"]["entity"][
        FF(5482)
      ](kQ));
  }
  [lI(4838)]() {
    const FG = lI;
    let { entity: kM, sensors: kN } = this[FG(825)],
      kO = (kN[FG(5827)] + kN[FG(4140)]) / 2,
      kQ = kM[FG(1473)](),
      kR = kM[FG(2851)](),
      kS = this[FG(825)]["isDrifting"]
        ? 1
        : 0,
      kT = k["lerp"](kQ, kR, kS);
    (this["vehicle"]["entity"][
      FG(3995)
    ]({
      "x": kT["x"] * this["speed"],
      "y": 0,
      "z": kT["z"] * this[FG(2278)],
    }),
      this[FG(1979)](this[FG(2278)]),
      this[
        "updateMotorSound"
      ]());
  }
  [lI(5630)]() {
    const FH = lI;
    let kM =
        this["vehicle"][
          "getSteering"
        ](),
      kN = this["direction"]["x"];
    if (kN !== 0) {
      let kO = Math[FH(1471)](kM),
        kQ = Math[FH(1471)](kN);
      kO !== 0 && kO !== kQ
        ? this[FH(825)]["setSteering"](
            kM - kN * 0.025,
          )
        : this[FH(825)]["setSteering"](
            kM - kN * 0.05,
          );
    }
    if (
      (this[FH(4233)]["y"] > 0 &&
        this[FH(825)][FH(907)]["addSpeed"](0.0025),
      this[FH(4233)]["y"] !== 0 && !kN)
    ) {
      let kR = this[FH(3519)](kM, 0.05);
      this[FH(825)][FH(1288)](kR);
    }
    if (this["direction"]["y"] === 0) {
      let kS = this[FH(3519)](this[FH(2278)], 0.005);
      this[FH(1979)](kS);
    }
    (this["direction"]["y"] < 0 &&
      this[FH(825)][FH(907)][FH(4219)](
        this[FH(2278)] > 0 ? -0.005 : -0.0025,
      ),
      this[FH(602)]());
  }
  [lI(6005)]() {
    const FI = lI;
    let { entity: kM } = this["vehicle"],
      kN = this[FI(2278)] / gN,
      kO;
    kN > 0.9
      ? (kO =
          "vehicle.motor_idle3")
      : kN > 0.7
        ? (kO =
            "vehicle.motor_idle2")
        : (kO =
            "vehicle.motor_idle1");
    let kQ = 1,
      kR = 0.5 + kN * 0.5;
    (this["vehicle"][FI(961)] &&
      kM[FI(4138)][FI(364)](FI(1582), kM[FI(1072)], {
        "pitch": kQ,
        "volume": kR,
      }),
      kM[FI(4138)][FI(364)](kO, kM[FI(1072)], {
        "pitch": kQ,
        "volume": kR,
      }));
  }
};
import {
  EntityDamageCause as gQ,
  system as gR,
} from "@minecraft/server";
var gS = class {
    [lI(5225)](kM, kN, kO, kQ) {
      const FJ = lI;
      let {
        canCutTail: kR,
        damage: kS,
        entity: kT,
        explosionPower: kV,
        owner: kW,
      } = kM;
      if (!kV && kQ?.["isValid"]) {
        if (kR && Math["random"]() < 0.1) {
          let kY = fy(kQ);
          kY &&
            kY[FJ(4782)]?.["id"] === "saiyan" &&
            !kY[FJ(554)] &&
            kY[FJ(2636)]();
        }
        if (
          !!kQ["applyDamage"](kS, {
            "cause": gQ[FJ(361)],
            "damagingEntity": kW,
          })
        ) {
          let kZ = kT["getVelocity"](),
            l0 = k[FJ(4093)](kZ, 5);
          kQ["applyKnockback"](
            { "x": l0["x"], "z": l0["z"] },
            0,
          );
        }
      }
      gR["run"](() => {
        const FK = FJ;
        kT["isValid"] &&
          (kV &&
            dk[FK(1220)](kN, kO, kV, {
              "breaksBlocks": kM[FK(3807)],
              "damage": kS,
              "damagingEntity": kW,
              "ignoredEntities": kW
                ? [kW]
                : [],
            }),
          dW[
            "getNearbyKiAttacks"
          ](
            kT[FK(4138)],
            kT["location"],
            kM["baseScale"] * 2,
          )[FK(3294)]((l1) => {
            const FL = FK;
            let { dimension: l2, location: l4 } = l1[FL(3989)];
            gT[FL(5225)](l1, l2, l4);
          }),
          kT[FK(5526)]());
      });
    }
  },
  gT = new gS();
import { wish_data as gU } from "./data/wish_data.js";
import {
  EasingType as gV,
  system as gW,
  TimeOfDay as gX,
  world as gY,
} from "@minecraft/server";
import { ActionFormData as gZ } from "@minecraft/server-ui";
var h0 = class {
    constructor(kM) {
      const FM = lI;
      this[FM(768)] = kM;
    }
    get [lI(6137)]() {
      const FN = lI;
      return this[FN(768)][FN(6137)] || 1;
    }
    get [lI(5112)]() {
      const FO = lI;
      return this[FO(768)]["availableIn"];
    }
    get [lI(1728)]() {
      const FP = lI;
      return this[FP(768)][FP(1728)];
    }
    get [lI(2635)]() {
      const FQ = lI;
      return this[FQ(768)][FQ(2635)] ?? {};
    }
    get [lI(6158)]() {
      const FR = lI;
      return this[FR(768)][FR(6158)];
    }
    [lI(1925)]() {
      const FS = lI;
      return {
        "translate": FS(784) + this[FS(1728)],
      };
    }
    [lI(5108)](kM, kN) {}
  },
  h1 = class {
    static [lI(6214)] = new Map();
    static [lI(754)](kM) {
      const FT = lI;
      return this[FT(6214)][FT(754)](kM);
    }
    static [lI(2280)](kM, kN) {
      const FU = lI;
      this["wishesMap"][FU(2561)](kM, kN);
    }
  },
  h2 = class extends h0 {
    [lI(1925)]() {
      const FV = lI;
      return {
        "translate":
          "wish.change_race",
        "with": {
          "rawtext": [
            { "translate": this[FV(1728)] },
          ],
        },
      };
    }
    [lI(5108)](kM) {
      const FW = lI;
      gk(kM)["setRace"](this[FW(1728)]);
    }
  };
import { ItemStack as h3 } from "@minecraft/server";
var h4 = class extends h0 {
    ["getTranslationKey"]() {
      const FX = lI;
      return {
        "translate": new h3(this[FX(1728)])[
          FX(5536)
        ],
      };
    }
    [lI(5108)](kM, kN) {
      const FY = lI;
      let kO = new h3(this[FY(1728)]),
        { maxAmount: kQ } = kO;
      for (let kR = this["amount"]; kR > 0; kR -= kQ)
        ((kO[FY(6137)] = Math[FY(501)](kQ, kR)),
          kO[FY(1737)]([
            {
              "rawtext": [
                { "text": FY(717) },
                { "translate": kN[FY(5536)] },
              ],
            },
          ]),
          kM[FY(4138)][FY(2836)](kO, kM[FY(1072)]));
    }
  },
  h5 = class extends h0 {
    [lI(1925)]() {
      const FZ = lI;
      return {
        "translate":
          "skill." + this[FZ(1728)],
      };
    }
    [lI(5108)](kM) {
      const G0 = lI;
      try {
        gk(kM)[G0(5607)][G0(1791)](this["name"]);
      } catch {}
    }
  },
  h6 = class extends h0 {
    ["grantWish"](kM) {
      const G1 = lI;
      kM[G1(4204)]("dbe_" + this["name"]);
    }
  },
  h7 = class extends h0 {
    [lI(5108)](kM) {
      const G2 = lI;
      gk(kM)[G2(2775)]();
    }
  },
  h8 = class {
    [lI(6214)] = new Map();
    constructor() {
      const G3 = lI;
      (h1["register"](G3(6383), h2),
        h1[G3(2280)](G3(1824), h4),
        h1[G3(2280)](G3(6099), h5),
        h1[G3(2280)](G3(2306), h6),
        h1[G3(2280)]("tail", h7));
      for (let kM of gU) {
        let kN = h1[G3(754)](kM["type"]);
        kN && this[G3(6214)]["set"](kM[G3(1728)], new kN(kM));
      }
    }
    ["getAllWishes"]() {
      const G4 = lI;
      return [...this[G4(6214)][G4(1264)]()];
    }
    [lI(1105)](kM, kN) {
      const G5 = lI;
      return this[G5(1029)]()[G5(3166)](
        (kO) =>
          !(
            !kO[G5(5112)][G5(1544)](kN) ||
            !cv[G5(1223)](kO[G5(2635)], kM) ||
            (kO instanceof h5 &&
              !kM["skills"][G5(4320)](kO[G5(1728)]))
          ),
      );
    }
    async [lI(1363)](kM, kN) {
      const G6 = lI;
      let kO = gE[G6(2432)](kN[G6(4944)]);
      if (kO) {
        for (
          ;
          !(this[G6(4443)](kN) >= kO["maxWishes"]);
        )
          (await this[G6(2520)](kM, kN),
            kM[G6(3715)]["fade"]({
              "fadeColor": {
                "red": 1,
                "green": 1,
                "blue": 1,
              },
              "fadeTime": {
                "fadeInTime": 1,
                "fadeOutTime": 1,
                "holdTime": 0.1,
              },
            }));
        this["finalizeWishes"](
          kM,
          kN,
        );
      }
    }
    [lI(4339)](kM, kN, kO) {
      const G7 = lI;
      let kQ = kN[G7(5264)](kM[G7(431)], kO),
        kR = 32,
        { doDayLightCycle: kS } = gY[G7(4964)];
      if (kS) {
        let kT = gW[G7(560)](() => {
          const G8 = G7;
          let kV = gY[G8(5697)]();
          if (kV < gX[G8(5525)]) {
            if (
              (gY[G8(5134)](Math[G8(501)](240000, kV + 100)),
              gW[G8(5267)] % 40 === 0)
            ) {
              let kW = new l(
                (Math["random"]() - 0.5) * kR + kO["x"],
                kO["y"],
                (Math[G8(2667)]() - 0.5) * kR + kO["z"],
              );
              try {
                kN[G8(5264)](
                  "minecraft:lightning_bolt",
                  kW,
                );
              } catch {}
            }
          } else gW[G8(1128)](kT);
        });
      }
      kN[G7(364)](G7(3483), kO);
      for (let kV of kN[G7(3323)]({
        "location": kO,
        "maxDistance": 128,
      }))
        this[G7(5939)](kV, kQ, kM);
    }
    [lI(2373)](kM, kN) {
      const G9 = lI;
      let { dimension: kO, location: kQ } = kN;
      (kM[G9(3447)]({
        "translate":
          "message.shenron.wishGranted",
      }),
        kO[G9(364)](G9(607), kQ),
        kN["remove"]());
    }
    [lI(4443)](kM) {
      const Gb = lI;
      return (
        fy(kM)?.[Gb(1715)][Gb(754)](
          "wishes_made",
        ) ?? 0
      );
    }
    async [lI(5939)](kM, kN, kO) {
      const Gc = lI;
      let kQ =
        kN[Gc(5583)](
          "minecraft:scale",
        )?.[Gc(5770)] ?? 1;
      (kM[Gc(3715)][Gc(585)](Gc(428), {
        "facingLocation": k[
          Gc(1468)
        ](kN["location"], { "y": 32 * kQ }),
        "location": k[Gc(1468)](
          kN["location"],
          { "x": 32 * kQ, "y": 32 * kQ, "z": 32 * kQ },
        ),
        "easeOptions": {
          "easeTime": 0.5,
          "easeType": gV["InCirc"],
        },
      }),
        kO["spawnSound"] &&
          (kM[Gc(4801)](kO["spawnSound"], {
            "fade": 1,
          }),
          aM[Gc(2746)](kM, 0.5, 5)),
        await gW[Gc(3214)](40),
        kO[Gc(5842)] && kN[Gc(5939)](kO[Gc(5842)]),
        await gW[Gc(3214)](200),
        kM[Gc(3715)][Gc(5433)]({
          "fadeColor": {
            "red": 1,
            "green": 1,
            "blue": 1,
          },
          "fadeTime": {
            "fadeInTime": 0.5,
            "fadeOutTime": 0.5,
            "holdTime": 0.5,
          },
        }),
        await gW[Gc(3214)](15),
        kM[Gc(3715)][Gc(2772)]());
    }
    async [lI(2520)](kM, kN) {
      return new Promise((kO) => {
        const Gf = d;
        let kQ = gk(kM),
          kR = this[Gf(1105)](kQ, kN[Gf(4944)]),
          kS = new gZ();
        (kS[Gf(1045)](Gf(4692)), kS[Gf(5899)](""));
        for (let kT of kR) kS[Gf(991)](kT[Gf(1925)]());
        gW[Gf(5106)](() => {
          const Gg = Gf;
          kS[Gg(3492)](kM)["then"]((kV) => {
            const Gh = Gg;
            if (kV[Gh(817)]) return;
            let kW = kV["selection"];
            if (typeof kW == Gh(2055) && kN[Gh(1617)]) {
              let kY = fy(kN),
                kZ =
                  (kY?.[Gh(1715)][Gh(754)](
                    "wishes_made",
                  ) ?? 0) + 1;
              (kR[kW][Gh(5108)](kM, kN),
                kY?.[Gh(1715)]["set"](Gh(714), kZ),
                kO());
            }
          });
        });
      });
    }
  },
  h9 = new h8(),
  hb = class {
    [lI(4551)](kM) {
      const Gj = lI;
      let kN = gE[
          "getRadarDetectableBalls"
        ](kM[Gj(4138)], kM[Gj(1072)])[0],
        kO = 0,
        kQ = 0;
      if (kN) {
        let kR = kM[Gj(1473)](),
          kS = this[Gj(952)](kN[Gj(1072)], kM[Gj(1072)], kR);
        ((kO = -i(kS["x"], -64, 64)),
          (kQ = i(kS["z"], -64, 64)),
          aP[Gj(5644)](kM, 1));
      }
      kM[Gj(874)](Gj(1961), +("" + (kO + 164) + (kQ + 164)));
    }
    [lI(952)](kM, kN, kO) {
      const Gk = lI;
      let { x: kQ, z: kR } = kM,
        kS = new l(kQ - kN["x"], 0, kR - kN["z"]);
      return {
        "x": Math[Gk(3864)](
          -kS["x"] * kO["z"] + kS["z"] * kO["x"],
        ),
        "z": Math["round"](
          -kS["z"] * kO["z"] - kS["x"] * kO["x"],
        ),
      };
    }
  },
  hc = new hb();
import { CONFIG as hf } from "./config/config.js";
var hg = class {
    [lI(1518)](kM, kN) {
      const Gm = lI;
      switch (kN[Gm(4944)]) {
        case Gm(6076):
          this[Gm(6384)](kM);
          break;
        case Gm(4241):
          this[Gm(6187)](kM);
          break;
        case Gm(4518):
          this[
            "applySenzuBeanEffect"
          ](kM);
          break;
        default:
          this[Gm(4729)](kM, kN);
          break;
      }
    }
    ["applyDefaultFoodEffect"](
      kM,
      kN,
    ) {
      const Gp = lI;
      let { attributes: kO, health: kQ, ki: kR } = kM,
        kS = kO["stats"][Gp(1856)](Gp(5899)),
        kT = kO[Gp(1121)][Gp(1856)](Gp(2362));
      if (kS && kT) {
        let kV = kN[Gp(5583)](Gp(6033))?.[Gp(910)] || 0.6,
          kW =
            kM[Gp(6207)]["stats"][Gp(1856)](Gp(1127))?.[
              Gp(5770)
            ] ?? 1,
          kY = (kV * kW) / 3;
        (kQ[Gp(2293)](kS[Gp(5770)] * kY),
          kR["addCurrent"](kT[Gp(5770)] * kY));
      }
    }
    [lI(6384)](kM) {
      const Gq = lI;
      let { health: kN } = kM;
      kN[Gq(2293)](kN[Gq(483)] * 0.4);
    }
    ["applyPowerFruitEffect"](
      kM,
    ) {
      const Gu = lI;
      (kM[Gu(3813)](),
        kM[Gu(6460)][Gu(3182)](Gu(5546), 1, {
          "amplifier": 255,
        }),
        kM["player"][Gu(4138)][Gu(364)](
          "item.senzu_bean.use",
          kM["player"]["location"],
        ),
        kM[Gu(3274)][Gu(2293)](
          hf[
            "POWER_FRUIT_TRAINING_POINTS"
          ],
        ),
        aP[Gu(4815)](kM["player"]));
    }
    ["applySenzuBeanEffect"](
      kM,
    ) {
      const Gv = lI;
      (kM[Gv(3813)](),
        kM[Gv(6460)][Gv(3182)](Gv(5546), 1, {
          "amplifier": 255,
        }),
        kM[Gv(6460)][Gv(4138)][Gv(364)](
          Gv(661),
          kM[Gv(6460)][Gv(1072)],
        ),
        aP[Gv(4815)](kM[Gv(6460)]));
    }
  },
  hh = new hg();
import { skills_data as hj } from "./data/skills_data.js";
import {
  ItemStack as hk,
  system as hm,
} from "@minecraft/server";
import { ActionFormData as hp } from "@minecraft/server-ui";
import { ItemStack as hq } from "@minecraft/server";
function hu(kM) {
  return function () {
    const Gw = d;
    let kN = (kM += 1831565813);
    return (
      (kN = Math[Gw(5063)](kN ^ (kN >>> 15), kN | 1)),
      (kN ^= kN + Math[Gw(5063)](kN ^ (kN >>> 7), kN | 61)),
      ((kN ^ (kN >>> 14)) >>> 0) / 4294967296
    );
  };
}
var hv = class {
    constructor(kM) {
      const Gx = lI;
      this[Gx(5857)] = kM;
    }
    get [lI(4488)]() {
      return (
        this["itemData"][
          "iconPath"
        ] ??
        "textures/items/apple"
      );
    }
    get [lI(578)]() {
      const Gy = lI;
      return this[Gy(5857)][Gy(578)] ?? [];
    }
    get ["localizationKey"]() {
      const Gz = lI;
      return Gz(3018) + this[Gz(5857)]["id"];
    }
    get [lI(6389)]() {
      const GA = lI;
      return this[GA(5857)]["price"];
    }
    [lI(6406)](kM) {
      const GB = lI;
      for (let kN of this["items"]) {
        let kO = new hq(kN[GB(1824)], kN[GB(6137)]);
        kM[GB(5583)](GB(885))?.[GB(1843)][GB(6334)](kO);
      }
    }
  },
  hw = class {
    constructor(kM) {
      const GC = lI;
      this[GC(5465)] = kM;
      for (let kN of kM["catalog"]) {
        let kO = new hv(kN);
        this["catalog"][GC(1468)](kO);
      }
    }
    ["catalog"] = new Set();
    get ["id"]() {
      const GD = lI;
      return this[GD(5465)]["id"];
    }
    [lI(5110)]() {
      const GE = lI;
      return [...this[GE(3930)][GE(1264)]()];
    }
    [lI(6346)](kM) {
      const GF = lI;
      let kN = this[GF(5110)]();
      return this[GF(6255)](
        kN,
        this[GF(5465)][GF(818)]?.[GF(3109)] ??
          kN["length"],
        kM,
      );
    }
    [lI(2287)](kM, kN) {
      const GG = lI;
      let { player: kO, zeni: kQ } = kM;
      return kQ["value"] >= kN["price"]
        ? (kO[GG(5583)](GG(885))?.["container"][
            GG(3369)
          ] ?? 0) < kN[GG(578)][GG(1769)]
          ? (kO["sendMessage"]({
              "translate": GG(5401),
            }),
            false)
          : (kQ["removeValue"](kN[GG(6389)]),
            kN[GG(6406)](kM[GG(6460)]),
            kO[GG(364)](GG(1572), { "pitch": 4 }),
            true)
        : (kO[GG(3447)]({
            "translate": GG(5617),
          }),
          false);
    }
    [lI(6255)](kM, kN, kO) {
      const GH = lI;
      let kQ = hu(kO);
      return [...kM][GH(4920)](() => kQ() - 0.5)[GH(3953)](0, kN);
    }
  },
  hx = class {
    ["instances"] = new Map();
    ["getShop"](kM) {
      const GI = lI;
      return this[GI(4040)][GI(754)](kM);
    }
    [lI(2280)](kM) {
      const GJ = lI;
      let kN = new hw(kM);
      this[GJ(4040)]["set"](kM["id"], kN);
    }
  },
  hy = new hx(),
  hz = class {
    [lI(4810)] = new Map();
    [lI(485)]() {
      const GK = lI;
      return [
        ...this["dialoguesMap"][
          GK(1264)
        ](),
      ];
    }
    [lI(3212)]() {
      const GL = lI;
      return this[
        "getAllDialogues"
      ]()[GL(3166)]((kM) =>
        this["isNpcDialogue"](kM),
      );
    }
    [lI(5123)](kM) {
      const GM = lI;
      return this[GM(4810)][GM(754)](kM);
    }
    [lI(1527)](kM) {
      const GN = lI;
      return this[GN(3212)]()["find"](
        (kN) => kN["npcId"] === kM,
      );
    }
    ["registerDialogue"](kM) {
      const GO = lI;
      this["dialoguesMap"][GO(2561)](
        kM["id"],
        kM,
      );
    }
    async [lI(2148)](kM, kN, kO) {
      const GP = lI;
      let kQ = gk(kM);
      if (kO[GP(2635)]) {
        let { requirements: kS } = kO;
        if (!cv[GP(1223)](kS ?? {}, kQ)) {
          kM["sendMessage"]({
            "translate":
              GP(3403) + aN["randomInt"](1, 6),
          });
          return;
        }
      }
      if (kO["addQuest"]) {
        let { questId: kT, requirements: kV } = kO[GP(1404)],
          kW = kQ[GP(6109)][GP(1924)](kT),
          kY = kQ[GP(6109)]
            [
              "getCompletedQuestIds"
            ]()
            [GP(1544)](kT),
          kZ = cv[GP(1223)](kV ?? {}, kQ);
        if (!kW && !kY && kZ) {
          await kQ[GP(6109)]["addQuest"](kT);
          return;
        }
      }
      let kR = new hp()
        [GP(1045)](kO["title"] ?? "")
        [GP(5899)](
          kO["body"] ? this[GP(4275)](kQ, kO[GP(5899)]) : "",
        )
        [GP(991)](kO[GP(1211)] ? GP(6428) : "");
      (kO["buttons"]?.[GP(3294)]((l0) => {
        const GQ = GP;
        let l1 = cv["check"](
          l0["requirements"] ?? {},
          kQ,
        );
        kR[GQ(991)](l1 ? l0[GQ(3975)] : "", l0[GQ(4488)]);
      }),
        hm[GP(5106)](() => {
          const GR = GP;
          kR[GR(3492)](kM)[GR(932)]((l0) => {
            const GS = GR;
            if (
              l0[GS(4647)] === 0 &&
              kO[
                "backButtonDialogue"
              ]
            ) {
              let l1 = this[GS(5123)](kO[GS(1211)]);
              l1 &&
                this["showDialogue"](
                  kM,
                  kN,
                  l1,
                );
            }
            if (l0["selection"] && kO[GS(6007)]) {
              let l2 = kO[GS(6007)][l0[GS(4647)] - 1];
              this[GS(1901)](kM, kN, kO, l2);
            }
          });
        }));
    }
    [lI(1376)](kM, kN, kO) {
      const GT = lI;
      let kQ = gk(kM),
        kR = [],
        kS = hy["getShop"](kO);
      if (kS) {
        for (let kT of kS[GT(6346)](Number(kN["id"])))
          kR[GT(4079)]({
            "buttonText": {
              "rawtext": [
                { "translate": kT[GT(5536)] },
                { "text": " " },
                ...(d9(kT[GT(6389)], GT(2224))[GT(4252)] ?? []),
                { "text": "
\u00a78" },
                {
                  "translate":
                    kT[GT(5536)] + GT(1385),
                },
                { "text": "

" },
                ...kT[GT(578)][GT(6251)](({ item: kV }) => ({
                  "rawtext": [
                    {
                      "translate": new hk(kV)[
                        GT(5536)
                      ],
                    },
                    { "text": ", " },
                  ],
                })),
              ],
            },
            "iconPath":
              kT["iconPath"],
            "onClick": () => kS[GT(2287)](kQ, kT),
          });
      }
      return {
        "buttons": kR,
        "title": GT(801),
      };
    }
    [lI(5587)](kM, kN) {
      const GU = lI;
      let { skills: kO, trainingPoints: kQ } = gk(kM),
        kR = [];
      for (let kS of hj) {
        let { availableTrainers: kT, id: kV, price: kW, type: kY } = kS;
        if (
          !kT?.["includes"](kN) ||
          !kO[GU(4320)](kV)
        )
          continue;
        let kZ = GU(5470) + kV,
          l0 = kO["hasSkill"](kV);
        kR[GU(4079)]({
          "buttonText": {
            "rawtext": [
              { "translate": kZ },
              { "text": " " },
              ...(l0
                ? [
                    { "text": "\u00a7a" },
                    { "translate": GU(3822) },
                  ]
                : (d9(kW ?? 0, GU(4781))[GU(4252)] ?? [])),
              { "text": GU(1900) },
              {
                "translate":
                  GU(5470) + kV + GU(1385),
              },
              { "text": " (" },
              { "translate": GU(2191) + kY },
              { "text": ")" },
            ],
          },
          "onClick": () => {
            const GV = GU;
            kW && kQ[GV(3915)](kW) && kO[GV(1791)](kV);
          },
        });
      }
      return {
        "buttons": kR,
        "title": GU(5489),
      };
    }
    [lI(3946)](kM) {
      const GW = lI;
      return kM[GW(4393)] !== void 0;
    }
    [lI(1901)](kM, kN, kO, kQ) {
      const GX = lI;
      let { nextDialogue: kR, rewards: kS } = kQ;
      if ((kQ[GX(2652)] && kQ[GX(2652)](kM), kS)) {
        let kT = gk(kM);
        for (let kV of kS) {
          let kW = cx[GX(754)](kV[GX(6158)]);
          kW && new kW(kV)[GX(3820)](kT);
        }
      }
      if (kR) {
        let kY = kO[GX(1771)]?.[GX(1157)](({ id: kZ }) => kZ === kR);
        if (kY) {
          if (this[GX(3946)](kO)) {
            if (kY["type"] === GX(5607)) {
              let kZ = this[GX(5587)](kM, kO[GX(4393)]);
              ((kY[GX(6007)] = kZ["buttons"]),
                (kY[GX(1045)] = kZ[GX(1045)]));
            }
            if (kY[GX(6158)] === GX(2958)) {
              let l0 = this[
                "generateShopMenu"
              ](kM, kN, kY["id"]);
              ((kY[GX(6007)] = l0[GX(6007)]),
                (kY["title"] = l0["title"]));
            }
          }
          this["showDialogue"](kM, kN, kY);
        }
      }
    }
    ["resolveDialogueBody"](
      kM,
      kN,
    ) {
      const GY = lI;
      if (Array[GY(591)](kN)) {
        for (let kO of kN)
          if (
            cv["check"](
              kO["requirements"],
              kM,
            )
          )
            return kO["text"];
        return "";
      }
      return kN;
    }
  },
  hA = new hz();
import {
  BlockVolume as hB,
  Player as hC,
  world as hD,
} from "@minecraft/server";
var hE = new Array(512),
  hF = [
    151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194,
    233, 7, 225, 140, 36, 103, 30, 69, 142, 8, 99, 37, 240,
    21, 10, 23, 190, 6, 148, 247, 120, 234, 75, 0, 26, 197,
    62, 94, 252, 219, 203, 117, 35, 11, 32, 57, 177, 33, 88,
    237, 149, 56, 87, 174, 20, 125, 136, 171, 168, 68, 175,
    74, 165, 71, 134, 139, 48, 27, 166, 77, 146, 158, 231,
    83, 111, 229, 122, 60, 211, 133, 230, 220, 105, 92, 41,
    55, 46, 245, 40, 244, 102, 143, 54, 65, 25, 63, 161, 1,
    216, 80, 73, 209, 76, 132, 187, 208, 89, 18, 169, 200,
    196, 135, 130, 116, 188, 159, 86, 164, 100, 109, 198, 173,
    186, 3, 64, 52, 217, 226, 250, 124, 123, 5, 202, 38, 147,
    118, 126, 255, 82, 85, 212, 207, 206, 59, 227, 47, 16,
    58, 17, 182, 189, 28, 42, 223, 183, 170, 213, 119, 248,
    152, 2, 44, 154, 163, 70, 221, 153, 101, 155, 167, 43, 172,
    9, 129, 22, 39, 253, 19, 98, 108, 110, 79, 113, 224, 232,
    178, 185, 112, 104, 218, 246, 97, 228, 251, 34, 242, 193,
    238, 210, 144, 12, 191, 179, 162, 241, 81, 51, 145, 235, 249,
    14, 239, 107, 49, 192, 214, 31, 181, 199, 106, 157, 184, 84,
    204, 176, 115, 121, 50, 45, 127, 4, 150, 254, 138, 236, 205,
    93, 222, 114, 67, 29, 24, 72, 243, 141, 128, 195, 78,
    66, 215, 61, 156, 180,
  ];
for (let lD = 0; lD < 256; lD++) hE[256 + lD] = hE[lD] = hF[lD];
function hG(kM) {
  return kM * kM * kM * (kM * (kM * 6 - 15) + 10);
}
function hH(kM, kN, kO) {
  return kN + kM * (kO - kN);
}
function hI(kM, kN, kO, kQ) {
  let kR = kM & 15,
    kS = kR < 8 ? kN : kO,
    kT = kR < 4 ? kO : kR === 12 || kR === 14 ? kN : kQ;
  return ((kR & 1) === 0 ? kS : -kS) + ((kR & 2) === 0 ? kT : -kT);
}
function hJ(kM, kN, kO) {
  const GZ = lI;
  let kQ = Math[GZ(5272)](kM) & 255,
    kR = Math["floor"](kN) & 255,
    kS = Math[GZ(5272)](kO) & 255;
  ((kM -= Math[GZ(5272)](kM)),
    (kN -= Math[GZ(5272)](kN)),
    (kO -= Math[GZ(5272)](kO)));
  let kT = hG(kM),
    kV = hG(kN),
    kW = hG(kO),
    kY = hE[kQ] + kR,
    kZ = hE[kY] + kS,
    l0 = hE[kY + 1] + kS,
    l1 = hE[kQ + 1] + kR,
    l2 = hE[l1] + kS,
    l4 = hE[l1 + 1] + kS;
  return hH(
    kW,
    hH(
      kV,
      hH(kT, hI(hE[kZ], kM, kN, kO), hI(hE[l2], kM - 1, kN, kO)),
      hH(kT, hI(hE[l0], kM, kN - 1, kO), hI(hE[l4], kM - 1, kN - 1, kO)),
    ),
    hH(
      kV,
      hH(
        kT,
        hI(hE[kZ + 1], kM, kN, kO - 1),
        hI(hE[l2 + 1], kM - 1, kN, kO - 1),
      ),
      hH(
        kT,
        hI(hE[l0 + 1], kM, kN - 1, kO - 1),
        hI(hE[l4 + 1], kM - 1, kN - 1, kO - 1),
      ),
    ),
  );
}
import { system as hK } from "@minecraft/server";
var hL = class {
    [lI(643)](kM, kN, kO, kQ, kR) {
      const H0 = lI;
      (kN[H0(4705)](
        "tickingarea add " +
          kO["x"] +
          " " +
          kO["y"] +
          " " +
          kO["z"] +
          " " +
          kQ["x"] +
          " " +
          kQ["y"] +
          " " +
          kQ["z"] +
          " " +
          kM,
      ),
        typeof kR == H0(2055) &&
          hK["runTimeout"](
            () => this[H0(5060)](kM, kN),
            kR,
          ));
    }
    [lI(1286)](kM, kN, kO, kQ, kR) {
      const H1 = lI;
      this[H1(643)](
        kM,
        kN,
        new l(kO["x"] - kQ, kO["y"] - kQ, kO["z"] - kQ),
        new l(kO["x"] + kQ, kO["y"] + kQ, kO["z"] + kQ),
        kR,
      );
    }
    [lI(5060)](kM, kN) {
      const H2 = lI;
      kN[H2(4705)](H2(2453) + kM);
    }
  },
  hM = new hL(),
  hN = class lE {
    static ["cloudsQueueSet"] =
      new Set();
    static [lI(1467)] = false;
    static [lI(5747)](kM) {
      const H3 = lI;
      let kN = cN(b5[H3(5303)][H3(6094)])[
        "getRegion"
      ](H3(4594));
      if (kN) {
        let kO = aG[
          "getNearbyChunks"
        ](kN["dimension"], kM, 5);
        if (kN[H3(4617)](kM)) {
          for (let kQ of kO)
            !kQ[H3(2579)] &&
              !lE[H3(4701)][H3(6223)](kQ) &&
              lE["cloudsQueueSet"][
                H3(1468)
              ](kQ);
        }
      }
    }
    static *[lI(5533)]() {
      const H4 = lI;
      lE[H4(1467)] = true;
      for (let kM of lE[
        "cloudsQueueSet"
      ])
        (yield* lE[H4(5896)](kM), lE[H4(4701)][H4(1140)](kM));
      lE[H4(1467)] = false;
    }
    static *["generateCloud"](kM) {
      const H5 = lI;
      if (kM[H5(2579)] || !kM["isLoaded"]) return;
      let kN = 192,
        kO = 180,
        kQ = 18,
        kR = 20,
        kS = 50000,
        kT = 50000,
        kV = 150,
        kW = 50;
      function kY(kZ, l0, l1) {
        const H6 = H5;
        let l2 = Math[H6(3506)](
          0,
          Math[H6(501)](1, (l1 - kZ) / (l0 - kZ)),
        );
        return l2 * l2 * (3 - 2 * l2);
      }
      for (let kZ = 0; kZ < 16; kZ++)
        for (let l0 = 0; l0 < 16; l0++) {
          let l1 = kM[H5(5611)]["x"] + kZ,
            l2 = kM[H5(5611)]["z"] + l0,
            l4 = l1 - kS,
            l5 = l2 - kT,
            l6 = Math[H5(994)](l4 * l4 + l5 * l5),
            l7 = 1 - kY(kV - kW, kV, l6),
            l8 = kN * (1 - l7) + kO * l7,
            l9 = hJ(l1 / kR, 0, l2 / kR),
            lb = Math[H5(5272)](l9 * kQ) + l8,
            lc = new hB(new l(l1, lb, l2), new l(l1, lb + 2, l2));
          yield;
          try {
            (kM[H5(4138)][H5(604)](lc, H5(4631), {
              "blockFilter": {
                "includeTypes": [H5(1422)],
              },
            }),
              (kM[H5(2579)] = true));
          } catch {
            return;
          }
        }
    }
  };
(bH["on"](lI(864), ({ entity: kM, region: kN }) => {
  const H7 = lI;
  kN["id"] === "other_world" &&
    kM instanceof hC &&
    (kM[H7(5118)](H7(619)),
    kM[H7(4705)](
      "fog @s push dbe:fog_other_world other_world",
    ),
    kM[H7(4801)](H7(5558), { "fade": 2 }));
}),
  bH["on"](lI(5351), ({ entity: kM, region: kN }) => {
    const H8 = lI;
    kN["id"] === H8(4594) &&
      kM instanceof hC &&
      (kN[H8(4138)] !== kM[H8(4138)]
        ? (kM[H8(4705)](
            "fog @s remove other_world",
          ),
          kM[H8(4801)]("", { "fade": 1 }))
        : kN[H8(2263)](kM));
  }),
  bH["on"](lI(2043), async ({ region: kM }) => {
    const H9 = lI;
    if (
      kM["id"] === "other_world" &&
      !hD[H9(5491)](H9(3843))
    ) {
      let kN = new l(50000, 0, 50000);
      (hM[H9(1286)](H9(1654), kM[H9(4138)], kN, 4, 1200),
        await aG[H9(1267)](kM[H9(4138)], kN),
        hD[H9(1879)][H9(5049)](
          H9(2068),
          kM[H9(4138)],
          new l(49969, 193, 49978),
        ),
        hD["structureManager"][
          H9(5049)
        ](H9(4636), kM[H9(4138)], new l(49969, 193, 49958)),
        hD[
          "setDynamicProperty"
        ](H9(3843), true));
    }
  }));
import { ActionFormData as hO } from "@minecraft/server-ui";
var hP = class {
    constructor(kM, ...kN) {
      const Hb = lI;
      this[Hb(4344)] = kM;
    }
    ["actionFormData"] = new hO();
    ["buttonCallbacks"] = [];
    [lI(2286)] = [];
    ["addButton"](kM, kN, kO) {
      const Hc = lI;
      return (
        this[Hc(4455)]["button"](
          kM,
          kO?.["iconPatch"],
        ),
        this[Hc(4076)][Hc(4079)](kN || (() => {})),
        this
      );
    }
    async [lI(851)](kM = false) {
      const Hf = lI;
      for (;;) {
        let kN = await this[Hf(4455)][Hf(3492)](this[Hf(4344)]);
        if (
          kN[Hf(4647)] !== void 0 &&
          kN["selection"] >= 0
        ) {
          let kO = this[Hf(4076)][kN[Hf(4647)]];
          kO && kO();
        }
        if (kN[Hf(3806)] !== Hf(1129) || !kM)
          return (
            this[
              "responseCallbacks"
            ][Hf(3294)]((kQ) => kQ(kN)),
            kN
          );
      }
    }
    [lI(5795)](kM) {
      const Hg = lI;
      return (this[Hg(4455)][Hg(5899)](kM), this);
    }
    [lI(3752)](kM) {
      const Hh = lI;
      return (this[Hh(4455)][Hh(1045)](kM), this);
    }
    ["shouldDisplayForm"]() {
      return true;
    }
    ["onResponse"](kM) {
      const Hj = lI;
      this[Hj(2286)][Hj(4079)](kM);
    }
  },
  hQ = class extends hP {
    static ["lastMenuId"] = new WeakMap();
    constructor(kM) {
      const Hk = lI;
      (super(kM), this[Hk(5000)]());
    }
    [lI(5000)]() {
      const Hm = lI;
      let { initiator: kM } = this;
      (this["addButton"]("", () =>
        c4[Hm(2600)](kM, ""),
      ),
        this["addButton"]("", () =>
          c4[Hm(2600)](kM, Hm(3651)),
        ),
        this[Hm(1909)]("", () =>
          c4["displayForm"](kM, Hm(5607)),
        ),
        this[Hm(1909)]("", () =>
          c4[Hm(2600)](kM, "quest_list"),
        ),
        this["addButton"]("", () =>
          c4[Hm(2600)](kM, Hm(5659)),
        ),
        this[Hm(1909)]("", () => c4[Hm(2600)](kM, Hm(561))),
        this[Hm(1909)]("", () => c4[Hm(2600)](kM, "")),
        this[Hm(1909)]("", () =>
          c4["displayForm"](kM, ""),
        ),
        this[Hm(1909)]("", () => c4[Hm(2600)](kM, "")),
        this[Hm(1909)]("", () => c4[Hm(2600)](kM, "")));
    }
    [lI(2939)]() {
      const Hp = lI;
      return this[Hp(4344)][Hp(5173)](Hp(5370))
        ? (c4[Hp(2600)](
            this["initiator"],
            Hp(6435),
          ),
          false)
        : true;
    }
  };
function hR(kM) {
  const Hq = lI;
  let kN =
    hQ[Hq(5185)]["get"](kM) ??
    "statistics";
  c4["displayForm"](kM, kN);
}
function hS(kM) {
  const Hu = lI;
  let {
      concentrationTraining: kN,
      health: kO,
      ki: kQ,
      kiSense: kR,
      quests: kS,
      stamina: kT,
      statusIndicator: kV,
      zeni: kW,
    } = kM,
    kY = [];
  if (kR[Hu(3973)]) {
    let kZ = kR[Hu(2820)]();
    kZ &&
      kY[Hu(4079)](...kR[Hu(1377)](kZ)["rawtext"], {
        "text": "

",
      });
  }
  (kS[Hu(5055)]()[Hu(1769)] &&
    kY[Hu(4079)](...kS[Hu(4319)]()[Hu(4252)]),
    kN[Hu(1367)] && kY[Hu(4079)](...kN[Hu(1377)]()[Hu(4252)]),
    kY["length"] && kM[Hu(6460)][Hu(4865)][Hu(2334)](kY),
    kO[Hu(1256)](),
    kQ[Hu(1256)](),
    kT["updateBar"](),
    kV[Hu(4499)](),
    kW[Hu(5797)]());
}
var hT = [lI(1844), lI(845), lI(4343)],
  hU = {
    "dbe:change_hair": lI(6247),
    "dbe:functions":
      "main_functions",
  };
function hV(kM) {
  const Hv = lI;
  v[Hv(5106)](() => {
    const Hw = Hv;
    (kM[Hw(3447)]({ "translate": Hw(1773) }),
      kM[Hw(364)](Hw(706)));
  });
}
var hW = class {
  constructor() {
    const Hx = lI;
    let { afterEvents: kM, beforeEvents: kN } = y;
    (kM[Hx(1815)]["subscribe"](this[Hx(4948)]),
      kM[Hx(534)][Hx(3424)](this[Hx(1664)]),
      kM[Hx(770)][Hx(3424)](
        this[
          "afterEntitySpawn"
        ],
      ),
      kM[Hx(1384)][Hx(3424)](this[Hx(4885)]),
      kM[Hx(3289)]["subscribe"](this[Hx(1810)]),
      kM[Hx(5902)][Hx(3424)](
        this[
          "afterItemStopUse"
        ],
      ),
      kM[Hx(3784)][Hx(3424)](this[Hx(1199)]),
      kM[Hx(2269)][Hx(3424)](this[Hx(4847)]),
      kM["playerPlaceBlock"][
        "subscribe"
      ](
        this[
          "afterPlayerPlaceBlock"
        ],
      ),
      kM["playerSpawn"][
        "subscribe"
      ](
        this[
          "afterPlayerSpawn"
        ],
      ),
      kM[Hx(2783)]["subscribe"](
        this[
          "afterPlayerSwingStart"
        ],
      ),
      kM[Hx(2128)][Hx(3424)](this[Hx(3996)]),
      kM[Hx(4800)][Hx(3424)](
        this[
          "afterProjectileHitEntity"
        ],
      ),
      kM[Hx(4274)][Hx(3424)](
        this["afterWorldLoad"],
      ),
      kN[Hx(6208)][Hx(3424)](
        this[
          "beforeEntityHurt"
        ],
      ),
      kN[Hx(2736)]["subscribe"](this[Hx(5458)]),
      kN["explosion"][Hx(3424)](this[Hx(4619)]),
      kN[Hx(2192)]["subscribe"](this[Hx(2229)]),
      kN[
        "playerInteractWithEntity"
      ]["subscribe"](this[Hx(4303)]),
      kN[Hx(2212)]["subscribe"](this[Hx(1718)]),
      v[Hx(560)](this[Hx(5435)]));
  }
  [lI(4948)]({ damageSource: kM, deadEntity: kN }) {
    const Hy = lI;
    let kO = fy(kN);
    (kO instanceof gj &&
      (kO[Hy(6109)]
        ["getActiveQuests"]()
        [Hy(3294)]((kQ) => kQ["stopQuest"]()),
      kN[Hy(4204)](Hy(619))),
      bH["dispatch"](
        "entity_died",
        {
          "entity": kN,
          "damageSource": kM,
          "dbeEntity": kO,
        },
      ));
  }
  [lI(1664)]({ damagingEntity: kM, hitEntity: kN }) {
    const HA = lI;
    let kO = fy(kM);
    kO &&
      kO instanceof gj &&
      kN[HA(4944)] === HA(2012) &&
      kO[HA(5155)]["claimOrb"](kN);
  }
  ["afterEntitySpawn"]({
    cause: kM,
    entity: kN,
  }) {
    const HB = lI;
    if (
      !kN[HB(1617)] ||
      kM !== "Spawned" ||
      kN["typeId"] ===
        "minecraft:item"
    )
      return;
    if (
      cN(kN["dimension"])[
        "isProtectedLocation"
      ](kN[HB(1072)])
    ) {
      if (fy(kN)?.[HB(1933)] ?? false) return;
      let kO = kN[HB(5583)](HB(5749))?.[HB(688)]() || [];
      if (
        ["inanimate", HB(5145), HB(4010)][
          HB(3828)
        ]((kQ) => kO[HB(1544)](kQ))
      )
        return;
      kN[HB(5526)]();
    }
  }
  [lI(4885)]({ source: kM, itemStack: kN }) {
    const HC = lI;
    let kO = gk(kM);
    aP[HC(387)](kN) &&
      hh["applyFoodEffect"](
        kO,
        kN,
      );
  }
  [lI(1810)]({ itemStack: kM, source: kN }) {
    const HD = lI;
    let kO = fy(kN);
    if (kO instanceof gj && kM?.[HD(4944)] === HD(4343)) {
      if (
        kO[HD(2908)] ||
        kO[HD(934)][HD(3987)][HD(5569)] ||
        kO[HD(6064)]
      )
        return;
      let { selectedSkill: kQ } = kO[HD(1108)];
      kQ instanceof dX && kQ[HD(2513)]();
    }
  }
  [lI(5211)]({ itemStack: kM, source: kN }) {
    const HE = lI;
    let kO = fy(kN);
    if (kO instanceof gj && kM?.[HE(4944)] === HE(4343)) {
      let { selectedSkill: kQ } = kO[HE(1108)];
      kQ instanceof dX && kQ["stopCharge"]();
    }
  }
  async [lI(1199)]({ source: kM, itemStack: kN }) {
    const HF = lI;
    let { hasInitialized: kO, isActionBlocked: kQ } = gk(kM);
    if (!kQ) {
      if (kO) {
        let kR = hU[kN[HF(4944)]];
        if (kN[HF(4944)] === HF(1844)) {
          hR(kM);
          return;
        }
        kR && c4[HF(2600)](kM, kR);
      } else c4[HF(2600)](kM, HF(4347));
    }
  }
  [lI(4847)]({ itemStack: kM, player: kN, slot: kO }) {
    const HG = lI;
    !kM ||
      !kM[HG(5828)](
        "dbe:keep_on_death",
      ) ||
      kM["keepOnDeath"] ||
      ((kM[HG(2567)] = true),
      kN[HG(5583)]("inventory")?.[HG(1843)][
        "setItem"
      ](kO, kM));
  }
  [lI(4264)]({ player: kM }) {
    const HH = lI;
    (gk(kM)[HH(3813)](),
      kM["hasTag"](HH(619)) &&
        v["runTimeout"](() => {
          const HI = HH;
          let kN = cN(
            b5["dimensions"][HI(6094)],
          )["getRegion"](HI(4594));
          (kM["setProperty"](HI(2750), true),
            kN && kN[HI(2263)](kM));
        }, 20));
  }
  [lI(3080)](kM) {
    const HJ = lI;
    y[HJ(4964)]["showTags"] = false;
  }
  [lI(3996)]({ dimension: kM, location: kN, projectile: kO }) {
    const HK = lI;
    if (kO[HK(4944)] === HK(2539)) {
      let kQ = dU(kO);
      kQ &&
        gT["explodeAttack"](kQ, kM, kN);
    }
  }
  [lI(6072)](kM) {
    const HL = lI;
    let { dimension: kN, location: kO, projectile: kQ } = kM;
    if (kQ[HL(4944)] === HL(2539)) {
      let kR = dU(kQ);
      if (kR) {
        let { entity: kS } = kM[HL(4539)]();
        gT[HL(5225)](kR, kN, kO, kS);
      }
    }
  }
  ["afterPlayerPlaceBlock"](
    kM,
  ) {
    const HM = lI;
    let { dimension: kN, location: kO } = kM["block"];
    if (
      !cN(kN)["canPlayerBuild"](
        kM[HM(6460)],
        kO,
      )
    ) {
      (kM["block"][HM(4475)](HM(1422)), hV(kM[HM(6460)]));
      return;
    }
  }
  [lI(3661)]({ player: kM }) {
    const HN = lI;
    let kN = gk(kM),
      { transformations: kO } = kN,
      { currentTransformation: kQ } = kO;
    (kN["guard"][HN(1325)](1000), kQ[HN(5569)] && eI(kN));
  }
  [lI(1806)](kM) {
    const HO = lI;
    gp[HO(6186)](kM);
  }
  ["beforeEntityRemove"]({
    removedEntity: kM,
  }) {
    const HP = lI;
    (d8(kM) && fx[HP(1008)](kM),
      kM[HP(4944)] ===
        "dbe:ki_attack" &&
        dT[HP(1008)](kM));
  }
  [lI(4619)](kM) {
    const HQ = lI;
    let kN = kM[HQ(5606)]();
    for (let { dimension: kO, location: kQ } of kN)
      if (((kM[HQ(4045)] = cN(kO)[HQ(3253)](kQ)), kM[HQ(4045)])) break;
  }
  ["beforePlayerInteractWithBlock"](
    kM,
  ) {
    const HR = lI;
    let { dimension: kN, location: kO } = kM[HR(3389)];
    if (
      !kM[HR(3389)][HR(5138)]()[HR(1544)](HR(2527)) &&
      !cN(kN)[HR(4228)](kM["player"], kO)
    ) {
      kM[HR(4045)] = true;
      return;
    }
  }
  [lI(4303)](kM) {
    const HS = lI;
    let { itemStack: kN, player: kO, target: kQ } = kM,
      kR = gk(kO),
      { quests: kS } = kR,
      kT = kS["getActiveQuests"]();
    if (kN?.[HS(5828)](HS(1926))) {
      ((kM[HS(4045)] = true),
        v[HS(5106)](() => gx[HS(4008)](kO, kN, kQ[HS(1072)])));
      return;
    }
    for (let kW of kT) {
      let kY = kW[HS(696)]();
      for (let kZ of kY) {
        if (
          kZ instanceof gH &&
          kZ["deliverToNpc"] ===
            kQ[HS(4944)] &&
          kZ[HS(4108)]
        ) {
          kZ[HS(2011)]();
          return;
        }
        if (
          kZ instanceof fD &&
          kZ[HS(1006)] === kQ[HS(4944)] &&
          (kZ[HS(6065)](), kZ[HS(4342)])
        )
          return;
      }
    }
    for (let { sourceId: l0 } of r)
      if (l0 === kQ[HS(4944)]) {
        h9[
          "handleWishSession"
        ](kO, kQ);
        return;
      }
    let kV = hA[HS(1527)](kQ[HS(4944)]);
    kV &&
      (hA[HS(2148)](kO, kQ, kV),
      v["run"](() => {
        const HT = HS;
        (kO[HT(364)]("random.pop"),
          kQ[HT(5939)](HT(1192), { "players": [kO] }));
      }));
  }
  [lI(1718)](kM) {
    const HU = lI;
    let { dimension: kN, location: kO } = kM[HU(3389)];
    if (
      !kM[HU(3389)]["getTags"]()[HU(1544)](HU(2527)) &&
      !cN(kN)["canPlayerBuild"](
        kM["player"],
        kO,
      )
    ) {
      ((kM[HU(4045)] = true), hV(kM[HU(6460)]));
      return;
    }
  }
  ["onTickEvent"]() {
    const HV = lI;
    let kM = s[HV(3814)]()[HV(6251)]((kS) => y[HV(1054)](kS[HV(4944)])),
      { currentTick: kN } = v,
      kO = kN % 20 === 0,
      kQ = kN % 50 === 0,
      kR = kN % 600 === 0;
    for (let kS of kM) {
      let kT = kS[HV(1024)]();
      for (let kV of kT) {
        if (kV["typeId"] === HV(2539)) {
          dW[HV(3302)](kV);
          continue;
        }
        let kW = fy(kV);
        if (!kW) continue;
        let { cooldowns: kY, guard: kZ, health: l0 } = kW;
        if ((kQ && l0[HV(1188)](), kV instanceof u && kW instanceof gj)) {
          let l1 = aM[HV(2607)](kV, t[HV(1866)]);
          if (
            (kZ[HV(5251)](),
            gO(kV),
            l1?.[HV(4944)] ===
              "dbe:dragon_radar" &&
              hc[HV(4551)](kV),
            kO)
          ) {
            let {
              skillsContainer: l2,
              transformations: l4,
              masterManager: l5,
            } = kW;
            (l1?.[HV(4944)] === HV(4343) &&
              kV[HV(5875)] &&
              l2[HV(386)](),
              kS["id"] === HV(4824) &&
                hN["addToQueue"](kV[HV(1072)]),
              kW[HV(1302)](),
              fU["fusionHandler"](kW),
              l5[HV(6298)](),
              l4[
                "updateAvailableTransformations"
              ](),
              cO[HV(4560)](kV),
              aP[HV(1561)](kV, hT),
              hS(kW),
              hX(kW));
          }
          if (kR) {
            let l6 = kY["getCooldown"](
                HV(4463),
              ),
              l7 = kY[HV(634)](HV(450));
            (l6?.[HV(2338)]() &&
              (kY[HV(1084)](HV(4463)),
              kV[HV(3447)]({
                "translate": HV(2144),
              })),
              l7?.[HV(2338)]() && kW[HV(2775)]());
          }
        }
      }
    }
    if (kO) {
      for (let l8 of gE[
        "getDragonBalls"
      ]())
        l8["updateBalls"]();
      hN[HV(1467)] || v[HV(3239)](hN[HV(5533)]());
    }
  }
};
function hX(kM) {
  const HW = lI;
  let { dimension: kN, location: kO } = kM["player"],
    kQ = kN["getEntities"]({
      "location": kO,
      "maxDistance": 16,
    });
  for (let kR of kQ)
    for (let kS of kM["quests"][HW(5055)]())
      kS[HW(2776)](kR) &&
        kM["player"][HW(3842)](
          "dbe:task_warn",
          kR[HW(2926)](),
        );
}
var hY = new hW(),
  hZ = class extends hQ {
    constructor(kM) {
      const HX = lI;
      super(kM);
      let kN = gk(kM),
        { race: kO, transformations: kQ } = kN;
      (hQ[HX(5185)][HX(2561)](kM, HX(934)), this[HX(3752)](HX(2795)));
      for (let kR of kQ[HX(1707)]) {
        let kS = {
          "rawtext": [
            {
              "translate":
                kO["id"] +
                ".transformation." +
                kR["id"],
            },
            { "text": "

" },
            {
              "translate":
                kO["id"] +
                HX(5931) +
                kR["id"] +
                ".description",
            },
          ],
        };
        this["addButton"](
          kS,
          () => kQ[HX(5934)](kR["id"])?.[HX(4845)](),
          {
            "iconPatch": kQ[HX(4585)](
              kR["id"],
            )
              ? ""
              : HX(5652),
          },
        );
      }
    }
  },
  i0 = class extends hP {
    constructor(kM) {
      const HY = lI;
      super(kM);
      let { alignment: kN } = gk(kM);
      (this[HY(3752)](HY(972)),
        this["setBody"](
          "ui.dbe.alignmentQuestion.text",
        ),
        this["addButton"](HY(4231), () =>
          kN[HY(1898)](5),
        ),
        this[HY(1909)](HY(3718), () =>
          kN["removeAlignment"](
            1,
          ),
        ),
        this[HY(1909)](HY(2629), () => kN[HY(3164)](5)),
        this["onResponse"]((kO) => {
          const HZ = HY;
          kO[HZ(817)] ||
            this[
              "skipAlignmentQuestion"
            ]();
        }));
    }
    [lI(2032)]() {
      const I0 = lI;
      (this[I0(4344)]["removeTag"](
        "dbe_alignment_question",
      ),
        c4[I0(2600)](this[I0(4344)], I0(5741)));
    }
  },
  i1 = class lF extends hP {
    constructor(kM, kN = 1) {
      const I1 = lI;
      (super(kM),
        (this[
          "selectedRaceIndex"
        ] = kN));
      let kO = eN[I1(1239)]()[kN][I1(6210)]();
      if (!kO) return;
      kM[I1(874)]("dbe:race", kO["id"]);
      let { playerCustomization: kQ } = gk(this[I1(4344)]);
      ((kQ[I1(5484)] = kN),
        kQ[I1(3482)](),
        this[I1(3752)](I1(6054)),
        this[I1(5795)]({
          "rawtext": [
            {
              "translate": I1(2525),
              "with": {
                "rawtext": [
                  {
                    "rawtext": [
                      {
                        "translate":
                          "" + kO["id"],
                      },
                      { "text": "

" },
                    ],
                  },
                  {
                    "rawtext": [
                      {
                        "translate":
                          kO["id"] +
                          ".description",
                      },
                      { "text": "

" },
                    ],
                  },
                ],
              },
            },
          ],
        }),
        this[I1(1909)](
          this[I1(921)]
            ? " "
            : "ui.dbe.bigPreviousButton",
          () => this[I1(1401)](kN - 1),
        ),
        this[I1(1909)](
          "ui.dbe.selectRace.selectButton",
          async () => {
            const I2 = I1;
            for (;;) {
              let kR = await new i2(kM)[I2(851)](true);
              if (kR && Number(kR[I2(4647)]) <= 1) {
                kR["selection"] === 1 &&
                  this[I2(5282)](kO["id"]);
                break;
              }
            }
          },
        ),
        this[I1(1909)](
          this["lockRace"] ? " " : I1(5424),
          () => this[I1(1401)](kN + 1),
        ));
    }
    [lI(921)] = false;
    [lI(5282)](kM) {
      const I3 = lI;
      let kN = gk(this[I3(4344)]);
      (kN[I3(5141)](kM), kN[I3(5764)]());
    }
    [lI(1401)](kM) {
      const I4 = lI;
      let kN = eN[I4(1239)]()["length"],
        kO = this[I4(921)] ? this[I4(5250)] : (kM + kN) % kN;
      new lF(this[I4(4344)], kO)[I4(851)]();
    }
  },
  i2 = class extends hP {
    constructor(kM) {
      const I5 = lI;
      super(kM);
      let { playerCustomization: kN } = gk(kM);
      (this["setTitle"](I5(704)),
        this[I5(1909)](I5(6428), () =>
          new i1(kM, kN[I5(5484)])[I5(851)](),
        ),
        this["addButton"](
          "ui.dbe.customization.confirmButton",
          () => {},
        ),
        this[I5(5795)](this[I5(5649)]()));
    }
    [lI(5649)]() {
      const I6 = lI;
      let { playerCustomization: kM } = gk(
          this["initiator"],
        ),
        { activeCustomizations: kN, gender: kO } = kM,
        kQ = [];
      if (kN[I6(6019)]) {
        kQ["push"](
          { "translate": I6(3184) },
          { "text": "
" },
        );
        let kR = kM[I6(6038)] === "male" ? I6(4114) : I6(651);
        (this["addButton"](" ", () =>
          kM["setGender"](kR),
        ),
          this[I6(1909)](" ", () => kM[I6(3161)](kR)));
      }
      for (let kS in kN[I6(1955)]) {
        let kT = kM[I6(1299)](kS);
        if (
          !kT ||
          (kT[I6(2598)] &&
            !kT["activeGenders"][
              I6(1544)
            ](kO)) ||
          (kT["type"] === "variant"
            ? kT[I6(4279)]
            : kT[I6(4157)][I6(1769)]) <= 1
        )
          continue;
        kQ[I6(4079)](
          { "translate": I6(1450) + kS },
          { "text": "
" },
        );
        let kV =
          kM["getOptionValue"](kS);
        (this[I6(1909)](" ", () => kM[I6(5447)](kS, kV - 1)),
          this["addButton"](" ", () =>
            kM[I6(5447)](kS, kV + 1),
          ));
      }
      return kQ[I6(1769)] ? { "rawtext": kQ } : "";
    }
  },
  i3 = class extends hP {
    ["dbePlayer"];
    [lI(5607)];
    ["slots"] = new Array(17)["fill"](void 0);
    constructor(kM, kN = 0) {
      const I7 = lI;
      (super(kM),
        (this["dbePlayer"] = gk(kM)),
        (this[I7(5607)] =
          this["dbePlayer"][I7(5607)]),
        this[I7(3752)](I7(2718)));
      let kO = this["skills"][I7(6289)]();
      (kN === 0 &&
        (this[I7(411)][1] =
          this[
            "getSelectTransformationButtonConfig"
          ]()),
        kN === 1 &&
          (this[I7(411)][7] =
            this[
              "getTailModeButtonOptions"
            ]()));
      let kQ = kN * 9,
        kR = kQ + 8;
      for (let kS of kO) {
        let kT = kS[I7(5399)];
        if (
          kT === void 0 ||
          kT < kQ ||
          kT > kR ||
          !cv[I7(1223)](kS[I7(2635)], this[I7(4362)])
        )
          continue;
        let kV = kT - kQ;
        switch (kS["id"]) {
          case I7(4634):
            this[I7(411)][kV] = this[I7(1540)]();
            break;
          case I7(5188):
            this[I7(411)][kV] = this[I7(1271)]();
            break;
          default:
            this[I7(411)][kV] =
              this[
                "getSkillToggleButtonConfig"
              ](kS);
            break;
        }
      }
      for (let kW = 0; kW < this["slots"][I7(1769)]; kW++) {
        if (kW === 4) {
          this[I7(1909)](I7(1208));
          continue;
        }
        let kY = this["slots"][kW];
        kY
          ? this[I7(1909)](kY[I7(2073)], kY[I7(4350)])
          : this[I7(1909)](" ");
      }
    }
    [lI(4675)](kM) {
      const I8 = lI;
      return {
        "text": {
          "rawtext": [
            {
              "translate":
                "skill." + kM["id"],
            },
            { "text": " " },
            {
              "translate":
                I8(5470) +
                (kM[I8(5904)] ? "enabled" : I8(2893)),
            },
          ],
        },
        "callback": () =>
          kM["isEnabled"]
            ? kM[I8(3859)]()
            : kM[I8(1651)](),
      };
    }
    [lI(1540)]() {
      const I9 = lI;
      let kM = this[I9(5607)][I9(5183)](I9(4634));
      if (kM instanceof ev)
        return {
          "text":
            kM[
              "getTranslationKey"
            ](),
          "callback": () =>
            kM[
              "increaseMultiplier"
            ](),
        };
    }
    [lI(436)]() {
      const Ib = lI;
      let { race: kM, transformations: kN } =
          this["dbePlayer"],
        kO =
          kN[
            "getAvailableTransformations"
          ]();
      return {
        "text":
          kM["id"] + Ib(5931) + kN[Ib(4143)]["id"],
        "callback": () => {
          const Ic = Ib;
          let kQ =
            (kO[Ic(4550)](
              kN[
                "selectedTransformation"
              ],
            ) +
              1) %
            kO[Ic(1769)];
          kN[Ic(919)] = kO[kQ]["id"];
        },
      };
    }
    [lI(2597)]() {
      const If = lI;
      let { hasTail: kM, race: kN } = this[If(4362)];
      if (kN["id"] !== If(5701) || !kM) return;
      let kO = this[If(4344)][If(4289)](
        "dbe:tail_curled",
      );
      return {
        "text": {
          "rawtext": [
            {
              "translate": If(5684),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      "tailMode." +
                      (kO ? If(4504) : If(6421)),
                  },
                ],
              },
            },
          ],
        },
        "callback": () =>
          this[If(4344)]["setProperty"](
            If(1444),
            !kO,
          ),
      };
    }
    [lI(1271)]() {
      const Ig = lI;
      let kM = this[Ig(5607)][Ig(5183)](Ig(5188));
      if (kM instanceof eG)
        return {
          "text": {
            "rawtext": [
              { "translate": Ig(408) },
              { "text": " " },
              {
                "translate":
                  "skill." +
                  (kM[Ig(5904)] ? Ig(4764) : Ig(2893)),
              },
            ],
          },
          "callback": () => {
            const Ih = Ig;
            let { currentTransformation: kN } =
              this["dbePlayer"][Ih(934)];
            kN[Ih(5569)] ||
              (kM[Ih(5904)] ? kM[Ih(3859)]() : kM[Ih(1651)]());
          },
        };
    }
  },
  i4 = class extends i3 {
    constructor(kM) {
      const Ij = lI;
      (super(kM, 0),
        this[Ij(5001)]((kN) => {
          const Ik = Ij;
          (!kN[Ik(817)] &&
            kN[Ik(4647)] !== 4 &&
            c4[Ik(2600)](
              this["initiator"],
              Ik(375),
            ),
            kN[Ik(4647)] === 4 &&
              c4["displayForm"](
                this[Ik(4344)],
                Ik(2270),
              ));
        }));
    }
  },
  i5 = class extends i3 {
    constructor(kM) {
      const Im = lI;
      (super(kM, 1),
        this[Im(5001)]((kN) => {
          const Ip = Im;
          (!kN["canceled"] &&
            kN["selection"] !== 4 &&
            c4[Ip(2600)](
              this["initiator"],
              "side_functions",
            ),
            kN[Ip(4647)] === 4 &&
              c4["displayForm"](
                this[Ip(4344)],
                "main_functions",
              ));
        }));
    }
  },
  i6 = class extends hQ {
    constructor(kM) {
      const Iq = lI;
      (super(kM),
        this[Iq(3752)](Iq(4821)),
        this[Iq(5795)]({
          "rawtext": [
            { "translate": Iq(1502) },
            { "text": Iq(2700) },
            { "translate": Iq(2475) },
            { "text": ":
" },
            { "translate": Iq(1749) },
            { "text": "

" },
          ],
        }));
    }
  },
  i7 = class extends hP {
    constructor(kM, kN) {
      const Iu = lI;
      if ((super(kM), !kN)) throw new Error(Iu(1435));
      let kO = kN[Iu(2897)]();
      (this["setTitle"](
        "ui.dbe.quest.title",
      ),
        this[Iu(5795)]({
          "rawtext": [
            { "translate": kN[Iu(1045)] },
            { "text": "

" },
            { "translate": kN[Iu(2818)] },
            { "text": "

" },
            {
              "translate": Iu(3017),
              "with": {
                "rawtext": [
                  {
                    "rawtext": kN[Iu(2621)]()[Iu(4252)],
                  },
                ],
              },
            },
            { "text": "

" },
            {
              "translate": Iu(3144),
              "with": {
                "rawtext": [
                  {
                    "rawtext":
                      kN[Iu(6078)]()[Iu(4252)],
                  },
                ],
              },
            },
            { "text": "

" },
            {
              "translate":
                "ui.dbe.quest.recommendedLevel",
              "with": [String(kO)],
            },
          ],
        }),
        this["addButton"](Iu(6428), () =>
          c4[Iu(2600)](kM, Iu(5741)),
        ));
      let kQ = kN[Iu(2009)]()[0],
        kR = "";
      if (kQ[Iu(4388)]) {
        if (!kN["isStarted"]) {
          ((kR = Iu(3919)), this[Iu(1909)](kR, () => kN[Iu(3955)]()));
          return;
        }
        if (!kQ[Iu(903)]) {
          ((kR =
            "ui.dbe.quest.startButton"),
            this[Iu(1909)](kR, () => kQ[Iu(2066)]()));
          return;
        }
        kQ["isRestartable"] &&
          ((kR = Iu(5372)), this[Iu(1909)](kR, () => kN[Iu(1360)]()));
      }
    }
  },
  i8 = class extends hQ {
    constructor(kM) {
      const Iv = lI;
      super(kM);
      let kN = gk(kM),
        { quests: kO } = kN;
      (hQ["lastMenuId"][Iv(2561)](
        kM,
        "quest_list",
      ),
        this["setTitle"](Iv(3282)));
      for (let kQ of kO[Iv(2460)]()) {
        let kR = {
          "rawtext": [
            {
              "translate": Iv(4015),
              "with": {
                "rawtext": [
                  {
                    "translate":
                      Iv(4242) + kQ[Iv(6158)] + Iv(1047),
                  },
                  {
                    "translate":
                      kQ["title"],
                  },
                ],
              },
            },
          ],
        };
        this[Iv(1909)](kR, () => new i7(this[Iv(4344)], kQ)[Iv(851)]());
      }
    }
  },
  i9 = class extends hQ {
    constructor(kM) {
      const Iw = lI;
      super(kM);
      let kN = gk(kM);
      (hQ[Iw(5185)]["set"](kM, Iw(5607)),
        this[Iw(3752)](Iw(4693)),
        this["setBody"](this[Iw(5495)]()),
        kN[Iw(5607)]
          [Iw(6289)]()
          [Iw(3166)](({ canBeUpgraded: kO }) => kO)
          ["forEach"]((kO) => {
            const Ix = Iw;
            let kQ = kO[Ix(5556)] >= kO[Ix(4714)],
              kR = {
                "rawtext": [
                  {
                    "translate": kQ
                      ? Ix(468)
                      : "ui.dbe.skills.upgradeSkillButton",
                    "with": {
                      "rawtext": [
                        {
                          "translate":
                            Ix(5470) + kO["id"],
                        },
                        { "text": "" + kO[Ix(5556)] },
                      ],
                    },
                  },
                  ...(kQ
                    ? []
                    : [
                        { "text": " " },
                        ...(d9(
                          kO[Ix(1911)],
                          "training_points",
                        )[Ix(4252)] ?? []),
                      ]),
                ],
              };
            this[Ix(1909)](kR, () => {
              const Iy = Ix;
              let { trainingPoints: kS } = kN;
              (kO[Iy(5556)] < kO[Iy(4714)] &&
                kS[Iy(3915)](kO[Iy(1911)]) &&
                (kO["upgradeSkill"](),
                kM[Iy(364)]("ui.upgrade")),
                c4[Iy(2600)](kM, Iy(5607)));
            });
          }));
    }
    [lI(5495)]() {
      const Iz = lI;
      let {
          race: kM,
          skills: kN,
          transformations: kO,
        } = gk(this["initiator"]),
        kQ = kO[Iz(1003)]()[0],
        kR = [];
      return (
        kQ &&
          (kR[Iz(4079)]({
            "translate": Iz(6198),
            "with": {
              "rawtext": [
                {
                  "translate":
                    kM["id"] + Iz(5931) + kQ["id"],
                },
                { "text": "" + kQ[Iz(2635)]?.[Iz(2464)] },
              ],
            },
          }),
          kR[Iz(4079)]({ "text": "

" })),
        kN["getAllSkills"]()[Iz(3166)](
          ({ canBeUpgraded: kS }) => kS,
        )[Iz(1769)] &&
          kR[Iz(4079)]({ "translate": Iz(6084) }),
        kR[Iz(1769)] === 0 &&
          kR[Iz(4079)]({ "translate": Iz(4144) }),
        { "rawtext": kR }
      );
    }
  },
  ib = class extends hQ {
    constructor(kM) {
      const IA = lI;
      super(kM);
      let kN = gk(kM),
        { attributes: kO } = kN;
      (hQ[IA(5185)][IA(2561)](kM, IA(3651)),
        this["setTitle"](IA(3694)),
        this[IA(5795)](this[IA(5495)]()),
        kO["getAttributes"]()[
          "forEach"
        ]((kQ) => {
          const IB = IA;
          let { id: kR, value: kS } = kQ,
            kT = parseFloat(kO[IB(4340)][IB(4084)](kR)[IB(1902)](2)),
            kV = kQ[IB(3147)](),
            kW = {
              "rawtext": [
                { "translate": IB(6161) + kR },
                {
                  "text":
                    IB(4507) +
                    kS +
                    (kT !== 1 ? " x" + kT + " " : " "),
                },
                ...(d9(kV, IB(4781))[IB(4252)] ?? []),
              ],
            };
          this[IB(1909)](kW, () => {
            const IC = IB;
            (this[
              "tryBuyAttribute"
            ](kQ, 1, kV),
              c4[IC(2600)](kM, IC(3651)));
          });
        }));
    }
    ["listInfo"]() {
      const ID = lI;
      let kM = gk(this["initiator"]),
        {
          alignment: kN,
          masteries: kO,
          masterManager: kQ,
          race: kR,
          trainingMultiplier: kS,
          trainingPoints: kT,
          transformations: kV,
          zLevel: kW,
        } = kM,
        { currentTransformation: kY } = kV,
        kZ = kO[ID(2753)](kY["id"]),
        l0 = "" + (kS !== 1 ? ID(2356) + kS : "");
      return {
        "rawtext": [
          {
            "translate": ID(3047),
            "with": {
              "rawtext": [
                {
                  "text":
                    "" +
                    kW[ID(1840)] +
                    l0 +
                    ID(5407) +
                    kW["currentPoints"] +
                    "/" +
                    kW[ID(4795)]() +
                    "]
",
                },
                { "text": aN[ID(5328)](kT[ID(4191)]) + "
" },
                {
                  "rawtext": [
                    { "translate": kR["id"] },
                    { "text": "
" },
                  ],
                },
                {
                  "rawtext": [
                    {
                      "translate":
                        kR["id"] + ID(5931) + kY["id"],
                    },
                    {
                      "text": kZ
                        ? ID(2356) +
                          kZ[
                            "masteryMultiplier"
                          ] +
                          "
"
                        : "
",
                    },
                  ],
                },
                {
                  "rawtext": [
                    {
                      "translate":
                        ID(3444) + kN[ID(3949)](),
                    },
                    { "text": "
" },
                  ],
                },
                {
                  "rawtext": [
                    {
                      "translate":
                        kQ[
                          "getMasterLocalizationKey"
                        ](),
                    },
                    { "text": "

" },
                  ],
                },
              ],
            },
          },
        ],
      };
    }
    [lI(982)](kM, kN, kO) {
      const IE = lI;
      if (kM[IE(5770)] + kN >= kM[IE(483)]) return;
      let { trainingPoints: kQ } = gk(this[IE(4344)]);
      kQ[IE(3915)](kO) &&
        (kM["addValue"](kN),
        this["applyBuyEffects"]());
    }
    [lI(1643)]() {
      const IF = lI;
      (aM[IF(2746)](this[IF(4344)], 0.3, 0.5),
        this[IF(4344)][IF(364)](
          "ui.upgrade",
        ));
    }
  };
import { CONFIG as ic } from "./config/config.js";
var ig = class extends hQ {
    constructor(kM) {
      const IG = lI;
      (super(kM),
        hQ[IG(5185)]["set"](kM, "training"),
        this[IG(3752)](IG(4929)));
      let { concentrationTraining: kN } = gk(kM),
        { isTraining: kO } = kN;
      (kN[IG(5229)](),
        kO ||
          this["addButton"](
            "ui.dbe.training.shadowDummyButton",
            () => this[IG(3802)](),
          ),
        (kO || kN[IG(5194)] > 0) &&
          this[IG(1909)](
            kO
              ? "ui.dbe.training.stopConcentrationButton"
              : IG(939),
            () => {
              kO
                ? kN["stopTraining"]()
                : kN["startTraining"]();
            },
          ));
    }
    [lI(3802)]() {
      const IH = lI;
      let kM = gk(this[IH(4344)]),
        kN = kM["cooldowns"][IH(634)](
          "shadow_dummy",
        );
      if (!kN || kN[IH(2338)]()) {
        if (
          !b5[IH(2291)](
            this[IH(4344)]["dimension"],
            this["initiator"][IH(1072)],
          )
        ) {
          this[IH(4344)]["sendMessage"]({
            "translate":
              "message.summon.obstructedArea",
          });
          return;
        }
        (kM["cooldowns"][IH(5634)](
          "shadow_dummy",
          ic[IH(3206)],
        ),
          kM[
            "spawnShadowDummy"
          ]());
      } else {
        let kO = aL[IH(1859)](kN[IH(647)]());
        this[IH(4344)]["sendMessage"]({
          "translate": IH(1056),
          "with": { "rawtext": [{ ...kO }] },
        });
      }
    }
  },
  ih = class extends hP {
    constructor(kM) {
      const II = lI;
      (super(kM),
        this[II(3752)](II(3665)),
        this[II(5795)](this[II(5649)]()),
        this[II(5001)]((kN) => {
          const IJ = II;
          kN[IJ(817)] ||
            (this[IJ(776)](),
            c4[IJ(2600)](
              this[IJ(4344)],
              "select_hair",
            ));
        }));
    }
    [lI(2939)]() {
      const IK = lI;
      let { playerCustomization: kM } = gk(
          this["initiator"],
        ),
        kN = Object[IK(1264)](kM[IK(3370)][IK(1955)] || {})[
          "some"
        ](({ barberEditable: kO }) => kO);
      return (kN || this[IK(1766)](), kN);
    }
    [lI(5649)]() {
      const IL = lI;
      let { playerCustomization: kM } = gk(this[IL(4344)]),
        { activeCustomizations: kN, gender: kO } = kM,
        kQ = [];
      for (let kR in kN[IL(1955)]) {
        let kS = kM[IL(1299)](kR);
        if (
          !kS?.[IL(2631)] ||
          (kS[IL(2598)] && !kS[IL(2598)][IL(1544)](kO)) ||
          (kS[IL(6158)] === IL(4903)
            ? kS["optionCount"]
            : kS[IL(4157)][IL(1769)]) <= 1
        )
          continue;
        kQ[IL(4079)](
          { "translate": IL(1450) + kR },
          { "text": "
" },
        );
        let kT = kM[IL(5889)](kR);
        (this[IL(1909)](" ", () => kM[IL(5447)](kR, kT - 1)),
          this[IL(1909)](" ", () => kM[IL(5447)](kR, kT + 1)));
      }
      return kQ[IL(1769)] ? { "rawtext": kQ } : "";
    }
    [lI(776)]() {
      const IM = lI;
      this[IM(4344)]["playSound"](IM(4224));
    }
    [lI(1766)]() {
      const IN = lI;
      this[IN(4344)][IN(3447)]({
        "translate": IN(2708),
      });
    }
  };
function ij() {
  const IO = lI;
  (c4[IO(5958)](
    "alignment_question",
    i0,
  ),
    c4[
      "registerActionForm"
    ](IO(1333), i2),
    c4[
      "registerActionForm"
    ](IO(375), i4),
    c4[IO(5958)](IO(561), i6),
    c4[IO(5958)]("quest", i7),
    c4[IO(5958)]("quest_list", i8),
    c4[IO(5958)](IO(6247), ih),
    c4[IO(5958)]("select_race", i1),
    c4[IO(5958)](IO(2270), i5),
    c4[IO(5958)]("skills", i9),
    c4[IO(5958)]("statistics", ib),
    c4[IO(5958)]("training", ig),
    c4[
      "registerActionForm"
    ](IO(934), hZ));
}
ij();
import { system as ik } from "@minecraft/server";
import { GameMode as im } from "@minecraft/server";
var ip = {
    "dbe:kame_house_sign": 12,
  },
  iq = class {
    constructor() {
      const IP = lI;
      this[IP(753)] = this[IP(753)][IP(4779)](this);
    }
    [lI(753)]({ block: kM, player: kN }) {
      const IQ = lI;
      if (
        kN &&
        kN["getGameMode"]() ===
          im["Creative"]
      ) {
        let kO =
          Number(
            kM[IQ(1058)]["getState"](
              "dbe:part",
            ),
          ) + 1;
        kM[IQ(5769)](
          kM[IQ(1058)][IQ(1559)](IQ(4096), kO % (ip[kM[IQ(4944)]] + 1)),
        );
      }
    }
  };
import {
  BlockPermutation as iu,
  GameMode as iv,
  system as iw,
  world as ix,
} from "@minecraft/server";
var iy = class {
  constructor() {
    const IR = lI;
    ((this[IR(5557)] =
      this[
        "beforeOnPlayerPlace"
      ][IR(4779)](this)),
      (this["onTick"] = this[IR(4837)][IR(4779)](this)),
      (this[
        "onPlayerInteract"
      ] = this[IR(753)][IR(4779)](this)));
  }
  [lI(5557)](kM) {
    const IS = lI;
    let kN = gE[IS(5687)](
      kM[
        "permutationToPlace"
      ][IS(6158)]["id"],
    );
    kM[IS(1506)] = kM[IS(1506)][IS(1559)](
      "dbe:is_petrified",
      kN?.[IS(3978)] ?? true,
    );
  }
  [lI(4837)]({ block: kM, dimension: kN }) {
    const IT = lI;
    let kO = gE[IT(5687)](kM[IT(4944)]);
    if (!kO) return;
    let { permutation: kQ, typeId: kR } = kM,
      kS = kM[IT(1592)](),
      kT = kQ[IT(6285)](),
      kV = kT[IT(5913)],
      kW = kO[IT(6327)] - 1;
    if (kV !== void 0) {
      if (kV !== kO[IT(3978)]) {
        ((kT[IT(5913)] = kO[IT(3978)]),
          kM[IT(5769)](iu[IT(2253)](kM[IT(4944)], kT)));
        return;
      }
      if (!kV && iw[IT(5267)] % 20 === 0) {
        let kY = aE[
            "getNearbyBlocks"
          ](kR, kN, kS, 1),
          kZ = kY[IT(3828)](
            (l1) => +(l1[IT(1058)][IT(2294)](IT(4101)) === kW),
          ),
          l0 = Math[IT(501)](kW, kY[IT(1769)] - 1);
        ((kT[IT(4101)] = l0),
          (kT[IT(4690)] = kZ),
          kM[IT(5769)](iu[IT(2253)](kM[IT(4944)], kT)),
          l0 === kW &&
            iw[IT(3012)](() => {
              const IU = IT;
              (kN[IU(3842)](IU(2434), kS),
                kN[IU(364)](
                  "block.dragon_ball.glowing",
                  kS,
                ));
            }));
      }
    }
  }
  [lI(753)]({ block: kM, dimension: kN, player: kO }) {
    const IV = lI;
    let kQ = gE[IV(5687)](kM[IV(4944)]);
    if (!kQ || kQ[IV(3978)]) return;
    let kR = kM[IV(1592)](),
      kS = aE[IV(5725)](kM[IV(4944)], kN, kR, 1)[IV(3953)](
        0,
        kQ[IV(6327)],
      );
    if (kS[IV(1769)] === kQ[IV(6327)]) {
      h9[
        "spawnShenronFromDragonBall"
      ](kQ, kN, kR);
      for (let kT of kS) kT[IV(4475)](IV(1422));
      kO?.[IV(1479)]() !== iv["Creative"] &&
        kQ["petrify"]();
    } else {
      if (kM[IV(1330)]()) {
        let kV = ix[IV(6423)]()[IV(4359)](kM);
        if ((kM["setType"](IV(1422)), kV)) {
          for (let kW of kV) kN[IV(2836)](kW, kM[IV(1592)]());
        }
      }
    }
  }
};
import { CONFIG as iz } from "./config/config.js";
import {
  EquipmentSlot as iA,
  ItemStack as iB,
  system as iC,
} from "@minecraft/server";
import { ActionFormData as iD } from "@minecraft/server-ui";
function a() {
  const Mz = [
    "getBehavior",
    "WarpedSlab",
    "JungleHills",
    "compatibility",
    "minecraft:iron_ingot",
    "minecraft:leather_chestplate",
    "getCooldownTicksRemaining",
    "minecraft:chiseled_quartz_block",
    "minecraft:bed",
    "SpruceDoor",
    "MangroveDoubleSlab",
    "minecraft:jungle_boat",
    "Element87",
    "WoodenShovel",
    "createFusionName",
    "Campfire",
    "Leather",
    "dbe:entities",
    "minecraft:tinted_glass",
    "minecraft:soulsand_valley",
    "Element82",
    "getRewardMessage",
    "minecraft:green_harness",
    "minecraft:purpur_stairs",
    "Element28",
    "minecraft:nautilus",
    "amount",
    "SmoothQuartz",
    "Element42",
    "saveAttributes",
    "startTime",
    "CutRedSandstoneSlab",
    "common",
    "minecraft:explorer_pottery_sherd",
    "questsData",
    "PolishedGranite",
    "Sugar",
    "UnlitRedstoneTorch",
    "isAvailable",
    "minecraft:dolphin",
    "minecraft:blackstone",
    "WarpedFence",
    "Witch",
    "WaxedExposedCopper",
    "PaleOakButton",
    "GoldenShovel",
    "UnpoweredComparator",
    "type",
    "partnerPlayer",
    "constitution",
    "attribute.",
    "playerBlockedPermissions",
    "colorPriority",
    "JungleStairs",
    "minecraft:green_stained_glass_pane",
    "minecraft:gold_ore",
    "minecraft:lit_deepslate_redstone_ore",
    "ownerId",
    "minecraft:sticky_piston_arm_collision",
    "StrippedDarkOakWood",
    "minecraft:wooden_pickaxe",
    "minecraft:warped_slab",
    "BirchPlanks",
    "getQuests",
    "minecraft:cold_taiga_mutated",
    "music.game.quest_completed",
    "minecraft:flowering_azalea",
    "DeepslateTileWall",
    "WitherSkeletonSpawnEgg",
    "minecraft:pale_oak_trapdoor",
    "minecraft:host_armor_trim_smithing_template",
    "minecraft:chiseled_deepslate",
    "minecraft:blackstone_stairs",
    "LightGrayCandle",
    "BirchSlab",
    "applyDamageToEntity",
    "applyPowerFruitEffect",
    "getQuestDataById",
    "Element98",
    "isAprilFools",
    "attributeManager",
    "VexSpawnEgg",
    "OxidizedChiseledCopper",
    "combat.small_hit",
    "LongWaterBreathing",
    "minecraft:birch_fence",
    "SoulSand",
    "ui.dbe.skills.nextTransformation",
    "minecraft:spruce_hanging_sign",
    "CrimsonHangingSign",
    "solariscore:crop",
    "WhiteStainedGlass",
    "minecraft:red_candle",
    "minecraft:weakness",
    "minecraft:mossy_stone_bricks",
    "transformationId",
    "attributes",
    "entityHurt",
    "SpruceLeaves",
    "getData",
    "BlackDye",
    "Apple",
    "PinkConcretePowder",
    "wishesMap",
    "minecraft:diorite_stairs",
    "common.spark",
    "BreezeSpawnEgg",
    "barValue",
    "minecraft:phantom_membrane",
    "Element51",
    "minecraft:sculk_sensor",
    "Air",
    "has",
    "MelonBlock",
    "INITIAL_LEVEL",
    "RedstoneWire",
    "minecraft:light_blue_bundle",
    "minecraft:vex_spawn_egg",
    "BlueGlazedTerracotta",
    "minecraft:string",
    "snake_path_end",
    "minecraft:boat",
    "WaxedOxidizedCopperDoor",
    "applyComboIn",
    "WoodenSword",
    "BrewingStand",
    "minecraft:agent",
    "OxidizedCopperDoor",
    "kiDrainTrigger",
    "PistonArmCollision",
    "minecraft:blue_carpet",
    "minecraft:sculk_vein",
    "minecraft:paper",
    "checkPotaraConditions",
    "WaxedDoubleCutCopperSlab",
    "entityRegionCache",
    "select_hair",
    "minecraft:creaking_heart",
    "teleportToEntity",
    "registerQuestData",
    "map",
    "minecraft:phantom_spawn_egg",
    "ChainCommandBlock",
    "autoComplete",
    "getSeededRandomItems",
    "OrangeShulkerBox",
    "raceData",
    "Donkey",
    "JungleSapling",
    "OakShelf",
    "AnglerPotterySherd",
    "LongSlowFalling",
    "BambooMosaicStairs",
    "DarkOakFence",
    "minecraft:pink_candle",
    "Forest",
    "animation.player.metamoran_dance_right",
    "minecraft:rail",
    "minecraft:oxidized_chiseled_copper",
    "transformation_unlocked",
    "minecraft:brown_candle_cake",
    "minecraft:dead_horn_coral_wall_fan",
    "FireCoral",
    "minecraft:polished_blackstone_wall",
    "minecraft:crimson_forest",
    "Shield",
    "minecraft:bat",
    "minecraft:silk_touch",
    "tryBreakGuard",
    "startIncrease",
    "masteryId",
    "Power",
    "LightGrayStainedGlass",
    "MangroveSlab",
    "getAllStates",
    "Falha ao conceder recompensa:",
    "_isGuarding",
    "Pig",
    "getAllSkills",
    "Consume",
    "OakBoat",
    "isKnockedOut",
    "minecraft:bee",
    "ChiseledQuartzBlock",
    "Element110",
    "auraProperties",
    "minecraft:mangrove_planks",
    "validateAndUnlockAllMissions",
    "WaxedOxidizedCopperChest",
    "getCurrentKiColor",
    "LightBlock14",
    "minecraft:waxed_exposed_chiseled_copper",
    "getAvailableTransformations",
    "ResinBrickDoubleSlab",
    "lockMode",
    "getAttributes",
    "getDBEEntityDataByTypeId",
    "targetSize",
    "knockout",
    "message.senzuBeanDaily.error",
    "tryRemoveBlock",
    "PetrifiedOakDoubleSlab",
    "minecraft:parched_spawn_egg",
    "minecraft:dark_oak_pressure_plate",
    "SilverGlazedTerracotta",
    "permissionCategories",
    "FollowOrbit",
    "StonyPeaks",
    "minecraft:hard_black_stained_glass",
    "Taiga",
    "minecraft:element_102",
    "minecraft:nautilus_spawn_egg",
    "minecraft:chiseled_sandstone",
    "getDefaultColor",
    "handleOozaruSound",
    "minecraft:waxed_weathered_chiseled_copper",
    "requiredBalls",
    "questsInfo",
    "minecraft:conduit_power",
    "StrippedBirchWood",
    "minecraft:azure_bluet",
    "MelonSeeds",
    "facing_direction",
    "addItem",
    "Allow",
    "Creative",
    "GlowstoneDust",
    "LightBlock8",
    "concentrationBar",
    "StrippedJungleLog",
    "CherryShelf",
    "FriendPotterySherd",
    "ExplorerPotterySherd",
    "Reeds",
    "state",
    "getCatalogForNpc",
    "BirchChestBoat",
    "Magma",
    "DeadHornCoralWallFan",
    "minecraft:bamboo_fence_gate",
    "CyanCandleCake",
    "Blindness",
    "expirationDate",
    "Vex",
    "Vindicator",
    "getDefinedTasks",
    "now",
    "Portal",
    "minecraft:soul_torch",
    "LightGrayConcretePowder",
    "minecraft:waxed_exposed_cut_copper_stairs",
    "minecraft:mangrove_pressure_plate",
    "minecraft:white_terracotta",
    "minecraft:element_83",
    "minecraft:egg",
    "minecraft:blue_bundle",
    "getRemainingTicks",
    "addValue",
    "minecraft:enderman",
    "onApply",
    "IronBars",
    "dbe:ultra_instinct",
    "minecraft:birch_standing_sign",
    "minecraft:tall_grass",
    "LitFurnace",
    "minecraft:bamboo_standing_sign",
    "minecraft:spider_eye",
    "BubbleColumn",
    "Element88",
    "minecraft:crimson_trapdoor",
    "minecraft:light_block_8",
    "inputInfo",
    "change_race",
    "applyBucketMedicalLiquidEffect",
    "seu c\u00f3digo",
    "minecraft:green_carpet",
    "Zombie",
    "entityExplosion",
    "price",
    "minecraft:warped_fence_gate",
    "minecraft:taiga_hills",
    "minecraft:prismarine",
    "minecraft:netherite_upgrade_smithing_template",
    "Cat",
    "minecraft:stone_brick_double_slab",
    "canMoveWhileFiring",
    "minecraft:melon_slice",
    "itemStack",
    "minecraft:deep_dark",
    "isPlayer",
    "minecraft:stripped_cherry_log",
    "minecraft:exposed_cut_copper_slab",
    "minecraft:bubble_coral_block",
    "getEquippedSkills",
    "minecraft:monument",
    "giveItems",
    "setEquipment",
    "ui.dbe.npcKamiSamaMain.goodText",
    "minecraft:waxed_weathered_cut_copper_slab",
    "minecraft:wooden_sword",
    "MagentaConcrete",
    "SporeBlossom",
    "minecraft:waxed_oxidized_copper_grate",
    "minecraft:birch_forest_hills_mutated",
    "generateLootFromBlockPermutation",
    "Jump",
    "dbe:gender",
    "minecraft:warped_planks",
    "minecraft:mega_taiga",
    "Element6",
    "loose",
    "resetMultiplier",
    "getLootTableManager",
    "barId",
    "getChunkId",
    "Mooshroom",
    "PolishedTuffWall",
    "ui.dbe.backButton",
    "lastEntityDimension",
    "minecraft:luck_of_the_sea",
    "minecraft:cherry_sapling",
    "lastStrafeDirection",
    "common.power_down",
    "minecraft:sandstone",
    "alignment_question",
    "Frog",
    "toLowerCase",
    "Weakness",
    "dbe:dirtstone_grass",
    "WeatheredCopperLantern",
    "minecraft:gold_nugget",
    "SkeletonSkull",
    "_frame",
    "minecraft:redwood_taiga_hills_mutated",
    "MediumAmethystBud",
    "BreezeWindChargeProjectile",
    "GreenTerracotta",
    "BlueBundle",
    "minecraft:ravager",
    "minecraft:pink_stained_glass",
    "Gravel",
    "minecraft:waxed_oxidized_double_cut_copper_slab",
    "updateOrbs",
    "autoStart",
    "minecraft:lightning_bolt",
    "Element114",
    "dbe:switch_to_ranged",
    "ShaperArmorTrimSmithingTemplate",
    "maxWishes",
    "player",
    "MilkBucket",
    "minecraft:empty_map",
    "GrayShulkerBox",
    "minecraft:birch_shelf",
    "SlimeBall",
    "dragonBallManager",
    "CopperIngot",
    "onComplete",
    "entityAttack",
    "RedNetherBrickWall",
    "tupleToRgb",
    "playSound",
    "minecraft:oxidized_double_cut_copper_slab",
    "minecraft:crop_growth_emitter",
    "Cobblestone",
    "CopperShovel",
    "spawnChance",
    "minecraft:cactus",
    "minecraft:pink_glazed_terracotta",
    "side",
    "OxidizedCopperChest",
    "PurpleTerracotta",
    "main_functions",
    "minecraft:target",
    "ChiseledCopper",
    "Furnace",
    "transitionBattlePower",
    "Torchflower",
    "LightningBolt",
    "minecraft:jungle_hanging_sign",
    "isBase",
    "minecraft:green_wool",
    "minecraft:channeling",
    "selectNextSlot",
    "isFood",
    "AcaciaDoubleSlab",
    "getRewards",
    "Book",
    "cooldownDuration",
    "minecraft:light_block_15",
    "dbe:setrace",
    "Define atributos (for\u00e7a, destreza, etc.).",
    "TropicalFish",
    "minecraft:sandstone_stairs",
    "minecraft:glow_squid_spawn_egg",
    "resetHudElementsVisibility",
    "masters",
    "minecraft:long_mundane",
    "minecraft:danger_pottery_sherd",
    "TadpoleBucket",
    "ColoredTorchPurple",
    "minecraft:allow",
    "minecraft:yellow_concrete",
    "quest.objective.defeat_enemy",
    "minecraft:standing_banner",
    "skill.ultra_instinct",
    "minecraft:elytra",
    "currentTier",
    "slots",
    "teleportOnStart",
    "minecraft:purpur_double_slab",
    "minecraft:bamboo_door",
    "minecraft:resin_brick_stairs",
    "minecraft:waxed_copper_golem_statue",
    "minecraft:jukebox",
    "minecraft:kelp",
    "WaxedOxidizedCopper",
    "minecraft:birch_sapling",
    "minecraft:warped_stem",
    "minecraft:diamond_leggings",
    "StoneAxe",
    "Banner",
    "minecraft:chiseled_stone_bricks",
    "deleteQuest",
    "flatMap",
    "minecraft:free",
    "minecraft:crimson_hyphae",
    "common.whoosh",
    "sourceId",
    "Element95",
    "minecraft:goat_spawn_egg",
    "minecraft:blue_shulker_box",
    "RawCopper",
    "getSelectTransformationButtonConfig",
    "music.game.lookout_theme",
    "minecraft:dark_oak_slab",
    "minecraft:oxidized_cut_copper",
    "WaxedWeatheredChiseledCopper",
    "minecraft:inventory",
    "AcaciaPressurePlate",
    "titlesMap",
    "minecraft:crimson_stem",
    "flyMode",
    "minecraft:stripped_birch_log",
    "Brick",
    "minecraft:wind_charge_projectile",
    "quest.reward.friendship_points",
    "tail_regeneration",
    "minecraft:mossy_cobblestone",
    "minecraft:warped_fence",
    "Element40",
    "SpruceFence",
    "dbe:beam_gap",
    "minecraft:copper_axe",
    "MaterialReducer",
    "Shipwreck",
    "minecraft:fire_aspect",
    "LightBlock15",
    "loadMasters",
    "rapidMovementCooldown",
    "minecraft:magenta_harness",
    "spawnLocation",
    "DrownedSpawnEgg",
    "minecraft:red_stained_glass_pane",
    "updateEntityRegions",
    "ui.dbe.skills.maximizedSkillButton",
    "minecraft:cobbled_deepslate_stairs",
    "Survival",
    "minecraft:hanging_roots",
    "Sandstone",
    "
- ",
    "minecraft:resin_clump",
    "minecraft:skeleton_horse_spawn_egg",
    "TuffSlab",
    "JumpBoost",
    "handleSpeed",
    "BlastFurnace",
    "TuffBricks",
    "Speed",
    "Tadpole",
    "maxValue",
    "ui.dbe.npcEnmaDaiohMain.goodText",
    "getAllDialogues",
    "dbe:switch_to_walk",
    "applyAreaDamage",
    "_movement",
    "minecraft:sculk_shrieker",
    "region",
    "Absorption",
    "HangingRoots",
    "minecraft:waxed_oxidized_copper_golem_statue",
    "DeepslateIronOre",
    "minecraft:mesa",
    "StoneSpear",
    "minecraft:bubble_coral_fan",
    "minecraft:light_block_10",
    "MegaTaigaHills",
    "Enum",
    "min",
    "minecraft:dark_oak_leaves",
    "setCurrent",
    "teaching",
    "GreenCandleCake",
    "dbe:attribute",
    "Deepslate",
    "minecraft:waxed_exposed_copper_door",
    "PinkShulkerBox",
    "minecraft:netherite_horse_armor",
    "PillagerOutpost",
    "BambooDoubleSlab",
    "minecraft:blue_stained_glass",
    "JungleWallSign",
    "minecraft:invisibility",
    "biomeLocation",
    "minecraft:donkey",
    "minecraft:black_terracotta",
    "getTrainingWeight",
    "dbe:ki_attack_color_0",
    "minecraft:cherry_wood",
    "YellowGlazedTerracotta",
    "minecraft:raw_gold_block",
    "minecraft:brewing_stand",
    "DeepslateDiamondOre",
    "saveProperties",
    "hair",
    "minecraft:acacia_shelf",
    "Bee",
    "minecraft:birch_hanging_sign",
    "ki_sense",
    "N\u00famero de jogadores ",
    "applyTransformation",
    "entityHitEntity",
    "minecraft:blue_glazed_terracotta",
    "minecraft:torchflower",
    "minecraft:powder_snow_bucket",
    "RedstoneBlock",
    "removeOnDeath",
    "minecraft:weathered_copper_chest",
    "questsMap",
    "WallSign",
    "applyRacialModifiers",
    "Element10",
    "minecraft:hunger",
    "BambooPlanks",
    "minecraft:equippable",
    "minecraft:melon_seeds",
    "DragonEgg",
    "DarkOakLog",
    "AndesiteSlab",
    "minecraft:cherry_chest_boat",
    " RollDiff: ",
    "tailCurled",
    "Conduit",
    "Pumpkin",
    "addProgress",
    "WaxedExposedCopperBulb",
    "snake_path_2",
    "runInterval",
    "news",
    "GrayConcretePowder",
    "minecraft:acacia_pressure_plate",
    "minecraft:light_blue_candle",
    "minecraft:birch_trapdoor",
    "minecraft:diamond_helmet",
    "minecraft:firework_rocket",
    "baseScale",
    "StructureBlock",
    "minecraft:stripped_dark_oak_wood",
    "statusIndicator",
    "minecraft:endermite_spawn_egg",
    "minecraft:brown_shulker_box",
    "FlowerForest",
    "minecraft:acacia_slab",
    "ExtremeHillsMutated",
    "PolishedTuff",
    "items",
    "DeadBrainCoralBlock",
    "minecraft:dead_horn_coral",
    "common.dodge",
    "Nautilus",
    "AxolotlBucket",
    "minecraft:lapis_ore",
    "setCamera",
    "minecraft:prismarine_brick_slab",
    "Skill '",
    "minecraft:beetroot_soup",
    "inanimate",
    "addIcon",
    "isArray",
    "minecraft:jungle_chest_boat",
    "onRedstoneUpdate",
    "minecraft:granite_slab",
    "setEnabledBlockComponents",
    "CopperChest",
    "minecraft:zombie_villager",
    "LimeCarpet",
    "minecraft:waxed_oxidized_copper_bulb",
    "getAllQuestData",
    "minecraft:sheep",
    "calculateRotation",
    "minecraft:waxed_oxidized_copper_chain",
    "fillBlocks",
    "CutCopper",
    "friendlyDamage",
    "mob.shenron.flying",
    "getModifiedSkillDamage",
    "WarpedButton",
    "status_slot_",
    "
PitchDiff: ",
    "minecraft:lead",
    "Meadow",
    "minecraft:redstone_torch",
    "Fireball",
    "minecraft:deepslate_tile_double_slab",
    "minecraft:happy_ghast",
    "minecraft:red_dye",
    "dbe_join_other_world",
    "VindicatorSpawnEgg",
    "blockInputPermission",
    "transformationData",
    "minecraft:pumpkin_stem",
    "tierIndex",
    "minecraft:strong_healing",
    "
 - ",
    "density",
    "handleJump",
    "removePercentage",
    "jumpCount",
    "setAttributes",
    "FixedBoom",
    "minecraft:vex_armor_trim_smithing_template",
    "getCooldown",
    "Element43",
    "minecraft:deepslate_tiles",
    "FeatherFalling",
    "PrismarineBrickDoubleSlab",
    "Impaling",
    "minecraft:magma_cream",
    "' n\u00e3o foi definida ou \u00e9 invalida.",
    "DeadFireCoralWallFan",
    "addArea",
    "minecraft:fence_gate",
    "SpruceChestBoat",
    "applyTeleportEffects",
    "getRemainingTime",
    "minecraft:blaze",
    "LightBlueConcretePowder",
    "minecraft:mojang_banner_pattern",
    "male",
    "minecraft:exposed_copper_chain",
    "kiAttackProperties",
    "minecraft:deepslate_diamond_ore",
    "setAlignment",
    "entity.",
    "minecraft:waxed_oxidized_copper_lantern",
    "BasaltDeltas",
    "minecraft:eye_armor_trim_smithing_template",
    "minecraft:netherite_boots",
    "item.senzu_bean.use",
    "PolishedGraniteDoubleSlab",
    "minecraft:copper_shovel",
    "minecraft:spyglass",
    "PolishedAndesite",
    "ActivatorRail",
    "minecraft:element_94",
    "registerCustomComponent",
    "common.bukujyutsu_up",
    "GoldIngot",
    "minecraft:yellow_dye",
    "minecraft:tropicalfish",
    "ExposedLightningRod",
    "CopperAxe",
    "minecraft:grass_path",
    "minecraft:oxidized_copper_door",
    "minecraft:dark_oak_hanging_sign",
    "minecraft:orange_tulip",
    "setDynamicProperty",
    "Element24",
    "Element67",
    "Element118",
    "CrimsonFence",
    "updateColorOverrides",
    "CrimsonStem",
    "minecraft:element_114",
    "Free",
    "getTypeFamilies",
    "SuspiciousGravel",
    "pow",
    "QuartzSlab",
    "minecraft:moss_carpet",
    "isRestartable",
    "minecraft:red_sandstone_stairs",
    "PolishedGraniteStairs",
    "getInProgressTasks",
    "cut_tail",
    "isAndroid",
    "minecraft:trail_ruins",
    "LightBlueCandle",
    "_title",
    "minecraft:pale_oak_chest_boat",
    "minecraft:vindicator_spawn_egg",
    "ui.dbe.customization.title",
    "GoldenNautilusArmor",
    "block.false_permissions",
    "minecraft:nether_gold_ore",
    "WaxedWeatheredCopperChest",
    "minecraft:lectern",
    "GreenCandle",
    "minecraft:lime_shulker_box",
    "DragonFireball",
    "minecraft:polished_blackstone_bricks",
    "wishes_made",
    ".objective_",
    "minecraft:deepslate_tile_slab",
    "\u00a7r\u00a77",
    "ElderGuardianSpawnEgg",
    "MossCarpet",
    "Piercing",
    "minecraft:rabbit",
    "minecraft:element_68",
    "DiamondLeggings",
    "JunglePlanks",
    " venceu o Torneio de Artes Marciais!",
    "Bone",
    "minecraft:crimson_roots",
    "cooldowns",
    "_masterManager",
    "O valor precisa ser um n\u00famero.",
    "minecraft:piglin_spawn_egg",
    "minecraft:nether_sprouts",
    "minecraft:zombie_pigman_spawn_egg",
    "minecraft:acacia_sign",
    "minecraft:barrier",
    "IronHelmet",
    "minecraft:hard_purple_stained_glass",
    "minecraft:music_disc_wait",
    "WeatheredCopper",
    "LightBlock0",
    "patron",
    "runIds",
    "GraniteStairs",
    "dbe:color_2_g",
    "dbe:flying_nimbus",
    "PolishedBlackstoneDoubleSlab",
    "minecraft:xp_bottle",
    "taskData",
    "minecraft:end_crystal",
    "TintedGlass",
    "Element71",
    "dbe:korin",
    "onPlayerInteract",
    "get",
    "addModifiedPoints",
    "hasAttributesDefined",
    "minecraft:cherry_boat",
    "fusion_scene",
    "minecraft:third_person",
    "minecraft:brick",
    "RedCarpet",
    "Squid",
    "minecraft:stripped_cherry_wood",
    "minecraft:lime_candle",
    "minecraft:mossy_cobblestone_slab",
    "WaxedOxidizedCutCopperStairs",
    "minecraft:cracked_deepslate_tiles",
    "wishData",
    "minecraft:long_regeneration",
    "entitySpawn",
    "Nausea",
    "DarkOakPlanks",
    "FireCoralFan",
    "LightGrayCandleCake",
    "minecraft:command_block",
    "playShearSoundEffect",
    "OakWood",
    "StrippedMangroveLog",
    "minecraft:dune_armor_trim_smithing_template",
    "Swiftness",
    "dbe:race",
    "codeId",
    "Any",
    "wish.",
    "rewards",
    "skillId",
    "RedSandstoneWall",
    "dbeEntity",
    "minecraft:smooth_quartz_stairs",
    "minecraft:lapis_block",
    "Kelp",
    "minecraft:granite",
    "CoalBlock",
    "BastionRemnant",
    "ui.dbe.npcKamiSamaCutTail.text",
    "minecraft:stripped_spruce_log",
    "LightBlock11",
    "EndStoneBrickWall",
    "minecraft:cooked_salmon",
    "chunkXZ",
    "ui.dbe.shop.title",
    "WaxedExposedLightningRod",
    "LingeringPotion",
    "minecraft:warped_standing_sign",
    "minecraft:light_blue_stained_glass",
    "strafePressed",
    "PufferfishBucket",
    "StoneBeach",
    "minecraft:cherry_fence",
    "minecraft:element_44",
    "tags",
    "MIN_SAFE_INTEGER",
    "minecraft:element_116",
    "setColor",
    "PaleOakSign",
    "defaultValue",
    "canceled",
    "npcCatalogConfig",
    "FlowingWater",
    "minecraft:anvil",
    "Charcoal",
    "worldMartialArtsTournamentLoaded",
    "SpruceBoat",
    "LimeStainedGlassPane",
    "vehicle",
    "SunflowerPlains",
    "stamina",
    "objective",
    "Allium",
    "RottenFlesh",
    "minecraft:small_fireball",
    "ChiseledResinBricks",
    "tryTeleport",
    "minecraft:waxed_exposed_cut_copper_slab",
    "Density",
    "ui.dbe.npcKorinMain.fishText",
    "Lunge",
    "minecraft:glow_frame",
    "minecraft:jungle_slab",
    "ui.dbe.npcKorinMain.flyingNimbusButton",
    "minecraft:bundle",
    "minecraft:element_37",
    "spawnShadowDummy",
    "WhiteCandle",
    "dbe:functions",
    "minecraft:camel_spawn_egg",
    "CopperHoe",
    "gravity",
    "ExtremeHills",
    "FlowingLava",
    "display",
    "minecraft:cracked_deepslate_bricks",
    "ArmorStand",
    "quest",
    "SkullPotterySherd",
    "Wolf",
    "dbe:gravity_machine",
    "distance",
    "minecraft:howl_pottery_sherd",
    "getTasks",
    "backLeft",
    "minecraft:acacia_button",
    "MusicDiscBlocks",
    "entity_enter_region",
    "isHover",
    "Chorusfruit",
    "pitchDiff",
    "WaxedCopperBars",
    "_concentrationTraining",
    "minecraft:prismarine_bricks",
    "claimed_items",
    "BambooRaft",
    "minecraft:copper_chest",
    "setProperty",
    "WaxedOxidizedCopperBulb",
    "LightBlock9",
    "PinkCandleCake",
    "minecraft:flow_pottery_sherd",
    "minecraft:small_dripleaf_block",
    "CookedBeef",
    "minecraft:red_sandstone_slab",
    "MossyStoneBricks",
    "minecraft:acacia_wall_sign",
    "BlazeSpawnEgg",
    "inventory",
    "Element47",
    "updateStats",
    "minecraft:rabbit_stew",
    "LimeShulkerBox",
    "NameTag",
    "entityDefinitions",
    "DriedKelp",
    "RawIronBlock",
    "minecraft:light_weighted_pressure_plate",
    "saveProgress",
    "BrownWool",
    "BirchStairs",
    "minecraft:bone_meal",
    "ColoredTorchRed",
    "Abre um formul\u00e1rio para um jogador.",
    "CrimsonShelf",
    "minecraft:zombie_head",
    "isStarted",
    "PackedIce",
    "minecraft:brown_glazed_terracotta",
    "RedWool",
    "movement",
    "minecraft:tube_coral_fan",
    "StandingSign",
    "saturationModifier",
    "rapid_movement",
    "minecraft:waxed_weathered_lightning_rod",
    "WarmOcean",
    "minecraft:stripped_pale_oak_wood",
    "minecraft:wet_sponge",
    "hiddenFromSelection",
    "minecraft:diorite_slab",
    "applyKnockback",
    "selectedTransformationId",
    "LightBlock6",
    "lockRace",
    "minecraft:golden_nautilus_armor",
    "dbe:dialogue_registry",
    "mentorId",
    "BrownEgg",
    "minecraft:black_glazed_terracotta",
    "objectivesCompleted",
    "WanderingTraderSpawnEgg",
    "AcaciaButton",
    "resetProperty",
    "minecraft:acacia_fence_gate",
    "then",
    "minecraft:polished_andesite",
    "transformations",
    "Element31",
    "BambooMosaicSlab",
    "getGravityMachineId",
    "minecraft:waxed_exposed_copper_bars",
    "ui.dbe.training.concentrationButton",
    "minecraft:tripwire_hook",
    "minecraft:red_wool",
    "minecraft:purple_terracotta",
    "MusicDiscOtherside",
    "minecraft:soul_campfire",
    "minecraft:smooth_red_sandstone",
    "minecraft:spruce_planks",
    "minecraft:cyan_dye",
    "REWARD_MODIFIERS",
    "minecraft:trial_chambers",
    "colorToRgb",
    "minecraft:element_23",
    "getRelativeLocation",
    "minecraft:music_disc_creator_music_box",
    "minecraft:birch_slab",
    "BlackHarness",
    "minecraft:lukewarm_ocean",
    "minecraft:dark_oak_stairs",
    "TRAINING_WEIGHTS",
    "minecraft:waxed_copper",
    "Villager",
    "isDrifting",
    "IronChain",
    "Element3",
    "setEnabledItemComponents",
    "getEntitiesFromViewDirection",
    "MangroveTrapdoor",
    "minecraft:coal_ore",
    "ResinBlock",
    "music.game.world_martial_arts_tournament_theme",
    "minecraft:waxed_weathered_cut_copper",
    "CoastArmorTrimSmithingTemplate",
    "ui.dbe.alignmentQuestion.title",
    "minecraft:hardened_clay",
    "triggerChance",
    "Element86",
    "minecraft:emerald",
    "minecraft:stone_pickaxe",
    "minecraft:red_sand",
    "kami_sama_skills",
    "isChristmas",
    "minecraft:sponge",
    "tryBuyAttribute",
    "Element101",
    "AcaciaSapling",
    "block.gravity_machine.ambient",
    "rotateZ",
    "minecraft:beacon",
    "removeAllModifiers",
    "masterDefinitions",
    "TwistingVines",
    "button",
    "minecraft:bamboo_pressure_plate",
    "minecraft:lunge",
    "sqrt",
    "minecraft:bastion_remnant",
    "dbe:enable_movement",
    "ui.dbe.npcKamiSamaMain.neutralText",
    "minecraft:black_shulker_box",
    "minecraft:magma_cube_spawn_egg",
    "Inst\u00e2ncia de RegionManager n\u00e3o encontrada para a dimens\u00e3o fornecida.",
    "ChiseledTuff",
    "CopperSword",
    "getUnlockableLevelTransformations",
    "CherryHangingSign",
    "dbe:color_1_g",
    "npcTypeId",
    "minecraft:waxed_copper_chain",
    "deleteInstance",
    "MagentaShulkerBox",
    "minecraft:warped_pressure_plate",
    "dialog",
    "LightBlock10",
    "message.quest.error.duplicateTypeActive",
    "AcaciaFence",
    "WhiteStainedGlassPane",
    "stopQuest",
    "minecraft:blast_protection",
    "minecraft:skeleton_spawn_egg",
    "minecraft:book",
    "dbe:setcolor",
    "getSpawnPoint",
    "HardenedClay",
    "DeadTubeCoralBlock",
    "getEntities",
    "reward.friendship_points",
    "MangroveBoat",
    "_playerCustomization",
    "OrangeDye",
    "getAllWishes",
    "StrippedPaleOakWood",
    "minecraft:waxed_weathered_cut_copper_stairs",
    "DeepDark",
    "ui.dbe.npcKorinMain.goodText",
    "minecraft:blue_dye",
    "minecraft:basalt_deltas",
    "Wheat",
    "lookoutLoaded",
    "statsMap",
    "wasSprinting",
    "DeadHornCoral",
    "minecraft:levitation",
    "minecraft:polar_bear",
    "pos1",
    "calculateHeightSensors",
    "title",
    "18222291WzGfiV",
    ".single",
    "challenge",
    "JaggedPeaks",
    "applyDefaultModifiers",
    "ColdTaigaHills",
    "minecraft:allay",
    "Cauldron",
    "getDimension",
    "minecraft:spruce_shelf",
    "message.shadowDummy.cooldownWarning",
    "minecraft:flame",
    "permutation",
    "getCounterText",
    "setProgress",
    "updateBalls",
    "params",
    "DarkOakShelf",
    "minecraft:iron_horse_armor",
    "minecraft:polished_blackstone_slab",
    "quest_completed",
    "BrownCandle",
    "Farmland",
    "switchToHover",
    "minecraft:orange_terracotta",
    "WayfinderArmorTrimSmithingTemplate",
    "location",
    "BoneMeal",
    "WeatheredCopperChest",
    "Temple",
    "minecraft:structure_block",
    "addPoints",
    "minecraft:stripped_crimson_hyphae",
    "CutRedSandstoneDoubleSlab",
    "getItemAmount",
    "quest.objective.deliver_item",
    "WarpedShelf",
    "friendshipPoints",
    "clearCooldown",
    "WaxedWeatheredCopperBulb",
    "minecraft:piglin_head",
    "HostArmorTrimSmithingTemplate",
    "DragonHead",
    "minecraft:tuff_wall",
    "snake_path_3",
    "DeadTubeCoralWallFan",
    "NetheriteHoe",
    "DesertMutated",
    "BirchForestHillsMutated",
    "minecraft:blue_harness",
    "AcaciaChestBoat",
    "NetherBrick",
    "CrimsonSign",
    "MusicDiscCat",
    "Phantom",
    "minecraft:waxed_weathered_copper_grate",
    "minecraft:lit_furnace",
    "minecraft:extreme_hills_plus_trees",
    "split",
    "getEligibleWishes",
    "minecraft:copper_golem_spawn_egg",
    "minecraft:overworld",
    "skillsContainer",
    "minecraft:waxed_oxidized_copper",
    "isWearingPotara",
    "Creaking",
    "setPermissions",
    "minecraft:white_harness",
    "matchParticipants",
    "minecraft:blue_ice",
    "ReinforcedDeepslate",
    "minecraft:polished_diorite",
    "allowPvP",
    "CopperBoots",
    "minecraft:tide_armor_trim_smithing_template",
    "stats",
    "minecraft:resin_brick_slab",
    "Element9",
    "minecraft:flowing_water",
    "animation.player.transform",
    "globalRegion",
    "regen_rate",
    "clearRun",
    "UserClosed",
    "IronSpear",
    "minecraft:fermented_spider_eye",
    "kingKaiPlanetLoaded",
    "minecraft:long_water_breathing",
    "item.bone_meal.use",
    "Overworld",
    "Element16",
    "CrackedPolishedBlackstoneBricks",
    "LongFireResistance",
    "minecraft:element_86",
    "delete",
    "save",
    "main",
    "minecraft:stripped_crimson_stem",
    "minecraft:extreme_hills_plus_trees_mutated",
    "minecraft:pale_oak_door",
    "MossyCobblestoneStairs",
    "minecraft:snow_golem",
    "minecraft:mesa_bryce",
    "minecraft:blade_pottery_sherd",
    "dbe:unfused",
    "InfestedCobblestone",
    "dbe:addquest",
    "multiply",
    "BeetrootSoup",
    "IronSword",
    "sendScriptEvent",
    "find",
    "OakLeaves",
    "CrimsonSlab",
    "minecraft:fox",
    "minecraft:wooden_pressure_plate",
    "minecraft:dead_bubble_coral",
    "StrippedBirchLog",
    "minecraft:element_104",
    "CobblestoneSlab",
    "combat.xlarge_hit",
    "stopTask",
    "Bat",
    "minecraft:hard_white_stained_glass",
    "minecraft:infested_cobblestone",
    "IronIngot",
    "minecraft:cyan_bundle",
    "SmoothStoneDoubleSlab",
    "minecraft:light_block_1",
    "EnderDragonSpawnEgg",
    " / ",
    "getBallsInDimension",
    "minecraft:copper_lantern",
    "minecraft:riptide",
    "Jigsaw",
    "setParticipants",
    "minecraft:iron_chestplate",
    "GoldenChestplate",
    "minecraft:waxed_oxidized_copper_chest",
    "Husk",
    "minecraft:pale_oak_sign",
    "minecraft:weathered_copper_chain",
    "tryRegenerateHealth",
    "movement_mode",
    "minecraft:waxed_exposed_copper_lantern",
    "minecraft:element_27",
    "animation.humanoid.pop",
    "minecraft:waxed_weathered_copper_chain",
    "IronShovel",
    "transformationsMap",
    "early_access",
    "minecraft:deepslate_brick_slab",
    "sendSequence",
    "afterItemUse",
    "Resistance",
    " venceu a luta!",
    "Element63",
    "minecraft:reinforced_deepslate",
    "minecraft:cherry_standing_sign",
    "minecraft:spruce_wood",
    "from",
    "Torch",
    "ui.dbe.functions.moreButton",
    "combat.middle_hit",
    "WaxedOxidizedCutCopper",
    "backButtonDialogue",
    "PrismarineBrickSlab",
    "LlamaSpawnEgg",
    "Scaffolding",
    "good",
    "minecraft:area_effect_cloud",
    "WaxedExposedChiseledCopper",
    "Lever",
    "getQuestDataByIndex",
    "createExplosion",
    "GoldNugget",
    "minecraft:element_77",
    "check",
    "MagentaBundle",
    "minecraft:pale_moss_carpet",
    "BirchStandingSign",
    "GoldenSword",
    "minecraft:arms_up_pottery_sherd",
    "WeatheredLightningRod",
    "minecraft:stone_axe",
    "detectableByRadar",
    "minecraft:deepslate_bricks",
    "FlowerPot",
    "strength",
    "minecraft:copper_hoe",
    "BirchLog",
    "MossyCobblestoneDoubleSlab",
    "HornCoralWallFan",
    "getAvailableRaces",
    "minecraft:orange_concrete_powder",
    "WaxedWeatheredCutCopperSlab",
    "BrownTerracotta",
    "minecraft:warden",
    "minecraft:exposed_double_cut_copper_slab",
    "minecraft:dead_brain_coral",
    "_transformations",
    "minecraft:turtle_spawn_egg",
    "getAttribute",
    "ThirdPerson",
    "
BP ",
    "dbe:transform",
    "minecraft:smooth_red_sandstone_stairs",
    "minecraft:jungle_edge",
    "minecraft:darkoak_standing_sign",
    "PolishedAndesiteStairs",
    "updateBar",
    "OrangeTulip",
    "LightBlock2",
    "minecraft:spruce_boat",
    "DeepslateCopperOre",
    "BlazePowder",
    "removeModifier",
    "ZombieHead",
    "values",
    "minecraft:mansion",
    "minecraft:infested",
    "waitForChunkLoad",
    "minecraft:scrape_pottery_sherd",
    "hasSkills",
    "deliverToNpc",
    "getUltraInstinctToggleButtonConfig",
    "dbe:stop_movement",
    "Composter",
    "RedNetherBrick",
    "MangroveStandingSign",
    "minecraft:end_brick_stairs",
    "RedBundle",
    "StoneHoe",
    "SpireArmorTrimSmithingTemplate",
    "minecraft:music_disc_far",
    "OminousItemSpawner",
    "dbe:value",
    "PolishedBasalt",
    "RoseBush",
    "BlackstoneWall",
    "addCircle",
    "loadObjectives",
    "setSteering",
    "minecraft:black_bundle",
    "Element116",
    "isLoading",
    "Chest",
    "SoulLantern",
    "MASTERING",
    "DioriteStairs",
    "minecraft:light_blue_shulker_box",
    "animation.player.dodge_right_2",
    "minecraft:dead_fire_coral_block",
    "getOption",
    "LimeStainedGlass",
    "hasModifier",
    "updateTrainingWeight",
    "minecraft:green_concrete",
    "setCurrentMaster",
    "minecraft:resin_brick_double_slab",
    "BlackConcrete",
    "minecraft:copper_ore",
    "Center: ",
    "PowderSnow",
    "minecraft:nether_brick",
    "minecraft:lava",
    "DiamondShovel",
    "BadOmen",
    "minecraft:charcoal",
    "enter_region",
    "minecraft:wither_skeleton_skull",
    "minecraft:shulker_bullet",
    "minecraft:cave_spider",
    "hasMasteries",
    "EndStoneBrickDoubleSlab",
    "BlackBundle",
    "DarkOakBoat",
    "minecraft:swampland_mutated",
    "DarkOakLeaves",
    "breakGuard",
    "minecraft:element_47",
    "quests_info",
    "minecraft:cold_taiga",
    "minecraft:deep_warm_ocean",
    "getItemStack",
    "minecraft:green_terracotta",
    "DaylightDetector",
    "customization",
    "minecraft:savanna",
    "RavagerSpawnEgg",
    "minecraft:feather",
    "minecraft:lodestone_compass",
    "solariscore:open_bit",
    "NetheriteChestplate",
    "WarpedStandingSign",
    "minecraft:quartz_ore",
    "SpruceSign",
    "minecraft:tnt",
    "AreaEffectCloud",
    "minecraft:deepslate_emerald_ore",
    "CopperNautilusArmor",
    "minecraft:leather_helmet",
    "minecraft:element_61",
    "setLevel",
    "Element19",
    "WaxedExposedCopperChest",
    "minecraft:oak_double_slab",
    "CrimsonRoots",
    "Location",
    "dbe:dragon_ball",
    "BuriedTreasure",
    "skillState",
    "currentMultiplier",
    "minecraft:weaving",
    "restartInProgressObjectives",
    "minecraft:player_head",
    "minecraft:bad_omen",
    "handleWishSession",
    "Bedrock",
    "FlowArmorTrimSmithingTemplate",
    "GoldenRail",
    "isTraining",
    "ki_bar_value",
    "isEven",
    "BirchButton",
    "getAllMasters",
    "minecraft:scaffolding",
    "SmoothRedSandstone",
    "OxidizedCopperBulb",
    "PaleOakFenceGate",
    "generateShopMenu",
    "getDescription",
    "updateRegion",
    "minecraft:wither_skull_dangerous",
    "quest.reward.training_points",
    "PaleOakWood",
    "LitRedstoneOre",
    "minecraft:glow_squid",
    "itemCompleteUse",
    ".description",
    "minecraft:golden_pickaxe",
    "minecraft:quartz_bricks",
    "EntitySelector",
    "BrewerPotterySherd",
    "minecraft:element_97",
    "stopObjective",
    "LightBlueTerracotta",
    "redeem.result.",
    "minecraft:hard_glass_pane",
    "ticks",
    "RedSandstoneStairs",
    "ui.dbe.npcKamiSama.title",
    "minecraft:flow_armor_trim_smithing_template",
    "fromString",
    "MAX_SAFE_INTEGER",
    "selectRaceByIndex",
    "formatTypeId",
    "minecraft:rose_bush",
    "addQuest",
    "minecraft:chicken",
    "minecraft:pink_concrete",
    "minecraft:frozen_river",
    "minecraft:weathered_copper_trapdoor",
    "minecraft:mangrove_door",
    "HardBlackStainedGlass",
    "LongTurtleMaster",
    "dbe:is_flying",
    "minecraft:element_89",
    "upgradeSkill",
    "Integer",
    "minecraft:witch_spawn_egg",
    "minecraft:purple_concrete",
    "dbe:shadow_dummy",
    "minecraft:warped_fungus",
    "minecraft:dark_oak_fence_gate",
    "dragon_balls",
    "minecraft:air",
    "pos2",
    "BlueWool",
    "minecraft:stone_spear",
    "RedConcretePowder",
    "hasActiveQuestOfType",
    "minecraft:light_block_5",
    "BambooMosaic",
    "claimed_codes",
    "Element45",
    "minecraft:element_49",
    "3320370MOharB",
    "skillData",
    "A miss\u00e3o fornecida como par\u00e2metro \u00e9 inv\u00e1lida ou est\u00e1 ausente.",
    "minecraft:strong_strength",
    "minecraft:raw_copper_block",
    "Nightvision",
    "Cod",
    "minecraft:waxed_oxidized_cut_copper",
    "getRegisteredFormIds",
    "RabbitFoot",
    "ResinBrickStairs",
    "dbe:tail_curled",
    "normalizeSpeedValue",
    "minecraft:mangrove_fence_gate",
    "BreathOfTheNautilus",
    "Mycelium",
    "WhiteGlazedTerracotta",
    "customization.",
    "minecraft:diorite",
    "minecraft:stone_sword",
    "getDefaultKiColor",
    "minecraft:pale_oak_stairs",
    "DENSITY",
    "isAir",
    "healthPercent",
    "LightBlock4",
    "CaveSpider",
    "WaxedWeatheredCopper",
    "minecraft:polished_diorite_double_slab",
    "minecraft:polished_blackstone_double_slab",
    "Smite",
    "minecraft:suspicious_gravel",
    "FireCharge",
    "minecraft:orange_dye",
    "isGenerating",
    "add",
    "minecraft:stone_button",
    "Repeater",
    "sign",
    "minecraft:oozing",
    "getViewDirection",
    "claimOrb",
    "isAlive",
    "dbe:color_2_b",
    "SpruceButton",
    "getItem",
    "getGameMode",
    "minecraft:border_block",
    "isInAllowedBiome",
    "minecraft:seagrass",
    "BlackCarpet",
    "CherryStandingSign",
    "minecraft:lantern",
    "WeatheredCutCopperSlab",
    "LeatherLeggings",
    "WaxedOxidizedCopperBars",
    "getRadarDetectableBalls",
    "minecraft:cyan_shulker_box",
    "FireResistance",
    "minecraft:roofed_forest_mutated",
    "minecraft:weathered_copper_golem_statue",
    "minecraft:basalt",
    ": 
\u00a7a",
    "Netherrack",
    "PaleOakStandingSign",
    "Beetroot",
    "updateAvailableTransformations",
    "minecraft:iron_boots",
    "minecraft:chainmail_boots",
    "pack.news",
    "minecraft:long_swiftness",
    "minecraft:suspicious_sand",
    "Noteblock",
    "permutationToPlace",
    "BrownCarpet",
    "riding",
    "LongStrength",
    "minecraft:shelter_pottery_sherd",
    "minecraft:melon_stem",
    "minecraft:element_98",
    "GrayCandleCake",
    "updateAuraColor",
    "EndBrickStairs",
    "dbe:aura_sound",
    "minecraft:red_nether_brick_stairs",
    "applyFoodEffect",
    "PinkStainedGlass",
    "GoldBlock",
    "PolishedDiorite",
    "minecraft:element_75",
    "JungleDoubleSlab",
    "minecraft:birch_wood",
    "bottomCenter",
    "minecraft:acacia_leaves",
    "getNpcDialogue",
    "minecraft:smooth_stone_double_slab",
    "minecraft:stonecutter_block",
    "Savanna",
    "getCompletedQuestIds",
    "minecraft:fortune",
    "playComboSoundEffects",
    "setOozaruCamera",
    "WaxedCutCopperStairs",
    "Movement",
    "minecraft:breeze_spawn_egg",
    "HowlPotterySherd",
    "minecraft:iron_bars",
    "getKaiokenToggleButtonConfig",
    "MangroveRoots",
    "getChunkXZ",
    "minecraft:deepslate_iron_ore",
    "includes",
    "Element29",
    "cooldownsMap",
    "oldMasterId",
    "minecraft:netherite_sword",
    "ExposedCopperGrate",
    "LightBlock12",
    "Fire",
    "updateSideBar",
    "minecraft:copper_spear",
    "minecraft:nether_star",
    "\u00a7r\u00a7a\u00a7l>> \u00a7r\u00a7a",
    "reward.zeni",
    "minecraft:undyed_shulker_box",
    "minecraft:zombie_horse_spawn_egg",
    "withState",
    "MusicDisc5",
    "setPlayerFixedItems",
    "minecraft:bamboo_fence",
    "MagentaStainedGlassPane",
    "TubeCoralFan",
    "PolarBear",
    "minecraft:cooked_cod",
    "CherryWallSign",
    "GrayWool",
    "message.quest.error.recentlyStarted",
    "battlePower",
    "loadMasteries",
    "random.levelup",
    "DeadHornCoralFan",
    "entityData",
    "minecraft:netherite_helmet",
    "minecraft:brown_carpet",
    "minecraft:wither",
    "MagentaWool",
    "Protection",
    "ResinBrick",
    "zeni_value",
    "vehicle.drifting",
    "minecraft:birch_forest",
    "minecraft:chain_command_block",
    "minecraft:purple_shulker_box",
    "LukewarmOcean",
    "minecraft:raw_iron",
    "minecraft:milk_bucket",
    "color",
    "CaveVinesBodyWithBerries",
    "minecraft:purpur_block",
    "center",
    "PaleMossCarpet",
    "LightBlock13",
    "minecraft:colored_torch_red",
    "minecraft:infested_cracked_stone_bricks",
    "minecraft:grindstone",
    "BlackCandle",
    "NetheriteSpear",
    "Barrier",
    "HardWhiteStainedGlass",
    "minecraft:pale_oak_shelf",
    "LongLeaping",
    "redeemCode",
    "always",
    "minecraft:magenta_carpet",
    "minecraft:iron_golem",
    "minecraft:tube_coral_block",
    "minecraft:birch_fence_gate",
    "Resgata c\u00f3digos especiais.",
    "minecraft:polished_basalt",
    "minecraft:weathered_lightning_rod",
    "minecraft:orange_concrete",
    "OminousTrialKey",
    "minecraft:ruined_portal",
    "PurpleStainedGlassPane",
    "isValid",
    "setScale",
    "CodBucket",
    "minecraft:piglin",
    "minecraft:light_gray_candle_cake",
    "ChestBoat",
    "ColdOcean",
    "minecraft:ominous_item_spawner",
    "increaseMultiplier",
    "CoarseDirt",
    "world_martial_arts_tournament",
    "minecraft:copper_bars",
    "minecraft:cooked_mutton",
    "StrippedWarpedStem",
    "minecraft:brown_stained_glass",
    "minecraft:acacia_planks",
    "StraySpawnEgg",
    "minecraft:cherry_wall_sign",
    "Blaze",
    "minecraft:tuff_double_slab",
    "Cake",
    "SmoothStone",
    "minecraft:mossy_cobblestone_stairs",
    "YellowStainedGlassPane",
    "minecraft:pillager_outpost",
    "kiPercent",
    "applyBuyEffects",
    "minecraft:colored_torch_purple",
    "BrownCandleCake",
    "ThirdPersonFront",
    "runInAllParticipants",
    "ui.dbe.npcEnmaDaiohReincarnate.text",
    "MelonSlice",
    "minecraft:bamboo_planks",
    "enable",
    "minecraft:waxed_exposed_cut_copper",
    "activateCode",
    "enma_daioh_palace",
    "HardLimeStainedGlassPane",
    "minecraft:cyan_carpet",
    "minecraft:bamboo_trapdoor",
    "addParticipant",
    "LegacyFrozenOcean",
    "minecraft:oak_wood",
    "minecraft:purpur_pillar",
    "scannedEntities",
    "minecraft:mangrove_button",
    "afterEntityHitEntity",
    "isController",
    "BambooJungleHills",
    "Element46",
    "CompoundCreator",
    "minecraft:smithing_table",
    " em 15 segundos... ",
    "PolishedBlackstonePressurePlate",
    "minecraft:brown_concrete",
    "isDeath",
    "minecraft:warped_trapdoor",
    "FrogSpawn",
    "dbe:teleport",
    "minecraft:daylight_detector",
    "minecraft:element_73",
    "Skeleton",
    "minecraft:bamboo_mosaic",
    "DEFEAT_MOBS",
    "minecraft:jungle",
    "randomInt",
    "minecraft:trip_wire",
    "minecraft:polished_andesite_stairs",
    "IronPickaxe",
    "WhiteConcrete",
    "teleportOnStartId",
    "common.bukujyutsu_end",
    "Trapdoor",
    "minecraft:long_nightvision",
    "PolishedTuffStairs",
    "structure_id",
    "minecraft:compound_creator",
    "onHitEntity",
    "ZombiePigmanSpawnEgg",
    "removeSkill",
    "toUpperCase",
    "minecraft:totem_of_undying",
    "minecraft:forest_hills",
    "minecraft:element_31",
    "tournamentId",
    "CoalOre",
    "getAllRegions",
    "minecraft:flint_and_steel",
    "OminousBottle",
    "transformationsData",
    "Element94",
    "LightGrayBundle",
    "minecraft:granite_double_slab",
    "minecraft:element_20",
    "tournament",
    "knocked",
    "PointedDripstone",
    "data",
    "updateAndCompleteActiveQuests",
    "minecraft:smooth_sandstone_stairs",
    "beforePlayerBreakBlock",
    "minecraft:wind_explosion_emitter",
    "Shulker",
    "minecraft:rabbit_hide",
    "minecraft:turtle_scute",
    "minecraft:netherite_scrap",
    "Nether",
    "DioriteSlab",
    "hasColor",
    "minecraft:waterlily",
    "name",
    "minecraft:element_92",
    "minecraft:crimson_sign",
    "minecraft:dead_brain_coral_fan",
    "minecraft:redstone_ore",
    "ShulkerSpawnEgg",
    "OrangeWool",
    "getAllTasks",
    "CopperChain",
    "setLore",
    "minecraft:shulker_shell",
    "DeadBubbleCoralWallFan",
    "HornCoralBlock",
    "minecraft:long_leaping",
    "getRegion",
    "minecraft:warden_spawn_egg",
    "minecraft:mooshroom",
    "minecraft:pale_oak_button",
    "minecraft:desert",
    "OakPlanks",
    "PinkCarpet",
    "donate.text",
    "minecraft:nightvision",
    "minecraft:crimson_fungus",
    "quest.objective.interact_npc",
    "minecraft:mineshaft",
    "Observer",
    "BambooSapling",
    "minecraft:crimson_planks",
    "minecraft:dark_oak_button",
    "LightBlueBundle",
    "dbe:charging_attack",
    "eyes",
    "minecraft:wild_armor_trim_smithing_template",
    "getAllObjectives",
    "minecraft:polished_blackstone_brick_stairs",
    "minecraft:andesite_slab",
    "minecraft:gold_ingot",
    "haircutNotAvailable",
    "HardCyanStainedGlassPane",
    "dbe:entity_registry",
    "length",
    "getSlot",
    "subMenus",
    "minecraft:blackstone_double_slab",
    "message.safeRegion.noPermission",
    "minecraft:bamboo_block",
    "minecraft:purple_stained_glass_pane",
    "HappyGhast",
    "getDate",
    "minecraft:gray_dye",
    "Element41",
    "Looting",
    "minecraft:dead_tube_coral",
    "minecraft:magenta_wool",
    "dig.stone",
    "RedstoneOre",
    "Chicken",
    "hasSkill",
    "PurpleConcrete",
    "MossyStoneBrickSlab",
    "minecraft:infested_chiseled_stone_bricks",
    "minecraft:stripped_acacia_log",
    "tryLearnSkill",
    "minecraft:jungle_trapdoor",
    "on_hit",
    "mastery",
    "charge_bar",
    "minecraft:cat_spawn_egg",
    "message.quest.newQuestAvailable",
    "isValidOpponent",
    "Spider",
    "BirchWallSign",
    "dbe:wheel_rotation",
    "Salmon",
    "minecraft:cold_taiga_hills",
    "RedStainedGlass",
    " foi encontrada.",
    "beforeEntityHurt",
    "minecraft:pig",
    "reason",
    "minecraft:light_blue_wool",
    "afterItemStartUse",
    "minecraft:tadpole_bucket",
    "LimeWool",
    "OrangeHarness",
    "minecraft:lit_redstone_ore",
    "entityDie",
    "SmoothSandstone",
    "minecraft:red_sandstone",
    "minecraft:strength",
    "Horse",
    "minecraft:ender_dragon",
    "unscramble",
    "minecraft:stripped_bamboo_block",
    "minecraft:unpowered_repeater",
    "item",
    "aura",
    "minecraft:burn_pottery_sherd",
    "CherryGrove",
    "_zLevel",
    "minecraft:element_67",
    "opponentOneSpawnLocation",
    "_objective_",
    "dbe:quest_registry",
    "minecraft:light_gray_stained_glass_pane",
    "message.safeRegion.exit",
    "minecraft:element_25",
    "GraniteWall",
    "charAt",
    "maxSteeringAngle",
    "minecraft:infested_deepslate",
    "currentLevel",
    "HoneyBlock",
    "minecraft:oxidized_copper_bulb",
    "container",
    "dbe:menu",
    "RaiserArmorTrimSmithingTemplate",
    "LightGrayConcrete",
    "OcelotSpawnEgg",
    "TripodCamera",
    "YellowDye",
    "DarkOakDoor",
    "minecraft:jagged_peaks",
    "Element96",
    "minecraft:ocelot_spawn_egg",
    "Arrow",
    "setblock ",
    "getStat",
    "SculkSensor",
    "minecraft:healing",
    "convertTimeToRawText",
    "minecraft:mangrove_shelf",
    "minecraft:prismarine_shard",
    "minecraft:element_18",
    "BirchSign",
    "minecraft:pitcher_pod",
    "minecraft:bone",
    "Mainhand",
    "Tnt",
    "ki_bar_frame",
    "Element59",
    "minecraft:music_disc_mellohi",
    "no_cracks",
    "minecraft:axolotl_bucket",
    "CrimsonFungus",
    "DarkPrismarineSlab",
    "PolishedBlackstone",
    "minecraft:birch_double_slab",
    "CherrySlab",
    "minecraft:yellow_harness",
    "structureManager",
    "minecraft:waxed_cut_copper",
    "minecraft:sweet_berry_bush",
    "minecraft:llama_spawn_egg",
    "minecraft:elder_guardian",
    "minecraft:slow_falling",
    "LeafLitter",
    "tryLearnRandomSkill",
    "LitBlastFurnace",
    "currentAuraProperties",
    "CyanHarness",
    "minecraft:pink_tulip",
    "HardBrownStainedGlass",
    "minecraft:unbreaking",
    "lastDamageMultiplier",
    "Redstone",
    "storedAttributes",
    "masterProgress",
    "dbe:has_tail",
    "addAlignment",
    "BrownBundle",
    "

\u00a7r\u00a78",
    "onButtonClick",
    "toFixed",
    "_ki",
    "masterManager",
    "JungleMutated",
    "WindBurst",
    "minecraft:music_disc_tears",
    "indexRegion",
    "addButton",
    "minecraft:jungle_standing_sign",
    "costPerLevel",
    "minecraft:warped_hyphae",
    "ki_protect",
    "GrayGlazedTerracotta",
    "DeepColdOcean",
    "applyRecoil",
    "allowQuests",
    "OakSlab",
    "dbe:modifier",
    "StrippedCrimsonHyphae",
    ", Z: ",
    "minecraft:torchflower_seeds",
    "getNextObjective",
    "hasQuest",
    "getTranslationKey",
    "dbe:hoi_poi_capsule",
    "Sheep",
    "GoldenHelmet",
    "dbe:aura_spark",
    "PaleOakLeaves",
    "GlassPane",
    "Loom",
    "isFriendlyDamage",
    "GoldenLeggings",
    "minecraft:dropper",
    "minecraft:mundane",
    "minecraft:oxidized_copper_trapdoor",
    "OakFence",
    "minecraft:frozen_ocean",
    "ui.dbe.npcKamiSamaCutTail.confirmButton",
    "QuartzOre",
    "minecraft:dead_brain_coral_wall_fan",
    ".title",
    "CopperTrapdoor",
    "getSteering",
    "minecraft:hard_orange_stained_glass_pane",
    "minecraft:white_wool",
    "JunglePressurePlate",
    "minecraft:bell",
    "minecraft:mangrove_trapdoor",
    "minecraft:light_blue_candle_cake",
    "DetectorRail",
    "ShelterPotterySherd",
    "orbs",
    "options",
    "dot",
    "Levitation",
    "BordureIndentedBannerPattern",
    "DeadBubbleCoralFan",
    "_alignment",
    "dbe:dragon_radar_location",
    "minecraft:tube_coral",
    "Element85",
    "PolishedAndesiteDoubleSlab",
    "TripwireHook",
    "WhiteCandleCake",
    "minecraft:element_99",
    "minecraft:nether_wart_block",
    "CherryStairs",
    "minecraft:exposed_copper_bars",
    "PinkTerracotta",
    "baseDamage",
    "minecraft:bubble_column",
    "magnitude",
    "CyanStainedGlassPane",
    "CherryDoor",
    "WindCharge",
    "PurpleWool",
    "setSpeed",
    "saveCooldowns",
    "OxidizedCopperGrate",
    "IceMountains",
    "isInteger",
    "minecraft:crossbow",
    "minecraft:copper_chain",
    "UnderwaterTnt",
    "DarkOakSlab",
    "customComponentParameters",
    "FishingHook",
    "Acesso Antecipado",
    "minecraft:weathered_copper_lantern",
    "CyanWool",
    "_cooldowns",
    "minecraft:end_rod",
    "minecraft:waxed_chiseled_copper",
    "dbe:body_type",
    "minecraft:hell",
    "minecraft:copper_door",
    "camera @s fade time 0 5 0 color 0 0 0",
    "Carrots",
    "minecraft:birch_door",
    "minecraft:red_mushroom",
    "RoofedForest",
    "flying_speed",
    "BlueOrchid",
    "size",
    "minecraft:flower_pot",
    "minecraft:calibrated_sculk_sensor",
    "getInProgressObjectives",
    "PolishedBlackstoneButton",
    "completeTask",
    "dbe:training_orb",
    "safeNumber",
    "findIndex",
    "DecoratedPot",
    "NormalStoneSlab",
    "RoofedForestMutated",
    "Stone",
    "MangroveWallSign",
    "GrayBundle",
    "JungleStandingSign",
    "BrownConcrete",
    "BlueStainedGlass",
    "minecraft:gray_candle_cake",
    "open.wooden_door",
    "ColoredTorchGreen",
    "minecraft:strong_leaping",
    "CreakingHeart",
    ".text",
    "NetheriteHorseArmor",
    "RedSandstoneDoubleSlab",
    "skipAlignmentQuestion",
    "minecraft:lily_of_the_valley",
    "minecraft:orange_candle_cake",
    "memberIds",
    " \u00a7l<< \u00a7r\u00a7a",
    "_color",
    "Cornflower",
    "minecraft:light_block_9",
    "minecraft:diamond_hoe",
    "getFriendshipLevel",
    "StrippedSpruceWood",
    "region_load",
    "minecraft:mangrove_stairs",
    "ResinBrickWall",
    "minecraft:field_masoned_banner_pattern",
    "minecraft:archer_pottery_sherd",
    "minecraft:acacia_sapling",
    "enableEarlyAccess",
    "ingoredTags",
    "blockProtection",
    "GreenConcrete",
    "Stray",
    "minecraft:gray_stained_glass_pane",
    "number",
    "DiamondHoe",
    "ui.dbe.npcEnmaDaioh.title",
    "AlreadyClaimed",
    "minecraft:donkey_spawn_egg",
    "minecraft:purple_carpet",
    "minecraft:arrow",
    "JungleChestBoat",
    "dbe:white_tile",
    "PolishedGraniteSlab",
    "BlueIce",
    "startObjective",
    "saveState",
    "dbe:enma_daioh_palace_front",
    "loadAttributes",
    "minecraft:snort_pottery_sherd",
    "minecraft:redstone",
    "minecraft:gold_block",
    "text",
    "minecraft:light_block_7",
    "afterEvents",
    "minecraft:wither_skull",
    "lookoutLocation",
    "minecraft:exposed_copper_grate",
    "minecraft:hard_light_blue_stained_glass_pane",
    "HardBlueStainedGlassPane",
    "minecraft:light_block_6",
    "loadRewards",
    "minecraft:quick_charge",
    "SnowGolemSpawnEgg",
    "Bogged",
    "health",
    "minecraft:vanishing",
    "dbe:black_flying_nimbus",
    "minecraft:long_poison",
    "RawGold",
    "minecraft:shield",
    "WeepingVines",
    "Piglin",
    "isSaving",
    "Shroomlight",
    "minecraft:element_3",
    "CyanGlazedTerracotta",
    "Sponge",
    "            BP ",
    "Element26",
    "registerEnum",
    "minecraft:normal_stone_stairs",
    "River",
    "WaxedWeatheredCopperGolemStatue",
    "BlastProtection",
    "currentTrainingWeight",
    "minecraft:crafting_table",
    "minecraft:end_stone_brick_slab",
    "WeatheredCopperGrate",
    "minecraft:wooden_door",
    "minecraft:element_118",
    "minecraft:extreme_hills",
    "PiglinBruteSpawnEgg",
    "minecraft:light_gray_shulker_box",
    "LongWeakness",
    "minecraft:beehive",
    "SandstoneSlab",
    "Thick",
    "minecraft:cactus_flower",
    "StickyPistonArmCollision",
    "minecraft:orange_candle",
    "minecraft:zombie_nautilus",
    "Element109",
    ".dialog_",
    "Element39",
    "minecraft:azalea_leaves",
    "YellowWool",
    "projectileHitBlock",
    "minecraft:jungle_wood",
    "getDefaultSpawnLocation",
    "DeepslateBrickSlab",
    "minecraft:element_7",
    "SilkTouch",
    "minecraft:element_53",
    "PoweredRepeater",
    "PaleOakTrapdoor",
    "ChiseledTuffBricks",
    "SpruceHangingSign",
    "INITIAL_XP",
    "CopperOre",
    "getStoredStructure",
    "minecraft:golden_axe",
    "minecraft:disc_fragment_5",
    "message.senzuBeanDaily.korinWarning",
    "ThrownSplash",
    "minecraft:petrified_oak_slab",
    "setModifiedValue",
    "showDialogue",
    "ExposedDoubleCutCopperSlab",
    "HeartOfTheSea",
    "minecraft:coal",
    "minecraft:spruce_chest_boat",
    "minecraft:waxed_weathered_copper_bulb",
    "minecraft:aqua_affinity",
    "amountSource",
    "ZombieNautilusSpawnEgg",
    "minecraft:yellow_wool",
    "lastExecutionTime",
    "minecraft:sculk",
    "lastSerializedData",
    "minecraft:magenta_shulker_box",
    "minecraft:glow_lichen",
    "minecraft:exposed_copper_bulb",
    "kami_sama_main_menu",
    "TrialKey",
    "minecraft:ender_chest",
    "minecraft:bamboo_jungle_hills",
    "getTransformationOrder",
    "delimiter",
    "Element32",
    "minecraft:weeping_vines",
    "minecraft:element_29",
    "solariscore:cracked_state",
    "potara",
    "minecraft:unknown",
    "minecraft:fireball",
    "PaleOakSlab",
    "update",
    "TntMinecart",
    "startFusion",
    "ui.dbe.npcEnmaDaiohMain.neutralText",
    "minecraft:element_81",
    "OxidizedCopperChain",
    "AcaciaStandingSign",
    "minecraft:element_59",
    "PolishedBlackstoneSlab",
    "loserParticipant",
    "minecraft:element_51",
    "minecraft:stripped_acacia_wood",
    "minecraft:copper_leggings",
    "skill.type.",
    "playerInteractWithBlock",
    "loadQuests",
    "WitherSkull",
    "SmoothStoneSlab",
    "minecraft:weathered_copper_grate",
    "minecraft:bamboo_shelf",
    "minecraft:fox_spawn_egg",
    "minecraft:waxed_oxidized_cut_copper_slab",
    "ChiseledPolishedBlackstone",
    "OrangeCandle",
    "SkeletonHorse",
    "minecraft:oxidized_lightning_rod",
    "masterDefinition",
    "DripstoneCaves",
    "camerashake add @s ",
    "Endermite",
    "Glass",
    "IcePlainsSpikes",
    "WaxedWeatheredLightningRod",
    "Saturation",
    "playerBreakBlock",
    "PigSpawnEgg",
    "Silverfish",
    "EnderChest",
    "dbe:ki_attack_color",
    "minecraft:exposed_cut_copper",
    "dbe:fusion_type",
    "minecraft:water_breathing",
    "minecraft:polished_granite_double_slab",
    "minecraft:miner_pottery_sherd",
    "MuddyMangroveRoots",
    "getProgress",
    "zeni",
    "IronGolem",
    "minecraft:lingering_potion",
    "Knockback",
    "minecraft:deepslate_redstone_ore",
    "beforePlayerInteractWithBlock",
    "minecraft:weathered_chiseled_copper",
    "minecraft:quartz_pillar",
    "isLoaded",
    "checkMetamoranConditions",
    "Sharpness",
    "WaxedExposedCopperGolemStatue",
    "GlisteringMelonSlice",
    "minecraft:sticky_piston",
    "AcaciaBoat",
    "minecraft:golden_helmet",
    "minecraft:armadillo_scute",
    "snakePathLoaded",
    "Desert",
    "AcaciaFenceGate",
    "quest.objectiveCompleted",
    "DarkOakDoubleSlab",
    "SkeletonHorseSpawnEgg",
    "BrainCoral",
    "minecraft:lime_carpet",
    "Waterlily",
    "minecraft:wolf",
    "KAIOKEN_TIMES",
    "minecraft:mossy_stone_brick_slab",
    "resolve",
    "minecraft:white_dye",
    "minecraft:diamond_chestplate",
    "minecraft:stripped_mangrove_log",
    "PolishedDioriteDoubleSlab",
    "minecraft:birch_leaves",
    "NetheriteShovel",
    "minecraft:savanna_plateau",
    "minecraft:red_harness",
    "SnoutArmorTrimSmithingTemplate",
    "teleportToRegion",
    "solariscore:leaves",
    "minecraft:copper_chestplate",
    "LightGrayWool",
    "initialized",
    "Snow",
    "playerInventoryItemChange",
    "side_functions",
    "placeFeature",
    "levelRange",
    "Snowball",
    "mastersData",
    "Bundle",
    "minecraft:pale_moss_block",
    "serverData",
    "speed",
    "Hopper",
    "register",
    "Element83",
    "HardWhiteStainedGlassPane",
    "isHiddenActive",
    "FrozenOcean",
    "minecraft:tropical_fish_bucket",
    "responseCallbacks",
    "tryBuyItem",
    "PaleOakChestBoat",
    "removeAllOrbs",
    "minecraft:snow_golem_spawn_egg",
    "isValidSpawnLocation",
    "message.quest.completed",
    "addCurrent",
    "getState",
    "minecraft:red_sandstone_wall",
    "minecraft:zombie",
    "WarpedWartBlock",
    "BlackStainedGlass",
    "ExtremeHillsPlusTreesMutated",
    "PrismarineShard",
    "minecraft:mega_taiga_hills",
    "minecraft:turtle_egg",
    "minecraft:green_shulker_box",
    "Minecart",
    "minecraft:element_63",
    "tag",
    "BambooTrapdoor",
    "minecraft:tuff",
    "BlackCandleCake",
    "minecraft:smooth_red_sandstone_double_slab",
    "aura_boost",
    "minecraft:experience_bottle",
    "claim",
    "GoldenAxe",
    "ChiseledBookshelf",
    "LlamaSpit",
    "MusicDiscTears",
    "NetherBrickFence",
    "minecraft:waxed_weathered_copper_chest",
    "setFusion",
    "Channeling",
    "ZombieSpawnEgg",
    "minecraft:armadillo",
    "EndRod",
    "Prismarine",
    "onStop",
    "TubeCoralBlock",
    "stringify",
    "Mending",
    "Element61",
    "BlackShulkerBox",
    "minecraft:element_80",
    "BrownStainedGlass",
    "setActionBar",
    "Element65",
    "minecraft:warped_roots",
    "GraniteDoubleSlab",
    "isExpired",
    "minecraft:warped_wall_sign",
    "minecraft:redstone_lamp",
    "minecraft:tuff_stairs",
    "registerDialogue",
    "label",
    "Dispenser",
    "minecraft:blaze_rod",
    "minecraft:twisting_vines",
    "MangroveSign",
    "ZoglinSpawnEgg",
    "DeepslateBricks",
    "minecraft:mangrove_standing_sign",
    "LongNightvision",
    "WarpedRoots",
    "WaxedWeatheredDoubleCutCopperSlab",
    "PaleOakBoat",
    "DeepslateTiles",
    " \u00a78x",
    "minecraft:wither_skeleton_spawn_egg",
    "WitherRose",
    "grantRewards",
    "minecraft:biome_tinted_leaves_particle",
    "GlowLichen",
    "max_ki",
    "getHighestPriorityColorOverrides",
    "InfestedChiseledStoneBricks",
    "PearlescentFroglight",
    "DeepslateTileDoubleSlab",
    "minecraft:fire",
    "minecraft:birch_sign",
    "colorId",
    "minecraft:creeper_spawn_egg",
    "minecraft:gray_harness",
    "StoneBrickDoubleSlab",
    "finalizeWishes",
    "Bell",
    "minecraft:diamond_boots",
    "partnerId",
    "minecraft:light_blue_stained_glass_pane",
    "minecraft:purple_dye",
    "minecraft:golden_spear",
    "HardGrayStainedGlassPane",
    "GoldenSpear",
    "isSafeZoneLocation",
    "Riptide",
    "minecraft:nether_brick_fence",
    "minecraft:strong_harming",
    "UnpoweredRepeater",
    "Lectern",
    "minecraft:spear",
    "Granite",
    "minecraft:strider",
    "MangrovePlanks",
    "CamelSpawnEgg",
    "WindCharged",
    "minecraft:copper_sword",
    "minecraft:health_boost",
    "EndCrystal",
    "DeadFireCoralFan",
    "DarkoakWallSign",
    "ExposedCopperBulb",
    "minecraft:husk_spawn_egg",
    "Expired",
    "minecraft:normal_stone_double_slab",
    "tryStartTournament",
    "fusion",
    "minecraft:turtle_master",
    "legendary",
    "OrangeTerracotta",
    "Element55",
    "destination",
    "checkCompatibility",
    "minecraft:piston_arm_collision",
    "_race",
    "dimensionId",
    "minecraft:dark_oak_sapling",
    "Element93",
    "cross",
    "minecraft:infested_stone_bricks",
    "BrainCoralFan",
    "minecraft:polished_granite_stairs",
    "minecraft:brown_mushroom_block",
    "minecraft:copper_grate",
    "GlowFrame",
    "BambooChestRaft",
    "minecraft:mesa_plateau_stone",
    "getMaster",
    "minecraft:oxidized_copper_golem_statue",
    "vehicleState",
    "BubbleCoralBlock",
    "minecraft:bubble_coral_wall_fan",
    "minecraft:cauldron",
    "attackSpeed",
    "getDragonBallBySourceTypeId",
    "randomTickSpeed",
    "dbe:dragon_ball_warn",
    "GlowSquidSpawnEgg",
    "reward.z_points",
    "GhastSpawnEgg",
    "minecraft:oxidized_copper_lantern",
    "message.quest.started",
    "RespawnAnchor",
    "minecraft:mending",
    "minecraft:efficiency",
    "minecraft:bread",
    "WoodenDoor",
    "minecraft:crimson_button",
    "getEquipment",
    "minecraft:oxidized_cut_copper_stairs",
    "HardCyanStainedGlass",
    "minecraft:bow",
    "QuartzStairs",
    "minecraft:campfire",
    "minecraft:phantom",
    "tickingarea remove ",
    "divider",
    "minecraft:emerald_block",
    "Element48",
    "minecraft:element_6",
    "minecraft:skeleton",
    "Mundane",
    "getAllQuests",
    "HardPinkStainedGlass",
    "minecraft:light_block_4",
    "minecraft:fire_protection",
    "zLevel",
    "minecraft:orange_harness",
    "fog @s remove hyperbolic_time_chamber",
    "LargeAmethystBud",
    "minecraft:element_105",
    "dbe:starttournament",
    "minecraft:end_portal_frame",
    "HardMagentaStainedGlass",
    "dbe:not_destroyed_by_ki_attacks",
    "PolishedBlackstoneBrickDoubleSlab",
    "minecraft:xp_orb",
    "donate.title",
    "entitiesData",
    "WoodenSpear",
    "minecraft:dragon_fireball",
    "Shears",
    "minecraft:bat_spawn_egg",
    "Element89",
    "ResinBricks",
    "BurnPotterySherd",
    "WaterBreathing",
    "minecraft:desert_hills",
    "WeatheredCutCopper",
    "RedDye",
    "RepeatingCommandBlock",
    "DioriteDoubleSlab",
    "minecraft:pink_stained_glass_pane",
    "CONCENTRATION_COOLDOWN_MS",
    "minecraft:silence_armor_trim_smithing_template",
    "minecraft:parrot",
    "minecraft:iron_golem_spawn_egg",
    "minecraft:blue_stained_glass_pane",
    "minecraft:waxed_exposed_double_cut_copper_slab",
    "TuffDoubleSlab",
    "minecraft:glowstone",
    "minecraft:cut_sandstone_double_slab",
    "LargeFern",
    "minecraft:purple_stained_glass",
    "minecraft:witch",
    "isNaN",
    "hideAllExcept",
    "usingTrainingWeight",
    "finishTournament",
    "minecraft:hay_block",
    "tickSpeed",
    "dragonBallConfig",
    "startTraining",
    "BambooShelf",
    "minecraft:sand",
    "startCharge",
    "minecraft:hard_pink_stained_glass_pane",
    "Day",
    "BlueDye",
    "dimensionRegionManager",
    "minecraft:polished_blackstone_pressure_plate",
    "ExposedCopperChest",
    "showWishSelectionMenu",
    "CommandBlock",
    "strafeCooldown",
    "Sculk",
    "minecraft:weathered_cut_copper",
    "ui.dbe.selectRace.text",
    "minecraft:birch_pressure_plate",
    "dragon_ball",
    "Infested",
    "isTransformed",
    "Element75",
    "minecraft:hard_yellow_stained_glass",
    "isGuarding",
    "CarrotOnAStick",
    "PurpurDoubleSlab",
    "minecraft:polished_tuff_stairs",
    "metamoran_dance",
    "AzaleaLeaves",
    "StrongLeaping",
    "dbe:ki_attack",
    "MangroveWood",
    "minecraft:brown_candle",
    "minecraft:cut_sandstone",
    "minecraft:netherite_hoe",
    "PolishedBlackstoneStairs",
    "LeatherHelmet",
    "minecraft:smooth_sandstone_double_slab",
    "nameTag",
    "Oozing",
    "Element84",
    "Ocean",
    "minecraft:pink_candle_cake",
    "minecraft:dead_brain_coral_block",
    "minecraft:waxed_copper_door",
    "interact_npc",
    "minecraft:dragon_head",
    "NetheriteAxe",
    "ParrotSpawnEgg",
    "removeValue",
    "minecraft:spruce_fence_gate",
    "JungleFence",
    "set",
    "minecraft:magenta_stained_glass_pane",
    "minecraft:raw_copper",
    "minecraft:redstone_wire",
    "TRAINING_POINTS_BONUS",
    "total",
    "keepOnDeath",
    "Parched",
    "East",
    "Trident",
    "_combatManager",
    "Potion",
    "minecraft:bamboo_double_slab",
    "minecraft:iron_helmet",
    "minecraft:weathered_cut_copper_stairs",
    "minecraft:dark_oak_door",
    "WaxedExposedCutCopper",
    "charge_ki_attack",
    "isGenerated",
    "BreezeRod",
    "minecraft:copper_trapdoor",
    "minecraft:element_36",
    "minecraft:purple_wool",
    "minecraft:blaze_spawn_egg",
    "DesertHills",
    "minecraft:llama_spit",
    "getDensity",
    "auraEnabled",
    "minecraft:wooden_axe",
    "minecraft:lime_concrete",
    "Barrel",
    "attributeId",
    "minecraft:cherry_sign",
    "minecraft:red_concrete_powder",
    "quest.reward.zeni",
    "join",
    "getTailModeButtonOptions",
    "activeGenders",
    "PaleOakFence",
    "displayForm",
    "WarpedPressurePlate",
    "minecraft:copper_nugget",
    "minecraft:oak_slab",
    "minecraft:diorite_wall",
    "minecraft:element_112",
    "minecraft:polished_diorite_stairs",
    "getEquippedItem",
    "minecraft:cooked_beef",
    "message.learn.error.1",
    "Rabbit",
    "SuspiciousStew",
    "ExposedCopper",
    "StrongPoison",
    "spawnInstance",
    "minecraft:lightning_rod",
    "MangrovePressurePlate",
    "minecraft:wind_charged",
    "minecraft:trapdoor",
    "minecraft:bogged",
    "minecraft:deepslate",
    "listObjectives",
    "dbe:gravity_machine_delimitation",
    "minecraft:cookie",
    "DangerPotterySherd",
    "NetherBrickSlab",
    "_health",
    "InfestedCrackedStoneBricks",
    "minecraft:cherry_double_slab",
    "ui.dbe.alignmentQuestion.forEvilButton",
    "minecraft:element_54",
    "barberEditable",
    "minecraft:skeleton_horse",
    "CopperNugget",
    "behaviorsMap",
    "requirements",
    "removeTail",
    "slerp",
    "DarkPrismarineDoubleSlab",
    "CobbledDeepslate",
    "fall",
    "minecraft:blue_terracotta",
    "minecraft:spruce_slab",
    "minecraft:iron_hoe",
    "minecraft:nether_brick_stairs",
    "PrismarineStairs",
    "minecraft:big_dripleaf",
    "WaxedCopper",
    "minecraft:dried_ghast",
    "minecraft:sea_pickle",
    "YellowHarness",
    "minecraft:iron_leggings",
    "onClick",
    "minecraft:ancient_city",
    "minecraft:acacia_double_slab",
    "GoldenApple",
    "CopperDoor",
    "minecraft:enchanted_golden_apple",
    "GreenStainedGlass",
    "PoweredComparator",
    "minecraft:polished_granite",
    "minecraft:lilac",
    "FilledMap",
    "minecraft:gilded_blackstone",
    "DarkPrismarineStairs",
    "minecraft:exposed_cut_copper_stairs",
    "setProperties",
    "random",
    "minecraft:web",
    "LapisBlock",
    "minecraft:flow_banner_pattern",
    " 0 ",
    "minecraft:snow",
    "minecraft:amethyst_block",
    "FrogSpawnEgg",
    "enma_daioh_main_menu",
    "minecraft:honeycomb_block",
    "advanceToNext",
    "minecraft:underwater_tnt",
    "minecraft:music_disc_5",
    "minecraft:crimson_shelf",
    "minecraft:element_13",
    "minecraft:loyalty",
    "minecraft:dark_oak_planks",
    "minecraft:cherry_stairs",
    "green",
    "WhiteCarpet",
    "fixed",
    "minecraft:brain_coral",
    "StrongSlowness",
    "minecraft:dragon_egg",
    "WaxedExposedDoubleCutCopperSlab",
    "minecraft:jungle_log",
    "minecraft:element_48",
    "camera @s set minecraft:free ease 0.1 linear pos ^-3^5^-5 facing ^-3^^10",
    "CutSandstoneDoubleSlab",
    "minecraft:acacia_fence",
    "minecraft:haste",
    "onStepOn",
    "getCurrentAuraProperties",
    "


",
    "WetSponge",
    "Element57",
    "Element15",
    "Pillager",
    "getDamageChance",
    "CyanStainedGlass",
    "dataManager",
    "message.changeHair.withoutCutsWarning",
    "DeepslateBrickWall",
    "minecraft:diamond_ore",
    "minecraft:cow",
    "minecraft:bamboo_button",
    "minecraft:light_block_2",
    "PinkPetals",
    "minecraft:bamboo_mosaic_stairs",
    "minecraft:dead_bubble_coral_wall_fan",
    "SoulsandValley",
    "ui.dbe.functions.title",
    "minecraft:cyan_concrete",
    "minecraft:chainmail_leggings",
    "minecraft:cobblestone_double_slab",
    "minecraft:mangrove_sign",
    "MusicDiscPrecipice",
    "minecraft:roofed_forest",
    "private",
    "minecraft:plenty_pottery_sherd",
    "PaleGarden",
    "Element17",
    "AcaciaShelf",
    "onPlayerBreak",
    "ZombieHorseSpawnEgg",
    "Parrot",
    "minecraft:nether_brick_slab",
    "StickyPiston",
    "LightningRod",
    "entityRemove",
    "minecraft:rideable",
    "Reseta os dados de um ou mais jogadores.",
    "minecraft:green_glazed_terracotta",
    "BrownMushroomBlock",
    "minecraft:smooth_quartz_double_slab",
    "WaxedOxidizedCopperTrapdoor",
    "minecraft:deepslate_tile_stairs",
    "minecraft:shaper_armor_trim_smithing_template",
    "NetheritePickaxe",
    "applyCameraShake",
    "saveToWorld",
    "NetherWartBlock",
    "minecraft:oak_hanging_sign",
    "dbe:is_death",
    "minecraft:azalea",
    "eventsMap",
    "getMastery",
    "minecraft:element_115",
    "restartCooldown",
    "minecraft:colored_torch_green",
    "minecraft:chorus_flower",
    "Brush",
    "minecraft:wind_burst",
    "RedCandleCake",
    "SmoothQuartzSlab",
    "minecraft:red_tulip",
    "ThrownTrident",
    "Element102",
    "minecraft:element_28",
    "redeem.lore",
    "minecraft:copper_bulb",
    "playerPermissionLevel",
    "WarpedStem",
    "unbreaking",
    "comboTickLock",
    "clear",
    "LitRedstoneLamp",
    "minecraft:light_gray_bundle",
    "addTail",
    "isTaskEntity",
    "minecraft:spruce_double_slab",
    "common.explode",
    "dbe:aura_type",
    "restoreHealth",
    "ensureBaseTransformation",
    "SpruceWood",
    "playerSwingStart",
    "minecraft:skull_banner_pattern",
    "SilenceArmorTrimSmithingTemplate",
    "QuartzBlock",
    "minecraft:crimson_standing_sign",
    "createAndRegisterModifier",
    "minecraft:porkchop",
    "getTopmostBlock",
    "BlueHarness",
    "minecraft:polished_deepslate_stairs",
    "Glowstone",
    "fromCharCode",
    "ui.dbe.transformations.title",
    "EnchantingTable",
    "minecraft:strong_turtle_master",
    "OrangeCarpet",
    "minecraft:oxidized_copper_chain",
    "CobblestoneWall",
    "GrayDye",
    "CrackedDeepslateTiles",
    "minecraft:absorption",
    "Sistema de combate n\u00e2o funciona em jogadores.",
    "minecraft:trident",
    "WeatheredDoubleCutCopperSlab",
    "minecraft:element_8",
    "isCooldownExpired",
    "minecraft:carrot",
    "minecraft:prismarine_double_slab",
    "minecraft:cherry_door",
    "common.ki_sense",
    "CartographyTable",
    "StoneBrickWall",
    "minecraft:iron_pickaxe",
    "minecraft:piston",
    "minecraft:chiseled_tuff",
    "description",
    "SpruceSlab",
    "detectNearestEntity",
    "dbe:reset",
    "YellowStainedGlass",
    "minecraft:dead_bubble_coral_block",
    "minecraft:cherry_leaves",
    "minecraft:daylight_detector_inverted",
    "minecraft:smooth_stone",
    "subtract",
    "Element72",
    "minecraft:crimson_wall_sign",
    "minecraft:armadillo_spawn_egg",
    "SmallAmethystBud",
    "CrimsonFenceGate",
    "minecraft:yellow_carpet",
    "minecraft:speed",
    "minecraft:waxed_weathered_copper_bars",
    "spawnItem",
    "minecraft:deep_lukewarm_ocean",
    "WeatheredChiseledCopper",
    "minecraft:cartography_table",
    "failObjective",
    "PurpleDye",
    "minecraft:golden_rail",
    "AcaciaPlanks",
    "Down",
    "minecraft:lime_stained_glass_pane",
    "BambooStandingSign",
    "RedstoneLamp",
    "minecraft:cut_copper_slab",
    "Strength",
    "minecraft:breach",
    "getVelocity",
    "biome",
    "addBehavior",
    "JungleLeaves",
    "functionSlot",
    "TrialOmen",
    "minecraft:swiftness",
    "Element30",
    " Speed: ",
    "BirchWood",
    "Ruins",
    "currentPoints",
    "Mace",
    "minecraft:cherry_fence_gate",
    "solariscore:door",
    "IronTrapdoor",
    "dbe:sword_impact",
    "minecraft:wall_banner",
    "MushroomIsland",
    "fog @s push dbe:fog_hyperbolic_time_chamber hyperbolic_time_chamber",
    "Potato",
    "minecraft:element_95",
    "StoneShovel",
    "minecraft:music_disc_cat",
    "HappyGhastSpawnEgg",
    "CherrySign",
    "LightBlueWool",
    "Vanishing",
    "DriedKelpBlock",
    "minecraft:cold_beach",
    "Multishot",
    "minecraft:acacia_stairs",
    "WeatheredCopperChain",
    "minecraft:dolphin_spawn_egg",
    "WaxedExposedCopperChain",
    "victim",
    "LimeBundle",
    "minecraft:stripped_birch_wood",
    "minecraft:torchflower_crop",
    "LEVEL",
    "SpruceShelf",
    "DaylightDetectorInverted",
    "disabled",
    "backRight",
    "IronBoots",
    "minecraft:llama",
    "getRecommendedLevel",
    "neutral",
    "WaxedExposedCopperLantern",
    "minecraft:hard_red_stained_glass_pane",
    "WaxedOxidizedLightningRod",
    "CrimsonPlanks",
    "OrangeGlazedTerracotta",
    "PhantomMembrane",
    "minecraft:oak_stairs",
    "ZombieHorse",
    "LabTable",
    "isActionBlocked",
    "Armadillo",
    "Torneio_de_artes_marciais_mundial",
    "BlueCarpet",
    "MangroveStairs",
    "minecraft:potion",
    "minecraft:orange_shulker_box",
    "minecraft:diamond_shovel",
    "minecraft:brown_egg",
    "MusicDiscCreator",
    "entity_died",
    "minecraft:hard_magenta_stained_glass",
    "minecraft:wall_sign",
    "kiSense",
    "DarkOakStairs",
    "ExposedCopperBars",
    "minecraft:coal_block",
    "minecraft:exposed_copper_trapdoor",
    "getHeadLocation",
    "AcaciaSign",
    "masteries",
    "LightGrayCarpet",
    "AquaAffinity",
    "minecraft:brewer_pottery_sherd",
    "minecraft:bordure_indented_banner_pattern",
    "minecraft:warped_stairs",
    "IronAxe",
    "NetheriteUpgradeSmithingTemplate",
    "color0",
    "minecraft:poison",
    "ProjectileProtection",
    "shouldDisplayForm",
    "PaleOakShelf",
    "minecraft:cooked_rabbit",
    "minecraft:warm_ocean",
    "minecraft:oak_sign",
    "minecraft:mangrove_fence",
    "minecraft:night_vision",
    "minecraft:spider",
    "minecraft:powder_snow",
    "Basalt",
    "useSkill",
    "Podzol",
    "FlowPotterySherd",
    "transformation",
    "TallGrass",
    "owner",
    "minecraft:exposed_copper_chest",
    "minecraft:element_108",
    "minecraft:cod_spawn_egg",
    "shop",
    "_kiSense",
    "CookedMutton",
    "FermentedSpiderEye",
    "raceId",
    "east",
    "ArcherPotterySherd",
    "NetherBrickWall",
    "MossyCobblestone",
    "minecraft:oxidized_copper_grate",
    "SpiderSpawnEgg",
    "minecraft:breeze",
    "minecraft:pale_oak_boat",
    "minecraft:evocation_illager",
    "optionValues",
    "mentor",
    "minecraft:element_21",
    "south",
    "minecraft:tuff_bricks",
    "health_bar_frame",
    "isEarlyAccessEnabled",
    "minecraft:mud_bricks",
    "minecraft:mangrove_log",
    "Beehive",
    "GreenBundle",
    "west",
    "minecraft:warped_shelf",
    "minecraft:guster_banner_pattern",
    "ui.dbe.npc",
    "minecraft:oxidized_copper_bars",
    "minecraft:exposed_copper_golem_statue",
    "entityRidingOn",
    "minecraft:netherite_chestplate",
    "Flame",
    "lastUsedAt",
    "minecraft:birch_boat",
    "minecraft:pitcher_crop",
    "SnowGolem",
    "CookedPorkchop",
    "RedStainedGlassPane",
    "JungleTrapdoor",
    "minecraft:feather_falling",
    "minecraft:tadpole",
    "minecraft:name_tag",
    "WallBanner",
    "FireworkRocket",
    "start",
    "SmallFireball",
    "minecraft:iron_nugget",
    "notifyNewTransformationUnlock",
    "SoulCampfire",
    "minecraft:red_candle_cake",
    "Use para ver os dados de jogadores.",
    "StrippedCherryLog",
    "runTimeout",
    "ChorusPlant",
    "minecraft:birch_button",
    "CyanCarpet",
    "BambooFenceGate",
    "ui.dbe.quest.objectives",
    "shop.item.",
    "ControlSchemeCamera",
    "WaxedWeatheredCopperLantern",
    "EchoShard",
    "minecraft:splash_potion",
    "minecraft:flowing_lava",
    "minecraft:element_16",
    "StructureVoid",
    "validatePlayerAccess",
    "SilverfishSpawnEgg",
    "minecraft:stripped_dark_oak_log",
    "minecraft:trader_llama",
    "minecraft:mangrove_boat",
    "minecraft:music_disc_blocks",
    "hasOwn",
    "HardGrayStainedGlass",
    "stopTraining",
    "Potatoes",
    "minecraft:resin_brick_wall",
    "minecraft:waxed_cut_copper_stairs",
    "Ghast",
    "WaxedCutCopper",
    "InvalidRaceError",
    "minecraft:jungle_stairs",
    "DragonBreath",
    "WoodenAxe",
    "minecraft:cherry_planks",
    "defaultColors",
    "SoulTorch",
    "ui.dbe.statistics.text",
    "minecraft:painting",
    "BambooSlab",
    "Z_POINTS",
    "minecraft:resin_block",
    "upgradeCost",
    "requiredFriendshipLevel",
    "PolishedBlackstoneWall",
    "itemTypeId",
    "dbe:drive_test_car",
    "minecraft:prismarine_wall",
    "Offhand",
    "StoneButton",
    "Fortune",
    "minecraft:brick_stairs",
    "minecraft:yellow_bundle",
    "minecraft:dead_bubble_coral_fan",
    "RaidOmen",
    "NetheriteHelmet",
    "minecraft:dark_oak_boat",
    "FatalPoison",
    "common.fusion_potara",
    "CopperGrate",
    "PolishedBlackstoneBricks",
    "minecraft:infested_mossy_stone_bricks",
    "minecraft:warped_wart_block",
    "Sniffer",
    "minecraft:piglin_banner_pattern",
    "minecraft:white_bundle",
    "minecraft:brown_mushroom",
    "minecraft:black_stained_glass_pane",
    "BrownHarness",
    "minecraft:pufferfish_spawn_egg",
    "afterWorldLoad",
    "EnderCrystal",
    "fusionHandler",
    "StoneStairs",
    "minecraft:dead_horn_coral_block",
    "saiyan_tail",
    "minecraft:mining_fatigue",
    "setDirection",
    "opponentTwoSpawnLocation",
    "HardGlassPane",
    "removeRegionFromIndex",
    "_skills",
    "PhantomSpawnEgg",
    "YellowConcretePowder",
    "TurtleHelmet",
    "TurtleEgg",
    "minecraft:pale_oak_leaves",
    "inTransition",
    "loadRace",
    "minecraft:polished_tuff_wall",
    "LimeConcrete",
    "createInitialBracket",
    "PitcherPlant",
    "minecraft:apple",
    "ki_consume",
    "minecraft:crimson_nylium",
    "minecraft:smooth_stone_slab",
    "Element33",
    "minecraft:warped_nylium",
    "maxItems",
    "N\u00e3o foram encontradas informa\u00e7\u00f5es para as seguintes entidades do DBE:
- ",
    "Sunflower",
    "minecraft:grove",
    "Bed",
    "minecraft:pointed_dripstone",
    "availableTransformations",
    "updateColors",
    "minecraft:portal",
    "onHit",
    "minecraft:honey_bottle",
    "minecraft:iron_shovel",
    "BrainCoralBlock",
    "dbe:hyperbolic_time_chamber",
    "minecraft:pale_oak_log",
    "minecraft:deep_cold_ocean",
    "JungleEdgeMutated",
    "76810dwDKbd",
    "minecraft:purple_candle",
    "NetheriteSword",
    "WhiteTulip",
    "setCurrentTransformationIndex",
    "minecraft:spruce_stairs",
    "OchreFroglight",
    "defaultKiColor",
    "distanceToTarget",
    "dbe:redeem",
    "minecraft:bamboo_sapling",
    "minecraft:noteblock",
    "SprucePressurePlate",
    "TadpoleSpawnEgg",
    "minecraft:netherite_block",
    "updatePermissions",
    "minecraft:end_stone_brick_wall",
    "minecraft:red_concrete",
    "ui.dbe.quest.rewards",
    "AmethystShard",
    "minecraft:mangrove_swamp",
    "getUpgradeCost",
    "minecraft:mangrove_roots",
    "spawnedEntities",
    "tryConsumeSlotItemAsFuel",
    "FlowBannerPattern",
    "minecraft:verdant_froglight",
    "VillagerV2",
    "minecraft:village",
    "minecraft:turtle_helmet",
    "dbe:skill",
    "WaxedCopperBulb",
    "minecraft:strider_spawn_egg",
    "Emerald",
    "ChiseledStoneBricks",
    "setGender",
    "Enderman",
    "SnortPotterySherd",
    "removeAlignment",
    "minecraft:flower_forest",
    "filter",
    "Element49",
    "minecraft:element_24",
    "ticksPerLayer",
    "RedMushroom",
    "loadCooldowns",
    "PrismarineDoubleSlab",
    "minecraft:cherry_log",
    "saveOnNextTick",
    "minecraft:element_84",
    "CopperBulb",
    "ui.dbe.npcKorin.title",
    "AndesiteDoubleSlab",
    "minecraft:mangrove_slab",
    "minecraft:red_nether_brick_double_slab",
    "setModifier",
    "addEffect",
    "getAllBehaviors",
    "customization.gender",
    "minecraft:pink_wool",
    "registerMaster",
    "PandaSpawnEgg",
    "replace",
    "GoldenHorseArmor",
    "minecraft:waxed_weathered_copper_lantern",
    "findNearbyPlayer",
    "close.wooden_door",
    "isOnGround",
    "BlackstoneStairs",
    "snake_path_1",
    "Element74",
    "StonePressurePlate",
    "StrippedJungleWood",
    "minecraft:stripped_warped_hyphae",
    "_guard",
    "minecraft:golden_carrot",
    "TaigaMutated",
    "minecraft:blue_orchid",
    "minecraft:prismarine_bricks_stairs",
    "string",
    "SHADOW_DUMMY_COOLDOWN_MS",
    "SpruceStandingSign",
    "date.secondsAbbreviated1Char",
    "HardLimeStainedGlass",
    "minecraft:goat_horn",
    "minecraft:cow_spawn_egg",
    "getAllNpcDialogues",
    "Mesa",
    "waitTicks",
    "GrassPath",
    "BeeNest",
    "minecraft:amethyst_cluster",
    "WoodenButton",
    "Mud",
    "minecraft:obsidian",
    "splice",
    "masteryPercent",
    "minecraft:salmon_bucket",
    "minecraft:hard_purple_stained_glass_pane",
    "Element37",
    "tiers",
    "minecraft:river",
    "VillagerSpawnEgg",
    "evil",
    "minecraft:raid_omen",
    "Fox",
    "minecraft:oak_sapling",
    "cos",
    "minecraft:pale_oak_slab",
    "minecraft:golden_apple",
    "_skillsContainer",
    "minecraft:light_block_13",
    "CopperChestplate",
    "runJob",
    "minecraft:cut_red_sandstone_double_slab",
    "IronLeggings",
    "minecraft:axolotl_spawn_egg",
    "CreeperSpawnEgg",
    "minecraft:underwater_movement",
    "GlowSquid",
    "4020888rKNnpp",
    "minecraft:brown_wool",
    "minecraft:desert_mutated",
    "Grove",
    "minecraft:red_nether_brick_wall",
    "minecraft:bamboo_slab",
    "questData",
    "isProtectedLocation",
    "minecraft:bamboo_stairs",
    "Element117",
    "worldLocked",
    "MagentaGlazedTerracotta",
    "validateAndUnlockMissions",
    "BirchSapling",
    "Element112",
    "DamagedAnvil",
    "SpruceDoubleSlab",
    "MagmaCube",
    "PinkCandle",
    "minecraft:pink_petals",
    "minecraft:chiseled_red_sandstone",
    "StandingBanner",
    "WitherSkeleton",
    "minecraft:white_concrete_powder",
    "SheepSpawnEgg",
    "tutorial.message.npc_4",
    "dbe:color_3",
    "Morning",
    "trainingPoints",
    "updateKiManipulationColor",
    "GrayCandle",
    "BambooSign",
    "getTournament",
    "creator",
    "NetheriteScrap",
    "LilyOfTheValley",
    "ui.dbe.questList.title",
    "NetherSprouts",
    "minecraft:waxed_copper_bulb",
    "minecraft:diamond_horse_armor",
    "OxidizedCopperGolemStatue",
    "Element100",
    "SmithingTable",
    "itemStartUse",
    "isComplete",
    "normalize",
    "object",
    "minecraft:brush",
    "forEach",
    "SmoothQuartzStairs",
    "PaleOakDoubleSlab",
    "minecraft:element_107",
    "BrickWall",
    "visit_lookout",
    "WeatheredCopperBulb",
    "MushroomStem",
    "testCollision",
    "FireworkStar",
    "StrippedCrimsonStem",
    "InfestedMossyStoneBricks",
    "fusionInProgress",
    "solariscore:egg_count",
    "BirchForest",
    "minecraft:cracked_nether_bricks",
    "JungleLog",
    "SweetBerryBush",
    "minecraft:element_40",
    "minecraft:element_111",
    "minecraft:bamboo",
    "Honeycomb",
    "CherryDoubleSlab",
    "minecraft:element_90",
    "minecraft:ward_armor_trim_smithing_template",
    "setInputLock",
    "StriderSpawnEgg",
    "FireCoralWallFan",
    "minecraft:jungle_double_slab",
    "getPlayers",
    "minecraft:lure",
    "PrizePotterySherd",
    "minecraft:mutton",
    "EndPortal",
    "applyRegionEffects",
    "skillsMap",
    "SlowFalling",
    "every",
    "MossyStoneBrickStairs",
    "GreenCarpet",
    "AndesiteStairs",
    "MagmaCream",
    "SavannaPlateau",
    "CherryWood",
    "lastEventId",
    "message.quest.objective.failed",
    "calculateDamageMultiplier",
    "getEquipmentSlot",
    "minecraft:goat",
    "ClayBall",
    "PlayerHead",
    "TuffWall",
    "switchToWalk",
    "minecraft:cherry_pressure_plate",
    "GrayConcrete",
    "modifierData",
    "minecraft:rib_armor_trim_smithing_template",
    "minecraft:pumpkin_seeds",
    "minecraft:element_74",
    "minecraft:magenta_terracotta",
    "PumpkinSeeds",
    "random.break",
    "minecraft:netherrack",
    "minecraft:mushroom_island_shore",
    "MossyStoneBrickDoubleSlab",
    "LitSmoker",
    "questManager",
    "DarkOakButton",
    "LightGrayTerracotta",
    "TrailRuins",
    "HardRedStainedGlassPane",
    "trainingMultiplier",
    "DeepWarmOcean",
    "minecraft:waxed_weathered_copper_trapdoor",
    "minecraft:brick_slab",
    "emptySlotsCount",
    "activeCustomizations",
    "minecraft:andesite_double_slab",
    "CherryButton",
    "CopperPickaxe",
    "minecraft:jigsaw",
    "lerp",
    "Element11",
    "getBlock",
    "spawnEntities",
    "MagentaCarpet",
    "setBlockType",
    "MusicDiscFar",
    "WeatheredCopperBars",
    "minecraft:fire_coral_fan",
    "ui.dbe.gravityMachine.title",
    "CrimsonWallSign",
    "SpruceFenceGate",
    "minecraft:magenta_glazed_terracotta",
    "isHalloween",
    "block",
    "PrismarineWall",
    "minecraft:mushroom_stew",
    "dbe:color",
    "minecraft:weathered_copper",
    "minecraft:copper_torch",
    "HardBlackStainedGlassPane",
    "minecraft:is_cooked",
    "Pufferfish",
    "animation.player.metamoran_dance_left",
    "minecraft:drowned_spawn_egg",
    "minecraft:pale_oak_wood",
    "minecraft:recovery_compass",
    "Bookshelf",
    "ui.dbe.npcIgnored.",
    "minecraft:hard_green_stained_glass_pane",
    "spawnBeam",
    "Swampland",
    "minecraft:chiseled_copper",
    "Obsidian",
    "CherryLog",
    "common.teleport1",
    "lastComboTicks",
    "server",
    "GameDirectors",
    "onUse",
    "activeIcons",
    "NetherBrickStairs",
    "AcaciaLeaves",
    "minecraft:deny",
    "modifierIds",
    "minecraft:deepslate_copper_ore",
    "minecraft:player",
    "WardArmorTrimSmithingTemplate",
    "minecraft:lush_caves",
    "subscribe",
    "getFuel",
    "ZombiePigman",
    "minecraft:hard_blue_stained_glass",
    "minecraft:deep_frozen_ocean",
    "EyeArmorTrimSmithingTemplate",
    "minecraft:element_17",
    "minecraft:small_amethyst_bud",
    "CraftingTable",
    "WarpedSign",
    "RawCopperBlock",
    "world: 
\u00a7a",
    "minecraft:polished_tuff",
    "BlueConcrete",
    "getKiFistBonus",
    "minecraft:crimson_fence",
    "minecraft:leather",
    "minecraft:smooth_sandstone",
    "minecraft:blue_candle_cake",
    "MangroveFenceGate",
    "alignment.",
    "minecraft:orange_stained_glass",
    "BlackConcretePowder",
    "sendMessage",
    "minecraft:blackstone_wall",
    "minecraft:village_hero",
    "updateSubtitle",
    "minecraft:spruce_fence",
    "BambooHangingSign",
    "dbe:fusion_player_",
    "StrippedAcaciaWood",
    "Agent",
    "Element18",
    "HopperMinecart",
    "minecraft:weathered_copper_bars",
    "MushroomIslandShore",
    "hyperbolic_time_chamber_join_door",
    "BirchTrapdoor",
    "minecraft:binding",
    "minecraft:stripped_pale_oak_log",
    "weapon",
    "defeat_enemy",
    "Weaving",
    "WaxedExposedCutCopperSlab",
    "LightBlueCandleCake",
    "spectatorSpawn",
    "dbe:transformation",
    "minecraft:element_32",
    "isJumping",
    "minecraft:mossy_stone_brick_wall",
    "minecraft:brain_coral_block",
    "minecraft:cracked_polished_blackstone_bricks",
    "minecraft:purple_glazed_terracotta",
    "GrayHarness",
    "minecraft:soul_lantern",
    "biome.",
    "minecraft:stripped_mangrove_wood",
    "minecraft:pink_bundle",
    "reset",
    "mob.shenron.appear",
    "getCurrentFusion",
    "minecraft:black_dye",
    "minecraft:birch_forest_hills",
    "message.unlockedTransformation",
    "minecraft:brain_coral_wall_fan",
    "ColdTaiga",
    "minecraft:jungle_sapling",
    "applyDodgeEffects",
    "show",
    "minecraft:light_block_3",
    "minecraft:hoglin_spawn_egg",
    "MournerPotterySherd",
    "rewardTypesMap",
    "isDoubleJump",
    "minecraft:waxed_exposed_lightning_rod",
    "minecraft:light_blue_harness",
    "ChorusFruit",
    "minecraft:mossy_cobblestone_wall",
    "dbe:fuel",
    "minecraft:skull_pottery_sherd",
    "minecraft:cobbled_deepslate_slab",
    ""] start_riding @s",
    "max",
    "minecraft:dandelion",
    "liquidInertia",
    "unlocked_transformation_ids",
    "minecraft:ocean",
    "NetheriteBoots",
    "willpower",
    "Smoker",
    "suffix",
    "SculkShrieker",
    "minecraft:quartz_double_slab",
    "acos",
    "tryTeleportToLocation",
    "applyFriction",
    "minecraft:hard_orange_stained_glass",
    "minecraft:lime_concrete_powder",
    "_redeem",
    "loadIcons",
    "dbe:pirate_robot",
    "minecraft:zombie_horse",
    "GoldOre",
    "region.",
    "setColorRGB",
    "PurpleCarpet",
    "minecraft:cyan_candle_cake",
    "minecraft:element_110",
    "EndPortalFrame",
    "GoatSpawnEgg",
    "CopperBlock",
    "minecraft:resin_brick",
    "minecraft:oak_boat",
    "canCutTail",
    "tracked",
    "minecraft:music_disc_otherside",
    "YellowCarpet",
    "minecraft:potatoes",
    "minecraft:element_64",
    "dbe:potara_sphere",
    "StrippedAcaciaLog",
    "comboMultiplier",
    "minecraft:smooth_quartz_slab",
    "getIndex",
    "GreenStainedGlassPane",
    "RedSandstoneSlab",
    "isCompleted",
    "CyanConcrete",
    "RedCandle",
    "Allay",
    "CherryPlanks",
    "minecraft:density",
    "FlowerBannerPattern",
    "minecraft:exposed_copper_door",
    "minecraft:horn_coral_fan",
    "Define a ra\u00e7a de um ou mais jogadores",
    "minecraft:extreme_hills_mutated",
    "minecraft:dark_oak_fence",
    "minecraft:hard_black_stained_glass_pane",
    "minecraft:element_46",
    "minecraft:cardinal_direction",
    "SandstoneStairs",
    "minecraft:chest_boat",
    "minecraft:light_blue_carpet",
    "LightBlock1",
    "objectivesSet",
    "BirchFenceGate",
    "minecraft:peony",
    "minecraft:swampland",
    "BlueStainedGlassPane",
    "redeem",
    "minecraft:cherry_button",
    "minecraft:mooshroom_spawn_egg",
    "BlackstoneSlab",
    "IronHoe",
    "addRider",
    "minecraft:mangrove_hanging_sign",
    "_masteries",
    "FlintAndSteel",
    "minecraft:trial_key",
    "minecraft:smooth_quartz",
    "targetBattlePower",
    "minecraft:brick_wall",
    "FrostWalker",
    "minecraft:polar_bear_spawn_egg",
    "claimedCodes",
    "dbe:learn",
    "petrify",
    "SweetBerries",
    "Slime",
    "propertyId",
    "ExtremeHillsPlusTrees",
    "ForestHills",
    "LitDeepslateRedstoneOre",
    "Regeneration",
    "PrismarineSlab",
    "Element8",
    "MudBrickWall",
    "TotemOfUndying",
    "normal",
    "cachedBattlePower",
    "getChunkRegions",
    "despawnEntities",
    "Cactus",
    "currentIndex",
    "minecraft:oak_chest_boat",
    "Camel",
    "fusionModifier",
    "IronNugget",
    "minecraft:dark_prismarine",
    "BigDripleaf",
    "minecraft:firefly_bush",
    "ZombieVillager",
    "minecraft:enchantable",
    "damagingEntity",
    "updateSpeed",
    "minecraft:iron_trapdoor",
    "Element108",
    "BambooBlock",
    "minecraft:magma",
    "minecraft:oak_fence",
    "burst_move",
    "minecraft:waxed_oxidized_chiseled_copper",
    "minecraft:element_100",
    "minecraft:tuff_brick_wall",
    "minecraft:element_10",
    "getButtonState",
    "minecraft:raw_iron_block",
    "dbe:wheel_speed",
    "minecraft:acacia_boat",
    "CherryFenceGate",
    "minecraft:mangrove_double_slab",
    "minecraft:gunpowder",
    "getFormatedDescription",
    "HeartbreakPotterySherd",
    "EnchantedBook",
    "Spyglass",
    "minecraft:moss_block",
    "minecraft:leaf_litter",
    "WhiteHarness",
    "minecraft:element_113",
    "minecraft:cocoa_beans",
    "Coal",
    "colors",
    "minecraft:quartz_block",
    "minecraft:element_33",
    "GreenDye",
    "statistics",
    "Element58",
    "ExposedChiseledCopper",
    "NetheriteNautilusArmor",
    "minecraft:element_45",
    "Exibe dados do mundo",
    "minecraft:black_candle",
    "HornCoral",
    "PolishedDioriteStairs",
    "minecraft:pink_terracotta",
    "afterPlayerSwingStart",
    "minecraft:cyan_glazed_terracotta",
    ".name",
    "pausable",
    "ui.dbe.selectHair.title",
    "minecraft:savanna_mutated",
    "off",
    "minecraft:glass_pane",
    "MooshroomSpawnEgg",
    "MangroveShelf",
    "UndyedShulkerBox",
    "CatSpawnEgg",
    "CaveSpiderSpawnEgg",
    "minecraft:thick",
    "isPassive",
    "BirchShelf",
    "minecraft:cyan_terracotta",
    "CrackedDeepslateBricks",
    "minecraft:hard_brown_stained_glass_pane",
    "ScrapePotterySherd",
    "minecraft:mangrove_propagule",
    "minecraft:music_disc_relic",
    "minecraft:copper_pickaxe",
    "GreenWool",
    "DarkOakTrapdoor",
    "minecraft:gray_shulker_box",
    "DarkPrismarine",
    "StrippedSpruceLog",
    "minecraft:birch_stairs",
    "friendshipLevel",
    "StrippedPaleOakLog",
    "minecraft:chiseled_tuff_bricks",
    "minecraft:mud_brick_stairs",
    "ui.dbe.statistics.title",
    "minecraft:bedrock",
    "HayBlock",
    "minecraft:dead_fire_coral",
    "minecraft:shroomlight",
    " vs ",
    "minecraft:multi_block_part",
    "Monument",
    "FireAspect",
    "minecraft:red_stained_glass",
    "_attributes",
    "IronChestplate",
    "minecraft:lit_pumpkin",
    "minecraft:diamond_nautilus_armor",
    "DirtWithRoots",
    "getChunk",
    "VerdantFroglight",
    "Creeper",
    "Leaping",
    "minecraft:frog",
    "minecraft:stray_spawn_egg",
    "camera",
    "slot",
    "bring_fish_for_karin",
    "ui.dbe.alignmentQuestion.forMySelfButton",
    "minecraft:rabbit_foot",
    "minecraft:baked_potato",
    "CookedRabbit",
    "SwiftSneak",
    "completedQuests",
    "Tropicalfish",
    "minecraft:trader_llama_spawn_egg",
    "HeavyWeightedPressurePlate",
    "ZombieNautilus",
    "minecraft:regeneration",
    "getItemFuelValue",
    "Camera",
    "minecraft:stripped_oak_log",
    "Element35",
    "minecraft:swift_sneak",
    "minecraft:dead_tube_coral_fan",
    "AcaciaTrapdoor",
    "minecraft:purpur_slab",
    "FrostedIce",
    "minecraft:jungle_leaves",
    "SmoothSandstoneSlab",
    "statId",
    "exit",
    "minecraft:cake",
    "getByIndex",
    "PaleOakWallSign",
    "CopperLantern",
    "MusicDiscMellohi",
    "dbe:color_1_b",
    "maxDurability",
    "parseData",
    "startsWith",
    "minecraft:bee_nest",
    "setTitle",
    "minecraft:carrots",
    "minecraft:end_bricks",
    "TuffBrickDoubleSlab",
    "LightGrayShulkerBox",
    "offset",
    "minecraft:light_gray_candle",
    "minecraft:cobblestone_wall",
    "minecraft:zoglin",
    "minecraft:glow_ink_sac",
    "minecraft:heavy_weighted_pressure_plate",
    "PinkStainedGlassPane",
    "ThrownLingering",
    "YellowBundle",
    "minecraft:stone_shovel",
    "minecraft:dark_prismarine_stairs",
    "minecraft:cod",
    "minecraft:crimson_pressure_plate",
    "minecraft:copper_nautilus_armor",
    "GusterBannerPattern",
    "minecraft:dark_oak_wood",
    "CamelHusk",
    "StrongHealing",
    "Loyalty",
    "O valor fornecido n\u00e3o \u00e9 um n\u00famero v\u00e1lido.",
    "ExposedCutCopper",
    "minecraft:dirt",
    "minecraft:magenta_bundle",
    "minecraft:sandstone_double_slab",
    "TropicalFishBucket",
    "LitPumpkin",
    "minecraft:brown_bundle",
    "itemUse",
    "minecraft:npc",
    "CreakingSpawnEgg",
    "MusicDiscCreatorMusicBox",
    "updateState",
    "chunksCache",
    "BoggedSpawnEgg",
    "Calcite",
    "biomeId",
    "minecraft:black_carpet",
    "dbe:removemodifier",
    "TheEnd",
    "Unbreaking",
    "AllaySpawnEgg",
    "SnowLayer",
    "EndermiteSpawnEgg",
    "BladePotterySherd",
    "getRandomSpawnLocation",
    "shadowTraining",
    "public",
    "Element68",
    "WaxedCopperChest",
    "cancelationReason",
    "breaksBlocks",
    "minecraft:quartz_slab",
    "StrippedWarpedHyphae",
    "SlimeSpawnEgg",
    "minecraft:mangrove_leaves",
    "BlazeRod",
    "recoverConstitution",
    "getAll",
    "minecraft:cut_red_sandstone",
    "isStoring",
    "getMonth",
    "faceToVector",
    "ChestMinecart",
    "grantReward",
    "Element27",
    "skill.learned",
    "fly",
    "minecraft:husk",
    "WaxedWeatheredCutCopper",
    "Element105",
    "minecraft:fire_coral",
    "some",
    "Compass",
    "guard",
    "minecraft:underwater_torch",
    "solariscore:growth",
    "dbe:is_defending",
    "ArmsUpPotterySherd",
    "Teleporta entidades para regi\u00f5es espec\u00edficas do add-on.",
    "minecraft:snowball",
    "MusicDisc11",
    "minecraft:weathered_cut_copper_slab",
    "minecraft:element_87",
    "minecraft:mossy_stone_brick_stairs",
    "Nenhuma miss\u00e3o com o ID ",
    "spawnParticle",
    "enmaDaiohPalaceLoaded",
    "minecraft:spruce_sign",
    "AzureBluet",
    "minecraft:chorusfruit",
    "minecraft:blue_candle",
    "distributeRewards",
    "Element1",
    "CobbledDeepslateDoubleSlab",
    "CrimsonDoor",
    "Element104",
    "LightBlock3",
    "completeQuest",
    "Use para aprender novas habilidades.",
    "SplashPotion",
    "GildedBlackstone",
    "hitLog",
    "disable",
    "PetrifiedOakSlab",
    "Diorite",
    "minecraft:punch",
    "setCurrentAura",
    "round",
    "CrimsonNylium",
    "minecraft:black_wool",
    "minecraft:waxed_weathered_double_cut_copper_slab",
    "minecraft:awkward",
    "minecraft:blue_concrete",
    "Noon",
    "minecraft:yellow_concrete_powder",
    "TuffBrickSlab",
    "minecraft:popped_chorus_fruit",
    "parse",
    "minecraft:long_strength",
    "_modifiedValue",
    "Fern",
    "minecraft:diamond_spear",
    "addFriendshipPoints",
    "minecraft:soul_sand",
    "minecraft:waxed_weathered_copper_golem_statue",
    "minecraft:cocoa",
    "extent",
    "ChippedAnvil",
    "EndStone",
    "minecraft:zombie_villager_v2",
    "WarpedNylium",
    "minecraft:fletching_table",
    "DiamondSword",
    "minecraft:light_blue_dye",
    "minecraft:green_candle_cake",
    "minecraft:acacia_hanging_sign",
    "Bamboo",
    "minecraft:dripstone_block",
    "minecraft:mesa_plateau_stone_mutated",
    "Elytra",
    "minecraft:chemical_heat",
    "minecraft:villager_v2",
    "minecraft:pillager_spawn_egg",
    "minecraft:stripped_jungle_wood",
    "minecraft:zombie_pigman",
    "minecraft:villager_spawn_egg",
    "minecraft:yellow_stained_glass",
    "OxidizedCopper",
    "minecraft:piglin_brute",
    "minecraft:purple_bundle",
    "TubeCoralWallFan",
    "minecraft:sniffer",
    "DepthStrider",
    "DarkOakWood",
    "getNextMainQuestData",
    "SprucePlanks",
    "DiamondHelmet",
    "raceModifier",
    "buyUsingPoints",
    "DeadBubbleCoral",
    "WaxedOxidizedCopperChain",
    "minecraft:mace",
    "ui.dbe.quest.startButton",
    "rewardId",
    "ExposedCopperChain",
    "minecraft:fern",
    "minecraft:red_bundle",
    "minecraft:yellow_shulker_box",
    "IronDoor",
    "TallDryGrass",
    "minecraft:hoglin",
    "setColorProperty",
    "ExperienceBottle",
    "catalog",
    "spawnPoint",
    "AndesiteWall",
    "minecraft:creaking",
    "NetheriteIngot",
    "MangroveLeaves",
    "minecraft:bubble_coral",
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
    "minecraft:element_15",
    "minecraft:waxed_exposed_copper_chest",
    "SoulSoil",
    "minecraft:nausea",
    "MuleSpawnEgg",
    "minecraft:magenta_concrete",
    "hasRegion",
    "minecraft:waxed_exposed_copper_bulb",
    "isNpcDialogue",
    "minecraft:fishing_hook",
    "LongInvisibility",
    "getAlignment",
    "CrimsonStandingSign",
    "minecraft:magenta_candle",
    "minecraft:red_mushroom_block",
    "slice",
    "DarkOakChestBoat",
    "startQuest",
    "minecraft:cave_spider_spawn_egg",
    "CobbledDeepslateSlab",
    "minecraft:music_disc_13",
    "onRandomTick",
    "minecraft:netherite_shovel",
    "Bread",
    "Frame",
    "HardGlass",
    "showMenu",
    "Element5",
    "applyDamage",
    "minecraft:prismarine_stairs",
    "minecraft:soul_fire",
    "LushCaves",
    "DeepFrozenOcean",
    "Poison",
    "DeepslateTileSlab",
    "canSenseKi",
    "registerModifier",
    "buttonText",
    "minecraft:standing_sign",
    "ParchedSpawnEgg",
    "isPetrified",
    "minecraft:shulker_spawn_egg",
    "TrappedChest",
    "PaleHangingMoss",
    "dbe:setmodifier",
    "minecraft:element_26",
    "InsufficientBalance",
    "WitherSkeletonSkull",
    "minecraft:warped_forest",
    "currentTransformation",
    "confirm_reincarnate",
    "entity",
    "minecraft:breeze_rod",
    "CutSandstoneSlab",
    "Egg",
    "LightBlueShulkerBox",
    "EnchantedGoldenApple",
    "applyImpulse",
    "afterProjectileHitBlock",
    "WarpedTrapdoor",
    "minecraft:panda_spawn_egg",
    "minecraft:angler_pottery_sherd",
    "Element23",
    "minecraft:large_fern",
    "ExposedCutCopperStairs",
    "shoot",
    "minecraft:cobblestone_slab",
    "getDialogueKeys",
    "CutCopperSlab",
    "beforeEvents",
    "tryStoreEntitiesFromLocation",
    "Andesite",
    "npc",
    "RedNetherBrickSlab",
    "SpruceStairs",
    "minecraft:salmon_spawn_egg",
    "increaseMastering",
    "ui.dbe.questList.questButton",
    "score",
    "minecraft:trapped_chest",
    "calculateModifiedMeleeDamage",
    "CarvedPumpkin",
    "spawnIndicator",
    "minecraft:pitcher_plant",
    "growable_block",
    "\u00a7r\u00a79",
    "getAllOptionIds",
    "Element13",
    "getNearbyChunks",
    "minecraft:green_bundle",
    "WarpedDoubleSlab",
    "ElderGuardian",
    "minecraft:bamboo_hanging_sign",
    "minecraft:jungle_planks",
    "RedConcrete",
    "minecraft:shulker",
    "minecraft:white_stained_glass",
    "unlockedSkills",
    "ExposedCopperLantern",
    "minecraft:hard_cyan_stained_glass_pane",
    "RedMushroomBlock",
    "GoldenPickaxe",
    "instances",
    "hexToRgb",
    "minecraft:frosted_ice",
    "ShortGrass",
    "minecraft:music_disc_strad",
    "cancel",
    "Element53",
    "hasCooldown",
    "minecraft:silverfish_spawn_egg",
    "_combo",
    "SpruceWallSign",
    "AncientDebris",
    "LightBlueStainedGlassPane",
    "minecraft:slime_spawn_egg",
    "LightBlueCarpet",
    "minecraft:extreme_hills_edge",
    "minecraft:coarse_dirt",
    "STAMINA",
    "spawnEvent",
    "minecraft:gray_candle",
    "minecraft:cut_red_sandstone_slab",
    "PiglinSpawnEgg",
    "WaxedExposedCopperDoor",
    "RedTerracotta",
    "minecraft:packed_ice",
    "WaxedExposedCopperBars",
    "JungleFenceGate",
    "minecraft:fire_coral_block",
    "BrownMushroom",
    "getRotation",
    "minecraft:cherry_slab",
    "minecraft:white_stained_glass_pane",
    "ignored_entities",
    "minecraft:music_disc_chirp",
    "triggerEvent",
    "PurpleGlazedTerracotta",
    "buttonCallbacks",
    "Element22",
    "day",
    "push",
    "minecraft:end_portal",
    "minecraft:stripped_warped_stem",
    "minecraft:orange_stained_glass_pane",
    "minecraft:ender_crystal",
    "getMultiplier",
    "PillagerSpawnEgg",
    "Plains",
    "StrongSwiftness",
    "minecraft:sunflower_plains",
    "minecraft:stray",
    "PitcherPod",
    "minecraft:end_city",
    "minecraft:bush",
    "scale",
    "Lava",
    "HardMagentaStainedGlassPane",
    "dbe:part",
    "WarpedWallSign",
    "minecraft:element_22",
    "Panda",
    "minecraft:pale_oak_hanging_sign",
    "dbe:level",
    "minecraft:polished_andesite_slab",
    "alignment",
    "minecraft:dried_kelp_block",
    "minecraft:strong_poison",
    "minecraft:red_nether_brick_slab",
    "LimeHarness",
    "isGoalReached",
    "FrozenPeaks",
    "Beef",
    "skill.disabled",
    "TorchflowerSeeds",
    "ExposedCutCopperSlab",
    "female",
    "minecraft:hard_gray_stained_glass",
    "getDragonBalls",
    "getTransformationByIndex",
    "GraniteSlab",
    "664MWpIXX",
    "minecraft:wandering_trader_spawn_egg",
    "minecraft:magenta_candle_cake",
    "minecraft:element_39",
    "minecraft:element_1",
    "night",
    "SmoothRedSandstoneStairs",
    "BirchForestHills",
    "Element62",
    "ride @s stop_riding",
    "minecraft:tuff_slab",
    "minecraft:jump_boost",
    "Boat",
    "Define certos valores (n\u00edvel, pontos de treinamento, etc.).",
    "minecraft:bamboo_wall_sign",
    "minecraft:axolotl",
    "playerCustomization",
    "minecraft:cyan_candle",
    "CrimsonDoubleSlab",
    "dimension",
    "placeStoredStructure",
    "frontRight",
    "PaleOakPressurePlate",
    "minecraft:light_gray_concrete",
    "selectedTransformation",
    "ui.dbe.skills.emptyText",
    "minecraft:golden_dandelion",
    "GlassBottle",
    "minecraft:waxed_double_cut_copper_slab",
    "LimeCandleCake",
    "StrippedMangroveWood",
    "minecraft:wandering_trader",
    "korin_main_menu",
    "MusicDiscRelic",
    "increaseCallbacks",
    "RedNetherBrickStairs",
    "minecraft:element_70",
    "LongSlowness",
    "palette",
    "minecraft:evoker_spawn_egg",
    "minecraft:frozen_peaks",
    "minecraft:depth_strider",
    "Transforma jogadores.",
    "getElapsedTime",
    "masteriesMap",
    "getBiome",
    "isSkillActive",
    "setFlyModeProperty",
    "minecraft:lime_stained_glass",
    "PinkDye",
    "WhiteShulkerBox",
    "minecraft:looting",
    "PoppedChorusFruit",
    "MudBricks",
    "minecraft:stone_brick_slab",
    "QuickCharge",
    "minecraft:element_62",
    "Awkward",
    "dbe:customization_",
    "GoatHorn",
    "setAvailableTransformations",
    "MossyCobblestoneWall",
    "spawnOnStart",
    "EndCity",
    "WeatheredCopperDoor",
    "minecraft:horse_spawn_egg",
    "winnerParticipant",
    "OakStairs",
    "minecraft:cyan_stained_glass_pane",
    "BuddingAmethyst",
    "minecraft:quartz_stairs",
    "next",
    "currentValue",
    "rotateX",
    "FloweringAzalea",
    "kiColor",
    "HoglinSpawnEgg",
    "DeepslateBrickStairs",
    "generateLore",
    "setPoweredState",
    "minecraft:polished_blackstone",
    "PowderSnowBucket",
    "CactusFlower",
    "Element38",
    "updateAura",
    "addTag",
    "minecraft:golden_chestplate",
    "minecraft:honey_block",
    "GhastTear",
    "ENABLED",
    "minecraft:breath_of_the_nautilus",
    "minecraft:mud_brick_wall",
    "minecraft:birch_chest_boat",
    "DeepslateGoldOre",
    "minecraft:andesite_wall",
    "minecraft:diamond_axe",
    "minecraft:oak_planks",
    "Thorns",
    "minecraft:short_grass",
    "Element111",
    "addSpeed",
    "minecraft:acacia_wood",
    "minecraft:trial_spawner",
    "codes",
    "minecraft:hard_light_gray_stained_glass",
    "mob.sheep.shear",
    "minecraft:crimson_hanging_sign",
    "color1",
    "scriptEventReceive",
    "canPlayerBuild",
    "minecraft:magenta_stained_glass",
    "minecraft:mud_brick_slab",
    "ui.dbe.alignmentQuestion.toProtectButton",
    "WaxedCopperGolemStatue",
    "direction",
    "minecraft:music_disc_stal",
    "message.summon.obstructedArea",
    "none",
    "findValidSpawnLocation",
    "minecraft:element_9",
    "minecraft:spruce_sapling",
    "ignoreAttackBar",
    "dbe:power_fruit",
    "quest.",
    "WitchSpawnEgg",
    "playerHasPatronCode",
    "warn",
    "minecraft:saddle",
    "levelData",
    "addStat",
    "BlackWool",
    "SmoothSandstoneStairs",
    "preDialogCount",
    "rawtext",
    "isArmorVisible",
    "OakHangingSign",
    "ChainmailChestplate",
    "Element34",
    "currentMasterId",
    "SandstoneWall",
    "clearAll",
    "minecraft:copper_horse_armor",
    "OxidizedCutCopperSlab",
    "Hunger",
    "OrangeCandleCake",
    "afterPlayerSpawn",
    "tryTransform",
    "WarpedForest",
    "Seagrass",
    "VexArmorTrimSmithingTemplate",
    "BlueCandleCake",
    "_zeni",
    "Beacon",
    "minecraft:cut_copper_stairs",
    "DiamondChestplate",
    "worldLoad",
    "resolveDialogueBody",
    "minecraft:cooldown",
    "minecraft:dark_oak_trapdoor",
    "minecraft:fortress",
    "optionCount",
    "FireProtection",
    "ChiseledSandstone",
    "DeadFireCoral",
    "PurpurSlab",
    "shouldDodge",
    "minecraft:sniffer_spawn_egg",
    "skillsModifier",
    "dbe:color_2",
    "SnowySlopes",
    "getProperty",
    "WaxedWeatheredCopperDoor",
    "TropicalFishSpawnEgg",
    "BlueTerracotta",
    "minecraft:element_41",
    "currentTransformationIndex",
    "RedSand",
    "ColoredTorchBlue",
    "minecraft:piglin_brute_spawn_egg",
    "triggerOozaruStomp",
    "defense",
    "1639463PmEIWb",
    "ZombieVillagerSpawnEgg",
    "minecraft:mangrove_chest_boat",
    "beforePlayerInteractWithEntity",
    "minecraft:enderman_spawn_egg",
    "minecraft:bamboo_jungle",
    "minecraft:element_69",
    "LeatherBoots",
    "fog @s remove world_martial_arts_tournament",
    "minecraft:furnace",
    "entity_definitions",
    "minecraft:polished_tuff_double_slab",
    "minecraft:music_disc_11",
    "WhiteWool",
    "WardenSpawnEgg",
    "rewardsSet",
    "ingoredBlocks",
    "minecraft:fireworks_rocket",
    "BoneBlock",
    "describeQuests",
    "canLearnSkill",
    "OrangeConcrete",
    "message.quest.error.safeRegion",
    "ignoredEntities",
    "transformationModifier",
    "minecraft:jungle_shelf",
    "DeepslateEmeraldOre",
    "Element99",
    "minecraft:infinity",
    "minecraft:oak_leaves",
    "minecraft:magma_cube",
    "getBaseTransformation",
    "BambooFence",
    "updateProgress",
    "minecraft:element_79",
    "spawnRadius",
    "WaxedLightningRod",
    "explosionPower",
    "snake_path_4",
    "spawnShenronFromDragonBall",
    "modifiers",
    "dbe:aura_boost",
    "dialogCount",
    "dbe:techniques",
    "initiator",
    "minecraft:polished_andesite_double_slab",
    "minecraft:dark_oak_log",
    "select_race",
    "minecraft:sheep_spawn_egg",
    "minecraft:fatal_poison",
    "callback",
    "minecraft:stone_pressure_plate",
    "Cow",
    "minecraft:stripped_oak_wood",
    "YellowCandle",
    "CyanTerracotta",
    "minecraft:blast_furnace",
    "CopperLeggings",
    "PumpkinPie",
    "generateLootFromBlock",
    "Wither",
    "minecraft:shears",
    "dbePlayer",
    "minecraft:jungle_door",
    "minecraft:protection",
    "kaiokenModifier",
    "keys",
    "minecraft:chiseled_resin_bricks",
    "getLightLevel",
    "minecraft:ice_plains_spikes",
    "minecraft:music_disc_creator",
    "minecraft:spider_spawn_egg",
    "minecraft:deepslate_brick_stairs",
    "StoneSword",
    "minecraft:thorns",
    "soundEffect",
    "DeepslateRedstoneOre",
    "advancedCombat",
    "applyKaiokenDamage",
    "LightBlock7",
    "removeCurrent",
    "calculateRewardFromEnemies",
    "dbe:scouter",
    "skill.kaioken.times",
    "minecraft:polished_tuff_slab",
    "music.game.world_martial_arts_tournament_intro",
    "minecraft:ender_dragon_spawn_egg",
    "minecraft:wheat_seeds",
    "canStart",
    "jumpState",
    "minecraft:redstone_block",
    "minecraft:dispenser",
    "Blackstone",
    "npcId",
    "minecraft:tnt_minecart",
    "Dirt",
    "WhiteConcretePowder",
    "PolishedDeepslateSlab",
    "getCurrentMaster",
    "Element36",
    "minecraft:waxed_exposed_copper",
    "PurpleHarness",
    "minecraft:camera",
    "SoulSpeed",
    "WarpedFungus",
    "minecraft:buried_treasure",
    "minecraft:netherite_axe",
    "Vault",
    "minecraft:green_stained_glass",
    "minecraft:long_slow_falling",
    "CobbledDeepslateStairs",
    "addPercentage",
    "PinkBundle",
    "minecraft:waxed_oxidized_copper_door",
    "inCooldown",
    "dbe:keep_on_death",
    "skill_unlocked",
    "WaxedWeatheredCopperBars",
    "BrainCoralWallFan",
    "DolphinSpawnEgg",
    "minecraft:creeper_banner_pattern",
    "StrongHarming",
    "minecraft:wooden_hoe",
    "sin",
    "Candle",
    "InfestedStone",
    "cracked",
    "minecraft:oxidized_copper_chest",
    "fusionData",
    "minecraft:is_meat",
    "DarkOakHangingSign",
    "provider",
    "minecraft:ghast",
    "dbe:shop_registry",
    "minecraft:element_56",
    "minecraft:bowl",
    "Deny",
    "minecraft:pale_garden",
    "BeeSpawnEgg",
    "RedSandstone",
    "quest.objective.enter_region",
    "load",
    "WaxedOxidizedCopperLantern",
    "getWishesMade",
    "WaxedOxidizedChiseledCopper",
    "Water",
    "regionId",
    "minecraft:coast_armor_trim_smithing_template",
    "getEnchantments",
    "minecraft:lime_bundle",
    "objectives",
    "minecraft:element_50",
    "minecraft:hard_white_stained_glass_pane",
    "\u00a7eIniciando luta ",
    "minecraft:carved_pumpkin",
    "actionFormData",
    "TorchflowerCrop",
    "cooldownManager",
    "max_cracked",
    "minecraft:polished_blackstone_stairs",
    "SpruceSapling",
    "WitherSkullDangerous",
    "WeatheredCutCopperStairs",
    "senzu_bean_daily",
    "minecraft:smooth_sandstone_slab",
    "getKiProtectBonus",
    "increaseSpeed",
    "JungleShelf",
    "YellowShulkerBox",
    "selected_technique_index",
    "enter_biome",
    "Element76",
    "DoubleCutCopperSlab",
    "CrimsonStairs",
    "minecraft:cyan_stained_glass",
    "setType",
    "loadTasks",
    "minecraft:element_93",
    "multipliers",
    "minecraft:poppy",
    "dbe:actionform",
    "BatSpawnEgg",
    "alignmentValue",
    "armor.equip_generic",
    "selectedSlotIndex",
    "BirchPressurePlate",
    "minecraft:trial_omen",
    "StrippedOakLog",
    "iconPath",
    "minecraft:mule_spawn_egg",
    "getTotalSkillKiDrain",
    "minecraft:long_slowness",
    "minecraft:packed_mud",
    "minecraft:waxed_exposed_copper_grate",
    "message.learn.error.3",
    "rgbToTuple",
    "minecraft:large_amethyst_bud",
    "cachedBehaviors",
    "minecraft:long_invisibility",
    "updateIcons",
    "minecraft:ink_sac",
    "skillTypesMap",
    "minecraft:leaping",
    "spirit",
    "curled",
    "minecraft:polished_granite_slab",
    "minecraft:end_stone",
    " \u00a7u",
    "
\u00a7l\u00a7a  PATRON  ",
    "saveMasteries",
    "minecraft:nether_brick_double_slab",
    "minecraft:gray_concrete",
    "MusicDiscLavaChicken",
    "minecraft:blue_concrete_powder",
    "WaxedExposedCopperTrapdoor",
    "dbe:quest",
    "minecraft:wither_rose",
    "minecraft:pale_oak_fence",
    "dbe:senzu_bean",
    "Cookie",
    "EnderEye",
    "minecraft:dirt_with_roots",
    "BrickBlock",
    "getRiders",
    "minecraft:brown_terracotta",
    "minecraft:bamboo_mosaic_double_slab",
    "Grindstone",
    "minecraft:copper_helmet",
    "minecraft:zombie_nautilus_spawn_egg",
    "EmeraldOre",
    "getAllPlayers",
    "PaleMossBlock",
    "BorderBlock",
    "IronHorseArmor",
    "ui.dbe.npcKamiSamaMain.cutTailButton",
    "combatManager",
    "dbe:damage_indicator",
    "minecraft:ominous_trial_key",
    "isInActiveMode",
    "getEntityHit",
    "cooldown",
    "minecraft:golden_leggings",
    "WanderingTrader",
    "minecraft:taiga",
    "StrippedBambooBlock",
    "minecraft:stick",
    "minecraft:frog_spawn",
    "minecraft:creeper",
    "PinkHarness",
    "MobSpawner",
    "indexOf",
    "scanDragonBalls",
    "RedstoneTorch",
    "Element91",
    "code",
    "staminaCost",
    "MangroveDoor",
    "PrismarineBricksStairs",
    "notSkills",
    "minecraft:ochre_froglight",
    "syncEntityRegionState",
    "CopperHelmet",
    "Element44",
    "Bucket",
    "minecraft:acacia_trapdoor",
    "onTimedExecution",
    "DarkOakFenceGate",
    "RibArmorTrimSmithingTemplate",
    "PolishedDeepslateWall",
    "addAttribute",
    "RedGlazedTerracotta",
    "lookout",
    "minecraft:prize_pottery_sherd",
    "removeIcon",
    "ArmadilloScute",
    "TraderLlama",
    "minecraft:lava_bucket",
    "damage",
    "minecraft:cat",
    "spawnSound",
    "resetModifiedValue",
    "NormalStoneDoubleSlab",
    "startMetamoranFusion",
    "solariscore:door_hinge_bit",
    "minecraft:wayfinder_armor_trim_smithing_template",
    "isTransformationAvailable",
    "minecraft:dark_prismarine_slab",
    "minecraft:creeper_head",
    "Element113",
    "minecraft:rabbit_spawn_egg",
    "minecraft:wither_spawn_egg",
    ".upgrade.",
    "minecraft:purple_harness",
    "minecraft:iron_block",
    "other_world",
    "minecraft:pale_oak_wall_sign",
    "minecraft:ice_plains",
    "C\u00f3digo",
    "JungleButton",
    "Element52",
    "Netherbrick",
    "LongPoison",
    "minecraft:waxed_weathered_copper_door",
    "minecraft:chorus_fruit",
    "minecraft:green_candle",
    "BubbleCoral",
    "WaterBucket",
    "progress",
    "minecraft:diorite_double_slab",
    "Tuff",
    "CutRedSandstone",
    "customizations",
    "minecraft:sea_lantern",
    "hyperbolicTimeChamberLoaded",
    "minecraft:exposed_chiseled_copper",
    "minecraft:water_bucket",
    "Lead",
    "isInside",
    "give_quest",
    "beforeExplosion",
    "colorIndexes",
    "RawIron",
    "minecraft:lapis_lazuli",
    "masteryMultiplier",
    "minecraft:unlit_redstone_torch",
    "PolishedDeepslateStairs",
    "rewardData",
    "CalibratedSculkSensor",
    "TuffStairs",
    "getModifierIds",
    "Ocelot",
    "dbe:yellow_cloud_block",
    "hasTail",
    "getMasterDefinition",
    "kaioken",
    "_quests",
    "dbe:enma_daioh_palace_back",
    "ChemicalHeat",
    "startMatch",
    "minecraft:deepslate_brick_double_slab",
    "minecraft:movement",
    "BrownShulkerBox",
    "minecraft:stone_brick_stairs",
    "Element7",
    "WildArmorTrimSmithingTemplate",
    "WaxedCutCopperSlab",
    "EvokerSpawnEgg",
    "selection",
    "north",
    "currentProgress",
    "blockId",
    "DeadBrainCoralFan",
    "OpenEyeblossom",
    "minecraft:cyan_harness",
    "minecraft:diamond",
    "Crossbow",
    "minecraft:pufferfish",
    "toString",
    "minecraft:netherite_pickaxe",
    "use_training_weight",
    "StrippedOakWood",
    "WaxedCopperChain",
    "CaveVinesHeadWithBerries",
    "minecraft:blindness",
    "minecraft:dark_oak_chest_boat",
    "minecraft:leather_horse_armor",
    "ClosedEyeblossom",
    "minecraft:waxed_cut_copper_slab",
    "dbe:fly_mode",
    "GoldenDandelion",
    "BlueConcretePowder",
    "minecraft:ice",
    "getMasterLocalizationKey",
    "CaveVines",
    "WaxedOxidizedCutCopperSlab",
    "getSkillToggleButtonConfig",
    "WarpedPlanks",
    "transitionSize",
    "mainSagaRestartCount",
    "dispatch",
    "CyanDye",
    "minecraft:netherite_ingot",
    "MusicDiscWait",
    "WaxedCopperDoor",
    "minecraft:polished_blackstone_button",
    "MusicDiscStal",
    "MusicDiscStrad",
    "minecraft:light_gray_carpet",
    "minecraft:iron_ore",
    "minecraft:golden_boots",
    "dbe:is_powered",
    "minecraft:armor_stand",
    "ui.dbe.wishes.title",
    "ui.dbe.skills.title",
    "minecraft:slime",
    "index",
    "grantTrigger",
    "minecraft:element_88",
    "minecraft:quartz",
    "HardBlueStainedGlass",
    "MagentaCandle",
    "cloudsQueueSet",
    "minecraft:spruce_wall_sign",
    "setCurrentValue",
    "Atualiza os atributos e estat\u00edsticas do jogador.",
    "runCommand",
    "place.pink_petals",
    "hasItem",
    "LightGrayDye",
    "minecraft:clock",
    "minecraft:orange_carpet",
    "minecraft:brown_concrete_powder",
    "minecraft:netherite_nautilus_armor",
    "DeadTubeCoralFan",
    "maxLevel",
    "GreenHarness",
    "masterId",
    "CrimsonPressurePlate",
    "Mansion",
    "XpBottle",
    "LongMundane",
    "minecraft:stripped_jungle_log",
    "minecraft:enchanting_table",
    "minecraft:observer",
    "XP_PER_LEVEL",
    "minecraft:guardian",
    "validateCode",
    "PaleOakPlanks",
    "createSphericalHole",
    "applyDefaultFoodEffect",
    "minecraft:element_52",
    "CookedSalmon",
    "SalmonSpawnEgg",
    "Azalea",
    "minecraft:zoglin_spawn_egg",
    "InfestedDeepslate",
    "AcaciaWood",
    "database",
    "SkullBannerPattern",
    "minecraft:gray_wool",
    "defaultSkills",
    "ChiseledDeepslate",
    "BambooStairs",
    "minecraft:stripped_spruce_wood",
    "assign",
    "kiDrain",
    "CopperGolem",
    "OrangeStainedGlassPane",
    "minecraft:deep_ocean",
    "registerDBEEntityData",
    "common.teleport2",
    "minecraft:red_sandstone_double_slab",
    "minecraft:mesa_plateau_mutated",
    "WoodenPressurePlate",
    "unlock_transformation",
    "minecraft:jungle_edge_mutated",
    "_concentrationBar",
    "minecraft:candle_cake",
    "DeadHornCoralBlock",
    "minecraft:dead_horn_coral_fan",
    "CommandBlockMinecart",
    "MangroveFence",
    "DripstoneBlock",
    "FenceGate",
    "enabled",
    "OakSapling",
    "SavannaPlateauMutated",
    "minecraft:white_candle_cake",
    "CocoaBeans",
    "dbe:customization_0",
    "modifiedValue",
    "minecraft:mangrove_wall_sign",
    "registeredForms",
    "BambooDoor",
    "minecraft:jungle_wall_sign",
    "minecraft:slowness",
    "Haste",
    "minecraft:cracked_stone_bricks",
    "CherryFence",
    "bind",
    "EnderPearl",
    "training_points",
    "race",
    "minecraft:friend_pottery_sherd",
    "minecraft:weathered_double_cut_copper_slab",
    "SmoothBasalt",
    "minecraft:ender_pearl",
    "minecraft:honeycomb",
    "dataId",
    "ui.dbe.npcKamiSamaMain.evilText",
    "GlobeBannerPattern",
    "HuskSpawnEgg",
    "minecraft:chorus_plant",
    "minecraft:acacia_door",
    "minecraft:frog_spawn_egg",
    "getPointsToNextLevel",
    "MelonStem",
    "ChainmailHelmet",
    "dbe:switch_to_hover",
    "minecraft:iron_chain",
    "projectileHitEntity",
    "playMusic",
    "BirchFence",
    "minecraft:copper_boots",
    "minecraft:multishot",
    "WhiteTerracotta",
    "minecraft:light_block_11",
    "minecraft:green_concrete_powder",
    "minecraft:smooth_red_sandstone_slab",
    "minecraft:music_disc_pigstep",
    "dialoguesMap",
    "minecraft:cyan_concrete_powder",
    "' n\u00e3o possui 'ki_attack_properties' definidos.",
    "ceil",
    "_statusIndicator",
    "decrementStack",
    "minecraft:tuff_brick_double_slab",
    "MagentaTerracotta",
    "duration",
    "minecraft:waxed_oxidized_copper_trapdoor",
    "resetToMaxValue",
    "ui.dbe.news.title",
    "BubbleCoralFan",
    "minecraft:lever",
    "minecraft:the_end",
    "typeName",
    "DiscFragment5",
    "minecraft:white_candle",
    "dragonBallMap",
    "minecraft:sharpness",
    "LightBlueConcrete",
    "NightVision",
    "minecraft:fire_coral_wall_fan",
    "OakLog",
    "minecraft:cornflower",
    "z_level",
    "hasCode",
    "onTick",
    "moveVehicle",
    "minecraft:light_block_12",
    "minecraft:pumpkin",
    "below",
    "_trainingPoints",
    "minecraft:strong_slowness",
    "minecraft:minecart",
    "transform",
    "minecraft:element_101",
    "afterPlayerInventoryItemChange",
    "minecraft:white_concrete",
    "showHudIcon",
    "minecraft:orange_bundle",
    "melee_damage",
    "SuspiciousSand",
    "GrayStainedGlass",
    "minecraft:red_glazed_terracotta",
    "minecraft:infested_stone",
    "minecraft:repeater",
    "minecraft:nether",
    "minecraft:yellow_candle",
    "disc",
    "startCooldown",
    "Feather",
    "minecraft:horn_coral_wall_fan",
    "LightBlock5",
    "minecraft:spruce_leaves",
    "onScreenDisplay",
    "minecraft:guster_pottery_sherd",
    "AcaciaDoor",
    "colorOverrides",
    "minecraft:iron_axe",
    "minecraft:dark_oak_shelf",
    "lastStrafeTime",
    "noKi",
    "minecraft:banner",
    "RedNetherBrickDoubleSlab",
    "isFused",
    "MesaPlateau",
    "raceTypesCache",
    "priority",
    "PiglinHead",
    "TuffBrickWall",
    "minecraft:dark_oak_double_slab",
    "DiamondOre",
    "minecraft:andesite",
    "dash",
    "afterItemCompleteUse",
    "RedHarness",
    "minecraft:wind_charge",
    "PaleOakDoor",
    "minecraft:deepslate_brick_wall",
    "damageMultiplier",
    "minecraft:silver_glazed_terracotta",
    "PurpurStairs",
    "minecraft:element_66",
    "ColdBeach",
    "minecraft:emerald_ore",
    "minecraft:snout_armor_trim_smithing_template",
    "minecraft:detector_rail",
    "MangroveLog",
    "HardGreenStainedGlassPane",
    "king_kai_planet",
    "minecraft:podzol",
    "minecraft:first_person",
    "variant",
    "minecraft:oxidized_cut_copper_slab",
    "FletchingTable",
    "minecraft:medium_amethyst_bud",
    "BlueCandle",
    "Invisibility",
    "Element64",
    "minecraft:sandstone_slab",
    "CodSpawnEgg",
    "DiamondSpear",
    "BlackstoneDoubleSlab",
    "minecraft:health",
    "minecraft:beetroot_seeds",
    "minecraft:orange_wool",
    "OakSign",
    "WoodenHoe",
    "getDefinedObjectives",
    "sort",
    "toggleMovement",
    "minecraft:cooked_chicken",
    "CreeperHead",
    "minecraft:prismarine_crystals",
    "VillageHero",
    "abs",
    "Hoglin",
    "removeEntityFromRegion",
    "ui.dbe.training.title",
    "dbe:kami_sama",
    "EvocationIllager",
    "minecraft:copper_block",
    "minecraft:conduit",
    "minecraft:bookshelf",
    "moveToward",
    "minecraft:hard_brown_stained_glass",
    "minecraft:crafter",
    "AncientCity",
    "StoneBrickStairs",
    "minecraft:element_38",
    "minecraft:elder_guardian_spawn_egg",
    "minecraft:acacia_log",
    "HardLightGrayStainedGlassPane",
    "typeId",
    "EndBricks",
    "ShulkerBullet",
    "isChunkLoaded",
    "afterEntityDie",
    "BowInfinity",
    "BambooButton",
    "minecraft:light_gray_terracotta",
    "minecraft:melon_block",
    "WarpedFungusOnAStick",
    "minecraft:ruins",
    "GusterPotterySherd",
    "Respiration",
    "Element12",
    "minecraft:ravager_spawn_egg",
    "Bow",
    "Mutton",
    "minecraft:darkness",
    "minecraft:hard_lime_stained_glass_pane",
    "minecraft:diamond_pickaxe",
    "gameRules",
    "distributeAttributes",
    "animation.player.dodge_right_1",
    "minecraft:hard_cyan_stained_glass",
    "minecraft:polished_blackstone_brick_double_slab",
    "DuneArmorTrimSmithingTemplate",
    "minecraft:white_carpet",
    "OxidizedCutCopper",
    "minecraft:structure_void",
    "Element70",
    "Warden",
    "minecraft:vex",
    "minecraft:waxed_copper_bars",
    "HoneycombBlock",
    "minecraft:crying_obsidian",
    "IronBlock",
    "chargeBar",
    "clearTransformations",
    "Element115",
    "Village",
    "minecraft:waxed_lightning_rod",
    "HardYellowStainedGlassPane",
    "minecraft:jungle_fence_gate",
    "minecraft:chipped_anvil",
    "CopperHorseArmor",
    "minecraft:sweet_berries",
    "Element103",
    "minecraft:mangrove_wood",
    "SmoothSandstoneDoubleSlab",
    "registerCommand",
    "PiglinBannerPattern",
    "minecraft:pale_oak_sapling",
    "minecraft:allay_spawn_egg",
    "BirchForestMutated",
    "Element54",
    "TrialChambers",
    "addFixedButtons",
    "onResponse",
    "SpruceLog",
    "CopperTorch",
    "date.minutesAbbreviated1Char",
    "PaleOakHangingSign",
    "masteriesData",
    "minecraft:iron_door",
    "minecraft:damaged_anvil",
    "CopperBars",
    "minecraft:crimson_slab",
    "minecraft:thrown_trident",
    "minecraft:chest_minecart",
    "COOLDOWN_MS",
    "Piston",
    "minecraft:gray_terracotta",
    "SeaPickle",
    "minecraft:weathered_copper_door",
    "minecraft:polished_blackstone_brick_wall",
    "properties",
    "minecraft:smoker",
    "FireCoralBlock",
    "steering",
    "masteryManager",
    "GuardianSpawnEgg",
    "clear @s ",
    "DiamondHorseArmor",
    "clearAllRuns",
    "minecraft:pink_harness",
    "Rail",
    "concentration_training",
    "minecraft:element_65",
    "loadDragonBalls",
    "minecraft:light_block_14",
    "minecraft:granite_wall",
    "minecraft:lime_glazed_terracotta",
    "hyperbolic_time_chamber",
    "ATTRIBUTE_LIMIT",
    "teleportOnFinishId",
    "minecraft:acacia_chest_boat",
    "RabbitStew",
    "minecraft:sandstone_wall",
    "minecraft:deepslate_lapis_ore",
    "minecraft:black_concrete_powder",
    "minecraft:waxed_weathered_copper",
    "CutCopperStairs",
    "spawnOrb",
    "Player",
    "CrackedStoneBricks",
    "place",
    "PackedMud",
    "ui.dbe.npcEnmaDaiohMain.reviveButton",
    "addSkill",
    "FirstPerson",
    "LimeGlazedTerracotta",
    "getActiveQuests",
    "minecraft:deepslate_tile_wall",
    "minecraft:fire_charge",
    "oozaru",
    "minecraft:meadow",
    "removeArea",
    "minecraft:sentry_armor_trim_smithing_template",
    "minecraft:ghast_tear",
    "imul",
    "LimeCandle",
    "minecraft:cobbled_deepslate_double_slab",
    "hasMaster",
    "minecraft:warped_fungus_on_a_stick",
    "minecraft:bamboo_mosaic_slab",
    "minecraft:ominous_bottle",
    "AmethystBlock",
    "GrayCarpet",
    "minecraft:light_blue_terracotta",
    "ChainmailLeggings",
    "minecraft:waxed_copper_grate",
    "minecraft:budding_amethyst",
    "getStats",
    "SavannaMutated",
    "PrismarineBricks",
    "LightGrayHarness",
    "combat.large_hit",
    "setDefinitions",
    "minecraft:projectile",
    "minecraft:respiration",
    "Element78",
    "minecraft:mycelium",
    "PinkTulip",
    "availableTransformationIds",
    "minecraft:lime_harness",
    "SeaLantern",
    "StrippedCherryWood",
    "MesaBryce",
    "TraderLlamaSpawnEgg",
    "LuckOfTheSea",
    "minecraft:chainmail_chestplate",
    "minecraft:nether_wart",
    "minecraft:pink_concrete_powder",
    "HardPurpleStainedGlass",
    "on_damage",
    "PaleOakStairs",
    "propertyIndex",
    "onStart",
    "minecraft:black_stained_glass",
    "minecraft:pink_carpet",
    "Sunset",
    "Lodestone",
    "run",
    "minecraft:warped_hanging_sign",
    "grantWish",
    "minecraft:respawn_anchor",
    "getCatalog",
    "minecraft:dried_kelp",
    "availableIn",
    "CyanShulkerBox",
    "minecraft:element_34",
    "minecraft:jungle_mutated",
    "minecraft:mossy_stone_brick_double_slab",
    "onEntityFallOn",
    "removeTag",
    "minecraft:pink_shulker_box",
    "WolfArmor",
    "minecraft:element_82",
    "PrismarineCrystals",
    "getDialogue",
    "minecraft:polished_deepslate_slab",
    "minecraft:brick_double_slab",
    "minecraft:golden_horse_armor",
    "Element73",
    "Breach",
    "CyanBundle",
    "item.scouter.warn",
    "minecraft:crimson_stairs",
    "minecraft:element_19",
    "minecraft:salmon",
    "setTimeOfDay",
    "minecraft:acacia_standing_sign",
    "HealthBoost",
    "minValue",
    "getTags",
    "minecraft:gray_carpet",
    "LapisLazuli",
    "setRace",
    "minecraft:orange_glazed_terracotta",
    "getTransformationKiDrain",
    "WaxedOxidizedCopperGrate",
    "ki_attack",
    "minecraft:polished_deepslate",
    "minecraft:smooth_basalt",
    "ChainmailBoots",
    "applyModifier",
    "LimeDye",
    "CobbledDeepslateWall",
    "BlueEgg",
    "minecraft:pale_oak_double_slab",
    "Gunpowder",
    "concentrationTraining",
    "regions",
    "taskTypesMap",
    "Strider",
    "minecraft:light_gray_concrete_powder",
    "OxidizedCopperBars",
    "CrimsonForest",
    "reduce",
    "NetheriteLeggings",
    "minecraft:wooden_button",
    "Esta vers\u00e3o de acesso antecipado est\u00e1 expirada",
    "disableAll",
    "minecraft:nautilus_shell",
    "minecraft:black_concrete",
    "DeepslateLapisOre",
    "loadSkills",
    "minecraft:jungle_hills",
    "Stick",
    "hasTag",
    "minecraft:frame",
    "GoldenCarrot",
    "HornCoralFan",
    "Comparator",
    "minecraft:temple",
    "\u00cdndice ou tipo de quest inv\u00e1lido.",
    "minecraft:element_72",
    "Anvil",
    "SculkCatalyst",
    "getSkill",
    "EmeraldBlock",
    "lastMenuId",
    "minecraft:waxed_oxidized_cut_copper_stairs",
    "CandleCake",
    "ultra_instinct",
    "minecraft:villager",
    "Carrot",
    "minecraft:heart_pottery_sherd",
    "minecraft:tube_coral_wall_fan",
    "minecraft:sniffer_egg",
    "remainingAttempts",
    "GlowInkSac",
    "minecraft:lime_terracotta",
    "minecraft:element_0",
    "isMidAir",
    "minecraft:cut_sandstone_slab",
    "gravity_machine:",
    "MossBlock",
    "learn_skill",
    "ChickenSpawnEgg",
    "minecraft:bucket",
    "OxeyeDaisy",
    "getAttackDirection",
    "ChiseledRedSandstone",
    "Dropper",
    "spatialIndex",
    "minecraft:netherite_leggings",
    "afterItemStopUse",
    "IcePlains",
    "minecraft:parrot_spawn_egg",
    "minecraft:pillager",
    "DiamondPickaxe",
    "AcaciaWallSign",
    "minecraft:tropical_fish",
    "minecraft:pale_oak_pressure_plate",
    "BlackGlazedTerracotta",
    "minecraft:oak_shelf",
    "minecraft:ocelot",
    "minecraft:allium",
    "minecraft:horse",
    "minecraft:mud",
    "explodeAttack",
    "dbe:modifier_registry",
    "minecraft:pale_hanging_moss",
    "minecraft:oak_log",
    "checkAndUpdateAttempts",
    "minecraft:cyan_wool",
    "stopIncrease",
    "WeatheredCopperGolemStatue",
    "minecraft:purple_candle_cake",
    "minecraft:hard_gray_stained_glass_pane",
    "DarkoakStandingSign",
    "getEntitiesInRadius",
    "minecraft:spruce_standing_sign",
    "started",
    "CherryChestBoat",
    "minecraft:decorated_pot",
    "minecraft:hard_light_blue_stained_glass",
    "minecraft:element_109",
    "CopperGolemSpawnEgg",
    "minecraft:deepslate_gold_ore",
    "minecraft:stone_hoe",
    "minecraft:andesite_stairs",
    "RabbitHide",
    "getDragonBallAmount",
    "WaxedWeatheredCopperTrapdoor",
    "selectedRaceIndex",
    "tryGuard",
    "PolarBearSpawnEgg",
    "CherryLeaves",
    "minecraft:frost_walker",
    "minecraft:turtle",
    "minecraft:magenta_concrete_powder",
    "LightWeightedPressurePlate",
    "minecraft:light_gray_stained_glass",
    "minecraft:activator_rail",
    "minecraft:warped_sign",
    "minecraft:filled_map",
    "SentryArmorTrimSmithingTemplate",
    "MusicDiscMall",
    "spawnEntity",
    "regenRate",
    "minecraft:purple_concrete_powder",
    "currentTick",
    "minecraft:oxidized_copper",
    "LightBlueGlazedTerracotta",
    "ordered",
    "highScore",
    "floor",
    "minecraft:dark_oak_sign",
    "LightBlueHarness",
    "LodestoneCompass",
    "minecraft:cobbled_deepslate_wall",
    "blue",
    "minecraft:birch_wall_sign",
    "Llama",
    "LightGrayStainedGlassPane",
    "friendly_fist",
    "confirmRaceSelection",
    "onUseOn",
    "HardRedStainedGlass",
    "RedwoodTaigaHillsMutated",
    "PinkGlazedTerracotta",
    "ElementConstructor",
    "minecraft:poisonous_potato",
    "bodyType",
    "WaxedCopperTrapdoor",
    "minecraft:element_42",
    "minecraft:diamond_block",
    "minecraft:light_blue_concrete_powder",
    "minecraft:crimson_door",
    "regionsLoaded",
    "minecraft:exposed_copper_lantern",
    "minecraft:tuff_brick_stairs",
    "minecraft:waxed_exposed_copper_chain",
    "Success",
    "minecraft:farmland",
    "minecraft:beetroot",
    "CrimsonButton",
    "dimensions",
    "minecraft:water",
    "minecraft:writable_book",
    "Sunrise",
    "rideable",
    "unblockInputPermission",
    "minecraft:music_disc_mall",
    "minecraft:strong_swiftness",
    "TurtleMaster",
    "Cocoa",
    "WaxedOxidizedDoubleCutCopperSlab",
    "SpiderEye",
    "minecraft:unpowered_comparator",
    "setPercentage",
    "AcaciaSlab",
    "MangrovePropagule",
    "minecraft:red_carpet",
    "WeatheredCopperTrapdoor",
    "Vine",
    "minecraft:light_gray_dye",
    "minecraft:redwood_taiga_mutated",
    "minecraft:sunflower",
    "health_bar_value",
    "minecraft:warped_button",
    "TurtleScute",
    "shortenNumber",
    "animation.player.dodge_left_2",
    "Drowned",
    "ResinBrickSlab",
    "startTask",
    "BirchLeaves",
    "minecraft:light_blue_concrete",
    "minecraft:music_disc_ward",
    "minecraft:vindicator",
    "CrackedNetherBricks",
    "minecraft:cobbled_deepslate",
    "LongSwiftness",
    "minecraft:hopper",
    "staminaPercent",
    "minecraft:nether_brick_wall",
    "UnderwaterTorch",
    "CowSpawnEgg",
    "BrownConcretePowder",
    "RawGoldBlock",
    "minecraft:dead_tube_coral_block",
    "minecraft:strong_regeneration",
    "fog @s push dbe:fog_world_martial_arts_tournament world_martial_arts_tournament",
    "CherryTrapdoor",
    "entity_exit_region",
    "storeEntity",
    "minecraft:short_dry_grass",
    "Element4",
    "WarpedHangingSign",
    "attributesMap",
    "animation.player.dodge_middle",
    "unlockedTransformationIds",
    "ui.dbe.npcKamiSamaMain.skillsButton",
    "Clay",
    "minecraft:hard_light_gray_stained_glass_pane",
    "tryPlaceDragonBall",
    "minecraft:iron_nautilus_armor",
    "minecraft:mushroom_stem",
    "GrassBlock",
    "minecraft:suspicious_stew",
    "DiamondBlock",
    "minecraft:granite_stairs",
    "Ladder",
    "dbe_alignment_question",
    "Inst\u00e2ncia de DBEPlayer n\u00e3o encontrada para o jogador fornecido.",
    "ui.dbe.quest.restartButton",
    "registerTournament",
    "dragon_evolution",
    "StrippedDarkOakLog",
    "TurtleSpawnEgg",
    "minecraft:gray_bundle",
    "minecraft:yellow_stained_glass_pane",
    "MossyStoneBrickWall",
    "reward.training_points",
    "BlackStainedGlassPane",
    "minecraft:long_weakness",
    "minecraft:savanna_plateau_mutated",
    "matchWinner",
    "AmethystCluster",
    "CherrySapling",
    "spawned_by",
    "minecraft:yellow_glazed_terracotta",
    "minecraft:brown_stained_glass_pane",
    "BeetrootSeeds",
    "minecraft:lime_dye",
    "DeadFireCoralBlock",
    "Peony",
    "minecraft:durability",
    "Healing",
    "NetherGoldOre",
    "RedShulkerBox",
    "minecraft:composter",
    "functionSlotIndex",
    "minecraft:cut_copper",
    "shop.result.inventory_full",
    "minecraft:raiser_armor_trim_smithing_template",
    "\u00a7l\u00a7e-",
    "ui.dbe.npcEnmaDaiohReincarnate.confirmButton",
    "minecraft:flint",
    "handleKi",
    " \u00a78[",
    "minecraft:stone",
    "PolishedAndesiteSlab",
    "FieldMasonedBannerPattern",
    "minecraft:pumpkin_pie",
    "IronGolemSpawnEgg",
    "YellowCandleCake",
    "minecraft:skeleton_skull",
    "minecraft:beef",
    "minecraft:mourner_pottery_sherd",
    "HardBrownStainedGlassPane",
    "ResinClump",
    "JungleEdge",
    "minecraft:element_76",
    "getAllTransformations",
    "ui.dbe.npcKorinMain.senzuBeanButton",
    "WaxedCopperGrate",
    "ui.dbe.bigNextButton",
    "Spear",
    "minecraft:white_shulker_box",
    "tournamentOptions",
    "Flint",
    "dbe:weight",
    "minecraft:mushroom_island",
    "SnifferEgg",
    "minecraft:sculk_catalyst",
    "fade",
    "minecraft:wildflowers",
    "onTickEvent",
    "minecraft:hard_red_stained_glass",
    "minecraft:glass",
    "minecraft:heavy_core",
    "SalmonBucket",
    "HardGreenStainedGlass",
    "MushroomStew",
    "minecraft:spruce_log",
    "teleport",
    "minecraft:pink_dye",
    "minecraft:shipwreck",
    "minecraft:rotten_flesh",
    "setOptionValue",
    "minecraft:jungle_button",
    "CreeperBannerPattern",
    "minecraft:deepslate_coal_ore",
    "Fortress",
    "minecraft:pearlescent_froglight",
    "AcaciaHangingSign",
    "battlePowerInTransition",
    "_chargeBar",
    "PitcherCrop",
    "minecraft:sugar_cane",
    "beforeEntityRemove",
    "master.none",
    "dbe:",
    "minecraft:gravel",
    "BambooWallSign",
    "findClosestBiome",
    "GoldenBoots",
    "shopData",
    "minecraft:warped_door",
    "minecraft:comparator",
    "MinerPotterySherd",
    "tournaments",
    "skill.",
    "isMoving",
    "minecraft:copper_golem",
    "minecraft:birch_forest_mutated",
    "HardOrangeStainedGlassPane",
    "minecraft:chiseled_polished_blackstone",
    "ui.upgrade",
    "PumpkinStem",
    "minecraft:dragon_breath",
    "Slowness",
    "IronOre",
    "Harming",
    "setRotation",
    "DioriteWall",
    "raceIndex",
    "minecraft:birch_planks",
    "minecraft:slime_ball",
    "WaxedExposedCopperGrate",
    "minecraft:deadbush",
    "ui.dbe.learnSkills.title",
    "WaxedExposedCutCopperStairs",
    "getDynamicProperty",
    "minecraft:mud_brick_double_slab",
    "Lutem! (",
    "minecraft:repeating_command_block",
    "listInfo",
    "clamp",
    "StonecutterBlock",
    "minecraft:gray_stained_glass",
    "Adventure",
    "minecraft:lit_blast_furnace",
    "Element0",
    "minecraft:bamboo_sign",
    "minecraft:music_disc_precipice",
    "getTime",
    "minecraft:element_60",
    "MesaPlateauStoneMutated",
    "message.noKi.warning",
    "GrayTerracotta",
    "Paper",
    "minecraft:yellow_candle_cake",
    "AxolotlSpawnEgg",
    "TideArmorTrimSmithingTemplate",
    "MiningFatigue",
    "barFrame",
    "minecraft:horn_coral",
    "minecraft:glowstone_dust",
    "PlentyPotterySherd",
    "earlyAccessType",
    "WaxedChiseledCopper",
    "PurpleStainedGlass",
    "minecraft:knockback",
    "DeepslateTileStairs",
    "minecraft:hard_blue_stained_glass_pane",
    "isKiAttack",
    "Midnight",
    "remove",
    "DarkOakPressurePlate",
    "_value",
    "minecraft:compass",
    "isPetrificationExpired",
    "minecraft:clay",
    "hasTypeFamily",
    "generateQueuedClouds",
    "minecraft:soul_soil",
    "TaigaHills",
    "localizationKey",
    "minecraft:jungle_fence",
    "minecraft:wither_skeleton",
    "minecraft:green_dye",
    "JungleHangingSign",
    "Zoglin",
    "String",
    "minecraft:element_constructor",
    "minecraft:yellow_terracotta",
    "MusicDiscWard",
    "minecraft:saturation",
    "JungleDoor",
    "minecraft:element_4",
    "Web",
    "Failure",
    "BrickDoubleSlab",
    "WaxedWeatheredCutCopperStairs",
    "WarpedHyphae",
    "dbe_",
    "Dolphin",
    "level",
    "beforeOnPlayerPlace",
    "music.game.other_world_theme",
    "cubicInterpolate",
    "minecraft:light_blue_glazed_terracotta",
    "DeadBrainCoral",
    "tasks",
    "Poppy",
    "Lure",
    "minecraft:wooden_shovel",
    "NetheriteBlock",
    "minecraft:tropical_fish_spawn_egg",
    "onValueChanged",
    "isOozaru",
    "minecraft:normal_stone_slab",
    "LeatherChestplate",
    "minecraft:happy_ghast_spawn_egg",
    "minecraft:element_71",
    "minecraft:stone_stairs",
    "CookedChicken",
    "Crafter",
    "minecraft:material_reducer",
    "PinkConcrete",
    "minecraft:zombie_villager_spawn_egg",
    "12858XwCSxc",
    "minecraft:element_58",
    "minecraft:cherry_trapdoor",
    "getComponent",
    "wind_charge.burst",
    "lastJump",
    "DriedGhast",
    "generateSkillMenu",
    "minecraft:blackstone_slab",
    "onIncrease",
    "minecraft:waxed_exposed_copper_trapdoor",
    "minecraft:stony_peaks",
    "SpruceTrapdoor",
    "minecraft:command_block_minecart",
    "minecraft:raw_gold",
    "LeatherHorseArmor",
    "AcaciaStairs",
    "minecraft:prismarine_brick_double_slab",
    "OrangeStainedGlass",
    "minecraft:lab_table",
    "HardLightGrayStainedGlass",
    "minecraft:cave_vines_body_with_berries",
    "valueId",
    "minecraft:waxed_copper_lantern",
    "minecraft:stone_bricks",
    "BambooJungle",
    "getImpactedBlocks",
    "skills",
    "Axolotl",
    "questId",
    "CyanConcretePowder",
    "chunkOrigin",
    "minecraft:golden_sword",
    "FireflyBush",
    "masteryOptions",
    "completeObjective",
    "TrialSpawner",
    "shop.result.insufficient_zeni",
    "Beach",
    "MangroveHangingSign",
    "minecraft:reeds",
    "Element80",
    "minecraft:calcite",
    "updateNameTag",
    "DarkOakSapling",
    "minecraft:parched",
    "BrownDye",
    "DeadTubeCoral",
    "placed",
    "PinkWool",
    "updateDirection",
    "JungleWood",
    "minecraft:white_tulip",
    "WritableBook",
    "setCooldown",
    "minecraft:exposed_lightning_rod",
    "minecraft:beach",
    "applyGuardEffects",
    "RuinedPortal",
    "points",
    "MagentaStainedGlass",
    "rewardAmount",
    "PurpleConcretePowder",
    "getDamageReduction",
    "tryDamageHeldItem",
    "minecraft:pale_oak_planks",
    "MagentaHarness",
    "setDefaultColor",
    "minecraft:spruce_door",
    "generateCustomizationData",
    "minecraft:element_43",
    "DiamondBoots",
    "textures/ui/icon_lock",
    "minecraft:bamboo_raft",
    "getLevel",
    "minecraft:element_117",
    "minecraft:brown_harness",
    "minecraft:plains",
    "CyanCandle",
    "training",
    "BrownGlazedTerracotta",
    "PolishedTuffDoubleSlab",
    "ExposedCopperGolemStatue",
    "minecraft:waxed_oxidized_lightning_rod",
    "RecoveryCompass",
    "dbe:color_1",
    "common.ki_blast",
    "minecraft:brick_block",
    "Turtle",
    "minecraft:mob_spawner",
    "entries",
    "minecraft:red_nether_brick",
    "HardLightBlueStainedGlassPane",
    "CopperSpear",
    "minecraft:lime_wool",
    "minecraft:colored_torch_blue",
    "minecraft:hard_yellow_stained_glass_pane",
    "minecraft:leather_boots",
    "minecraft:stronghold",
    "minecraft:globe_banner_pattern",
    "PurpleShulkerBox",
    "above",
    "minecraft:chiseled_bookshelf",
    "OxidizedCutCopperStairs",
    "ui.dbe.functions.tailModeButton",
    "minecraft:pale_oak_standing_sign",
    "minecraft:double_cut_copper_slab",
    "getDragonBall",
    "minecraft:spruce_pressure_plate",
    "WaxedWeatheredCopperGrate",
    "minecraft:element_96",
    "ShortDryGrass",
    "getTeleportLocation",
    "minecraft:gray_glazed_terracotta",
    "PolishedDeepslate",
    "BaneOfArthropods",
    "entityTypeId",
    "getTimeOfDay",
    "minecraft:element_91",
    "Clock",
    "minecraft:cherry_shelf",
    "saiyan",
    "BrickStairs",
    "BirchHangingSign",
    "CopperGolemStatue",
    "TuffBrickStairs",
    "dbe:setup",
    "minecraft:vine",
    "setKnockoutState",
    "dbe:enma_daioh",
    "minecraft:smite",
    "initializeTransformations",
    "minecraft:leather_leggings",
    "DiamondNautilusArmor",
    "EndermanSpawnEgg",
    "minecraft:element_85",
    "sensors",
    "StoneBrickSlab",
    "PaleOakLog",
    "OakDoubleSlab",
    "HoneyBottle",
    "isFlying",
    "minecraft:netherite_spear",
    "BakedPotato",
    " air [] destroy",
    "getNearbyBlocks",
    "WarpedFenceGate",
    "_stamina",
    "addTransformation",
    "minecraft:breeze_wind_charge_projectile",
    "minecraft:muddy_mangrove_roots",
    "Night",
    "RedwoodTaigaMutated",
    "Ice",
    "minecraft:piercing",
    "LightBlueStainedGlass",
    "PolishedBlackstoneBrickWall",
    "minecraft:jungle_pressure_plate",
    "Bowl",
    "Jukebox",
    "minecraft:wolf_armor",
    "quest_list",
    "minecraft:element_35",
    "Deadbush",
    "PoisonousPotato",
    "BlueShulkerBox",
    "AzaleaLeavesFlowered",
    "addToQueue",
    "ExposedCopperDoor",
    "minecraft:type_family",
    "minecraft:oxeye_daisy",
    "minecraft:endermite",
    "Remove habilidades.",
    "defaultScale",
    "Element60",
    "DeadBubbleCoralBlock",
    "minecraft:polished_blackstone_brick_slab",
    "Guardian",
    "minecraft:dead_fire_coral_fan",
    "message.level.up",
    "Binding",
    "dbe:region",
    "minecraft:mule",
    "SnifferSpawnEgg",
    "initialize",
    "DeepLukewarmOcean",
    "Porkchop",
    "minecraft:grass_block",
    "NotForPlayer",
    "setPermutation",
    "value",
    "Unknown",
    "dexterity",
    "WarpedDoor",
    "Bush",
    "StoneBricks",
    "CrimsonHyphae",
    "applyModifiers",
    "minecraft:squid_spawn_egg",
    "Element107",
    "YellowConcrete",
    "objectiveData",
    "getAttackOffset",
    "BoltArmorTrimSmithingTemplate",
    "combatBehaviorManager",
    "minecraft:mossy_cobblestone_double_slab",
    "minecraft:ladder",
    "OxidizedCopperLantern",
    "WaxedCopperLantern",
    "DonkeySpawnEgg",
    "WaxedOxidizedCopperGolemStatue",
    "minecraft:powered_comparator",
    "startup",
    "minecraft:heart_of_the_sea",
    "minecraft:crimson_double_slab",
    "setBody",
    "minecraft:element_78",
    "updateIcon",
    "getNearbyKiAttacks",
    "minecraft:glow_berries",
    "NormalStoneStairs",
    "minecraft:sugar",
    "Element66",
    "MudBrickSlab",
    "minecraft:fire_resistance",
    "PlayerSelector",
    "collect_item",
    "RedTulip",
    "Diamond",
    "minecraft:chiseled_nether_bricks",
    "GreenGlazedTerracotta",
    "aura_properties",
    "Element21",
    "dbe:angel_staff",
    "CryingObsidian",
    "OrangeConcretePowder",
    "getInstance",
    "OxidizedLightningRod",
    "dbe:change_part",
    "Spectator",
    "Lantern",
    "minecraft:stone_beach",
    "minecraft:music_disc_lava_chicken",
    "PolishedDioriteSlab",
    "minecraft:spruce_trapdoor",
    "stamina_bar_frame",
    "minecraft:ancient_debris",
    "frontLeft",
    "hasComponent",
    "WarpedStairs",
    "CutSandstone",
    "minecraft:iron_sword",
    "minecraft:jungle_sign",
    "minecraft:camel_husk",
    "384ALMlNP",
    "CrimsonTrapdoor",
    "MusicDiscPigstep",
    "setDefaultKiColor",
    "chargeSpeed",
    "base",
    "minecraft:darkoak_wall_sign",
    "HardPinkStainedGlassPane",
    "sourceAnimation",
    "minecraft:resistance",
    "while_active",
    "updateBattlePower",
    "minecraft:lodestone",
    "modifiersMap",
    "minecraft:instant_damage",
    "minecraft:wheat",
    "MossyCobblestoneSlab",
    "minecraft:element_14",
    "LimeConcretePowder",
    "Wildflowers",
    "Sand",
    "dbe:setvalue",
    "minecraft:waxed_copper_chest",
    "itemData",
    "QuartzPillar",
    "QuartzBricks",
    "getMovementVector",
    "GrayStainedGlassPane",
    "minecraft:tuff_brick_slab",
    "Breeze",
    "solariscore:age_bit",
    "Target",
    "fusionName",
    "PurpleCandleCake",
    "getCooldowns",
    "minecraft:element_12",
    "metamoran",
    "hasKiDetectorEquipped",
    "dodge",
    "minecraft:chest",
    "StrongTurtleMaster",
    "isSneaking",
    "Element92",
    "red",
    "minecraft:forest",
    "minecraft:prismarine_slab",
    "minecraft:fixed_boom",
    "BlackTerracotta",
    "SmallDripleafBlock",
    "minecraft:red_terracotta",
    "minecraft:dripstone_caves",
    "PurpurPillar",
    "SoulFire",
    "minigame.concentration.text",
    "PolishedDeepslateDoubleSlab",
    "getOptionValue",
    "MudBrickDoubleSlab",
    "concentration_bar",
    "minecraft:tall_dry_grass",
    "Element50",
    "GRAVITY_MACHINE",
    "minecraft:polished_diorite_slab",
    "generateCloud",
    "minecraft:hard_glass",
    "minecraft:bee_spawn_egg",
    "body",
    "minecraft:golden_hoe",
    "onMineBlock",
    "itemStopUse",
    "WoodenPickaxe",
    "isEnabled",
    "minecraft:stone_brick_wall",
    "minecraft:crimson_fence_gate",
    "minecraft:golden_shovel",
    "YellowTerracotta",
    "dbe:potara_earring",
    "SkeletonSpawnEgg",
    "forEachFilledSlot",
    "DeepslateCoalOre",
    "dbe:is_petrified",
    "EnderDragon",
    "getTopRegionAt",
    "MudBrickStairs",
    "InfestedStoneBricks",
    "PaleOakSapling",
    "target",
    "HardLightBlueStainedGlass",
    "minecraft:closed_eyeblossom",
    "Head",
    "minecraft:cooked_porkchop",
    "minecraft:bolt_armor_trim_smithing_template",
    "StrongStrength",
    "requiredProgress",
    "minecraft:candle",
    "minecraft:barrel",
    "SculkVein",
    "minecraft:spruce_button",
    ".transformation.",
    "minecraft:long_turtle_master",
    "minecraft:brain_coral_fan",
    "getTransformationById",
    "message.learn.success",
    "WaxedWeatheredCopperChain",
    "LapisOre",
    "minecraft:guardian_spawn_egg",
    "playAnimation",
    "SheafPotterySherd",
    "saveClaimedCodes",
    "minecraft:horn_coral_block",
    "minecraft:glass_bottle",
    "tail",
    "combo",
    "MegaTaiga",
    "minecraft:cave_vines_head_with_berries",
    "applyMasteryScaling",
    "ZombieVillagerV2",
    "StonePickaxe",
    "Punch",
    "minecraft:vault",
    "minecraft:loom",
    "untransform",
    "XpOrb",
    "minecraft:element_57",
    "minecraft:snow_layer",
    "registerActionForm",
    "Element106",
    "OxidizedCopperTrapdoor",
    "minecraft:bamboo_chest_raft",
    "CookedCod",
    "Hell",
    "minecraft:squid",
    "minecraft:chainmail_helmet",
    "CobblestoneDoubleSlab",
    "generateId",
    "teleportToSpawnPoint",
    "minecraft:waxed_exposed_copper_golem_statue",
    "minecraft:soul_speed",
    "dbe:is_knocked_out",
    "minecraft:sheaf_pottery_sherd",
    "PolishedTuffSlab",
    "Lilac",
    "minecraft:dead_fire_coral_wall_fan",
    "GlowBerries",
    "minecraft:cold_ocean",
    "minecraft:copper_golem_statue",
    "SmoothRedSandstoneSlab",
    "QuartzDoubleSlab",
    "minecraft:lit_redstone_lamp",
    "minecraft:element_2",
    "overridableByLegendary",
    "Element90",
    "Element25",
    "LimeTerracotta",
    "minecraft:weathered_copper_bulb",
    "minecraft:end_stone_brick_double_slab",
    "WitherSpawnEgg",
    "TubeCoral",
    "NetherWart",
    "minecraft:waxed_oxidized_copper_bars",
    "minecraft:spore_blossom",
    "addEntityToRegion",
    "minecraft:hard_magenta_stained_glass_pane",
    "minecraft:exposed_copper",
    "isInCooldown",
    "minecraft:red_shulker_box",
    "MagentaConcretePowder",
    "minecraft:camel_husk_spawn_egg",
    "IronNautilusArmor",
    "MagentaCandleCake",
    "Element56",
    "minecraft:glistering_melon_slice",
    "updateMotorSound",
    "DeadBrainCoralWallFan",
    "buttons",
    "getSkillsByType",
    "ChorusFlower",
    "minecraft:warped_double_slab",
    "subtitlesQueueMap",
    "addMastery",
    "PurpurBlock",
    "minecraft:bane_of_arthropods",
    "minecraft:impaling",
    "setFuel",
    "shootAttack",
    "setValue",
    "hasGender",
    "minecraft:azalea_leaves_flowered",
    "GreenConcretePowder",
    "participants",
    "Element81",
    "DiamondAxe",
    "decreaseKi",
    "minecraft:ice_mountains",
    "EndStoneBrickSlab",
    "minecraft:waxed_copper_trapdoor",
    "PolishedBlackstoneBrickStairs",
    "BambooPressurePlate",
    "minecraft:gray_concrete_powder",
    "minecraft:cobblestone",
    "minecraft:food",
    "minecraft:blaze_powder",
    "minecraft:cherry_hanging_sign",
    "getAttackVelocity",
    "minecraft:clay_ball",
    "gender",
    "minecraft:birch_log",
    "GreenShulkerBox",
    "minecraft:bone_block",
    "minecraft:light_gray_wool",
    "DeepslateBrickDoubleSlab",
    "FishingRod",
    "minecraft:creaking_spawn_egg",
    "setItem",
    "Define cores espec\u00edficas (aura, cabelo, etc.).",
    "minecraft:light_block_0",
    "Falha ao transferir:",
    "MangroveButton",
    "West",
    "7352142ojfYZP",
    "BrownStainedGlassPane",
    "ui.dbe.selectRace.title",
    "rotateY",
    "SandstoneDoubleSlab",
    "minecraft:carrot_on_a_stick",
    "PurpleCandle",
    "HeavyCore",
    "HorseSpawnEgg",
    "WheatSeeds",
    "minecraft:power",
    "JungleSlab",
    "isLoadingAttack",
    "showDialog",
    "PolishedBlackstoneBrickSlab",
    "minecraft:",
    "Element20",
    "WindChargeProjectile",
    "stopCharge",
    "trySpread",
    "afterProjectileHitEntity",
    "kiSenseLevel",
    "BrickSlab",
    "StrongRegeneration",
    "dbe:bucket_medical_liquid",
    "NautilusShell",
    "listRewards",
    "createFromWorld",
    "ChiseledNetherBricks",
    "minecraft:torch",
    "setRegionAsync",
    "minecraft:hopper_minecart",
    "ui.dbe.skills.text",
    "CherryPressurePlate",
    "minecraft:pale_oak_fence_gate",
    "minecraft:amethyst_shard",
    "minecraft:white_glazed_terracotta",
    "ExposedCopperTrapdoor",
    "Element79",
    "dbe:removeskill",
    "decimals",
    "Mule",
    "theEnd",
    "NetherStar",
    "BambooMosaicDoubleSlab",
    "minecraft:open_eyeblossom",
    "ArmadilloSpawnEgg",
    "skill",
    "minecraft:ghast_spawn_egg",
    "LongRegeneration",
    "equals",
    "minecraft:resin_bricks",
    "Dandelion",
    "quest.reward.z_points",
    "random.pop",
    "minecraft:blue_wool",
    "SmoothQuartzDoubleSlab",
    "quests",
    "minecraft:snowy_slopes",
  ];
  a = function () {
    return Mz;
  };
  return a();
}
var iE = 15,
  iF = 10,
  iG = {
    "minecraft:coal": 1,
    "minecraft:charcoal": 1,
    "minecraft:coal_block": 9,
    "minecraft:lava_bucket": 15,
  },
  iH = class {
    static [lI(3328)](kM, kN) {
      const IW = lI;
      (kM[IW(364)](IW(985), kN), kM[IW(3842)](IW(2622), kN));
      for (let kO of kM[IW(1024)]({
        "location": kN,
        "maxDistance": 8,
      }))
        aM[IW(2746)](kO, 0.005, 1, true);
    }
    static [lI(3425)](kM) {
      return Number(
        kM["permutation"][
          "getState"
        ]("dbe:fuel"),
      );
    }
    static [lI(5654)](kM) {
      const IX = lI;
      return Number(kM[IX(1058)][IX(2294)](IX(4101))) + 1;
    }
    static [lI(937)](kM) {
      const IY = lI;
      let kN = kM[IY(1525)]();
      return IY(5200) + JSON[IY(2328)](kN);
    }
    static [lI(3729)](kM) {
      return iG[kM] ?? 0;
    }
    static [lI(5904)](kM) {
      const IZ = lI;
      return kM[IZ(1058)]["getState"](IZ(4690));
    }
    static [lI(6016)](kM, kN) {
      const J0 = lI;
      let kO = Math["min"](kN, iE);
      kM[J0(5769)](
        kM[J0(1058)]["withState"](J0(3502), kO),
      );
    }
    static [lI(1349)](kM, kN) {
      const J1 = lI;
      let kO = Math["min"](kN, iF);
      kM[J1(5769)](
        kM["permutation"][J1(1559)](
          J1(4101),
          kO,
        ),
      );
    }
    static [lI(4198)](kM, kN) {
      const J2 = lI;
      kM[J2(1058)][J2(2294)](
        "dbe:is_powered",
      ) !== kN &&
        (kM[J2(5769)](
          kM["permutation"][J2(1559)](
            "dbe:is_powered",
            kN,
          ),
        ),
        this[J2(1378)](kM),
        kN
          ? kM[J2(4138)][J2(364)](
              "beacon.activate",
              kM[J2(1072)],
            )
          : kM[J2(4138)]["playSound"](
              "beacon.deactivate",
              kM[J2(1072)],
            ));
    }
    static [lI(3964)](kM, kN) {
      const J3 = lI;
      let kO = this[J3(5654)](kN),
        kQ = this[J3(3425)](kN),
        kR = new iD();
      (kR[J3(1045)](J3(3384)),
        kR["body"]({
          "translate":
            "ui.dbe.gravityMachine.text",
          "with": [
            kQ + "
",
            kO + " x " + iz[J3(5894)][J3(1455)] + "

",
          ],
        }));
      for (let kS = 0; kS < 10; kS++)
        kR["button"]("x" + (kS + 1));
      kR["show"](kM)[J3(932)]((kT) => {
        const J4 = J3;
        if (kT[J4(4647)] !== void 0) {
          let kV = kT[J4(4647)],
            kW = kO;
          (this[J4(1349)](kN, kV),
            this["showMenu"](kM, kN));
          let kY = kN[J4(1592)]();
          (kN[J4(4138)][J4(364)](J4(5476), kY),
            kW !== kV && this[J4(1378)](kN));
        }
      });
    }
    static ["tryConsumeSlotItemAsFuel"](
      kM,
      kN,
    ) {
      const J5 = lI;
      let kO = kN[J5(1478)]();
      if (!kO) return false;
      let kQ = this[J5(3425)](kM);
      if (kQ >= iE) return false;
      let kR = this[J5(3729)](kO[J5(4944)]);
      return !kR || kQ + kR > iE
        ? false
        : (this["setFuel"](kM, kQ + kR),
          kM[J5(4138)][J5(364)](
            "respawn_anchor.charge",
            kM[J5(1592)](),
          ),
          kO[J5(4944)] === J5(4576)
            ? kN[J5(6046)](new iB(J5(5204)))
            : kN[J5(6137)] === 1
              ? kN["setItem"](void 0)
              : kN["amount"]--,
          true);
    }
    static [lI(1378)](kM) {
      const J6 = lI;
      let kN =
        this[
          "getGravityMachineId"
        ](kM);
      if (this[J6(5904)](kM)) {
        let kO = cN(kM[J6(4138)]),
          kQ = kM[J6(1525)](),
          { x: kR, y: kS, z: kT } = kQ;
        kO[J6(6082)]({
          "id": kN,
          "density":
            iz[J6(5894)]["DENSITY"] *
            this[J6(5654)](kM),
          "dimensionId":
            kM[J6(4138)]["id"],
          "pos1": new l(kR - 8, kS, kT - 8),
          "pos2": new l(kR + 8, kS + 16, kT + 8),
          "allowQuests": false,
        });
      } else cN(kM[J6(4138)])[J6(5526)](kN);
    }
  },
  iI = class {
    constructor() {
      const J7 = lI;
      ((this[J7(753)] = this[J7(753)][J7(4779)](this)),
        (this[J7(593)] = this[J7(593)][J7(4779)](this)),
        (this[J7(4837)] = this[J7(4837)]["bind"](this)));
    }
    ["onTick"]({ block: kM, dimension: kN }) {
      const J8 = lI;
      let kO = kM[J8(1058)][J8(2294)](J8(4690)),
        kQ = iH[J8(3425)](kM);
      if (iC[J8(5267)] % 8 === 0) {
        let kR = kM[J8(3757)](new l(0, 1, 0)),
          kS =
            kR &&
            kR[J8(4944)] === J8(5340) &&
            kR["permutation"][J8(2294)](
              J8(6333),
            ) === 0;
        if (kQ < iE && kS) {
          let kT = kR[J8(5583)](J8(441))?.[J8(1843)];
          if (kT)
            for (let kV = 0; kV < kT[J8(2006)]; kV++) {
              let kW = kT["getSlot"](kV);
              if (iH[J8(3150)](kM, kW)) break;
            }
        }
      }
      if (kO) {
        let kY = kM[J8(1525)](),
          kZ = Math[J8(5272)](200 / iH[J8(5654)](kM)),
          l0 = iH[J8(937)](kM);
        (kQ || iH[J8(4198)](kM, false),
          iC[J8(5267)] % kZ === 0 && iH[J8(6016)](kM, kQ - 1),
          iC[J8(5267)] % 20 === 0 &&
            iH[
              "applyRegionEffects"
            ](kN, kY),
          iC[J8(3012)](() => {
            const J9 = J8;
            kM[J9(4944)] !== J9(857) && cN(kN)[J9(5526)](l0);
          }, 1));
      }
    }
    [lI(753)]({ block: kM, player: kN }) {
      const Jb = lI;
      if (kN && !kN[Jb(5875)]) {
        let kO = kN?.[Jb(5583)](
          "minecraft:equippable",
        );
        if (kO) {
          let kQ = kO[Jb(3341)](iA["Mainhand"]);
          if (iH[Jb(3150)](kM, kQ)) return;
        }
        iH["showMenu"](kN, kM);
      }
    }
    [lI(593)]({ block: kM, powerLevel: kN }) {
      const Jc = lI;
      let kO = iH[Jc(5904)](kM),
        kQ = iH[Jc(3425)](kM);
      (!kO && kN && kQ && iH[Jc(4198)](kM, true),
        kO && !kN && iH[Jc(4198)](kM, false));
    }
  };
(bH["on"](lI(864), ({ entity: kM, region: kN }) => {
  const Jf = lI;
  kN["id"][Jf(3750)](Jf(5200)) && fy(kM)?.[Jf(6207)][Jf(887)]();
}),
  bH["on"](lI(5351), ({ entity: kM, region: kN }) => {
    const Jg = lI;
    kN["id"][Jg(3750)](Jg(5200)) &&
      fy(kM)?.["attributes"][
        "updateStats"
      ]();
  }),
  bF[lI(595)]([
    lI(6201),
    lI(2865),
    "solariscore:grass",
    lI(2264),
    "solariscore:particle_emitter",
    "solariscore:sapling",
  ]),
  ik[lI(4007)][lI(5792)][lI(3424)](({ blockComponentRegistry: kM }) => {
    const Jh = lI;
    (kM[
      "registerCustomComponent"
    ](Jh(5818), new iq()),
      kM[
        "registerCustomComponent"
      ](Jh(1355), new iy()),
      kM[Jh(668)](
        "dbe:gravity_machine",
        new iI(),
      ));
  }));
import { modifiers_data as iJ } from "./data/modifiers_data.js";
import { skills_data as iK } from "./data/skills_data.js";
import {
  CommandPermissionLevel as iL,
  CustomCommandParamType as iM,
  CustomCommandStatus as iN,
  EntityTypes as iO,
  Player as iP,
  system as iQ,
  world as iR,
} from "@minecraft/server";
import {
  Player as iS,
  system as iT,
} from "@minecraft/server";
import { system as iU } from "@minecraft/server";
var iV = class {
  constructor(kM, kN) {
    const Jj = lI;
    ((this[Jj(1712)] = kM), (this[Jj(1114)] = kN));
  }
  [lI(2187)];
  [lI(4185)];
  async [lI(4638)]() {
    const Jk = lI;
    this[Jk(1712)][Jk(3864)]++;
    let kM = this[Jk(1114)][0],
      kN = this[Jk(1114)][1];
    (this[Jk(1712)]["sendMessage"](
      Jk(4453) +
        this[Jk(1712)]["round"] +
        Jk(1670) +
        kM[Jk(1728)] +
        Jk(3699) +
        kN[Jk(1728)] +
        ", preparem-se!",
    ),
      await iU["waitTicks"](300));
    try {
      (this[Jk(1712)][Jk(3447)](
        Jk(5493) +
          kM[Jk(1728)] +
          Jk(3699) +
          kN["name"] +
          ")",
      ),
        kM["entity"][Jk(5443)](this[Jk(1712)][Jk(1830)]),
        kN[Jk(3989)]["teleport"](
          this[Jk(1712)][
            "opponentTwoSpawnLocation"
          ],
        ),
        kM[
          "recoverConstitution"
        ](),
        kN[Jk(3813)]());
    } catch {}
    for (;;) {
      if (!kM["isAlive"]) {
        ((this[Jk(2187)] = kM),
          this["matchWinner"](kN));
        break;
      }
      if (!kN[Jk(1475)]) {
        ((this[Jk(2187)] = kN), this[Jk(5384)](kM));
        break;
      }
      await iU["waitTicks"](20);
    }
    return this;
  }
  [lI(5384)](kM) {
    const Jm = lI;
    ((this[Jm(4185)] = kM),
      kM["entity"][Jm(1617)] &&
        (this[Jm(1712)][Jm(3447)](kM[Jm(1728)] + Jm(1201)),
        kM["entity"]["teleport"](
          this[Jm(1712)][Jm(3469)],
        )));
  }
};
import { Player as iW } from "@minecraft/server";
var iX = class {
  constructor(kM) {
    const Jp = lI;
    ((this[Jp(3989)] = kM),
      (this[Jp(1728)] =
        kM instanceof iW
          ? kM["name"]
          : kM[Jp(2547)] || aR[Jp(1402)](kM[Jp(4944)])));
  }
  [lI(1728)];
  get [lI(1475)]() {
    const Jq = lI;
    return !!(
      this[Jq(3989)][Jq(1617)] &&
      this["entity"][Jq(5583)](Jq(4914))?.[Jq(4191)]
    );
  }
  [lI(3813)]() {
    const Ju = lI;
    if (this[Ju(3989)]["isValid"]) {
      let kM = fy(this[Ju(3989)]);
      kM && kM[Ju(3813)]();
    }
  }
};
function iY(kM) {
  return (kM & (kM - 1)) === 0 && kM >= 2;
}
async function iZ(kM) {
  const Jv = lI;
  if (kM instanceof iS) {
    if (!kM[Jv(1617)]) return;
    (kM[Jv(4705)](Jv(1999)),
      kM[Jv(364)](Jv(4385)),
      await iT["waitTicks"](400),
      kM["playMusic"](Jv(969), {
        "fade": 2,
        "loop": true,
      }));
  }
}
var j0 = class {
    constructor(kM) {
      const Jw = lI;
      this[Jw(5427)] = kM;
    }
    [lI(6022)] = [];
    [lI(3864)] = 0;
    get [lI(1830)]() {
      return this[
        "tournamentOptions"
      ][
        "opponentOneSpawnLocation"
      ];
    }
    get [lI(3088)]() {
      const Jx = lI;
      return this[Jx(5427)][Jx(3088)];
    }
    get ["spectatorSpawn"]() {
      const Jy = lI;
      return this[Jy(5427)][Jy(3469)];
    }
    [lI(1658)](kM) {
      const Jz = lI;
      this[Jz(6022)][Jz(4079)](new iX(kM));
    }
    async [lI(3101)]() {
      const JA = lI;
      let kM = [];
      for (
        let kN = 0;
        kN < this[JA(6022)]["length"];
        kN += 2
      ) {
        let kO = await new iV(this, [
          this[JA(6022)][kN],
          this["participants"][kN + 1],
        ])[JA(4638)]();
        kM["push"](kO);
      }
      return kM;
    }
    [lI(2506)](kM) {
      const JB = lI;
      this[JB(3447)]("\u00a7a" + kM[JB(1728)] + JB(725));
    }
    [lI(1647)](kM) {
      const JC = lI;
      for (let kN of this[JC(6022)]) kN[JC(3989)][JC(1617)] && kM(kN);
    }
    [lI(3447)](kM) {
      this[
        "runInAllParticipants"
      ](({ entity: kN }) => {
        const JD = d;
        kN instanceof iS &&
          (kN[JD(3447)](
            "\u00a78[\u00a7l!\u00a7r\u00a78] \u00a7r\u00a7a" +
              kM,
          ),
          kN[JD(364)](JD(6106)));
      });
    }
    [lI(1181)](kM) {
      const JE = lI;
      ((this[JE(6022)] = []), kM[JE(3294)]((kN) => this[JE(1658)](kN)));
    }
    async [lI(2403)]() {
      const JF = lI;
      let kM =
        this["participants"][JF(1769)];
      if (!iY(kM)) {
        console[JF(4245)](
          JF(532) +
            kM +
            " n\u00e3o \u00e9 v\u00e1lido.",
        );
        return;
      }
      (this[
        "runInAllParticipants"
      ](({ entity: kQ }) => iZ(kQ)),
        await iT[JF(3214)](100));
      let kN = await this[JF(3101)]();
      for (; kN[JF(1769)] > 1; ) {
        let kQ = [];
        for (let kR = 0; kR < kN[JF(1769)]; kR += 2) {
          let kS = kN[kR][JF(4185)],
            kT = kN[kR + 1][JF(4185)];
          if (kS && kT) {
            let kV = await new iV(this, [kS, kT])[JF(4638)]();
            kQ[JF(4079)](kV);
          }
        }
        kN = kQ;
      }
      let kO = kN[0][JF(4185)];
      kO &&
        this[
          "finishTournament"
        ](kO);
    }
  },
  j1 = class {
    [lI(5469)] = new Map();
    [lI(3278)](kM) {
      const JG = lI;
      return this[JG(5469)][JG(754)](kM);
    }
    [lI(5373)](kM) {
      const JH = lI;
      this["tournaments"][JH(6223)](
        kM["id"],
      ) || this[JH(5469)][JH(2561)](kM["id"], new j0(kM));
    }
  },
  j2 = new j1(),
  j3 = eN[lI(3814)]()
    [lI(427)]((kM) => {
      const JI = lI;
      let kN = kM[JI(6210)]();
      return kN ? kN[JI(934)] : [];
    })
    [lI(6251)]((kM) => (typeof kM == lI(3205) ? kM : kM["id"]));
iQ[lI(4007)]["startup"][lI(3424)](
  ({ customCommandRegistry: kM }) => {
    const JJ = lI;
    (kM[JJ(2101)](JJ(4480), c4[JJ(1441)]()),
      kM[JJ(2101)](JJ(506), ["*", ...eW]),
      kM["registerEnum"](JJ(3392), [
        JJ(1760),
        JJ(527),
        "ki",
        JJ(5944),
      ]),
      kM[JJ(2101)](
        "dbe:customId",
        fL["getAllOptionIds"](),
      ),
      kM["registerEnum"](
        "dbe:modifier",
        iJ[JJ(6251)](({ id: kN }) => kN),
      ),
      kM[JJ(2101)](JJ(4515), [
        "*",
        ...cA["getAllQuestData"]()[
          JJ(6251)
        ](({ id: kN }) => kN),
      ]),
      kM["registerEnum"](
        JJ(781),
        eN[JJ(3814)]()[JJ(6251)](({ id: kN }) => kN),
      ),
      kM["registerEnum"](JJ(5761), [
        "otherworld",
        JJ(1627),
      ]),
      kM[JJ(2101)](JJ(3156), ["*", ...iK[JJ(6251)](({ id: kN }) => kN)]),
      kM[JJ(2101)](JJ(3470), j3),
      kM[JJ(2101)]("dbe:value", [
        JJ(4103),
        JJ(1794),
        JJ(4781),
        JJ(2224),
        JJ(4835),
      ]),
      j5(kM));
  },
);
function j4(kM, kN) {
  const JK = lI;
  iQ[JK(5106)](() => {
    const JL = JK;
    cO["getAllRegions"]()
      [JL(1157)](({ id: kO }) => kO === kN)
      ?.[JL(2263)](kM);
  });
}
function j5(kM) {
  const JM = lI;
  (kM[JM(4993)](
    {
      "name": JM(6128),
      "description": "",
      "permissionLevel":
        iL["GameDirectors"],
      "mandatoryParameters":
        [
          {
            "name": JM(4138),
            "type": iM[JM(5542)],
          },
          { "name": JM(2409), "type": iM[JM(1354)] },
        ],
    },
    (kN, kO, kQ) => {
      const JN = JM;
      let kR = iR[JN(1054)](kO),
        kS = iO[JN(3814)]()[JN(3166)]((kY) =>
          kY["id"]["startsWith"](
            JN(5460),
          ),
        ),
        kT = 2,
        kV = 0,
        kW = kQ;
      return (
        iQ[JN(5106)](() => {
          const JO = JN;
          for (let kY of kS) {
            try {
              let kZ = kR["spawnEntity"](
                kY["id"],
                kW,
              );
              fy(kZ)
                ?.[JO(6207)][JO(1248)](JO(6160))
                ?.[JO(6018)](9999999);
            } catch {}
            ((kV += kT),
              (kW["x"] += kT),
              kV >= 16 &&
                ((kW["x"] -= kV), (kW["z"] += kT), (kV = 0)));
          }
        }),
        { "status": iN[JN(5299)] }
      );
    },
  ),
    kM["registerCommand"](
      {
        "name": JM(1152),
        "description":
          "Use para adicionar novas miss\u00f5es.",
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": "dbe:quest",
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const JP = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) {
          if (!(kS instanceof iP)) continue;
          let { quests: kT } = gk(kS);
          if (kO === "*") {
            for (let { id: kV } of cA[JP(600)]()) kT[JP(1404)](kV);
          } else kT[JP(1404)](kO);
        }
        return { "status": iN[JP(5299)] };
      },
    ),
    kM[JM(4993)](
      {
        "name": "dbe:data",
        "description": JM(3010),
        "permissionLevel":
          iL["GameDirectors"],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(1388)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO) => (
        kN instanceof iP &&
          iQ[JM(5106)](() => {
            const JQ = JM;
            if (kO)
              for (let kQ of kO) {
                let kR = fy(kQ);
                if (kR) {
                  let { data: kS } = kR;
                  kN[JQ(3447)](
                    (kQ instanceof iP ? kQ[JQ(1728)] : kQ["id"]) +
                      JQ(1495) +
                      JSON[JQ(2328)](kS[JQ(6210)](), null, "  "),
                  );
                }
              }
            else {
              let kT = fy(kN);
              if (kT) {
                let { data: kV } = kT;
                kN[JQ(3447)](
                  "\u00a7a" +
                    JSON[JQ(2328)](kV[JQ(6210)](), null, "  "),
                );
              }
            }
          }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name": JM(3590),
        "description": JM(3855),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(3156),
              "type": iM["Enum"],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(5556),
              "type": iM["Integer"],
            },
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => {
        const JR = JM;
        let kS = kR ?? (kN ? [kN] : []);
        for (let kT of kS) {
          if (!(kT instanceof iP)) continue;
          let { skills: kV } = gk(kT);
          if (kO === "*")
            for (let { id: kW } of iK) {
              let kY = kV[JR(1791)](kW);
              kQ && kY?.[JR(1349)](kQ);
            }
          else {
            let kZ = kV[JR(1791)](kO);
            kQ && kZ?.[JR(1349)](kQ);
          }
        }
        return {
          "status": iN["Success"],
        };
      },
    ),
    kM[JM(4993)](
      {
        "name": JM(3135),
        "cheatsRequired": false,
        "description": JM(1610),
        "permissionLevel":
          iL[JM(783)],
        "mandatoryParameters":
          [
            {
              "name": JM(4554),
              "type": iM[JM(5542)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(6460),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(5106)](() => {
          const JS = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR)
            kS instanceof iP &&
              gk(kS)["redeem"][JS(1604)](kO);
        }),
        { "status": iN["Success"] }
      ),
    ),
    kM[JM(4993)](
      {
        "name": JM(6091),
        "description": JM(5752),
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(3156),
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(5106)](() => {
          const JT = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR) {
            if (!(kS instanceof iP)) continue;
            let { skills: kT } = gk(kS);
            if (kO === "*") {
              for (let { id: kV } of iK) kT[JT(1697)](kV);
            } else kT[JT(1697)](kO);
          }
        }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name": JM(5761),
        "description": JM(3835),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": "dbe:region",
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type":
                iM["EntitySelector"],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const JU = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) j4(kS, kO);
        return { "status": iN[JU(5299)] };
      },
    ),
    kM[JM(4993)](
      {
        "name": JM(3794),
        "description":
          "Remove modificadores.",
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(1919),
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const JV = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) {
          if (!(kS instanceof iP)) continue;
          let { attributes: kT } = gk(kS);
          kT[JV(4340)][
            "removeModifier"
          ](kO);
        }
        return { "status": iN[JV(5299)] };
      },
    ),
    kM[JM(4993)](
      {
        "name": JM(2821),
        "description": JM(2738),
        "permissionLevel":
          iL[JM(3413)],
        "optionalParameters":
          [
            {
              "name": "player",
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO) => {
        const JW = JM;
        let kQ = kO ?? (kN ? [kN] : []);
        for (let kR of kQ) kR instanceof iP && gk(kR)["reset"]();
        return { "status": iN[JW(5299)] };
      },
    ),
    kM["registerCommand"](
      {
        "name":
          "dbe:setattribute",
        "description": JM(394),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(506),
              "type": iM["Enum"],
            },
            {
              "name": "value",
              "type": iM[JM(1415)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => {
        const JX = JM;
        let kS = kR ?? (kN ? [kN] : []);
        for (let kT of kS) {
          if (!(kT instanceof iP)) continue;
          let { attributes: kV } = gk(kT);
          if (kO === "*") {
            for (let kW of eW)
              kV["getAttribute"](kW)?.[
                JX(6018)
              ](kQ);
          } else kV[JX(1248)](kO)?.[JX(6018)](kQ);
        }
        return { "status": iN[JX(5299)] };
      },
    ),
    kM["registerCommand"](
      {
        "name": JM(1020),
        "description": JM(6047),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(3392),
              "type": iM[JM(500)],
            },
            {
              "name": JM(5877),
              "type": iM[JM(1415)],
            },
            {
              "name": JM(2685),
              "type": iM[JM(1415)],
            },
            {
              "name": "blue",
              "type": iM["Integer"],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type": iM[JM(1388)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR, kS, kT) => {
        const JY = JM;
        let kV = kT ?? (kN ? [kN] : []);
        for (let kW of kV) {
          let kY = fy(kW);
          if (kY) {
            let { colors: kZ, ki: l0 } = kY;
            (kZ[JY(5647)](
              kO,
              aH[JY(3291)]({
                "red": kQ,
                "green": kR,
                "blue": kS,
              }),
            ),
              l0[
                "updateAuraColor"
              ]());
          }
        }
        return { "status": iN[JY(5299)] };
      },
    ),
    kM[JM(4993)](
      {
        "name":
          "dbe:setcustom",
        "description":
          "Define customiza\u00e7\u00f5es de um ou mais jogadores",
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name":
                "dbe:customId",
              "type": iM[JM(500)],
            },
            {
              "name": JM(4695),
              "type": iM[JM(1415)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => (
        iQ["run"](() => {
          const JZ = JM;
          let kS = kR ?? (kN ? [kN] : []);
          for (let kT of kS)
            kT instanceof iP && gk(kT)[JZ(4135)][JZ(5447)](kO, kQ);
        }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name": JM(3982),
        "description":
          "Define modificadores.",
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(1919),
              "type": iM["Enum"],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => {
        const K0 = JM;
        let kR = kQ ?? (kN ? [kN] : []);
        for (let kS of kR) {
          if (!(kS instanceof iP)) continue;
          let { attributes: kT } = gk(kS);
          kT[K0(4340)][K0(3181)](kO);
        }
        return { "status": iN[K0(5299)] };
      },
    ),
    kM[JM(4993)](
      {
        "name": JM(393),
        "description": JM(3559),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(781),
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ["run"](() => {
          const K1 = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR) kS instanceof iP && gk(kS)[K1(5141)](kO);
        }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name": JM(5855),
        "description": JM(4132),
        "permissionLevel":
          iL["GameDirectors"],
        "mandatoryParameters":
          [
            {
              "name": JM(1282),
              "type": iM["Enum"],
            },
            {
              "name": JM(5770),
              "type": iM[JM(1415)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(6460),
              "type":
                iM["PlayerSelector"],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ, kR) => {
        const K2 = JM;
        let kS = kR ?? (kN ? [kN] : []),
          kT = iN[K2(5550)];
        for (let kV of kS) {
          if (!(kV instanceof iP)) continue;
          let kW = gk(kV);
          switch (kO) {
            case K2(4103):
              (kW[K2(4103)][
                "setAlignment"
              ](kQ),
                (kT = iN[K2(5299)]));
              break;
            case K2(1794):
              let { masteries: kY, transformations: kZ } = kW;
              (kY[K2(2753)](kZ[K2(3987)]["id"])?.[K2(5316)](kQ),
                (kT = iN["Success"]));
              break;
            case K2(4781):
              (kW[K2(3274)]["setCurrent"](kQ),
                (kT = iN[K2(5299)]));
              break;
            case K2(2224):
              (kW[K2(2224)]["setValue"](kQ),
                (kT = iN[K2(5299)]));
              break;
            case K2(4835):
              (kW[K2(2464)][K2(1349)](kQ),
                (kT = iN["Success"]));
              break;
          }
        }
        return { "status": kT };
      },
    ),
    kM[JM(4993)](
      {
        "name": "dbe:showform",
        "description": JM(900),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(4480),
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": "victim",
              "type": iM[JM(5805)],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(5106)](() => {
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR)
            kS instanceof iP &&
              c4["displayForm"](kS, kO);
        }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name": JM(2469),
        "description": "",
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(1702),
              "type": iM[JM(5542)],
            },
            {
              "name": JM(6022),
              "type":
                iM["EntitySelector"],
            },
          ],
      },
      (kN, kO, kQ) => {
        const K3 = JM;
        let kR = j2[K3(3278)](kO);
        return (
          kR && (kR[K3(1181)](kQ), iQ[K3(5106)](() => kR[K3(2403)]())),
          { "status": iN[K3(5299)] }
        );
      },
    ),
    kM[JM(4993)](
      {
        "name": JM(1251),
        "description": JM(4161),
        "permissionLevel":
          iL[JM(3413)],
        "mandatoryParameters":
          [
            {
              "name": JM(3470),
              "type": iM[JM(500)],
            },
          ],
        "optionalParameters":
          [
            {
              "name": JM(2886),
              "type":
                iM["EntitySelector"],
            },
          ],
      },
      ({ sourceEntity: kN }, kO, kQ) => (
        iQ[JM(5106)](() => {
          const K4 = JM;
          let kR = kQ ?? (kN ? [kN] : []);
          for (let kS of kR) {
            let kT = fy(kS);
            kT &&
              kT[K4(934)]
                [
                  "getTransformationById"
                ](kO)
                ?.[K4(4845)]();
          }
        }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name":
          "dbe:worlddata",
        "description": JM(3656),
        "permissionLevel":
          iL[JM(3413)],
      },
      ({ sourceEntity: kN }) => (
        iQ[JM(5106)](() => {
          const K5 = JM;
          let kO = bB(iR, K5(5374));
          kN instanceof iP &&
            kN[K5(3447)](
              K5(3435) +
                JSON["stringify"](
                  kO[K5(6210)](),
                  null,
                  "  ",
                ),
            );
        }),
        { "status": iN[JM(5299)] }
      ),
    ),
    kM[JM(4993)](
      {
        "name":
          "dbe:updatestats",
        "cheatsRequired": false,
        "description": JM(4704),
        "permissionLevel":
          iL[JM(783)],
      },
      ({ sourceEntity: kN }) => (
        kN && fy(kN)?.["attributes"][JM(887)](),
        { "status": iN["Success"] }
      ),
    ));
}
import { dialogues_data as j6 } from "./data/dialogues_data.js";
import { system as j7 } from "@minecraft/server";
import { system as j8 } from "@minecraft/server";
(hA["registerDialogue"]({
  "id": lI(2675),
  "npcId": lI(5709),
  "title":
    "ui.dbe.npcEnmaDaioh.title",
  "body": [
    {
      "text":
        "ui.dbe.npcEnmaDaiohMain.evilText",
      "requirements": {
        "alignment": [lI(3229)],
      },
    },
    {
      "text": lI(2181),
      "requirements": {
        "alignment": [lI(2898)],
      },
    },
    {
      "text": lI(484),
      "requirements": {
        "alignment": [lI(1215)],
      },
    },
  ],
  "buttons": [
    {
      "buttonText": lI(5051),
      "onClick": async (kM) => {
        const K6 = lI;
        let kN = gk(kM);
        (await kN[K6(3484)]()?.[K6(3741)](),
          kN[K6(5968)](),
          kM[K6(874)](K6(2750), false));
      },
    },
    {
      "buttonText":
        "ui.dbe.npcEnmaDaiohMain.reincarnateButton",
      "nextDialogue": lI(3988),
    },
  ],
  "subMenus": [
    {
      "id": lI(3988),
      "title": lI(2057),
      "body": lI(1648),
      "backButtonDialogue":
        "enma_daioh_main_menu",
      "buttons": [
        {
          "buttonText": lI(5404),
          "onClick": async (kM) => {
            const K7 = lI;
            let kN = gk(kM);
            (await kN[
              "getCurrentFusion"
            ]()?.[K7(3741)](),
              kN[K7(5607)][K7(1886)](),
              kN[K7(5968)](),
              j8[K7(3012)](() => {
                const K8 = K7;
                (kN["reset"](), c4[K8(2600)](kM, K8(4347)));
              }, 20));
          },
        },
      ],
    },
  ],
}),
  hA["registerDialogue"]({
    "id": lI(2164),
    "npcId": lI(4930),
    "title": lI(1397),
    "body": [
      {
        "text": lI(4789),
        "requirements": {
          "alignment": [lI(3229)],
        },
      },
      {
        "text": lI(997),
        "requirements": {
          "alignment": [lI(2898)],
        },
      },
      {
        "text": lI(6408),
        "requirements": {
          "alignment": [lI(1215)],
        },
      },
    ],
    "buttons": [
      {
        "buttonText": lI(4534),
        "nextDialogue": lI(697),
        "requirements": {
          "alignment": [lI(1215), lI(2898)],
          "modifiers": [lI(3085)],
          "race": lI(5701),
        },
      },
      {
        "buttonText": lI(5359),
        "nextDialogue": lI(979),
        "requirements": {
          "alignment": [lI(1215), lI(2898)],
        },
      },
    ],
    "subMenus": [
      {
        "id": lI(697),
        "title": lI(1397),
        "body": lI(795),
        "backButtonDialogue":
          lI(2164),
        "buttons": [
          {
            "buttonText": lI(1940),
            "onClick": (kM) => {
              const K9 = lI;
              gk(kM)[K9(2636)](true);
            },
          },
        ],
      },
      {
        "id":
          "kami_sama_skills",
        "backButtonDialogue":
          "kami_sama_main_menu",
        "type": lI(5607),
      },
    ],
  }));
import {
  ItemStack,
  system,
  world,
  EntityTypes,
  ItemTypes,
  EquipmentSlot,
  BlockVolume,
  Player,
} from "@minecraft/server";

// --- CONFIGURAÇÃO DE NPC E DIÁLOGOS ---
hA.registerNpc({
  id: "dbe:korin",
  npcId: "korin",
  title: "Mestre Korin",
  body: [
    {
      text: "ui.dbe.npcKorinMain.evilText",
      requirements: { alignment: ["evil"] },
    },
    {
      text: "Fale com ele para obter missões.",
      requirements: { hasQuests: ["dbe:senzu_bean_daily"] },
    },
    {
      text: "ui.dbe.npcKorinMain.neutralText",
      requirements: { alignment: ["neutral"] },
    },
    { text: "Olá, guerreiro Z!", requirements: { alignment: ["good"] } },
  ],
  addQuest: {
    questId: "dbe:senzu_bean_daily",
    requirements: { alignment: ["good", "neutral"] },
  },
  buttons: [
    {
      buttonText: "Pegar Semente dos Deuses",
      requirements: {
        alignment: ["good", "neutral"],
        completedQuests: ["dbe:senzu_bean_daily"],
      },
      onClick: (player) => {
        let { cooldowns } = getDbePlayer(player);
        if (cooldowns.has("senzu_bean_daily")) {
          player.sendMessage({ translate: "Você já pegou sua semente hoje!" });
        } else {
          let item = new ItemStack("dbe:senzu_bean");
          player.getComponent("minecraft:inventory")?.container?.addItem(item);
          cooldowns.setCooldown("senzu_bean_daily", 1440000); // Exemplo de CD
        }
      },
    },
    {
      buttonText: "Treinar",
      requirements: { completedQuests: ["dbe:senzu_bean_daily"] },
      onClick: (player) => {
        let { alignment } = getDbePlayer(player);
        let alignType = alignment.get();
        let item =
          alignType === "evil"
            ? new ItemStack("dbe:dark_purity")
            : new ItemStack("dbe:holy_water");
        player.getComponent("minecraft:inventory")?.container?.addItem(item);
      },
    },
  ],
});

// --- REGISTRO DE COMPONENTES DE ITENS ---
system.beforeEvents.itemComponentRegistry.subscribe(
  ({ itemComponentRegistry }) => {
    // Registra comportamentos para itens específicos
    itemComponentRegistry.registerCustomComponent(
      "dbe:bansho_fan",
      new BanshoFanBehavior(),
    );
    itemComponentRegistry.registerCustomComponent(
      "dbe:flying_nimbus",
      new FlyingNimbusBehavior(),
    );
    itemComponentRegistry.registerCustomComponent(
      "dbe:weighted_gear",
      new EquipmentBehavior(),
    );
  },
);

// --- CLASSES DE COMPORTAMENTO ---

// Comportamento da Nuvem Voadora (Flying Nimbus)
function spawnNimbus(player, color) {
  let viewDir = player.getViewDirection();
  let nimbus = player.dimension.spawnEntity(
    "dbe:flying_nimbus",
    player.location,
    {
      spawnEvent: color === "black" ? "dbe:black_flying_nimbus" : undefined,
    },
  );
  nimbus.getComponent("minecraft:rideable")?.addRider(player);
  nimbus.setRotation(viewDir);
  nimbus.applyImpulse(viewDir);
}

class FlyingNimbusBehavior {
  onUse({ source }, { params }) {
    if (source instanceof Player) {
      spawnNimbus(source, params.color);
    }
  }
}

// Comportamento de Troca de Equipamento
class EquipmentBehavior {
  onUse({ source, itemStack }) {
    let equippable = source.getComponent("minecraft:equippable");
    if (equippable) {
      let headSlot = equippable.getSlot(EquipmentSlot.Head);
      let chestSlot = equippable.getSlot(EquipmentSlot.Chest);
      // Lógica de troca de itens de armadura
      headSlot.setItem(chestSlot.getItem());
      chestSlot.setItem(itemStack);
      source.dimension.playSound("random.equip", source.location);
    }
  }
}

// --- SISTEMA DE VOAR (FLIGHT SYSTEM) ---
class FlightController extends MovementBase {
  constructor(player, data) {
    super(player, data);
    this.jumpState = { lastJump: false, jumpCount: 0 };
  }

  onTick() {
    if (!(this.dbePlayer instanceof DbePlayer)) return;
    let { attributes, entity, ki, transformations } = this.dbePlayer;

    if (this.isActive) {
      // Lógica de consumo de Ki e movimento no ar
      if (entity.isSneaking || ki.currentValue <= 0) {
        this.disable();
        return;
      }

      let moveVec = entity.inputInfo.getMovementVector();
      let speed = attributes.get("fly_speed")?.value ?? 1;

      entity.applyImpulse({
        x: moveVec.x * speed,
        y: entity.isSneaking ? -0.2 : 0.05,
        z: moveVec.z * speed,
      });

      if (system.currentTick % 4 === 0) {
        entity.addEffect("slow_falling", 1, {
          amplifier: 1,
          showParticles: false,
        });
      }
    } else {
      // Lógica para ativar voo com pulo duplo
      if (this.checkDoubleJump() && ki.currentValue > 0) {
        this.enable();
      }
    }
  }

  checkDoubleJump() {
    let { isJumping, isOnGround } = this.dbePlayer.entity;
    if (isOnGround) this.jumpState.jumpCount = 0;

    if (isJumping && !this.jumpState.lastJump) {
      this.jumpState.jumpCount++;
      this.jumpState.lastJump = true;
      if (this.jumpState.jumpCount === 2) return true;
    } else if (!isJumping) {
      this.jumpState.lastJump = false;
    }
    return false;
  }
}

// --- TELEPORTE E DIMENSÕES (Sala do Tempo, Planeta Kai) ---
world.afterEvents.entityHitEntity.subscribe(({ entity, hitEntity }) => {
  if (hitEntity.id === "dbe:hyperbolic_exit_door" && entity instanceof Player) {
    // Teleporta para o Overworld
    let overworld = world.getDimension("overworld");
    overworld.spawnEntity("dbe:teleport_effect", entity.location);
    entity.teleport(new Vector3(0, 64, 0), { dimension: overworld });
  }
});

// --- CÓDIGOS DE RESGATE (REDEEM CODES) ---
registerCode({
  codeId: "DBE2026",
  onActivate: (player) => {
    // Dá itens ao jogador
    giveItems(player, "DBE2026", {
      "dbe:z_sword": 1,
      "dbe:scouter": 1,
      "dbe:senzu_bean": 16,
      "dbe:cooked_dinosaur_meat": 64,
    });
    player.sendMessage("Código ativado com sucesso!");
  },
});
import { skills_data } from "./data/skills_data.js";
import { tournaments_data } from "./data/tournaments_data.js";
import { system } from "@minecraft/server";

// Classe de Habilidade Baseada em Dados
class Skill extends SkillBase {
  constructor(id, name, type, data) {
    super(id, name, type, data);

    // Busca os dados da habilidade no banco de dados local
    let skillEntry = skills_data.find((skill) => skill.id === this.id);

    // Verifica se a habilidade existe e se o tipo é 'skill'
    if (!skillEntry || skillEntry.type !== "skill") {
      throw new Error("Skill '" + this.id + "' not found or invalid type.");
    }

    this.data = skillEntry;
  }

  // Getter para o dano base da habilidade
  get baseDamage() {
    return this.data.baseDamage ?? 0;
  }
}

// Função de Registro de Habilidades e Técnicas
function registerSkills() {
  // Registro manual de técnicas específicas
  skillRegistry.register("kamehameha", KamehamehaClass);
  skillRegistry.register("final_flash", FinalFlashClass);
  skillRegistry.register("kaioken", KaiokenClass);
  skillRegistry.register("spirit_bomb", SpiritBombClass);
  skillRegistry.register("ultra_instinct", UltraInstinctClass);

  // Registro automático das demais habilidades vindas dos dados
  for (let skill of skillList) {
    if (!skillRegistry.has(skill.id)) {
      switch (skill.type) {
        case "ki_attack":
          skillRegistry.register(skill.id, KiAttackClass);
          break;
        case "skill":
          skillRegistry.register(skill.id, Skill);
          break;
        default:
          skillRegistry.register(skill.id, DefaultSkillClass);
          break;
      }
    }
  }
}

// Inicializa registros
registerSkills();

// Inicializa Torneios
function initTournaments() {
  for (let tournament of tournaments_data) {
    tournamentManager.add(tournament);
  }
}
initTournaments();

// Registros de comunicação com o sistema (Database/Registry)
var dialogues = [],
  npcData = [],
  modifiers = [],
  quests = [],
  systems = [];

system.run(() => {
  system.sendScriptEvent("dbe:dialogue_registry", JSON.stringify(dialogues));
  system.sendScriptEvent("dbe:npc_registry", JSON.stringify(npcData));
  system.sendScriptEvent("dbe:modifier_registry", JSON.stringify(modifiers));
  system.sendScriptEvent("dbe:quest_registry", JSON.stringify(quests));
  system.sendScriptEvent("dbe:system_registry", JSON.stringify(systems));
});

// Listener de eventos (Ex: Interação com itens ou blocos)
world.afterEvents.itemUse.subscribe((event) => {
  if (event.itemStack?.typeId === "dbe:scouter") {
    let { dimension, location } = event.source;

    system.run(() => {
      // Lógica para spawnar ou executar efeito visual do Scouter
      dimension.spawnParticle("dbe:scouter_particle", {
        x: location.x,
        y: location.y + 12,
        z: location.z,
      });
    });
  }
});
