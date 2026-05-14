import { world, system } from '@minecraft/server';
import { ActionFormData } from '@minecraft/server-ui';

const ALIEN_LIST = [
    "alien.ben10.heatblast",
    "alien.ben10.xlr8",
    "alien.ben10.four_arms",
    "alien.ben10.diamondhead",
    "alien.ben10.upgrade"
];

const ALIEN_NAMES = {
    "alien.ben10.heatblast": "§6HEATBLAST",
    "alien.ben10.xlr8": "§bXLR8",
    "alien.ben10.four_arms": "§4FOUR ARMS",
    "alien.ben10.diamondhead": "§bDIAMONDHEAD",
    "alien.ben10.upgrade": "§2UPGRADE"
};

class OmnitrixManager {
    static currentAlienIndex = new Map();
    
    static async openMenu(player, alienIndex = 0) {
    if (!player || !player.hasTag("omnitrix")) return;
    
    OmnitrixManager.currentAlienIndex.set(player.id, alienIndex);
    
    const total = ALIEN_LIST.length;
    const alienId = ALIEN_LIST[alienIndex];
    const alienName = ALIEN_NAMES[alienId] || "UNKNOWN";
    const prevIdx = (alienIndex - 1 + total) % total;
    const nextIdx = (alienIndex + 1) % total;
    const prevName = ALIEN_NAMES[ALIEN_LIST[prevIdx]] || "";
    const nextName = ALIEN_NAMES[ALIEN_LIST[nextIdx]] || "";
    
    const form = new ActionFormData();
    form.title("omni_ui");
    form.body(`§7Alien atual:\n§l§e${alienName}`);
    
    // ORDEM CORRETA para o layout: ← | TRANSFORMAR | → | FECHAR
    form.button(`§l§b◀ §r§7${prevName}`);     // index 0 - botão esquerda
    form.button(`§l§a✓ §r§7TRANSFORMAR`);     // index 1 - botão central
    form.button(`§l§2▶ §r§7${nextName}`);     // index 2 - botão direita
    form.button(`§l§c✗ §r§7FECHAR`);          // index 3 - botão fechar (canto)
    
    const response = await form.show(player);
    
    if (response.canceled) {
        player.triggerEvent("omnitrix");
        return;
    }
    
    switch(response.selection) {
        case 0: // ← Botão esquerda
            await OmnitrixManager.openMenu(player, prevIdx);
            break;
        case 1: // TRANSFORMAR (botão central)
            OmnitrixManager.transform(player, alienId);
            break;
        case 2: // → Botão direita
            await OmnitrixManager.openMenu(player, nextIdx);
            break;
        case 3: // FECHAR (canto)
            player.triggerEvent("omnitrix");
            break;
    }
}
    static transform(player, alienKey) {
        const alienId = alienKey.split('.').pop();
        const alienName = ALIEN_NAMES[alienKey] || "ALIEN";
        
        player.triggerEvent(`omni:transform_${alienId}`);
        player.runCommand(`playsound mob.endermen.portal @a[r=10]`);
        player.sendMessage(`§a✓ Transformado em ${alienName}§r§a!`);
        player.triggerEvent("omnitrix");
    }
}

// USO DO ITEM
world.afterEvents.itemUse.subscribe((ev) => {
    if (ev.itemStack?.typeId === "omni:menu") {
        const player = ev.source;
        if (player.hasTag("omnitrix")) {
            system.run(async () => {
                player.triggerEvent("omnitrix_opening");
                await OmnitrixManager.openMenu(player);
            });
        }
    }
});

// Mantém o item no inventário
system.runInterval(() => {
    for (const player of world.getAllPlayers()) {  
        if (!player.hasTag("omnitrix")) continue;
        const inventory = player.getComponent("inventory")?.container;
        if (!inventory) continue;
        let hasItem = false;
        for (let i = 0; i < inventory.size; i++) {
            const item = inventory.getItem(i);
            if (item && item.typeId === "omni:menu") {
                hasItem = true;
                break;
            }
        }
        if (!hasItem) {
            player.runCommand(`give @s omni:menu 1 0 {"minecraft:keep_on_death":{}}`);
        }
    }
}, 100);

console.log("§a[OMNITRIX] §7Sistema carregado!");