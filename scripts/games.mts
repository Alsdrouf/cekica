import type { Origin } from "../backend/src/contract.ts";

export type Games = {
  /** Les mauvais choix viennent de la même époque. */
  era: "recent" | "retro";
  origin: Origin;
  /**
   * Un jeu par ligne : Année | Réponse | variantes | jaquette | capture | capture. La jaquette est
   * sur Steam avec « steam: », à une adresse entière, ou sinon sur Wikipédia. Les captures sont sur Steam, et ont été
   * choisies une par une : ni nom du jeu, ni menu.
   */
  list: string;
};

export const games: readonly Games[] = [
  {
    era: "recent",
    origin: "fr",
    list: `2009 | Assassin's Creed II | assassin's creed | steam:33230/library_600x900_2x.jpg | 33230/ss_dd6a4d319cda32c24a4e16a0a62908e82673f458 | 33230/ss_ef44b9f703f71acfdeb728a497390d397084ee35
2013 | Assassin's Creed IV: Black Flag | assassin's creed, black flag | steam:242050/library_600x900_2x.jpg | 242050/ss_afb6f91bc96b51d0684bb4cbec4389b49dcb96db | 242050/ss_60b905d803c94cd1a1e02bd62eeb6f9e4ca2b3ec
2025 | Clair Obscur: Expedition 33 | expedition 33, clair obscur | steam:1903340/8b21381a43ac5a535a838f723815f8fe14ceaf7c/library_600x900_2x.jpg | 1903340/ss_483a27df5072beb3a4650634a764bda750fbcb82 | 1903340/ss_e49800e906e8a0f00707458c836567c933603bac
2013 | Rayman Legends | rayman | steam:242550/0782d002fa65af183a2fda2fc5f963059b33eaea/library_capsule_2x.jpg | 242550/6aafd4edc1ca27550361fb06f3832209a427e89c/ss_6aafd4edc1ca27550361fb06f3832209a427e89c | 242550/c6540fb9f9afbf51fd64d2be8fcf2728354c3c0f/ss_c6540fb9f9afbf51fd64d2be8fcf2728354c3c0f
2012 | Dishonored |  | steam:205100/library_600x900_2x.jpg | 205100/ss_409bb8591d4c8278815510d9be737b57dfc57e06 | 205100/ss_8d26f4f83fb598eed36bdb0c6ecb41962a64ccf7
2015 | Life Is Strange |  | steam:319630/library_600x900_2x.jpg | 319630/ss_2abb901703c73f9230d0ad42846c29d263825807 | 319630/ss_0e9be011d0a997c4e6ed09291bce9a625530762e
2018 | Detroit: Become Human | detroit | steam:1222140/library_600x900_2x.jpg | 1222140/ss_b1e2a185bea13cccfc662e1286912bcd6f4ee798 | 1222140/ss_f5625ad291da001ad04f19b6ef0d6c0a404d0c91
2019 | A Plague Tale | a plague tale innocence | steam:752590/library_600x900_2x.jpg | 752590/ss_8433438bf03b7f524e6cf3ac81e99e96be2188c8 | 752590/ss_ba6b32d1aa79e4d45b8fdc81b99bbfe30cf2b848
2018 | Dead Cells |  | steam:588650/library_600x900_2x.jpg | 588650/ss_e87e72a247918d8493892e035d5e1b4b84470d2f | 588650/ss_a8b0439ad7750cab1bdec86ecef0daa280e9f93f
2010 | Heavy Rain |  | steam:960910/library_600x900_2x.jpg | 960910/ss_1d8c498b4e3efc5faf10e327dfc2397146a04c75
2012 | Far Cry 3 | far cry | steam:220240/library_600x900_2x.jpg | 220240/07a887e5eab5e2a98aa7bacda6b2b489cc6d2e74/ss_07a887e5eab5e2a98aa7bacda6b2b489cc6d2e74 | 220240/21fa3fb592d0d1519716b12dc8fd192fe7bd687d/ss_21fa3fb592d0d1519716b12dc8fd192fe7bd687d
2011 | Rayman Origins | rayman | steam:207490/8510a9c91e14d414a2100a1066aaceec615e361d/library_capsule_2x.jpg | 207490/ss_85cf202b9edd002623c639bd3a4c5130798c400f | 207490/ss_f8985b35ffba2cbaf1b3e1e1b241246222bcf4ec
2003 | Beyond Good & Evil | bge | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Beyond%20Good%20_%20Evil%20%28USA%29%20%28En%2CFr%2CEs%29.png | 15130/0000004066 | 15130/0000004060
2003 | Prince of Persia : Les Sables du temps | prince of persia | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Prince%20of%20Persia%20-%20The%20Sands%20of%20Time%20%28USA%29%20%28En%2CFr%2CEs%29.png | 13600/0000003943 | 13600/0000003880
2014 | Watch Dogs |  | en/d/d9/Watch_Dogs_box_art.jpg | 243470/ss_e898214ffaeef618f63e4171a4bd415e7a1f391b | 243470/ss_ad985b3cf8444e2fe1867b388bf5658a5a2bc3bc
2015 | Rainbow Six Siege | rainbow six, r6 | steam:359550/5878a9291aaf2334e08424c6db8e9635d9fa05b4/library_capsule_2x.jpg | 359550/707f4f200fe1b17ffc10dc16f9d5388ba5788645/ss_707f4f200fe1b17ffc10dc16f9d5388ba5788645 | 359550/0d7b111d4b1530808b6a05ec9efd5776cdf09d4a/ss_0d7b111d4b1530808b6a05ec9efd5776cdf09d4a
2016 | Dishonored 2 |  | steam:403640/library_600x900_2x.jpg | 403640/ss_29982f240a3bca5bcf7f4a2150b88ea7de240df0 | 403640/ss_9d8023036ba415f2515d6d9d8cfc05c7b18e2382
2018 | Assassin's Creed Odyssey |  | steam:812140/library_600x900_2x.jpg | 812140/f0584a6081d10f4b4b611deea809dabada28b086/ss_f0584a6081d10f4b4b611deea809dabada28b086 | 812140/23039e3003448ee760030faf5e3bf8637f8d4063/ss_23039e3003448ee760030faf5e3bf8637f8d4063
2014 | Assassin's Creed Unity |  | steam:289650/library_600x900_2x.jpg | 289650/ss_42c6e1765549541d5576ec5bdb01cbc45f376444 | 289650/ss_adc858ddceb956fa7e653e6190957a4712f6c05e
2017 | Assassin's Creed Origins |  | steam:582160/library_600x900_2x.jpg | 582160/02dec4c679088c294cc2c8065c0ad73a56c735f9/ss_02dec4c679088c294cc2c8065c0ad73a56c735f9 | 582160/eccfa24f377396d5201da7ec2e11c293a73761bf/ss_eccfa24f377396d5201da7ec2e11c293a73761bf
2020 | Assassin's Creed Valhalla |  | steam:2208920/library_600x900_2x.jpg | 2208920/ss_c3bff917ead50268eb7708ef3bf30e07b58929e9 | 2208920/ss_103481084a59b34837113daf27c04679caf743f3
2018 | Far Cry 5 |  | steam:552520/17a8fde1e04966697669485d53f4c03d0afb7efd/library_capsule_2x.jpg | 552520/adb3bc1fbd7b17e19f875d37e93d198c6b6df76f/ss_adb3bc1fbd7b17e19f875d37e93d198c6b6df76f | 552520/0feffdaa629cd901e5b19a26361caaa55a3bc865/ss_0feffdaa629cd901e5b19a26361caaa55a3bc865
2022 | Sifu |  | steam:2138710/library_600x900_2x.jpg | 2138710/ss_9be1654f96e9fd6517fbe9107d76da245cbfaeb9 | 2138710/ss_7bb2181d3325dc2aca3c65c532baaef083e69118
2022 | Stray |  | steam:1332010/9c1bae81b2603c25ccf2a8f4944b3b58227005d7/library_capsule_2x.jpg | 1332010/ss_88e209a90c2039fa76bca6fa08c641365be38d50 | 1332010/ss_95ead64e0d31147f47f27ce828e8d5f52939dcf6
2021 | Road 96 |  | steam:1466640/library_600x900_2x.jpg | 1466640/ss_bce0d673243b261c04fa2714e6de291ee3ed1bd6 | 1466640/ss_2eea21298b48130fb2e4f175839d710f95686b88
2021 | Deathloop |  | steam:1252330/library_600x900_2x.jpg | 1252330/ss_647aa6706398334d384b98c92f177d83998f1017
2022 | A Plague Tale: Requiem | plague tale requiem | steam:1182900/library_600x900_2x.jpg | 1182900/ss_9cbcd6b81cc32ecf75b36f40b92157da78a19598 | 1182900/ss_fa576728d10fa09f16aa129dcad8b46e8b743ec4
2020 | Immortals Fenyx Rising |  | steam:2221920/library_600x900_2x.jpg | 2221920/ss_daf49fac61e819a694723ebe4569a61f93ba098f | 2221920/ss_5aee72d054c2b1e82803de174a4d486b08c9894d
2018 | The Crew 2 |  | steam:646910/library_600x900_2x.jpg | 646910/ss_34662385e6d2ab37b49eae52bee0800f5e2dc767 | 646910/ss_75f2de49e2e2d78bb6d3415bc3e1427b58d8a8c2
2002 | Syberia |  | steam:46500/library_600x900_2x.jpg | 46500/ss_501c62765e70e40218b9f75b85be8c3f26ecf06f | 46500/ss_85f7c039593596c20e230b5611f6bc0874261b6a`,
  },
  {
    era: "recent",
    origin: "us",
    list: `2013 | The Last of Us | tlou | steam:1888930/library_600x900_2x.jpg | 1888930/ss_3f1805ecddafacee7f61f87cb8e4624435a83ee3 | 1888930/ss_8cd55ab975b2e47f4d4d9a0da4ae6948040ef807
2011 | Skyrim | the elder scrolls, elder scrolls v skyrim | steam:489830/library_600x900_2x.jpg | 489830/ss_73c1a0bb7e1720c8a1847186c3ddd837d3ca7a8d | 489830/ss_8c7ecd394afb581b9b2137a3de04433f78fdf4ea
2015 | Undertale |  | steam:391540/library_600x900_2x.jpg | 391540/ss_b9018c41cea2bdfb150609bedfca99b16a5af02a | 391540/ss_9025a366676c26046b1d08e94ab1a73406aa11db
2018 | Deltarune |  | steam:1671210/library_600x900_2x.jpg | 1671210/ss_3fb0a253a8fa2f08a49f982d8c1e93c283e27f6d | 1671210/ss_373f7aa9cd0f38423fadc4de77dece8e488bb7b1
2018 | Red Dead Redemption 2 | red dead redemption, rdr2, red dead | steam:1174180/library_600x900_2x.jpg | 1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e | 1174180/ss_d1a8f5a69155c3186c65d1da90491fcfd43663d9
2004 | GTA San Andreas | gta, grand theft auto | steam:12120/library_600x900_2x.jpg | 12120/0000003308 | 12120/0000003312
2008 | GTA IV | gta 4, gta | steam:12210/library_600x900_2x.jpg | 12210/0000006361 | 12210/0000006372
2007 | Portal |  | steam:400/library_600x900_2x.jpg | 400/0000002584 | 400/0000002588
2016 | Doom |  | steam:379720/library_600x900_2x.jpg | 379720/ss_d7ee83faf64036494e4a817b8be55b044fbe7c6c | 379720/ss_edf8aef8c8648582ff89fab9a456e1b59f6c0621
2018 | God of War |  | steam:1593500/library_600x900_2x.jpg | 1593500/ss_1bd99270dcbd4ff9fe9c94b0d9c8ffc50ebb42c7 | 1593500/ss_8db3de5b5d611e50945268848de2889e1ed4ba84
2016 | Stardew Valley |  | steam:413150/library_600x900_2x.jpg | 413150/ss_64d942a86eb527ac817f30cc04406796860a6fc1 | 413150/ss_5e327e4cfc49d8137f8014e728eae3c0e6be2dca
2009 | Plants vs. Zombies | plantes contre zombies | steam:3590/library_600x900_2x.jpg | 3590/0000008164
2015 | Fallout 4 | fallout | steam:377160/library_600x900_2x.jpg | 377160/ss_910437ac708aed7c028f6e43a6224c633d086b0a | 377160/ss_2ea12b834396e30335d6442f9f6c67d3faea0599
2010 | Fallout: New Vegas | fallout | steam:22380/library_600x900_2x.jpg | 22380/ss_f703adcb9aa1d718a39288adf7d2e1b4dc0e568a
2007 | Uncharted |  | steam:1659420/library_600x900_2x.jpg | 1659420/ss_a1816dd536122dd740043c2b9440136503904215 | 1659420/ss_af9770abac008e4b94565082f4312c51488d3c90
2004 | World of Warcraft | wow | en/6/65/World_of_Warcraft.png
2016 | Overwatch |  | steam:2357570/be120b0cdc7ac98003c0848f443d3abef76337bd/library_capsule_2x.jpg | 2357570/2830b5babd473e7e76fa522d4c1858386d3acfb1/ss_2830b5babd473e7e76fa522d4c1858386d3acfb1 | 2357570/36bc6a7616cb5b732b520969d5be6483cc345e56/ss_36bc6a7616cb5b732b520969d5be6483cc345e56
2009 | Call of Duty: Modern Warfare 2 | call of duty, cod | steam:10180/library_600x900_2x.jpg | 10180/ss_7240600b8d19d9eebe7939bcc8d86f44e573db43 | 10180/ss_b93815c9b99f50c472def2c8934bc91210e83198
2004 | Half-Life 2 | half life | steam:220/ac2f074d790656a06ef8305bd54a6f64e9a70082/library_600x900_2x.jpg | 220/ss_0e499071a60a20b24149ad65a8edb769250f2921 | 220/ss_1ee62eeed05669128167c2f28c5ece55aa683191
2009 | Borderlands |  | steam:729040/library_600x900_2x.jpg | 729040/ss_ef109a2667cf7d690426e657ad3cc1990205aeea | 729040/ss_977abf41fb6aa33d750820eb9db826ae5d5d880a
2013 | Geometry Dash |  | steam:322170/library_600x900_2x.jpg | 322170/ss_0e841fa6622be28851d8aa9624bb0d727c533029
2014 | Five Nights at Freddy's | fnaf | en/1/12/FNAF1logo.jpg | 319510/ss_e2f3c17a4ef8d1ecde2eb5dbb93da89d0600f554
2020 | Hades |  | steam:1145360/library_600x900_2x.jpg | 1145360/ss_bcb499a0dd001f4101823f99ec5094d2872ba6ee | 1145360/ss_e0622b5a57521b76182d7e7e1ae47ee440edcf90
2012 | Journey |  | steam:638230/library_600x900_2x.jpg | 638230/ss_d4c7bfb15df749b78b6957320a4a23d71d531858 | 638230/ss_678009919bc0a5876ec7f4e60e8ec3070c090b58
2007 | Guitar Hero III | guitar hero | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Guitar%20Hero%20III%20-%20Legends%20of%20Rock%20%28USA%29.png
2011 | Terraria |  | steam:105600/library_600x900_2x.jpg | 105600/ss_8c03886f214d2108cafca13845533eaa3d87d83f | 105600/ss_ab3143003094dec454c5a76cc7d7948f17ca7517
2007 | BioShock |  | steam:7670/library_600x900_2x.jpg | 7670/0000002508 | 7670/0000002509
2013 | BioShock Infinite |  | steam:8870/c73390f2b81743697dbcba2ba88a91baf65aadc5/library_capsule_2x.jpg | 8870/ss_26e2d983948edfb911db3e0d2c3679900b4ef9fa | 8870/ss_37f25110f8d76335ddbc29a381bc6961e209acf6
2008 | Dead Space |  | steam:17470/library_600x900_2x.jpg | 17470/0000006487 | 17470/0000006486
2009 | Left 4 Dead 2 | left for dead 2, l4d2 | steam:550/library_600x900_2x.jpg | 550/ss_73ad69168a263ce585e4823d9607d901719ca3c5 | 550/ss_2eae29fbdfe8e5e8999b96d8bb28c5db70507968
2007 | Team Fortress 2 | tf2 | steam:440/library_600x900_2x.jpg | 440/0000002574 | 440/0000002575
2011 | Portal 2 |  | steam:620/library_600x900_2x.jpg | 620/ss_6a4f5afdaa98402de9cf0b59fed27bab3256a6f4 | 620/ss_ec35a739b4b33270eb170d9e561c5b016cba50a6
2018 | Among Us |  | steam:945360/library_600x900_2x.jpg | 945360/ss_9d11502fa973580a82b532b25f1901b8425c28f9 | 945360/ss_41c3f20fa1faf5c9c7548b38a22c449bcfa9bc5e
2015 | Rocket League |  | steam:252950/3793bfd47f98dfe1c0b79c596c4d697086bf905e/library_capsule_2x.jpg | 252950/23e7d4fcf10475923be9078e55b449b7fc9792d9/ss_23e7d4fcf10475923be9078e55b449b7fc9792d9 | 252950/3887a857b4384af1ccc13cb89bc3641d39733145/ss_3887a857b4384af1ccc13cb89bc3641d39733145
2013 | GTA V | gta 5, grand theft auto v | steam:271590/library_600x900_2x.jpg | 271590/ss_4627498ce6ec1516512468eecfb9f90b7fdf438b | 271590/ss_8afff4bbd275fe7ddd56e3b5dc77f6658acf207e
2006 | Bully | canis canem edit | steam:12200/library_600x900_2x.jpg | 12200/0000006056 | 12200/0000006067
2011 | L.A. Noire |  | steam:110800/library_600x900_2x.jpg | 110800/ss_1a056176128202e4d9d9921746b81a214da84324 | 110800/ss_8078b5dc36bc17f1de4be3a7b2576efa733608c3
2010 | Red Dead Redemption | red dead | steam:2668510/f5cf694ddab93ed2462a9e2f5e01064e121c5663/library_600x900_2x.jpg | 2668510/ss_05772b62ff72903c917ed271ee31fb540a334325 | 2668510/ss_b23f5fe259eed0aead274b670e357d087fa3b1f4
2006 | Oblivion | the elder scrolls iv | steam:22330/library_600x900_2x.jpg | 22330/0000009041 | 22330/0000009047
2023 | Starfield |  | steam:1716740/library_600x900_2x.jpg | 1716740/ss_c8594798fadfd8e042b2fc8afff7bcf4872c5198 | 1716740/ss_68f15d580bf91971f637be5e464bc803482d78f7
2021 | Halo Infinite |  | steam:1240440/5c09b42d3b89901b78c322bb366bb34a1123f468/library_capsule_2x.jpg | 1240440/11b6e12f4fe97f00ef37d4d9c7b730bfd5d07fdd/ss_11b6e12f4fe97f00ef37d4d9c7b730bfd5d07fdd | 1240440/2b1478c28ebdf38b5f8d82de0d72227cdaaf7bbb/ss_2b1478c28ebdf38b5f8d82de0d72227cdaaf7bbb
2018 | Sea of Thieves |  | steam:1172620/library_600x900_2x.jpg | 1172620/ss_ec623c77d75dfa098c622b547b1ab21ad4cae0a8 | 1172620/ss_d431abb7120aa4a6cbc0be82e5a2cdcca62917b2
2006 | Gears of War |  | en/8/82/Gears_of_war_cover_art.jpg
2019 | Slay the Spire |  | steam:646570/library_600x900_2x.jpg | 646570/ss_c171816f7ecd35b5b46d2fa27532f4c5b8ca3cc5 | 646570/ss_01aa3e7759e457bfbf2422f31c325d7b3ba8a6eb
2016 | Firewatch |  | steam:383870/library_600x900_2x.jpg | 383870/ss_c7e16bc8d5a6d40ab1f7c339395d26d8f6eb57ff | 383870/ss_eb64648f294463df89e55f9363cdf159aebcf11e
2019 | Outer Wilds |  | steam:753640/library_600x900_2x.jpg | 753640/ss_fe4a6504c49efa6e7cb9ecda7aeddb6f7451a2cc | 753640/ss_c624a6b8edca0d451605592edd927dbcc14917a8
2014 | Les Sims 4 | sims 4 | steam:1222670/library_600x900_2x.jpg | 1222670/ss_537683e5e29c2d6d02c64aa7321dcb26166f7d82 | 1222670/ss_2fc938d99a1e87893852cb2d2113478190607941
2016 | Civilization VI | civilization, civ 6 | steam:289070/library_600x900_2x.jpg | 289070/ss_7f598198526afc260d939a98af4d76d95f5349e4 | 289070/ss_36c63ebeb006b246cb740fdafeb41bb20e3b330d
2008 | Spore |  | steam:17390/library_600x900_2x.jpg | 17390/0000006442 | 17390/0000006448
2018 | Marvel's Spider-Man | spider-man, spiderman | steam:1817070/library_600x900_2x.jpg | 1817070/ss_427677cf78195df94702f0a963cd9eaeb9d8935a | 1817070/ss_5b5448df07bc74ba236f2c007fd0ec19cc1d22b6
2019 | Days Gone |  | steam:1259420/library_600x900_2x.jpg | 1259420/ss_4a1a39d5559909424ed36414070477a96c91e92c | 1259420/ss_e7254729cc5f28ac6fc9622209812705b782fbb9
2020 | Ghost of Tsushima |  | steam:2215430/library_600x900_2x.jpg | 2215430/ss_d60e16422fc1605181e0fedee3e2cfc1e02c750e | 2215430/ss_21d0dcbd4c37f7d3fadfafad3c6cd729d616ec7d
2019 | Apex Legends | apex | steam:1172470/b727d513ccbd272e35095089837d386176c59a97/library_capsule_2x.jpg | 1172470/61bab081f3fdc1373da42fa962497ed2ea760890/ss_61bab081f3fdc1373da42fa962497ed2ea760890 | 1172470/f591a8185a61079f0d43ef2a59002f00ef496ffd/ss_f591a8185a61079f0d43ef2a59002f00ef496ffd
2016 | Titanfall 2 |  | steam:1237970/library_600x900_2x.jpg | 1237970/ss_d5c13576c0ab4e6ca93b51aa39aa74271672e75f | 1237970/ss_9ed56a85aef47554156999dfbd4091d225da2a47
2019 | Star Wars Jedi: Fallen Order | jedi fallen order | steam:1172380/library_600x900_2x.jpg | 1172380/ss_cfad9481db1a3b68fb5fcb2298cfc74bcb6a469e | 1172380/ss_763dcc7434f072d6fdbb9037b4d37f4474e29d9b
2015 | Batman: Arkham Knight | arkham knight | steam:208650/library_600x900_2x.jpg | 208650/ss_5da3185e4f7da999300555747be6b84b8f16164f | 208650/ss_88b07767c3d67b3d5be85fb27c97527770a98e7e
2023 | Hogwarts Legacy | hogwarts legacy l'heritage de poudlard | steam:990080/dca9bb926befe37ff9754e3336cd9fe4c969c1e9/library_capsule_2x.jpg | 990080/ss_725bf58485beb4aa37a3a69c1e2baa69bf3e4653 | 990080/ss_df93b5e8a183f7232d68be94ae78920a90de1443
2013 | The Stanley Parable | stanley parable | steam:221910/library_600x900_2x.jpg | 221910/ss_523aa042385c6b1c8f6c9870ecffef18627d9064 | 221910/ss_18d2adf006de1720ac744348f4fb3b7e392b4968
2016 | Dead by Daylight | dbd | en/b/b7/Dead_by_Daylight_Steam_header.jpg | 381210/7a898338890f6e0aabf1c8c424a4f33c56c4e1e1/ss_7a898338890f6e0aabf1c8c424a4f33c56c4e1e1 | 381210/49c6658339950517b19f36fb49e6922cfaec8ef0/ss_49c6658339950517b19f36fb49e6922cfaec8ef0
2017 | Destiny 2 |  | steam:1085660/1aa20f983639643d7961f3ffcadf63bd3c49362f/library_capsule_2x.jpg | 1085660/d01f2b8da7c45f28011349fe023ffad3cedfa7a1/ss_d01f2b8da7c45f28011349fe023ffad3cedfa7a1 | 1085660/9ae9e66d390ec9f2fd1996b62b8459b44071c8e5/ss_9ae9e66d390ec9f2fd1996b62b8459b44071c8e5
2023 | Diablo IV | diablo 4 | steam:2344520/94a971a57dbfc1a8d9ddcb3ec39cfd93e2418d23/library_capsule_2x.jpg | 2344520/24952fc1c8779c9a7a555c01489c76f9814f70a7/ss_24952fc1c8779c9a7a555c01489c76f9814f70a7 | 2344520/8512b560be0ddef49cb0da366b7d2ddf5df18cab/ss_8512b560be0ddef49cb0da366b7d2ddf5df18cab
2016 | Far Cry Primal |  | steam:371660/library_600x900_2x.jpg | 371660/ss_5c7cae46a6f8ab3fc576164ac5ff758201b555db | 371660/ss_4994fd2b676f31004630e1b68e601f29a3640c70`,
  },
  {
    era: "recent",
    origin: "world",
    list: `2015 | The Witcher 3 | the witcher, witcher | steam:292030/dd1c19c4e41b120ddfa35734cc31f79254c25082/library_capsule_2x.jpg | 292030/78ecbfb8bc64b8e9d4a372f4a8ffa5069e9325d0/ss_78ecbfb8bc64b8e9d4a372f4a8ffa5069e9325d0 | 292030/8a97157ec7e4f3d458d70a0942779f093f404d8c/ss_8a97157ec7e4f3d458d70a0942779f093f404d8c
2017 | Hollow Knight |  | steam:367520/1eebc7e077ee345f126df35cd99c124273c4e4e3/library_capsule_2x.jpg | 367520/ss_47f3523dbea462aff2ca4bc9f605faaf80a792b2 | 367520/ss_92c7e8f34c00bdb455070ecdd5b746f0d2f6d808
2009 | Angry Birds |  | en/2/2d/Angry_Birds_promo_art.png
2020 | Cyberpunk 2077 | cyberpunk | steam:1091500/6399de67cce3cecadce7900e03f6e09ff910a235/library_capsule_2x.jpg | 1091500/ss_b529b0abc43f55fc23fe8058eddb6e37c9629a6a | 1091500/ss_429db1d013a0366417d650d84f1eff02d1a18c2d
2018 | Celeste |  | steam:504230/library_600x900_2x.jpg | 504230/ss_03bfe6bd5ddac7f747c8d2aa1a4f82cfd53c6dcb | 504230/ss_e0159d08620e917e632788c960d9593e5e7f431c
2017 | Cuphead |  | steam:268910/library_600x900_2x.jpg | 268910/ss_48477e4a865827aa0be6a44f00944d8d2a3e5eb9 | 268910/ss_1bfaa0d236aa99cdc31234aa7aad314898e3d10e
2010 | Mass Effect 2 | mass effect | steam:24980/library_600x900_2x.jpg | 24980/ss_e6aefc7a5e88c2a26061270ff91dfbed3938e196 | 24980/ss_a8886a0a281d2517e3ad190eab991d469d434312
2015 | Ori and the Blind Forest | ori | steam:387290/library_600x900_2x.jpg | 387290/ss_d0098e4878a61dcb363feadcf671076121252cca | 387290/ss_1a93517402752b73e79a3d77ad33d1c0bb452ce3
2012 | Hotline Miami |  | steam:219150/library_600x900_2x.jpg | 219150/ss_75386edf15a48d844dc28ffdc61eb5c458d68533
2023 | Baldur's Gate 3 | baldur's gate, bg3 | steam:1086940/library_600x900_2x.jpg | 1086940/ss_c73bc54415178c07fef85f54ee26621728c77504 | 1086940/ss_8fc5eba770b4a1639b31666908bdd2bbc1aa2ae4
2024 | Balatro |  | steam:2379780/library_600x900_2x.jpg
2018 | Subnautica |  | steam:264710/library_600x900_2x.jpg | 264710/ss_cebc378d2f7bc78978c21db4e3c5e12ccd067349 | 264710/ss_f0eeabe108c2bc2b3e370b9828fb280035b50db2
2018 | Gris |  | steam:683320/library_600x900_2x.jpg | 683320/ss_4fa618f5a2141d48a05716d43598a260235b0aaa | 683320/ss_973175ba1865c5716c5f37588d00ac135b7d34ba
2013 | Payday 2 | payday | steam:218620/e7aba53917eb9c188f83f1df103bc96f657a4b53/library_capsule_2x.jpg | 218620/ss_01fdd60d88bc24f48f688b6624dc42ce493bd76a
2017 | Horizon Zero Dawn | horizon | steam:1151640/library_600x900_2x.jpg | 1151640/ss_271f850eec3f96b22aa17be35b948268e0771c7f | 1151640/ss_15f5759c441e4e5f51e1a8ee333e4ab9df9aa783
2021 | Valheim |  | steam:892970/3dee2eb67bca0660c5ca3c9e1cfbdfc1063333ba/library_capsule_2x.jpg | 892970/ss_a600a7d4ca954543e22f571a9629521a13f82143 | 892970/ss_cd0262c5abf8a90ee5e1059acafc5a92b6be0e73
2021 | It Takes Two |  | steam:1426210/library_600x900_2x.jpg | 1426210/ss_a15164ddd357ab3c0b2aff575a6b215b2d91b406 | 1426210/ss_d7a931229cbf1cc25975bb5860cbde5b9bbc826a
2019 | Control |  | steam:870780/library_600x900_2x.jpg | 870780/ss_5a16ce565951479e142c56a23f19d88333d84945 | 870780/ss_c038bb7b20d72ba5d33cc95f7235aefa0b84a706
2010 | Alan Wake |  | steam:108710/library_600x900_2x.jpg | 108710/ss_959a9a23bba22c366f3addac83689a958c600082 | 108710/ss_d5204507866c6de70e126b14434bd9dd67dd5024
2010 | Limbo |  | steam:48000/library_600x900_2x.jpg | 48000/ss_d33513ed37acf1073ea92f182b76e165101bfdac | 48000/ss_c55254f1b9edbf9da5a91bfeb9d36a1b6512f412
2016 | Inside |  | steam:304430/library_600x900_2x.jpg | 304430/ss_b15d0a5c037198b5b9db6a82fedf5018f1b43de5 | 304430/ss_272578bb9b90c54609d7071765caa6de3eecdd39
2017 | Little Nightmares |  | steam:424840/61f07d0288ff0d62cfb718dcab0a0eb33d9241c0/library_capsule_2x.jpg | 424840/8942672a817424d426e65ade0253e428a3f449ee/ss_8942672a817424d426e65ade0253e428a3f449ee | 424840/fb2d90eee30e81b055f105f2250cd4db4ebd2224/ss_fb2d90eee30e81b055f105f2250cd4db4ebd2224
2016 | Human: Fall Flat | human fall flat | steam:477160/0790e8037c257bb29d9f333959756e2968469137/library_capsule_2x.jpg | 477160/777d3ec5b37dc1f3eea73a794d9308db3f381cf8/ss_777d3ec5b37dc1f3eea73a794d9308db3f381cf8 | 477160/8adad97c24e9a81c075e9fc8e98ac4ff342547f4/ss_8adad97c24e9a81c075e9fc8e98ac4ff342547f4
2023 | Lethal Company |  | steam:1966720/library_600x900_2x.jpg | 1966720/ss_568d97dfa9d8d3128157d84c9437030ccc1011b0 | 1966720/ss_27eb66c9d0e327f90915cef23b1377e9b10bc27b
2020 | Phasmophobia |  | steam:739630/496964d8e567331e777061cf0f12d084ee7bdd09/library_capsule_2x.jpg | 739630/e9b67c7a3744a36cd5cc29adc13c6caaa4172e26/ss_e9b67c7a3744a36cd5cc29adc13c6caaa4172e26 | 739630/ec30a770064ea10c2bcfb1b3002a3dbd086be516/ss_ec30a770064ea10c2bcfb1b3002a3dbd086be516
2017 | PUBG | playerunknown's battlegrounds | steam:578080/36a1a274b3a7870e475ea1e110e58db8a0803c41/library_600x900_2x.jpg | 578080/c16e2f2d122cae77a1cbaca19263df0f2d2214fa/ss_c16e2f2d122cae77a1cbaca19263df0f2d2214fa | 578080/faa4f9f6caa9613f07fd1193a143f66e0fac489c/ss_faa4f9f6caa9613f07fd1193a143f66e0fac489c
2018 | Rust |  | steam:252490/library_600x900_2x.jpg | 252490/ss_1c2d0d1eefee54f0c67626c74eb21699bbb0ef52 | 252490/ss_0e646f1a70e5cb8eed00efef8adb9579d40d5b2e
2016 | No Man's Sky |  | steam:275850/2012c0098b08cdff7665a6a808e218b1ab1c6399/library_capsule_2x.jpg | 275850/6c2ddcffe192b0e155a69aa2a1dd3f33b863033d/ss_6c2ddcffe192b0e155a69aa2a1dd3f33b863033d | 275850/ss_d4884d4d208b3f6a3ecef898559da7a36102fc70
2015 | Cities: Skylines |  | steam:255710/library_600x900_2x.jpg | 255710/ss_0754001c88ad4dbfff92faf9a97e8d87cf3f8840 | 255710/ss_013b26f27484941d4edbd406f8df5b5238f120df
2020 | Factorio |  | steam:427520/library_600x900_2x.jpg | 427520/ss_2533e54b0bd90a29adbedb60108ed277536ad445 | 427520/ss_171f398a8e347fad650a9c1b6c3b77c612781510
2013 | Papers, Please | papers please | steam:239030/library_600x900_2x.jpg | 239030/ss_4b50458fbc4afe2917803b59a35afb3e5d61c960 | 239030/ss_c133e1bf1da17a3f3719c74696c61da23e38eefe
2016 | Superhot |  | steam:322500/library_600x900_2x.jpg | 322500/ss_ae4a994de7b15e3cec3e56ae714cf7a44c7188cf | 322500/ss_f027e1abfd94f4f84f9a0c7520a8238a5533b59b
2022 | Vampire Survivors |  | steam:1794680/96947acc36ca29e24084ffb5858062d478c2ce6b/library_capsule_2x.jpg | 1794680/ss_6c55afe36be2a7784bf18cb9b3218321ae2d10e5 | 1794680/ss_054159adc52856d066d48bda02866da524c43439
2022 | Tunic |  | steam:553420/library_600x900_2x.jpg | 553420/ss_9c0184ba83022786f74f4a70ebae5c47d2a3c35c | 553420/ss_cce46eba03270e47fab2f955ec148c43f71fdb49
2019 | Metro Exodus |  | steam:412020/library_600x900_2x.jpg | 412020/ss_f0297eacbfb4266f311a8cb4137e4ef8b7cdd00b | 412020/ss_23815433fdd4a63064da79222fdefb569eeafaba
2015 | Dying Light |  | steam:239140/b962a5213054357b157b0fe45bf9db41b5739886/library_600x900_2x.jpg | 239140/ss_488226f013287012e0feaed2fb7799dbe038fd00 | 239140/ss_e31d8536ca5c947c8cbf6486473f50c3c27ee255
2018 | Frostpunk |  | steam:323190/library_600x900_2x.jpg | 323190/ss_710aea3085400765ce450261ecb405ab1207552c | 323190/ss_a14917814ab134f26326aca4b97dadf1c9db060b
2018 | Kingdom Come: Deliverance | kingdom come | steam:379430/e9ea7b1f4d8339f44e517963039a5a5544176497/library_capsule_2x.jpg | 379430/ss_ec23caf08c667e41e29154130141fb9647769e2e | 379430/ss_a68d90b54017263f56d61a5263c7fc03b392d94f
2010 | Mafia II | mafia 2 | steam:50130/library_600x900_2x.jpg | 50130/ss_acc7b0730666a21315abd2f4c857aae20ec0f006 | 50130/ss_30a72d755616c5ff7ee397e5a9d3470331715908
2012 | Euro Truck Simulator 2 | euro truck simulator | steam:227300/library_600x900_2x.jpg | 227300/edbff61a062a49d1d97269e53b8afbffde05bb24/ss_edbff61a062a49d1d97269e53b8afbffde05bb24 | 227300/54100267623179f54731048c91add16c1c3d3d1e/ss_54100267623179f54731048c91add16c1c3d3d1e
2013 | Tomb Raider (2013) | tomb raider | steam:203160/6cf7bf60b8dbbbcf693f0456819bbdcfe6187c8c/library_capsule_2x.jpg | 203160/ss_c93f9a97f2fd890f21c829cf8781850484eec7f3 | 203160/ss_73efb9bc2ccd0b783fb6408339495780cac87446
2021 | Hitman 3 |  | steam:1659040/893b14fe999e64777ad2660cf88c52f1f403053f/library_capsule_2x.jpg | 1659040/ss_97513d1ab3bb33c832f29b879067a2c2ebd4d238 | 1659040/ss_0d982ccc2b91093d71a7ae607e7ae0542651bc79
2019 | Disco Elysium |  | steam:632470/library_600x900_2x.jpg | 632470/ss_b3694e99ffdb686d1bbbbe16a540d3d2ccd509c4 | 632470/ss_b1205caa224a0dea0d141c2d6f7db4240cd5dbb7
2014 | Goat Simulator |  | steam:265930/library_600x900_2x.jpg | 265930/ss_0f0e9008ba21b5eed106147cdc355d3c7bad683a | 265930/ss_f25cd182b8ffdb058b940c401835da2b88292632
2004 | Fable |  | https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Fable%20%28USA%2C%20Europe%29.png
2025 | Hollow Knight: Silksong | silksong | steam:1030300/5a63944159e3d0bf21246b87faaaf87bed08ce36/library_capsule_2x.jpg | 1030300/26950369fe4b03c2268620eb9815c8a246aa0b06/ss_26950369fe4b03c2268620eb9815c8a246aa0b06 | 1030300/d1a893ec6357b347a55ed929833ba793b57a79d2/ss_d1a893ec6357b347a55ed929833ba793b57a79d2
2024 | Black Myth: Wukong | wukong | steam:2358720/library_600x900_2x.jpg | 2358720/ss_524a39da392ee83dde091033562bc719d46b5838 | 2358720/ss_63477e8ce2c0582b81c6ed576377d78e692b5642
2020 | Fall Guys |  | steam:1097150/library_600x900_2x.jpg
2011 | Batman: Arkham City | arkham city | steam:200260/library_600x900_2x.jpg | 200260/ss_bc35461cdb76b0bb993939a254923110cd461ae7 | 200260/ss_52f74c49e620871e78d09185d22f89a98438cfe4
2021 | Forza Horizon 5 | forza | steam:1551360/library_600x900_2x.jpg | 1551360/ss_49297af1ddef7779e644c2deb1df611a5f5cd344 | 1551360/ss_1da0673f82eccc3c9d222237dec40e36bf10eef3
2019 | Untitled Goose Game |  | steam:837470/library_600x900_2x.jpg | 837470/ss_deb5b83b07d3f7c1050ea46b51117109da06952b | 837470/ss_7576323f465966792d0fb021acf5a8a81a16e9f9
2013 | Don't Starve |  | steam:219740/acc82e10cbc30c9a9862036d43ce02346a1d1dbf/library_capsule_2x.jpg | 219740/ss_3d32a04e77363f3c8179a319de6f90ac1b8b2e0e | 219740/ss_2f9a5a4499c1b564d089725ec7d9471f5cc3f49e`,
  },
  {
    era: "recent",
    origin: "jp",
    list: `2005 | Shadow of the Colossus |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Shadow%20of%20the%20Colossus%20%28USA%29.png
2020 | Animal Crossing: New Horizons | animal crossing | en/1/1f/Animal_Crossing_New_Horizons.jpg
2022 | Elden Ring |  | steam:1245620/library_600x900_2x.jpg | 1245620/ss_ef61b771ee6b269b1f0cb484233e07a0bfb5f81b | 1245620/ss_c494372930ca791bdc6221eca134f2270fb2cb9f
2011 | Dark Souls |  | steam:570940/library_600x900_2x.jpg | 570940/ss_f1617a419eb3b0cd877ec71230c59aa2672b62dc
2016 | Persona 5 | persona | steam:1687950/library_600x900_2x.jpg | 1687950/ss_56f354736174fdb01b7b295b587ca72ca9254df7
2017 | NieR: Automata | nier | steam:524220/library_600x900_2x.jpg | 524220/ss_a6d164452c1aa00a0d7b7ca31aa76d787853b39e
2019 | Devil May Cry 5 | devil may cry, dmc | steam:601150/library_600x900_2x.jpg
2004 | Monster Hunter |  | steam:582010/library_600x900_2x.jpg | 582010/ss_6b4986a37c7b5c185a796085c002febcdd5357b5
2006 | Wii Sports | wii | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Wii%20Sports%20%28USA%29.png
2018 | Super Smash Bros. Ultimate | super smash bros, smash bros | https://ssb.wiki.gallery/images/thumb/1/15/Super_Smash_Bros_Ultimate_Box_Art.png/800px-Super_Smash_Bros_Ultimate_Box_Art.png
2015 | Splatoon |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Boxarts/Splatoon%20%28USA%29%20%28En%2CFr%2CEs%29.png
2013 | Metal Gear Rising | metal gear | steam:235460/library_600x900_2x.jpg
2017 | Zelda: Breath of the Wild | the legend of zelda, zelda, breath of the wild, botw | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Breath%20of%20the%20Wild%20%28USA%29%20%28En%2CFr%2CEs%29.png
2007 | Super Mario Galaxy | mario, super mario, mario galaxy | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Super%20Mario%20Galaxy%20%28USA%29.png
2015 | Bloodborne |  | en/6/68/Bloodborne_Cover_Wallpaper.jpg
2019 | Sekiro | sekiro shadows die twice | steam:814380/library_600x900_2x.jpg | 814380/ss_1e6f5540866a5564d65df915c22fe1e57e336a6f | 814380/ss_0f7b0f8ed9ffc49aba26f9328caa9a1d59ad60f0
2005 | Resident Evil 4 | re4 | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Resident%20Evil%204%20%28USA%29.png | 2050650/ss_69810f4cd155912fdfdd21da70181df7d454c874 | 2050650/ss_5a4297e594297a13f1f4c665966eb3d88d37b58d
2021 | Resident Evil Village | resident evil 8 | steam:1196590/library_600x900_2x.jpg | 1196590/ss_d25704b01be292d1337df4fea0fba2aab322b58a | 1196590/ss_363d9c05ee0a974b766938610a3352e7a89b9c92
2017 | Resident Evil 7 |  | steam:418370/library_600x900_2x.jpg | 418370/ss_d07fd9fca3644350782356667ce78d436c574680 | 418370/ss_4ba2efde83e86ad41dd962b6802c45029efbe75d
2016 | Final Fantasy XV | final fantasy 15 | steam:637650/library_600x900_2x.jpg | 637650/ss_027c07e0951b3f6fd829f11b6be425fe86097e0a | 637650/ss_923b1dc7d9f36221e92a2906a899ff308b07ca04
2023 | Final Fantasy XVI | final fantasy 16 | steam:2515020/library_600x900_2x.jpg | 2515020/ss_cd52855dc62ce1488379d7f831acd4423b05c02a | 2515020/ss_8f22781f1fbea926f39157b5f6600cbbdbe7f930
2008 | Persona 4 | persona 4 golden | steam:1113000/library_600x900_2x.jpg | 1113000/ss_949196116c67aa963863a94def5a810a6d12979c | 1113000/ss_e772d1ad98a07b52e4434ef0fe1e8251e5908629
2015 | Yakuza 0 |  | steam:638970/library_600x900_2x.jpg | 638970/ss_8c1431af6d1ae4a6ee3bdd10e326a7822713b24f
2006 | Okami |  | steam:587620/library_600x900_2x.jpg | 587620/ss_71f6af1f989df2aa6bc4e07a9ae407609c264b2e | 587620/ss_cd53a4f4e19997789b43d4ffbfae495a338da93e
2009 | Bayonetta |  | steam:460790/library_600x900_2x.jpg | 460790/ss_a6089219457a3e0ce669bbbfd149ce6ffaebf260 | 460790/ss_baff7f9887a08f4317d30014caea47573d0edb0a
2023 | Street Fighter 6 |  | steam:1364780/68211efdd07a0e530070fe5a620cc8cab54cb17b/library_600x900_2x.jpg | 1364780/ss_387137f8cccb048c35a8685634372e97785d40aa | 1364780/ss_2cfc2472e7ff99fd354935135d91e36e81951795
2024 | Tekken 8 |  | steam:1778820/library_600x900_2x.jpg | 1778820/ss_b0b4c57e786656b4232b9ec51f3e04f73e88d843 | 1778820/ss_c1c0d6535d7a610ec655e9b8f3d1cae877375a7e
2024 | Dragon's Dogma 2 |  | steam:2054970/library_600x900_2x.jpg | 2054970/ss_f419f8b6577558b40ce8c384f4bfaabbf44c8a8e | 2054970/ss_7818dbd3504400f13f5924adc9d81999b791e87b
2017 | Dragon Quest XI |  | steam:1295510/library_600x900_2x.jpg | 1295510/ss_286231a4b81eb6dabd5c75927751ebcf9baa7d98 | 1295510/ss_cbacd41d2dcdcb3737200661714d8f4557441907
2010 | Danganronpa |  | steam:413410/library_600x900_2x.jpg | 413410/ss_ea6543e065554db862f5a6a31505131fcb3e40b7 | 413410/ss_77151e20eff1a063158b200f12a263d630dc4522
2005 | Phoenix Wright: Ace Attorney | ace attorney, phoenix wright | steam:787480/library_600x900_2x.jpg | 787480/ss_cddc179707157d576350fe087c1a887509c72139 | 787480/5841ea698a77d85ae1a4cf8a3b60867c9aec1ed6/ss_5841ea698a77d85ae1a4cf8a3b60867c9aec1ed6
2017 | Sonic Mania |  | steam:584400/library_600x900_2x.jpg | 584400/ss_27efb8f61892a9bd732952c76dae9dd7ad1b6748 | 584400/ss_72b7374ba1d4978c2b5e7c74c2e56aecc33b0d3c
2022 | Sonic Frontiers |  | steam:1237320/library_600x900_2x.jpg | 1237320/ss_2b77ee8ba5497f29409d1110dd3010161be3da91 | 1237320/ss_b355860697bafd2a16e77b97be27ffaf5c9b6609
2015 | Metal Gear Solid V | mgs5, mgsv | steam:287700/library_600x900_2x.jpg | 287700/ss_93e3cc8bdf570f59e36d598e78fb6a387424e16a | 287700/ss_208e1d631754733bf659f6d454121de773ca34ba
2018 | Octopath Traveler |  | steam:921570/library_600x900_2x.jpg | 921570/ss_d9c13a8f046e48ae57a2f2d6d134850410fe4932 | 921570/ss_4e3218569723259a23262ec23cb0ebb6226e46b2
2023 | Armored Core VI | armored core | steam:1888160/library_600x900_2x.jpg | 1888160/ss_ef41adedb3c5c5977b60ae255440c4bdcc9b6f52 | 1888160/ss_15c13c66ab68af7fc733afb0bd0bd3358e6e842f
2016 | Dark Souls III | dark souls 3 | steam:374320/library_600x900_2x.jpg | 374320/ss_5efd318b85a3917d1c6e717f4cb813b47547cd6f | 374320/ss_da36c88ae35d4f20c9d221a79592b31c080521d2
2021 | Tales of Arise |  | steam:740130/960b6585abd4d02af0ca81733e0859b25e918f4b/library_capsule_2x.jpg | 740130/ss_ff3e713e134572734fdc55adcb6043e2652f0506 | 740130/ss_a6d09916ccb77d803b52286e286ec1febd858c2c
2024 | Palworld |  | steam:1623730/2c4ce5991d467cac62a041965f825fde0698c5da/library_capsule_2x.jpg | 1623730/ss_b3cea7c9f04a67d784d4c6a0c157a11d6268b189 | 1623730/ss_f81b7c4f20be3b99f76a1415c4cdb9b444c99b97
2019 | Death Stranding |  | steam:1850570/library_600x900_2x.jpg | 1850570/ss_f64a1140651ff5af30eb63bb6e5b41753d00a98e | 1850570/ss_73eb002b5070299aae3727bd07ce6d51e4a82b10
2017 | Super Mario Odyssey | mario odyssey | https://mario.wiki.gallery/images/thumb/3/37/SuperMarioOdyssey_-_NA_boxart.jpg/800px-SuperMarioOdyssey_-_NA_boxart.jpg
2023 | Super Mario Bros. Wonder | mario wonder | https://mario.wiki.gallery/images/thumb/9/9e/SMBW_box_NA.png/800px-SMBW_box_NA.png
2014 | Mario Kart 8 | mario kart | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Boxarts/Mario%20Kart%208%20%28USA%29.png
2008 | Mario Kart Wii | mario kart | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Mario%20Kart%20Wii%20%28USA%29.png
2023 | Zelda: Tears of the Kingdom | tears of the kingdom, totk | en/f/fb/The_Legend_of_Zelda_Tears_of_the_Kingdom_cover.jpg
2006 | Zelda: Twilight Princess | twilight princess | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Twilight%20Princess%20%28USA%29.png
2006 | Pokémon Diamant et Perle | pokemon | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Pokemon%20-%20Diamond%20Version%20%28USA%2C%20Australia%29%20%28Rev%205%29.png
2019 | Pokémon Épée et Bouclier | pokemon | en/f/fa/Pok%C3%A9mon_Sword_and_Shield.jpg
2007 | Professeur Layton et l'Étrange Village | professeur layton, layton | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Professor%20Layton%20and%20the%20Curious%20Village%20%28USA%2C%20Australia%29.png
2005 | Nintendogs |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Nintendogs%20-%20Lab%20_%20Friends%20%28USA%29.png
2005 | Programme d'entraînement cérébral du Dr Kawashima | dr kawashima, entrainement cerebral, brain age | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Brain%20Age%20-%20Train%20Your%20Brain%20in%20Minutes%20a%20Day!%20%28USA%29.png
2007 | Wii Fit |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Wii%20Fit%20%28USA%29%20%28En%2CFr%2CEs%29.png
2019 | Fire Emblem: Three Houses | fire emblem | https://cdn.fireemblemwiki.org/0/0f/Ba_america_fe16.png
2019 | Luigi's Mansion 3 | luigi's mansion | https://mario.wiki.gallery/images/thumb/5/59/Luigi%27s_Mansion_3_Boxart.jpg/800px-Luigi%27s_Mansion_3_Boxart.jpg
2023 | Pikmin 4 | pikmin | https://pikmin.wiki.gallery/images/thumb/8/84/Pikmin_4_Box_Art.jpg/800px-Pikmin_4_Box_Art.jpg
2021 | Metroid Dread | metroid | en/f/f7/Metroid_Dread_Banner.png
2022 | Gran Turismo 7 | gran turismo | en/1/14/Gran_Turismo_7_cover_art.jpg
2022 | Kirby et le monde oublié | kirby | https://cdn.wikirby.com/3/37/KatFL_Boxart_NA.jpg
2015 | Super Mario Maker | mario maker | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii_U/master/Named_Boxarts/Super%20Mario%20Maker%20%28USA%29%20%28En%2CFr%2CEs%29.png`,
  },
  {
    era: "retro",
    origin: "jp",
    list: `2002 | Kingdom Hearts |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Kingdom%20Hearts%20%28USA%29.png | 2552430/ss_7fec87ad80856a7a3f4cf487cd70ce3a2ad8b280 | 2552430/ss_9cd43d79e8206460e989d653fa4461c1c9cfc849
1985 | Super Mario Bros. | mario, super mario | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Super%20Mario%20Bros.%20%28World%29.png
1986 | The Legend of Zelda | zelda | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20%28USA%29.png
1998 | Zelda: Ocarina of Time | zelda, the legend of zelda, ocarina of time | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Ocarina%20of%20Time%20%28USA%29.png
1997 | Final Fantasy VII | final fantasy, ff7 | steam:39140/library_600x900_2x.jpg | 39140/ss_66be6e5bf8944148fe2e1fe7aa5d4c41e6e0f9e0 | 39140/ss_9f7fa3ac47939dc215dc811cb64be61a96fb8ebb
2001 | Final Fantasy X | final fantasy, ffx, ff10 | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Final%20Fantasy%20X%20%28USA%2C%20Canada%29.png | 359870/ss_6c7ece776d88f1a7252a08321dbdf1c9ee0e48e9 | 359870/ss_3d49e5bb0e2de8e2458c77744abf476115ff85bb
1991 | Sonic the Hedgehog | sonic | https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Sonic%20The%20Hedgehog%20%28USA%2C%20Europe%29.png
1991 | Street Fighter II | street fighter | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Street%20Fighter%20II%20%28USA%29.png
1996 | Pokémon Rouge et Bleu | pokemon | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Red%20Version%20%28USA%2C%20Europe%29%20%28SGB%20Enhanced%29.png
1998 | Metal Gear Solid | mgs, metal gear | steam:2131630/library_600x900_2x.jpg | 2131630/ss_2892251da61c53970b78a36828cbe04a55120548
1996 | Mario Kart 64 | mario kart | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Mario%20Kart%2064%20%28USA%29.png
2001 | Silent Hill 2 | silent hill | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Silent%20Hill%202%20%28USA%29%20%28En%2CJa%29%20%28v1.20%29.png | 2124490/ss_b20363454a190d737e5ff8e6410d66f0034bd807 | 2124490/ss_7ba4f2993853179e3049a7f56d7b690b892f33bf
1986 | Castlevania |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Castlevania%20%28USA%29.png
1988 | Mega Man 2 | mega man, megaman | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Mega%20Man%202%20%28USA%29.png
1995 | Chrono Trigger |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Chrono%20Trigger%20%28USA%29.png | 613830/ss_b92c46019720da5518bf69492c1f646f9c67dc29 | 613830/ss_96e32d319c4a6e86e73c2c4dd77bd964480a44d4
1980 | Pac-Man | pacman | https://raw.githubusercontent.com/libretro-thumbnails/Atari_-_2600/master/Named_Boxarts/Pac-Man%20%28USA%29.png
1992 | Kirby |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Kirby%27s%20Dream%20Land%20%28USA%2C%20Europe%29.png
1994 | Donkey Kong Country | donkey kong | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Donkey%20Kong%20Country%20%28USA%29.png
1997 | Tekken 3 | tekken | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Tekken%203%20%28USA%29.png
1990 | F-Zero | f zero | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/F-Zero%20%28USA%29.png
1996 | Super Mario 64 | mario, super mario | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Super%20Mario%2064%20%28USA%29.png
1998 | Resident Evil 2 | resident evil | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Resident%20Evil%202%20%28USA%29%20%28Disc%201%29.png | 883710/ss_1392581cd29817e44099cf05416b70ffb159c58b | 883710/ss_153bd5afa0b45e74b0242a3805dc29aab9f1685e
1990 | Super Mario World | mario | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Super%20Mario%20World%20%28USA%29.png
1992 | Super Mario Kart | mario kart | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Super%20Mario%20Kart%20%28USA%29.png
1988 | Super Mario Bros. 3 | super mario | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Super%20Mario%20Bros.%203%20%28USA%29.png
2002 | Super Mario Sunshine | mario sunshine | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Super%20Mario%20Sunshine%20%28USA%2C%20Canada%29.png
2001 | Super Smash Bros. Melee | smash bros, super smash bros | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Super%20Smash%20Bros.%20Melee%20%28USA%29%20%28En%2CJa%29.png
1991 | Zelda: A Link to the Past | a link to the past | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20A%20Link%20to%20the%20Past%20%28USA%29.png
2000 | Zelda: Majora's Mask | majora's mask | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Majora%27s%20Mask%20%28USA%29.png
2002 | Zelda: The Wind Waker | wind waker | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20The%20Wind%20Waker%20%28USA%2C%20Canada%29.png
1994 | Super Metroid | metroid | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Super%20Metroid%20%28Japan%2C%20USA%29%20%28En%2CJa%29.png
2002 | Metroid Prime | metroid | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Metroid%20Prime%20%28USA%29.png
1997 | Star Fox 64 | star fox, lylat wars | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Star%20Fox%2064%20%28USA%29.png
1994 | Final Fantasy VI | ff6 | steam:1173820/library_600x900_2x.jpg | 1173820/ss_a68b7f61da8e43d8d8da22a5cd0e5a1eced1edee | 1173820/ss_8d504be1d445d8757ab5bf0a84ed2e111ddc6947
1999 | Final Fantasy VIII | ff8 | steam:39150/library_600x900_2x.jpg | 39150/ss_1b9e185bcc1b15e891e1f2927de820bf83bf1149 | 39150/ss_78b4237da2acd33fe7c848950b28f00d9684070e
2000 | Final Fantasy IX | ff9 | steam:377840/library_600x900_2x.jpg | 377840/ss_6647e64e75874c91bcb797d5d98ddcfea24dd3d6 | 377840/ss_fe4fbd8ac03bd989739f3ccff2a19aba91b4d883
1997 | Gran Turismo |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Gran%20Turismo%20%28USA%29.png
1978 | Space Invaders |  | https://raw.githubusercontent.com/libretro-thumbnails/Atari_-_2600/master/Named_Boxarts/Space%20Invaders%20%28USA%29.png
1981 | Donkey Kong |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Donkey%20Kong%20%28World%29%20%28Rev%201%29.png
1983 | Bomberman |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Bomberman%20%28USA%29.png
1996 | Metal Slug | metal slug 1 | steam:366250/library_600x900_2x.jpg | 366250/ss_4034154ab7d1a5d15379ebd7092206204d9ae6c7 | 366250/ss_47e4b29f2b970667b8427a5dacd2d16e44f5cf18
1999 | Shenmue |  | steam:758330/library_600x900_2x.jpg | 758330/ss_e4f079c1d223a9f6179574c79b4c670980d1fae4
2000 | Jet Set Radio |  | steam:205950/library_600x900_2x.jpg | 205950/ss_96376dca753551169dda10976bee7c35c4e92ae4 | 205950/ss_7cb0792b69691824a45930072aae74a6d08d7a84
2001 | Sonic Adventure 2 | sonic | steam:213610/library_600x900_2x.jpg | 213610/ss_4be4624b9d7f049129f83113074ebf335e193539 | 213610/ss_90a1671625c5965dbfdb4ef6b31d5a6b6b222935
1992 | Sonic the Hedgehog 2 | sonic 2 | https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Sonic%20The%20Hedgehog%202%20%28World%29.png
1999 | Pokémon Or et Argent | pokemon | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Color/master/Named_Boxarts/Pokemon%20-%20Gold%20Version%20%28USA%2C%20Europe%29%20%28SGB%20Enhanced%29%20%28GB%20Compatible%29.png
1996 | PaRappa the Rapper | parappa | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/PaRappa%20the%20Rapper%20%28USA%29%20%28En%2CFr%2CDe%2CEs%2CIt%29.png
2001 | Metal Gear Solid 2 | mgs2 | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Metal%20Gear%20Solid%202%20-%20Sons%20of%20Liberty%20%28USA%29.png
1999 | Silent Hill |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Silent%20Hill%20%28USA%29.png
2001 | Luigi's Mansion |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Luigi%27s%20Mansion%20%28USA%2C%20Canada%29.png
2001 | Ikaruga |  | steam:253750/5641e630ea3a5aa74eedb364652d041674286db9/library_capsule_2x.jpg | 253750/ss_e7c98893ad0a17250ad50075fba6efa12fcc5f7a
1987 | Contra |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Contra%20%28USA%29.png
2001 | Animal Crossing |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Animal%20Crossing%20%28USA%2C%20Canada%29.png
2001 | Devil May Cry |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Devil%20May%20Cry%20%28USA%29.png | 631510/ss_d54326db7cb0999850dbb81e6c5080e237e204b8 | 631510/ss_354ad36add032808ddfee5c9d6596faabfa8c024
1999 | Dino Crisis |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Dino%20Crisis%20%28USA%29.png
1984 | Duck Hunt |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/Duck%20Hunt%20%28World%29.png`,
  },
  {
    era: "retro",
    origin: "world",
    list: `1984 | Tetris |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Tetris%20%28World%29%20%28Rev%201%29.png
2002 | Battlefield 1942 | battlefield | en/2/27/Battlefield_1942_Box_Art.jpg
1996 | Tomb Raider |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Tomb%20Raider%20%28USA%29.png | 2478970/ss_fd88ae668700a7e33697f5e229457c68f7126902 | 2478970/ss_482bfaa64a98cbcebdbcef07f3a3c96f7b3fb56f
1995 | Worms |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Worms%20%28USA%29.png
1991 | Lemmings |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/Lemmings%20%28USA%29.png
1997 | GoldenEye 007 | goldeneye | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/GoldenEye%20007%20%28USA%29.png
1998 | Banjo-Kazooie |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Banjo-Kazooie%20%28USA%29.png
1999 | RollerCoaster Tycoon |  | steam:285310/library_600x900_2x.jpg | 285310/ss_12036337fe569dee7853cdd275808b49c0f7339d | 285310/ss_ab352fdbae4a5ec730ece2fde6346f9c5ca69fa4
2002 | Mafia |  | steam:40990/library_600x900_2x.jpg | 40990/ss_b9fc2a0dcbf37124eaa31eaced914f0cf5d43071 | 40990/ss_ae0e237a63d7939ca3adcdc3dca12db2ee50b0d6`,
  },
  {
    era: "retro",
    origin: "us",
    list: `2000 | Diablo II | diablo | en/d/d5/Diablo_II_Coverart.png
2001 | Halo |  | https://raw.githubusercontent.com/libretro-thumbnails/Microsoft_-_Xbox/master/Named_Boxarts/Halo%20-%20Combat%20Evolved%20%28USA%29.png | 976730/ss_62bbd86f4735893ef6cd53206cf8c93f87eb86ec | 976730/ss_030f1a6464b746bee4ef97893e04d4360bbd4f21
2000 | Les Sims | the sims, sims | steam:3314060/4c790aa77af4f8b8e205809f90ab13878df4e769/library_600x900_2x.jpg | 3314060/d289293ae1b654bfa18fa9ead5aeaa1813d0c5c3/ss_d289293ae1b654bfa18fa9ead5aeaa1813d0c5c3 | 3314060/0624db5c639beaad3b916a4525c85004df61f2c0/ss_0624db5c639beaad3b916a4525c85004df61f2c0
1999 | Tony Hawk's Pro Skater | tony hawk | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Tony%20Hawk%27s%20Pro%20Skater%20%28USA%29.png | 2395210/ss_7433f500da1eb802c52bb71b02fdb72326246651
1996 | Crash Bandicoot |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Crash%20Bandicoot%20%28USA%29.png | 731490/ss_6df148c304cc75e3e6a064f74897b098b93e7999 | 731490/ss_c65647d67a01dd01ba99fbfd9a46bc5220a8c5cf
1993 | Doom (1993) | doom | steam:2280/library_600x900_2x.jpg | 2280/ss_e46818d3d16bdb6d8f07d0ca23c1dc05d0073b93 | 2280/ss_9d59bc51f2012eff4d45477b92faa8eacf7fd020
1990 | The Secret of Monkey Island | monkey island | steam:32360/b5fa9cc928ef256bdbdb3ab75c5d222d03872555/library_600x900_2x.jpg | 32360/ss_1b7837925734f3240cc4570f465d3a31749eabe8 | 32360/ss_9c522a45914b305ebd8d672b4ed8656b983b0fcb
1992 | Mortal Kombat |  | https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Mortal%20Kombat%20%28World%29.png
1998 | StarCraft |  | https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/StarCraft%2064%20%28USA%29.png
2002 | GTA Vice City | vice city | steam:12110/library_600x900_2x.jpg | 12110/0000003316 | 12110/0000003320
1999 | Age of Empires II | age of empires, aoe2 | steam:813780/library_600x900_2x.jpg | 813780/ss_c13d14fd11f3deb2fa5f592cceb98db3d48ef10b | 813780/ss_8f30a6ae45244f12ebdb48f99393aa9c93aaa398
1996 | Quake |  | steam:2310/library_600x900_2x.jpg | 2310/ss_e31f19558199f97dd40cdf8655e67e28018d849c | 2310/ss_3e486cb2013c5c6de74806826a26367194f452f3
1998 | Half-Life |  | steam:70/library_600x900_2x.jpg | 70/0000002344 | 70/0000002352
2002 | Warcraft III | warcraft 3 | en/6/66/WarcraftIII.jpg
2001 | Max Payne |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation_2/master/Named_Boxarts/Max%20Payne%20%28USA%29.png
2000 | Deus Ex |  | steam:6910/9c7bff50ce6c7c56c2f6ea9f2517ac76f32575c3/library_600x900_2x.jpg | 6910/0000001632 | 6910/0000001636
1998 | Spyro the Dragon | spyro | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Spyro%20the%20Dragon%20%28USA%29.png
1972 | Pong |  | https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Signed_Pong_Cabinet.jpg/960px-Signed_Pong_Cabinet.jpg
1993 | Myst |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Myst%20%28USA%29.png
1993 | SimCity 2000 | simcity | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/SimCity%202000%20%28USA%29.png
2003 | Star Wars: Knights of the Old Republic | kotor | steam:32370/library_600x900_2x.jpg | 32370/ss_a54ab126bac19558cf077a2b131da7773f952c0f | 32370/ss_41e5bed6736c83fe3ebd72b163f10102b24a1016`,
  },
  {
    era: "retro",
    origin: "fr",
    list: `1995 | Rayman |  | https://raw.githubusercontent.com/libretro-thumbnails/Sony_-_PlayStation/master/Named_Boxarts/Rayman%20%28USA%29.png
1991 | Another World |  | steam:233550/library_600x900_2x.jpg | 233550/ss_72559daf5b29da71ea9e1cd74a67e130552674f3 | 233550/ss_473155ec4ec15b63187d892bb96e0cb051d665cf
1992 | Flashback |  | https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Flashback%20-%20The%20Quest%20for%20Identity%20%28USA%29%20%28En%2CFr%29.png
1992 | Alone in the Dark |  | en/7/73/Alone_in_the_Dark_boxart.jpg | 548090/ss_705a16547c4ac40a54a77cb979cffd111a907c90 | 548090/ss_b81cc36baeb213cd5605c8fa071477931cb457e3
1994 | Little Big Adventure | lba | steam:397330/8c19dd8523dd200552722258ef3f17cae3a934f0/library_capsule_2x.jpg | 397330/ss_7d2491755b20be8c9f2e2f2ef8727715a891fe0e | 397330/ss_d27d420edbec548f27f3c6fea53670fa786d2cc0`,
  },
];
