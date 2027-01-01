import type { World } from "./worlds.mts";

/** Encore des jeux pour Géoguesser. Les points viennent des cartes des wikis ou ont été posés à la main. */
export const moreWorlds: readonly World[] = [
  {
    map: "wuwahuanglong",
    base: "https://wutheringwaves.wiki.gg/images/",
    list: `
Jinzhou | 0.6960 | 0.5291 | thumb/Jinzhou.png/1920px-Jinzhou.png?d17d86
Gorges of Spirits | 0.6256 | 0.4502 | thumb/Gorges_of_Spirits.png/1920px-Gorges_of_Spirits.png?6c7cef
Central Plains | 0.6797 | 0.4645 | thumb/Central_Plains.png/1920px-Central_Plains.png?d1370c
Tiger's Maw | 0.6986 | 0.6434 | Tigers_maw_mine.png?4d5491
Whining Aix's Mire | 0.7530 | 0.8006 | Whining_Aix%27s_Mire.png?e6a5be
Port City of Guixu | 0.6211 | 0.6851 | thumb/Port_City_of_Guixu.png/1920px-Port_City_of_Guixu.png?80f2a2
Wuming Bay | 0.7355 | 0.6332 | thumb/Wuming_Bay.png/1920px-Wuming_Bay.png?4e6839
Mt. Firmament | 0.9009 | 0.8609 | thumb/Mt._Firmament.png/1920px-Mt._Firmament.png?51e7c7
Western Fang Peaks | 0.1311 | 0.3082 | thumb/Western_Fang_Peaks.png/1920px-Western_Fang_Peaks.png?e2ebca
Eastern Xuan Peaks | 0.2720 | 0.2656 | thumb/Eastern_Xuan_Peaks.png/1920px-Eastern_Xuan_Peaks.png?c660dd
Bell-Borne Ravine | 0.6082 | 0.4921 | thumb/Bell-Borne_Ravine.png/1920px-Bell-Borne_Ravine.png?d67ab3
Clouded Cliffs | 0.6216 | 0.4394 | thumb/Clouded_Cliffs.png/1920px-Clouded_Cliffs.png?de605c
Lake Heights | 0.6842 | 0.5857 | thumb/Lake_Heights.png/1920px-Lake_Heights.png?57957e
Fireflies Sea | 0.6390 | 0.6059 | thumb/Fireflies_Sea.png/1920px-Fireflies_Sea.png?94d58b
Xiehua Village | 0.6270 | 0.5512 | Yeming_Slide.png?930933
Loong's Gaze Suburbs | 0.6564 | 0.5298 | thumb/Loong%27s_Gaze_Suburbs.png/1920px-Loong%27s_Gaze_Suburbs.png?7aec72
Taoyuan Vale | 0.6510 | 0.4498 | thumb/Taoyuan_Vale.png/1920px-Taoyuan_Vale.png?4002d2
Qichi Village | 0.6765 | 0.4233 | thumb/Qichi_Village.png/1920px-Qichi_Village.png?747ab2
Tiderise Cliff | 0.7055 | 0.4297 | thumb/Tiderise_Cliff.png/1920px-Tiderise_Cliff.png?4c6fc2
Tower of Adversity | 0.7540 | 0.5037 | thumb/Tower_of_Adversity.png/1920px-Tower_of_Adversity.png?6c0a31
Withering Frontline | 0.6997 | 0.3004 | thumb/Withering_Frontline.png/1920px-Withering_Frontline.png?5857bc
Misty Coast | 0.7219 | 0.3265 | thumb/Misty_Coast.png/1920px-Misty_Coast.png?56d43c
Sky Ray | 0.6879 | 0.6006 | thumb/Sky_Ray.png/1920px-Sky_Ray.png?25f7b8
Tiger's Maw Mine | 0.6922 | 0.6484 | thumb/Tiger%27s_Maw_Mine.png/1920px-Tiger%27s_Maw_Mine.png?a06ef8
Port Gunchao | 0.7626 | 0.7541 | thumb/Port_Gunchao.png/1920px-Port_Gunchao.png?2cb6b0
Waving Battlefield | 0.7720 | 0.7861 | thumb/Waving_Battlefield.png/1920px-Waving_Battlefield.png?75878d
Plateau Ruins | 0.7561 | 0.7924 | thumb/Plateau_Ruins.png/1920px-Plateau_Ruins.png?f9a590
Frosting Harbor | 0.8006 | 0.8296 | thumb/Frosting_Harbor.png/1920px-Frosting_Harbor.png?49c74f
Lollo Warehouse | 0.7280 | 0.8153 | thumb/Lollo_Warehouse.png/1920px-Lollo_Warehouse.png?5ffca9
Violet Banyan | 0.6723 | 0.7853 | thumb/Violet_Banyan.png/1920px-Violet_Banyan.png?5bd0a3
Thorny Passage | 0.6909 | 0.7818 | thumb/Thorny_Passage.png/1920px-Thorny_Passage.png?86cffe
Wenye Beach | 0.7181 | 0.8403 | thumb/Wenye_Beach.png/1920px-Wenye_Beach.png?14f958
Forbidden Forest | 0.6540 | 0.8053 | thumb/Forbidden_Forest.png/1920px-Forbidden_Forest.png?fb54a3
Donglu Research Station | 0.6517 | 0.6665 | thumb/Donglu_Research_Station.png/1920px-Donglu_Research_Station.png?76328a
Settle Range | 0.6674 | 0.7339 | thumb/Settle_Range.png/1920px-Settle_Range.png?86505a
Shattered Blocks | 0.7319 | 0.6411 | thumb/Shattered_Blocks.png/1920px-Shattered_Blocks.png?227fd6
Corroded Ruins | 0.7163 | 0.6502 | thumb/Corroded_Ruins.png/1920px-Corroded_Ruins.png?36a999
Hermit Settlement | 0.7179 | 0.7571 | thumb/Hermit_Settlement.png/1920px-Hermit_Settlement.png?5263ee
Norfall Valley | 0.7326 | 0.2402 | thumb/Norfall_Valley.png/1920px-Norfall_Valley.png?b40952
Luminous Shore | 0.8547 | 0.8125 | Luminous_Shore.png?d4969d
Xuanji Ridges | 0.8693 | 0.8843 | thumb/Xuanji_Ridges.png/1920px-Xuanji_Ridges.png?52c42c
Tianqu Tree | 0.9064 | 0.8936 | Tianqu_Tree.png?e3b68e
`,
  },
  {
    map: "wuwarinascita",
    base: "https://wutheringwaves.wiki.gg/images/",
    list: `
Ragunna City | 0.1152 | 0.3075 | thumb/Ragunna_City.png/1920px-Ragunna_City.png?7d3fbc
Averardo Vault | 0.3723 | 0.3515 | thumb/Averardo_Vault.png/1920px-Averardo_Vault.png?728f16
Penitent's End | 0.2535 | 0.2440 | thumb/Penitent%27s_End.png/1920px-Penitent%27s_End.png?91cf2d
Hallowed Reach | 0.2742 | 0.2827 | Hallowed_Reach.png?4dbd15
Whisperwind Haven | 0.1516 | 0.2881 | thumb/Whisperwind_Haven.png/1920px-Whisperwind_Haven.png?6c73d9
Nimbus Sanctum | 0.2604 | 0.3417 | thumb/Nimbus_Sanctum.png/1920px-Nimbus_Sanctum.png?9abe7b
Fagaceae Peninsula | 0.3716 | 0.2629 | thumb/Fagaceae_Peninsula.png/1920px-Fagaceae_Peninsula.png?11caaa
Thessaleo Fells | 0.2236 | 0.3804 | thumb/Thessaleo_Fells.png/1920px-Thessaleo_Fells.png?485c80
Riccioli Islands | 0.1114 | 0.1034 | thumb/Riccioli_Islands.jpg/1920px-Riccioli_Islands.jpg?8a588f
Septimont | 0.7178 | 0.7698 | thumb/Septimont.png/1920px-Septimont.png?6f6d88
Sanguis Plateaus | 0.6900 | 0.9182 | thumb/Sanguis_Plateaus.png/1920px-Sanguis_Plateaus.png?849a73
City Square | 0.0961 | 0.3051 | thumb/City_Square.png/1920px-City_Square.png?25b1da
Bank Street | 0.1003 | 0.3160 | Bank_Street.png?a3aafc
Order of the Deep | 0.1274 | 0.3139 | Order_of_the_Deep_%28Area%29.png?ec8b27
Montelli Quarter | 0.1031 | 0.2959 | thumb/Montelli_Quarter.png/1920px-Montelli_Quarter.png?76fcf6
Figurehead's Shrine | 0.2615 | 0.2272 | Figurehead%27s_Shrine.png?fadef5
Wailing Ascent | 0.2759 | 0.2640 | Wailing_Ascent.png?82382d
The Strand | 0.3142 | 0.2197 | The_Strand.png?bb0f22
Requiem Ravine | 0.2738 | 0.2947 | thumb/Requiem_Ravine.png/1920px-Requiem_Ravine.png?c6db08
Silver Moon Grove | 0.1497 | 0.2440 | Silver_Moon_Grove.png?b54c66
Polyphemos Windmills | 0.1906 | 0.2938 | Polyphemos_Windmills.png?4f2916
Egla Town | 0.2031 | 0.3423 | Egla_Town.png?1fb609
Gold's Landing | 0.3092 | 0.3162 | Gold%27s_Landing.png?ca21f8
Atrium of Reflections | 0.2632 | 0.3344 | Atrium_of_Reflections.png?2fb541
Mistveil Bay | 0.1903 | 0.3183 | Mistveil_Bay.png?c094c8
Oakheart Highcourt | 0.3683 | 0.2779 | thumb/Oakheart_Highcourt.png/1920px-Oakheart_Highcourt.png?d69866
Coast of Anticipation | 0.4063 | 0.2806 | thumb/Coast_of_Anticipation.png/1920px-Coast_of_Anticipation.png?3dc1cb
Shores of Last Breath | 0.4043 | 0.2170 | thumb/Shores_of_Last_Breath.png/1920px-Shores_of_Last_Breath.png?9a0bb5
Thorncrown Rises | 0.1964 | 0.3995 | thumb/Thorncrown_Rises.png/1920px-Thorncrown_Rises.png?95c064
Porto-Veno Castle | 0.3112 | 0.4078 | Porto-Veno_Castle.png?c938f8
Garden of the Lost | 0.3000 | 0.3681 | Garden_of_the_Lost.png?329ef1
Port of Riccioli | 0.1397 | 0.1498 | thumb/Port_of_Riccioli.png/1920px-Port_of_Riccioli.png?98cdfe
Helm Village | 0.1432 | 0.1244 | thumb/Helm_Village.png/1920px-Helm_Village.png?1cbebb
Serene Bay | 0.0685 | 0.1143 | thumb/Serene_Bay.png/1920px-Serene_Bay.png?5588bc
Reyes Ruins | 0.1249 | 0.0660 | thumb/Reyes_Ruins.png/1920px-Reyes_Ruins.png?7dfb63
Drake's Island | 0.0668 | 0.1992 | thumb/Drake%27s_Island.png/1920px-Drake%27s_Island.png?8a2900
Beohr Trench | 0.4177 | 0.4471 | thumb/Beohr_Waters.png/1920px-Beohr_Waters.png?88cb98
Avinoleum: Ground Remains | 0.4628 | 0.5336 | Avinoleum_Ground_Remains.png?103bac
Titanbone Expanse | 0.6489 | 0.7349 | thumb/Titanbone_Expanse.webp/1920px-Titanbone_Expanse.webp?b8c589
Mournfell Canyon | 0.7471 | 0.7221 | thumb/Mournfell_Canyon.webp/1920px-Mournfell_Canyon.webp?e3f1e7
`,
  },
  {
    map: "gielinor",
    base: "https://oldschool.runescape.wiki/images/",
    list: `
Al Kharid | 0.7585 | 0.4775 | Al_Kharid.png?a256d
Ardougne | 0.5241 | 0.4246 | thumb/Ardougne.png/1920px-Ardougne.png?4b15d
Auchrie | 0.5260 | 0.9035 | Auchrie.png?18051
Bedabin Camp | 0.7191 | 0.5460 | Bedabin_Camp.png?79a11
Catherby | 0.6035 | 0.3589 | Catherby.png?f65b4
Daimon's Crater | 0.8027 | 0.0735 | Daimon%27s_Crater.png?efcfb
Darkmoon Ravine | 0.1139 | 0.6016 | Darkmoon_Ravine.png?e6287
Draynor Village | 0.6976 | 0.4407 | Draynor_Village.png?f6c42
East Ardougne | 0.5417 | 0.4246 | East_Ardougne.png?06a77
Falador | 0.6641 | 0.3971 | Falador.png?75619
Ferox Enclave | 0.7087 | 0.2762 | Ferox_Enclave.png?c2035
Goblin settlement | 0.4899 | 0.4798 | Goblin_settlement.png?f702b
Gwenith | 0.4036 | 0.3741 | Gwenith.png?068dd
Iorwerth Camp | 0.4030 | 0.4462 | Iorwerth_Camp.png?3882d
Jatizso | 0.4704 | 0.1926 | Jatizso.png?03503
Kualti Headquarters | 0.2230 | 0.4945 | Kualti_Headquarters.png?f2fd0
Land's End | 0.1790 | 0.3649 | Land%27s_End.png?8f1df
Lovakengj | 0.1774 | 0.1944 | Lovakengj.png?5aa22
Lumbridge | 0.7253 | 0.4614 | Lumbridge.png?22482
Menaphos | 0.7292 | 0.6797 | Menaphos.png?b4432
Mistrock | 0.1390 | 0.6259 | Mistrock.png?4c8bd
Mountain Camp | 0.5990 | 0.2546 | Mountain_Camp.png?ceba9
Museum Camp | 0.9043 | 0.1893 | Museum_Camp.png?4c82c
Neitiznot | 0.4463 | 0.1939 | Neitiznot.png?44f6d
Pollnivneach | 0.7806 | 0.5744 | Pollnivneach.png?4fa76
Port Khazard | 0.5511 | 0.4894 | Port_Khazard.png?86d7b
Port Piscarilius | 0.2744 | 0.2169 | Port_Piscarilius.png?fe19d
Port Sarim | 0.6735 | 0.4609 | Port_Sarim.png?ef93b
Ruins of Unkah | 0.7178 | 0.6337 | Ruins_of_Unkah.png?9821e
Salvager Overlook | 0.2165 | 0.4269 | Salvager_Overlook.png?29a66
Settlement Ruins | 0.1953 | 0.1512 | Settlement_Ruins.png?24b82
Shayzien | 0.1813 | 0.2904 | Shayzien.png?a30f8
Shilo Village | 0.6149 | 0.5754 | Shilo_Village_%28location%29.png?7ab6c
Slepe | 0.8997 | 0.4085 | Slepe.png?dfa9a
Sophanem | 0.7607 | 0.6622 | Sophanem.png?c2eda
Taverley | 0.6348 | 0.3552 | Taverley.png?eabc5
Tree Gnome Stronghold | 0.4818 | 0.3511 | Tree_Gnome_Stronghold.png?dfb52
Tyras Camp | 0.3988 | 0.4959 | Tyras_Camp.png?f611d
Uzer Oasis | 0.8232 | 0.5437 | Uzer_Oasis.png?76988
West Ardougne | 0.5013 | 0.4223 | West_Ardougne.png?52bd9
Ghorrock | 0.6364 | 0.1328 | Ghorrock.png?b9c0d
Kourend Castle | 0.2174 | 0.2532 | Kourend_Castle.png?cee5e
Rogues' Castle | 0.7572 | 0.1337 | Rogues%27_Castle.png?7108e
Varrock Palace | 0.7331 | 0.3447 | Varrock_Palace.png?87070
Ver Sinhaza | 0.8799 | 0.4614 | Ver_Sinhaza.png?cd8f8
White Knights' Castle | 0.6556 | 0.4053 | White_Knights%27_Castle.png?d69bb
Aldarin | 0.1403 | 0.5924 | Aldarin.png?633c5
Brittle Isle | 0.3213 | 0.0712 | Brittle_Isle.png?95c7e
Buccaneers' Haven | 0.3646 | 0.2477 | Buccaneers%27_Haven.png?f952c
Crash Island | 0.6361 | 0.6912 | Crash_Island.png?f61af
Deepfin Point | 0.3216 | 0.6627 | Deepfin_Point.png?59ae8
Dragontooth Island | 0.9264 | 0.3102 | Dragontooth_Island.png?ae299
Fossil Island | 0.9017 | 0.1916 | Mushroom_Forest.png?3aaa6
Iceberg | 0.5508 | 0.0896 | Iceberg.png?13703
Miscellania | 0.5208 | 0.1627 | Miscellania.png?5f6e6
The Node | 0.6986 | 0.5496 | The_Node.png?0803f
The Pandemonium | 0.6771 | 0.5717 | The_Pandemonium.png?38633
Pirates' Cove | 0.4053 | 0.1893 | Pirates%27_Cove.png?7c5c1
Red Rock | 0.5986 | 0.7845 | Red_Rock.png?93ceb
Ungael | 0.4271 | 0.0735 | Ungael.png?2e330
Void Knights' Outpost | 0.5521 | 0.7206 | Void_Knights%27_Outpost.png?ae8c3
Witchaven | 0.5729 | 0.4306 | Witchaven.png?b83f9
Yanille | 0.5264 | 0.5211 | Yanille.png?bf036
Zul-Andra | 0.4014 | 0.5349 | Zul-Andra.png?bc8fb
Abandoned Mine | 0.8073 | 0.4559 | Abandoned_Mine.png?c424e
Barrows | 0.8486 | 0.4288 | Barrows_minigame.png?f7aaf
Chaos Druid Tower | 0.5218 | 0.3989 | Chaos_Druid_Tower.png?03f9b
God Wars Dungeon | 0.6374 | 0.2201 | God_Wars_Dungeon_Entrance.png?8b0f5
Karamjan Temple | 0.6455 | 0.6103 | Karamjan_Temple.png?d9805
Lunar Isle mine | 0.3848 | 0.1287 | Lunar_Isle_Mine.png?2871b
Paterdomus Temple | 0.7995 | 0.3387 | Paterdomus_Temple.png?98438
Witchaven Dungeon | 0.5651 | 0.4324 | Witchaven_dungeon_entrance.png?06010
Al Kharid Palace | 0.7594 | 0.4844 | Al_Kharid_Palace.png?4d2cf
Black Knights' Fortress | 0.6706 | 0.3263 | Black_Knights%27_Fortress_%28location%29.png?0662e
Burthorpe Castle | 0.6312 | 0.3033 | Burthorpe_Castle.png?c9b7b
Camelot | 0.5853 | 0.3295 | Camelot.png?308ac
Castle Wars | 0.4710 | 0.5142 | Castle_Wars.png?37553
Dark Warriors' Fortress | 0.6735 | 0.2730 | Dark_Warriors%27_Fortress.png?f8ce6
`,
  },
  {
    map: "embervale",
    base: "https://enshrouded.wiki.gg/images/",
    list: `
Cinder Vault | 0.3608 | 0.8814 | thumb/Cinder_Vault.png/1920px-Cinder_Vault.png?d62381
Lost Ancient Temple | 0.2962 | 0.5379 | thumb/Lost_ancient_temple1.png/1920px-Lost_ancient_temple1.png?eabc4c
Longkeep | 0.3556 | 0.8626 | thumb/Longkeep_2k.png/1920px-Longkeep_2k.png?d752a3
Saline Springs | 0.4002 | 0.8532 | Saline_Springs.png?18a4d0
Rookmore | 0.3341 | 0.8334 | Rookmore.png?8dd4fc
Woodgard | 0.2999 | 0.8103 | Woodgard.png?d76bff
Ferndale | 0.3244 | 0.7630 | Ferndale.png?57e2c4
Westcott | 0.3102 | 0.7364 | Westcott.png?e9926f
Moth's Grove | 0.3515 | 0.7599 | Moth%27s_Grove.png?191785
Morwenna | 0.4306 | 0.8802 | Morwenna.png?17e3d2
Netherton | 0.4419 | 0.7820 | Netherton.png?6571c7
Hillock | 0.4639 | 0.7656 | Hillock.png?b57139
Fox Chase | 0.5460 | 0.8873 | FoxChase.png?d122c8
Fort Kelvin | 0.4327 | 0.7236 | Fort_Kelvin.png?bd6b81
Midhollow | 0.3967 | 0.7877 | Midhollow.png?b565aa
Peaceful Acres | 0.2946 | 0.8417 | Peaceful_Acres.png?d945c0
Harvest Homestead | 0.3137 | 0.7998 | Harvest_Homestead.png?be1ec0
Fenrig's Farm | 0.2756 | 0.7501 | FenrigsFarm.png?9aceef
Wistful Fields | 0.4809 | 0.7655 | Wistful_Fields.png?79c382
`,
  },
  {
    map: "arkisland",
    base: "https://ark.wiki.gg/images/",
    list: `
The Eastern Plains | 0.7932 | 0.4607 | The_Eastern_Plains.jpg?2edf5d
The Western Plains | 0.2462 | 0.4024 | The_Western_Plains.jpg?7aa86c
Southeastern Shores | 0.8849 | 0.7725 | Southeastern_Shores.jpg?9c7617
The Gulch of Lamentation | 0.9101 | 0.5247 | Gulch_of_Lamentation.jpg?a9940a
Northeast Shores | 0.7394 | 0.1038 | Northeast_Shores.jpg?8005aa
The Western Coast | 0.0975 | 0.6013 | The_Western_Coast.jpg?b93516
Cragg's Island | 0.1964 | 0.9061 | Craggs_Island.jpg?56b5d3
Southern Jungle | 0.1540 | 0.7566 | Southern_Jungle.jpg?50d240
The Eastern Forest | 0.8061 | 0.4801 | Eastern_Forest.jpg?130f56
The Footpaw | 0.3088 | 0.8045 | Footpaw.jpg?50133e
The Deep Island | 0.3716 | 0.5943 | thumb/Deep_Island.jpg/1920px-Deep_Island.jpg?e606fd
The Dead Island | 0.8946 | 0.1070 | Dead_Island.jpg?324ad7
Weathertop | 0.3132 | 0.7794 | Weathertop.jpg?24001a
Far's Peak | 0.8364 | 0.3102 | Far%27s_Peak.jpg?d135d7
The Frozen Tooth | 0.6047 | 0.3275 | Frozen_Tooth.jpg?3ab3ba
The Grand Hills | 0.4017 | 0.3879 | Grand_Hills.jpg?a09e99
The Red Peak | 0.4917 | 0.5772 | Red_Peak.jpg?d19a04
The Writhing Swamps | 0.6379 | 0.6298 | Writhing_Swamps.jpg?f0559f
Drayo's Cove | 0.8768 | 0.7387 | Drayo%27s_Cove.jpg?5034ac
Whitesky Peak | 0.2155 | 0.1971 | Whitesky_Peak.jpg?6aa9e2
The Frigid Plains | 0.4115 | 0.1730 | Northern_Plains.jpg?16adef
The Redwood Forests | 0.4627 | 0.5829 | Redwood_Forests.jpg?2d2a2d
Winter's Mouth | 0.5285 | 0.1162 | Winter%27s_Mouth.jpg?2cef49
Volcanic Maw | 0.3707 | 0.4124 | Volcanic_Maw.jpg?56f167
Northern Shores | 0.7103 | 0.2348 | Northern_Shores.jpg?face07
Smuggler's Pass | 0.6986 | 0.3023 | Smuggler%27s_Pass.jpg?a1715b
The Maw | 0.5980 | 0.4165 | The_Maw.jpg?adb814
`,
  },
  {
    map: "arkragnarok",
    base: "https://ark.wiki.gg/images/",
    list: `
Asgeir Waters | 0.2781 | 0.2697 | thumb/Asgeir_Waters_%28Ragnarok%29.jpg/1920px-Asgeir_Waters_%28Ragnarok%29.jpg?9855f3
Causeway of the Ancients | 0.9590 | 0.1698 | thumb/Causeway_of_the_Ancients_%28Ragnarok%29.jpg/1920px-Causeway_of_the_Ancients_%28Ragnarok%29.jpg?af66be
Coastal Redwoods | 0.9096 | 0.2562 | Coastal_Redwoods_%28Ragnarok%29.jpg?3cc449
Castle of the Swamp | 0.3885 | 0.1431 | thumb/Castle_of_the_Swamp_%28Ragnarok%29.jpg/1920px-Castle_of_the_Swamp_%28Ragnarok%29.jpg?68ed28
Costal Rise | 0.8926 | 0.2847 | Costal_Rise_%28Ragnarok%29.jpg?145079
Dag Rock Valley | 0.4036 | 0.2711 | thumb/DagRockValley_%28Ragnarok%29.jpg/1920px-DagRockValley_%28Ragnarok%29.jpg?6e3282
Edric Rapids | 0.4503 | 0.1997 | thumb/Edric_Rapids_%28Ragnarok%29.jpg/1920px-Edric_Rapids_%28Ragnarok%29.jpg?6acca5
Elysian Fields | 0.8246 | 0.1144 | Elysian_Fields_%28Ragnarok%29.jpg?db1c4c
Freyja Plains | 0.3464 | 0.1506 | thumb/Freyja_Plains_%28Ragnarok%29.jpg/1920px-Freyja_Plains_%28Ragnarok%29.jpg?633b89
Hibbert's Summit | 0.3226 | 0.2937 | thumb/Hibbert%27s_Summit_%28Ragnarok%29.jpg/1920px-Hibbert%27s_Summit_%28Ragnarok%29.jpg?27921f
Highland Sands | 0.7527 | 0.0690 | Highland_Sands_%28Ragnarok%29.jpg?1698ab
Honor Ridge | 0.9337 | 0.1563 | Honor_Ridge_%28Ragnarok%29.jpg?6d6b41
JackKnife Glacier | 0.3023 | 0.2846 | thumb/JackKnife_Glacier_%28Ragnarok%29.jpg/1920px-JackKnife_Glacier_%28Ragnarok%29.jpg?1e58a6
Joannas Inlet | 0.9336 | 0.3401 | Joannas_Inlet_%28Ragnarok%29.jpg?74b282
Lake Voges | 0.3572 | 0.5457 | Lake_Voges_%28Ragnarok%29.jpg?5d8920
Lower Craigs | 0.9412 | 0.0901 | Lower_Craigs_%28Ragnarok%29.jpg?419673
Lowlands | 0.2086 | 0.4915 | Lowlands_%28Ragnarok%29.jpg?f4eb7c
Monkeyheim | 0.4847 | 0.2868 | Monkeyheim_%28Ragnarok%29.jpg?ce35b3
Olga Beach | 0.0984 | 0.1836 | thumb/Olga_Beach_%28Ragnarok%29.jpg/1920px-Olga_Beach_%28Ragnarok%29.jpg?de2223
Oscari Pass | 0.3469 | 0.2463 | thumb/Oscari_Pass_%28Ragnarok%29.jpg/1920px-Oscari_Pass_%28Ragnarok%29.jpg?4a957b
Raven's Peak | 0.2234 | 0.1484 | Ravens_Peak_%28Ragnarok%29.jpg?8df239
Ruins of Etain | 0.2341 | 0.2255 | thumb/Ruins_of_Etain_%28Ragnarok%29.jpg/1920px-Ruins_of_Etain_%28Ragnarok%29.jpg?447d92
Slope of the Gods | 0.4739 | 0.2806 | Slope_of_the_Gods_%28Ragnarok%29.jpg?5a9bc8
Southern Flats | 0.7921 | 0.1810 | Southern_Flats_%28Ragnarok%29.jpg?4c09e3
Swamp of the Damned | 0.1355 | 0.4366 | Swamp_of_the_Damned_%28Ragnarok%29.jpg?a8fa2f
The Ancients Tears | 0.4089 | 0.3671 | The_Ancients_Tears_%28Ragnarok%29.jpg?5bb74d
The Dark Waters | 0.1377 | 0.5093 | The_Dark_Waters_%28Ragnarok%29.jpg?c4da7e
The Deep Woods | 0.7892 | 0.3800 | The_Deep_Woods_%28Ragnarok%29.jpg?e18d93
The Ivory Crag | 0.2016 | 0.3880 | thumb/The_Ivory_Crag_%28Ragnarok%29.jpg/1920px-The_Ivory_Crag_%28Ragnarok%29.jpg?f45fae
The Sacred Bluff | 0.2558 | 0.4419 | The_Sacred_Bluff_%28Ragnarok%29.jpg?198697
The Source | 0.8434 | 0.3770 | The_Source_%28Ragnarok%29.jpg?5624dd
Titans Rise | 0.4456 | 0.1819 | Titans_Rise_%28Ragnarok%29.jpg?e77ae5
Upper Hidana | 0.3418 | 0.4308 | thumb/Upper_Hidana_%28Ragnarok%29.jpg/1920px-Upper_Hidana_%28Ragnarok%29.jpg?e89461
Vali Ridge | 0.2830 | 0.2159 | thumb/Vali_Ridge_%28Ragnarok%29.jpg/1920px-Vali_Ridge_%28Ragnarok%29.jpg?d465b2
Vegurs Chasm | 0.3035 | 0.3862 | thumb/Vegurs_Chasm_%28Ragnarok%29.jpg/1920px-Vegurs_Chasm_%28Ragnarok%29.jpg?305bda
Volcano Beach | 0.5792 | 0.1358 | thumb/Volcano_Beach_%28Ragnarok%29.jpg/1920px-Volcano_Beach_%28Ragnarok%29.jpg?86617a
Volcano Tippy Top | 0.6386 | 0.1871 | thumb/Volcano_Tippy_Top_%28Ragnarok%29.jpg/1920px-Volcano_Tippy_Top_%28Ragnarok%29.jpg?3d6bb1
Wedlock Peak | 0.1976 | 0.2176 | thumb/Wedlock_Peak_%28Ragnarok%29.jpg/1920px-Wedlock_Peak_%28Ragnarok%29.jpg?e99a88
WhiteDove Falls | 0.4759 | 0.2226 | thumb/WhiteDove_Falls_%28Ragnarok%29.jpg/1920px-WhiteDove_Falls_%28Ragnarok%29.jpg?dcc40a
Ake Ridge | 0.1214 | 0.1626 | thumb/Ake_Ridge_%28Ragnarok%29.jpg/1920px-Ake_Ridge_%28Ragnarok%29.jpg?7c7c7a
Barnji Plateau | 0.2029 | 0.1396 | thumb/Barnji_Plateau_%28Ragnarok%29.jpg/1920px-Barnji_Plateau_%28Ragnarok%29.jpg?423c0d
Erlend Rocks | 0.1501 | 0.1665 | thumb/Erlend_Rocks_%28Ragnarok%29.jpg/1920px-Erlend_Rocks_%28Ragnarok%29.jpg?4a2e35
Forbidden Valley | 0.6004 | 0.7906 | thumb/Forbidden_Valley_%28Ragnarok%29.jpg/1920px-Forbidden_Valley_%28Ragnarok%29.jpg?e65a55
Hidden Cavern | 0.9458 | 0.1635 | thumb/Hidden_Cavern_%28Ragnarok%29.jpg/1920px-Hidden_Cavern_%28Ragnarok%29.jpg?e3d66b
Highlands | 0.8143 | 0.1074 | Highlands_%28Ragnarok%29-1.jpg?c67429
Ivan's boats for less | 0.7824 | 0.0608 | Ivan%27s_boats_for_less_%28Ragnarok%29.jpg?b275ff
Katan Falls | 0.8191 | 0.2096 | Katan_Falls_%28Ragnarok%29.jpg?194ca2
Meshky's Homestead | 0.9069 | 0.1286 | Meshky%26-39%3Bs_Homestead_%28Ragnarok%29.jpg?a9156f
Nataziel Spires | 0.8347 | 0.1479 | thumb/Nataziel_Spires_%28Ragnarok%29.jpg/1920px-Nataziel_Spires_%28Ragnarok%29.jpg?22a0d7
Rashaka Savanna | 0.1615 | 0.9183 | thumb/Rashaka_Savanna_%28Ragnarok%29.jpg/1920px-Rashaka_Savanna_%28Ragnarok%29.jpg?9892ad
Spear of the Gods | 0.9757 | 0.1534 | Spear_of_the_Gods_%28Ragnarok%29.jpg?350717
Timpanogos | 0.5591 | 0.7532 | thumb/Timpanogos_%28Ragnarok%29.jpg/1920px-Timpanogos_%28Ragnarok%29.jpg?64d2ec
Upper Dagmar Lake | 0.1658 | 0.2024 | thumb/Upper_Dagmar_Lake_%28Ragnarok%29.jpg/1920px-Upper_Dagmar_Lake_%28Ragnarok%29.jpg?2e51b7
The Tyrannogon | 0.2628 | 0.1405 | The_Tyrannogon_%28Ragnarok%29.jpg?269436
Ebling plateaus | 0.4432 | 0.3641 | Ebling_plateaus_%28Ragnarok%29.jpg?395bfc
Snow Peak | 0.6526 | 0.3399 | Snow_Peak_%28Ragnarok%29.jpg?5cc29d
Dragonmalte Trench | 0.7305 | 0.1619 | Dragonmalte_Trench_%28Ragnarok%29.jpg?6062e3
`,
  },
  {
    map: "capitalwasteland",
    base: "https://images.fallout.wiki/",
    list: `
Temple of the Union | 0.8438 | 0.2950 | thumb/7/76/TempleoftheUnion.webp/1920px-TempleoftheUnion.webp
Regulator HQ | 0.7454 | 0.3732 | 2/2c/Regulator_HQ.jpg
GNR Building Plaza | 0.8438 | 0.6866 | 0/07/GNR_Building_Plaza.png
Vault-Tec Headquarters | 0.9219 | 0.6673 | 8/8a/FO3_Location_Vault-Tec_Headquarters.png
Our Lady of Hope Hospital | 0.8833 | 0.7068 | f/f3/FO3_DC_Exterior_5.png
Mama Dolce's | 0.7261 | 0.8042 | 7/7d/Mama_Dolces_exterior.jpg
Hubris Comics | 0.7261 | 0.8833 | 5/52/Hubris_Comics.jpg
Arlington Library | 0.7454 | 0.9421 | b/b5/Arlington_Library.jpg
Hamilton's Hideaway | 0.4513 | 0.4513 | d/d7/Hamilton%27s_Hideaway.jpg
Cliffside Cavern | 0.3925 | 0.9219 | thumb/8/8d/FO3_Location_Cliffside_Cavern_01.webp/1920px-FO3_Location_Cliffside_Cavern_01.webp
Broadcast Tower LP8 | 0.5101 | 0.1186 | thumb/6/63/Broadcast_Tower_LP8.webp/1920px-Broadcast_Tower_LP8.webp
Mason Dixon Salvage | 0.3143 | 0.1967 | f/f9/Mason_Dixon_Salvage.jpg
WKML Broadcast Station | 0.2555 | 0.2362 | 6/61/WKML_broadcast_station.jpg
Minefield | 0.6673 | 0.3336 | 5/50/Minefield.jpg
Five Axles Rest Stop | 0.1774 | 0.3925 | 6/6d/Five_Axles_Rest_Stop.png
Bethesda Ruins | 0.6866 | 0.5496 | 1/11/Bethesda_Ruins.jpg
Friendship Heights | 0.8631 | 0.6480 | thumb/a/a5/FO3_Location_Friendship_Heights_01.webp/1920px-FO3_Location_Friendship_Heights_01.webp
Vernon Square Station | 0.8833 | 0.6866 | d/d1/Fo3_Vernon_Square_Station.png
Takoma Park | 0.9614 | 0.6866 | thumb/a/aa/FO3_Location_Takoma_Park_01.webp/1920px-FO3_Location_Takoma_Park_01.webp
Mason District South | 0.7261 | 0.9026 | 8/80/Mason_District_South.jpg
SatCom Array NN-03d | 0.3336 | 0.0983 | c/c9/SatCom_Array_NN-03d.jpg
Montgomery County Reservoir | 0.4715 | 0.1572 | 2/24/Montgomery_County_Reservoir.jpg
SatCom Array NW-07c | 0.0395 | 0.1967 | 4/41/SatCom_Array_NW07.jpg
MDPL Mass Relay Station | 0.2748 | 0.3925 | 6/69/MDPL_Mass_Relay_Station.jpg
Robot Repair Center | 0.9219 | 0.4127 | 5/56/Robot_repair_center.jpg
Jalbert Brothers Waste Disposal | 0.2160 | 0.5303 | 0/09/Jalbert_Brothers_Waste_Disposal.png
Takoma Industrial | 0.9807 | 0.6673 | 1/17/Takoma_Industrial.jpg
RobCo Facility | 0.3143 | 0.8833 | 9/96/Robco_Facility_exterior.jpg
Red Racer Factory | 0.6278 | 0.8833 | 8/8e/Red_Racer_factory.jpg
Nuka-Cola Plant | 0.5689 | 0.9421 | 0/0c/Nuka-Cola_Plant.jpg
Drowned Devil's Crossing | 0.3143 | 0.2362 | a/af/Drowned_Devil%27s_Crossing.jpg
Abandoned Car Fort | 0.1186 | 0.3143 | 4/49/Abandoned_Car_Fort.jpg
Everglow National Campground | 0.1572 | 0.4908 | c/c1/EN_Campground.jpg
F. Scott Key Trail & Campground | 0.0597 | 0.8833 | f/f7/Scott_Key.jpg
Northwest Seneca Station | 0.3925 | 0.4127 | c/c4/Northwest_Seneca_Station_CW.png
Meresti Trainyard | 0.5689 | 0.4513 | b/b4/Meresti_Trainyard.jpg
Jury Street Metro Station | 0.3925 | 0.6480 | 4/48/Jury_Street_Metro_Station.jpg
Farragut West Metro Station | 0.7261 | 0.6673 | 6/66/Farragut_West_Metro_Station.jpg
Marigold Station | 0.6866 | 0.8042 | a/a7/Marigold_Station_exterior.jpg
Falls Church Metro | 0.6866 | 0.8438 | 9/9f/Falls_Church.jpg
Irradiated Metro | 0.8438 | 0.8438 | f/f0/Irradiated_Metro_%28CW%29.jpg
Warrington Station | 0.2362 | 0.9614 | thumb/a/a0/FO3_Location_Warrington_Station_Exterior.webp/1920px-FO3_Location_Warrington_Station_Exterior.webp
Flooded Metro (Exterior) | 0.6480 | 0.9421 | a/a8/Flooded_Metro_%28CW%29.jpg
Fort Constantine | 0.2555 | 0.0597 | thumb/c/cc/Fort_Constantine_panorama.jpg/1920px-Fort_Constantine_panorama.jpg
Wheaton Armory | 0.7656 | 0.4513 | 6/69/Fallout_3_Wheaton_Armory.jpg
Fort Bannister | 0.2362 | 0.6085 | thumb/2/26/FO3_Location_Fort_Bannister_01.webp/1920px-FO3_Location_Fort_Bannister_01.webp
National Guard Depot | 0.9421 | 0.6480 | f/fa/National_Guard_Depot.jpg
Fort Independence | 0.4513 | 0.8438 | 6/60/Fort_Independence.png
Chryslus Building | 0.7454 | 0.6085 | 5/53/Chryslus_building.jpg
Super-Duper Mart | 0.6673 | 0.6866 | 8/8d/SuperDuperMarketAA.png
Anchorage Memorial | 0.7656 | 0.7261 | 3/30/Anchorage_Memorial.jpg
White House | 0.8438 | 0.7261 | 2/28/White_House.jpg
Lincoln Memorial | 0.8244 | 0.7849 | thumb/5/55/FO3_Location_Lincoln_Memorial_Slavers.webp/1920px-FO3_Location_Lincoln_Memorial_Slavers.webp
Museum of History | 0.8631 | 0.7656 | 5/55/Museum_of_History.jpg
Museum of Technology | 0.9026 | 0.8042 | c/c2/Museum_of_Technology.jpg
The Capitol Building | 0.9219 | 0.7849 | thumb/e/ed/FO3_Location_Capitol_Building_01.webp/1920px-FO3_Location_Capitol_Building_01.webp
The Citadel | 0.7656 | 0.8631 | a/a2/Citadel.jpg
Warrington Trainyard | 0.1967 | 0.9219 | f/f0/Warrington_trainyard.jpg
Tenpenny Tower | 0.2748 | 0.9219 | 1/1b/FO3_Tenpenny_overview.jpg
Alexandria Arms | 0.7068 | 0.9219 | c/c0/Alexandria_Arms.jpg
Jefferson Memorial | 0.8631 | 0.9421 | 2/2c/Jefferson_Memorial.jpg
Old Olney | 0.7849 | 0.0790 | 8/87/Old_Olney.jpg
Dickerson Tabernacle Chapel | 0.2160 | 0.2160 | 3/3d/Dickerson_Tabernacle_Chapel.jpg
Reclining Groves Resort Homes | 0.5303 | 0.2160 | e/ed/Reclining_Groves_Resort_Homes.jpg
Greener Pastures Disposal Site | 0.7068 | 0.1774 | thumb/a/ad/FO3_Location_Greener_Pastures_Disposal_Site_01.webp/1920px-FO3_Location_Greener_Pastures_Disposal_Site_01.webp
The Silver Lining Drive-In | 0.2950 | 0.2555 | d/d7/Fo3_Silver_Lining_DriveIn.png
Faded Pomp Estates | 0.2748 | 0.2950 | 6/6f/Faded_pomp_estates.jpg
Germantown Police HQ | 0.5496 | 0.3336 | thumb/9/93/FO3_Location_Germantown_Police_HQ_01.webp/1920px-FO3_Location_Germantown_Police_HQ_01.webp
Rockbreaker's Last Gas | 0.1774 | 0.4320 | 8/81/FO3_RR_Rockb.png
Hallowed Moors Cemetery | 0.5101 | 0.4127 | 5/5e/HM_cemetery.jpg
Fordham Flash Memorial Field | 0.4320 | 0.5101 | 7/77/Fordham_Flash_Memorial_Field.jpg
Moonbeam Outdoor Cinema | 0.4513 | 0.4908 | 3/32/Moonbeam_outdoor_cinema.jpg
Springvale School | 0.5689 | 0.6278 | a/a4/Springvale_Elementary.png
Springvale | 0.5496 | 0.6673 | 5/50/Springvale_aerial_view.jpg
Smith Casey's Garage | 0.1572 | 0.7261 | 1/13/Smith_Caseys_garage.jpg
Jocko's Pop & Gas Stop | 0.1572 | 0.8244 | f/fb/Jockos_Pop_Gas_Stop.jpg
Dunwich Building | 0.0790 | 0.9219 | 3/32/Dunwich_building.jpg
The Overlook Drive-In | 0.4320 | 0.9421 | 4/4c/The_Overlook_Drive-In.jpg
Raven Rock | 0.0395 | 0.0395 | 3/30/RavenRock.png
SatCom Array NW-05a | 0.1572 | 0.0983 | c/c4/SatCom_Array_NW-05a.jpg
Shalebridge | 0.0790 | 0.3539 | 4/4b/Shalebridge.jpg
Agatha's House | 0.6085 | 0.4320 | thumb/b/b6/Agatha%27s_house.webp/1920px-Agatha%27s_house.webp
Corvega Factory | 0.9026 | 0.4908 | 2/2c/Corvega_Factory.jpg
Kaelyn's Bed & Breakfast | 0.4127 | 0.5496 | thumb/6/6f/FO3_Location_Kaelyn%27s_Bed_and_Breakfast.webp/1920px-FO3_Location_Kaelyn%27s_Bed_and_Breakfast.webp
Megaton | 0.5689 | 0.7068 | 1/1a/Megaton_exterior.png
Andale | 0.5101 | 0.9219 | thumb/4/4a/Andale.webp/1920px-Andale.webp
Oasis | 0.5303 | 0.0395 | f/fc/Oasis.jpg
Clifftop Shacks | 0.5892 | 0.0790 | thumb/c/ca/FO3_Location_Clifftop_Shacks_01.webp/1920px-FO3_Location_Clifftop_Shacks_01.webp
Chaste Acres Dairy Farm | 0.8833 | 0.1186 | 0/02/Chaste_Acres_Dairy_Farm.png
Grisly Diner | 0.8631 | 0.2160 | thumb/0/08/FO3_Location_Grisly_Diner.webp/1920px-FO3_Location_Grisly_Diner.webp
Paradise Falls | 0.4127 | 0.2950 | thumb/7/71/Paradisefalls.webp/1920px-Paradisefalls.webp
Scrapyard | 0.6866 | 0.4127 | e/ef/Scrapyard.jpg
Charnel House | 0.1774 | 0.6673 | d/d6/Charnel_House.png
Fairfax Ruins | 0.5101 | 0.8438 | a/a4/Fairfax_Ruins.jpg
Rivet City | 0.9614 | 0.9219 | a/a5/Rivet_City_panorama.jpg
Canterbury Commons | 0.9219 | 0.3732 | thumb/7/7f/Canterbury_Commons.webp/1920px-Canterbury_Commons.webp
Arefu | 0.3732 | 0.4513 | 8/8e/Arefu.jpg
Big Town | 0.5101 | 0.5101 | thumb/3/31/BigTown.webp/1920px-BigTown.webp
Little Lamplight | 0.0790 | 0.5496 | a/ab/Little_Lamplight_exterior.jpg
Rock Creek Caverns | 0.9026 | 0.6278 | 6/6f/Rock_Creek_Caverns_ext.jpg
Evergreen Mills | 0.2362 | 0.7261 | 1/1b/Evergreen_Mills.jpg
Girdershade | 0.0790 | 0.8042 | 2/2f/Girdershade.png
Grayditch | 0.6866 | 0.7656 | 7/73/Grayditch.png
Dukov's Place | 0.8042 | 0.7656 | a/a3/Dukovs_Place.jpg
Wilhelm's Wharf | 0.7261 | 0.7261 | thumb/f/fa/Grandmasparkles.webp/1920px-Grandmasparkles.webp
Vault | 0.5101 | 0.6673 | a/a1/Vault_101_entrance_ext.jpg
`,
  },
  {
    map: "appalachia",
    base: "https://images.fallout.wiki/",
    list: `
Vault-Tec Agricultural Research Center | 0.3032 | 0.4699 | thumb/5/57/FO76_Location_Vault-Tec_Agricultural_Research_Center_01.webp/1920px-FO76_Location_Vault-Tec_Agricultural_Research_Center_01.webp
Wade Airport | 0.3519 | 0.5600 | 6/6b/FO76_Wade_airport.png
Black Bear Lodge | 0.5050 | 0.1997 | thumb/b/b3/FO76_Location_Black_Bear_Lodge_01.webp/1920px-FO76_Location_Black_Bear_Lodge_01.webp
Fraternity Row | 0.5050 | 0.3580 | 3/37/FO76_Fraternity_Row_Kelvin_Street.png
Southern Belle Motel | 0.7974 | 0.4630 | d/d2/FO76_Southern_Belle_Motel.png
Wilson Brother's Auto Repair | 0.4076 | 0.3175 | thumb/9/93/FO76_Wilson_brothers_auto_repair.webp/1920px-FO76_Wilson_brothers_auto_repair.webp
Valley Galleria | 0.8322 | 0.5323 | 7/7b/Valley_Galleria.png
Drop Site V9 | 0.8253 | 0.7747 | thumb/8/87/FO76_Location_Drop_Site_V9_01.webp/1920px-FO76_Location_Drop_Site_V9_01.webp
Camp Adams | 0.2317 | 0.5521 | 0/05/Camp_Adams.png
Isolated Cabin | 0.3519 | 0.3937 | thumb/a/a4/Isolated_cabin.webp/1920px-Isolated_cabin.webp
Overlook Cabin | 0.4145 | 0.5779 | f/f2/FO76_Overlook_cabin.png
Lady Janet's Soft Serve | 0.3241 | 0.2482 | thumb/3/38/Lady_Janets_Soft_Serve.webp/1920px-Lady_Janets_Soft_Serve.webp
Lake Reynolds | 0.3937 | 0.7124 | thumb/3/35/FO76_Lake_Reynolds.webp/1920px-FO76_Lake_Reynolds.webp
Gauley Mine | 0.4006 | 0.4006 | 8/84/Gauley_Mine.jpg
Haven Church | 0.8044 | 0.4353 | thumb/9/96/FO76_Location_Haven_Church_01.webp/1920px-FO76_Location_Haven_Church_01.webp
The Whitespring Golf Club | 0.4772 | 0.5946 | a/a1/FO76_Whitespring_golf_club.png
Lucky Hole Mine | 0.6512 | 0.7401 | 1/1c/F76_Lucky_Hole_Mine_1.png
Dyer Chemical | 0.7974 | 0.3937 | thumb/d/d4/FO76_Location_Dyer_Chemical_01.webp/1920px-FO76_Location_Dyer_Chemical_01.webp
Tygart Water Treatment | 0.4424 | 0.4976 | thumb/c/c3/FO76_Tygart_water_treatment.webp/1920px-FO76_Tygart_water_treatment.webp
Monongah Power Substation MZ-03 | 0.4285 | 0.7193 | 4/4a/FO76_Monongah_Power_Substation_MZ-03.png
Poseidon Power Substation PX-03 | 0.5607 | 0.2759 | thumb/e/e0/FO76_Poseidon_Power_substation_PX03.webp/1920px-FO76_Poseidon_Power_substation_PX03.webp
Abandoned Mine Shaft | 0.2614 | 0.7539 | thumb/1/16/FO76_Location_Abandoned_Mine_Shaft_1_01.webp/1920px-FO76_Location_Abandoned_Mine_Shaft_1_01.webp
Grafton Steel | 0.5329 | 0.2828 | 3/32/FO76_Grafton_Steel.png
Summersville Dam | 0.3658 | 0.6015 | 7/72/FO76_Summersville_Dam.png
Anchor Farm | 0.2962 | 0.3036 | thumb/d/df/FO76_Location_Anchor_Farm_01.webp/1920px-FO76_Location_Anchor_Farm_01.webp
Cobbleton Farm | 0.3449 | 0.2304 | thumb/1/10/FO76_Location_Cobbleton_Farm_01.webp/1920px-FO76_Location_Cobbleton_Farm_01.webp
Mac's Farm | 0.7904 | 0.6292 | f/fc/Mac%27s_farm.png
Sunrise Field | 0.7626 | 0.7817 | thumb/1/14/Sunrise_Field.webp/1920px-Sunrise_Field.webp
Woods Estate | 0.4285 | 0.2136 | thumb/1/1b/FO76_Location_Woods_Estate_01.webp/1920px-FO76_Location_Woods_Estate_01.webp
Red Rocket Mega Stop | 0.7348 | 0.2551 | thumb/b/ba/FO76_Loadingscreen_ls_redrocket.webp/1920px-FO76_Loadingscreen_ls_redrocket.webp
North Cutthroat Camp | 0.6234 | 0.4630 | 3/3b/FO76_North_cutthroat_camp.png
Scenic Overlook | 0.4794 | 0.7508 | f/f6/F76_Scenic_Overlook.png
Dolly Sods Wilderness | 0.7556 | 0.3660 | thumb/f/fb/FO76_Location_Dolly_Sods_Wilderness_01.webp/1920px-FO76_Location_Dolly_Sods_Wilderness_01.webp
Sparse Sundew Grove | 0.7139 | 0.7955 | 5/57/FO76_Sparse_Sundew_Grove.png
Foundation | 0.5677 | 0.6847 | 8/8e/FO76WL_Foundation.jpg
The Whitespring Resort | 0.5120 | 0.5946 | e/ef/FO76_Location_The_Whitespring_Frontview.png
Garrahan Estate | 0.3817 | 0.7580 | thumb/9/91/FO76_Location_Garrahan_Estate_01.webp/1920px-FO76_Location_Garrahan_Estate_01.webp
RobCo Research Center | 0.8392 | 0.6154 | 8/80/FO76_RobCo_Research_Center.png
New River Gorge Bridge | 0.3380 | 0.4907 | f/f6/FO76_New_River_Gorge_Bridge_full.png
Seneca Rocks | 0.6164 | 0.4214 | 6/64/FO76WL_Seneca_Rocks.png
Landview Lighthouse | 0.3728 | 0.3868 | thumb/5/56/FO76_Location_Landview_Lighthouse_01.webp/1920px-FO76_Location_Landview_Lighthouse_01.webp
East Kanawha Lookout | 0.4285 | 0.4768 | thumb/7/75/FO76_Location_East_Kanawha_Lookout_01.webp/1920px-FO76_Location_East_Kanawha_Lookout_01.webp
North Kanawha Lookout | 0.3589 | 0.3383 | thumb/a/a4/FO76_Location_North_Kanawha_Lookout_01.webp/1920px-FO76_Location_North_Kanawha_Lookout_01.webp
South Mountain Lookout | 0.5886 | 0.7193 | c/c3/FO76_Location_South_Mountain_Lookout_01.jpg
Clarksburg Shooting Club | 0.4702 | 0.2274 | thumb/2/2c/FO76_Location_Clarksburg_Shooting_Club_01.webp/1920px-FO76_Location_Clarksburg_Shooting_Club_01.webp
Ranger District Office | 0.7507 | 0.6570 | 3/33/FO76_Ranger_district_office.png
Hornwright Summer Villa | 0.4215 | 0.5946 | thumb/9/97/FO76_Hornwright_Summer_Villa_Fountain.webp/1920px-FO76_Hornwright_Summer_Villa_Fountain.webp
Torrance House | 0.4105 | 0.6076 | 9/96/FO76_Torrance_house.png
Forward Station Delta | 0.8461 | 0.7955 | thumb/3/3f/FO76_Location_Forward_Station_Delta_01.webp/1920px-FO76_Location_Forward_Station_Delta_01.webp
Site Charlie | 0.5050 | 0.7054 | 9/90/FO76_Site_Charlie.png
US-13C Bivouac | 0.6721 | 0.6085 | thumb/1/17/FO76_Location_US-13C_Bivouac_01.webp/1920px-FO76_Location_US-13C_Bivouac_01.webp
Gulper Lagoon | 0.7696 | 0.3175 | e/ec/FO76_Gulper_Lagoon.png
Spruce Knob Channels | 0.5468 | 0.7262 | 6/69/F76_Spruce_Knob_Channels.png
Toxic Dried Lakebed | 0.4842 | 0.2136 | 8/89/F76_Toxic_Dried_Lakebed.png
Monongah Power Plant | 0.5677 | 0.3798 | 8/8f/FO76_Monongah_power_plant.png
Abandoned Bog Town | 0.8044 | 0.6708 | thumb/9/9a/FO76_Location_Abandoned_Bog_Town_01.webp/1920px-FO76_Location_Abandoned_Bog_Town_01.webp
Charleston Landfill | 0.2892 | 0.6056 | thumb/f/f7/FO76_Location_Charleston_Landfill_01.webp/1920px-FO76_Location_Charleston_Landfill_01.webp
Dolly Sods Campground | 0.7696 | 0.3798 | thumb/4/46/FO76_Location_Dolly_Sods_Campground_01.webp/1920px-FO76_Location_Dolly_Sods_Campground_01.webp
Grafton Steel Yard | 0.5329 | 0.2967 | d/de/F76_Grafton_Steel_Yard.png
Mount Blair | 0.2823 | 0.6777 | 3/33/FO76_Yet_another_Mt_Blair_sign.png
Pumpkin House | 0.7139 | 0.2828 | 0/09/Fo76_Pumpkin_house.jpg
Belching Betty | 0.2962 | 0.6500 | 0/08/F76_Belching_Betty_Ext.png
Brim Quarry | 0.2196 | 0.6570 | d/de/FO76_Brim_Quarry.png
Monongah Mine | 0.5955 | 0.3175 | e/ea/FO76_Monongah_mine.png
Safe 'n Clean Disposal | 0.5259 | 0.5669 | 1/16/F76_Safe_and_Unclean.png
Relay Tower EL-B1-02 | 0.6373 | 0.7719 | 1/14/Relay_tower_EL-B1-02.png
Charleston Trainyard | 0.3032 | 0.5877 | thumb/f/fd/FO76_Location_Charleston_Trainyard_01.webp/1920px-FO76_Location_Charleston_Trainyard_01.webp
National Isolated Radio Array | 0.6512 | 0.5807 | 1/1a/FO76_National_Isolated_Radio_Array_dishes.png
The Retreat | 0.7765 | 0.4283 | 7/71/FO76SD_The_Retreat_01.png
Darling Sister's Lab | 0.2475 | 0.2274 | thumb/9/94/FO76_Location_Darling_Sister%27s_Lab_01.webp/1920px-FO76_Location_Darling_Sister%27s_Lab_01.webp
Lost Home | 0.7139 | 0.7886 | 0/09/FO76_lost_home.png
Pleasant Valley Ski Resort | 0.5747 | 0.4838 | 5/53/Pleasant_Valley_Ski_Resort.png
White Powder Winter Sports | 0.4981 | 0.4768 | thumb/8/8c/FO76_Location_White_Powder_Winter_Sports_01.webp/1920px-FO76_Location_White_Powder_Winter_Sports_01.webp
The Crater | 0.5468 | 0.1720 | thumb/6/6b/FO76_Location_The_Crater_04.webp/1920px-FO76_Location_The_Crater_04.webp
Top of the World | 0.5579 | 0.4740 | 2/2a/Top_Of_The_World.png
Clarksburg | 0.4563 | 0.2274 | thumb/3/3f/FO76_Location_Clarksburg_01.webp/1280px-FO76_Location_Clarksburg_01.webp
Harpers Ferry | 0.7765 | 0.4850 | 3/35/FO76_Location_Harpers_Ferry_intersection.png
Lewisburg | 0.4076 | 0.6916 | a/a1/F76_Lewisburg.png
Sutton | 0.4006 | 0.4699 | thumb/3/35/FO76_Sutton_south.webp/1920px-FO76_Sutton_south.webp
Willard Corporate Housing | 0.4702 | 0.1859 | b/b6/F76_Willard_Corporate_Housing.png
Flooded Trainyard | 0.8044 | 0.7442 | thumb/6/6f/FO76_Location_Flooded_Trainyard_01.webp/1920px-FO76_Location_Flooded_Trainyard_01.webp
New Appalachian Central Trainyard | 0.5329 | 0.5392 | thumb/3/38/FO76_Location_New_Appalachian_Central_Trainyard_01.webp/1920px-FO76_Location_New_Appalachian_Central_Trainyard_01.webp
R&G Station | 0.5190 | 0.7332 | thumb/5/58/FO76_Location_R%26G_Station_01.webp/1920px-FO76_Location_R%26G_Station_01.webp
The Whitespring Station | 0.5329 | 0.5877 | 6/62/FO76_Whitespring_station.png
Hamley Run Camp | 0.0497 | 0.2124 | thumb/5/50/Hamley_Run_Camp.webp/1178px-Hamley_Run_Camp.webp
The Rust Kingdom | 0.0981 | 0.5102 | thumb/c/c0/Rust_Kingdom.webp/1920px-Rust_Kingdom.webp
Hocking Hills Station | 0.0636 | 0.3643 | thumb/8/8a/Hocking_Hills_Station.webp/1920px-Hocking_Hills_Station.webp
Prospect Hill | 0.1387 | 0.3153 | thumb/7/7a/Prospect_Hill.webp/1920px-Prospect_Hill.webp
Super Duper Mart | 0.1078 | 0.2876 | thumb/6/6d/Burning_Super.webp/1920px-Burning_Super.webp
Meadow Breeze Storage Depot | 0.0771 | 0.4651 | thumb/a/a6/Meadow_Breeze_Storage_Depot.webp/1920px-Meadow_Breeze_Storage_Depot.webp
Tycoon Lake | 0.1584 | 0.4928 | thumb/a/a8/Tycoon_Lake.webp/1920px-Tycoon_Lake.webp
Hawksbill Weather Station | 0.4618 | 0.8373 | 7/77/Hawksbill_Weather_Station.jpg
`,
  },
  {
    map: "tyria",
    base: "https://wiki.guildwars2.com/images/",
    list: `
Heart of the Bear | 0.6804 | 0.2712 | 4/45/Heart_of_the_Bear_destroyed.jpg
Hoelbrak | 0.6516 | 0.2662 | 9/96/Bear_Lodge.jpg
Heart of the Forge | 0.6907 | 0.3065 | 1/1e/Glint%27s_Trials_forge.jpg
Bjora Marches | 0.6976 | 0.1575 | 0/08/Whisper_in_the_Dark_01.jpg
Eye of the North | 0.7078 | 0.1908 | 7/7d/Eye_of_the_North_%28GW%29.jpg
Drizzlewood Coast | 0.6252 | 0.1748 | e/e5/No_Quarter_01.jpg
Wolf's Crossing Bridge | 0.6263 | 0.1789 | 1/1b/Wolf%27s_Crossing_Bridge_%28frozen%29.jpg
Petraj's Rest | 0.6235 | 0.1849 | thumb/8/8e/Petraj%27s_Rest_2.jpg/1920px-Petraj%27s_Rest_2.jpg
Noxious Castrum | 0.7227 | 0.2279 | 2/2c/Noxious_Castrum_2.jpg
Imperator Ruinbringer's Office | 0.7350 | 0.1677 | thumb/2/27/Bad_Blood_%28Bound_by_Blood%29_loading_screen.jpg/1920px-Bad_Blood_%28Bound_by_Blood%29_loading_screen.jpg
Aurene's Grace | 0.7583 | 0.1708 | 5/57/Aurene%27s_Crystals.jpg
Unity's Beacon | 0.7470 | 0.1581 | 4/45/Burning_effigy.jpg
Grothmar Valley | 0.7445 | 0.1638 | c/c7/Grothmar_Valley_teaser_1.jpeg
War Room | 0.7340 | 0.1667 | e/e6/War_Room_Portal.jpg
Lasciate Gateway | 0.5947 | 0.3565 | 7/7d/Lasciate_Gateway_%28east%29.jpg
Winterknell Labyrinth | 0.5359 | 0.3730 | 4/4b/Winterknell_Labyrinth_entrance.jpg
Shelter's Gate | 0.5431 | 0.3749 | 3/3a/Shelter%27s_Gate_%28Risen_control%29.jpg
Kitah Manse | 0.5753 | 0.3551 | c/c6/Kitah_Manse_1.jpg
Shelter Docks | 0.5714 | 0.3553 | 0/02/Shelter_Docks_2.jpg
Watchman's Roost | 0.5916 | 0.3700 | 7/7d/Watchman%27s_Roost.jpg
Blackhold Mine Camp | 0.5924 | 0.2341 | b/b4/Blackhold_Mine.jpg
Divinity's Reach | 0.5367 | 0.2366 | 3/38/Dwayna_High_Road.jpg
Queen's Heart Orphanage | 0.5405 | 0.2342 | 2/21/Queen%27s_Heart_Orphanage_%28The_Hospital_in_Jeopardy%29.jpg
Uzolan's Hideout | 0.5558 | 0.2676 | 2/26/Uzolan%27s_Hideout_1.jpg
Lion's Arch | 0.6008 | 0.2746 | 0/08/Escape_from_Lion%27s_Arch_1.jpg
Moran Memorial | 0.5937 | 0.2746 | b/b6/Moran_Memorial_%28old%29.jpg
Coriolis Plaza | 0.6030 | 0.2715 | 9/99/Coriolis_Plaza_%28old%29.jpg
Phoenix Roost | 0.5947 | 0.2797 | c/c6/Lion%27s_Gate_%28point_of_interest%29.jpg
The Vaults | 0.6015 | 0.2700 | thumb/3/36/The_Vaults.jpg/1920px-The_Vaults.jpg
Lion's Court | 0.5994 | 0.2721 | 9/91/Lion%27s_Court_%28original%29.jpg
Vigil Centerhouse | 0.6044 | 0.2787 | f/fb/Vigil_Centerhouse_interior.jpg
Black Lion Trading Company HQ | 0.5966 | 0.2718 | 6/6c/Black_Lion_Trading_Company_HQ_%28old%29.jpg
Macha's Landing | 0.5953 | 0.2748 | 5/56/Old_Macha%27s_Landing.jpg
Guild Initiative Headquarters | 0.6102 | 0.2721 | 8/81/Guild_Initiative_Headquarters_entrance.jpg
Queen's Throne Room | 0.5367 | 0.2366 | e/ea/Queen%27s_Throne_Room_entrance_hall.jpg
Vigil Headquarters | 0.5898 | 0.2589 | thumb/f/fc/Vigil_Headquarters_East.jpg/1920px-Vigil_Headquarters_East.jpg
Lion's Arch Aerodrome | 0.6003 | 0.2753 | 2/21/Lion%27s_Arch_Aerodrome_Exterior.jpg
Chieftain's Hollow | 0.5607 | 0.2256 | d/d1/Chieftain%27s_Hollow.jpg
Fisherman's Ship | 0.5532 | 0.2413 | 9/91/Fisherman%27s_Ship_corrupted.jpg
Splorg Metamystics Lab | 0.4987 | 0.3177 | e/e0/Splorg_Metamystics_Lab_2.jpg
The Grove | 0.5273 | 0.3270 | 8/8a/Great_Helix.jpg
`,
  },
  {
    map: "kalimdor",
    base: "https://warcraft.wiki.gg/images/",
    list: `
Ashenvale | 0.5000 | 0.3800 | thumb/Bough_Shadow.jpg/1920px-Bough_Shadow.jpg?9cbe5d
Azshara | 0.6300 | 0.3400 | AzsharaGeneralView.jpg?ea3e02
The Barrens | 0.5300 | 0.4800 | Far_Watch_Post.jpg?9f01b3
Darkshore | 0.4600 | 0.2600 | DarkshoreBeach.jpg?62e11e
Durotar | 0.5850 | 0.4800 | Durotar.jpg?c84baa
Dustwallow Marsh | 0.5650 | 0.6500 | Stonemaul_Ruins.jpg?43cd2f
Felwood | 0.5000 | 0.2400 | Bloodvenom_River.jpg?5db1ad
Feralas | 0.4200 | 0.6700 | Thalanaar.jpg?e1efad
Onyxia's Lair | 0.5700 | 0.6900 | Onyxia%27s_lair.jpg?995470
Silithus | 0.4300 | 0.8000 | Silithus.jpg?9099ce
Stonetalon Mountains | 0.4300 | 0.4200 | Windshear_Mine.jpg?4a27bc
Tanaris | 0.5600 | 0.8100 | Tanaris.jpg?9dea12
Teldrassil | 0.4300 | 0.0900 | Teldrassil.jpg?b699fd
Thousand Needles | 0.5200 | 0.7000 | Freewind_Post.jpg?47f146
Winterspring | 0.5800 | 0.2100 | Winterspring.jpg?cdaf0a
Bilgewater Harbor | 0.6450 | 0.3600 | Azshara_-_Bilgewater_Harbor_-_Overhead.jpg?acf0b1
Dolanaar | 0.4350 | 0.0850 | Dolanaar.jpg?c8fa21
Gadgetzan | 0.5650 | 0.7650 | Gadgetzan_cata.jpg?91df48
Darnassus | 0.4200 | 0.0900 | Darnassus_TCG.jpg?8618bb
Neferset City | 0.4600 | 0.9200 | Neferset_City.jpg?5975ac
Ramkahen | 0.4600 | 0.8800 | Ramkahen_city.jpg?6b789a
Ratchet | 0.5650 | 0.5400 | Ratchet_-_Retail.jpg?bca474
Ruins of Eldre'thar | 0.6200 | 0.3300 | Ruins_of_Eldre%27thar.jpg?7c6b9b
Thunder Bluff | 0.4700 | 0.5500 | thumb/Thunder_Bluff_HS.jpg/1920px-Thunder_Bluff_HS.jpg?fd3ca4
Zul'Farrak | 0.5350 | 0.7700 | Zul%27Farrak_aerial.jpg?90eb31
Astranaar | 0.4850 | 0.3800 | Journey_to_Astranaar_TCG.jpg?55b41c
`,
  },
  {
    map: "easternkingdoms",
    base: "https://warcraft.wiki.gg/images/",
    list: `
Alterac Mountains | 0.4750 | 0.4100 | Ruins_of_Alterac.jpg?a74f82
Arathi Highlands | 0.5300 | 0.4900 | The_Tower_of_Arathor.jpg?93b712
Badlands | 0.5400 | 0.6900 | Dustbowl.jpg?17a03d
Burning Steppes | 0.5100 | 0.7350 | Altar_of_Storms_%28Burning_Steppes%29.jpg?9da663
Deadwind Pass | 0.5170 | 0.8350 | Deadwind_pass.jpg?3c2956
Dun Morogh | 0.4550 | 0.6450 | Dun_Morogh.jpg?3919eb
Duskwood | 0.4750 | 0.8300 | Duskwood.jpg?53e263
Eastern Plaguelands | 0.5750 | 0.3500 | EasternPlaguelandsScenery.jpg?58582d
Elwynn Forest | 0.4600 | 0.7650 | Elwynn_Forest.jpg?784aae
Hillsbrad Foothills | 0.4600 | 0.4400 | Hillsbrad.jpg?5996d8
Hinterlands | 0.5350 | 0.4300 | Hinterlands_landscape.jpg?ed04d6
Loch Modan | 0.5250 | 0.6250 | Thelsamar.jpg?abe435
Redridge Mountains | 0.5250 | 0.7750 | Lakeshire_Inn.jpg?ef0194
Swamp of Sorrows | 0.5450 | 0.8150 | Swamp_of_Sorrows.jpg?ccad9b
Tirisfal Glades | 0.4400 | 0.3600 | Tirisfal_Glades.jpg?b0d307
Western Plaguelands | 0.5100 | 0.3600 | Ruins_of_Andorhal.jpg?5318d4
Westfall | 0.4250 | 0.8250 | thumb/BlizzCon_2018_-_Classic_Westfall.jpg/1920px-BlizzCon_2018_-_Classic_Westfall.jpg?e78ae3
Wetlands | 0.5150 | 0.5600 | The_Green_Belt.jpg?a6de62
Aerie Peak | 0.5150 | 0.4250 | Aerie_Peak_from_the_Sky.jpg?e5ff4f
Andorhal | 0.5050 | 0.3650 | Forsaken_andorhal.jpg?b34d59
Booty Bay | 0.4500 | 0.9400 | Booty_Bay_%28Post_Cata%29.jpg?9eb400
Dun Modr | 0.5150 | 0.5250 | Dun_Modr.jpg?e3cf87
Gilneas City | 0.4200 | 0.4950 | thumb/Gilneas_City_HS.jpg/1920px-Gilneas_City_HS.jpg?b4b69e
Goldshire | 0.4550 | 0.7700 | Goldshire.jpg?351bdc
Jintha'Alor | 0.5500 | 0.4500 | Jintha%27Alor.jpg?51a6d3
Ruins of Lordaeron | 0.4600 | 0.3700 | thumb/Forsaken_Kingdom_Updated_UI_Background.png/1920px-Forsaken_Kingdom_Updated_UI_Background.png?52ebe1
Menethil Harbor | 0.4800 | 0.5650 | Menethil_Harbor_after_Cataclysm.jpg?e8f255
Stratholme | 0.5750 | 0.3300 | Stratholme_CoS.jpg?4d709b
Stratholme | 0.5700 | 0.3300 | Stratholme_gates2.jpg?5b11d6
Silvermoon City | 0.5600 | 0.1500 | Silvermoon_City_Midnight_%28Forrest_Imel%29.jpg?46caf7
Stormwind City | 0.4370 | 0.7450 | thumb/Stormwind_City_Classic.jpg/1920px-Stormwind_City_Classic.jpg?2baf25
Stromgarde | 0.5150 | 0.4800 | Stromgarde_Keep_BfA.jpg?18954f
Tyr's Hand | 0.6000 | 0.3700 | Tyr%27s_Hand_3.jpg?37c7a0
Uldaman | 0.5400 | 0.6700 | Uldaman_entrance.jpg?fc8836
Shadowforge City | 0.4950 | 0.7100 | Shadowforge_City.jpg?eb8614
`,
  },
  {
    map: "eorzea",
    base: "https://ffxiv.consolegameswiki.com/mediawiki/images/",
    list: `
Ala Mhigo | 0.7900 | 0.3400 | 9/96/SB_Ala_Mhigo.png
Central Shroud | 0.6450 | 0.4000 | thumb/6/68/Central_Shroud.jpg/1920px-Central_Shroud.jpg
Central Thanalan | 0.5550 | 0.7000 | thumb/d/d7/Central_Thanalan.jpg/1920px-Central_Thanalan.jpg
Coerthas Central Highlands | 0.5200 | 0.3300 | 0/05/Coerthas_Central_Highlands.jpg
Coerthas Western Highlands | 0.4600 | 0.2300 | c/cf/Coerthas_Western_Highlands.jpg
East Shroud | 0.6900 | 0.4000 | thumb/3/35/East_Shroud.jpg/1920px-East_Shroud.jpg
Eastern La Noscea | 0.4100 | 0.5800 | thumb/9/90/Eastern_La_Noscea.jpg/1920px-Eastern_La_Noscea.jpg
Eastern Thanalan | 0.6200 | 0.6600 | thumb/8/8c/Eastern_Thanalan_Zone.jpg/1920px-Eastern_Thanalan_Zone.jpg
Empyreum | 0.5150 | 0.2450 | thumb/6/67/Empyreum10.jpg/1920px-Empyreum10.jpg
Foundation | 0.5150 | 0.2600 | thumb/e/e8/Foundation.jpg/1920px-Foundation.jpg
Idyllshire | 0.3550 | 0.2900 | thumb/f/f9/Idyllshire.jpg/1920px-Idyllshire.jpg
Limsa Lominsa Lower Decks | 0.3150 | 0.6200 | 3/33/ARR_Limsa_Lominsa_Lower_Decks.png
Limsa Lominsa Upper Decks | 0.3150 | 0.6250 | 6/67/ARR_Limsa_Lominsa_Upper_Decks.png
Lower La Noscea | 0.3650 | 0.6500 | thumb/b/b8/Lower_La_Noscea.jpg/1920px-Lower_La_Noscea.jpg
Middle La Noscea | 0.3600 | 0.6000 | thumb/f/fd/Middle_La_Noscea.jpg/1920px-Middle_La_Noscea.jpg
Mist | 0.3400 | 0.6550 | 3/3b/The_topmast1.jpg
Mor Dhona | 0.5450 | 0.5000 | thumb/4/4e/Mor_Dhona_Zone.jpg/1920px-Mor_Dhona_Zone.jpg
New Gridania | 0.6550 | 0.3700 | thumb/8/88/Adders_nest1.jpg/1920px-Adders_nest1.jpg
North Shroud | 0.6300 | 0.3300 | thumb/d/d5/North_Shroud.jpg/1920px-North_Shroud.jpg
Old Gridania | 0.6600 | 0.3750 | thumb/2/25/Old_Gridania.jpg/1920px-Old_Gridania.jpg
Outer La Noscea | 0.3750 | 0.4700 | thumb/9/9f/Outer_La_Noscea.jpg/1920px-Outer_La_Noscea.jpg
Rhalgr's Reach | 0.7450 | 0.3300 | 4/40/Rhalgrs_reach_concept_art2.jpg
South Shroud | 0.6700 | 0.4600 | thumb/a/a1/South_Shroud.jpg/1920px-South_Shroud.jpg
Southern Thanalan | 0.5600 | 0.8500 | thumb/4/47/Southern_Thanalan_Zone.jpg/1920px-Southern_Thanalan_Zone.jpg
The Churning Mists | 0.4700 | 0.1300 | thumb/e/ed/The_Churning_Mists_Zone.jpg/1920px-The_Churning_Mists_Zone.jpg
The Dravanian Forelands | 0.4200 | 0.2000 | thumb/5/5f/The_Dravanian_Forelands_Zone.jpg/1920px-The_Dravanian_Forelands_Zone.jpg
The Dravanian Hinterlands | 0.3500 | 0.2700 | thumb/8/82/The_Dravanian_Hinterlands_Zone.jpg/1920px-The_Dravanian_Hinterlands_Zone.jpg
The Goblet | 0.5450 | 0.7800 | 8/87/The_sultanas_breath1.jpg
The Lavender Beds | 0.6650 | 0.4100 | 8/82/Lilly_hills1.jpg
The Peaks | 0.7700 | 0.3100 | 6/6a/The_peaks_img1.jpg
The Pillars | 0.5150 | 0.2400 | thumb/f/f9/The_Pillars_Zone.jpg/1920px-The_Pillars_Zone.jpg
The Sea of Clouds | 0.5300 | 0.1700 | thumb/5/5c/Sea_of_Clouds_High.jpg/1920px-Sea_of_Clouds_High.jpg
The Waking Sands | 0.4750 | 0.7000 | thumb/e/e8/The_Waking_Sands_Exterior.jpg/1920px-The_Waking_Sands_Exterior.jpg
Ul'dah - Steps of Nald | 0.5600 | 0.7350 | thumb/a/ac/Ul%27dah_-_Steps_of_Nald.jpg/1920px-Ul%27dah_-_Steps_of_Nald.jpg
Ul'dah - Steps of Thal | 0.5600 | 0.7400 | thumb/9/98/Ul%27dah_-_Steps_of_Thal.jpg/1920px-Ul%27dah_-_Steps_of_Thal.jpg
Upper La Noscea | 0.3700 | 0.5300 | thumb/d/df/Upper_La_Noscea.jpg/1920px-Upper_La_Noscea.jpg
Western La Noscea | 0.3350 | 0.5800 | thumb/0/0d/Western_La_Noscea.jpg/1920px-Western_La_Noscea.jpg
Western Thanalan | 0.5000 | 0.7200 | thumb/8/82/Western_Thanalan_Zone.jpg/1920px-Western_Thanalan_Zone.jpg
`,
  },
  {
    map: "libertycitytrois",
    base: "https://gtwfilesie.grandtheftwiki.com/",
    list: `
Bolt Burgers | 0.4300 | 0.8300 | BoltBurgers-GTAIII-BedfordPoint-exterior.jpg
Borgnine Taxis | 0.6250 | 0.3300 | BorgnineTaxis-GTAIII-HQ.jpg
The Bowlers Fist | 0.5700 | 0.4600 | TheBowlersFist-GTAIII-exterior.jpg
Capital Autos | 0.6680 | 0.3600 | CapitalAutos-GTAIII-exterior.jpg
Cheap Thrills | 0.5700 | 0.4600 | CheapThrills-GTAIII-exterior.jpg
Classic Nails | 0.6600 | 0.4800 | ClassicNails-GTAIII-exterior.jpg
Curve | 0.4700 | 0.4200 | Curve-GTAVCS-Downtown-exterior.jpg
Cut | 0.6150 | 0.5700 | Cut-GTAIII-exterior.jpg
Dry Cleaning | 0.6600 | 0.4800 | DryCleaning-GTAIII-exterior.jpg
Fellas | 0.5700 | 0.4600 | Fellas-GTAIII-exterior.jpg
The Glenwood Drugstore | 0.5700 | 0.4600 | TheGlenwoodDrugstore-GTAIII-exterior.jpg
Hanpen | 0.5700 | 0.4600 | Hanpen-GTAIII-exterior.jpg
Harwood Autocrusher and Junkyard | 0.6450 | 0.3000 | HarwoodAutocrusher%26Junkyard-GTAIII-entrance.jpg
Joe's Pizza | 0.4300 | 0.8300 | Joe%27sPizza-GTAIII-exterior.jpg
Joey's Garage | 0.6550 | 0.6650 | Joey%27sGarage-GTAIII-exterior.jpg
Kai Lee's Hot Sauce Company | 0.6100 | 0.5700 | KaiLee%27sHotSauceCompany-GTAIII-signage.jpg
Kenji's Casino | 0.4950 | 0.8450 | Kenji%27sCasino-GTAIII-mainentrance.jpg
Liberty Memorial Coliseum | 0.3850 | 0.3850 | LibertyMemorialColiseum-GTAIII-southwest.jpg
Marco's Bistro | 0.7000 | 0.4900 | Marco%27sBistro-GTAIII-exterior.jpg
Mean Street Taxis | 0.6400 | 0.6800 | MeanStreetTaxis-GTAIII-Trentondepot-exterior.jpg
Momma's Restaurante | 0.6750 | 0.4350 | Momma%27sRestaurante-GTAIII-exterior.jpg
Phil Cassidy's Army Surplus | 0.4230 | 0.2750 | Phil%27sArmySurplus-GTAIII-render.jpg
Raffles Fish Factory | 0.6250 | 0.5900 | RafflesFishFactory-GTAIII-exterior.jpg
Roast Peking Duck | 0.6100 | 0.5700 | RoastPekingDuck-GTAIII-exterior.jpg
Seafood Co. Inc. | 0.6100 | 0.5700 | SeafoodCo.Inc.-GTAIII-exterior.jpg
Sex Club Seven | 0.5650 | 0.4750 | SexClubSeven-GTAIII-exterior.jpg
Sunshine Plumbing Distribution | 0.6100 | 0.5700 | SunshinePlumbingDistribution-GTAIII-exterior.jpg
Supa Save! | 0.6800 | 0.5650 | SupaSave%21-GTAIII-exterior.jpg
Woody's Topless Bar | 0.5700 | 0.4600 | Woody%27sToplessBar-GTAIII-exterior.jpg
XXX Mags | 0.5700 | 0.4600 | XXXMags-GTAIII-exterior.jpg
`,
  },
  {
    map: "vicecity",
    base: "https://gtwfilesie.grandtheftwiki.com/",
    list: `
El Swanko Casa | 0.7263 | 0.2893 | ElSwankoCasa-GTAVC-exterior.jpg
InterGlobal Studios | 0.5834 | 0.1892 | InterglobalStudios-GTAVC-overview.jpg
Links View Apartment | 0.6882 | 0.3684 | LinksViewApartment-GTAVC-exterior.jpg
North Point Mall | 0.7216 | 0.1594 | NorthPointMall-GTAVC-exterior.jpg
Ocean View Hospital | 0.5262 | 0.7372 | OceanViewHospital-GTAVC-exterior.jpg
Ocean View Hotel | 0.6549 | 0.8387 | OceanViewHotel-GTAVC-exterior.jpg
Print Works | 0.2784 | 0.5177 | PrintWorks-GTAVC-exterior.jpg
Rafael's | 0.6167 | 0.7566 | Rafael%27s-GTAVC-exterior.jpg
Vercetti Estate | 0.4881 | 0.6222 | VercettiEstate-GTAVC-exterior.jpg
Big Bills Bowls | 0.3928 | 0.0787 | BigBillsBowls-GTAVC-exterior.jpg
Bunch of Tools | 0.6072 | 0.5998 | BunchofTools-GTAVC-exterior.jpg
Kaufman Cabs | 0.3070 | 0.3863 | KaufmanCabs-GTAVC-exterior.jpg
Malibu Club | 0.7311 | 0.4729 | MalibuClub-GTAVC-nighttime-exterior.jpg
The Pole Position Club | 0.5977 | 0.8461 | PolePosition-GTAVC-exterior.jpg
Ryton Aide | 0.3594 | 0.4774 | RytonAide-GTAVC-exterior.png
Screw This | 0.3023 | 0.6371 | ScrewThis-GTAVC-exterior.jpg
Sunshine Autos | 0.3070 | 0.6864 | SunshineAutos-GTAVC-exterior.jpg
The Greasy Chopper | 0.4357 | 0.3042 | TheGreasyChopper-GTAVC-exterior.jpg
Tooled Up | 0.7216 | 0.1594 | TooledUp-GTAVC-exterior.jpg
Dispensary | 0.7216 | 0.1668 | Dispensary-GTAVC-VicePoint-exterior.jpg
Colon Hotel, Ocean Drive | 0.6550 | 0.7500 | ColonHotel-GTAVC-exterior.jpg
Dakota Hotel, Ocean Drive | 0.6550 | 0.7500 | DakotaHotel-GTAVC-exterior.jpg
Deacon Hotel, Ocean Drive | 0.6550 | 0.7500 | DeaconHotel-GTAVC-exterior.jpg
Laurence Hotel, Ocean Drive | 0.6550 | 0.7500 | LaurenceHotel-GTAVC-exterior.jpg
Russell Hotel, Ocean Drive | 0.6550 | 0.7500 | RussellHotel-GTAVC-exterior.jpg
Front Page Café, Ocean Drive | 0.6550 | 0.7500 | FrontPageCaf%C3%A9-GTAVC-exterior.jpg
Moist Palms Hotel | 0.4000 | 0.2000 | MoistPalmsHotel-GTAVC-exterior.jpg
Nene's Barber Shop | 0.3450 | 0.4200 | Nene%27sBarberShop-GTAVC-exterior.jpg
La Tradicion Cubana Cigar Factory | 0.3450 | 0.4100 | LaTradicionCubanaCigarFactory-GTAVC-exterior.jpg
Galeria Musical | 0.3300 | 0.5800 | GaleriaMusical-GTAVC-exterior.jpg
Pizza Face | 0.3300 | 0.5800 | PizzaFace-GTAVC-exterior.jpg
Vlads VCR Emporium | 0.3800 | 0.2100 | VladsVCREmporium-GTAVC-exterior.jpg
Escobar International | 0.2000 | 0.7300 | DMAirRockstar-GTAIII-aeroplane.jpg
Wayland Surfboards | 0.6400 | 0.8000 | WaylandSurfboards-GTAVC-exterior.jpg
`,
  },
  {
    map: "lostheaven",
    base: "https://mafia.wiki.gg/images/",
    list: `
Bertorelli's Bakery | 0.3900 | 0.5800 | thumb/BertorellisBakery-MafiaDE.png/1920px-BertorellisBakery-MafiaDE.png?15feb2
Central Rail Station | 0.3250 | 0.6400 | Central_Rail_Station.jpg?e24390
Chinatown | 0.3850 | 0.5050 | thumb/Chinatown_%28Mafia_DE%29.png/1920px-Chinatown_%28Mafia_DE%29.png?9a682f
City Cemetery | 0.7900 | 0.6600 | City_Cemetery.jpg?3a6456
Downtown | 0.6600 | 0.6100 | thumb/Downtown_%28Mafia_DE%29.png/1920px-Downtown_%28Mafia_DE%29.png?9e2eb7
East River | 0.5850 | 0.6000 | East_River.jpg?ce13e2
Holbrook Park | 0.7250 | 0.5500 | thumb/HolbrookPark-MafiaDE.png/1920px-HolbrookPark-MafiaDE.png?6de76c
Little Italy | 0.3750 | 0.5600 | thumb/Little_Italy_%28Mafia_DE%29.png/1920px-Little_Italy_%28Mafia_DE%29.png?96b10f
Little Italy Park | 0.4250 | 0.5450 | thumb/LittleItalyPark-MafiaDE.png/1920px-LittleItalyPark-MafiaDE.png?ec1cdc
Lost Heaven County Prison | 0.4900 | 0.5350 | thumb/LostHeavenCountyPrison-MafiaDE.png/1920px-LostHeavenCountyPrison-MafiaDE.png?8efba4
Lost Heaven Harbor | 0.3700 | 0.6750 | thumb/LostHeavenHarbor-MafiaDE.png/1920px-LostHeavenHarbor-MafiaDE.png?1c3480
Lost Heaven Queen | 0.5500 | 0.7050 | Lost_Heaven_Queen.jpg?f0f6d0
Robinson Park | 0.4750 | 0.5150 | thumb/Robinson_Park.png/1920px-Robinson_Park.png?488a88
St. Peter's Docks | 0.5500 | 0.7000 | St._Peter%27s_Docks.jpg?4b13fc
The Waterfront | 0.6050 | 0.6000 | The_Waterfront.jpg?33b78e
West River | 0.4450 | 0.5800 | West_River.jpg?3deca4
Works Quarter | 0.2900 | 0.6200 | thumb/Works_Quarter.png/1920px-Works_Quarter.png?7b14b4
Central Island | 0.5100 | 0.6200 | thumb/Central_Island_%28Mafia%29.png/1920px-Central_Island_%28Mafia%29.png?2fb5ce
Chinatown | 0.3850 | 0.5050 | thumb/Chinatown_%28Mafia%29.png/1920px-Chinatown_%28Mafia%29.png?f1c424
Down Town | 0.6600 | 0.6000 | thumb/Down_Town.png/1920px-Down_Town.png?a8940b
Holbrook | 0.7900 | 0.5350 | thumb/Hoboken_%28Mafia%29.png/1920px-Hoboken_%28Mafia%29.png?5bf214
Holbrook, passage à niveau | 0.7900 | 0.5350 | thumb/HobokenRailroadCrossings-Mafia-NorthSide.png/1920px-HobokenRailroadCrossings-Mafia-NorthSide.png?559a1c
Little Italy | 0.3750 | 0.5600 | thumb/Little_Italy_%28Mafia%29.png/1920px-Little_Italy_%28Mafia%29.png?d46dd9
Lost Heaven County Jail | 0.4900 | 0.5350 | Lost_Heaven_County_Jail_%28Mafia%29.jpg?f18525
Lost Heaven International Airport | 0.7200 | 0.4050 | thumb/Lost_Heaven_International_Airport_%28Mafia%29.png/1920px-Lost_Heaven_International_Airport_%28Mafia%29.png?cad6b0
Lost Heaven Racing Circuit | 0.1700 | 0.5700 | thumb/Lost_Heaven_Racing_Circuit_%28Mafia%29.png/1920px-Lost_Heaven_Racing_Circuit_%28Mafia%29.png?d92099
North Park | 0.6450 | 0.5200 | thumb/New_Ark_%28Mafia%29.png/1920px-New_Ark_%28Mafia%29.png?9356da
Beech Hill | 0.8800 | 0.5850 | thumb/Oak_Hill_%28Mafia%29.png/1920px-Oak_Hill_%28Mafia%29.png?bc9141
Port of Lost Heaven | 0.3700 | 0.6750 | thumb/Port_of_Lost_Heaven_%28Mafia%29.png/1920px-Port_of_Lost_Heaven_%28Mafia%29.png?821d4a
Works Quarter | 0.2900 | 0.6200 | thumb/Works_Quarter_%28Mafia%29.png/1920px-Works_Quarter_%28Mafia%29.png?c115b6
`,
  },
  {
    map: "empirebay",
    base: "https://mafia.wiki.gg/images/",
    list: `
Car Rental | 0.7400 | 0.4700 | thumb/NorthMillvilleCarRental-MafiaII.png/1920px-NorthMillvilleCarRental-MafiaII.png?e926b5
Charlie's Service Station | 0.5400 | 0.8300 | Charlie%27s_Service_Station.png?6ec686
Chinatown | 0.6900 | 0.5600 | thumb/Chinatown-MafiaII.png/1920px-Chinatown-MafiaII.png?d2ee6b
Chinatown Park | 0.6900 | 0.5600 | thumb/ChinatownPark-MafiaII.png/1920px-ChinatownPark-MafiaII.png?88eb75
Empire Bay Forge | 0.8000 | 0.5000 | JV_Load_Screen_11.png?984f8d
Harry's Gun Shop | 0.2800 | 0.1700 | Harry%27s_Gun_Shop.png?2bf994
Lincoln Park | 0.5100 | 0.6000 | Lincoln_Park.png?12468b
Little Italy | 0.6500 | 0.4200 | thumb/LittleItaly-MafiaII.png/1920px-LittleItaly-MafiaII.png?b4c54d
Maxwell's Supermarket | 0.1700 | 0.6700 | Maxwell%27s_Supermarket.jpg?9e7588
Port of Empire Bay | 0.5300 | 0.9200 | thumb/PortOfEmpireBay-MafiaII.png/1920px-PortOfEmpireBay-MafiaII.png?18913d
Printery | 0.7900 | 0.6800 | Printery_01.jpg?15a3fc
Sea Gift Fishing Company | 0.6900 | 0.5600 | Sea_Gift_Fishing_Co.png?1240df
Union Station | 0.5000 | 0.1100 | Union_Station.jpg?245bbf
Vangel's | 0.5100 | 0.6700 | thumb/Vangels-MafiaII.png/1920px-Vangels-MafiaII.png?dae8e3
Westbank Steel | 0.8000 | 0.4800 | Westbank_Steel.png?7078aa
El Greco's House | 0.4800 | 0.2700 | El_Greco%27s_House.png?9cf040
Falcone Garage | 0.6900 | 0.5600 | Falcone_Garage.jpg?e606da
Greenfield Park | 0.1700 | 0.3300 | Greenfield_Park.png?d6b3b9
Hillwood House | 0.6600 | 0.2600 | Hillwood_House.png?2f0cbf
South Millville Industrial Estate | 0.8000 | 0.7200 | South_Millville_Industrial_Estate.png?1561f6
Uptown Parking | 0.4700 | 0.4200 | Uptown_Parking.jpg?c0a50d
Millville Garage | 0.8000 | 0.4700 | Millville_Garage.png?c38665
`,
  },
  {
    map: "newbordeaux",
    base: "https://mafia.wiki.gg/images/",
    list: `
Anna's Safehouse | 0.7500 | 0.3700 | Anna%27s_Safehouse.jpg?c3d1a9
Baron Saturday's Fun Park | 0.3700 | 0.6900 | Baron_Saturday%27s_Fun_Park.jpg?66559e
Best Oil Racket | 0.7500 | 0.4000 | Best_Oil_Racket.jpg?603446
Big Mouth Jazz Club | 0.6200 | 0.4500 | Big_Mouth_Jazz_Club.jpg?4ab0ce
Black Market Superstore | 0.7100 | 0.5700 | Black_Market_Superstore.jpg?e5b2ef
Brandt University | 0.5200 | 0.4000 | thumb/BrandtUniversity-MafiaIII.png/1920px-BrandtUniversity-MafiaIII.png?1bf8a2
Burke's Iron & Metal | 0.6600 | 0.3500 | thumb/BurkesIron%26Metal-MafiaIII.png/1920px-BurkesIron%26Metal-MafiaIII.png?3c7919
Cavar Construction Site | 0.5200 | 0.5000 | Cavar_Construction_Site.jpg?f7b688
Cavar Construction Yard | 0.5000 | 0.5400 | Cavar_Construction_Yard.jpg?bb98c3
Chitimacha Hill | 0.3700 | 0.4900 | thumb/ChitimachaHill-MafiaIII.png/1920px-ChitimachaHill-MafiaIII.png?8d7539
Chitimacha Hill Quarry | 0.3700 | 0.5000 | Chitimacha_Hill_Quarry.jpg?931f17
City Park | 0.4800 | 0.4000 | thumb/CityPark-MafiaIII.png/1920px-CityPark-MafiaIII.png?aeb2b5
Cleavon Duvall State Park | 0.4000 | 0.3700 | Cleavon_Duvall_State_Park.jpg?63ec0f
Coastal Patrol Marina | 0.7200 | 0.4950 | Coastal_Patrol_Marina.jpg?e66ee3
Delray Hollow Cemetery | 0.4000 | 0.6200 | Delray_Hollow_Cemetery.jpg?161f12
Delray Hollow High School | 0.4000 | 0.6200 | thumb/DelrayHollowHighSchool-MafiaIII.png/1920px-DelrayHollowHighSchool-MafiaIII.png?3d5199
Delray Hollow Train Station | 0.4000 | 0.6200 | thumb/DelrayHollowTrainStation-MafiaIII.png/1920px-DelrayHollowTrainStation-MafiaIII.png?8dded4
Delvecchio Storage | 0.6200 | 0.4600 | Delvecchio_Storage.jpg?e9c69a
Dice Alley | 0.7000 | 0.5800 | Dice_Alley.jpg?e54c05
Dominik's Sugar | 0.5600 | 0.6400 | thumb/DominiksSugar-MafiaIII.png/1920px-DominiksSugar-MafiaIII.png?5b11d6
Fight Alley | 0.7000 | 0.5800 | Fight_Alley.jpg?c15cc7
Frisco Fields Beach | 0.5300 | 0.3050 | thumb/FriscoFieldsBeach-MafiaIII.png/1920px-FriscoFieldsBeach-MafiaIII.png?75fe8b
General's Circle | 0.5250 | 0.4700 | General%27s_Circle.jpg?3b0986
Holland Bros. Shipping & Freight | 0.7400 | 0.3800 | thumb/HollandBrosShipping%26Freight-MafiaIII.png/1920px-HollandBrosShipping%26Freight-MafiaIII.png?1eab57
Mama Righetti's Bakery | 0.7000 | 0.5800 | Mama_Righetti%27s_Bakery.png?141496
Marais Airport | 0.3000 | 0.6200 | thumb/MaraisAirport-MafiaIII-Overview.png/1920px-MaraisAirport-MafiaIII-Overview.png?c937cf
Marshall's Office | 0.7400 | 0.7000 | Marshall%27s_Office.jpg?2a58f1
Montreaux Square | 0.6200 | 0.4900 | thumb/MontreauxSquare-MafiaIII.png/1920px-MontreauxSquare-MafiaIII.png?60bb28
North Lake Airport | 0.6200 | 0.0400 | thumb/NorthLakeAirport-MafiaIII-Overview.png/1920px-NorthLakeAirport-MafiaIII-Overview.png?dfcfba
Port Bourbon | 0.7700 | 0.4400 | thumb/PortBourbon-MafiaIII.png/1920px-PortBourbon-MafiaIII.png?63106a
Regent's Beach | 0.6300 | 0.3100 | thumb/RegentsBeach-MafiaIII.png/1920px-RegentsBeach-MafiaIII.png?afe4e3
Remote Disposal Site | 0.3700 | 0.4700 | Remote_Disposal_Site.jpg?1d392f
Retroussé Yacht Club | 0.4900 | 0.3200 | Retrouss%C3%A9_Yacht_Club.jpg?282913
Rigolet's Canning Company | 0.5800 | 0.5900 | Rigolet%27s_Canning_Company.jpg?9b5125
River Row Docks | 0.5800 | 0.5900 | thumb/RiverRowDocks-MafiaIII.png/1920px-RiverRowDocks-MafiaIII.png?1abe8f
Roberdeau Meat Packing | 0.6600 | 0.3500 | Roberdeau_Meat_Packing.jpg?f706b4
Southern Union Bunker | 0.5000 | 0.3600 | Southern_Union_Bunker.jpg?6c2976
St. Edmund's Catholic Church | 0.6400 | 0.4300 | thumb/St.EdmundsCatholicChurch-MafiaIII.png/1920px-St.EdmundsCatholicChurch-MafiaIII.png?f67c23
Stolen Goods Yard Sale | 0.7000 | 0.5800 | Stolen_Goods_Yard_Sale_South_3.jpg?1d971b
Sweetwater Distillery | 0.6600 | 0.3500 | Sweetwater_Distillery.png?917e1f
Tanager | 0.7600 | 0.4600 | thumb/Tanager-MafiaIII.png/1920px-Tanager-MafiaIII.png?27e0e6
United Dockworkers Warehouse | 0.5800 | 0.5900 | United_Dockworkers_Warehouse.jpg?aef862
Anderson Bay | 0.5600 | 0.9100 | thumb/AndersonBay-MafiaIII.png/1920px-AndersonBay-MafiaIII.png?f48e19
C.I.A. Safe House | 0.4400 | 0.8300 | thumb/CIASafeHouse-MafiaIII-Overview.png/1920px-CIASafeHouse-MafiaIII-Overview.png?2f29ff
Delray Glades | 0.4700 | 0.6200 | thumb/DelrayGlades-MafiaIII.png/1920px-DelrayGlades-MafiaIII.png?cdbe9a
Dixie Park | 0.5600 | 0.7000 | thumb/DixiePark-MafiaIII.png/1920px-DixiePark-MafiaIII.png?a49184
`,
  },
  {
    map: "miramar",
    base: "https://pubg.wiki.gg/images/",
    list: `
Cruz del Valle | 0.6800 | 0.1800 | Miramar_Cruz_del_Valle.png?954ff8
Torre Ahumada | 0.6650 | 0.0700 | Miramar_Torre_Ahumada.png?97178b
Los Higos | 0.3050 | 0.8900 | Miramar_Los_Higos.png?a9a8a1
Los Leones | 0.5600 | 0.6600 | Map2-wip-9.jpg?112ed3
Pecado | 0.4500 | 0.5200 | Miramar-Pecado-motel.png?f67f79
El Pozo | 0.2100 | 0.3450 | Miramar_El_Pozo.png?261f06
El Pozo | 0.2100 | 0.3450 | Miramar_El_Pozo_3.png?a2e3f7
Tierra Bronca | 0.8000 | 0.1450 | Miramar_Tierra_Bronca.png?9e44fd
San Martin | 0.4500 | 0.3450 | Miramar_San_Martin.png?89fb0a
Pecado | 0.4500 | 0.5200 | Miramar-Pecado.png?32e2c3
Monte Nuevo | 0.2400 | 0.4900 | Miramar_Monte_Nuevo.png?976e98
Planta Potabilizadora | 0.5250 | 0.2350 | Miramar_San_Martin_Landmark_Water_treatment.png?1fcdb9
Pecado | 0.4500 | 0.5200 | Miramar-Pecado-arena.jpeg?6407d1
Hacienda del Patrón | 0.5300 | 0.3450 | Miramar_San_Martin_2.png?800e91
Impala | 0.7750 | 0.5650 | Miramar_Impala.png?4833ea
Los Leones | 0.5600 | 0.6600 | Map2-wip-3-downtown.jpeg?cbbece
Complejo Penitenciario | 0.1000 | 0.8850 | Miramar-2.jpg?90a209
`,
  },
  {
    map: "sanhok",
    base: "https://pubg.wiki.gg/images/",
    list: `
Na Kham | 0.2800 | 0.8100 | Sanhok_Landmark_Na_Kham.jpg?4c1cc3
Ruins | 0.3000 | 0.6300 | Sanhok_Landmark_Temple.jpg?c21f10
Mongnai | 0.7600 | 0.1900 | Sanhok_Landmark_Mongnai.jpg?2bc5e0
Lakawi | 0.8600 | 0.5400 | Sanhok_Landmark_Lakawi.jpg?5c4331
Bhan | 0.7230 | 0.4850 | Sanhok_Landmark_Bhan.jpg?4793f5
Tambang | 0.1900 | 0.7000 | Sanhok_Landmark_Tambang.jpg?d68cd2
Quarry | 0.6650 | 0.6400 | Sanhok_Landmark_Quarry.jpg?4d072b
Cave | 0.6500 | 0.7450 | Sanhok_Landmark_Cave.jpg?e87a96
`,
  },
  {
    map: "vikendi",
    base: "https://pubg.wiki.gg/images/",
    list: `
Dobro Mesto | 0.1750 | 0.4100 | Vikendi-Dobro_Mesto.jpg?7a879b
Zabava | 0.4550 | 0.1950 | Vikendi-Zabava.jpg?61e7fe
Goroka | 0.4100 | 0.3850 | Vikendi-Goroka.jpg?f58f8b
Cement Factory | 0.7150 | 0.5250 | Vikendi-Cement_Factory.jpg?146272
Winery | 0.5300 | 0.7850 | Vikendi-Winery.jpg?b2951e
Volnova | 0.6050 | 0.7000 | Vikendi-Volnova.jpg?499f66
Trevno | 0.7800 | 0.1950 | Vikendi-Trevno.jpg?85186d
Dino Park | 0.3700 | 0.6250 | thumb/Vikendi-wip_5.png/1920px-Vikendi-wip_5.png?7823af
Podvosto | 0.6250 | 0.4400 | Vikendi-Podvosto.jpg?777301
Cosmodrome | 0.6250 | 0.2450 | Vikendi-wip_6.jpg?2b43f2
`,
  },
  {
    map: "palpagos",
    base: "https://palworld.wiki.gg/images/",
    list: `
Astral Mountains | 0.5600 | 0.1800 | Astral_Mountains.png?92e073
Autumn Rocks | 0.6300 | 0.4450 | Autumn_Rocks.png?c16746
Deep Bamboo Thicket | 0.5050 | 0.4040 | Deep_Bamboo_Thicket.png?e8ee4c
Feybreak Island | 0.2300 | 0.8100 | thumb/Feybreak_Tower_Scenery_1.png/1920px-Feybreak_Tower_Scenery_1.png?ee279e
Fisherman's Point | 0.4600 | 0.5550 | thumb/Fisherman_s_Village_Spawn.png/1920px-Fisherman_s_Village_Spawn.png?f7c662
Foot of the Astral Mountains | 0.5800 | 0.2800 | Foot_of_the_Astral_Mountains.png?116eb1
Fort Ruins | 0.6500 | 0.4600 | thumb/Fort_Ruins_Scenery_1.png/1920px-Fort_Ruins_Scenery_1.png?17e7fe
Frozen Coral Hill | 0.2300 | 0.8200 | thumb/Frozen_Coral_Hill_Scenery_1.png/1920px-Frozen_Coral_Hill_Scenery_1.png?cbe0f8
Loess Plains | 0.3100 | 0.7600 | thumb/Loess_Plains_Scenery_1.png/1920px-Loess_Plains_Scenery_1.png?3cb2e3
Marsh Island | 0.7200 | 0.4200 | Marsh_Island.png?e5df87
Scorched Hill | 0.2700 | 0.6600 | thumb/Scorched_Hill_Scenery_1.png/1920px-Scorched_Hill_Scenery_1.png?d73cf5
Sea Breeze Archipelago | 0.5600 | 0.5100 | thumb/Sea_Breeze_Archipelago_Scenery_1.png/1920px-Sea_Breeze_Archipelago_Scenery_1.png?4ecde1
Snow Island | 0.5800 | 0.2700 | Snow_Island.png?9bac09
Twilight Dunes | 0.7450 | 0.2000 | Twilight_Dunes.png?adf70a
Windswept Hills | 0.5600 | 0.4500 | Windswept_Hills.png?e70b9e
`,
  },
  {
    map: "echoes",
    base: "https://cdn.wikimg.net/en/zeldawiki/images/",
    list: `
Barracks | 0.4500 | 0.4700 | b/b7/EoW_Barracks.png
Eastern Hyrule Field | 0.6300 | 0.4200 | 9/97/EoW_Eastern_Hyrule_Field.png
Eastern Temple | 0.6500 | 0.4100 | 9/96/EoW_Eastern_Temple.png
Eldin Volcano | 0.1500 | 0.2500 | 8/8b/EoW_Eldin_Volcano.png
Eternal Forest | 0.3700 | 0.6300 | 6/63/EoW_Eternal_Forest.png
Eastern Zora River | 0.8700 | 0.2500 | 6/6c/EoW_Eastern_Zora_River.png
Faron Wetlands | 0.8300 | 0.8300 | 0/08/EoW_Faron_Wetlands.png
Hyrule Ranch | 0.2850 | 0.6000 | 3/3f/EoW_Flag_Race.png
Gerudo Palace | 0.0700 | 0.8400 | 3/3d/EoW_Gerudo_Palace.png
Gerudo Town | 0.0700 | 0.8400 | 4/4a/EoW_Gerudo_Town.png
Gerudo Town | 0.0700 | 0.8400 | 6/6a/EoW_Gerudo_Tag_Training.png
Gerudo Shop | 0.0700 | 0.8400 | 0/01/EoW_Gerudo_Shop.png
Gerudo Sanctum | 0.1600 | 0.8900 | 9/9a/EoW_Gerudo_Sanctum_2.png
Gerudo Sanctum | 0.1600 | 0.8900 | 8/8a/EoW_Gerudo_Sanctum.png
Goron City | 0.1800 | 0.3000 | 9/9e/EoW_Goron_City.png
Goron City | 0.1800 | 0.3000 | 2/2f/EoW_Goron_Race.png
Graveyard | 0.5050 | 0.3150 | a/a7/EoW_Graveyard.png
Heart Lake | 0.7420 | 0.9350 | a/a2/EoW_Heart_Lake.png
Great Fairy Shrine | 0.6070 | 0.6950 | 0/0c/EoW_Great_Fairy_Shrine_Exterior.png
Hebra Mountain | 0.5600 | 0.0900 | e/e0/EoW_Hebra_Mountain_Might_Crystal_3.png
Hebra Mountain | 0.5600 | 0.0900 | 7/7e/EoW_Hebra_Mountain_Piece_of_Heart_3.png
Hebra Mountain | 0.5600 | 0.0900 | a/ac/EoW_Hebra_Mountain.png
Hebra Mountain | 0.5600 | 0.0900 | 9/91/EoW_Hebra_Mountain_Might_Crystal_4.png
Hebra Mountain | 0.5600 | 0.0900 | a/a0/EoW_Hebra_Mountain_Might_Crystal_5.png
Hyrule Castle Town | 0.4700 | 0.4900 | b/b4/EoW_Hyrule_Castle_Town.png
Hyrule Castle | 0.4700 | 0.4150 | c/c0/EoW_Hyrule_Castle.png
Hyrule Ranch | 0.2850 | 0.6000 | 7/70/EoW_Hyrule_Ranch.png
Hyrule Castle Town Shop | 0.4700 | 0.4900 | 1/16/EoW_Hyrule_Castle_Town_Shop.png
Hyrule Ranch Shop | 0.2850 | 0.6000 | 2/2d/EoW_Hyrule_Ranch_Shop.png
Jabul Waters | 0.8300 | 0.2000 | 5/53/EoW_Jabul_Waters.png
Kakariko Village | 0.1900 | 0.4100 | 6/6b/EoW_Kakariko_Village.png
Kakariko Village Shop | 0.1900 | 0.4100 | d/db/EoW_Kakariko_Village_Shop.png
Kakariko Village | 0.1900 | 0.4100 | e/e2/EoW_Kakariko_Village_Cucco.png
Kakariko Village | 0.1900 | 0.4100 | 9/92/EoW_Kakariko_Village_Cucco_4.png
Kakariko Village | 0.1900 | 0.4100 | 2/2f/EoW_Kakariko_Village_Cucco_5.png
Lake Hylia | 0.6000 | 0.7000 | 8/80/EoW_Lake_Hylia.png
Lord Jabu-Jabu's Den | 0.8100 | 0.1150 | b/b2/EoW_Lord_Jabu-Jabu%27s_Den.png
Northern Sanctuary | 0.4650 | 0.3100 | 1/1d/EoW_Northern_Sanctuary.png
Oasis | 0.2050 | 0.8200 | 2/2b/EoW_Oasis.png
Zora Cove | 0.8900 | 0.5500 | 6/65/EoW_Rampage_in_Zora_Cove.png
Holy Mount Lanayru | 0.6450 | 0.2100 | 4/4c/EoW_Rift_on_Holy_Mount_Lanayru.png
River Zora Shop | 0.7900 | 0.1900 | 6/63/EoW_River_Zora_Shop.png
River Zora Village | 0.7900 | 0.1900 | a/ae/EoW_River_Zora_Village.png
Sacred Grove | 0.3700 | 0.6300 | c/c9/EoW_Sacred_Grove.png
Hyrule Ranch | 0.2850 | 0.6000 | c/ce/EoW_Runaway_Horse.png
Scrubton | 0.8250 | 0.7600 | 7/7a/EoW_Scrubton.png
East Ruins | 0.9550 | 0.8000 | 8/86/EoW_East_Ruins.png
Beach | 0.3500 | 0.9600 | 7/76/EoW_Beach.png
`,
  },
  {
    map: "koholint",
    base: "https://cdn.wikimg.net/en/zeldawiki/images/",
    list: `
Angler's Tunnel | 0.7050 | 0.2500 | 1/1d/LANS_Angler%27s_Tunnel.png
Animal Village | 0.8000 | 0.7800 | 5/50/LANS_Animal_Village.png
Wind Fish's Egg | 0.4150 | 0.1000 | d/dd/LANS_Ballad_of_the_Wind_Fish.png
Ancient Ruins | 0.7700 | 0.6500 | 7/70/LANS_Ancient_Ruins.png
Ancient Ruins | 0.8700 | 0.6800 | b/b0/LANS_Ancient_Ruins_%28Location%29.png
Bottle Grotto | 0.2850 | 0.2400 | b/bf/LANS_Bottle_Grotto.png
Catfish's Maw | 0.5930 | 0.8100 | f/f3/LANS_Catfish%27s_Maw.png
Cemetery | 0.4450 | 0.4600 | 0/01/LANS_Cemetery.png
Dampé's Shack | 0.4680 | 0.2850 | f/fd/LANS_Damp%C3%A9%27s_Shack.png
Color Dungeon | 0.4800 | 0.4800 | 1/1f/LANS_Color_Dungeon.png
Mount Tamaranch | 0.4150 | 0.1000 | 1/17/LANS_E3_2019_2.png
Martha's Bay, les rapides | 0.8500 | 0.4200 | 7/74/LANS_E3_2019_7.png
Yarna Desert | 0.9100 | 0.8500 | 6/6a/LANS_E3_2019_8.png
Dream Shrine | 0.2220 | 0.5400 | 4/46/LANS_Dream_Shrine.png
Eagle's Tower | 0.8900 | 0.1100 | 3/39/LANS_Eagle%27s_Tower.png
Face Shrine | 0.7600 | 0.5600 | 7/76/LANS_Face_Shrine.png
Mabe Village | 0.1700 | 0.6700 | c/ca/LANS_Exploration_for_the_First_Time.png
Goponga Swamp | 0.2300 | 0.2800 | 4/45/LANS_Goponga_Swamp.png
Kanalet Castle | 0.5950 | 0.4500 | a/aa/LANS_Kanalet_Castle_Promotional_Screenshot.png
Key Cavern | 0.3600 | 0.7000 | e/ef/LANS_Key_Cavern.png
Kanalet Castle | 0.5950 | 0.5100 | 7/71/LANS_Kanalet_Castle.png
House by the Bay | 0.4220 | 0.8950 | 9/94/LANS_House_by_the_Bay.png
Madam MeowMeow's House | 0.1150 | 0.6500 | 4/4a/LANS_Madam_MeowMeow%27s_House.png
Mabe Village | 0.1700 | 0.6700 | 6/6e/LANS_Mabe_Village.png
Manbo's Pond | 0.7780 | 0.8650 | b/ba/LANS_Manbo%27s_Pond.png
Mysterious Forest | 0.1500 | 0.4200 | c/c6/LANS_Looping_Path.png
Moblin Cave | 0.3450 | 0.5000 | 3/39/LANS_Moblin_Cave.png
Mysterious Forest | 0.1500 | 0.4200 | a/a2/LANS_Mysterious_Forest.png
Martha's Bay | 0.6000 | 0.9000 | 6/6e/LANS_Martha%27s_Bay.png
Marin and Tarin's House | 0.1800 | 0.6500 | 6/65/LANS_Marin_and_Tarin%27s_House.png
Mysterious Forest | 0.2350 | 0.4000 | 1/19/LANS_Mysterious_Forest_Great_Fairy_Fountain.png
Mysterious Forest | 0.1500 | 0.4200 | b/b3/LANS_Mysterious_Forest_Secret_Seashell.png
Toronbo Shores | 0.1300 | 0.9200 | 4/4d/LANS_Opening_Toronbo_Shores_2.png
Old Man Ulrira's House | 0.1150 | 0.7000 | c/c0/LANS_Old_Man_Ulrira%27s_House.png
Sale's House o' Bananas | 0.2400 | 0.8550 | 8/8d/LANS_Sale%27s_House_o%27_Bananas.png
Pothole Field | 0.4600 | 0.7900 | 8/8c/LANS_Pothole_Field.png
Richard's Villa | 0.4100 | 0.8050 | 8/8a/LANS_Richard%27s_Villa.png
Rapids Ride | 0.8500 | 0.4200 | c/c6/LANS_Rapids_Ride.png
Quadruplets House | 0.1870 | 0.5350 | 6/60/LANS_Quadruplets_House.png
Seashell Mansion | 0.6520 | 0.5550 | 9/9d/LANS_Seashell_Mansion.png
Tail Cave | 0.2450 | 0.8000 | b/bc/LANS_Tail_Cave.png
Tabahl Wasteland | 0.4400 | 0.3700 | e/ee/LANS_Tabahl_Wasteland.png
Tal Tal Mountain Range | 0.5700 | 0.1200 | f/f3/LANS_Tal_Tal_Mountain_Range.png
Village Library | 0.0500 | 0.6850 | 9/98/LANS_Village_Library.png
Turtle Rock | 0.0600 | 0.1450 | 2/2e/LANS_Turtle_Rock.png
Ukuku Prairie | 0.5600 | 0.6000 | 4/4c/LANS_Ukuku_Prairie.png
Mabe Village, la cabine | 0.1800 | 0.6950 | 9/94/LANS_Telephone_Booth_Mabe_Village.png
Town Tool Shop | 0.2350 | 0.6100 | 0/05/LANS_Town_Tool_Shop.png
Trendy Game | 0.2400 | 0.6950 | a/ad/LANS_Trendy_Game.png
Toronbo Shores | 0.1500 | 0.9200 | 4/47/LANS_Toronbo_Shores_Marin.png
Yarna Desert | 0.9100 | 0.8500 | c/c3/LANS_Yarna_Desert.png
Witch's Hut | 0.3750 | 0.3400 | 6/69/LANS_Witch%27s_Hut.png
`,
  },
  {
    map: "twilight",
    base: "https://cdn.wikimg.net/en/zeldawiki/images/",
    list: `
Agitha's Castle | 0.5400 | 0.4100 | a/ac/TPHD_Agitha%27s_Castle.png
Barnes Bomb Shop | 0.8050 | 0.5050 | 0/04/TPHD_Barnes_Bomb_Shop.png
Death Mountain | 0.8450 | 0.4400 | 7/7a/TPHD_Death_Mountain_Goron_Roll.png
Death Mountain Trail | 0.8450 | 0.4500 | 9/9f/TPHD_Death_Mountain_Trail.png
Coro's House | 0.5500 | 0.7450 | b/b2/TPHD_Coro%27s_House.png
Coro's Store | 0.5500 | 0.7450 | a/aa/TPHD_Coro%27s_Store.png
Death Mountain Hot Spring | 0.8600 | 0.3800 | 5/50/TPHD_Death_Mountain_Hot_Spring.png
Eldin Spring | 0.8100 | 0.5500 | 3/31/TPHD_Eldin_Spring.png
Faron Spring | 0.5500 | 0.7700 | 6/60/TPHD_Faron_Spring.png
Elde Inn | 0.8100 | 0.5150 | 3/3b/TPHD_Elde_Inn.png
Forest Temple | 0.4750 | 0.7000 | e/e8/TPHD_Forest_Temple.png
Forest Temple | 0.4900 | 0.7000 | 8/8c/TPHD_Forest_Temple_Path_2.png
Goat Barn | 0.5550 | 0.9050 | 6/63/TPHD_Goat_Barn.png
Goron Mines | 0.8700 | 0.3700 | 7/7c/TPHD_Goron_Mines.png
Hyrule Field (Faron Province) | 0.5500 | 0.5800 | b/ba/TPHD_Hyrule_Field_%28Faron_Province%29.png
Jaggle's House | 0.5550 | 0.8500 | e/ec/TPHD_Jaggle%27s_House.png
Kakariko Village | 0.8100 | 0.5100 | a/a6/TPHD_Kakariko_Village.png
Kakariko Hot Spring | 0.8100 | 0.5050 | d/db/TPHD_Kakariko_Hot_Spring.png
Kakariko Village Graveyard | 0.8450 | 0.5400 | 1/17/TPHD_Kakariko_Village_Graveyard.png
Link's House | 0.5550 | 0.8300 | 9/90/TPHD_Link%27s_House.png
Lakebed Temple | 0.4400 | 0.5000 | 6/65/TPHD_Lakebed_Temple_Interior.png
Lakebed Temple | 0.4400 | 0.5000 | d/d2/TPHD_Lakebed_Temple.png
Mayor Bo's House | 0.5550 | 0.8500 | 2/2c/TPHD_Mayor_Bo%27s_House.png
Malo Mart Flagship Store | 0.8100 | 0.5100 | a/af/TPHD_Malo_Mart_Flagship_Store.png
Ordona Bridge | 0.5500 | 0.7900 | 9/96/TPHD_Ordona_Bridge.png
Ordon Spring | 0.5350 | 0.8100 | 7/77/TPHD_Ordon_Spring.png
Ordon Woods | 0.5500 | 0.8300 | a/ac/TPHD_Ordon_Woods.png
Ordon Ranch | 0.5550 | 0.9000 | c/cd/TPHD_Ordon_Ranch.png
N. Faron Woods | 0.5200 | 0.6900 | 6/69/TPHD_N._Faron_Woods.png
Ordon Village | 0.5550 | 0.8500 | c/cd/TPHD_Ordon_Village.png
Rusl, Uli & Colin's House | 0.5550 | 0.8500 | 8/8e/TPHD_Rusl%2C_Uli_%26_Colin%27s_House.png
Sacred Grove | 0.4400 | 0.6700 | 2/2d/TPHD_Sacred_Grove_Promotional_Screenshot.png
Snowpeak Ruins | 0.2100 | 0.2900 | f/f3/TPHD_Snowpeak_Ruins_Bedroom.png
Sera's Sundries | 0.5550 | 0.8500 | e/e9/TPHD_Sera%27s_Sundries.png
Sanctuary | 0.8100 | 0.5350 | 1/14/TPHD_Sanctuary.png
S. Faron Woods | 0.5500 | 0.7550 | 5/5e/TPHD_S._Faron_Woods.png
Temple of Time | 0.4400 | 0.6550 | 8/82/TPHD_Temple_of_Time.png
Forest Temple | 0.4750 | 0.7000 | c/c6/TPHD_Wind_Gorge.png
Trill's Shop | 0.5100 | 0.7000 | a/af/TPHD_Trill%27s_Shop.png
`,
  },
  {
    map: "skyward",
    base: "https://cdn.wikimg.net/en/zeldawiki/images/",
    list: `
Ancient Cistern | 0.7400 | 0.8200 | c/c4/SSHD_Ancient_Cistern.png
Eldin Volcano | 0.5400 | 0.2500 | 3/35/SSHD_Eldin_Volcano.png
Faron Woods | 0.8200 | 0.6600 | d/d6/SSHD_Faron_Woods.png
Faron Woods | 0.8200 | 0.6600 | e/eb/SSHD_Faron_Woods_2.png
The Great Tree | 0.7850 | 0.5500 | 0/09/SSHD_Faron_Woods_3.png
Eldin Volcano | 0.5450 | 0.3200 | 2/2b/SSHD_Eldin_Volcano_2.png
Earth Temple | 0.5450 | 0.2400 | 9/92/SSHD_Earth_Temple.png
Earth Temple | 0.5450 | 0.2400 | 5/58/SSHD_Earth_Temple_Drawbridge.png
Earth Temple | 0.5450 | 0.2400 | f/f8/SSHD_Earth_Temple_Entrance.png
Earth Temple | 0.5450 | 0.2400 | 5/5f/SSHD_Earth_Temple_Interior.png
Floria Waterfall | 0.8330 | 0.8200 | d/d2/SSHD_Floria_Waterfall.png
Faron Woods | 0.8200 | 0.6600 | 2/26/SSHD_In_the_Woods.png
The Great Tree | 0.7850 | 0.5500 | f/f5/SSHD_In_the_Woods_2.png
Lanayru Desert | 0.3800 | 0.6600 | 8/87/SSHD_Lanayru_Desert.png
Lanayru Desert | 0.3800 | 0.6600 | 2/2c/SSHD_Lanayru_Desert_2.png
Lanayru Sand Sea | 0.1100 | 0.6500 | d/de/SSHD_Lanayru_Sand_Sea.png
Temple of Time | 0.3600 | 0.5200 | 2/28/SSHD_Lanayru_Desert_Temple_of_Time.jpg
Lake Floria | 0.8400 | 0.8500 | 0/01/SSHD_Lake_Floria.png
Isle of the Goddess | 0.5300 | 0.4200 | 8/89/SSHD_Isle_of_the_Goddess.png
Skyloft | 0.5350 | 0.5100 | 9/9f/SSHD_Skyloft_2.png
Skyloft | 0.5350 | 0.5100 | f/f8/SSHD_Skyloft.png
Sealed Temple | 0.5650 | 0.7000 | c/c4/SSHD_Sealed_Temple.png
Sealed Temple | 0.5650 | 0.7000 | 6/63/SSHD_Sealed_Temple_entrance.jpg
Sealed Grounds | 0.5650 | 0.7700 | 7/72/SSHD_Sealed_Grounds.png
Skyview Temple | 0.8250 | 0.4000 | e/e0/SSHD_Skyview_Temple.png
Skyview Spring | 0.8250 | 0.3700 | 4/4e/SSHD_Skyview_Spring.png
Sealed Grounds | 0.5650 | 0.7700 | 4/4f/SSHD_Sealed_Grounds_Link.png
`,
  },
  {
    map: "dungeons",
    base: "https://minecraft.wiki/images/",
    list: `
Creeper Woods | 0.2780 | 0.4350 | thumb/MCD_Creeper_Woods.png/1920px-MCD_Creeper_Woods.png?274c0
Creepy Crypt | 0.1980 | 0.3700 | Creepy_Crypt.png?f999a
Soggy Swamp | 0.2870 | 0.7250 | MCD_Soggy_Swamp.png?b68bd
Soggy Cave | 0.2870 | 0.6100 | MCD_Soggy_Cave_Loading.png?d9d9e
Pumpkin Pastures | 0.4580 | 0.7000 | thumb/MCD_Pumpkin_Pastures.png/1920px-MCD_Pumpkin_Pastures.png?fad4e
Arch Haven | 0.5850 | 0.7100 | thumb/MCD_Arch_Haven_Loading.png/1920px-MCD_Arch_Haven_Loading.png?a9948
Cacti Canyon | 0.4320 | 0.5550 | MCD_Cacti_Canyon.png?11f61
Desert Temple | 0.6300 | 0.4750 | thumb/MCD_Desert_Temple.png/1920px-MCD_Desert_Temple.png?800f1
Lower Temple | 0.6520 | 0.5650 | MCD_Lower_Temple_Loading.png?d8233
Redstone Mines | 0.4460 | 0.3350 | MCD_Redstone_Mines.png?0fcdd
Fiery Forge | 0.6220 | 0.2250 | MCD_Fiery_Forge.png?12968
Highblock Halls | 0.7540 | 0.4350 | MCD_Highblock_Halls.png?6afb3
Underhalls | 0.8520 | 0.4850 | MCD_Underhalls_Loading.png?2aa63
Obsidian Pinnacle | 0.8600 | 0.2750 | MCD_Obsidian_Pinnacle.png?d6a33
Squid Coast | 0.1750 | 0.5950 | MCD_Squid_Coast.png?65668
Creeper Woods | 0.2780 | 0.4350 | thumb/MCD_Plunging_Pothole_2.png/1920px-MCD_Plunging_Pothole_2.png?2029b
Creepy Crypt | 0.1980 | 0.3700 | thumb/MCD_Creepy_Crypt_Entry_1.png/1920px-MCD_Creepy_Crypt_Entry_1.png?ee9ed
Soggy Swamp | 0.2870 | 0.7250 | thumb/MCD_Soggy_Swamp_Cave_1.png/1920px-MCD_Soggy_Swamp_Cave_1.png?c403b
Cacti Canyon | 0.4320 | 0.5550 | thumb/MCD_Cacti_Crypt_1.png/1920px-MCD_Cacti_Crypt_1.png?073ae
Lower Temple | 0.6520 | 0.5650 | thumb/MCD_Lower_Temple_Underground_1.png/1920px-MCD_Lower_Temple_Underground_1.png?a845f
Fiery Forge | 0.6220 | 0.2250 | thumb/MCD_Fiery_Forge_Outdoors_1.png/1920px-MCD_Fiery_Forge_Outdoors_1.png?acd9c
Highblock Halls | 0.7540 | 0.4350 | MCD_Secret_Room.png?80584
`,
  },
];
