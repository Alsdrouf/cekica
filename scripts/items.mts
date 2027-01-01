import type { Origin } from "../backend/src/contract.ts";

type Items = {
  /** Le jeu à deviner. */
  answer: string;
  aliases: readonly string[];
  /** La sortie du jeu, ou du premier de la série. */
  year: number;
  origin: Origin;
  /** Le début de toutes les adresses : le wiki du jeu. */
  base: string;
  /** Un objet par ligne : son nom, montré avec la réponse | la suite de l'adresse. */
  list: string;
};

/** Chaque image a été regardée : un objet, sans le nom du jeu dessus. */
export const items: readonly Items[] = [
  {
    answer: "Minecraft",
    year: 2011,
    aliases: [],
    origin: "world",
    base: "https://minecraft.wiki/images/",
    list: `
La pioche en diamant | Diamond_Pickaxe_JE3_BE3.png
La perle de l'Ender | Ender_Pearl_JE3_BE2.png
Le totem d'immortalité | Totem_of_Undying_JE2_BE2.png
Le seau | Bucket_JE2_BE2.png
Les élytres | Elytra_JE2_BE2.png
Le bâton de Blaze | Blaze_Rod_JE1_BE1.png
L'arc | Bow_JE2_BE1.png
Le trident | Trident.png
L'émeraude | Emerald_JE3_BE3.png
La pomme dorée | Golden_Apple_JE2_BE2.png
La TNT | TNT_JE3_BE2.png
L'établi | Crafting_Table_JE4_BE3.png
L'œil de l'Ender | Eye_of_Ender_JE2_BE2.png
La poudre de redstone | Redstone_Dust_JE2_BE2.png
Le coffre | Chest.gif
La poudre d'os | Bone_Meal_JE3_BE3.png
La masse | Mace_JE1_BE1.png`,
  },
  {
    answer: "Terraria",
    year: 2011,
    aliases: [],
    origin: "us",
    base: "https://terraria.wiki.gg/images/",
    list: `
Le Zénith | Zenith.png
La Terra Blade | Terra_Blade.png
Night's Edge | Night%27s_Edge.png
Le miroir magique | Magic_Mirror.png
Le cristal de vie | Life_Crystal.png
L'œil suspect | Suspicious_Looking_Eye.png
Le canon à étoiles | Star_Cannon.png
L'épée courte en cuivre | Copper_Shortsword.png
Le Meowmere | Meowmere.png
Les bottes d'Hermès | Hermes_Boots.png
Le Minishark | Minishark.png
L'étoile filante | Fallen_Star.gif
Le Megashark | Megashark.png
La foreuse volante | Drill_Containment_Unit.png`,
  },
  {
    answer: "Elden Ring",
    year: 2022,
    aliases: [],
    origin: "jp",
    base: "https://eldenring.wiki.gg/images/",
    list: `
La fiole de larmes écarlates | ER_Icon_Tool_Flask_of_Crimson_Tears_1.png
Moonveil | ER_Icon_weapon_Moonveil.png
Rivers of Blood | ER_Icon_weapon_Rivers_of_Blood.png
Le sifflet de Torrent | ER_Icon_Tool_Spectral_Steed_Whistle.png
L'espadon du clair de lune | ERN_Icon_skill_Moonlight_Greatsword.png
Dark Moon Greatsword | ER_Icon_weapon_Dark_Moon_Greatsword.png
La lame blasphématoire | ER_Icon_weapon_Blasphemous_Blade.png
Le pavois de l'Arbre-Monde | thumb/ER_Icon_shield_Erdtree_Greatshield.png/900px-ER_Icon_shield_Erdtree_Greatshield.png
Les cendres de la larme mimétique | ER_Icon_Ash_Mimic_Tear_Ashes.png
La bourse à talismans | ER_Icon_Key_Item_Talisman_Pouch.png
La clé d'épée en pierre | ER_Icon_Key_Item_Stonesword_Key.png
L'uchigatana | ER_Icon_weapon_Uchigatana.png
La larme larvaire | ER_Icon_Key_Item_Larval_Tear.png`,
  },
  {
    answer: "Super Mario",
    year: 1985,
    aliases: ["mario", "super mario bros"],
    origin: "jp",
    base: "https://mario.wiki.gallery/images/",
    list: `
L'étoile de puissance | thumb/d/d6/Captain_toad_powerstar.png/800px-Captain_toad_powerstar.png
Le J.E.T. | 3/30/FLUDD_SMS.png
Cappy | thumb/c/c4/SMO_Art_-_E3_Char4.png/800px-SMO_Art_-_E3_Char4.png
La lune de puissance | 7/73/SMO_Power_Moon_Yellow.png
La super feuille | thumb/c/cd/Super_Leaf_Artwork_-_Super_Mario_3D_World.png/800px-Super_Leaf_Artwork_-_Super_Mario_3D_World.png
La chaussure de Goomba | 3/39/Goomba%27s_Shoe_artwork.png
La fleur de feu | thumb/6/6a/FireFlowerMK8.png/800px-FireFlowerMK8.png
L'interrupteur P | 6/6d/P-Switch_NSMB2.png
La super clochette | thumb/3/3e/Super_Bell_Artwork_-_Super_Mario_3D_World.png/800px-Super_Bell_Artwork_-_Super_Mario_3D_World.png
Le bloc point d'interrogation | thumb/7/7f/Question_Block_-_Nintendo_JP_website.png/800px-Question_Block_-_Nintendo_JP_website.png
Le champignon 1-Up | 4/4a/PN_2024_1-Up_Mushroom_Artwork.png
Le soleil | thumb/b/be/SMS_Shine_Sprite_Artwork.png/800px-SMS_Shine_Sprite_Artwork.png
Le tuyau | 5/55/SMPJ_Pipe_Render.png
La fleur de glace | thumb/d/d0/New_Super_Mario_Bros._U_Deluxe_Ice_Flower.png/800px-New_Super_Mario_Bros._U_Deluxe_Ice_Flower.png
Le fruit éléphant | 0/0a/SMBW_Elephant_Fruit.png
La fleur prodige | c/c9/SMBW_Wonder_Flower.png
La plume | thumb/b/bf/MK8_Deluxe_Art_-_Cape_Feather.png/800px-MK8_Deluxe_Art_-_Cape_Feather.png
La double cerise | thumb/5/59/Double_Cherry_Artwork_-_Super_Mario_3D_World.png/800px-Double_Cherry_Artwork_-_Super_Mario_3D_World.png`,
  },
  {
    answer: "Mario Kart",
    year: 1992,
    aliases: ["mario kart 8", "mario kart wii", "mario kart 64", "mario"],
    origin: "jp",
    base: "https://mario.wiki.gallery/images/",
    list: `
La carapace bleue | 7/7c/MKW_Spiny_Shell_Roulette.png
La carapace rouge | b/b8/MKW_Red_Shell_Roulette.png
L'éclair | thumb/a/ad/LightningBoltMK8.png/800px-LightningBoltMK8.png
La peau de banane | thumb/1/17/BananaDKCR.png/800px-BananaDKCR.png
La fausse boîte à objet | 6/61/MKW_Fake_Item_Box_Artwork.png
La boîte à objet | thumb/2/2f/MKW_Item_Box.png/800px-MKW_Item_Box.png
Le champignon turbo doré | thumb/a/ab/GoldenMushroomSMP.png/800px-GoldenMushroomSMP.png
Le super klaxon | thumb/9/95/SuperHornMK8.png/800px-SuperHornMK8.png
Le méga champignon | thumb/e/e0/Mega_Mushroom_-_MTUS.png/800px-Mega_Mushroom_-_MTUS.png
Le grand 8 | thumb/7/71/Crazy8MK8.png/800px-Crazy8MK8.png
La boîte à pièces | thumb/d/d1/Shiny_Question_Block_Artwork_-_Super_Mario_3D_World.png/800px-Shiny_Question_Block_Artwork_-_Super_Mario_3D_World.png`,
  },
  {
    answer: "Luigi's Mansion",
    year: 2001,
    aliases: [],
    origin: "jp",
    base: "https://mario.wiki.gallery/images/",
    list: `
L'Ectoblast 3000 | 2/20/LM_Poltergust_3000_model.png
L'Ectoblast GL-U | 0/0a/LM3_Poltergust_G-00_artwork.png
La Game Boy Horror | d/d6/LM_Art_Game_Boy_Horror.png
L'Ectoblast 5000 | thumb/3/33/Poltergust_5000_%28alt%29_-_Luigi%27s_Mansion_Dark_Moon.png/800px-Poltergust_5000_%28alt%29_-_Luigi%27s_Mansion_Dark_Moon.png
La lune noire | c/c8/The_Dark_Moon.png`,
  },
  {
    answer: "Donkey Kong Country",
    year: 1994,
    aliases: ["donkey kong"],
    origin: "jp",
    base: "https://mario.wiki.gallery/images/",
    list: `
Le tonneau DK | thumb/4/44/PN_DK_Father%27s_Day_card_DK_Barrel.png/800px-PN_DK_Father%27s_Day_card_DK_Barrel.png
Le tonneau canon | b/b6/Barrel_Cannon_-_Donkey_Kong_Country_Tropical_Freeze.png
La banane dorée | c/c2/Bananastub.jpg
Les lettres KONG | 6/6e/DKCR3D_K.png
Le tonneau fusée | e/e2/DKCRHD_Rocket_Barrel.png
La pièce banane | 7/7b/Banana_Coin_-_Donkey_Kong_Country_Tropical_Freeze.png
Le tonneau d'acier | 3/32/DKC_Steel_Keg.jpg
Le tonneau de TNT | e/ee/TNT_Barrel_DKC_artwork.jpg`,
  },
  {
    answer: "Team Fortress 2",
    year: 2007,
    aliases: ["tf2"],
    origin: "us",
    base: "https://wiki.teamfortress.com/w/images/",
    list: `
Le Sandvich | 9/95/Sandvich.png
Le medigun | 5/53/RED_Medigun.png
La clé à molette | 0/0e/Wrench_IMG.png
La clé Mann Co. | 8/83/Backpack_Mann_Co._Supply_Crate_Key.png
Le Jarate | 3/38/Jarate.png
Le lance-roquettes | 8/84/Rocket_launcher.png
Le Team Captain | 2/2e/Team_Captain.png
Le Bonk! | b/b5/RedBonk.png
La sulfateuse | 4/42/Minigun_IMG.png
La Dead Ringer | e/e2/Dead_Ringer.png
Le métal raffiné | d/d4/Crafting_anvil.png
Le Direct Hit | 9/92/Directhittransparent.png
La barre Dalokohs | 8/85/RED_Dalokohs_Bar.png
Le béret de Bill | e/ee/Bill%27s_Hat.png`,
  },
  {
    answer: "Hades",
    year: 2020,
    aliases: [],
    origin: "us",
    base: "https://hades.wiki.gg/images/",
    list: `
L'épée de Zagreus | CodexPortrait_Sword_Zagreus.png
Le nectar | Icon_Nectar.png
L'ambroisie | Icon_Ambrosia.png
La grenade | Icon_PomOfPower.png
La clé chtonienne | Icon_ChthonicKey.png
Le sang de titan | Icon_TitanBlood.png
Les ténèbres | Icon_Darkness.png`,
  },
  {
    answer: "RuneScape",
    year: 2001,
    aliases: ["old school runescape", "osrs"],
    origin: "world",
    base: "https://oldschool.runescape.wiki/images/",
    list: `
Le fouet abyssal | thumb/Abyssal_whip_detail.png/900px-Abyssal_whip_detail.png
Le cimeterre de dragon | thumb/Dragon_scimitar_detail.png/900px-Dragon_scimitar_detail.png
Le plastron en rune | thumb/Rune_platebody_detail.png/900px-Rune_platebody_detail.png
Le homard | thumb/Lobster_detail.png/900px-Lobster_detail.png
La cape des légendes | Cape_of_Legends_detail.png
L'amulette de gloire | Amulet_of_glory_detail.png
Le bouclier anti-dragon | thumb/Dragonfire_shield_%28uncharged%29_detail.png/900px-Dragonfire_shield_%28uncharged%29_detail.png
L'arc tordu | thumb/Twisted_bow_detail.png/900px-Twisted_bow_detail.png
La cape de feu | thumb/Fire_cape_detail.png/900px-Fire_cape_detail.png
Le chapeau de fête bleu | thumb/Blue_partyhat_detail.png/900px-Blue_partyhat_detail.png
La pioche en bronze | thumb/Bronze_pickaxe_detail.png/900px-Bronze_pickaxe_detail.png`,
  },
  {
    answer: "Don't Starve",
    year: 2013,
    aliases: ["dont starve"],
    origin: "us",
    base: "https://dontstarve.wiki.gg/images/",
    list: `
La hache | Axe.png
Le sac à dos | Backpack.png
La lance | Spear.png
La torche | Torch.png
La machine à science | Science_Machine.png
La marmite | Crock_Pot.png
Le haut-de-forme | Top_Hat.png
Les boulettes | Meatballs.png
Le casque de foot | Football_Helmet.png
La batte jambon | Ham_Bat.png
La pierre thermique | Thermal_Stone.png
L'os œil | Eye_Bone.png
La machine d'alchimie | Alchemy_Engine.png
La pépite | Gold_Nugget.png`,
  },
  {
    answer: "The Binding of Isaac",
    year: 2011,
    aliases: ["binding of isaac", "isaac", "tboi"],
    origin: "us",
    base: "https://bindingofisaacrebirth.wiki.gg/images/",
    list: `
Brimstone | Collectible_Brimstone_icon.png
Le Sacré-Cœur | Collectible_Sacred_Heart_icon.png
Le D6 | Collectible_The_D6_icon.png
Le couteau de maman | Collectible_Mom%27s_Knife_icon.png
Le Dr Fœtus | Collectible_Dr._Fetus_icon.png
Godhead | Collectible_Godhead_icon.png
La Bible | Collectible_The_Bible_icon.png
Le caca | Collectible_The_Poop_icon.png
Le champignon magique | Collectible_Magic_Mushroom_icon.png
Tech X | Collectible_Tech_X_icon.png
Polyphème | Collectible_Polyphemus_icon.png
Le lait de soja | Collectible_Soy_Milk_icon.png
L'auréole | Collectible_The_Halo_icon.png
La culotte de maman | Collectible_Mom%27s_Underwear_icon.png`,
  },
  {
    answer: "Factorio",
    year: 2020,
    aliases: [],
    origin: "world",
    base: "https://wiki.factorio.com/images/",
    list: `
Le tapis roulant | Transport_belt.png
Le bras robotisé | Inserter.png
Le circuit électronique | Electronic_circuit.png
La fiole de science rouge | Automation_science_pack.png
La machine d'assemblage | Assembling_machine_1.png
L'engrenage | Iron_gear_wheel.png
La foreuse | Burner_mining_drill.png
La locomotive | Locomotive.png
La machine à vapeur | Steam_engine.png
Le silo à fusée | Rocket_silo.png
Le four en pierre | Stone_furnace.png
Le réacteur nucléaire | Nuclear_reactor.png`,
  },
  {
    answer: "Satisfactory",
    year: 2024,
    aliases: [],
    origin: "world",
    base: "https://satisfactory.wiki.gg/images/",
    list: `
La plaque de fer renforcée | Reinforced_Iron_Plate.png
Le Xeno-Zapper | Xeno-Zapper.png
La tronçonneuse | Chainsaw.png
Le cadre modulaire lourd | Heavy_Modular_Frame.png
Le jetpack | Jetpack.png
Le rotor | Rotor.png
Les échasses | Blade_Runners.png
La sphère de Mercer | Mercer_Sphere.png
Le Somersloop | Somersloop.png
L'ordinateur | Computer.png
La tyrolienne | Zipline.png`,
  },
  {
    answer: "Dead Cells",
    year: 2018,
    aliases: [],
    origin: "fr",
    base: "https://deadcells.wiki.gg/images/",
    list: `
L'épée rouillée | Rusty_Sword_Icon.png
L'espadon | Broadsword_Icon.png
La lame équilibrée | Balanced_Blade_Icon.png
La dague d'assassin | Assassin%27s_Dagger_Icon.png
Le fouet électrique | Electric_Whip_Icon.png
La batte | Baseball_Bat_Icon.png
Le boomerang | Boomerang_Icon.png
Le Phaser | Phaser_Icon.png
La grenade à fragmentation | Cluster_Grenade_Icon.png
La lance symétrique | Symmetrical_Lance_Icon.png
Le javelot | War_Javelin_Icon.png
Le silex | Flint_Icon.png`,
  },
  {
    answer: "ARK: Survival Evolved",
    year: 2017,
    aliases: ["ark"],
    origin: "us",
    base: "https://ark.wiki.gg/images/",
    list: `
La pioche en pierre | Stone_Pick.png
Les narcoberries | Narcoberry.png
Le fusil Longneck | Longneck_Rifle.png
Les bolas | Bola.png
La flèche tranquillisante | Tranq_Arrow.png
La viande de choix | Raw_Prime_Meat.png
Le cryopode | Cryopod.png
La lance | Spear.png
L'arbalète | Crossbow.png
La pioche en métal | Metal_Pick.png
La carte | Explorer_Notes_The_Island_thumbnail.jpg
Les croquettes | Kibble.png
La selle de rex | Rex_Saddle.png
Les mejoberries | Mejoberry.png`,
  },
  {
    answer: "Fallout",
    year: 1997,
    aliases: ["fallout 3", "fallout 4", "fallout new vegas"],
    origin: "us",
    base: "https://images.fallout.wiki/",
    list: `
La Nuka-Cola | e/ea/Nukacolabottlefullprewar.png
Le Pip-Boy | thumb/3/39/Fo4_Pip-Boy_3000_Mark_IV.png/900px-Fo4_Pip-Boy_3000_Mark_IV.png
Le stimpak | e/e7/Fallout4_Stimpak.png
Le Fat Man | thumb/f/fb/Fallout4_Fat_man.png/900px-Fallout4_Fat_man.png
La figurine Vault Boy | f/f1/FO3_Trophy_Yes_I_Play_with_Dolls.webp
La capsule | 9/92/UI_C_Icon_Cap_S.png
Le fusil laser | thumb/3/3c/Fallout4_laser_pistol.png/900px-Fallout4_laser_pistol.png
Le poing assisté | thumb/b/bb/POWERFIST.png/900px-POWERFIST.png
Le RadAway | e/e8/FO3_RadAway.png
La Nuka-Cola Quantum | 2/22/Dlc04_ls_nukacolabottlequantum1.png
Le noyau de fusion | 2/2f/Fo4_fusion_core.png
L'armure assistée T-60 | 4/4c/FO76_T-60_power_armor.png
La mini bombe nucléaire | b/b2/Mini_nuke.png
Le Jet | 4/4d/Fallout4_Jet.png
Le Rad-X | d/de/Rad-XTactics.png`,
  },
  {
    answer: "PUBG",
    year: 2017,
    aliases: ["playerunknown's battlegrounds"],
    origin: "world",
    base: "https://pubg.wiki.gg/images/",
    list: `
La poêle | Icon_weapon_Pan.png
La boisson énergisante | Icon_Boost_EnergyDrink-New.png
La trousse de soins | FirstAidKit.png
L'AWM | Icon_weapon_AWM.png
Le Kar98k | Icon_weapon_Kar98k.png
La Groza | Icon_weapon_Groza.png
La tenue ghillie | Icon_equipment_Ghillie_01.png
La seringue d'adrénaline | Icon_Boost_AdrenalineSyringe.png
Le casque niveau 3 | SpetsnazHelmet_3D.png
Les antidouleurs | Icon_Boost_PainKiller.png
L'arbalète | Icon_weapon_Crossbow.png`,
  },
  {
    answer: "Palworld",
    year: 2024,
    aliases: [],
    origin: "jp",
    base: "https://palworld.wiki.gg/images/",
    list: `
La Sphère Pal | Pal_Sphere_icon.png
Le fragment de paldium | Paldium_Fragment_icon.png
La Sphère légendaire | Legendary_Sphere_icon.png
La Méga Sphère | Mega_Sphere_icon.png
Le gâteau | Cake_icon.png
Les baies | Red_Berries_icon.png
Le lance-roquettes | Rocket_Launcher_icon.png
Les fluides de Pal | Aquatic_Pal_Fluids_icon.png
Les pièces de civilisation ancienne | Ancient_Civilization_Parts_icon.png
Le planeur | Giga_Glider_icon.png
Le hachoir | Meat_Cleaver_icon.png
Le grappin | Grappling_Gun_icon.png`,
  },
  {
    answer: "Enter the Gungeon",
    year: 2016,
    aliases: ["gungeon"],
    origin: "us",
    base: "https://enterthegungeon.wiki.gg/images/",
    list: `
Le Bullet | Bullet_%28Gun%29.png
Le canon de fortune | Makeshift_Cannon.png
La fourmi | Gungeon_Ant.png
La corne de licorne | Unicorn_Horn.png
La boîte aux lettres | Mailbox.png
Le canon à t-shirts | T-Shirt_Cannon.png
Le tonneau à poissons | Barrel.png
Le lance-missiles Yari | Yari_Launcher.png
Le BSG | BSG.png
La banane | Banana.png
Le Rube-Adyne | RUBE-ADYNE_MK.II.png
La cartouche à blanc | Blank.png
L'appareil photo | Camera.png`,
  },
  {
    answer: "Risk of Rain 2",
    year: 2020,
    aliases: ["risk of rain"],
    origin: "us",
    base: "https://riskofrain2.wiki.gg/images/",
    list: `
La seringue du soldat | Soldier%27s_Syringe.png
Les lunettes | Lens-Maker%27s_Glasses.png
Le ukulélé | Ukulele.png
L'ours en peluche | Tougher_Times.png
Le sabot de chèvre | Paul%27s_Goat_Hoof.png
La plume | Hopoo_Feather.png
Le trèfle à 57 feuilles | 57_Leaf_Clover.png
L'essence | Gasoline.png
Le pied-de-biche | Crowbar.png
Le verre façonné | Shaped_Glass.png
Le champignon | Bustling_Fungus.png
Le meilleur ami de Dio | Dio%27s_Best_Friend.png
Le missile ATG | AtG_Missile_Mk._1.png`,
  },
  {
    answer: "Animal Crossing",
    year: 2001,
    aliases: ["animal crossing new horizons"],
    origin: "jp",
    base: "https://dodo.ac/np/images/",
    list: `
Les clochettes | f/fe/Bell_Bag_PG_Sprite.png
Le filet | 9/90/Net_%28Red%29_NH_Icon.png
La pelle | 6/63/Shovel_%28Red%29_NH_Icon.png
Le lance-pierre | e/ed/Slingshot_%28Red%29_NH_Icon.png
Le navet | 2/2e/Turnips_NH_Icon.png
Le gyroïde | 3/30/Gyroid_PG.png
Le fossile | 1/1c/Fossil_CF_Model.png
Le NookPhone | d/d2/NookPhone_NH_Model.png
La graine piège | b/b9/Pitfall_Seed_NH_Icon.png
L'arrosoir | c/c6/Watering_Can_%28Blue%29_NH_Icon.png
La canne à pêche | a/a1/Fishing_Rod_%28Blue%29_NH_Icon.png
La couronne royale | c/cf/Royal_Crown_NH_Icon.png
La feuille | 1/15/Leaf_HHD_Icon.png
La hache dorée | e/ec/Golden_Axe_NH_Icon.png
La pièce rouillée | b/bb/Rusted_Part_NH_Icon.png
Le coupon Nook Miles | f/f5/Nook_Miles_Ticket_NH_Icon.png`,
  },
  {
    answer: "Splatoon",
    year: 2015,
    aliases: ["splatoon 2", "splatoon 3"],
    origin: "jp",
    base: "https://cdn.wikimg.net/en/splatoonwiki/images/",
    list: `
Le liquidateur | b/b4/S_Weapon_Main_Splattershot.png
Le rouleau | 7/75/S_Weapon_Main_Splat_Roller.png
Le Splat Charger | 8/8a/S_Weapon_Main_Splat_Charger.png
La bombe splash | f/fb/S_Weapon_Sub_Splat_Bomb.png
L'épinceau | 5/5a/S_Weapon_Main_Inkbrush.png
Le Slosher | b/b3/S_Weapon_Main_Slosher.png
Les Splat Dualies | d/de/S2_Weapon_Main_Splat_Dualies.png
Le Tri-Stringer | 4/49/S3_Weapon_Main_Tri-Stringer.png
Le Heavy Splatling | 3/3a/Heavy_Splatling_HQ.png
Le para-encre | 6/69/S2_Weapon_Main_Splat_Brella.png
L'œuf doré | d/d9/SR_Golden_Eggs_render.png
La bombe curling | 2/29/S2_Weapon_Sub_Curling_Bomb.png`,
  },
  {
    answer: "Pikmin",
    year: 2001,
    aliases: ["pikmin 4"],
    origin: "jp",
    base: "https://pikmin.wiki.gallery/images/",
    list: `
L'Oignon | b/b1/Onion_P4_icon.png
Le Dolphin | d/d7/P1_S.S._Dolphin_artwork.png
Le nectar | thumb/0/0b/Pikmin_drink_Nectar_P1.png/800px-Pikmin_drink_Nectar_P1.png
La pastille | 2/29/Red_5_pellet.png
Le spray ultra-épicé | e/ee/Ultra-Spicy_Spray_P4_icon.png
La bombe caillou | 4/48/Bombrock.png
La pile | e/ed/Nintendo_Switch_Courage_Reactor.png
Le Drake | d/da/Drake.png
Le KopPad | 3/3f/KoppadArtwork.png
Les fleurs Candypop | 5/53/Candypop_Buds_P1_art.png
Le moteur principal | 6/6e/P1_Main_Engine_artwork.png`,
  },
  {
    answer: "Kirby",
    year: 1992,
    aliases: [],
    origin: "jp",
    base: "https://cdn.wikirby.com/",
    list: `
L'étoile de Kirby | thumb/8/87/KPR_Warp_Star_artwork.png/900px-KPR_Warp_Star_artwork.png
La maxi tomate | e/e6/KRtDLD_Maxim_Tomato_artwork.png
La baguette étoile | 1/17/SSBU_Star_Rod.png
L'armure Robobot | thumb/d/d1/KPR_Robobot_artwork.png/900px-KPR_Robobot_artwork.png
Le bloc étoile | thumb/b/b1/KPR_Star_Block_artwork.png/900px-KPR_Star_Block_artwork.png
Le bonbon d'invincibilité | 8/85/KDB_Invincible_Candy_artwork.png
La boisson | c/ca/KRtDLD_Energy_Drink_artwork.png
Le Dragoon | 6/65/KARs_Dragoon.png
L'Hydra | b/ba/KARs_Hydra.png
L'étoile à points | a/ae/Point_Star.png
Le Halberd | c/c5/KPR_Halberd_model.png
Le Lor Starcutter | thumb/f/f0/KRtDLD_Lor_Starcutter_artwork.png/900px-KRtDLD_Lor_Starcutter_artwork.png`,
  },
  {
    answer: "Metroid",
    year: 1986,
    aliases: ["metroid prime", "metroid dread", "super metroid"],
    origin: "jp",
    base: "https://cdn.wikimg.net/en/metroidwiki/images/",
    list: `
La boule morphing | 6/60/Spider_Ball_mp1_Artwork.png
La réserve d'énergie | 4/40/Energy_Tank_%28Echoes%29.png
La combinaison Varia | thumb/e/ec/Samus_mp3_Artwork_2.png/900px-Samus_mp3_Artwork_2.png
La bombe de puissance | 5/56/Power_Bomb_%28Echoes%29.png
L'attaque en vrille | a/aa/Screw_Attack_Artwork_01.png
Les bottes spatiales | 4/45/Space_Jump_Boots_%28Echoes%29.png
Le viseur scan | 1/19/Scan_Visor_%28Echoes%29.png
La combinaison Gravité | 5/5e/Samus_zm_Artwork_4.png
La statue Chozo | thumb/f/f8/Chozo_Statue_m2_Artwork.jpg/900px-Chozo_Statue_m2_Artwork.jpg
Le canon | c/c4/ArmCannon.png
Le vaisseau de Samus | 7/7b/Gunship_MPH_Official_Art.png
La réserve de missiles | thumb/4/43/Missile_Expansion.png/900px-Missile_Expansion.png
La combinaison de puissance | 8/82/Power_Suit_zm_Artwork.png
Un Métroïde | 8/88/Metroid.png`,
  },
  {
    answer: "Fire Emblem",
    year: 1990,
    aliases: ["fire emblem three houses"],
    origin: "jp",
    base: "https://cdn.fireemblemwiki.org/",
    list: `
Falchion | 5/58/FEMN_Falchion.png
La vulnéraire | a/ad/FE776_Vulnerary.png
La lance d'argent | 4/4b/FEMN_Silver_Lance_01.png
Ragnell | 7/74/FEPR_Ragnell_concept.png
L'épée du Créateur | d/d6/FEWATH_Sword_of_the_Creator.png
Binding Blade | 9/9d/FEFT_Binding_Blade.png
Killing Edge | 9/93/FE776_Killing_Edge.png
Le bâton de soin | 2/2b/FESK_Heal.png
Areadbhar | 9/95/FETH_Areadbhar.png
Aymr | 2/2a/FEWATH_Aymr.png
Failnaught | 1/1d/FETH_Failnaught.png`,
  },
  {
    answer: "The Legend of Zelda",
    year: 1986,
    aliases: ["zelda"],
    origin: "jp",
    base: "https://ssb.wiki.gallery/images/",
    list: `
L'épée de légende | 0/02/Master_Sword_Trophy.png
La Triforce | thumb/e/e6/Triforce.png/800px-Triforce.png
La fée en bouteille | 1/15/Bottled_Fairy_-_Twilight_Princess.png
L'ocarina du temps | d/d9/Ocarina_of_Time_Trophy.png
L'arc du héros | a/a4/Hero%27s_Bow_Brawl.png
Le boomerang tornade | d/d8/TPHD_Gale_Boomerang_Artwork.png
Le masque de Majora | thumb/a/a2/Majora%27s_Mask_MM3D.png/800px-Majora%27s_Mask_MM3D.png
Le missile teigneux | e/ea/Bombchu2.png
Le réceptacle de cœur | 8/82/Heart_Container_Skyward_Sword.png
La bombe à distance | d/d9/RemoteBombOrigin.png
Le grappin | 1/18/TWW_Hookshot_Model.png`,
  },
  {
    answer: "Super Smash Bros.",
    year: 1999,
    aliases: ["smash bros", "smash", "super smash bros ultimate"],
    origin: "jp",
    base: "https://ssb.wiki.gallery/images/",
    list: `
La balle Smash | a/a2/SSBU_spirit_Smash_Ball.png
Le trophée aide | f/f7/SSBU_Assist_Figure.png
La batte de baseball | f/f9/SSBUHomeRunBat.png
Le pistolet laser | 8/89/SSBURayGun.png
Le sabre laser | a/ac/SSBUBeamSword.png
La cotillon ball | 9/9b/PartyBallSSBU.png
La fausse balle Smash | 9/93/Fakesmashball.png
Le Super Scope | a/a3/SSBUSuperScope.png`,
  },
  {
    answer: "World of Warcraft",
    year: 2004,
    aliases: ["warcraft", "wow"],
    origin: "us",
    base: "https://warcraft.wiki.gg/images/",
    list: `
La pierre de foyer | Hearthstone_TCG.jpg
Deuillegivre | thumb/Frostmourne_Premium_Replica.png/900px-Frostmourne_Premium_Replica.png
Porte-Cendres | Ashbringer_TCG.jpg
Thunderfury | thumb/Thunderfury%2C_Blessed_Blade_of_the_Windseeker_TCG.jpg/900px-Thunderfury%2C_Blessed_Blade_of_the_Windseeker_TCG.jpg
Les glaives d'Azzinoth | Warglaive_of_azzinoth.jpg
Sulfuras | Sulfuras%2C_Hand_of_Ragnaros.jpg
Les rênes d'Invincible | Invincible_mount.jpg
Deuillelombre | thumb/Shadowmourne_TCG.jpg/900px-Shadowmourne_TCG.jpg
Le marteau Doomhammer | Doomhammer_TCG.jpg
L'étoffe de lin | Inv_fabric_linen_01.png
Hurlesang | GorehowlModel.jpg`,
  },
  {
    answer: "Portal",
    year: 2007,
    aliases: ["portal 2"],
    origin: "us",
    base: "https://i1.theportalwiki.net/img/",
    list: `
Le cube de stockage | d/d6/Weighted_Storage_Cube_Receptacle.png
Le cube de voyage | 5/55/Companion_Cube_Icon.jpg
Le gâteau | f/f0/Cake.png
La pile patate | 8/8d/Portal_2_Potato_Viewmodel.png
Le gros bouton | e/e8/Portal_2_Heavy_Duty_Super-Colliding_Super_Button_active.png`,
  },
  {
    answer: "Kingdom Hearts",
    year: 2002,
    aliases: [],
    origin: "jp",
    base: "https://kh.wiki.gallery/images/",
    list: `
La Chaîne Royale | 3/30/Kingdom_Key_KH.png
Tendre Promesse | a/a1/Oathkeeper_KH.png
Souvenir Perdu | 1/1d/Oblivion_KH.png
L'arme Ultima | 8/88/Ultima_Weapon_KHII.png
Le vaisseau Gummi | 8/80/GummiShip.png
Le fruit Paopu | 6/63/Paopu_Fruit.png
Chemin de l'Aube | 8/87/Way_to_the_Dawn_KHII.png
Le porte-bonheur étoile | 5/5a/Wayfinder_%28Art%29.png
La glace à l'eau de mer | d/d8/Ice_Cream_KHII.png
La Chaîne Royale D | d/d4/Kingdom_Key_D_KH.png`,
  },
  {
    answer: "Dragon Quest",
    year: 1986,
    aliases: ["dragon quest xi"],
    origin: "jp",
    base: "https://dragon-quest.org/w/images/",
    list: `
L'herbe médicinale | 0/08/DQIV_DS_Medicinal_Herb.png
L'aile de chimère | 1/10/Chimaera_wing.png
L'épée d'Erdrick | 7/73/DQVIII_Erdricks_sword.jpg
L'épée du roi métal | thumb/b/b7/Metal_king_sword_VII_artwork.png/900px-Metal_king_sword_VII_artwork.png
La mini-médaille | 2/26/DQVIII_Mini_Medal.png
La feuille d'Yggdrasil | 1/11/Yggdrasil_leaf_artwork_DQVII_PSX.jpg
La couronne | 2/29/DQVIIISlimeCrown.png
L'épée de cuivre | 2/27/Copper_Sword.png
Le bâton de cyprès | e/e7/Cypress_stick.png`,
  },
  {
    answer: "Vampire Survivors",
    year: 2022,
    aliases: [],
    origin: "world",
    base: "https://vampire.survivors.wiki/images/",
    list: `
Le fouet | Sprite-Whip.png
L'ail | Sprite-Garlic.png
La Bible | Sprite-King_Bible.png
La baguette magique | Sprite-Magic_Wand.png
L'eau bénite | Sprite-Santa_Water.png
La larme de sang | Sprite-Bloody_Tear.png
Le trèfle | Sprite-Clover.png
Le tome vide | Sprite-Empty_Tome.png
Le cœur creux | Sprite-Hollow_Heart.png
Le pentagramme | Sprite-Pentagram.png
Le Runetracer | Sprite-Runetracer.png
Les épinards | Sprite-Spinach.png
Le rosaire | Icon-Rosary.png`,
  },
  {
    answer: "Slay the Spire",
    year: 2019,
    aliases: [],
    origin: "us",
    base: "https://slaythespire.wiki.gg/images/",
    list: `
Le sang brûlant | BurningBlood.png
L'œil de Snecko | SneckoEye.png
La branche morte | DeadBranch.png
La clé maudite | CursedKey.png
Le shuriken | Shuriken.png
La glace | IceCream.png
La queue de lézard | LizardTail.png
Le petit coffre | TinyChest.png
Le noyau fêlé | CrackedCore.png
Le Vajra | Vajra.png`,
  },
  {
    answer: "Deep Rock Galactic",
    year: 2020,
    aliases: [],
    origin: "world",
    base: "https://deeprockgalactic.wiki.gg/images/",
    list: `
Le lance-tyrolienne | thumb/GearGraphic_ZiplinePistol.png/900px-GearGraphic_ZiplinePistol.png
La mule | Molly_05.png
Le sucre rouge | Red_sugar_icon.png
La nitra | Nitra_icon.png
Le pistolet à plateformes | thumb/GearGraphic_PlatformGun.png/900px-GearGraphic_PlatformGun.png
Les foreuses | thumb/GearGraphic_Drills.png/900px-GearGraphic_Drills.png
Le pistolet à fusées | thumb/GearGraphic_FlareGun.png/900px-GearGraphic_FlareGun.png
La sulfateuse | thumb/GearGraphic_GatlingGun.png/900px-GearGraphic_GatlingGun.png
La bière | Oily_oaf_brew_label.png
La charge explosive | Green_satchel_charge.png
L'or | Gold_icon.png`,
  },
  {
    answer: "Sea of Thieves",
    year: 2018,
    aliases: [],
    origin: "us",
    base: "https://seaofthieves.wiki.gg/images/",
    list: `
Le coffre du capitaine | thumb/Captain%27s_Chest.png/900px-Captain%27s_Chest.png
Le coffre des larmes | thumb/Chest_of_Sorrow.png/900px-Chest_of_Sorrow.png
Le coffre aux mille grogs | thumb/Chest_of_a_Thousand_Grogs.png/900px-Chest_of_a_Thousand_Grogs.png
La chope | Tankard.png
Le sabre | Cutlass.png
La boussole | Compass.png
L'Eye of Reach | Eye_of_Reach.png
Le baril de poudre | Stronghold_Gunpowder_Barrel.png
Le coffre des légendes | thumb/Chest_of_Legends.png/900px-Chest_of_Legends.png
La lanterne | Lantern.png
Le seau | Bucket.png
La vielle à roue | Hurdy-Gurdy.png
Le coffre du Faucheur | thumb/Reaper%27s_Chest.png/900px-Reaper%27s_Chest.png`,
  },
  {
    answer: "Halo",
    year: 2001,
    aliases: ["halo infinite", "halo 3"],
    origin: "us",
    base: "https://halo.wiki.gallery/images/",
    list: `
Le Needler | 6/6f/Needler-HaloCE.png
Le Warthog | thumb/a/a8/H3-TurretlessWarthog.png/800px-H3-TurretlessWarthog.png
Le marteau antigravité | c/c6/HW_Thrallslayer_2.jpg
La grenade plasma | thumb/e/e6/HINF_PlasmaGrenade_Cutout.png/800px-HINF_PlasmaGrenade_Cutout.png
Le fusil à pompe | 9/9f/M90_Shotgun.png
Le Scorpion | 8/85/HINF_Scorpion_Render.png
L'épée à énergie | d/de/Sword.jpg
Le fusil de combat | thumb/3/37/H2A_-_Battle_rifle.png/800px-H2A_-_Battle_rifle.png
Le casque du Master Chief | thumb/2/2a/HI_E318_Helmet_Render.png/800px-HI_E318_Helmet_Render.png`,
  },
  {
    answer: "Plants vs. Zombies",
    year: 2009,
    aliases: ["plantes contre zombies", "pvz"],
    origin: "us",
    base: "https://plantsvszombies.wiki.gg/images/",
    list: `
Le pistopois | PvZ_Walls360_Peashooter_II.png
La noix | Whirlwind-Nut3.png
La bombe cerise | Cherry_Bomb2.png
La tondeuse | Lawn_Mower.png
Le soleil | Sun_PvZ2.png
La patate mine | Primal_Potato_Mine2.png
Le croqueur | ChomperGW2_HD.png
La pelle | Shovel.jpg
Le taco | Dave%27s_Taco.png
Le jardin zen | Zen_Garden.png`,
  },
  {
    answer: "Dead by Daylight",
    year: 2016,
    aliases: ["dbd"],
    origin: "world",
    base: "https://deadbydaylight.wiki.gg/images/",
    list: `
La trousse de soins | IconItems_firstAidKit.png
La lampe torche | IconItems_flashlight.png
La boîte à outils | IconItems_toolbox.png
La clé squelette | IconItems_skeletonKey.png
Les serpentins sanglants | IconFavors_bloodyPartyStreamers.png
La boîte à outils spacieuse | IconItems_commodiousToolbox.png
La clé cassée | IconItems_brokenKey.png
La carte | IconItems_map.png
La trousse du garde | IconItems_rangerMedKit.png
Les pétards | IconItems_chineseFirecracker.png
Le memento mori | IconFavors_ivoryMementoMori.png`,
  },
  {
    answer: "Warframe",
    year: 2013,
    aliases: [],
    origin: "world",
    base: "https://wiki.warframe.com/images/",
    list: `
Le Braton | Braton.png
Le Skana | Skana.png
La Forma | Forma.png
Le réacteur Orokin | OrokinReactor.png
Le Lex | Lex.png
L'Ignis | Ignis.png
Le Glaive | Glaive.png
L'arc Paris | Paris.png
La sculpture Ayatan | thumb/Ayatan_Treasures.png/900px-Ayatan_Treasures.png
Le Boltor | Boltor.png
L'Orthos | Orthos.png`,
  },
  {
    answer: "Balatro",
    year: 2024,
    aliases: [],
    origin: "world",
    base: "https://balatrowiki.org/images/",
    list: `
Le Joker | Joker.png
Le plan | Blueprint.png
Gros Michel | Gros_Michel.png
Cavendish | Cavendish.png
Le Joker doré | Golden_Joker.png
Le Mat | The_Fool.png
Le trou noir | Black_Hole.png
L'œuf | Egg.png
La glace | Ice_Cream.png
La carte de crédit | Credit_Card.png
Perkeo | Perkeo.png
Le Baron | Baron.png
Le pop-corn | Popcorn.png
L'âme | The_Soul.png`,
  },
  {
    answer: "Grounded",
    year: 2022,
    aliases: [],
    origin: "us",
    base: "https://grounded.wiki.gg/images/",
    list: `
La hache galet | Pebblet_Axe.png
La lame de larve | Larva_Blade.png
Le marteau insecte | Insect_Hammer.png
La gourde | Canteen.png
Le casque coccinelle | Ladybug_Faceplate.png
L'aigrette de pissenlit | Dandelion_Tuft.png
La pelle en gland | Acorn_Shovel.png
L'arc de brindille | Sprig_Bow.png`,
  },
  {
    answer: "Darkest Dungeon",
    year: 2016,
    aliases: [],
    origin: "us",
    base: "https://darkestdungeon.wiki.gg/images/",
    list: `
La torche | Torch.png
La pelle | Shovel.png
Le bandage | Bandage.png
L'antivenin | Antivenom.png
L'eau bénite | Holy_Water.png
Les herbes | Medicinal_Herbs.png
La clé | Skeleton_Key.png
Le bois | Firewood.png
Le laudanum | Laudanum.png
Le buste | Bust.png`,
  },
  {
    answer: "GTA",
    year: 1997,
    aliases: ["grand theft auto", "gta v", "gta san andreas"],
    origin: "us",
    base: "https://gtwfilesie.grandtheftwiki.com/",
    list: `
Le jetpack | Jetpack-GTASA.jpg
Le minigun | Minigun-GTALCS.jpg
L'Infernus | Infernus-GTAIII-front.jpg
La Banshee | Banshee-GTAIII-front.jpg
La Cheetah | Cheetah-GTAIII-front.jpg
Le Rhino | Rhino-GTAVC-front.jpg
L'Hydra | Hydra-GTASA-inflight.jpg
Le katana | Katana-GTAVC.png
Le Faggio | Faggio-GTAVC-ride-front.jpg
Le cocktail Molotov | MolotovCocktail-GTAIV.png
La Comet | Comet-GTAVC-front.jpg`,
  },
  {
    answer: "RimWorld",
    year: 2018,
    aliases: [],
    origin: "world",
    base: "https://rimworldwiki.com/images/",
    list: `
Le repas de survie | e/ef/Packaged_survival_meal_a.png
Le composant | 4/40/Component.png
Le fusil à charge | c/c2/Charge_rifle.png
Le médicament brillant | c/c6/Glitterworld_medicine.png
La corne de thrumbo | 0/0c/Thrumbo_horn.png
Le fusil à verrou | 0/02/Bolt-action_rifle.png
L'acier | c/c9/Steel.png
Le médicament | 7/79/Medicine_industrial_a.png
Le joint | e/e1/Joint_a.png
L'établi de recherche | d/d3/ResearchBench.png
Le casque de marine | b/b6/PoweredArmorHelmet.png
Le jus de combat | d/dd/Gojuice_a.png
La bière | e/e2/Beer_a.png
Le chapeau de cowboy | 2/2e/Cowboy_hat.png`,
  },
  {
    answer: "Path of Exile",
    year: 2013,
    aliases: ["poe"],
    origin: "world",
    base: "https://www.poewiki.net/images/",
    list: `
L'orbe exalté | 2/26/Exalted_Orb_inventory_icon.png
L'orbe du chaos | 9/9c/Chaos_Orb_inventory_icon.png
Le miroir de Kalandra | 9/9c/Mirror_of_Kalandra_inventory_icon.png
La ceinture Headhunter | e/ee/Headhunter_inventory_icon.png
Le parchemin de sagesse | b/b6/Scroll_of_Wisdom_inventory_icon.png
L'orbe d'alchimie | 9/9f/Orb_of_Alchemy_inventory_icon.png
L'orbe divin | 5/58/Divine_Orb_inventory_icon.png
Le chapeau Goldrim | 5/58/Goldrim_inventory_icon.png
La tunique Tabula Rasa | 8/8c/Tabula_Rasa_inventory_icon.png`,
  },
  {
    answer: "Astroneer",
    year: 2019,
    aliases: [],
    origin: "us",
    base: "https://astroneer.wiki.gg/images/",
    list: `
L'oxygénateur | Oxygenator.png
La dynamite | Dynamite_T.png
Le tracteur | Tractor.png
La résine | Nugget_Resin.png
La petite imprimante | Small_Printer.png
Le composé | Nugget_Compound.png
Les câbles d'oxygène | Tethers.png
Le jetpack | Hydrazine_Jet_Pack.png
La chambre de recherche | Research_Chamber.png
Le buggy | Buggy.png
Le grand rover | Large_Rover.png
L'abri | Field_Shelter.png`,
  },
  {
    answer: "Unturned",
    year: 2017,
    aliases: [],
    origin: "world",
    base: "https://unturned.wiki.gg/images/",
    list: `
L'Eaglefire | thumb/Eaglefire_4.png/900px-Eaglefire_4.png
Le Maplestrike | thumb/Maplestrike_363.png/900px-Maplestrike_363.png
Le Timberwolf | thumb/Timberwolf_18.png/900px-Timberwolf_18.png
Le katana | Katana_1036.png
La trousse de soins | Medkit_15.png
Les haricots en boîte | Canned_Beans_13.png
L'Alicepack | Alicepack_253.png
La tronçonneuse | thumb/Chainsaw_490.png/900px-Chainsaw_490.png
Le Zubeknakov | thumb/Zubeknakov_122.png/900px-Zubeknakov_122.png
Le Grizzly | thumb/Grizzly_297.png/900px-Grizzly_297.png`,
  },
  {
    answer: "7 Days to Die",
    year: 2024,
    aliases: ["7dtd", "7 days"],
    origin: "us",
    base: "https://7daystodie.wiki.gg/images/",
    list: `
La hache en pierre | StoneAxe.png
L'arc primitif | PrimitiveBow.png
Le gourdin | WoodenClub.png
La foreuse | Auger.png
La tronçonneuse | Chainsaw.png
La minimoto | Minibike.png
Le gyrocoptère | GyrocopterPlaceable.png
La hache de pompier | Fireaxe.png
Le pistolet | Pistol.png
Le cocktail Molotov | MolotovCocktail.png
Le ruban adhésif | DuctTape.png`,
  },
  {
    answer: "Cuphead",
    year: 2017,
    aliases: [],
    origin: "us",
    base: "https://cuphead.wiki.gg/images/",
    list: `
Le tir dispersé | Spread.png
Le tir chercheur | Chaser.png
Le tir en cloche | Lobber.png
Le tir chargé | Charge.png
Le tir boomerang | Roundabout.png
Le cœur | Heart.png
La bombe fumigène | Smoke_Bomb.png
Le café | Coffee.png
Le sucre P | P_Sugar.png
La pierre à aiguiser | Whetstone.png`,
  },
  {
    answer: "Pokémon",
    year: 1996,
    aliases: ["pokemon", "pokemon rouge", "pokemon bleu"],
    origin: "jp",
    base: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/",
    list: `
La Poké Ball | poke-ball.png
La Master Ball | master-ball.png
Le Super Bonbon | rare-candy.png
La Potion | potion.png
La Super Ball | great-ball.png
L'Hyper Ball | ultra-ball.png
La Pierre Foudre | thunder-stone.png
La Pierre Feu | fire-stone.png
Les Restes | leftovers.png
La Poké Flûte | poke-flute.png
La Pierre Stase | everstone.png
Le Multi Exp | exp-share.png
La Baie Oran | oran-berry.png
Le Cherch'Objet | dowsing-machine.png
L'Honor Ball | premier-ball.png
La Bicyclette | bicycle.png
La Canne | old-rod.png
Le Rappel Max | max-revive.png
La Corde Sortie | escape-rope.png
La Carte | town-map.png`,
  },
  {
    answer: "ARC Raiders",
    year: 2025,
    aliases: ["arc raider"],
    origin: "world",
    base: "https://arcraiders.wiki/w/images/",
    list: `
Les explosifs bruts | f/fc/Crude_Explosives.png
Le collier pour chien | c/c5/Dog_Collar.png
Le réveil | 9/95/Alarm_Clock.png
Les modules Exodus | 1/1b/Exodus_Modules.png
La pompe à vélo | f/fa/Bicycle_Pump.png
Le chandelier | 5/58/Candle_Holder.png
Le ballon dégonflé | 7/7c/Deflated_Football.png
Le masque à gaz | b/ba/Expired_Respirator.png
Le compteur Geiger | 3/37/Geiger_Counter.png
La lampe de bureau | 2/2a/Desk_Lamp.png
L'assiette de luxe | 6/67/Fancy_Plate.png
L'accélérateur magnétique | 5/5e/Magnetic_Accelerator.png
La télé portable | 5/5f/Portable_TV.png
La cuillère à glace | c/c9/Ice_Cream_Scooper.png
Le morceau de masque | 7/77/Mask_Fragment.png
La lanterne de chemin de fer | 8/85/Railway_Lantern.png
Le grille-pain | 5/50/Toaster.png
L'accordéon abîmé | a/a6/Ruined_Accordion.png
Le propulseur de fusée | 8/8a/Rocket_Thruster.png
L'Anvil | 8/86/Anvil_I.png
Le Bobcat | 1/19/Bobcat_I.png
Le Dolabra | b/bc/Dolabra.png
Le Hullcracker | 7/76/Hullcracker_III.png
Le Kettle | 5/5b/Kettle_III.png
L'Equalizer | 9/96/Equalizer.png
Le Stitcher | 6/65/Stitcher_I.png
L'ARC Hornet | f/f7/ARC_Hornet.png
L'ARC Tick | 1/17/ARC_Tick.png
L'ARC Bastion | 4/47/ARC_Bastion.png
L'ARC Pop | 2/26/Pop_Codex.png
L'ARC Rocketeer | 7/73/ARC_Rocketeer_Codex.png
L'ARC Comet | c/cc/ARC_Comet.png
L'ARC Wasp | f/fe/Wasp_Codex.png
L'ARC Sentinel | f/f1/ARC_Sentinel.png
L'ARC Snitch | c/c6/ARC_Snitch.png
`,
  },
  {
    answer: "Helldivers 2",
    year: 2024,
    aliases: ["helldivers"],
    origin: "world",
    base: "https://helldivers.wiki.gg/images/",
    list: `
Le Charger | Charger_Enemy_Icon.png?4bde89
Le Hunter | Hunter.png?6f1eba
Le Bile Titan | Bile_Titain.png?e32bc0
Le Nursing Spewer | Nursing_Spewer_Enemy_Icon.png?7bdfd2
La tourelle à canon | Cannon_Turret_Enemy_Icon.png?480471
Le char Annihilator | Annihilator_Tank_Enemy_Icon.png?204a8a
Le char Barrager | Barrager_Tank_Enemy_Icon.png?6ec3b6
Le Brawler | Brawler_Enemy_Icon.png?31601a
Le Heavy Devastator | Heavy_Devastator_Enemy_Icon.png?42884c
Le Hulk Bruiser | Hulk_Bruiser_Enemy_Icon.png?519048
Le Fleshmob | Fleshmob_Enemy_Icon.png?886d74
Le Crescent Overseer | Crescent_Overseer_Enemy_Icon.png?7e455c
Le Stalker | Stalker.png?e354ef
Le Liberator | AR-23_Liberator_Primary_Render.png?97e7bb
L'arbalète explosive | CB-9_Exploding_Crossbow_Primary_Render.png?1aa01f
Le Breaker incendiaire | SG-225IE_Breaker_Incendiary_Primary_Render.png?29206c
Le Sickle | LAS-16_Sickle_Primary_Render.png?43d245
Le Dominator | JAR-5_Dominator_Primary_Render.png?81a672
`,
  },
  {
    answer: "PEAK",
    year: 2025,
    aliases: [],
    origin: "world",
    base: "https://peak.wiki.gg/images/",
    list: `
Le plateau-repas de l'avion | Airline_Food.png?baccc3
L'antidote | Antidote.png?7cd9b6
L'anti-corde | Anti-Rope_Spool.png?ae4d5d
Le canon à anti-corde | Anti-Rope_Cannon.png?1fa9f9
Le sac à dos | Backpack.png?b13c12
La sucette géante | Big_Lollipop.png?97daef
Bing Bong | Bing_Bong.png?8399a8
Les jumelles | Binoculars.png?76235a
La berrynane bleue | Blue_Berrynana.png?813586
Le clairon de l'amitié | Bugle_of_Friendship.png?ae33da
Le lance-chaîne | Chain_Launcher.png?92cf35
Le remède universel | Cure-All.png?de867e
Le crâne maudit | Cursed_Skull.png?dc177a
L'idole ancienne | Ancient_Idol.png?1c4040
Le poulet cuit | Cooked_Bird.png?ea44a3
La boisson énergisante | Energy_Drink.png?c20300
La lanterne féerique | Faerie_Lantern.png?3526b7
Le marshmallow | Marshmallow.png?5acb08
La boîte à goûter de Pandore | Pandora%27s_Lunchbox.png?9bde37
La boussole du pirate | Pirate%27s_Compass.png?d9a249
Le piton | Piton.png?807a62
Le réchaud | Portable_Stove.png?6bc76d
Le lance-corde | Rope_Cannon.png?300b84
Les cookies des scouts | Scout_Cookies.png?8dcec2
L'effigie de scout | Scout_Effigy.png?f813a2
Le parasol | Parasol.png?a8faf0
Le canon à scouts | Scout_Cannon.png?153aaa
`,
  },
  {
    answer: "Oxygen Not Included",
    year: 2019,
    aliases: ["oni"],
    origin: "world",
    base: "https://oxygennotincluded.wiki.gg/images/",
    list: `
Le Delecta Vole | Delecta_Vole.png?6370d4
Le bébé Gulp Fish | Gulp_Fry.png?3ca38c
Le Cuddle Pip | Cuddle_Pip.png?8adb88
Le Drecko | Drecko.png?27d44c
Le Hatch | Hatch.png?e0fab3
La Beeta | Beeta.png?d78015
Le Bammoth | Bammoth.png?95b29d
Le faon Flox | Flox_Fawn.png?cd3e38
Le Lumb | Lumb.png?8599c9
Le Morb | Morb.png?3e7bd7
Le Plug Slug | Plug_Slug.png?c4b260
La larve de Sweetle | Sweetle_Larva.png?2e9fb9
Le Puft | Puft.png?933d49
Le Pacu | Pacu.png?ef88d7
Le bébé Stone Hatch | Stone_Hatchling.png?2145b0
Le prince Puft | Puft_Prince.png?f6fa97
Le Slickster | Slickster.png?380851
Le Shine Bug | Shine_Bug.png?6b0723
Le bébé Spigot | Spigot_Pup.png?747812
Le bébé Rhex | Rhex_Baby.png?d18225
`,
  },
  {
    answer: "Slime Rancher",
    year: 2017,
    aliases: [],
    origin: "us",
    base: "https://slimerancher.wiki.gg/images/",
    list: `
Le slime boum | BoomSlimeIconSR.png?5719bb
Le slime cristal | CrystalSlimeIconSR.png?36b773
Le slime derviche | DervishSlimeIconSR.png?7e3ed9
Le slime de feu | FireSlimeIconSR.png?3bd809
Le slime glitch | GlitchSlimeIconSR.png?99f85e
Le slime doré | GoldSlimeIconSR.png?a512a8
Le slime miel | HoneySlimeIconSR.png?c86bcd
Le slime chasseur | HunterSlimeIconSR.png?d576dd
Le slime porte-bonheur | LuckySlimeIconSR.png?7f3251
Le slime mosaïque | MosaicSlimeIconSR.png?cec025
Le gordo de fête | PartyGordoSlimeIconSR.png?87747f
Le slime phosphore | PhosphorSlimeIconSR.png?19dc10
Le slime rose | PinkSlimeIconSR.png?81c397
Le slime flaque | PuddleSlimeIconSR.png?63be01
Le slime quantique | QuantumSlimeIconSR.png?802bce
Le slime vif-argent | QuicksilverSlimeIconSR.png?d031fc
Le slime radioactif | RadSlimeIconSR.png?c58264
Le slime roche | RockSlimeIconSR.png?689eb3
Le slime à dents de sabre | SaberSecretSlimeIconSR.png?b984e7
Le slime tigré | TabbySlimeIconSR.png?278625
Le slime liane | TangleSlimeIconSR.png?95703f
Le Tarr | TarrSlimeIconSR.png?2b267d
Le slime scintillant | TwinkleSlimeIconSR.png?2fc34a
`,
  },
  {
    answer: "Geometry Dash",
    year: 2013,
    aliases: ["gd"],
    origin: "world",
    base: "https://geometrydash.wiki.gg/images/",
    list: `
Un cube | Cube004.png?d12f01
Un cube | Cube019.png?98ac8a
Un cube | Cube034.png?a2b40b
Un cube | Cube057.png?c2c2d9
Un cube | Cube074.png?922c8f
Un cube | Cube053.png?dc0eb5
Un cube | Cube098.png?c9d5a3
Un cube | Cube118.png?6e686f
Un cube | Cube155.png?6ecda7
Un cube | Cube178.png?c07dde
Un cube | Cube162.png?b0deac
Un cube | Cube213.png?96a6ab
`,
  },
  {
    answer: "Abiotic Factor",
    year: 2025,
    aliases: [],
    origin: "world",
    base: "https://abioticfactor.wiki.gg/images/",
    list: `
La capuche maudite | Item_Icon_-_Accursed_Hood.png?bb86d5
L'enduit acide | Item_Icon_-_Acid_Coating.png?57cd19
Le burger de l'antéverse | Item_Icon_-_Anteburger.png?e238b6
Le poisson de l'antéverse | Item_Icon_-_Antefish.png?9cb215
La station à piles | Item_Icon_-_Battery_%28Makeshift%29.png?809615
La grosse larve | Item_Icon_-_Big_Larva_Figurine.png?4ffea6
La potion pour le cerveau | Item_Icon_-_Brainpower_Tincture.png?ae8c7f
Le casque Cascade | Item_Icon_-_Cascade_Helm.png?5ff0fb
Le Carbonated Pest | Item_Icon_-_Carbonated_Pest_%28Item%29.png?9097b8
La part de gâteau d'anniversaire | Item_Icon_-_cake_anniversary_01_slice1.png?d371a5
Le riz aux yeux | Item_Icon_-_Cooked_Fr-eyed_Rice.png?5f227d
Le cœur d'énergie | Item_Icon_-_Core_Companion.png?d56546
La tasse GATE | Item_Icon_-_Empty_Mug.png?691180
La figurine d'Exor | Item_Icon_-_Exor_Figurine.png?eda511
L'extincteur GATE | Item_Icon_-_Fire_Extinguisher.png?516d5c
La lanterne à brouillard | Item_Icon_-_Fog_Lantern.png?f5fd4e
`,
  },
];
