import type { Origin } from "../backend/src/contract.ts";

export type Games = {
  /** Les mauvais choix viennent de la même époque. */
  era: "recent" | "retro";
  origin: Origin;
  /**
   * Un jeu par ligne : Année | Réponse | variantes | jaquette | capture | capture. La jaquette est
   * sur Wikipédia, ou sur Steam avec « steam: ». Les captures sont sur Steam, et ont été
   * choisies une par une : ni nom du jeu, ni menu.
   */
  list: string;
};

export const games: readonly Games[] = [
  {
    era: "recent",
    origin: "fr",
    list: `2009 | Assassin's Creed II | assassin's creed | en/7/77/Assassins_Creed_2_Box_Art.JPG | 33230/ss_dd6a4d319cda32c24a4e16a0a62908e82673f458 | 33230/ss_ef44b9f703f71acfdeb728a497390d397084ee35
2013 | Assassin's Creed IV: Black Flag | assassin's creed, black flag | en/2/28/Assassin%27s_Creed_IV_-_Black_Flag_cover.jpg | 242050/ss_afb6f91bc96b51d0684bb4cbec4389b49dcb96db | 242050/ss_60b905d803c94cd1a1e02bd62eeb6f9e4ca2b3ec
2025 | Clair Obscur: Expedition 33 | expedition 33, clair obscur | en/5/5a/Clair_Obscur%2C_Expedition_33_Cover_1.webp | 1903340/ss_483a27df5072beb3a4650634a764bda750fbcb82 | 1903340/ss_e49800e906e8a0f00707458c836567c933603bac
2013 | Rayman Legends | rayman | en/f/f6/Rayman_Legends_Box_Art.jpg | 242550/6aafd4edc1ca27550361fb06f3832209a427e89c/ss_6aafd4edc1ca27550361fb06f3832209a427e89c | 242550/c6540fb9f9afbf51fd64d2be8fcf2728354c3c0f/ss_c6540fb9f9afbf51fd64d2be8fcf2728354c3c0f
2012 | Dishonored |  | en/6/65/Dishonored_box_art_Bethesda.jpg | 205100/ss_409bb8591d4c8278815510d9be737b57dfc57e06 | 205100/ss_8d26f4f83fb598eed36bdb0c6ecb41962a64ccf7
2015 | Life Is Strange |  | en/0/0d/Life_Is_Strange_cover_art.png | 319630/ss_2abb901703c73f9230d0ad42846c29d263825807 | 319630/ss_0e9be011d0a997c4e6ed09291bce9a625530762e
2018 | Detroit: Become Human | detroit | en/e/ee/Detroit_Become_Human.jpg | 1222140/ss_b1e2a185bea13cccfc662e1286912bcd6f4ee798 | 1222140/ss_f5625ad291da001ad04f19b6ef0d6c0a404d0c91
2019 | A Plague Tale | a plague tale innocence | en/1/1d/A_Plague_Tale_cover_art.jpg | 752590/ss_8433438bf03b7f524e6cf3ac81e99e96be2188c8 | 752590/ss_ba6b32d1aa79e4d45b8fdc81b99bbfe30cf2b848
2018 | Dead Cells |  | en/1/1f/Dead_cells_cover_art.png | 588650/ss_e87e72a247918d8493892e035d5e1b4b84470d2f | 588650/ss_a8b0439ad7750cab1bdec86ecef0daa280e9f93f
2010 | Heavy Rain |  | en/c/c1/Heavy_Rain_Cover_Art.jpg | 960910/ss_1d8c498b4e3efc5faf10e327dfc2397146a04c75
2012 | Far Cry 3 | far cry | en/c/c6/Far_Cry_3_PAL_box_art.jpg | 220240/07a887e5eab5e2a98aa7bacda6b2b489cc6d2e74/ss_07a887e5eab5e2a98aa7bacda6b2b489cc6d2e74 | 220240/21fa3fb592d0d1519716b12dc8fd192fe7bd687d/ss_21fa3fb592d0d1519716b12dc8fd192fe7bd687d
2011 | Rayman Origins | rayman | en/7/7f/Rayman_Origins_Box_Art.jpg | 207490/ss_85cf202b9edd002623c639bd3a4c5130798c400f | 207490/ss_f8985b35ffba2cbaf1b3e1e1b241246222bcf4ec
2003 | Beyond Good & Evil | bge | en/c/ce/BGE-cover.jpg | 15130/0000004066 | 15130/0000004060
2003 | Prince of Persia : Les Sables du temps | prince of persia | en/8/86/Sands_of_time_cover.jpg | 13600/0000003943 | 13600/0000003880
2014 | Watch Dogs |  | en/d/d9/Watch_Dogs_box_art.jpg | 243470/ss_e898214ffaeef618f63e4171a4bd415e7a1f391b | 243470/ss_ad985b3cf8444e2fe1867b388bf5658a5a2bc3bc
2015 | Rainbow Six Siege | rainbow six, r6 | en/4/47/Tom_Clancy%27s_Rainbow_Six_Siege_cover_art.jpg | 359550/707f4f200fe1b17ffc10dc16f9d5388ba5788645/ss_707f4f200fe1b17ffc10dc16f9d5388ba5788645 | 359550/0d7b111d4b1530808b6a05ec9efd5776cdf09d4a/ss_0d7b111d4b1530808b6a05ec9efd5776cdf09d4a
2016 | Dishonored 2 |  | en/5/5f/Dishonored_2_cover_art.jpg | 403640/ss_29982f240a3bca5bcf7f4a2150b88ea7de240df0 | 403640/ss_9d8023036ba415f2515d6d9d8cfc05c7b18e2382
2018 | Assassin's Creed Odyssey |  | en/9/99/ACOdysseyCoverArt.png | 812140/f0584a6081d10f4b4b611deea809dabada28b086/ss_f0584a6081d10f4b4b611deea809dabada28b086 | 812140/23039e3003448ee760030faf5e3bf8637f8d4063/ss_23039e3003448ee760030faf5e3bf8637f8d4063
2014 | Assassin's Creed Unity |  | en/4/41/Assassin%27s_Creed_Unity_cover.jpg | 289650/ss_42c6e1765549541d5576ec5bdb01cbc45f376444 | 289650/ss_adc858ddceb956fa7e653e6190957a4712f6c05e
2017 | Assassin's Creed Origins |  | en/4/4a/Assassin%27s_Creed_Origins_Cover_Art.png | 582160/02dec4c679088c294cc2c8065c0ad73a56c735f9/ss_02dec4c679088c294cc2c8065c0ad73a56c735f9 | 582160/eccfa24f377396d5201da7ec2e11c293a73761bf/ss_eccfa24f377396d5201da7ec2e11c293a73761bf
2020 | Assassin's Creed Valhalla |  | en/f/ff/Assassin%27s_Creed_Valhalla_cover.jpg | 2208920/ss_c3bff917ead50268eb7708ef3bf30e07b58929e9 | 2208920/ss_103481084a59b34837113daf27c04679caf743f3
2018 | Far Cry 5 |  | en/0/03/Far_Cry_5_boxshot.jpg | 552520/adb3bc1fbd7b17e19f875d37e93d198c6b6df76f/ss_adb3bc1fbd7b17e19f875d37e93d198c6b6df76f | 552520/0feffdaa629cd901e5b19a26361caaa55a3bc865/ss_0feffdaa629cd901e5b19a26361caaa55a3bc865
2022 | Sifu |  | en/e/e3/Sifu_cover_art.jpg | 2138710/ss_9be1654f96e9fd6517fbe9107d76da245cbfaeb9 | 2138710/ss_7bb2181d3325dc2aca3c65c532baaef083e69118
2022 | Stray |  | en/f/f1/Stray_cover_art.jpg | 1332010/ss_88e209a90c2039fa76bca6fa08c641365be38d50 | 1332010/ss_95ead64e0d31147f47f27ce828e8d5f52939dcf6
2021 | Road 96 |  | en/0/09/Road_96_cover.jpg | 1466640/ss_bce0d673243b261c04fa2714e6de291ee3ed1bd6 | 1466640/ss_2eea21298b48130fb2e4f175839d710f95686b88
2021 | Deathloop |  | en/c/cb/Deathloop_cover_art.jpg | 1252330/ss_647aa6706398334d384b98c92f177d83998f1017
2022 | A Plague Tale: Requiem | plague tale requiem | en/a/ae/A_Plague_Tale_Requiem_cover_art.jpg | 1182900/ss_9cbcd6b81cc32ecf75b36f40b92157da78a19598 | 1182900/ss_fa576728d10fa09f16aa129dcad8b46e8b743ec4
2020 | Immortals Fenyx Rising |  | en/5/5f/Immortals_Fenyx_Rising_cover_art.jpg | 2221920/ss_daf49fac61e819a694723ebe4569a61f93ba098f | 2221920/ss_5aee72d054c2b1e82803de174a4d486b08c9894d
2018 | The Crew 2 |  | en/2/2b/The_Crew_2_box_art.jpg | 646910/ss_34662385e6d2ab37b49eae52bee0800f5e2dc767 | 646910/ss_75f2de49e2e2d78bb6d3415bc3e1427b58d8a8c2
2002 | Syberia |  | en/c/c8/Syberia_Coverart.png | 46500/ss_501c62765e70e40218b9f75b85be8c3f26ecf06f | 46500/ss_85f7c039593596c20e230b5611f6bc0874261b6a`,
  },
  {
    era: "recent",
    origin: "us",
    list: `2013 | The Last of Us | tlou | steam:1888930/library_600x900.jpg | 1888930/ss_3f1805ecddafacee7f61f87cb8e4624435a83ee3 | 1888930/ss_8cd55ab975b2e47f4d4d9a0da4ae6948040ef807
2011 | Skyrim | the elder scrolls, elder scrolls v skyrim | en/1/15/The_Elder_Scrolls_V_Skyrim_cover.png | 489830/ss_73c1a0bb7e1720c8a1847186c3ddd837d3ca7a8d | 489830/ss_8c7ecd394afb581b9b2137a3de04433f78fdf4ea
2015 | Undertale |  | steam:391540/library_600x900.jpg | 391540/ss_b9018c41cea2bdfb150609bedfca99b16a5af02a | 391540/ss_9025a366676c26046b1d08e94ab1a73406aa11db
2018 | Deltarune |  | steam:1671210/library_600x900.jpg | 1671210/ss_3fb0a253a8fa2f08a49f982d8c1e93c283e27f6d | 1671210/ss_373f7aa9cd0f38423fadc4de77dece8e488bb7b1
2018 | Red Dead Redemption 2 | red dead redemption, rdr2, red dead | en/4/44/Red_Dead_Redemption_II.jpg | 1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e | 1174180/ss_d1a8f5a69155c3186c65d1da90491fcfd43663d9
2004 | GTA San Andreas | gta, grand theft auto | en/c/c4/GTASABOX.jpg | 12120/0000003308 | 12120/0000003312
2008 | GTA IV | gta 4, gta | en/b/b7/Grand_Theft_Auto_IV_cover.jpg | 12210/0000006361 | 12210/0000006372
2007 | Portal |  | en/9/9f/Portal_standalonebox.jpg | 400/0000002584 | 400/0000002588
2016 | Doom |  | en/2/28/Doom_Cover.jpg | 379720/ss_d7ee83faf64036494e4a817b8be55b044fbe7c6c | 379720/ss_edf8aef8c8648582ff89fab9a456e1b59f6c0621
2018 | God of War |  | en/a/a7/God_of_War_4_cover.jpg | 1593500/ss_1bd99270dcbd4ff9fe9c94b0d9c8ffc50ebb42c7 | 1593500/ss_8db3de5b5d611e50945268848de2889e1ed4ba84
2016 | Stardew Valley |  | steam:413150/library_600x900.jpg | 413150/ss_64d942a86eb527ac817f30cc04406796860a6fc1 | 413150/ss_5e327e4cfc49d8137f8014e728eae3c0e6be2dca
2009 | Plants vs. Zombies | plantes contre zombies | en/9/9c/PlantsvsZombiesCoverArt.jpg | 3590/0000008164
2015 | Fallout 4 | fallout | en/7/70/Fallout_4_cover_art.jpg | 377160/ss_910437ac708aed7c028f6e43a6224c633d086b0a | 377160/ss_2ea12b834396e30335d6442f9f6c67d3faea0599
2010 | Fallout: New Vegas | fallout | commons/4/43/Free_depiction_of_the_Fallout_New_Vegas_Xbox_360_box_art_%28cropped%29.png | 22380/ss_f703adcb9aa1d718a39288adf7d2e1b4dc0e568a
2007 | Uncharted |  | en/5/5b/Uncharted_Drake%27s_Fortune.jpg | 1659420/ss_a1816dd536122dd740043c2b9440136503904215 | 1659420/ss_af9770abac008e4b94565082f4312c51488d3c90
2004 | World of Warcraft | wow | en/6/65/World_of_Warcraft.png
2016 | Overwatch |  | steam:2357570/library_600x900.jpg | 2357570/2830b5babd473e7e76fa522d4c1858386d3acfb1/ss_2830b5babd473e7e76fa522d4c1858386d3acfb1 | 2357570/36bc6a7616cb5b732b520969d5be6483cc345e56/ss_36bc6a7616cb5b732b520969d5be6483cc345e56
2009 | Call of Duty: Modern Warfare 2 | call of duty, cod | en/5/52/Call_of_Duty_Modern_Warfare_2_%282009%29_cover.png | 10180/ss_7240600b8d19d9eebe7939bcc8d86f44e573db43 | 10180/ss_b93815c9b99f50c472def2c8934bc91210e83198
2004 | Half-Life 2 | half life | en/2/25/Half-Life_2_cover.jpg | 220/ss_0e499071a60a20b24149ad65a8edb769250f2921 | 220/ss_1ee62eeed05669128167c2f28c5ece55aa683191
2009 | Borderlands |  | en/0/01/Borderlandscover.jpg | 729040/ss_ef109a2667cf7d690426e657ad3cc1990205aeea | 729040/ss_977abf41fb6aa33d750820eb9db826ae5d5d880a
2013 | Geometry Dash |  | steam:322170/library_600x900.jpg | 322170/ss_0e841fa6622be28851d8aa9624bb0d727c533029
2014 | Five Nights at Freddy's | fnaf | en/1/12/FNAF1logo.jpg | 319510/ss_e2f3c17a4ef8d1ecde2eb5dbb93da89d0600f554
2020 | Hades |  | en/c/cc/Hades_cover_art.jpg | 1145360/ss_bcb499a0dd001f4101823f99ec5094d2872ba6ee | 1145360/ss_e0622b5a57521b76182d7e7e1ae47ee440edcf90
2012 | Journey |  | en/6/64/Journey_Title_Poster.png | 638230/ss_d4c7bfb15df749b78b6957320a4a23d71d531858 | 638230/ss_678009919bc0a5876ec7f4e60e8ec3070c090b58
2007 | Guitar Hero III | guitar hero | en/9/93/Guitar-hero-iii-cover-image.jpg
2011 | Terraria |  | en/1/1a/Terraria_Steam_artwork.jpg | 105600/ss_8c03886f214d2108cafca13845533eaa3d87d83f | 105600/ss_ab3143003094dec454c5a76cc7d7948f17ca7517
2007 | BioShock |  | en/6/6d/BioShock_cover.jpg | 7670/0000002508 | 7670/0000002509
2013 | BioShock Infinite |  | en/a/a3/Official_cover_art_for_Bioshock_Infinite.jpg | 8870/ss_26e2d983948edfb911db3e0d2c3679900b4ef9fa | 8870/ss_37f25110f8d76335ddbc29a381bc6961e209acf6
2008 | Dead Space |  | en/5/57/Dead_Space_Box_Art.jpg | 17470/0000006487 | 17470/0000006486
2009 | Left 4 Dead 2 | left for dead 2, l4d2 | en/b/ba/Left4Dead2.jpg | 550/ss_73ad69168a263ce585e4823d9607d901719ca3c5 | 550/ss_2eae29fbdfe8e5e8999b96d8bb28c5db70507968
2007 | Team Fortress 2 | tf2 | en/5/5f/Tf2_standalonebox.jpg | 440/0000002574 | 440/0000002575
2011 | Portal 2 |  | en/f/f9/Portal2cover.jpg | 620/ss_6a4f5afdaa98402de9cf0b59fed27bab3256a6f4 | 620/ss_ec35a739b4b33270eb170d9e561c5b016cba50a6
2000 | Counter-Strike | cs, counter strike, csgo | en/6/6e/CSGOcoverMarch2020.jpg | 730/ss_0f8cf82d019c614760fd20801f2bb4001da7ea77 | 730/ss_54b9c26b028c84d5f8a5316f31ae6203953ed84d | 730/ss_352666c1949ce3966bd966d6ea5a1afd532257bc
2018 | Among Us |  | en/9/9a/Among_Us_cover_art.jpg | 945360/ss_9d11502fa973580a82b532b25f1901b8425c28f9 | 945360/ss_41c3f20fa1faf5c9c7548b38a22c449bcfa9bc5e
2015 | Rocket League |  | https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Rocket_League_coverart.jpg/960px-Rocket_League_coverart.jpg | 252950/23e7d4fcf10475923be9078e55b449b7fc9792d9/ss_23e7d4fcf10475923be9078e55b449b7fc9792d9 | 252950/3887a857b4384af1ccc13cb89bc3641d39733145/ss_3887a857b4384af1ccc13cb89bc3641d39733145
2013 | GTA V | gta 5, grand theft auto v | en/a/a5/Grand_Theft_Auto_V.png | 271590/ss_4627498ce6ec1516512468eecfb9f90b7fdf438b | 271590/ss_8afff4bbd275fe7ddd56e3b5dc77f6658acf207e
2006 | Bully | canis canem edit | en/6/63/Bully_frontcover.jpg | 12200/0000006056 | 12200/0000006067
2011 | L.A. Noire |  | en/3/3c/LA-Noire-Box-Art.jpg | 110800/ss_1a056176128202e4d9d9921746b81a214da84324 | 110800/ss_8078b5dc36bc17f1de4be3a7b2576efa733608c3
2010 | Red Dead Redemption | red dead | en/a/a7/Red_Dead_Redemption.jpg | 2668510/ss_05772b62ff72903c917ed271ee31fb540a334325 | 2668510/ss_b23f5fe259eed0aead274b670e357d087fa3b1f4
2006 | Oblivion | the elder scrolls iv | en/4/4b/The_Elder_Scrolls_IV_Oblivion_cover.png | 22330/0000009041 | 22330/0000009047
2023 | Starfield |  | https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Starfield_-_game_cover.png/960px-Starfield_-_game_cover.png | 1716740/ss_c8594798fadfd8e042b2fc8afff7bcf4872c5198 | 1716740/ss_68f15d580bf91971f637be5e464bc803482d78f7
2021 | Halo Infinite |  | en/1/14/Halo_Infinite.png | 1240440/11b6e12f4fe97f00ef37d4d9c7b730bfd5d07fdd/ss_11b6e12f4fe97f00ef37d4d9c7b730bfd5d07fdd | 1240440/2b1478c28ebdf38b5f8d82de0d72227cdaaf7bbb/ss_2b1478c28ebdf38b5f8d82de0d72227cdaaf7bbb
2018 | Sea of Thieves |  | en/7/77/Sea_of_thieves_cover_art.jpg | 1172620/ss_ec623c77d75dfa098c622b547b1ab21ad4cae0a8 | 1172620/ss_d431abb7120aa4a6cbc0be82e5a2cdcca62917b2
2006 | Gears of War |  | en/8/82/Gears_of_war_cover_art.jpg
2019 | Slay the Spire |  | en/b/b7/Slay_the_spire_cover.jpg | 646570/ss_c171816f7ecd35b5b46d2fa27532f4c5b8ca3cc5 | 646570/ss_01aa3e7759e457bfbf2422f31c325d7b3ba8a6eb
2016 | Firewatch |  | en/a/a5/Firewatch_cover.jpg | 383870/ss_c7e16bc8d5a6d40ab1f7c339395d26d8f6eb57ff | 383870/ss_eb64648f294463df89e55f9363cdf159aebcf11e
2019 | Outer Wilds |  | en/f/f6/Outer_Wilds_Steam_artwork.jpg | 753640/ss_fe4a6504c49efa6e7cb9ecda7aeddb6f7451a2cc | 753640/ss_c624a6b8edca0d451605592edd927dbcc14917a8
2014 | Les Sims 4 | sims 4 | en/7/7f/Sims4_Rebrand.png | 1222670/ss_537683e5e29c2d6d02c64aa7321dcb26166f7d82 | 1222670/ss_2fc938d99a1e87893852cb2d2113478190607941
2016 | Civilization VI | civilization, civ 6 | en/3/3b/Civilization_VI_cover_art.jpg | 289070/ss_7f598198526afc260d939a98af4d76d95f5349e4 | 289070/ss_36c63ebeb006b246cb740fdafeb41bb20e3b330d
2008 | Spore |  | en/7/77/Sporebox.jpg | 17390/0000006442 | 17390/0000006448
2018 | Marvel's Spider-Man | spider-man, spiderman | en/e/e1/Spider-Man_PS4_cover.jpg | 1817070/ss_427677cf78195df94702f0a963cd9eaeb9d8935a | 1817070/ss_5b5448df07bc74ba236f2c007fd0ec19cc1d22b6
2019 | Days Gone |  | en/1/16/Days_Gone_cover_art.jpg | 1259420/ss_4a1a39d5559909424ed36414070477a96c91e92c | 1259420/ss_e7254729cc5f28ac6fc9622209812705b782fbb9
2020 | Ghost of Tsushima |  | en/b/b6/Ghost_of_Tsushima.jpg | 2215430/ss_d60e16422fc1605181e0fedee3e2cfc1e02c750e | 2215430/ss_21d0dcbd4c37f7d3fadfafad3c6cd729d616ec7d
2019 | Apex Legends | apex | en/d/db/Apex_legends_cover.jpg | 1172470/61bab081f3fdc1373da42fa962497ed2ea760890/ss_61bab081f3fdc1373da42fa962497ed2ea760890 | 1172470/f591a8185a61079f0d43ef2a59002f00ef496ffd/ss_f591a8185a61079f0d43ef2a59002f00ef496ffd
2016 | Titanfall 2 |  | en/1/13/Titanfall_2.jpg | 1237970/ss_d5c13576c0ab4e6ca93b51aa39aa74271672e75f | 1237970/ss_9ed56a85aef47554156999dfbd4091d225da2a47
2019 | Star Wars Jedi: Fallen Order | jedi fallen order | en/1/13/Cover_art_of_Star_Wars_Jedi_Fallen_Order.jpg | 1172380/ss_cfad9481db1a3b68fb5fcb2298cfc74bcb6a469e | 1172380/ss_763dcc7434f072d6fdbb9037b4d37f4474e29d9b
2015 | Batman: Arkham Knight | arkham knight | en/6/6c/Batman_Arkham_Knight_Cover_Art.jpg | 208650/ss_5da3185e4f7da999300555747be6b84b8f16164f | 208650/ss_88b07767c3d67b3d5be85fb27c97527770a98e7e
2023 | Hogwarts Legacy | hogwarts legacy l'heritage de poudlard | en/f/fb/Hogwarts_legacyboxart.png | 990080/ss_725bf58485beb4aa37a3a69c1e2baa69bf3e4653 | 990080/ss_df93b5e8a183f7232d68be94ae78920a90de1443
2013 | The Stanley Parable | stanley parable | en/c/ce/Stanley_parable_cover.jpg | 221910/ss_523aa042385c6b1c8f6c9870ecffef18627d9064 | 221910/ss_18d2adf006de1720ac744348f4fb3b7e392b4968
2016 | Dead by Daylight | dbd | en/b/b7/Dead_by_Daylight_Steam_header.jpg | 381210/7a898338890f6e0aabf1c8c424a4f33c56c4e1e1/ss_7a898338890f6e0aabf1c8c424a4f33c56c4e1e1 | 381210/49c6658339950517b19f36fb49e6922cfaec8ef0/ss_49c6658339950517b19f36fb49e6922cfaec8ef0
2017 | Destiny 2 |  | en/0/05/Destiny_2_%28artwork%29.jpg | 1085660/d01f2b8da7c45f28011349fe023ffad3cedfa7a1/ss_d01f2b8da7c45f28011349fe023ffad3cedfa7a1 | 1085660/9ae9e66d390ec9f2fd1996b62b8459b44071c8e5/ss_9ae9e66d390ec9f2fd1996b62b8459b44071c8e5
2023 | Diablo IV | diablo 4 | en/1/1c/Diablo_IV_cover_art.png | 2344520/24952fc1c8779c9a7a555c01489c76f9814f70a7/ss_24952fc1c8779c9a7a555c01489c76f9814f70a7 | 2344520/8512b560be0ddef49cb0da366b7d2ddf5df18cab/ss_8512b560be0ddef49cb0da366b7d2ddf5df18cab
2016 | Far Cry Primal |  | en/1/18/Far_Cry_Primal_cover_art.jpg | 371660/ss_5c7cae46a6f8ab3fc576164ac5ff758201b555db | 371660/ss_4994fd2b676f31004630e1b68e601f29a3640c70`,
  },
  {
    era: "recent",
    origin: "world",
    list: `2015 | The Witcher 3 | the witcher, witcher | commons/0/0b/The_Witcher_3_-_Standard_Edition_Unboxing_%28Official_Trailer%29_cover.jpg | 292030/78ecbfb8bc64b8e9d4a372f4a8ffa5069e9325d0/ss_78ecbfb8bc64b8e9d4a372f4a8ffa5069e9325d0 | 292030/8a97157ec7e4f3d458d70a0942779f093f404d8c/ss_8a97157ec7e4f3d458d70a0942779f093f404d8c
2017 | Hollow Knight |  | en/d/de/Hollow_Knight_2026_cover_art.jpg | 367520/ss_47f3523dbea462aff2ca4bc9f605faaf80a792b2 | 367520/ss_92c7e8f34c00bdb455070ecdd5b746f0d2f6d808
2009 | Angry Birds |  | en/2/2d/Angry_Birds_promo_art.png
2020 | Cyberpunk 2077 | cyberpunk | en/9/9f/Cyberpunk_2077_box_art.jpg | 1091500/ss_b529b0abc43f55fc23fe8058eddb6e37c9629a6a | 1091500/ss_429db1d013a0366417d650d84f1eff02d1a18c2d
2018 | Celeste |  | https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Celeste_box_art_full.png/960px-Celeste_box_art_full.png | 504230/ss_03bfe6bd5ddac7f747c8d2aa1a4f82cfd53c6dcb | 504230/ss_e0159d08620e917e632788c960d9593e5e7f431c
2017 | Cuphead |  | en/e/eb/Cuphead_%28artwork%29.png | 268910/ss_48477e4a865827aa0be6a44f00944d8d2a3e5eb9 | 268910/ss_1bfaa0d236aa99cdc31234aa7aad314898e3d10e
2010 | Mass Effect 2 | mass effect | en/0/05/MassEffect2_cover.PNG | 24980/ss_e6aefc7a5e88c2a26061270ff91dfbed3938e196 | 24980/ss_a8886a0a281d2517e3ad190eab991d469d434312
2015 | Ori and the Blind Forest | ori | steam:387290/library_600x900.jpg | 387290/ss_d0098e4878a61dcb363feadcf671076121252cca | 387290/ss_1a93517402752b73e79a3d77ad33d1c0bb452ce3
2012 | Hotline Miami |  | en/f/f4/Hotline_Miami_cover.png | 219150/ss_75386edf15a48d844dc28ffdc61eb5c458d68533
2023 | Baldur's Gate 3 | baldur's gate, bg3 | en/1/12/Baldur%27s_Gate_3_cover_art.jpg | 1086940/ss_c73bc54415178c07fef85f54ee26621728c77504 | 1086940/ss_8fc5eba770b4a1639b31666908bdd2bbc1aa2ae4
2024 | Balatro |  | en/8/89/Balatro_cover.jpg
2018 | Subnautica |  | en/6/6d/Subnautica_cover_art.png | 264710/ss_cebc378d2f7bc78978c21db4e3c5e12ccd067349 | 264710/ss_f0eeabe108c2bc2b3e370b9828fb280035b50db2
2018 | Gris |  | en/8/84/GrisCoverImage.jpg | 683320/ss_4fa618f5a2141d48a05716d43598a260235b0aaa | 683320/ss_973175ba1865c5716c5f37588d00ac135b7d34ba
2013 | Payday 2 | payday | en/7/7b/Payday2cover.jpg | 218620/ss_01fdd60d88bc24f48f688b6624dc42ce493bd76a
2017 | Horizon Zero Dawn | horizon | en/3/3e/Horizon_Zero_Dawn_cover_art.jpg | 1151640/ss_271f850eec3f96b22aa17be35b948268e0771c7f | 1151640/ss_15f5759c441e4e5f51e1a8ee333e4ab9df9aa783
2021 | Valheim |  | steam:892970/library_600x900.jpg | 892970/ss_a600a7d4ca954543e22f571a9629521a13f82143 | 892970/ss_cd0262c5abf8a90ee5e1059acafc5a92b6be0e73
2021 | It Takes Two |  | en/a/aa/It_Takes_Two_cover_art.png | 1426210/ss_a15164ddd357ab3c0b2aff575a6b215b2d91b406 | 1426210/ss_d7a931229cbf1cc25975bb5860cbde5b9bbc826a
2019 | Control |  | en/e/e5/Control_game_cover_art.jpg | 870780/ss_5a16ce565951479e142c56a23f19d88333d84945 | 870780/ss_c038bb7b20d72ba5d33cc95f7235aefa0b84a706
2010 | Alan Wake |  | en/1/1f/Alan_Wake_Game_Cover.jpg | 108710/ss_959a9a23bba22c366f3addac83689a958c600082 | 108710/ss_d5204507866c6de70e126b14434bd9dd67dd5024
2010 | Limbo |  | en/c/cc/Limbo_Box_Art.jpg | 48000/ss_d33513ed37acf1073ea92f182b76e165101bfdac | 48000/ss_c55254f1b9edbf9da5a91bfeb9d36a1b6512f412
2016 | Inside |  | en/5/50/INSIDE_Xbox_One_cover_art.png | 304430/ss_b15d0a5c037198b5b9db6a82fedf5018f1b43de5 | 304430/ss_272578bb9b90c54609d7071765caa6de3eecdd39
2017 | Little Nightmares |  | en/d/d8/Little_Nightmares_Box_Art.png | 424840/8942672a817424d426e65ade0253e428a3f449ee/ss_8942672a817424d426e65ade0253e428a3f449ee | 424840/fb2d90eee30e81b055f105f2250cd4db4ebd2224/ss_fb2d90eee30e81b055f105f2250cd4db4ebd2224
2016 | Human: Fall Flat | human fall flat | en/e/e5/Human_Fall_Flat_cover_art.jpg | 477160/777d3ec5b37dc1f3eea73a794d9308db3f381cf8/ss_777d3ec5b37dc1f3eea73a794d9308db3f381cf8 | 477160/8adad97c24e9a81c075e9fc8e98ac4ff342547f4/ss_8adad97c24e9a81c075e9fc8e98ac4ff342547f4
2023 | Lethal Company |  | en/f/fb/Lethal_Company_Steam_cover.jpg | 1966720/ss_568d97dfa9d8d3128157d84c9437030ccc1011b0 | 1966720/ss_27eb66c9d0e327f90915cef23b1377e9b10bc27b
2020 | Phasmophobia |  | en/f/f2/Phasmophobia_VG.jpg | 739630/e9b67c7a3744a36cd5cc29adc13c6caaa4172e26/ss_e9b67c7a3744a36cd5cc29adc13c6caaa4172e26 | 739630/ec30a770064ea10c2bcfb1b3002a3dbd086be516/ss_ec30a770064ea10c2bcfb1b3002a3dbd086be516
2017 | PUBG | playerunknown's battlegrounds | en/9/9f/Pubgbattlegrounds.png | 578080/c16e2f2d122cae77a1cbaca19263df0f2d2214fa/ss_c16e2f2d122cae77a1cbaca19263df0f2d2214fa | 578080/faa4f9f6caa9613f07fd1193a143f66e0fac489c/ss_faa4f9f6caa9613f07fd1193a143f66e0fac489c
2018 | Rust |  | steam:252490/library_600x900.jpg | 252490/ss_1c2d0d1eefee54f0c67626c74eb21699bbb0ef52 | 252490/ss_0e646f1a70e5cb8eed00efef8adb9579d40d5b2e
2016 | No Man's Sky |  | en/6/67/No_Man%27s_Sky.jpg | 275850/6c2ddcffe192b0e155a69aa2a1dd3f33b863033d/ss_6c2ddcffe192b0e155a69aa2a1dd3f33b863033d | 275850/ss_d4884d4d208b3f6a3ecef898559da7a36102fc70
2015 | Cities: Skylines |  | en/5/58/Cities_Skylines_cover_art.jpg | 255710/ss_0754001c88ad4dbfff92faf9a97e8d87cf3f8840 | 255710/ss_013b26f27484941d4edbd406f8df5b5238f120df
2020 | Factorio |  | en/0/08/Factorio_cover.png | 427520/ss_2533e54b0bd90a29adbedb60108ed277536ad445 | 427520/ss_171f398a8e347fad650a9c1b6c3b77c612781510
2013 | Papers, Please | papers please | steam:239030/library_600x900.jpg | 239030/ss_4b50458fbc4afe2917803b59a35afb3e5d61c960 | 239030/ss_c133e1bf1da17a3f3719c74696c61da23e38eefe
2016 | Superhot |  | steam:322500/library_600x900.jpg | 322500/ss_ae4a994de7b15e3cec3e56ae714cf7a44c7188cf | 322500/ss_f027e1abfd94f4f84f9a0c7520a8238a5533b59b
2022 | Vampire Survivors |  | en/e/e6/Vampire_Survivors_key_art.jpg | 1794680/ss_6c55afe36be2a7784bf18cb9b3218321ae2d10e5 | 1794680/ss_054159adc52856d066d48bda02866da524c43439
2022 | Tunic |  | en/8/85/Tunic_cover_art.jpg | 553420/ss_9c0184ba83022786f74f4a70ebae5c47d2a3c35c | 553420/ss_cce46eba03270e47fab2f955ec148c43f71fdb49
2019 | Metro Exodus |  | en/a/af/Cover_Art_of_Metro_Exodus.png | 412020/ss_f0297eacbfb4266f311a8cb4137e4ef8b7cdd00b | 412020/ss_23815433fdd4a63064da79222fdefb569eeafaba
2015 | Dying Light |  | en/c/c0/Dying_Light_cover.jpg | 239140/ss_488226f013287012e0feaed2fb7799dbe038fd00 | 239140/ss_e31d8536ca5c947c8cbf6486473f50c3c27ee255
2018 | Frostpunk |  | en/a/a3/Frostpunk_cover_art.jpg | 323190/ss_710aea3085400765ce450261ecb405ab1207552c | 323190/ss_a14917814ab134f26326aca4b97dadf1c9db060b
2018 | Kingdom Come: Deliverance | kingdom come | en/f/fd/Kingdom_Come_Deliverance.jpg | 379430/ss_ec23caf08c667e41e29154130141fb9647769e2e | 379430/ss_a68d90b54017263f56d61a5263c7fc03b392d94f
2010 | Mafia II | mafia 2 | en/0/0d/Mafia_II_Boxart.jpg | 50130/ss_acc7b0730666a21315abd2f4c857aae20ec0f006 | 50130/ss_30a72d755616c5ff7ee397e5a9d3470331715908
2012 | Euro Truck Simulator 2 | euro truck simulator | en/0/0e/Euro_Truck_Simulator_2_cover.jpg | 227300/edbff61a062a49d1d97269e53b8afbffde05bb24/ss_edbff61a062a49d1d97269e53b8afbffde05bb24 | 227300/54100267623179f54731048c91add16c1c3d3d1e/ss_54100267623179f54731048c91add16c1c3d3d1e
2013 | Tomb Raider (2013) | tomb raider | en/f/f1/TombRaider2013.jpg | 203160/ss_c93f9a97f2fd890f21c829cf8781850484eec7f3 | 203160/ss_73efb9bc2ccd0b783fb6408339495780cac87446
2021 | Hitman 3 |  | en/4/4b/Hitman_3_Packart.jpg | 1659040/ss_97513d1ab3bb33c832f29b879067a2c2ebd4d238 | 1659040/ss_0d982ccc2b91093d71a7ae607e7ae0542651bc79
2019 | Disco Elysium |  | en/0/0d/Disco_Elysium_Poster.jpeg | 632470/ss_b3694e99ffdb686d1bbbbe16a540d3d2ccd509c4 | 632470/ss_b1205caa224a0dea0d141c2d6f7db4240cd5dbb7
2014 | Goat Simulator |  | en/f/fd/Goat_Simulator_cover.jpg | 265930/ss_0f0e9008ba21b5eed106147cdc355d3c7bad683a | 265930/ss_f25cd182b8ffdb058b940c401835da2b88292632
2004 | Fable |  | en/5/5b/Fablebox.jpg
2025 | Hollow Knight: Silksong | silksong | en/0/05/Silksong.jpg | 1030300/26950369fe4b03c2268620eb9815c8a246aa0b06/ss_26950369fe4b03c2268620eb9815c8a246aa0b06 | 1030300/d1a893ec6357b347a55ed929833ba793b57a79d2/ss_d1a893ec6357b347a55ed929833ba793b57a79d2
2024 | Black Myth: Wukong | wukong | en/a/a6/Black_Myth_Wukong_cover_art.jpg | 2358720/ss_524a39da392ee83dde091033562bc719d46b5838 | 2358720/ss_63477e8ce2c0582b81c6ed576377d78e692b5642
2020 | Fall Guys |  | en/9/90/Fall_Guys_Lick_of_Paint_2025_keyart.jpeg
2011 | Batman: Arkham City | arkham city | en/0/00/Batman_Arkham_City_Game_Cover.jpg | 200260/ss_bc35461cdb76b0bb993939a254923110cd461ae7 | 200260/ss_52f74c49e620871e78d09185d22f89a98438cfe4
2021 | Forza Horizon 5 | forza | en/8/86/Forza_Horizon_5_cover_art.jpg | 1551360/ss_49297af1ddef7779e644c2deb1df611a5f5cd344 | 1551360/ss_1da0673f82eccc3c9d222237dec40e36bf10eef3
2019 | Untitled Goose Game |  | en/b/b2/Untitled_Goose_Game_Cover_art.jpg | 837470/ss_deb5b83b07d3f7c1050ea46b51117109da06952b | 837470/ss_7576323f465966792d0fb021acf5a8a81a16e9f9
2013 | Don't Starve |  | en/d/d2/Don%27t_Starve_cover.jpg | 219740/ss_3d32a04e77363f3c8179a319de6f90ac1b8b2e0e | 219740/ss_2f9a5a4499c1b564d089725ec7d9471f5cc3f49e`,
  },
  {
    era: "recent",
    origin: "jp",
    list: `2005 | Shadow of the Colossus |  | en/f/f8/Shadow_of_the_Colossus_%282005%29_cover.jpg
2020 | Animal Crossing: New Horizons | animal crossing | en/1/1f/Animal_Crossing_New_Horizons.jpg
2022 | Elden Ring |  | en/b/b9/Elden_Ring_Box_art.jpg | 1245620/ss_ef61b771ee6b269b1f0cb484233e07a0bfb5f81b | 1245620/ss_c494372930ca791bdc6221eca134f2270fb2cb9f
2011 | Dark Souls |  | en/8/8d/Dark_Souls_Cover_Art.jpg | 570940/ss_f1617a419eb3b0cd877ec71230c59aa2672b62dc
2016 | Persona 5 | persona | en/b/b0/Persona_5_cover_art.jpg | 1687950/ss_56f354736174fdb01b7b295b587ca72ca9254df7
2017 | NieR: Automata | nier | en/2/21/Nier_Automata_cover_art.jpg | 524220/ss_a6d164452c1aa00a0d7b7ca31aa76d787853b39e
2019 | Devil May Cry 5 | devil may cry, dmc | en/c/cb/Devil_May_Cry_5.jpg
2004 | Monster Hunter |  | en/1/1b/Monster_Hunter_World_cover_art.jpg | 582010/ss_6b4986a37c7b5c185a796085c002febcdd5357b5
2006 | Wii Sports | wii | en/5/54/Wii_Sports_Sleeve_Cover_Art.jpg
2018 | Super Smash Bros. Ultimate | super smash bros, smash bros | en/5/50/Super_Smash_Bros._Ultimate.jpg
2015 | Splatoon |  | en/b/bb/Splatoon.jpg
2013 | Metal Gear Rising | metal gear | en/3/3b/Metal_Gear_Rising_Revengeance_box_artwork.jpg
2017 | Zelda: Breath of the Wild | the legend of zelda, zelda, breath of the wild, botw | en/c/c6/The_Legend_of_Zelda_Breath_of_the_Wild.jpg
2007 | Super Mario Galaxy | mario, super mario, mario galaxy | en/7/76/SuperMarioGalaxy.jpg
2015 | Bloodborne |  | en/6/68/Bloodborne_Cover_Wallpaper.jpg
2019 | Sekiro | sekiro shadows die twice | en/6/6e/Sekiro_art.jpg | 814380/ss_1e6f5540866a5564d65df915c22fe1e57e336a6f | 814380/ss_0f7b0f8ed9ffc49aba26f9328caa9a1d59ad60f0
2005 | Resident Evil 4 | re4 | en/d/d9/Resi4-gc-cover.jpg | 2050650/ss_69810f4cd155912fdfdd21da70181df7d454c874 | 2050650/ss_5a4297e594297a13f1f4c665966eb3d88d37b58d
2021 | Resident Evil Village | resident evil 8 | en/2/2c/Resident_Evil_Village.png | 1196590/ss_d25704b01be292d1337df4fea0fba2aab322b58a | 1196590/ss_363d9c05ee0a974b766938610a3352e7a89b9c92
2017 | Resident Evil 7 |  | en/f/fd/Resident_Evil_7_cover_art.jpg | 418370/ss_d07fd9fca3644350782356667ce78d436c574680 | 418370/ss_4ba2efde83e86ad41dd962b6802c45029efbe75d
2016 | Final Fantasy XV | final fantasy 15 | en/5/5a/FF_XV_cover_art.jpg | 637650/ss_027c07e0951b3f6fd829f11b6be425fe86097e0a | 637650/ss_923b1dc7d9f36221e92a2906a899ff308b07ca04
2023 | Final Fantasy XVI | final fantasy 16 | en/0/00/Final_Fantasy_XVI_cover_art.png | 2515020/ss_cd52855dc62ce1488379d7f831acd4423b05c02a | 2515020/ss_8f22781f1fbea926f39157b5f6600cbbdbe7f930
2008 | Persona 4 | persona 4 golden | en/1/10/Shin_Megami_Tensei_Persona_4.jpg | 1113000/ss_949196116c67aa963863a94def5a810a6d12979c | 1113000/ss_e772d1ad98a07b52e4434ef0fe1e8251e5908629
2015 | Yakuza 0 |  | en/b/ba/Yakuza0.jpg | 638970/ss_8c1431af6d1ae4a6ee3bdd10e326a7822713b24f
2006 | Okami |  | en/b/be/OkamiNTSCcoverFinal.jpg | 587620/ss_71f6af1f989df2aa6bc4e07a9ae407609c264b2e | 587620/ss_cd53a4f4e19997789b43d4ffbfae495a338da93e
2009 | Bayonetta |  | en/8/81/Bayonetta_box_artwork.png | 460790/ss_a6089219457a3e0ce669bbbfd149ce6ffaebf260 | 460790/ss_baff7f9887a08f4317d30014caea47573d0edb0a
2023 | Street Fighter 6 |  | en/9/94/Street_Fighter_6_box_art.jpg | 1364780/ss_387137f8cccb048c35a8685634372e97785d40aa | 1364780/ss_2cfc2472e7ff99fd354935135d91e36e81951795
2024 | Tekken 8 |  | en/b/b4/Tekken_8_cover_art.jpg | 1778820/ss_b0b4c57e786656b4232b9ec51f3e04f73e88d843 | 1778820/ss_c1c0d6535d7a610ec655e9b8f3d1cae877375a7e
2024 | Dragon's Dogma 2 |  | en/c/c7/Dragon%27s_Dogma_2_cover_art.jpg | 2054970/ss_f419f8b6577558b40ce8c384f4bfaabbf44c8a8e | 2054970/ss_7818dbd3504400f13f5924adc9d81999b791e87b
2017 | Dragon Quest XI |  | en/4/4c/Dragon_Quest_XI_cover_art.jpg | 1295510/ss_286231a4b81eb6dabd5c75927751ebcf9baa7d98 | 1295510/ss_cbacd41d2dcdcb3737200661714d8f4557441907
2010 | Danganronpa |  | en/2/22/Danganronpaboxart.jpg | 413410/ss_ea6543e065554db862f5a6a31505131fcb3e40b7 | 413410/ss_77151e20eff1a063158b200f12a263d630dc4522
2005 | Phoenix Wright: Ace Attorney | ace attorney, phoenix wright | en/7/73/Phoenix_Wright_-_Ace_Attorney_Coverart.png | 787480/ss_cddc179707157d576350fe087c1a887509c72139 | 787480/5841ea698a77d85ae1a4cf8a3b60867c9aec1ed6/ss_5841ea698a77d85ae1a4cf8a3b60867c9aec1ed6
2017 | Sonic Mania |  | en/d/d2/Sonic_Mania_%28artwork%29.jpg | 584400/ss_27efb8f61892a9bd732952c76dae9dd7ad1b6748 | 584400/ss_72b7374ba1d4978c2b5e7c74c2e56aecc33b0d3c
2022 | Sonic Frontiers |  | en/0/0f/SonicFrontiersCoverArt.jpg | 1237320/ss_2b77ee8ba5497f29409d1110dd3010161be3da91 | 1237320/ss_b355860697bafd2a16e77b97be27ffaf5c9b6609
2015 | Metal Gear Solid V | mgs5, mgsv | en/8/8f/Metal_Gear_Solid_V_The_Phantom_Pain_cover.png | 287700/ss_93e3cc8bdf570f59e36d598e78fb6a387424e16a | 287700/ss_208e1d631754733bf659f6d454121de773ca34ba
2018 | Octopath Traveler |  | en/3/34/Octopath_Traveler.jpg | 921570/ss_d9c13a8f046e48ae57a2f2d6d134850410fe4932 | 921570/ss_4e3218569723259a23262ec23cb0ebb6226e46b2
2023 | Armored Core VI | armored core | en/8/89/Armored_Core_VI_Fires_of_Rubicon_cover_art.jpg | 1888160/ss_ef41adedb3c5c5977b60ae255440c4bdcc9b6f52 | 1888160/ss_15c13c66ab68af7fc733afb0bd0bd3358e6e842f
2016 | Dark Souls III | dark souls 3 | en/b/bb/Dark_souls_3_cover_art.jpg | 374320/ss_5efd318b85a3917d1c6e717f4cb813b47547cd6f | 374320/ss_da36c88ae35d4f20c9d221a79592b31c080521d2
2021 | Tales of Arise |  | en/1/15/Tales_of_Arise_Box_Art.jpg | 740130/ss_ff3e713e134572734fdc55adcb6043e2652f0506 | 740130/ss_a6d09916ccb77d803b52286e286ec1febd858c2c
2024 | Palworld |  | en/f/fb/Palworld_Steam_artwork.jpg | 1623730/ss_b3cea7c9f04a67d784d4c6a0c157a11d6268b189 | 1623730/ss_f81b7c4f20be3b99f76a1415c4cdb9b444c99b97
2019 | Death Stranding |  | en/2/22/Death_Stranding.jpg | 1850570/ss_f64a1140651ff5af30eb63bb6e5b41753d00a98e | 1850570/ss_73eb002b5070299aae3727bd07ce6d51e4a82b10
2017 | Super Mario Odyssey | mario odyssey | en/8/8d/Super_Mario_Odyssey.jpg
2023 | Super Mario Bros. Wonder | mario wonder | en/a/a3/Mariowonder.png
2014 | Mario Kart 8 | mario kart | en/b/b5/MarioKart8Boxart.jpg
2008 | Mario Kart Wii | mario kart | en/d/d6/Mario_Kart_Wii.png
2023 | Zelda: Tears of the Kingdom | tears of the kingdom, totk | en/f/fb/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg
2006 | Zelda: Twilight Princess | twilight princess | en/0/0e/The_Legend_of_Zelda_Twilight_Princess_Game_Cover.jpg
2006 | Pokémon Diamant et Perle | pokemon | en/2/2e/PokemonDiamondPearlBoxArt.jpg
2019 | Pokémon Épée et Bouclier | pokemon | en/f/fa/Pok%C3%A9mon_Sword_and_Shield.jpg
2007 | Professeur Layton et l'Étrange Village | professeur layton, layton | en/1/1b/Professor_Layton_and_the_Curious_Village_NA_Boxart.JPG
2005 | Nintendogs |  | en/8/82/Dalmatianfriends.jpg
2005 | Programme d'entraînement cérébral du Dr Kawashima | dr kawashima, entrainement cerebral, brain age | en/e/ef/NDS_BrainTrainingForAdults.jpg
2007 | Wii Fit |  | en/5/5b/Wii_Fit_PAL_boxart.JPG
2019 | Fire Emblem: Three Houses | fire emblem | en/1/16/Fire_Emblem_Three_Houses.jpg
2019 | Luigi's Mansion 3 | luigi's mansion | en/3/38/Luigi%27s_Mansion_3.jpg
2023 | Pikmin 4 | pikmin | en/4/4d/Pikmin_icon_4.jpg
2021 | Metroid Dread | metroid | en/f/f7/Metroid_Dread_Banner.png
2022 | Gran Turismo 7 | gran turismo | en/1/14/Gran_Turismo_7_cover_art.jpg
2022 | Kirby et le monde oublié | kirby | en/e/e7/Kirby_and_The_Forgotten_Land_Icon.jpg
2015 | Super Mario Maker | mario maker | en/d/da/Super_Mario_Maker_Artwork.jpg`,
  },
  {
    era: "retro",
    origin: "jp",
    list: `2002 | Kingdom Hearts |  | en/8/85/Kingdom_Hearts.jpg | 2552430/ss_7fec87ad80856a7a3f4cf487cd70ce3a2ad8b280 | 2552430/ss_9cd43d79e8206460e989d653fa4461c1c9cfc849
1985 | Super Mario Bros. | mario, super mario | en/0/03/Super_Mario_Bros._box.png
1986 | The Legend of Zelda | zelda | en/4/41/Legend_of_zelda_cover_%28with_cartridge%29_gold.png
1998 | Zelda: Ocarina of Time | zelda, the legend of zelda, ocarina of time | en/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg
1997 | Final Fantasy VII | final fantasy, ff7 | en/c/c2/Final_Fantasy_VII_Box_Art.jpg | 39140/ss_66be6e5bf8944148fe2e1fe7aa5d4c41e6e0f9e0 | 39140/ss_9f7fa3ac47939dc215dc811cb64be61a96fb8ebb
2001 | Final Fantasy X | final fantasy, ffx, ff10 | en/a/a7/Ffxboxart.jpg | 359870/ss_6c7ece776d88f1a7252a08321dbdf1c9ee0e48e9 | 359870/ss_3d49e5bb0e2de8e2458c77744abf476115ff85bb
1991 | Sonic the Hedgehog | sonic | en/b/ba/Sonic_the_Hedgehog_1_Genesis_box_art.jpg
1991 | Street Fighter II | street fighter | en/1/1d/SF2_JPN_flyer.jpg
1996 | Pokémon Rouge et Bleu | pokemon | en/a/af/Pok%C3%A9mon_Red_and_Blue_cover_art.webp
1998 | Metal Gear Solid | mgs, metal gear | en/3/33/Metal_Gear_Solid_cover_art.png | 2131630/ss_2892251da61c53970b78a36828cbe04a55120548
1996 | Mario Kart 64 | mario kart | en/a/a1/Mario_Kart_64.jpg
2001 | Silent Hill 2 | silent hill | en/9/95/Silent_Hill_2.jpg | 2124490/ss_b20363454a190d737e5ff8e6410d66f0034bd807 | 2124490/ss_7ba4f2993853179e3049a7f56d7b690b892f33bf
1986 | Castlevania |  | en/5/51/Castlevania_1_cover.png
1988 | Mega Man 2 | mega man, megaman | en/b/be/Megaman2_box.jpg
1995 | Chrono Trigger |  | en/a/a7/Chrono_Trigger.jpg | 613830/ss_b92c46019720da5518bf69492c1f646f9c67dc29 | 613830/ss_96e32d319c4a6e86e73c2c4dd77bd964480a44d4
1980 | Pac-Man | pacman | en/1/16/Pac_flyer.png
1992 | Kirby |  | en/6/6a/Kirbys-dream-land-gameboy-boxart.png
1994 | Donkey Kong Country | donkey kong | en/1/1a/Donkey_Kong_Country_SNES_cover.png
1997 | Tekken 3 | tekken | en/7/7d/Tekken_3_flyer.jpg
1990 | F-Zero | f zero | en/9/9b/SNES_F-Zero_boxart.jpg
1996 | Super Mario 64 | mario, super mario | en/e/e9/Super_Mario_64.png
1998 | Resident Evil 2 | resident evil | en/4/40/NTSC_Resident_Evil_2_Cover.png | 883710/ss_1392581cd29817e44099cf05416b70ffb159c58b | 883710/ss_153bd5afa0b45e74b0242a3805dc29aab9f1685e
1990 | Super Mario World | mario | en/3/32/Super_Mario_World_Coverart.png
1992 | Super Mario Kart | mario kart | en/3/38/Supermariokart_box.JPG
1988 | Super Mario Bros. 3 | super mario | en/a/a5/Super_Mario_Bros._3_coverart.png
2002 | Super Mario Sunshine | mario sunshine | en/0/05/Super_Mario_Sunshine_Box_Art.png
2001 | Super Smash Bros. Melee | smash bros, super smash bros | en/7/75/Super_Smash_Bros_Melee_box_art.png
1991 | Zelda: A Link to the Past | a link to the past | en/2/21/The_Legend_of_Zelda_A_Link_to_the_Past_SNES_Game_Cover.jpg
2000 | Zelda: Majora's Mask | majora's mask | en/6/60/The_Legend_of_Zelda_-_Majora%27s_Mask_Box_Art.jpg
2002 | Zelda: The Wind Waker | wind waker | en/7/79/The_Legend_of_Zelda_The_Wind_Waker.jpg
1994 | Super Metroid | metroid | en/e/e4/Smetroidbox.jpg
2002 | Metroid Prime | metroid | en/b/ba/MetroidPrimebox.jpg
1997 | Star Fox 64 | star fox, lylat wars | en/6/63/StarFox64_N64_Game_Box.jpg
1994 | Final Fantasy VI | ff6 | en/0/05/Final_Fantasy_VI.jpg | 1173820/ss_a68b7f61da8e43d8d8da22a5cd0e5a1eced1edee | 1173820/ss_8d504be1d445d8757ab5bf0a84ed2e111ddc6947
1999 | Final Fantasy VIII | ff8 | en/5/5d/Final_Fantasy_8_ntsc-front.jpg | 39150/ss_1b9e185bcc1b15e891e1f2927de820bf83bf1149 | 39150/ss_78b4237da2acd33fe7c848950b28f00d9684070e
2000 | Final Fantasy IX | ff9 | en/5/51/Ffixbox.jpg | 377840/ss_6647e64e75874c91bcb797d5d98ddcfea24dd3d6 | 377840/ss_fe4fbd8ac03bd989739f3ccff2a19aba91b4d883
1997 | Gran Turismo |  | en/c/c8/Gran_Turismo_-_Cover_-_JP.jpg
1978 | Space Invaders |  | en/0/0f/Space_Invaders_flyer%2C_1978.jpg
1981 | Donkey Kong |  | en/1/14/Donkey_Kong_flier.jpg
1983 | Bomberman |  | en/c/c7/Bakudan_Otoko_FM-7_box_art.jpg
1996 | Metal Slug | metal slug 1 | en/b/b2/Metal_Slug_arcade_flyer.jpg | 366250/ss_4034154ab7d1a5d15379ebd7092206204d9ae6c7 | 366250/ss_47e4b29f2b970667b8427a5dacd2d16e44f5cf18
1999 | Shenmue |  | en/e/e2/ShenmueDCbox.jpg | 758330/ss_e4f079c1d223a9f6179574c79b4c670980d1fae4
2000 | Jet Set Radio |  | en/7/7b/Jetsetradiopalboxart.jpg | 205950/ss_96376dca753551169dda10976bee7c35c4e92ae4 | 205950/ss_7cb0792b69691824a45930072aae74a6d08d7a84
2001 | Sonic Adventure 2 | sonic | en/9/99/Sonic_Adventure_2_cover.png | 213610/ss_4be4624b9d7f049129f83113074ebf335e193539 | 213610/ss_90a1671625c5965dbfdb4ef6b31d5a6b6b222935
1992 | Sonic the Hedgehog 2 | sonic 2 | en/0/0c/Sonic_2_US_Cover.jpg
1999 | Pokémon Or et Argent | pokemon | en/4/4c/Pok%C3%A9mon_box_art_-_Gold_Version.png
1996 | PaRappa the Rapper | parappa | en/7/74/JPPaRappacover.jpg
2001 | Metal Gear Solid 2 | mgs2 | en/6/6a/Metalgear2boxart.jpg
1999 | Silent Hill |  | en/9/96/Silent_Hill_video_game_cover.png
2001 | Luigi's Mansion |  | en/5/5e/Lmbox.jpg
2001 | Ikaruga |  | en/1/1a/Ikaruga_arcade_flyer.jpg | 253750/ss_e7c98893ad0a17250ad50075fba6efa12fcc5f7a
1987 | Contra |  | en/6/65/Contra_cover.jpg
2001 | Animal Crossing |  | en/8/82/Animal_Crossing_Coverart.png
2001 | Devil May Cry |  | en/1/1e/DMC1FrontCover.jpg | 631510/ss_d54326db7cb0999850dbb81e6c5080e237e204b8 | 631510/ss_354ad36add032808ddfee5c9d6596faabfa8c024
1999 | Dino Crisis |  | en/3/38/Dino_Crisis.jpg
1984 | Duck Hunt |  | en/1/14/DuckHuntBox.jpg`,
  },
  {
    era: "retro",
    origin: "world",
    list: `1984 | Tetris |  | en/4/4a/Tetris_Boxshot.jpg
2002 | Battlefield 1942 | battlefield | en/2/27/Battlefield_1942_Box_Art.jpg
1996 | Tomb Raider |  | en/6/69/Tomb_Raider_%281996%29.png | 2478970/ss_fd88ae668700a7e33697f5e229457c68f7126902 | 2478970/ss_482bfaa64a98cbcebdbcef07f3a3c96f7b3fb56f
1995 | Worms |  | en/f/fd/Worms_cover_art.jpg
1991 | Lemmings |  | en/0/0c/Lemmings-BoxScan.jpg
1997 | GoldenEye 007 | goldeneye | en/1/13/GoldenEye_007_N64_cover.jpg
1998 | Banjo-Kazooie |  | en/1/12/Banjo_Kazooie_Cover.png
1999 | RollerCoaster Tycoon |  | en/1/1d/Rct-box.jpg | 285310/ss_12036337fe569dee7853cdd275808b49c0f7339d | 285310/ss_ab352fdbae4a5ec730ece2fde6346f9c5ca69fa4
2002 | Mafia |  | en/b/ba/MafiaUSCov.jpg | 40990/ss_b9fc2a0dcbf37124eaa31eaced914f0cf5d43071 | 40990/ss_ae0e237a63d7939ca3adcdc3dca12db2ee50b0d6`,
  },
  {
    era: "retro",
    origin: "us",
    list: `2000 | Diablo II | diablo | en/d/d5/Diablo_II_Coverart.png
2001 | Halo |  | en/8/80/Halo_-_Combat_Evolved_%28XBox_version_-_box_art%29.jpg | 976730/ss_62bbd86f4735893ef6cd53206cf8c93f87eb86ec | 976730/ss_030f1a6464b746bee4ef97893e04d4360bbd4f21
2000 | Les Sims | the sims, sims | en/2/22/The_Sims_Coverart.png | 3314060/d289293ae1b654bfa18fa9ead5aeaa1813d0c5c3/ss_d289293ae1b654bfa18fa9ead5aeaa1813d0c5c3 | 3314060/0624db5c639beaad3b916a4525c85004df61f2c0/ss_0624db5c639beaad3b916a4525c85004df61f2c0
1999 | Tony Hawk's Pro Skater | tony hawk | en/5/58/TonyHawksProSkaterPlayStation1.jpg | 2395210/ss_7433f500da1eb802c52bb71b02fdb72326246651
1996 | Crash Bandicoot |  | en/4/44/Crash_Bandicoot_Cover.png | 731490/ss_6df148c304cc75e3e6a064f74897b098b93e7999 | 731490/ss_c65647d67a01dd01ba99fbfd9a46bc5220a8c5cf
1993 | Doom (1993) | doom | en/5/57/Doom_cover_art.jpg | 2280/ss_e46818d3d16bdb6d8f07d0ca23c1dc05d0073b93 | 2280/ss_9d59bc51f2012eff4d45477b92faa8eacf7fd020
1990 | The Secret of Monkey Island | monkey island | en/a/a8/The_Secret_of_Monkey_Island_artwork.jpg | 32360/ss_1b7837925734f3240cc4570f465d3a31749eabe8 | 32360/ss_9c522a45914b305ebd8d672b4ed8656b983b0fcb
1992 | Mortal Kombat |  | en/3/33/Mortal_Kombat_cover.JPG
1998 | StarCraft |  | en/9/93/StarCraft_box_art.jpg
2002 | GTA Vice City | vice city | en/c/ce/Vice-city-cover.jpg | 12110/0000003316 | 12110/0000003320
1999 | Age of Empires II | age of empires, aoe2 | en/5/56/Age_of_Empires_II_-_The_Age_of_Kings_Coverart.png | 813780/ss_c13d14fd11f3deb2fa5f592cceb98db3d48ef10b | 813780/ss_8f30a6ae45244f12ebdb48f99393aa9c93aaa398
1996 | Quake |  | en/4/4c/Quake1cover.jpg | 2310/ss_e31f19558199f97dd40cdf8655e67e28018d849c | 2310/ss_3e486cb2013c5c6de74806826a26367194f452f3
1998 | Half-Life |  | en/f/fa/Half-Life_Cover_Art.jpg | 70/0000002344 | 70/0000002352
2002 | Warcraft III | warcraft 3 | en/6/66/WarcraftIII.jpg
2001 | Max Payne |  | en/4/4c/Maxpaynebox.jpg
2000 | Deus Ex |  | en/b/ba/Deus_Ex_%28game_box_art%29.jpg | 6910/0000001632 | 6910/0000001636
1998 | Spyro the Dragon | spyro | en/5/53/Spyro_the_Dragon.jpg | 996580/ss_d3398e9f6afc99bcc471bc85c419fe5cfbd8918f | 996580/ss_08eafc1dfc14b2869cd448e1442d9616e5252e3b
1972 | Pong |  | https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Signed_Pong_Cabinet.jpg/960px-Signed_Pong_Cabinet.jpg
1993 | Myst |  | en/6/6a/MystCover.png
1993 | SimCity 2000 | simcity | en/d/d4/SimCity_2000_Coverart.png
2003 | Star Wars: Knights of the Old Republic | kotor | en/1/11/Kotorbox.jpg | 32370/ss_a54ab126bac19558cf077a2b131da7773f952c0f | 32370/ss_41e5bed6736c83fe3ebd72b163f10102b24a1016`,
  },
  {
    era: "retro",
    origin: "fr",
    list: `1995 | Rayman |  | en/4/45/Rayman_1_cover.png
1991 | Another World |  | en/b/b9/Another_World_Coverart.png | 233550/ss_72559daf5b29da71ea9e1cd74a67e130552674f3 | 233550/ss_473155ec4ec15b63187d892bb96e0cb051d665cf
1992 | Flashback |  | en/8/8d/Flashback_cover.png
1992 | Alone in the Dark |  | en/7/73/Alone_in_the_Dark_boxart.jpg | 548090/ss_705a16547c4ac40a54a77cb979cffd111a907c90 | 548090/ss_b81cc36baeb213cd5605c8fa071477931cb457e3
1994 | Little Big Adventure | lba | en/8/83/Little_Big_Adventure.jpg | 397330/ss_7d2491755b20be8c9f2e2f2ef8727715a891fe0e | 397330/ss_d27d420edbec548f27f3c6fea53670fa786d2cc0`,
  },
];
