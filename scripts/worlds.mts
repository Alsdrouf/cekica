import type { MapId } from "../backend/src/contract.ts";

type World = {
  map: MapId;
  /** Le début de toutes les adresses. */
  base: string;
  /** Un lieu par ligne : nom | x | y | suite de l'adresse. */
  list: string;
};

/**
 * D'autres lieux de Géoguesser. x et y vont de 0 à 1, depuis le coin en haut à gauche.
 * Les points viennent des fichiers du jeu pour Zelda, des wikis pour les autres. Chaque
 * photo a été regardée, et chaque point posé sur sa carte.
 */
export const worlds: readonly World[] = [
  {
    map: "botw",
    base: "https://cdn.wikimg.net/en/zeldawiki/images/",
    list: `
Deya Lake | 0.5366 | 0.7068 | 4/49/BotW_Deya_Lake.png
Darunia Lake | 0.6171 | 0.2158 | 2/2a/BotW_Darunia_Lake.png
Martha's Landing | 0.6006 | 0.8729 | 8/85/BotW_Martha%27s_Landing.png
Toronbo Beach | 0.8749 | 0.8553 | a/a5/BotW_Toronbo_Beach.png
Fural Plain | 0.5372 | 0.8335 | 1/1e/BotW_Fural_Plain.png
Gortram Cliff | 0.6516 | 0.3109 | 4/47/BotW_Gortram_Cliff.png
Breach of Demise | 0.3802 | 0.4446 | a/a7/BotW_Breach_of_Demise.png
Medingo Pool | 0.6844 | 0.3226 | thumb/a/ad/BotW_Medingo_Pool.png/1280px-BotW_Medingo_Pool.png
Ginner Woods | 0.7669 | 0.7083 | 0/0e/BotW_Ginner_Woods.png
Biron Snowshelf | 0.1750 | 0.1896 | d/dd/BotW_Biron_Snowshelf.png
Thyphlo Ruins | 0.5273 | 0.1920 | thumb/9/93/BotW_Thyphlo_Ruins.png/1280px-BotW_Thyphlo_Ruins.png
Tarm Point | 0.8733 | 0.5897 | 3/32/BotW_Tarm_Point.png
Spool Bight | 0.8669 | 0.4807 | 0/0e/BotW_Spool_Bight.png
Broca Island | 0.7251 | 0.3252 | 3/35/BotW_Broca_Island.png
Tumlea Heights | 0.8472 | 0.1847 | 5/57/BotW_Tumlea_Heights.png
Rassla Lake | 0.6546 | 0.8680 | 9/91/BotW_Rassla_Lake.png
Gogobi Shores | 0.7662 | 0.8560 | 6/67/BotW_Gogobi_Shores.png
Damel Forest | 0.5693 | 0.7700 | 5/5c/BotW_Damel_Forest.png
Nirvata Lake | 0.7674 | 0.6699 | a/aa/BotW_Nirvata_Lake.png
Death Caldera | 0.7136 | 0.2029 | thumb/9/90/BotW_Death_Caldera.png/1280px-BotW_Death_Caldera.png
Sahasra Slope | 0.6102 | 0.5911 | 1/10/BotW_Sahasra_Slope.png
Skull Lake | 0.7761 | 0.1501 | d/d7/BotW_Skull_Lake.png
Lulu Lake | 0.8100 | 0.4402 | 2/21/BotW_Lulu_Lake.png
Rimba Beach | 0.7639 | 0.8721 | 8/87/BotW_Rimba_Beach.png
Kolami Bridge | 0.2402 | 0.3712 | 1/15/BotW_Kolami_Bridge.png
Eastern Abbey | 0.4585 | 0.6931 | d/d6/BotW_Eastern_Abbey.png
Angel Peak | 0.6430 | 0.7620 | e/ec/BotW_Angel_Peak.png
Forest of Spirits | 0.4198 | 0.6705 | e/e9/BotW_Forest_of_Spirits.png
Hopper Pond | 0.4007 | 0.6659 | 4/4b/BotW_Hopper_Pond.png
Floria Falls | 0.6477 | 0.8256 | f/f9/BotW_Floria_Falls.png
Cliffs of Quince | 0.7167 | 0.6780 | b/be/BotW_Cliffs_of_Quince.png
Shadow Pass | 0.7819 | 0.2726 | a/aa/BotW_Shadow_Pass.png
Rutala Dam | 0.7965 | 0.5078 | d/dc/BotW_Rutala_Dam.png
Cephla Lake | 0.7298 | 0.3752 | 9/90/BotW_Cephla_Lake.png
Gerudo Canyon | 0.3076 | 0.7216 | 2/20/BotW_Gerudo_Canyon.png
Mekar Island | 0.4784 | 0.2806 | 9/96/BotW_Mekar_Island.png
Rok Woods | 0.7798 | 0.1920 | 1/19/BotW_Rok_Woods.png
Ruto Mountain | 0.7703 | 0.5095 | 7/74/BotW_Ruto_Mountain.png
Boné Pond | 0.6737 | 0.4986 | b/bb/BotW_Bon%C3%A9_Pond.png
Lake Sumac | 0.8101 | 0.6906 | d/db/BotW_Lake_Sumac.png
Nero Hill | 0.1968 | 0.4051 | 2/25/BotW_Nero_Hill.png
Goron Hot Springs | 0.6480 | 0.2744 | b/b4/BotW_Goron_Hot_Springs.png
Bloodleaf Lake | 0.8557 | 0.1983 | a/a0/BotW_Bloodleaf_Lake.png
Atun Valley | 0.7058 | 0.8260 | 5/58/BotW_Atun_Valley.png
Ankel Island | 0.8876 | 0.3973 | a/ad/BotW_Ankel_Island.png
Strock Lake | 0.2237 | 0.3665 | 7/74/BotW_Strock_Lake.png
Tenoko Island | 0.8340 | 0.7945 | 3/32/BotW_Tenoko_Island.png
Hebra Peak | 0.2691 | 0.2086 | 5/52/BotW_Hebra_Peak.png
Hebra Tundra | 0.2206 | 0.1812 | 8/80/BotW_Hebra_Tundra.png
Hebra West Summit | 0.1301 | 0.2053 | 3/3b/BotW_Hebra_West_Summit.png
Hemaar's Descent | 0.1467 | 0.5153 | 4/41/BotW_Hemaar%27s_Descent.png
Yarna Valley | 0.3443 | 0.7817 | 0/01/BotW_Yarna_Valley.png
East Akkala Beach | 0.8595 | 0.2764 | 2/27/BotW_East_Akkala_Beach.png
East Akkala Plains | 0.8414 | 0.2851 | b/bc/BotW_East_Akkala_Plains.png
Bank of Wishes | 0.7293 | 0.4913 | thumb/1/10/BotW_Bank_of_Wishes.png/1280px-BotW_Bank_of_Wishes.png
Mount Hylia | 0.3936 | 0.7180 | 6/60/BotW_Mount_Hylia.png
River of the Dead | 0.3977 | 0.6981 | thumb/b/bb/BotW_River_of_the_Dead.png/1280px-BotW_River_of_the_Dead.png
Hylia Island | 0.4725 | 0.7638 | 9/99/BotW_Hylia_Island.png
East Castle Town | 0.4992 | 0.4562 | e/ea/BotW_East_Castle_Town.png
West Castle Town | 0.4571 | 0.4564 | f/fb/BotW_West_Castle_Town.png
Trilby Valley | 0.6894 | 0.4290 | 3/35/BotW_Trilby_Valley.png
Goronbi Lake | 0.6427 | 0.3485 | 8/84/BotW_Goronbi_Lake.png
Soka Point | 0.8167 | 0.8657 | e/ee/BotW_Soka_Point.png
Whistling Hill | 0.5126 | 0.5852 | 6/68/BotW_Whistling_Hill.png
Kamah Plateau | 0.6197 | 0.7989 | a/ad/BotW_Kamah_Plateau.png
Karusa Valley | 0.1410 | 0.6854 | 3/37/BotW_Karusa_Valley.png
Corvash Peak | 0.2270 | 0.2583 | f/f8/BotW_Corvash_Peak.png
Dracozu Lake | 0.5773 | 0.7583 | e/eb/BotW_Dracozu_Lake.png
Dracozu River | 0.5853 | 0.7763 | 5/5c/BotW_Dracozu_River.png
Forgotten Temple | 0.3694 | 0.2882 | thumb/8/85/BotW_Forgotten_Temple.png/1280px-BotW_Forgotten_Temple.png
Koholit Rock | 0.8878 | 0.8721 | 9/90/BotW_Koholit_Rock.png
North Akkala Valley | 0.8169 | 0.2177 | 8/88/BotW_North_Akkala_Valley.png
North Akkala Foothill | 0.8479 | 0.2117 | a/af/BotW_North_Akkala_Foothill.png
Hateno Bay | 0.8351 | 0.7423 | 9/91/BotW_Hateno_Bay.png
Ash Swamp | 0.6648 | 0.6842 | 4/4b/BotW_Ash_Swamp.png
Darb Pond | 0.6947 | 0.2957 | 9/9a/BotW_Darb_Pond.png
Davdi Island | 0.8864 | 0.4392 | 5/56/BotW_Davdi_Island.png
Hanu Pond | 0.7323 | 0.7731 | 3/34/BotW_Hanu_Pond.png
Uten Marsh | 0.7251 | 0.7945 | b/b4/BotW_Uten_Marsh.png
Lake Floria | 0.6448 | 0.8532 | 5/56/BotW_Lake_Floria.png
Laverra Beach | 0.4855 | 0.8850 | 1/1a/BotW_Laverra_Beach.png
Rist Peninsula | 0.8847 | 0.2757 | f/f3/BotW_Rist_Peninsula.png
Harfin Valley | 0.5079 | 0.8394 | a/ab/BotW_Harfin_Valley.png
Goro Cove | 0.6554 | 0.2546 | a/a1/BotW_Goro_Cove.png
Hyrule Field | 0.4618 | 0.5582 | thumb/7/77/BotW_Hyrule_Field.png/1280px-BotW_Hyrule_Field.png
Montagne de la Mort (Death Mountain) | 0.7102 | 0.2231 | 7/79/BotW_Death_Mountain.png
Eldin Canyon | 0.6544 | 0.3599 | a/ae/BotW_Eldin_Canyon.png
Désert Gerudo (Gerudo Desert) | 0.1945 | 0.8616 | thumb/a/af/BotW_Gerudo_Desert.png/1280px-BotW_Gerudo_Desert.png
Hebra Mountains | 0.2434 | 0.1975 | thumb/8/8e/BotW_Hebra_Mountains.png/1280px-BotW_Hebra_Mountains.png
Hyrule Ridge | 0.3014 | 0.4593 | b/ba/BotW_Hyrule_Ridge.png
Lanayru Great Spring | 0.8082 | 0.5262 | thumb/2/28/BotW_Lanayru_Great_Spring.png/1280px-BotW_Lanayru_Great_Spring.png
Mount Lanayru | 0.8248 | 0.6418 | 2/21/BotW_Mount_Lanayru.png
Tabantha Frontier | 0.2104 | 0.3821 | thumb/f/f2/BotW_Tabantha_Frontier.png/1280px-BotW_Tabantha_Frontier.png
Akkala Highlands | 0.8045 | 0.2776 | 3/3b/BotW_Akkala_Highlands.png
Akkala | 0.8151 | 0.2070 | b/b0/BotW_Akkala.png
Ulria Grotto | 0.8502 | 0.4218 | 0/0c/BotW_Ulria_Grotto.png
Spectacle Rock | 0.3148 | 0.7538 | 2/28/BotW_Spectacle_Rock.png
Ploymus Mountain | 0.8210 | 0.4432 | 8/81/BotW_Ploymus_Mountain.png
Taobab Grassland | 0.3977 | 0.7726 | 0/0e/BotW_Taobab_Grassland.png
Rospro Pass | 0.2016 | 0.2637 | 7/78/BotW_Rospro_Pass.png
Akkala Falls | 0.8110 | 0.3841 | 3/36/BotW_Akkala_Falls.png
South Lake Akkala | 0.8019 | 0.3937 | 1/1b/BotW_South_Lake_Akkala.png
Ulri Mountain | 0.8011 | 0.2907 | 5/57/BotW_Ulri_Mountain.png
Zelo Pond | 0.6372 | 0.4489 | 2/2d/BotW_Zelo_Pond.png
Mapla Point | 0.8886 | 0.7372 | f/f6/BotW_Mapla_Point.png
Isle of Rabac | 0.6285 | 0.1926 | thumb/c/c9/BotW_Isle_of_Rabac.png/1280px-BotW_Isle_of_Rabac.png
Korne Beach | 0.7451 | 0.8656 | thumb/e/e4/BotW_Korne_Beach.png/1280px-BotW_Korne_Beach.png
Ludfo's Bog | 0.3313 | 0.4463 | 1/17/BotW_Ludfo%27s_Bog.png
Akkala Wilds | 0.8012 | 0.1509 | d/d0/BotW_Akkala_Wilds.png
Laparoh Mesa | 0.2550 | 0.6207 | 5/54/BotW_Laparoh_Mesa.png
Puffer Beach | 0.5193 | 0.8897 | a/a6/BotW_Puffer_Beach.png
Knuckel Island | 0.8878 | 0.4184 | 2/23/BotW_Knuckel_Island.png
Satori Mountain | 0.3143 | 0.5338 | 6/6a/BotW_Satori_Mountain.png
Bottomless Swamp | 0.5511 | 0.5566 | 5/52/BotW_Bottomless_Swamp.png
Veiled Falls | 0.7569 | 0.4544 | d/d7/BotW_Veiled_Falls.png
Rabella Wetlands | 0.7017 | 0.7782 | b/bc/BotW_Rabella_Wetlands.png
Ja'Abu Ridge | 0.8259 | 0.5058 | 9/91/BotW_Ja%27Abu_Ridge.png
Dronoc's Pass | 0.1839 | 0.2764 | 6/6d/BotW_Dronoc%27s_Pass.png
Lake Totori | 0.1998 | 0.3196 | 1/13/BotW_Lake_Totori.png
Pillars of Levia | 0.6542 | 0.6244 | f/fb/BotW_Pillars_of_Levia.png
Ranch Ruins | 0.5092 | 0.5272 | 6/69/BotW_Ranch_Ruins.png
Cliffs of Ruvara | 0.2173 | 0.5610 | e/e8/BotW_Cliffs_of_Ruvara.png
Clarnet Coast | 0.6999 | 0.8892 | 2/2e/BotW_Clarnet_Coast.png
Talonto Peak | 0.2357 | 0.2318 | 7/78/BotW_Talonto_Peak.png
Wintre Island | 0.8768 | 0.6006 | thumb/4/44/BotW_Wintre_Island.png/1280px-BotW_Wintre_Island.png
Giant's Forest | 0.4013 | 0.5114 | 4/4e/BotW_Giant%27s_Forest.png
Tingel Island | 0.8921 | 0.3626 | 4/4b/BotW_Tingel_Island.png
Southern Oasis | 0.1894 | 0.8616 | 3/3c/BotW_Southern_Oasis.png
Illumeni Plateau | 0.2412 | 0.5015 | e/e1/BotW_Illumeni_Plateau.png
Hebra Falls | 0.2648 | 0.2594 | b/be/BotW_Hebra_Falls.png
Tabantha Tundra | 0.3490 | 0.2207 | 3/34/BotW_Tabantha_Tundra.png
N. Tabantha Snowfield | 0.3544 | 0.1510 | 7/70/BotW_N._Tabantha_Snowfield.png
Tabahl Woods | 0.7144 | 0.4823 | c/c1/BotW_Tabahl_Woods.png
Ordorac Quarry | 0.8045 | 0.2475 | 5/5b/BotW_Ordorac_Quarry.png
Toruma Dunes | 0.1031 | 0.7731 | f/fd/BotW_Toruma_Dunes.png
Linebeck Island | 0.6455 | 0.5091 | f/f7/BotW_Linebeck_Island.png
Molida Island | 0.6536 | 0.5207 | 6/64/BotW_Molida_Island.png
Shrine Island | 0.6385 | 0.5431 | 0/08/BotW_Shrine_Island.png
Shatterback Point | 0.8131 | 0.4588 | 2/28/BotW_Shatterback_Point.png
Dueling Peaks | 0.6095 | 0.6910 | 6/6a/BotW_Dueling_Peaks.png
Cape Cales | 0.7954 | 0.8261 | thumb/0/08/BotW_Cape_Cales.png/1280px-BotW_Cape_Cales.png
Golow River | 0.6238 | 0.2450 | 9/92/BotW_Golow_River.png
Palmorae Beach | 0.7914 | 0.8460 | 2/22/BotW_Palmorae_Beach.png
Naydra Snowfield | 0.7927 | 0.6438 | thumb/d/d1/BotW_Naydra_Snowfield.png/1280px-BotW_Naydra_Snowfield.png
Seres Scablands | 0.3063 | 0.4550 | a/a9/BotW_Seres_Scablands.png
Forest of Time | 0.4693 | 0.6525 | d/d5/BotW_Forest_of_Time.png
Great Zora Bridge | 0.7694 | 0.4686 | 1/19/BotW_Great_Zora_Bridge.png
Dragon Bone Mire | 0.1521 | 0.3285 | 0/0c/BotW_Dragon_Bone_Mire.png
Statue of the Eighth Heroine | 0.1371 | 0.5499 | 5/59/BotW_Statue_of_the_Eighth_Heroine.png
Gerudo Great Skeleton | 0.0980 | 0.8716 | 0/0c/BotW_Gerudo_Great_Skeleton.png
Arbiter's Grounds | 0.1541 | 0.8818 | 2/24/BotW_Arbiter%27s_Grounds.png
Warbler's Nest | 0.1678 | 0.3248 | 8/84/BotW_Warbler%27s_Nest.png
Ancient Columns | 0.2022 | 0.4568 | 4/4f/BotW_Ancient_Columns.png
Tabantha Great Bridge | 0.2403 | 0.4419 | 7/74/BotW_Tabantha_Great_Bridge.png
Northern Icehouse | 0.1876 | 0.7289 | c/c0/BotW_Northern_Icehouse.png
Sand-Seal Rally | 0.1856 | 0.8198 | a/ae/BotW_Sand-Seal_Rally.png
Selmie's Spot | 0.2530 | 0.1860 | 6/69/BotW_Selmie%27s_Spot.png
Pondo's Lodge | 0.3269 | 0.2919 | thumb/3/3d/BotW_Pondo%27s_Lodge.png/1280px-BotW_Pondo%27s_Lodge.png
Tabantha Village Ruins | 0.3067 | 0.3082 | f/f0/BotW_Tabantha_Village_Ruins.png
East Gerudo Ruins | 0.2757 | 0.7890 | 0/04/BotW_East_Gerudo_Ruins.png
Royal Ancient Lab Ruins | 0.3946 | 0.3970 | 8/8f/BotW_Royal_Ancient_Lab_Ruins.png
Maritta Exchange Ruins | 0.3496 | 0.3375 | b/b3/BotW_Maritta_Exchange_Ruins.png
Carok Bridge | 0.4094 | 0.4525 | 3/32/BotW_Carok_Bridge.png
Sage Temple Ruins | 0.3871 | 0.5233 | e/e3/BotW_Sage_Temple_Ruins.png
Gleeok Bridge | 0.3912 | 0.5810 | 0/03/BotW_Gleeok_Bridge.png
Jeddo Bridge | 0.3592 | 0.5131 | b/b8/BotW_Jeddo_Bridge.png
Sanidin Park Ruins | 0.3642 | 0.5688 | 6/65/BotW_Sanidin_Park_Ruins.png
Coliseum Ruins | 0.4041 | 0.6262 | 0/07/BotW_Coliseum_Ruins.png
Manhala Bridge | 0.3663 | 0.6040 | b/be/BotW_Manhala_Bridge.png
Digdogg Suspension Bridge | 0.3613 | 0.6542 | 0/00/BotW_Digdogg_Suspension_Bridge.png
Gerudo Canyon Pass | 0.3622 | 0.7017 | 4/46/BotW_Gerudo_Canyon_Pass.png
Plateau du Prélude (Great Plateau) | 0.4146 | 0.7025 | 7/74/BotW_Great_Plateau.png
South Lomei Labyrinth | 0.3504 | 0.8535 | c/c7/BotW_South_Lomei_Labyrinth.png
North Lomei Labyrinth | 0.4312 | 0.1588 | 8/8b/BotW_North_Lomei_Labyrinth.png
Hyrule Castle Town Ruins | 0.4788 | 0.4694 | 1/17/BotW_Hyrule_Castle_Town_Ruins.png
Sacred Ground Ruins | 0.4788 | 0.4924 | 7/75/BotW_Sacred_Ground_Ruins.png
Moat Bridge | 0.4488 | 0.4341 | 8/8d/BotW_Moat_Bridge.png
Central Square | 0.4788 | 0.4614 | 4/45/BotW_Central_Square.png
Water Reservoir | 0.4503 | 0.4483 | 0/08/BotW_Water_Reservoir.png
Castle Town Prison | 0.4432 | 0.4159 | 1/13/BotW_Castle_Town_Prison.png
Second Gatehouse | 0.4858 | 0.4150 | 3/3e/BotW_Second_Gatehouse.png
First Gatehouse | 0.4697 | 0.4187 | 6/65/BotW_First_Gatehouse.png
Mabe Village Ruins | 0.4952 | 0.5174 | f/f3/BotW_Mabe_Village_Ruins.png
Hyrule Garrison Ruins | 0.4510 | 0.5574 | e/e7/BotW_Hyrule_Garrison_Ruins.png
Exchange Ruins | 0.4380 | 0.5868 | 4/42/BotW_Exchange_Ruins.png
Outpost Ruins | 0.4794 | 0.6675 | 5/58/BotW_Outpost_Ruins.png
Kolomo Garrison Ruins | 0.4612 | 0.6272 | c/c6/BotW_Kolomo_Garrison_Ruins.png
Gatepost Town Ruins | 0.4546 | 0.6455 | b/b1/BotW_Gatepost_Town_Ruins.png
Temple du Temps (Temple of Time) | 0.4318 | 0.7005 | 2/22/BotW_Temple_of_Time.png
Pont d'Hylia (Bridge of Hylia) | 0.4966 | 0.7509 | 6/6e/BotW_Bridge_of_Hylia.png
Mounted Archery Camp | 0.4865 | 0.8514 | e/ee/BotW_Mounted_Archery_Camp.png
Helmhead Bridge | 0.5332 | 0.3832 | 4/4d/BotW_Helmhead_Bridge.png
Rauru Settlement Ruins | 0.5587 | 0.3744 | e/e8/BotW_Rauru_Settlement_Ruins.png
Bois Perdus (Lost Woods) | 0.5618 | 0.3088 | 0/0c/BotW_Lost_Woods.png
Hyrule Cathedral | 0.5067 | 0.4380 | 8/84/BotW_Hyrule_Cathedral.png
Castle Town Watchtower | 0.5067 | 0.4592 | 6/6f/BotW_Castle_Town_Watchtower.png
Hyrule Forest Park | 0.5161 | 0.4068 | 3/30/BotW_Hyrule_Forest_Park.png
Orsedd Bridge | 0.5442 | 0.4506 | d/d3/BotW_Orsedd_Bridge.png
Boneyard Bridge | 0.5232 | 0.4286 | 0/01/BotW_Boneyard_Bridge.png
Horwell Bridge | 0.5567 | 0.5977 | c/c0/BotW_Horwell_Bridge.png
Rebonae Bridge | 0.5685 | 0.5034 | 3/33/BotW_Rebonae_Bridge.png
Eagus Bridge | 0.5809 | 0.5941 | 4/40/BotW_Eagus_Bridge.png
East Post Ruins | 0.5026 | 0.6565 | 8/8a/BotW_East_Post_Ruins.png
Proxim Bridge | 0.5172 | 0.6604 | 6/61/BotW_Proxim_Bridge.png
Owlan Bridge | 0.5272 | 0.6273 | 3/3b/BotW_Owlan_Bridge.png
Deya Village Ruins | 0.5294 | 0.6953 | 0/07/BotW_Deya_Village_Ruins.png
Zonai Ruins | 0.5702 | 0.7965 | 5/58/BotW_Zonai_Ruins.png
Faron Woods | 0.5329 | 0.8038 | 6/6e/BotW_Faron_Woods.png
Horse God Bridge | 0.5492 | 0.8739 | a/ab/BotW_Horse_God_Bridge.png
Malanya Spring | 0.5668 | 0.8704 | 0/02/BotW_Malanya_Spring.png
Eldin Great Skeleton | 0.6290 | 0.1303 | 3/36/BotW_Eldin_Great_Skeleton.png
Thims Bridge | 0.6071 | 0.4309 | 8/88/BotW_Thims_Bridge.png
Moor Garrison Ruins | 0.6267 | 0.4830 | 8/85/BotW_Moor_Garrison_Ruins.png
Goponga Village Ruins | 0.6347 | 0.5263 | c/c5/BotW_Goponga_Village_Ruins.png
Big Twin Bridge | 0.6393 | 0.7034 | 4/48/BotW_Big_Twin_Bridge.png
Little Twin Bridge | 0.6430 | 0.7150 | 1/1c/BotW_Little_Twin_Bridge.png
Floria Bridge | 0.6448 | 0.8468 | 8/85/BotW_Floria_Bridge.png
Gut Check Rock | 0.7228 | 0.1489 | d/d4/BotW_Gut_Check_Rock.png
Bridge of Eldin | 0.6842 | 0.2650 | 0/07/BotW_Bridge_of_Eldin.png
Maw of Death Mountain | 0.7002 | 0.3680 | 9/94/BotW_Maw_of_Death_Mountain.png
Inogo Bridge | 0.6954 | 0.4752 | f/f1/BotW_Inogo_Bridge.png
Oren Bridge | 0.7396 | 0.5032 | 2/25/BotW_Oren_Bridge.png
Lanayru Road - West Gate | 0.6921 | 0.5707 | 0/0c/BotW_Lanayru_Road_-_West_Gate.png
Fort Hateno | 0.6936 | 0.6837 | 2/26/BotW_Fort_Hateno.png
Lanayru Promenade | 0.7258 | 0.6164 | 8/83/BotW_Lanayru_Promenade.png
Spring of Power | 0.8129 | 0.2328 | d/dd/BotW_Spring_of_Power.png
Akkala Citadel Ruins | 0.7780 | 0.3547 | 2/24/BotW_Akkala_Citadel_Ruins.png
Akkala Bridge Ruins | 0.7625 | 0.3611 | f/f0/BotW_Akkala_Bridge_Ruins.png
Akkala Span | 0.7507 | 0.3757 | 2/28/BotW_Akkala_Span.png
Akkala Parade Ground Ruins | 0.7758 | 0.3798 | 7/7c/BotW_Akkala_Parade_Ground_Ruins.png
Luto's Crossing | 0.7563 | 0.5004 | 7/7c/BotW_Luto%27s_Crossing.png
Lomei Labyrinth Island | 0.8879 | 0.1350 | a/a3/BotW_Lomei_Labyrinth_Island.png
Eventide Island | 0.8838 | 0.8647 | d/da/BotW_Eventide_Island.png
Village Piaf (Rito Village) | 0.1985 | 0.3192 | 2/26/BotW_Rito_Village.png
Cité Gerudo (Gerudo Town) | 0.1804 | 0.7915 | thumb/0/03/BotW_Gerudo_Town.png/1280px-BotW_Gerudo_Town.png
Forêt Korogu (Korok Forest) | 0.5357 | 0.2863 | thumb/a/a2/BotW_Korok_Forest.png/1280px-BotW_Korok_Forest.png
Village Goron (Goron City) | 0.6404 | 0.2533 | 5/5c/BotW_Goron_City.png
Village Cocorico (Kakariko Village) | 0.6505 | 0.5985 | thumb/b/b2/BotW_Kakariko_Village.png/1280px-BotW_Kakariko_Village.png
Euzero (Tarrey Town) | 0.8304 | 0.3385 | 9/99/BotW_Tarrey_Town.png
Domaine Zora (Zora's Domain) | 0.7727 | 0.4599 | f/f5/BotW_Zora%27s_Domain.png
Village Elimith (Hateno Village) | 0.7994 | 0.7122 | 1/10/BotW_Hateno_Village.png
Village Écaraille (Lurelin Village) | 0.7508 | 0.8478 | f/f3/BotW_Lurelin_Village.png
Rito Stable | 0.2287 | 0.3242 | 8/87/BotW_Rito_Stable.png
Tabantha Bridge Stable | 0.2557 | 0.4452 | 1/15/BotW_Tabantha_Bridge_Stable.png
Gerudo Canyon Stable | 0.2663 | 0.7226 | f/f2/BotW_Gerudo_Canyon_Stable.png
Snowfield Stable | 0.3621 | 0.2428 | 5/5a/BotW_Snowfield_Stable.png
Serenne Stable | 0.3701 | 0.3201 | f/f0/BotW_Serenne_Stable.png
Outskirt Stable | 0.3792 | 0.6269 | b/bc/BotW_Outskirt_Stable.png
Wetland Stable | 0.5740 | 0.5174 | 1/11/BotW_Wetland_Stable.png
Riverside Stable | 0.5283 | 0.6095 | 6/65/BotW_Riverside_Stable.png
Highland Stable | 0.5441 | 0.8451 | b/be/BotW_Highland_Stable.png
Woodland Stable | 0.5888 | 0.3858 | f/f0/BotW_Woodland_Stable.png
Dueling Peaks Stable | 0.6468 | 0.6926 | thumb/a/a5/BotW_Dueling_Peaks_Stable.png/1280px-BotW_Dueling_Peaks_Stable.png
Lakeside Stable | 0.6293 | 0.8538 | a/a3/BotW_Lakeside_Stable.png
Foothill Stable | 0.7178 | 0.3856 | 5/58/BotW_Foothill_Stable.png
South Akkala Stable | 0.7625 | 0.3307 | thumb/9/95/BotW_South_Akkala_Stable.png/1280px-BotW_South_Akkala_Stable.png
East Akkala Stable | 0.8523 | 0.2252 | f/fd/BotW_East_Akkala_Stable.png
Château d'Hyrule (Hyrule Castle) | 0.4788 | 0.4389 | thumb/8/84/BotW_Hyrule_Castle.png/1280px-BotW_Hyrule_Castle.png
Kara Kara Bazaar | 0.2302 | 0.7558 | c/cb/BotW_Kara_Kara_Bazaar.png
Abandoned North Mine | 0.6370 | 0.2203 | 5/54/BotW_Abandoned_North_Mine.png
Southern Mine | 0.6382 | 0.3026 | thumb/1/16/BotW_Southern_Mine.png/1280px-BotW_Southern_Mine.png
Hateno Ancient Tech Lab | 0.8149 | 0.7126 | d/d6/BotW_Hateno_Ancient_Tech_Lab.png
Akkala Ancient Tech Lab | 0.8763 | 0.1835 | 9/95/BotW_Akkala_Ancient_Tech_Lab.png
Tabantha Tower | 0.1989 | 0.4010 | 8/8e/BotW_Tabantha_Tower.png
Gerudo Tower | 0.1945 | 0.6829 | 7/71/BotW_Gerudo_Tower.png
Hebra Tower | 0.3189 | 0.2966 | a/ac/BotW_Hebra_Tower.png
Wasteland Tower | 0.3078 | 0.7437 | 8/8c/BotW_Wasteland_Tower.png
Ridgeland Tower | 0.3537 | 0.4226 | d/d9/BotW_Ridgeland_Tower.png
Central Tower | 0.4343 | 0.5442 | b/b0/BotW_Central_Tower.png
Great Plateau Tower | 0.4533 | 0.6695 | 2/27/BotW_Great_Plateau_Tower.png
Lake Tower | 0.4973 | 0.7962 | 7/7e/BotW_Lake_Tower.png
Woodland Tower | 0.5737 | 0.3394 | 7/7e/BotW_Woodland_Tower.png
Dueling Peaks Tower | 0.5847 | 0.6714 | b/b4/BotW_Dueling_Peaks_Tower.png
Faron Tower | 0.6109 | 0.8274 | 3/3c/BotW_Faron_Tower.png
Eldin Tower | 0.6812 | 0.3443 | 3/34/BotW_Eldin_Tower.png
Lanayru Tower | 0.6882 | 0.4891 | 7/74/BotW_Lanayru_Tower.png
Hateno Tower | 0.7280 | 0.7134 | 5/54/BotW_Hateno_Tower.png
Akkala Tower | 0.7757 | 0.3500 | f/ff/BotW_Akkala_Tower.png
`,
  },
  {
    map: "losantos",
    base: "https://gtwfilesie.grandtheftwiki.com/",
    list: `
Motel abandonné de Sandy Shores | 0.6029 | 0.3825 | AbandonedMotel-GTAV-SandyShores-exterior.jpg
Téléphérique du mont Chiliad | 0.3503 | 0.2215 | AerialTramway-GTAV.png
24-7 de Sandy Shores | 0.6482 | 0.3708 | 24-7-GTAV-SandyShores-exterior.jpg
Terrains de basket de B.J. Smith | 0.4094 | 0.7949 | B.J.SmithRecreationCenterandPark-GTAV-basketballcourts.jpg
Villa des De Santa | 0.3421 | 0.6587 | DeSantaHouse-GTAV-exterior.jpg
Dignity Village | 0.5919 | 0.1605 | DignityVillage-GTAV.jpg
Tour du FIB | 0.4463 | 0.7328 | FIBTower-GTAV.jpg
Golf de Los Santos | 0.3051 | 0.6682 | Golf-GTAV.jpg
Grove Street | 0.4424 | 0.8292 | GroveSt-GTAV-culdesac.jpg
Mirror Park Tavern | 0.5660 | 0.7065 | MirrorParkTavern-GTAV-MirrorPark-exterior.jpg
Shérif de Paleto Bay | 0.3834 | 0.1872 | PaletoBaySheriffsDepartment-GTAV.jpg
Hôpital de Sandy Shores | 0.6349 | 0.3768 | SandyShoresMedicalCenter-GTAV-exterior.jpg
Pompiers de Sandy Shores | 0.6189 | 0.3833 | SandyShoresfirestation-GTAV-exterior.jpg
Station-service de Sandy Shores | 0.6531 | 0.3684 | Sandy%27sGasStation-GTAV-SandyShores-exterior.jpg
Mobil-home de Trevor | 0.6503 | 0.3647 | TrevorPhilips%27Trailer-GTAV-exterior.jpg
Maison de Franklin à Strawberry | 0.4304 | 0.7893 | Strawberrysafehouse-GTAV-exterior.jpg
Liquor Ace | 0.5858 | 0.3821 | LiquorAce-GTAV-SandyShores-exterior.jpg
Shérif de Sandy Shores | 0.6366 | 0.3756 | CountySheriffstation-GTAV-SandyShores-exterior.jpg
Observatoire Galileo | 0.3845 | 0.5818 | Observatory-GTAV-secondtrailer.jpg
Panneau Vinewood | 0.5104 | 0.5764 | Vinewood-GTAV-firsttrailer-sign.jpg
Éoliennes Ron Alternates | 0.6801 | 0.5197 | Windfarm-GTAV-prerelease.jpg
Phare d'El Gordo | 0.8100 | 0.2554 | Lighthouse-GTAV-BlaineCounty-prerelease.jpg
Lac de Mirror Park | 0.5511 | 0.7296 | MirrorPark-GTAV-lake-prerelease.jpg
Barrage de Land Act | 0.6150 | 0.6714 | Dam-GTAV-prerelease.jpg
Toit de la tour Maze Bank | 0.4237 | 0.7391 | MazeBankofLosSantos-GTAV-roof-prerelease.jpg
Pont du port de Los Santos | 0.3824 | 0.8684 | LosSantos-GTAV-harbour-prerelease.jpg
Plage de Los Santos | 0.2665 | 0.7699 | Beach-GTAV-aerialview-prerelease.jpg
Radars de la Grand Senora | 0.6581 | 0.4374 | Radars-GTAV-lightning-prerelease.jpg
The Richman Hotel | 0.2908 | 0.6472 | TheRichmanHotel-GTAV-prerelease.jpg
Vignobles de Tongva | 0.2246 | 0.5060 | Agriculturalland-GTAV-BlaineCounty-prerelease.jpg
Canal de Los Santos | 0.5003 | 0.7618 | Stormdrain-GTAV-protagonists-prerelease.jpg
Ammu-Nation de Sandy Shores | 0.6189 | 0.3697 | Ammu-Nation-GTAV-SandyShores-exterior.jpg
Bahama Mamas West | 0.2787 | 0.7207 | BahamaMamasWest-GTAV-prerelease.jpg
Terminal du port | 0.5423 | 0.9192 | Containers-GTAV-prerelease.jpg
Jetée de Del Perro | 0.2423 | 0.7643 | Lightning-GTAV-prerelease.jpg
Mer d'Alamo | 0.5423 | 0.3381 | Mountain-GTAV-BlaineCounty-prerelease.jpg
Plage de Vespucci | 0.2963 | 0.7941 | VespucciBeach-GTAV-shopping-prerelease2.jpg
Pont du port de Los Santos | 0.3824 | 0.8684 | VincentThomasBridgereplica-GTAV-firsttrailer.jpg
Weazel Plaza | 0.3327 | 0.7094 | WeazelPlaza-GTAV-GTAOnlinetrailer.jpg
Éoliennes Ron Alternates | 0.6801 | 0.5197 | Windfarm-GTAV-closeup-prerelease.jpg
Raton Canyon | 0.3823 | 0.3163 | ZancudoRiver-GTAV-prerelease.jpg
`,
  },
  {
    map: "sanandreas",
    base: "https://gtwfilesie.grandtheftwiki.com/",
    list: `
Angel Pine | 0.1450 | 0.9000 | AngelPine-GTASA.jpg
Casse d'Angel Pine | 0.1883 | 0.7750 | AngelPineJunkyard-GTASA.jpg
Arco del Oeste | 0.3670 | 0.0975 | ArcodelOeste-GTASA.jpg
Zone 69 | 0.5355 | 0.1883 | Area69-GTASA.jpg
Atrium | 0.7867 | 0.7750 | Atrium-GTASA-exterior.jpg
Avispa Country Club | 0.0500 | 0.5467 | AvispaCountryClub-GTASA.jpg
Battery Point | 0.0583 | 0.2717 | BatteryPoint-GTASA.jpg
Big Pointy Building | 0.2078 | 0.3525 | BigPointyBuilding-GTASA-top.jpg
Palais du crack de Big Smoke | 0.9217 | 0.7150 | BigSmoke%27sCrackPalace-GTASA-exterior.jpg
Chapelle de Blackfield | 0.7333 | 0.3783 | BlackfieldChapel-GTASA.jpg
Stade de Blackfield | 0.6825 | 0.2333 | BlackfieldStadium-GTASA-exterior.jpg
Blueberry | 0.5333 | 0.5250 | Blueberry-GTASA-northeastwards.jpg
Blueberry Acres | 0.4917 | 0.4917 | BlueberryAcres-GTASA.jpg
Caligula's Palace | 0.8650 | 0.2200 | Caligula%27sPalace-GTASA-exterior.jpg
Calton Heights | 0.1450 | 0.3250 | CaltonHeights-GTASA.jpg
Chinatown de San Fierro | 0.1300 | 0.3933 | ChinatownSanFierro-GTASA-arch.jpg
Mairie de San Fierro | 0.0408 | 0.4375 | SanFierroCityHall-GTASA-exterior.jpg
Musée de San Fierro | 0.0467 | 0.4375 | CityHall-GTASA-SanFierro-museum.jpg
Commerce | 0.7500 | 0.7750 | Commerce-GTASA.jpg
Gare de Cranberry | 0.1717 | 0.4783 | CranberryStation-GTASA-exterior.jpg
Centre commercial de Creek | 0.9750 | 0.1033 | CreekShoppingCenter-GTASA.jpg
Dillimore | 0.6083 | 0.5933 | Dillimore-GTASA.jpg
Commissariat de Dillimore | 0.6045 | 0.5950 | DillimorePD-GTASA.jpg
Chantier de Doherty | 0.1533 | 0.4583 | Doherty-GTASA-constructionsite.jpg
Garage de Doherty | 0.1617 | 0.4750 | DohertySafehouse-GTASA-exterior.jpg
Centre de San Fierro | 0.2000 | 0.3500 | DowntownSanFierro-GTASA.jpg
Base navale d'Easter Basin | 0.2750 | 0.4200 | EasterBasinNavalStation-GTASA.jpg
Easter Basin | 0.2250 | 0.5000 | EasterBasin-GTASA.jpg
Terminal d'Easter Bay | 0.2633 | 0.5483 | EasterBayAirport-GTASA-terminal.jpg
Piste d'Easter Bay | 0.2683 | 0.4733 | EasterBayAirport-GTASA-runway.png
Easter Bay Chemicals | 0.3283 | 0.6033 | EasterBayChemicals-GTASA.jpg
El Castillo del Diablo | 0.4433 | 0.1167 | ElCastillodelDiablo-GTASA.jpg
El Quebrados | 0.2500 | 0.0667 | ElQuebrados-GTASA-southwestwards.jpg
Shérif d'El Quebrados | 0.2683 | 0.0617 | ElQuebradosSheriff-GTASA.jpg
Esplanade North | 0.2167 | 0.2700 | EsplanadeNorth-GTASA.jpg
Fern Ridge | 0.6454 | 0.5052 | FernRidge-GTASA-northwestwards.jpg
Fisher's Lagoon | 0.8517 | 0.5183 | Fisher%27sLagoon-GTASA.jpg
Flint Intersection | 0.4900 | 0.7417 | FlintIntersection-GTASA.jpg
Fort Carson | 0.4750 | 0.3167 | FortCarson-GTASA-aerial-southeastwards.jpg
Foster Valley | 0.1667 | 0.6500 | FosterValley-GTASA.jpg
Pont Gant | 0.0533 | 0.2167 | GantBridge-GTASA.jpg
Péage du pont Gant | 0.0533 | 0.2883 | GantBridge-GTASA-tollbooth.jpg
Ganton | 0.8833 | 0.7900 | Ganton-GTASA-eastwards.jpg
Salle de sport de Ganton | 0.8717 | 0.7867 | GantonGym-GTASA-exterior.jpg
Garcia | 0.1167 | 0.4917 | Garcia-GTASA.jpg
Glen Park | 0.8283 | 0.7000 | GlenPark-GTASA-park.jpg
Skatepark de Glen Park | 0.8150 | 0.7317 | GlenPark-GTASA-skatepark.jpg
Green Palms | 0.5417 | 0.2667 | GreenPalms-GTASA.jpg
Université Greenglass | 0.6800 | 0.3133 | GreenglassCollege-GTASA.jpg
Grove Street | 0.9150 | 0.7783 | GroveStreet-GTASA.jpg
Hampton Barns | 0.6167 | 0.4450 | HamptonBarns-GTASA.jpg
Hankypanky Point | 0.9417 | 0.4633 | HankypankyPoint-GTASA-westwards.jpg
Hashbury | 0.0917 | 0.5067 | Hashbury-GTASA-streetview.jpg
Hilltop Farm | 0.6783 | 0.5550 | HilltopFarm-GTASA-northeastwards.jpg
Carrière Hunter | 0.6083 | 0.3550 | HunterQuarry-GTASA.jpg
K.A.C.C. | 0.9367 | 0.0467 | K.A.C.C.-GTASA.jpg
Gare de fret de Las Venturas | 0.7750 | 0.2917 | LVAFreightDepot-GTASA-southwestwards.jpg
Las Brujas | 0.4336 | 0.1303 | LasBrujas-GTASA-southwestwards.jpg
Las Payasadas | 0.4583 | 0.0500 | LasPayasadas-GTASA.jpg
Aéroport de Las Venturas | 0.7800 | 0.2583 | LasVenturasAirport-GTASA-terminal.jpg
Tour de contrôle de Las Venturas | 0.7167 | 0.2500 | LasVenturasAirport-GTASA-controltower.jpg
Police de Las Venturas | 0.8817 | 0.0950 | LasVenturasPoliceHeadquarters-GTASA-exterior.jpg
Hôpital de Las Venturas | 0.7678 | 0.1967 | LasVenturasHospital-GTASA-exterior.jpg
Leafy Hollow | 0.3155 | 0.7773 | LeafyHollow-GTASA.jpg
Lil' Probe'Inn | 0.4850 | 0.2717 | Lil%27Probe%27Inn-GTASA-exterior.jpg
Gare de Linden | 0.9750 | 0.2850 | LindenStation-GTASA-exterior.jpg
Terminal de Los Santos | 0.7817 | 0.8800 | LosSantosInternationalAirport-GTASA-terminalentrance.jpg
Piste de Los Santos | 0.7833 | 0.9167 | LosSantosInternationalAirport-GTASA-runway.jpg
Los Santos Forum | 0.9533 | 0.7950 | LosSantosForum-GTASA-exterior.jpg
Police de Los Santos | 0.7575 | 0.7792 | LosSantosPoliceHeadquarters-GTASA-exterior.jpg
Manoir de Madd Dogg | 0.7150 | 0.6317 | MaddDogg%27sCrib-GTASA-aerialview.jpg
Missionary Hill | 0.0800 | 0.6033 | MissionaryHill-GTASA.jpg
Montgomery | 0.7167 | 0.4500 | Montgomery-GTASA.jpg
Mont Chiliad | 0.1133 | 0.7700 | MountChiliad-GTASA-top.jpg
Cabane du mont Chiliad | 0.0316 | 0.7586 | MountChiliad-GTASA-cabin.jpg
Échangeur de Mulholland | 0.7733 | 0.6917 | MulhollandIntersection-GTASA-southwestwards.jpg
Northstar Rock | 0.9167 | 0.5833 | NorthstarRock-GTASA-westwards.jpg
Observatoire de Verdant Bluffs | 0.6917 | 0.8400 | Observatory-GTASA.jpg
Docks de Los Santos | 0.9167 | 0.9167 | OceanDocks-GTASA-northwards.jpg
Ocean Flats | 0.0500 | 0.5050 | OceanFlats-GTASA.jpg
Octane Springs | 0.5867 | 0.2500 | OctaneSprings-GTASA.jpg
Old Venturas Strip | 0.8917 | 0.1433 | OldVenturasStrip-GTASA.jpg
Palisades | 0.0217 | 0.3500 | Palisades-GTASA.jpg
Palomino Creek | 0.8883 | 0.4917 | PalominoCreek-GTASA-commericialcore.jpg
Église de Palomino Creek | 0.8750 | 0.5083 | PalominoCreekchurch-GTASA-overview.jpg
The Panopticon | 0.4117 | 0.5150 | Panopticon-GTASA-loggingcamp.jpg
Paradiso | 0.0600 | 0.3283 | Paradiso-GTASA.jpg
Pershing Square | 0.7467 | 0.7833 | PershingSquare-GTASA-southwestwards.jpg
Pier 69 | 0.2250 | 0.2633 | Pier69-GTASA.jpg
Playa del Seville | 0.9750 | 0.8333 | PlayadelSeville-GTASA-beach.jpg
Prickle Pine | 0.7583 | 0.0500 | PricklePine-GTASA-northeastwards.jpg
Queens | 0.0933 | 0.4167 | Queens-GTASA.jpg
Regular Tom | 0.4467 | 0.1983 | RegularTom-GTASA.jpg
Richman | 0.5833 | 0.7000 | Richman-GTASA-westwards.jpg
Rodeo Drive | 0.5767 | 0.7500 | Rodeo-GTASA-Rodeodrive.jpg
Royal Casino | 0.8483 | 0.2500 | RoyalCasino-GTASA-exterior.jpg
Baie de San Fierro | 0.2583 | 0.2500 | SanFierroBay-GTASA-containership.jpg
Hôpital de San Fierro | 0.0567 | 0.3950 | SanFierroMedicalCenter-GTASA-exterior.jpg
Police de San Fierro | 0.2325 | 0.3800 | SanFierroPoliceHeadquarters-GTASA-exterior.jpg
Santa Flora | 0.0667 | 0.4067 | SantaFlora-GTASA.jpg
Plage de Santa Maria | 0.5617 | 0.8250 | SantaMariaBeach-GTASA.jpg
Shady Cabin | 0.2283 | 0.8733 | ShadyCabin-GTASA.jpg
Shady Creeks | 0.2417 | 0.8833 | ShadyCreeks-GTASA.jpg
Barrage de Sherman | 0.3750 | 0.1583 | ShermanDam-GTASA.jpg
Réservoir de Sherman | 0.3583 | 0.1333 | ShermanReservoir-GTASA.jpg
Gare de Sobell | 0.9717 | 0.2083 | Sobellrailyard-GTASA-sheds.jpg
Starfish Casino | 0.8783 | 0.1800 | StarfishCasino-GTASA-exterior.jpg
Tee Pee Motel | 0.3583 | 0.0417 | TeePeeMotel-GTASA-ValleOcultado.jpg
The Big Ear | 0.4433 | 0.2367 | TheBigEar-GTASA.jpg
The Emerald Isle | 0.8550 | 0.1050 | TheEmeraldIsle-GTASA-exterior.jpg
La ferme de The Truth | 0.3250 | 0.6983 | TheFarm-GTASA-farmhouse.jpg
Casino des Quatre Dragons | 0.8367 | 0.3317 | TheFourDragonsCasino-GTASA-exterior.jpg
The High Roller | 0.8267 | 0.2767 | TheHighRoller-GTASA-exterior.jpg
The Camel's Toe | 0.8700 | 0.2867 | TheCamel%27sToe-GTASA-exterior.jpg
The Clown's Pocket | 0.8700 | 0.1933 | TheClown%27sPocket-GTASA-exterior.jpg
The Mako Span | 0.7875 | 0.4200 | TheMakoSpan-GTASA.jpg
The Pink Swan | 0.8333 | 0.3050 | ThePinkSwan-GTASA-exterior.jpg
The Visage | 0.8350 | 0.1817 | TheVisage-GTASA-exterior.jpg
Gare d'Unity | 0.7967 | 0.8150 | UnityStation-GTASA.jpg
V-Rock Hotel | 0.9383 | 0.1100 | V-RockHotel-GTASA-exterior.jpg
Van Hoff in the Park | 0.0950 | 0.4450 | VankHoffinthePark-GTASA-exterior.jpg
Verdant Meadows | 0.5667 | 0.0833 | VerdantMeadows-GTASA-westward.jpg
Verona Beach | 0.6417 | 0.8000 | VeronaBeach-GTASA.jpg
Verona Mall | 0.6883 | 0.7417 | VeronaMall-GTASA-exterior.jpg
Cimetière de Vinewood | 0.6467 | 0.6800 | VinewoodCemetery-GTASA.jpg
Panneau Vinewood | 0.7350 | 0.6350 | VinewoodSign-GTASA.jpg
Willowfield | 0.9083 | 0.8250 | Willowfield-GTASA-aerialview.jpg
Golf de Yellow Bell | 0.7083 | 0.0367 | YellowBellGolfCourse-GTASA.jpg
Gare de Yellow Bell | 0.7383 | 0.0633 | YellowBellStation-GTASA-northwing.jpg
Zombotech | 0.1750 | 0.3833 | ZombotechCorporation-GTASA-exterior.jpg
Boutique de Zero | 0.1267 | 0.4783 | ZeroRC-GTASA-exterior.jpg
Wang Cars | 0.1717 | 0.4517 | WangCars-GTASA-exterior.jpg
Port de plaisance de Marina | 0.5614 | 0.8424 | YachtHarbor-GTASA.jpg
`,
  },
  {
    map: "libertycity",
    base: "https://gtwfilesie.grandtheftwiki.com/",
    list: `
Mairie de Liberty City | 0.3992 | 0.7990 | CityHall-GTAIV-northwards.jpg
Lac de Middle Park | 0.4055 | 0.3640 | MiddlePark-GTAIV-lake.jpg
Middle Park | 0.3992 | 0.4124 | MiddlePark-GTAIV-southwestwards.jpg
Entrée est de Middle Park | 0.4265 | 0.3930 | MiddlePark-GTAIV-eastentrance.jpg
Le Knobelisk | 0.4118 | 0.4446 | MiddlePark-GTAIV-LeKnobelisk.jpg
Monoglobe | 0.7265 | 0.5019 | MeadowsPark-GTAIV-Monoglobe.jpg
Tours de Meadows Park | 0.7542 | 0.4098 | MeadowsPark-GTAIV-LibertyStatePavillionTowers.jpg
Funland | 0.6580 | 0.8582 | FireflyIsland-GTAIV-Funland-east.jpg
Plage de Firefly Island | 0.6303 | 0.8988 | FireflyIsland-GTAIV-beach.jpg
Liberty Eye | 0.6471 | 0.8666 | FireflyIsland-GTAIV-LibertyEye.jpg
Pont d'Algonquin | 0.5273 | 0.5928 | AlgonquinBridge-GTAIV.jpg
Pont de Broker | 0.5504 | 0.7912 | BrokerBridge-GTAIV.jpg
Pont East Borough | 0.5168 | 0.3705 | EastBoroughBridge-GTAIV-panorama.jpg
Hickey Bridge | 0.3004 | 0.3254 | HickeyBridge-GTAIV.jpg
Pont de Dukes Bay | 0.7109 | 0.2771 | DukesBayBridge-GTAIV-northwards.jpg
Northwood Heights Bridge | 0.4601 | 0.1611 | NorthwoodHeightsBridge-GTAIV.jpg
Tunnel Booth côté Algonquin | 0.3622 | 0.5722 | BoothTunnel-GTAIV-Algonquinend.jpg
Tunnel Booth côté Alderney | 0.2521 | 0.4420 | BoothTunnel-GTAIV-Alderneyend.jpg
Chinatown | 0.4538 | 0.7829 | Chinatown-GTAIV-westwards.jpg
Star Junction | 0.4000 | 0.6057 | StarJunction-GTAIV-northwards.jpg
Statue de Star Junction | 0.3971 | 0.5670 | StarJunction-GTAIV-statue.jpg
Grand Easton Terminal | 0.4370 | 0.6572 | GrandEastonTerminal-GTAIV-exterior.jpg
Randolf Art Center | 0.3483 | 0.4710 | RandolfArtCenter-GTAIV-exterior.jpg
NUCA | 0.6878 | 0.4691 | NationalUnionofContemporaryArts-GTAIV-exterior.jpg
Soldiers Plaza | 0.6517 | 0.6901 | Soldier%27sPlaza-GTAIV-northwards.jpg
Outlook Park | 0.6408 | 0.7152 | OutlookPark-GTAIV-northeastwards.jpg
Prison d'Alderney | 0.2366 | 0.7899 | AlderneyStateCorrectionalFacility-GTAIV-prisonbuilding.png
Mirador de la prison d'Alderney | 0.2366 | 0.7899 | AlderneyStateCorrectionalFacility-GTAIV-watchtower.png
Terminal de Francis International | 0.9034 | 0.5477 | FrancisInternationalAirport-GTAIV-terminal.jpg
Aéroport Francis International | 0.8950 | 0.5412 | FrancisInternationalAirport-GTAIV-northeastwards.jpg
Téléphérique de Colony Island | 0.5273 | 0.5799 | ColonyIslandTramway-GTAIV-ColonyIslandend.jpg
Colony Island | 0.5315 | 0.6701 | ColonyIsland-GTAIV-northwestwards.jpg
Phare de Colony Island | 0.5286 | 0.5477 | ColonyIsland-GTAIV-cemeteryandlighthouse.jpg
Charge Island | 0.5504 | 0.3995 | ChargeIsland-GTAIV-southwestwards.jpg
Gare de Hove Beach | 0.6301 | 0.8191 | HoveBeachstation-GTAIV-exterior.jpg
Civilization Committee | 0.4739 | 0.5625 | CivilizationCommitteeBuilding-GTAIV-exterior.jpg
Drusilla's | 0.4181 | 0.7494 | Drusilla%27s-GTAIV-LittleItaly-exterior.jpg
Perestroika | 0.6239 | 0.7513 | Perestroika-GTAIV-exterior.jpg
Honkers | 0.1340 | 0.6669 | HonkersGentlemen%27sClub-GTAIV-exterior.jpg
Triangle Club | 0.6744 | 0.1624 | TheTriangleClub-GTAIV-exterior.jpg
Superstar Café | 0.4483 | 0.3853 | SuperstarCaf%C3%A9-GTAIV-Lancet-exterior.jpg
Homebrew Café | 0.7227 | 0.6540 | HomebrewCaf%C3%A9-GTAIV-exterior.jpg
Steinway Beer Garden | 0.6601 | 0.4626 | SteinwayBeerGarden-GTAIV-exterior.jpg
69th Street Diner | 0.6130 | 0.8164 | The69thStreetDiner-GTAIV-exterior.jpg
Commissariat de Hove Beach | 0.6130 | 0.7790 | HoveBeachpolicedepartment-GTAIV-exterior.jpg
Commissariat de South Slopes | 0.6735 | 0.6959 | SouthSlopespolicedepartment-GTAIV-exterior.jpg
Commissariat d'East Island City | 0.6769 | 0.5090 | EastIslandCitypolicedepartment-GTAIV-exterior.jpg
Commissariat de l'aéroport | 0.8521 | 0.5412 | FIApolicedepartment-GTAIV-exterior.jpg
Commissariat de Fortside | 0.5235 | 0.2010 | Fortsidepolicedepartment-GTAIV-exterior.jpg
Commissariat de Northern Gardens | 0.6315 | 0.1121 | NorthernGardenspolicedepartment-GTAIV-exterior.jpg
Commissariat d'East Holland | 0.4567 | 0.3144 | EastHollandpolicedepartment-GTAIV-exterior.jpg
Commissariat de Varsity Heights | 0.3584 | 0.3396 | VarsityHeightspolicedepartment-GTAIV-exterior.jpg
Commissariat de Suffolk | 0.3655 | 0.7506 | Suffolkpolicedepartment-GTAIV-exterior.jpg
Commissariat de Leftwood | 0.2592 | 0.2945 | Leftwoodpolicedepartment-GTAIV-exterior.jpg
Commissariat d'Acter | 0.1071 | 0.5876 | Acterpolicedepartment-GTAIV-exterior.jpg
Commissariat d'Acter Industrial Park | 0.2034 | 0.7429 | ActerIndustrialParkpolicedepartment-GTAIV-exterior.jpg
Commissariat de Star Junction | 0.4046 | 0.6366 | StarJunctionpolicedepartment-GTAIV-exterior.jpg
Hôpital de Westdyke | 0.1828 | 0.2938 | WestdykeMemorialHospital-GTAIV-exterior.jpg
Centre médical de Tudor | 0.1450 | 0.5573 | NorthTudorMedicalCenter-GTAIV-exterior.jpg
Centre médical de Bohan | 0.6298 | 0.1295 | BohanMedical%26DentalCenter-GTAIV-exterior.jpg
Pompiers de l'aéroport | 0.8916 | 0.6102 | FIAfiredepartment-GTAIV-exterior.jpg
Pompiers de Northern Gardens | 0.6559 | 0.1546 | NorthernGardensfiredepartment-GTAIV-exterior.jpg
Pompiers de Tudor | 0.0286 | 0.6244 | Tudorfiredepartment-GTAIV-exterior.jpg
Mr. Fuk's Rice Box | 0.2000 | 0.3524 | MrFuk%27sRiceBox-GTAIV-exterior.jpg
Penthouse de Playboy X | 0.3630 | 0.2408 | PlayboyX%27spenthouse-GTAIV-exterior.jpg
Manoir abandonné de Westdyke | 0.2623 | 0.1170 | AbandonedWestdykemansion-GTAIV-exterior.jpg
Westdyke Autos | 0.2397 | 0.2417 | WestdykeAutos-GTAIV-exterior.jpg
Pier 45 | 0.5211 | 0.8135 | Pier45-GTAIV-exterior-southeastwards.jpg
Memory Lanes | 0.6685 | 0.8673 | MemoryLanes-GTAIV-exterior.jpg
Happiness Island | 0.3202 | 0.9021 | HappinessIsland-GTAIV-southwards.jpg
Steinway Park | 0.6104 | 0.4496 | SteinwayPark-GTAIV-northeastwards.jpg
Acter Industrial Park | 0.1261 | 0.7925 | ActerIndustrialPark-GTAIV.png
Alderney City | 0.2479 | 0.3995 | AlderneyCity-GTAIV-northwestwards.jpg
BOABO | 0.5903 | 0.7732 | BOABO-GTAIV-southwards.jpg
Appartement de Roman | 0.6121 | 0.8138 | Brokersafehouse-GTAIV-exterior.jpg
Planque de South Bohan | 0.5562 | 0.2600 | SouthBohansafehouse-GTAIV-exterior.jpg
Express Car Service | 0.5961 | 0.7432 | ExpressCarService-GTAIV-exterior.jpg
Bahama Mamas | 0.3698 | 0.5501 | BahamaMamas-GTAIV-exterior.jpg
Beachgate | 0.7143 | 0.8956 | Beachgate-GTAIV-northwestwards.jpg
Leaper's Bridge | 0.5168 | 0.6881 | Leaper%27sBridge-GTAIV.jpg
Firefly Projects | 0.6681 | 0.8312 | FireflyProjects-GTAIV-westwards.jpg
`,
  },
  {
    map: "commonwealth",
    base: "https://images.fallout.wiki/",
    list: `
Sanctuary Hills | 0.2327 | 0.0876 | thumb/8/88/FO4_Location_Sanctuary_01.webp/1280px-FO4_Location_Sanctuary_01.webp
Red Rocket truck stop | 0.2747 | 0.1160 | thumb/0/09/Red_Rocket_truck_stop.jpg/1280px-Red_Rocket_truck_stop.jpg
Ranger cabin | 0.2036 | 0.1479 | thumb/2/27/FO4_Location_Ranger_Cabin_01.webp/1280px-FO4_Location_Ranger_Cabin_01.webp
Wicked Shipping Fleet Lockup | 0.2188 | 0.1763 | thumb/f/f9/FO4_Wicked_Shipping_Fleet_Lockup.jpg/1280px-FO4_Wicked_Shipping_Fleet_Lockup.jpg
Abernathy farm | 0.2478 | 0.1648 | thumb/3/36/Abernathy_farm3.jpg/1280px-Abernathy_farm3.jpg
Museum of Freedom | 0.3228 | 0.1545 | thumb/d/de/FO4_Location_Museum_of_Freedom_01.webp/1280px-FO4_Location_Museum_of_Freedom_01.webp
Robotics disposal ground | 0.3351 | 0.0416 | thumb/1/10/Fo4_Robotics_disposal_ground_ove.webp/1280px-Fo4_Robotics_disposal_ground_ove.webp
USAF satellite station Olivia | 0.3838 | 0.0681 | thumb/2/21/Fo4_USAF_Satellite_Station_Olivia.jpg/1280px-Fo4_USAF_Satellite_Station_Olivia.jpg
Thicket Excavations | 0.3679 | 0.1072 | thumb/5/57/FO4_Location_Thicket_Excavations_01.webp/1280px-FO4_Location_Thicket_Excavations_01.webp
Gorski cabin | 0.2971 | 0.1990 | thumb/0/06/FO4_Gorski_Cabin.jpg/1280px-FO4_Gorski_Cabin.jpg
Drumlin Diner | 0.3469 | 0.2097 | thumb/5/5d/Fallout_4_Drumlin_Diner.png/1280px-Fallout_4_Drumlin_Diner.png
Starlight Drive In | 0.3909 | 0.2024 | thumb/c/ce/FO4_Location_Starlight_Drive_In_01.webp/1280px-FO4_Location_Starlight_Drive_In_01.webp
Bedford Station | 0.4260 | 0.1553 | thumb/8/8a/Bedford_Station.jpg/1280px-Bedford_Station.jpg
Wildwood Cemetery | 0.4954 | 0.1646 | thumb/f/f3/Fo4_Wildwood_cemetery.webp/1280px-Fo4_Wildwood_cemetery.webp
Tenpines Bluff | 0.4546 | 0.0840 | thumb/7/7c/Tenpines_Bluff.jpg/1280px-Tenpines_Bluff.jpg
Outpost Zimonja | 0.4977 | 0.0413 | thumb/4/46/FO4_Location_Outpost_Zimonja_01.webp/1280px-FO4_Location_Outpost_Zimonja_01.webp
Skylanes Flight 1981 | 0.5195 | 0.1174 | thumb/7/78/Fo4_Skylanes_Flight_1981.jpg/1280px-Fo4_Skylanes_Flight_1981.jpg
General Atomics galleria | 0.5608 | 0.1096 | thumb/f/fc/General_Atomics_Galleria.jpg/1280px-General_Atomics_Galleria.jpg
Lake Quannapowitt | 0.5554 | 0.0674 | thumb/e/ec/Fo4_Lake_Quannapowitt.jpg/1280px-Fo4_Lake_Quannapowitt.jpg
Dark Hollow Pond | 0.5730 | 0.1360 | thumb/0/0e/Dark_Hollow_pond.jpg/1280px-Dark_Hollow_pond.jpg
Old Corner Bookstore | 0.6171 | 0.4425 | thumb/6/6b/OldCornerBookstore-Fallout4.jpg/1280px-OldCornerBookstore-Fallout4.jpg
Recon bunker Theta | 0.6133 | 0.0334 | thumb/2/2c/Recon_Bunker_Theta_Front.jpg/1280px-Recon_Bunker_Theta_Front.jpg
Old Gullet sinkhole | 0.6201 | 0.1609 | thumb/3/36/FO4_old_gullet_sinkhole_ext.webp/1280px-FO4_old_gullet_sinkhole_ext.webp
Breakheart Banks | 0.6748 | 0.1267 | thumb/f/f0/Breakheart_Banks.webp/1280px-Breakheart_Banks.webp
Medford Memorial Hospital | 0.5796 | 0.1929 | thumb/f/f2/MedfordHospital-Fallout4.jpg/1280px-MedfordHospital-Fallout4.jpg
Malden Middle School | 0.6100 | 0.1877 | thumb/6/6d/MaldenSchool-Fallout4.jpg/1280px-MaldenSchool-Fallout4.jpg
Med-Tek research | 0.6252 | 0.2126 | thumb/1/13/Med-Tek_research.jpg/1280px-Med-Tek_research.jpg
Greentop Nursery | 0.6494 | 0.1650 | thumb/c/c9/Greentop_Nursery.jpg/1280px-Greentop_Nursery.jpg
Lynn Woods | 0.6985 | 0.0747 | thumb/d/df/FO4_Location_Lynn_Woods_01.webp/1280px-FO4_Location_Lynn_Woods_01.webp
Listening Post Bravo | 0.6821 | 0.1824 | thumb/2/2e/Listening_Post_Bravo.jpg/1280px-Listening_Post_Bravo.jpg
Parsons Creamery | 0.7261 | 0.0427 | thumb/9/97/FO4_Location_Parsons_Creamery_01.webp/1280px-FO4_Location_Parsons_Creamery_01.webp
Parsons State Insane Asylum | 0.7371 | 0.0901 | thumb/5/55/Parsons_state_ext.webp/1280px-Parsons_state_ext.webp
The Slog | 0.7349 | 0.1558 | thumb/5/51/The_Slog.jpg/1280px-The_Slog.jpg
Saugus Ironworks | 0.7458 | 0.1980 | thumb/5/5c/FO4_Saugus_Ironworks.png/1280px-FO4_Saugus_Ironworks.png
Finch farm | 0.7466 | 0.2397 | thumb/8/87/FO4_Finch_Farm.jpg/1280px-FO4_Finch_Farm.jpg
Reeb Marina | 0.7578 | 0.2756 | thumb/d/d5/Reeb_Marina.jpg/1280px-Reeb_Marina.jpg
Gibson Point Pier | 0.7856 | 0.2598 | thumb/4/48/GibsonPier-Fallout4.jpg/1280px-GibsonPier-Fallout4.jpg
Revere satellite array | 0.7354 | 0.2791 | thumb/f/f1/FO4_Revere_satellite_array.jpg/1280px-FO4_Revere_satellite_array.jpg
Revere Beach station | 0.7561 | 0.3062 | thumb/4/45/RevereBeachStation.jpg/1280px-RevereBeachStation.jpg
National Guard training yard | 0.6865 | 0.2681 | thumb/5/56/FO4_National_Guard_training.jpg/1280px-FO4_National_Guard_training.jpg
County Crossing | 0.6841 | 0.3020 | thumb/0/06/County_crossing.webp/1280px-County_crossing.webp
Taffington boathouse | 0.5632 | 0.2478 | thumb/8/8f/FO4_Taffington_Boathouse_landside.jpg/1280px-FO4_Taffington_Boathouse_landside.jpg
West Everett Estates | 0.5896 | 0.2756 | thumb/a/a5/FO4_West_Everett_Estates.jpg/1280px-FO4_West_Everett_Estates.jpg
Poseidon Energy Turbine #18-F | 0.5787 | 0.3047 | thumb/3/39/Poseiden_Energy_turbine_18-F.jpg/1280px-Poseiden_Energy_turbine_18-F.jpg
Irish Pride Industries shipyard | 0.6079 | 0.3186 | thumb/2/29/Irish_Pride_Industries_shipyard.jpg/1280px-Irish_Pride_Industries_shipyard.jpg
Tucker Memorial Bridge | 0.5439 | 0.2981 | thumb/1/16/FO4_Location_Tucker_Memorial_Bridge_01.webp/1280px-FO4_Location_Tucker_Memorial_Bridge_01.webp
Coastal cottage | 0.8010 | 0.0828 | thumb/4/4b/Coastal_cottage.jpg/1280px-Coastal_cottage.jpg
Mahkra Fishpacking | 0.8547 | 0.0461 | thumb/d/d6/FO4_Mahkra_Fishpacking.jpg/1280px-FO4_Mahkra_Fishpacking.jpg
Rook family house | 0.8965 | 0.0945 | thumb/9/99/RookFamilyHouse.jpg/1280px-RookFamilyHouse.jpg
Salem | 0.8914 | 0.1152 | thumb/a/a3/Salem-Fallout4.jpg/1280px-Salem-Fallout4.jpg
Sandy Coves Convalescent Home | 0.8770 | 0.1196 | thumb/4/44/Sandy_Coves_Convalescent_Home.jpg/1280px-Sandy_Coves_Convalescent_Home.jpg
Museum of Witchcraft | 0.8574 | 0.1406 | thumb/3/36/MuseumofWitchcraft-Fallout4.jpg/1280px-MuseumofWitchcraft-Fallout4.jpg
Crater house | 0.8804 | 0.1553 | thumb/f/f5/FO4_Location_Crater_House_01.webp/1280px-FO4_Location_Crater_House_01.webp
Dunwich Borers | 0.7925 | 0.1531 | thumb/7/74/Fo4_quarry_E3.png/1280px-Fo4_quarry_E3.png
Kingsport Lighthouse | 0.8762 | 0.1909 | thumb/b/b1/FO4_Kingsport_Lighthouse_%283%29.jpg/1280px-FO4_Kingsport_Lighthouse_%283%29.jpg
Longneck Lukowski's Cannery | 0.8411 | 0.2107 | thumb/8/89/Longneck_Lukowski%27s_cannery.jpg/1280px-Longneck_Lukowski%27s_cannery.jpg
Lynn Pier parking | 0.7981 | 0.2268 | thumb/1/14/Lynn_pier_parking.jpg/1280px-Lynn_pier_parking.jpg
Hub City Auto Wreckers | 0.7708 | 0.2024 | thumb/2/28/Hub_City_Auto_Wreckers.jpg/1280px-Hub_City_Auto_Wreckers.jpg
Nahant Wharf | 0.8486 | 0.3196 | thumb/3/30/Nahant_Wharf.jpg/1280px-Nahant_Wharf.jpg
Nahant Sherrif's Department | 0.8525 | 0.3101 | thumb/6/66/FO4_Nahant_Sheriff%27s_Department_%282%29.jpg/1280px-FO4_Nahant_Sheriff%27s_Department_%282%29.jpg
Croup Manor | 0.8838 | 0.2803 | thumb/4/47/Croup_Manor.jpg/1280px-Croup_Manor.jpg
Nahant Chapel | 0.9199 | 0.2930 | thumb/1/13/Nahant_Chapel.jpg/1280px-Nahant_Chapel.jpg
Nahant Oceanological Society | 0.9375 | 0.3235 | thumb/d/d9/Nahant_Oceanological_Society.jpg/1280px-Nahant_Oceanological_Society.jpg
Rotten landfill | 0.4529 | 0.1826 | thumb/5/56/FO4_Location_Rotten_Landfill_01.webp/1280px-FO4_Location_Rotten_Landfill_01.webp
Lexington | 0.4131 | 0.2659 | thumb/a/af/Lexington.jpg/1280px-Lexington.jpg
Super Duper Mart | 0.4067 | 0.2559 | thumb/b/b4/SuperDuperMart-Fallout4.jpg/1280px-SuperDuperMart-Fallout4.jpg
Corvega assembly plant | 0.4050 | 0.2997 | thumb/5/5b/Corvega_assembly_plant_Fallout_4.png/1280px-Corvega_assembly_plant_Fallout_4.png
Mystic Pines | 0.4465 | 0.2451 | thumb/5/5e/FO4_Mystic_Pines.jpg/1280px-FO4_Mystic_Pines.jpg
Covenant | 0.5078 | 0.2417 | thumb/8/83/Covenant.jpg/1280px-Covenant.jpg
Jalbert Brothers Disposal | 0.3613 | 0.3208 | thumb/1/1f/FO4_Jalbert_Brothers_Disposal.jpg/1280px-FO4_Jalbert_Brothers_Disposal.jpg
Graygarden | 0.3564 | 0.3503 | thumb/d/d2/Graygarden.webp/1280px-Graygarden.webp
Rocky Narrows Park | 0.3271 | 0.3171 | thumb/5/51/FO4_Rocky_Narrows_Park.jpg/1280px-FO4_Rocky_Narrows_Park.jpg
ArcJet Systems | 0.2827 | 0.3440 | thumb/6/6f/ArcJetSystems-Fallout4.jpg/1280px-ArcJetSystems-Fallout4.jpg
Federal ration stockpile | 0.2200 | 0.3313 | thumb/d/d0/Federal_ration_stockpile.png/1280px-Federal_ration_stockpile.png
Lonely chapel | 0.1941 | 0.3091 | thumb/1/1b/Lonely_Chapel.jpg/1280px-Lonely_Chapel.jpg
Sunshine Tidings co-op | 0.2104 | 0.2751 | thumb/f/ff/FO4_Location_Sunshine_Tidings_Co-op_01.webp/1280px-FO4_Location_Sunshine_Tidings_Co-op_01.webp
Walden Pond | 0.2766 | 0.2524 | thumb/6/6b/FO4_Walden_Pond.jpg/1280px-FO4_Walden_Pond.jpg
Wreck of the USS Riptide | 0.4719 | 0.4572 | thumb/1/12/FO4_Location_Wreck_of_the_USS_Riptide_01.jpg/1280px-FO4_Location_Wreck_of_the_USS_Riptide_01.jpg
C.I.T. ruins | 0.4744 | 0.4307 | thumb/1/17/CITRuins-Fallout4.jpg/1280px-CITRuins-Fallout4.jpg
Cambridge Polymer Labs | 0.4351 | 0.4299 | thumb/c/c2/Cambridge_Polymer_Factory.png/1280px-Cambridge_Polymer_Factory.png
Cambridge Police Station | 0.4277 | 0.3794 | thumb/e/ed/FO4_Location_Cambridge_Police_Station_01.webp/1280px-FO4_Location_Cambridge_Police_Station_01.webp
College Square | 0.4258 | 0.3650 | thumb/8/85/College_Square.jpg/1280px-College_Square.jpg
Collegiate administration building | 0.4536 | 0.3599 | thumb/d/d1/CollegiateAdministration-Fallout4.jpg/1280px-CollegiateAdministration-Fallout4.jpg
Cambridge campus diner | 0.4529 | 0.3894 | thumb/f/f2/FO4_Cambridge_Campus_Diner.png/1280px-FO4_Cambridge_Campus_Diner.png
Campus law offices | 0.4617 | 0.3972 | thumb/1/18/Campus_Law_Offices.jpg/1280px-Campus_Law_Offices.jpg
Kendall Hospital | 0.4800 | 0.3806 | thumb/2/2d/FO4_Kendall_Hospital.png/1280px-FO4_Kendall_Hospital.png
Mass Gravel & Sand | 0.4636 | 0.3167 | thumb/c/c2/FO4_Mass_Gravel_%26_Sand.webp/1280px-FO4_Mass_Gravel_%26_Sand.webp
Wattz Consumer Electronics | 0.5144 | 0.3336 | thumb/4/48/Wattz_Consumer_Electronics.jpg/1280px-Wattz_Consumer_Electronics.jpg
Greenetech Genetics | 0.5286 | 0.4180 | thumb/d/df/FO4_Greenetech_Genetics.jpg/1280px-FO4_Greenetech_Genetics.jpg
Monsignor Plaza | 0.5559 | 0.3884 | thumb/f/f4/MonsignorPlaza-Fallout4.jpg/1280px-MonsignorPlaza-Fallout4.jpg
BADTFL regional office | 0.5774 | 0.3430 | thumb/2/24/Fo4-BADTFL-office.jpg/1280px-Fo4-BADTFL-office.jpg
Bunker Hill | 0.6064 | 0.3665 | thumb/7/73/BunkerHill-Fallout4.jpg/1280px-BunkerHill-Fallout4.jpg
USS Constitution | 0.6399 | 0.3704 | thumb/8/80/FO4_Location_USS_Constitution.jpg/1280px-FO4_Location_USS_Constitution.jpg
The Castle | 0.7200 | 0.5947 | thumb/d/d6/TheCastle-Overview-Fallout4.jpg/1280px-TheCastle-Overview-Fallout4.jpg
General Atomics Factory | 0.6826 | 0.5549 | thumb/2/2e/General_atomics_factory_fo4.png/1280px-General_atomics_factory_fo4.png
Four Leaf fishpacking plant | 0.6641 | 0.5403 | thumb/9/9d/Four_Leaf_Fishpacking_Plant.jpg/1280px-Four_Leaf_Fishpacking_Plant.jpg
Gwinnett Brewery | 0.6594 | 0.5779 | thumb/8/85/FO4_Gwinnett_brewery.jpg/1280px-FO4_Gwinnett_brewery.jpg
The Gwinnett Restaurant | 0.6626 | 0.5928 | thumb/4/48/Fo4_location_Gwinnett_restaurant_outside.jpg/1280px-Fo4_location_Gwinnett_restaurant_outside.jpg
University Point | 0.6272 | 0.6370 | thumb/8/80/FO4_University_Point.jpg/1280px-FO4_University_Point.jpg
Andrew station | 0.6211 | 0.5806 | thumb/5/5c/Andrew_station.png/1280px-Andrew_station.png
South Boston military checkpoint | 0.5928 | 0.5925 | thumb/f/fb/SouthBostonCheckpoint-Fallout4.jpg/1280px-SouthBostonCheckpoint-Fallout4.jpg
Boston Police rationing site | 0.4758 | 0.5652 | thumb/7/73/Boston_Police_Rationing_Site.jpg/1280px-Boston_Police_Rationing_Site.jpg
Hardware Town | 0.4497 | 0.5510 | thumb/d/d9/Hardwaretown.png/1280px-Hardwaretown.png
Mass Pike Tunnel east | 0.5177 | 0.5420 | thumb/9/95/Mass_Pike_Tunnel_East.jpg/1280px-Mass_Pike_Tunnel_East.jpg
Chestnut Hillock Reservoir | 0.4302 | 0.5125 | thumb/d/dd/Chestnuck_Hillock_Reservoir.jpg/1280px-Chestnuck_Hillock_Reservoir.jpg
Relay tower 1DL-109 | 0.3443 | 0.4644 | 3/39/FO4_RelayTower1DL-109.jpg
Oberland station | 0.3630 | 0.4387 | thumb/6/61/FO4_Oberland_Station.jpg/1280px-FO4_Oberland_Station.jpg
Beantown Brewery | 0.3782 | 0.4036 | thumb/b/b8/Beantown_Brewery.jpg/1280px-Beantown_Brewery.jpg
Diamond City | 0.4714 | 0.5305 | thumb/3/3d/Diamond_City_overview.jpg/1280px-Diamond_City_overview.jpg
Fens Street sewer | 0.4651 | 0.5203 | thumb/9/98/Fensstreetsewer.webp/1280px-Fensstreetsewer.webp
Parkview Apartments | 0.4548 | 0.5286 | thumb/2/28/Parkview_Apartments_FO4.jpg/1280px-Parkview_Apartments_FO4.jpg
Hangman's Alley | 0.4597 | 0.4888 | thumb/8/86/Hangman%27s_Alley_Overview.jpg/1280px-Hangman%27s_Alley_Overview.jpg
East Boston police station | 0.6863 | 0.3818 | thumb/7/7e/Fo4_Boston_police_department.webp/1280px-Fo4_Boston_police_department.webp
East Boston Preparatory School | 0.7112 | 0.3730 | thumb/e/ef/FO4_Location_East_Boston_Prep_School_01.webp/1280px-FO4_Location_East_Boston_Prep_School_01.webp
Easy City Downs | 0.7441 | 0.3713 | thumb/c/c6/EasyCityDowns-Fallout4.jpg/1280px-EasyCityDowns-Fallout4.jpg
Nordhagen Beach | 0.7805 | 0.4080 | thumb/1/11/FO4_Location_Nordhagen_Beach_01.webp/1280px-FO4_Location_Nordhagen_Beach_01.webp
Fort Strong | 0.8293 | 0.4836 | thumb/e/ed/Fo4fortstrong.png/1280px-Fo4fortstrong.png
Boston Airport | 0.7217 | 0.4287 | thumb/9/9f/BostonAirport-Fallout4.jpg/1280px-BostonAirport-Fallout4.jpg
The Prydwen | 0.7344 | 0.4507 | thumb/6/65/The_Prydwen.png/1280px-The_Prydwen.png
Yangtze | 0.6960 | 0.5027 | 8/8f/FO4-Yangtze-visible.jpg
Custom House Tower | 0.6619 | 0.4602 | thumb/4/43/CustomHouseTower-Tower-Fallout4.jpg/1280px-CustomHouseTower-Tower-Fallout4.jpg
Old North Church | 0.6489 | 0.4172 | thumb/5/5f/Old_North_Church.jpg/1280px-Old_North_Church.jpg
Pickman Gallery | 0.6355 | 0.4084 | thumb/d/d0/Pickman_Gallery.jpg/1280px-Pickman_Gallery.jpg
Boston Bugle building | 0.6062 | 0.4351 | thumb/7/7a/FO4_Boston_Bugle_building_%282%29.jpg/1280px-FO4_Boston_Bugle_building_%282%29.jpg
Mass Fusion building | 0.6082 | 0.4482 | thumb/d/d7/Mass_Fusion.png/1280px-Mass_Fusion.png
Haymarket Mall | 0.6188 | 0.4313 | thumb/c/c3/Haymarket_Mall.png/1280px-Haymarket_Mall.png
Garden terrace | 0.6306 | 0.4348 | thumb/f/f1/Garden_terrace_south_view.jpg/1280px-Garden_terrace_south_view.jpg
Faneuil Hall | 0.6389 | 0.4419 | thumb/0/01/Faneuil_Hall.jpg/1280px-Faneuil_Hall.jpg
Postal Square | 0.6396 | 0.4763 | thumb/8/84/FO4_Postal_Square.png/1280px-FO4_Postal_Square.png
The Shamrock Taphouse | 0.6582 | 0.4878 | thumb/5/54/FO4_The_Shamrock_Taphouse.jpg/1280px-FO4_The_Shamrock_Taphouse.jpg
Harbormaster Hotel | 0.6462 | 0.5007 | thumb/9/9d/Harbormaster_Hotel.png/1280px-Harbormaster_Hotel.png
Fallen skybridge | 0.6194 | 0.4802 | thumb/e/ed/Fallen_Skybridge.jpg/1280px-Fallen_Skybridge.jpg
Goodneighbor | 0.6174 | 0.4634 | thumb/a/a9/Goodneighbor-Fallout4.jpg/1280px-Goodneighbor-Fallout4.jpg
Old Granary burying ground | 0.5974 | 0.4692 | thumb/3/32/OldGranary-Fallout4.jpg/1280px-OldGranary-Fallout4.jpg
Massachusetts State House | 0.5864 | 0.4684 | thumb/5/5f/StateHouse-Fallout4.jpg/1280px-StateHouse-Fallout4.jpg
Vault-Tec Regional HQ | 0.5847 | 0.4570 | thumb/d/dc/Vault-Tec_Regional_HQ.jpg/1280px-Vault-Tec_Regional_HQ.jpg
Charles View Amphitheater | 0.5638 | 0.4512 | thumb/7/73/Charles_View_Amphitheater.jpg/1280px-Charles_View_Amphitheater.jpg
HalluciGen, Inc. | 0.5605 | 0.4720 | thumb/2/27/HalluciGen%2C_Inc..jpg/1280px-HalluciGen%2C_Inc..jpg
Hubris Comics | 0.5649 | 0.4949 | thumb/7/72/FO4_Location_Hubris_Comics_01.webp/1280px-FO4_Location_Hubris_Comics_01.webp
Swan's Pond | 0.5801 | 0.4850 | thumb/c/c2/Swan%27s_Pond.webp/1280px-Swan%27s_Pond.webp
Boston Common | 0.5874 | 0.4839 | thumb/7/79/BostonCommon-Fallout4.jpg/1280px-BostonCommon-Fallout4.jpg
Park Street station | 0.5955 | 0.4785 | thumb/1/1f/ParkStreet-Fallout4.jpg/1280px-ParkStreet-Fallout4.jpg
Combat Zone | 0.5879 | 0.5071 | thumb/9/90/FO4_Locations_27621_53.jpg/1280px-FO4_Locations_27621_53.jpg
Medical Center metro | 0.5964 | 0.5232 | thumb/e/e9/MedicalMetro-Fallout4.jpg/1280px-MedicalMetro-Fallout4.jpg
Mass Bay Medical Center | 0.6116 | 0.5183 | thumb/f/fb/MedicalCenter-Fallout4.jpg/1280px-MedicalCenter-Fallout4.jpg
Hester's Consumer Robotics | 0.6208 | 0.5288 | thumb/3/3e/FO4_Hesters_Consumer_Robotics_outside.png/1280px-FO4_Hesters_Consumer_Robotics_outside.png
D.B. Technical High School | 0.5884 | 0.5376 | thumb/d/da/D.B._Technical_High_School.jpg/1280px-D.B._Technical_High_School.jpg
Wilson Atomatoys corporate HQ | 0.5626 | 0.5258 | thumb/d/de/Wilson_Atomatoys_Corporate_HQ.png/1280px-Wilson_Atomatoys_Corporate_HQ.png
Trinity Tower | 0.5522 | 0.5142 | thumb/b/be/TrinityTower-Fallout4.jpg/1280px-TrinityTower-Fallout4.jpg
Trinity Plaza | 0.5437 | 0.5063 | thumb/a/a9/TrinityPlaza-Fallout4.jpg/1280px-TrinityPlaza-Fallout4.jpg
Boston Public Library | 0.5247 | 0.5054 | thumb/0/0e/Boston_Public_Library.jpg/1280px-Boston_Public_Library.jpg
Police Precinct 8 | 0.5098 | 0.5044 | thumb/1/1b/FO4_Police_Precinct_8.jpg/1280px-FO4_Police_Precinct_8.jpg
Mass Pike Tunnel west | 0.4260 | 0.5405 | thumb/0/01/Mass_Pike_Tunnel_West.jpg/1280px-Mass_Pike_Tunnel_West.jpg
Layton Towers | 0.5313 | 0.5342 | thumb/b/b4/Fo4_Layton_Towers_%28two_towers%29.jpg/1280px-Fo4_Layton_Towers_%28two_towers%29.jpg
Back Street Apparel | 0.4980 | 0.4756 | thumb/9/91/Back_Street_Apparel.jpg/1280px-Back_Street_Apparel.jpg
NH&M Freight Depot | 0.5168 | 0.5659 | thumb/8/89/NH%26M_Freight_Depot.jpg/1280px-NH%26M_Freight_Depot.jpg
Jamaica Plain | 0.5754 | 0.6602 | thumb/8/8c/Jamaica_Plain_Settlement.jpg/1280px-Jamaica_Plain_Settlement.jpg
Shaw High School | 0.5256 | 0.6580 | thumb/e/e5/Shaw_High_School.jpg/1280px-Shaw_High_School.jpg
West Roxbury station | 0.5083 | 0.6558 | thumb/7/79/West_Roxbury_Station.jpg/1280px-West_Roxbury_Station.jpg
Fallon's department store | 0.4891 | 0.6539 | thumb/c/c6/FO4_Fallons_Roxbury.png/1280px-FO4_Fallons_Roxbury.png
Milton General Hospital | 0.5081 | 0.6387 | thumb/c/cb/Miltongeneralhospital.png/1280px-Miltongeneralhospital.png
Fairline Hill Estates | 0.4858 | 0.6162 | thumb/5/52/Fairline_Hill_Estates.jpg/1280px-Fairline_Hill_Estates.jpg
Relay tower 0SC-527 | 0.5218 | 0.6047 | thumb/2/21/Fo4_location_Relay_tower_0SC527.jpg/1280px-Fo4_location_Relay_tower_0SC527.jpg
Fort Hagen | 0.2053 | 0.4390 | thumb/3/3d/FortHagen-Fallout4.jpg/1280px-FortHagen-Fallout4.jpg
Fort Hagen filling station | 0.2083 | 0.4229 | thumb/8/82/FortHagenFillingStation-Fallout4.jpg/1280px-FortHagenFillingStation-Fallout4.jpg
Nuka-World transit center | 0.1172 | 0.3384 | thumb/e/e1/FO4NW_Transit_center_overview.jpg/1280px-FO4NW_Transit_center_overview.jpg
Greater Mass Blood Clinic | 0.2063 | 0.4639 | thumb/0/01/Greater_Mass_blood_clinic.png/1280px-Greater_Mass_blood_clinic.png
Boston Mayoral Shelter | 0.1555 | 0.4758 | thumb/3/3c/Boston_mayoral_shelter.jpg/1280px-Boston_mayoral_shelter.jpg
Fiddler's Green Trailer Estates | 0.2471 | 0.4192 | thumb/5/51/Fiddler%27s_Green_Trailer_Estates.jpg/1280px-Fiddler%27s_Green_Trailer_Estates.jpg
Weston water treatment plant | 0.3069 | 0.4280 | thumb/d/dd/Weston_water_treatment_plant.jpg/1280px-Weston_water_treatment_plant.jpg
Forest Grove marsh | 0.3081 | 0.4907 | thumb/1/1c/Forestgrovemarsh.png/1280px-Forestgrovemarsh.png
Poseidon reservoir | 0.2083 | 0.5502 | thumb/a/a4/Poseidon_Reservoir.jpg/1280px-Poseidon_Reservoir.jpg
Roadside Pines Motel | 0.2000 | 0.5737 | thumb/c/cf/Fo4_location_Roadside_Pines_motel.webp/1280px-Fo4_location_Roadside_Pines_motel.webp
Natick Banks | 0.2097 | 0.5989 | thumb/d/d8/Natick_Banks.webp/1280px-Natick_Banks.webp
Natick Police Department | 0.2185 | 0.5999 | thumb/6/67/FO4_Natick_Police_Department_%281%29.jpg/1280px-FO4_Natick_Police_Department_%281%29.jpg
Lake Cochituate | 0.2397 | 0.5879 | thumb/8/8e/FO4_Lake_C_TV_1.png/1280px-FO4_Lake_C_TV_1.png
Mass Fusion disposal site | 0.2705 | 0.6257 | thumb/2/27/Mass_Fusion_disposal_site.jpg/1280px-Mass_Fusion_disposal_site.jpg
Westing Estate | 0.3601 | 0.5845 | thumb/e/e6/FO4_Location_Westing_Estate_01.webp/1280px-FO4_Location_Westing_Estate_01.webp
Coast Guard pier | 0.4116 | 0.6135 | thumb/f/fe/Coastguardpier.png/1280px-Coastguardpier.png
WRVR Broadcast Station | 0.3877 | 0.6353 | thumb/1/1d/WRVR_broadcast_station.jpg/1280px-WRVR_broadcast_station.jpg
Robotics Pioneer Park | 0.3501 | 0.6787 | thumb/2/2d/Roboticspioneerpark.png/1280px-Roboticspioneerpark.png
Scrap palace | 0.3710 | 0.7010 | thumb/0/04/ScrapPalace.jpg/1280px-ScrapPalace.jpg
Egret Tours Marina | 0.4216 | 0.6550 | thumb/0/0d/Egret_Tours_Marina.jpg/1280px-Egret_Tours_Marina.jpg
Cutler Bend | 0.4335 | 0.7002 | thumb/a/af/Cutler_Bend.jpg/1280px-Cutler_Bend.jpg
Somerville Place | 0.4014 | 0.7673 | thumb/f/f4/Somerville_Place.jpg/1280px-Somerville_Place.jpg
Gunners Plaza | 0.4845 | 0.7163 | thumb/e/e0/Gunners_plaza.png/1280px-Gunners_plaza.png
Suffolk County Charter School | 0.5496 | 0.7402 | thumb/b/ba/Suffolk_County_charter_school.webp/1280px-Suffolk_County_charter_school.webp
Hyde Park | 0.5640 | 0.7061 | a/a8/Fo4_Hyde_TV_1.png
Murkwater construction site | 0.5581 | 0.7795 | thumb/a/a3/Murkwater_construction_site.png/1280px-Murkwater_construction_site.png
Neponset Park | 0.6201 | 0.6951 | thumb/2/23/Neponset_Park.jpg/1280px-Neponset_Park.jpg
Wilson Atomatoys factory | 0.6099 | 0.7666 | thumb/5/5f/Wilson_Atomatoys_factory.jpg/1280px-Wilson_Atomatoys_factory.jpg
Peabody house | 0.6687 | 0.7722 | thumb/5/5e/FO4-Peabody_House.png/1280px-FO4-Peabody_House.png
Poseidon Energy | 0.6973 | 0.7612 | thumb/9/9c/Fo4_Poseidon_Energy.jpg/1280px-Fo4_Poseidon_Energy.jpg
Wreck of the FMS Northern Star | 0.7683 | 0.7380 | thumb/6/63/Fo4_FMS_Northern_Star.png/1280px-Fo4_FMS_Northern_Star.png
Warwick homestead | 0.7551 | 0.7039 | thumb/a/ae/Warwick_Homestead.jpg/1280px-Warwick_Homestead.jpg
Quincy Quarries | 0.5930 | 0.7253 | thumb/2/2c/Quincy_Quarries.jpg/1280px-Quincy_Quarries.jpg
Quincy Ruins | 0.6404 | 0.7422 | thumb/8/85/Fo4_Quincy_Ruins.png/1280px-Fo4_Quincy_Ruins.png
Spectacle Island | 0.8223 | 0.6433 | thumb/a/ac/Spectacle_Island_From_Above.jpg/1280px-Spectacle_Island_From_Above.jpg
Atom Cats garage | 0.6826 | 0.6858 | thumb/0/0a/Atom_Cats_garage.png/1280px-Atom_Cats_garage.png
Edge of the Glowing Sea | 0.3257 | 0.7161 | thumb/2/20/Edgeoftheglowingsea.png/1280px-Edgeoftheglowingsea.png
Decayed reactor site | 0.0957 | 0.7981 | thumb/6/66/FO4_Decayed_reactor_site_1.png/1280px-FO4_Decayed_reactor_site_1.png
Federal Surveillance Center K-21B | 0.1421 | 0.7363 | thumb/6/6e/Fo4abandonedshackfront.png/1280px-Fo4abandonedshackfront.png
Vault 95 | 0.3525 | 0.7561 | thumb/a/a3/Vault95-Fallout4.jpg/1280px-Vault95-Fallout4.jpg
Federal supply cache 84NE | 0.1912 | 0.7017 | thumb/4/47/Federal_supply_cache_84NE.jpg/1280px-Federal_supply_cache_84NE.jpg
Relay tower 0DB-521 | 0.3348 | 0.8406 | thumb/5/5c/Relay_Tower_0DB-521.jpg/1280px-Relay_Tower_0DB-521.jpg
Atlantic Offices | 0.1794 | 0.7798 | thumb/b/b9/Atlantic_Offices_Enclave.webp/1280px-Atlantic_Offices_Enclave.webp
Hopesmarch Pentecostal Church | 0.3105 | 0.8042 | thumb/7/77/Hopesmarchpentecostalchurch.png/1280px-Hopesmarchpentecostalchurch.png
Capsized factory | 0.2168 | 0.7881 | thumb/5/54/Fo4-Capsized-factoryext.jpg/1280px-Fo4-Capsized-factoryext.jpg
Vertibird wreckage | 0.3037 | 0.8315 | thumb/5/50/Vertibird_wreckage.jpg/1280px-Vertibird_wreckage.jpg
O'Neill Family Manufacturing | 0.2424 | 0.9124 | thumb/c/c7/Fo4_map_O%27Neill_Family_Manufacturing.jpg/1280px-Fo4_map_O%27Neill_Family_Manufacturing.jpg
Sentinel site | 0.2368 | 0.9536 | thumb/5/5f/FO4_Sentinel_site_%282%29.jpg/1280px-FO4_Sentinel_site_%282%29.jpg
Rocky cave | 0.0983 | 0.9381 | thumb/b/bc/Rockycave.png/1280px-Rockycave.png
Decrepit factory | 0.1262 | 0.8787 | thumb/7/79/FO4_Decrepit_Factory.jpg/1280px-FO4_Decrepit_Factory.jpg
Crater of Atom | 0.1606 | 0.8572 | thumb/d/d1/Craterofatom.png/1280px-Craterofatom.png
Forgotten church | 0.0808 | 0.7502 | thumb/9/92/Fo4forgotchurchextern.png/1280px-Fo4forgotchurchextern.png
Waypoint Echo | 0.3401 | 0.7280 | thumb/e/e7/Waypoint_Echo.png/1280px-Waypoint_Echo.png
`,
  },
  {
    map: "mojave",
    base: "https://images.fallout.wiki/",
    list: `
Miguel's Pawn Shop | 0.4335 | 0.2163 | 9/97/FNV_Location_Miguel%27s_Pawn_Shop.webp
Monte Carlo Suites | 0.4356 | 0.2661 | thumb/0/0b/FNV_Location_Monte_Carlo_Suites.png/1280px-FNV_Location_Monte_Carlo_Suites.png
New Vegas Medical Clinic | 0.5631 | 0.2302 | thumb/0/0e/FNV_Location_New_Vegas_Medical_Clinic_01.webp/1280px-FNV_Location_New_Vegas_Medical_Clinic_01.webp
Nevada Highway Patrol station | 0.3562 | 0.8101 | thumb/d/d9/FNV_Location_Nevada_Highway_Patrol_Station.PNG/1280px-FNV_Location_Nevada_Highway_Patrol_Station.PNG
Searchlight Airport | 0.6642 | 0.9474 | thumb/7/74/FNV_Location_Searchlight_Airport.png/1280px-FNV_Location_Searchlight_Airport.png
Cap Counterfeiting Shack | 0.7307 | 0.3293 | thumb/0/07/FNV_Location_Cap_Counterfeiting_Shack.png/1280px-FNV_Location_Cap_Counterfeiting_Shack.png
Whittaker Farmstead | 0.4443 | 0.4545 | thumb/c/c1/FNV_Location_Whittaker_Farmstead.png/1280px-FNV_Location_Whittaker_Farmstead.png
El Rey Motel | 0.4852 | 0.3399 | thumb/f/f1/FNV_Location_11021_4.jpg/1280px-FNV_Location_11021_4.jpg
The Basincreek Building | 0.4891 | 0.4012 | thumb/c/c2/FNV_Location_Basincreek_Building.png/1280px-FNV_Location_Basincreek_Building.png
Silver Peak Mine | 0.2953 | 0.2292 | 2/24/Silver_Peak_Mine.jpg
Ruby Hill Mine | 0.3083 | 0.1731 | 5/50/FalloutNVRubyHillMine.png
Coyote Den | 0.4688 | 0.8234 | thumb/1/18/Coyote_Den.Webp/1280px-Coyote_Den.Webp
Black Rock Cave | 0.5830 | 0.5654 | thumb/c/c4/FNV_Location_Black_Rock_Cave.png/1280px-FNV_Location_Black_Rock_Cave.png
Westside West Entrance | 0.4270 | 0.2164 | thumb/0/0b/Westside_West_Entrance.jpg/1280px-Westside_West_Entrance.jpg
Westside South Entrance | 0.4427 | 0.2302 | thumb/4/4f/Westside_south_entrance.jpg/1280px-Westside_south_entrance.jpg
South Vegas Ruins West Entrance | 0.4241 | 0.3444 | thumb/a/a4/FNV_Location_South_Vegas_Ruins_West.png/1280px-FNV_Location_South_Vegas_Ruins_West.png
Aerotech office park | 0.5573 | 0.3380 | thumb/8/89/FNV_Location_Aerotech_Office_Park.png/1280px-FNV_Location_Aerotech_Office_Park.png
Black Mountain | 0.5675 | 0.5362 | thumb/9/99/FNV_Location_Black_Mountain.png/1280px-FNV_Location_Black_Mountain.png
South Vegas Ruins East Entrance | 0.4521 | 0.3567 | thumb/c/ce/FNV_Location_South_Vegas_Ruins_East.png/1280px-FNV_Location_South_Vegas_Ruins_East.png
Samson Rock Crushing Plant | 0.4573 | 0.4151 | thumb/5/52/FNV_Location_Samson_Rock_Crushing_Plant.png/1280px-FNV_Location_Samson_Rock_Crushing_Plant.png
Sunset Sarsaparilla Headquarters | 0.4383 | 0.3021 | thumb/4/4d/FNV_Location_Sunset_Sarsaparilla_Headquarters.png/1280px-FNV_Location_Sunset_Sarsaparilla_Headquarters.png
Gun Runners | 0.5197 | 0.2580 | thumb/4/4d/FNV_Location_Gun_Runners.png/1280px-FNV_Location_Gun_Runners.png
South Cistern | 0.4793 | 0.2391 | thumb/b/bc/FNV_Location_South_Cistern.png/1280px-FNV_Location_South_Cistern.png
East Pump Station | 0.5762 | 0.2949 | thumb/9/95/FNV_Location_East_Pump_Station.png/1280px-FNV_Location_East_Pump_Station.png
West Pump Station | 0.4746 | 0.3644 | thumb/e/ed/FNV_Location_West_Pump_Station.png/1280px-FNV_Location_West_Pump_Station.png
New Vegas Steel | 0.4604 | 0.3569 | thumb/4/4d/NewVegasSteel.webp/1280px-NewVegasSteel.webp
Clark Field | 0.6611 | 0.7279 | thumb/b/b6/Clark_Field.webp/1280px-Clark_Field.webp
Chance's Map | 0.3753 | 0.3768 | thumb/e/ef/FNV_Location_Chance%27s_Map.png/1280px-FNV_Location_Chance%27s_Map.png
The Strip North Gate | 0.4920 | 0.2577 | a/a4/FNV_Location_The_Strip_North_Gate.png
Canyon Wreckage | 0.3235 | 0.7320 | thumb/5/5e/FNVLRCanyonWreckage.webp/1280px-FNVLRCanyonWreckage.webp
Ivanpah racing track | 0.3903 | 0.8436 | thumb/6/6c/FNV_Location_Ivanpah_Race_Track.png/1280px-FNV_Location_Ivanpah_Race_Track.png
Crescent Canyon West | 0.3564 | 0.9180 | thumb/8/84/FNV_Location_Crescent_Canyon_West.png/1280px-FNV_Location_Crescent_Canyon_West.png
Crescent Canyon East | 0.4219 | 0.9561 | thumb/9/9e/FNV_Location_Crescent_Canyon_East.png/1280px-FNV_Location_Crescent_Canyon_East.png
Jack Rabbit Springs | 0.4281 | 0.8049 | thumb/6/6a/FNV_Location_Jackrabbit_Springs.png/1280px-FNV_Location_Jackrabbit_Springs.png
Callville Bay | 0.7690 | 0.3577 | thumb/7/7f/FNV_Location_Callville_Bay.PNG/1280px-FNV_Location_Callville_Bay.PNG
Coyote Tail ridge | 0.7656 | 0.3137 | thumb/6/67/Coyote_Tail_Ridge.Webp/1280px-Coyote_Tail_Ridge.Webp
The Devil's Throat | 0.8820 | 0.2660 | thumb/2/2c/FNV_Location_Devil%27s_Throat.png/1280px-FNV_Location_Devil%27s_Throat.png
Boulder Beach Campground | 0.7285 | 0.4556 | thumb/6/61/FNV_Location_Boulder_Beach_Campground.PNG/1280px-FNV_Location_Boulder_Beach_Campground.PNG
Quarry Junction | 0.4375 | 0.5127 | thumb/9/9b/FNV_Location_Quarry_Junction_2.png/1280px-FNV_Location_Quarry_Junction_2.png
The Devil's Gullet | 0.3760 | 0.5742 | thumb/a/ab/FNV_Location_Devil%27s_Gullet.PNG/1280px-FNV_Location_Devil%27s_Gullet.PNG
Goodsprings Cemetery | 0.3555 | 0.5264 | thumb/f/f9/Goodsprings_cemetery.jpg/1280px-Goodsprings_cemetery.jpg
Spring Mt. Ranch State Park | 0.3276 | 0.4264 | thumb/d/d7/FNV_Location_Spring_Mt_Ranch.png/1280px-FNV_Location_Spring_Mt_Ranch.png
Lake Las Vegas | 0.6498 | 0.3935 | thumb/a/aa/Lake_Las_Vegas.webp/1280px-Lake_Las_Vegas.webp
Deserted Shack | 0.6416 | 0.4409 | thumb/3/3e/FNV_Location_Deserted_Shack.png/1280px-FNV_Location_Deserted_Shack.png
Mountain Shadows Campground | 0.6697 | 0.4278 | thumb/0/0f/FNV_Location_Mountain_Shadows_Campground.png/1280px-FNV_Location_Mountain_Shadows_Campground.png
El Dorado Dry Lake | 0.6570 | 0.5433 | thumb/3/35/FNV_Location_El_Dorado_Dry_Lake.png/1280px-FNV_Location_El_Dorado_Dry_Lake.png
Highway 95 Vipers Encampment | 0.6232 | 0.7381 | thumb/8/85/Highway_95_Viper%27s_Encampment.webp/1280px-Highway_95_Viper%27s_Encampment.webp
Goodsprings Source | 0.3587 | 0.6256 | thumb/a/a1/FNV_Location_Goodsprings_Source.PNG/1280px-FNV_Location_Goodsprings_Source.PNG
Primm Pass | 0.4947 | 0.7416 | thumb/3/34/Primm_Pass.jpg/1280px-Primm_Pass.jpg
Wrecked Highwayman | 0.6462 | 0.7634 | thumb/1/1e/FNV_Location_Wrecked_Highwayman.png/1280px-FNV_Location_Wrecked_Highwayman.png
Nellis Array | 0.7110 | 0.1008 | thumb/1/16/Nellis_Array.jpg/1280px-Nellis_Array.jpg
Nellis Hangars | 0.6708 | 0.1100 | 8/89/Nellis_Hangars.jpg
Mojave Outpost | 0.2945 | 0.8998 | 8/82/FNV_Location_Mojave_Outpost.png
Old Nuclear Test Site | 0.5369 | 0.9502 | thumb/c/ca/Old_Nuclear_test_site.jpg/1280px-Old_Nuclear_test_site.jpg
Camp Guardian | 0.8465 | 0.3507 | thumb/1/17/FNV_Location_Camp_Guardian.png/1280px-FNV_Location_Camp_Guardian.png
Fortification Hill | 0.8457 | 0.4338 | thumb/5/5f/FNV_Location_The_Fort.PNG/1280px-FNV_Location_The_Fort.PNG
Ranger Station Alpha | 0.7075 | 0.4487 | thumb/d/d5/FNV_Location_Ranger_Station_Alpha.png/1280px-FNV_Location_Ranger_Station_Alpha.png
Camp McCarran | 0.4958 | 0.3337 | thumb/7/7c/Camp_McCarran_Exterior.webp/1280px-Camp_McCarran_Exterior.webp
Hidden Valley | 0.5048 | 0.5971 | thumb/4/48/FNV_Location_Hidden_Valley.png/1280px-FNV_Location_Hidden_Valley.png
Camp Golf | 0.6539 | 0.3736 | thumb/d/dd/Camp_Golf.jpg/1280px-Camp_Golf.jpg
Camp Forlorn Hope | 0.7460 | 0.6108 | thumb/3/3f/FNV_Location_Camp_Forlorn_Hope.png/1280px-FNV_Location_Camp_Forlorn_Hope.png
Yangtze Memorial | 0.3955 | 0.5566 | thumb/6/6c/YangtzeMemorial.webp/1280px-YangtzeMemorial.webp
Hoover Dam | 0.7973 | 0.4899 | thumb/a/a8/FNV_Hoover_Dam_C.png/1280px-FNV_Hoover_Dam_C.png
Poseidon Gas Station | 0.4076 | 0.3582 | thumb/3/37/FNV_Location_11021_5.jpg/1280px-FNV_Location_11021_5.jpg
Mole rat ranch | 0.5742 | 0.2175 | thumb/0/09/FNV_Location_Mole_Rat_Ranch.png/1280px-FNV_Location_Mole_Rat_Ranch.png
California Sunset Drive-in | 0.3431 | 0.7657 | thumb/3/33/FNV_Location_California_Sunset_Drive_In.png/1280px-FNV_Location_California_Sunset_Drive_In.png
Nipton Road pit stop | 0.3903 | 0.8772 | thumb/4/49/Nipton_Road_Pit_Stop.jpg/1280px-Nipton_Road_Pit_Stop.jpg
Mojave Drive-in | 0.4458 | 0.9172 | thumb/8/80/FNV_Location_Mojave_Drive-in_01.webp/1280px-FNV_Location_Mojave_Drive-in_01.webp
Nipton | 0.4489 | 0.8758 | thumb/b/b6/Nipton.jpg/1280px-Nipton.jpg
Blue Paradise Vacation Rentals | 0.7959 | 0.9092 | thumb/f/fd/FNV_Location_Blue_Paradise.png/1280px-FNV_Location_Blue_Paradise.png
Cottonwood Overlook | 0.7600 | 0.8832 | thumb/6/6a/Cottonwood_Cove_overlook.png/1280px-Cottonwood_Cove_overlook.png
New California Republic Correctional Facility | 0.4523 | 0.6583 | thumb/7/71/Ncrcorrectional.jpg/1280px-Ncrcorrectional.jpg
Jean Sky Diving | 0.3880 | 0.6261 | thumb/e/ea/FNV_Location_Jean_Skydiving.png/1280px-FNV_Location_Jean_Skydiving.png
Bonnie Springs | 0.3730 | 0.4529 | thumb/1/1e/FNV_Location_Bonnie_Springs.png/1280px-FNV_Location_Bonnie_Springs.png
Junction 15 Railway Station | 0.5118 | 0.4741 | thumb/8/8b/FNV_Location_Junction_15_Railway_Station.png/1280px-FNV_Location_Junction_15_Railway_Station.png
Boulder City | 0.7197 | 0.5112 | thumb/7/73/FNV_Location_Boulder_City.PNG/1280px-FNV_Location_Boulder_City.PNG
El Dorado Gas & Service | 0.6891 | 0.5771 | thumb/1/12/FNV_Location_El_Dorado_Gas_%26_Service.PNG/1280px-FNV_Location_El_Dorado_Gas_%26_Service.PNG
Toxic Dump Site | 0.6697 | 0.6898 | thumb/d/d9/FNV_Location_Toxic_Dump_Site.png/1280px-FNV_Location_Toxic_Dump_Site.png
Emergency Service Railyard | 0.4678 | 0.7455 | thumb/9/9b/FNV_Location_Emergency_Service_Railyard.png/1280px-FNV_Location_Emergency_Service_Railyard.png
Jacobstown | 0.2154 | 0.2703 | thumb/a/ad/FNV_Location_Jacobstown_2.png/1280px-FNV_Location_Jacobstown_2.png
Nellis Air Force Base | 0.6616 | 0.1806 | thumb/c/c0/FNV_Location_Nellis_AFB.png/1280px-FNV_Location_Nellis_AFB.png
Freeside's North Gate | 0.5312 | 0.2203 | 5/54/Freesides_North_Gate.jpg
North Vegas Square | 0.5158 | 0.2092 | thumb/d/d4/North_Vegas_Square.jpg/1280px-North_Vegas_Square.jpg
Freeside's East Gate | 0.5271 | 0.2477 | b/b5/Freesides_east_gate.jpg
Primm | 0.3763 | 0.7466 | thumb/b/b9/FNV_Location_Primm.PNG/1280px-FNV_Location_Primm.PNG
Gypsum Train Yard | 0.6838 | 0.3058 | thumb/3/30/Gypsum_Train_Yard.webp/1280px-Gypsum_Train_Yard.webp
Camp Searchlight | 0.6424 | 0.8849 | thumb/f/fd/FNV_Location_Searchlight.png/1280px-FNV_Location_Searchlight.png
HELIOS One | 0.6294 | 0.6082 | thumb/7/75/FNV_Loction_Helios_One_2.png/1280px-FNV_Loction_Helios_One_2.png
Ant Mound | 0.5210 | 0.4258 | thumb/1/14/FNV_Location_Ant_Mound.png/1280px-FNV_Location_Ant_Mound.png
El Dorado Substation | 0.5990 | 0.5270 | thumb/5/5f/FNV_Location_El_Dorado_Substation.PNG/1280px-FNV_Location_El_Dorado_Substation.PNG
Nelson | 0.7342 | 0.6841 | thumb/b/b1/NelsonFNV.jpg/1280px-NelsonFNV.jpg
Griffin Wares Sacked Caravan | 0.3853 | 0.1841 | thumb/c/c5/FNV_Location_Griffin_Wares_Sacked_Caravan.png/1280px-FNV_Location_Griffin_Wares_Sacked_Caravan.png
Red Rock Drug Lab | 0.3094 | 0.3287 | 7/75/Red_Rock_drug_lab.jpg
Red Rock Canyon | 0.3161 | 0.3617 | thumb/2/21/FNV_Red_Rock_Canyon.jpg/1280px-FNV_Red_Rock_Canyon.jpg
Brewer's beer bootlegging | 0.3922 | 0.2915 | thumb/e/ea/FNV_Location_Brewer%27s_Beer_Bootleg.png/1280px-FNV_Location_Brewer%27s_Beer_Bootleg.png
Crimson Caravan Company | 0.5448 | 0.2302 | thumb/d/d8/FNV_Location_Crimson_Caravan.png/1280px-FNV_Location_Crimson_Caravan.png
Ivanpah Dry Lake | 0.3701 | 0.8076 | thumb/4/4d/FNV_Location_Ivanpah_Dry_Lake.png/1280px-FNV_Location_Ivanpah_Dry_Lake.png
Mesquite Mountains Camp Site | 0.2945 | 0.8409 | thumb/0/0c/FNV_Location_Mesquite_Mountains_Camp_Site.png/1280px-FNV_Location_Mesquite_Mountains_Camp_Site.png
Nipton Road Rest Stop | 0.3349 | 0.8487 | thumb/f/f3/NiptonRoadreststop.jpg/1280px-NiptonRoadreststop.jpg
Field's shack | 0.6205 | 0.1884 | thumb/e/e6/FNV_Location_Fields_Shack.png/1280px-FNV_Location_Fields_Shack.png
Durable Dunn's sacked caravan | 0.5848 | 0.2753 | thumb/9/9b/FNV_Location_Durable_Dunn_Caravan.png/1280px-FNV_Location_Durable_Dunn_Caravan.png
NCR Sharecropper Farms | 0.5275 | 0.3061 | thumb/a/ab/NCR_Sharecropper_Farms.jpg/1280px-NCR_Sharecropper_Farms.jpg
Cottonwood Cove | 0.7581 | 0.8633 | thumb/8/8a/FNV_Location_Cottonwoon_Cove.png/1280px-FNV_Location_Cottonwoon_Cove.png
Raided Farmstead | 0.5757 | 0.8730 | thumb/c/cf/Raided_farmstead_exterior.jpg/1280px-Raided_farmstead_exterior.jpg
Wolfhorn Ranch | 0.5369 | 0.8493 | thumb/1/15/FNV_Location_Wolfhorn_Ranch.png/1280px-FNV_Location_Wolfhorn_Ranch.png
Bitter Springs Recreation Area | 0.7757 | 0.3344 | thumb/6/6f/Bitter_Springs_Recreation_Area.jpg/1280px-Bitter_Springs_Recreation_Area.jpg
Scavenger Platform | 0.7458 | 0.4012 | thumb/8/8d/FNV_Location_Scavenger_Platform.png/1280px-FNV_Location_Scavenger_Platform.png
Fisherman's Pride Shack | 0.7234 | 0.3715 | thumb/7/7c/FNV_Location_Fisherman%27s_Pride_Shack.png/1280px-FNV_Location_Fisherman%27s_Pride_Shack.png
Legion Raid Camp | 0.5806 | 0.8055 | thumb/3/32/Legion_Raid_Camp.webp/1280px-Legion_Raid_Camp.webp
Sniper's nest | 0.7148 | 0.8486 | thumb/9/92/Sniper%27s_Nest.jpg/1280px-Sniper%27s_Nest.jpg
Snyder Prospector Camp | 0.6650 | 0.7852 | thumb/6/61/Snyder_Prospector_Camp.jpg/1280px-Snyder_Prospector_Camp.jpg
Cliffside Prospector Camp | 0.7686 | 0.7715 | thumb/3/32/Cliffside_Prospector_Camp.Webp/1280px-Cliffside_Prospector_Camp.Webp
Neil's Shack | 0.5266 | 0.5342 | thumb/6/60/FNV_Location_Neil%27s_Shack.png/1280px-FNV_Location_Neil%27s_Shack.png
Sloan | 0.4546 | 0.5474 | thumb/d/d5/FNV_Location_Sloan.PNG/1280px-FNV_Location_Sloan.PNG
Powder Ganger Camp West | 0.3809 | 0.6455 | thumb/d/d7/PowdergangerCampWest.jpg/1280px-PowdergangerCampWest.jpg
Goodsprings | 0.3342 | 0.5668 | thumb/0/06/FNV_Location_Goodsprings.PNG/1280px-FNV_Location_Goodsprings.PNG
Great Khan Encampment | 0.3936 | 0.5107 | thumb/9/9e/Great_Khan_Encampment.webp/1280px-Great_Khan_Encampment.webp
Makeshift Great Khan Camp | 0.3689 | 0.4976 | 1/1c/Makeshift_GK_Camp.jpg
Tribal Village | 0.3174 | 0.4697 | thumb/b/bf/Tribal_Village.jpg/1280px-Tribal_Village.jpg
Cassidy Caravans Wreckage | 0.5454 | 0.4033 | thumb/0/0d/FNV_Location_Cassidy_Caravans_Wreckage.png/1280px-FNV_Location_Cassidy_Caravans_Wreckage.png
Grub n' Gulp Rest Stop | 0.5811 | 0.3873 | thumb/0/03/FNV_Location_Grub_Gulp.png/1280px-FNV_Location_Grub_Gulp.png
Follower's Outpost | 0.6162 | 0.4128 | thumb/b/b7/FNV_Location_Follower%27s_Outpost.png/1280px-FNV_Location_Follower%27s_Outpost.png
188 Trading Post | 0.6553 | 0.4766 | thumb/4/42/FNV_Location_188_Trading_Post.png/1280px-FNV_Location_188_Trading_Post.png
Legate's Camp | 0.8877 | 0.5068 | thumb/c/c1/Legate%27s_Camp.webp/1280px-Legate%27s_Camp.webp
Novac | 0.6248 | 0.6799 | thumb/a/a3/FNV_Location_Novac.PNG/1280px-FNV_Location_Novac.PNG
Southern Nevada Wind Farm | 0.6938 | 0.6369 | thumb/f/f0/FNV_Location_Southern_Nevada_Wind_Farm.png/1280px-FNV_Location_Southern_Nevada_Wind_Farm.png
Lone Wolf Radio | 0.3232 | 0.6602 | thumb/6/67/Lone_Wolf_Radio.jpg/1280px-Lone_Wolf_Radio.jpg
Powder Ganger Camp South | 0.4373 | 0.6930 | thumb/f/fd/Powder_Ganger_camp_south.jpg/1280px-Powder_Ganger_camp_south.jpg
Powder Ganger Camp East | 0.4854 | 0.6957 | thumb/6/6e/PowderGangerCampEast.webp/1280px-PowderGangerCampEast.webp
Brooks Tumbleweed Ranch | 0.3678 | 0.1271 | thumb/5/58/FNV_Location_Brooks_Tumbleweed_Ranch.png/1280px-FNV_Location_Brooks_Tumbleweed_Ranch.png
Followers Safehouse | 0.3368 | 0.1851 | thumb/d/d6/FNV_Location_Followers_Safehouse_01.webp/1280px-FNV_Location_Followers_Safehouse_01.webp
Horowitz Farmstead | 0.4109 | 0.1677 | thumb/1/15/FNV_Location_Horowitz_Farmstead.PNG/1280px-FNV_Location_Horowitz_Farmstead.PNG
Raul's Shack | 0.6475 | 0.2432 | thumb/6/60/RaulsShack.webp/1280px-RaulsShack.webp
The Prospector's Den | 0.4321 | 0.7817 | thumb/3/32/Prospectors_den_exterior.jpg/1280px-Prospectors_den_exterior.jpg
Caesar's Legion Safehouse | 0.5160 | 0.9221 | thumb/e/e1/FNV_Location_Legion_Safehouse.png/1280px-FNV_Location_Legion_Safehouse.png
Bradley's Shack | 0.4850 | 0.9379 | thumb/9/97/FNV_Location_Bradley%27s_Shack.png/1280px-FNV_Location_Bradley%27s_Shack.png
Matthews Animal Husbandry Farm | 0.5830 | 0.9127 | thumb/2/24/FNV_Location_Matthews_Animal_Farm.png/1280px-FNV_Location_Matthews_Animal_Farm.png
Brotherhood of Steel Safehouse | 0.7068 | 0.2678 | thumb/f/fe/FNV_Location_Brotherhood_Safehouse.png/1280px-FNV_Location_Brotherhood_Safehouse.png
Bitter Springs | 0.7910 | 0.2886 | thumb/6/61/FNV_Location_Bitter_Springs.png/1280px-FNV_Location_Bitter_Springs.png
Powder Ganger Camp North | 0.4530 | 0.6129 | 4/4e/PG_camp_north.jpg
Hunter's Farm | 0.4897 | 0.4521 | thumb/5/59/Hunter%27s_Farm.webp/1280px-Hunter%27s_Farm.webp
Gibson Scrap Yard | 0.6340 | 0.6405 | thumb/6/6b/Gibson_Scrap_Yard.webp/1280px-Gibson_Scrap_Yard.webp
Harper's Shack | 0.5147 | 0.7445 | thumb/5/5d/Harper%27s_Shack.webp/1280px-Harper%27s_Shack.webp
NCR Ranger Safehouse | 0.5408 | 0.4930 | thumb/f/f3/FNV_Location_NCR_Ranger_Safehouse.png/1280px-FNV_Location_NCR_Ranger_Safehouse.png
The Thorn | 0.4425 | 0.2369 | thumb/4/45/FNV_Location_Thorn.png/1280px-FNV_Location_Thorn.png
Vault 22 | 0.3582 | 0.2357 | thumb/b/bf/Vault_22.jpg/1280px-Vault_22.jpg
Vault 34 | 0.6172 | 0.3141 | 9/96/Vault_34_exterior.jpg
Boat to Dry Wells | 0.7648 | 0.8681 | thumb/1/10/FNV_Location_Boat_to_Dry_Wells.png/1280px-FNV_Location_Boat_to_Dry_Wells.png
Jimmy's well | 0.6204 | 0.1955 | thumb/2/20/Jimmy%27s_Well.webp/1280px-Jimmy%27s_Well.webp
`,
  },
  {
    map: "seaofthieves",
    base: "https://seaofthieves.wiki.gg/images/",
    list: `
Sailors' Bounty | 0.1805 | 0.2143 | thumb/Sailors%27_Bounty.jpg/1280px-Sailors%27_Bounty.jpg?eed62b
Smuggler's Bay | 0.2676 | 0.1771 | thumb/Smugglers_Bay.jpg/1280px-Smugglers_Bay.jpg?4dfddb
Salty Sands | 0.3198 | 0.1887 | thumb/Salty_Sands.png/1280px-Salty_Sands.png?268aea
Picaroon Palms | 0.3645 | 0.2126 | thumb/Picaroon_Palms.png/1280px-Picaroon_Palms.png?329f3c
Sandy Shallows | 0.2335 | 0.2320 | thumb/Sandy_Shallows.png/1280px-Sandy_Shallows.png?54f46a
Boulder Cay | 0.2945 | 0.2352 | thumb/Boulder_Cay.png/1280px-Boulder_Cay.png?7f5d7d
Lone Cove | 0.3390 | 0.2718 | thumb/LoneCove_1.png/1280px-LoneCove_1.png?6b88db
Rapier Cay | 0.2233 | 0.3452 | thumb/RapierCay_1.png/1280px-RapierCay_1.png?653799
Lonely Isle | 0.3206 | 0.3362 | thumb/LonelyIsle_1.png/1280px-LonelyIsle_1.png?e09a6c
Crescent Isle | 0.1691 | 0.3821 | thumb/Crescent_Isle.png/1280px-Crescent_Isle.png?2cb170
Cannon Cove | 0.2970 | 0.3976 | thumb/CannonCove_1.png/1280px-CannonCove_1.png?561e3f
Rum Runner Isle | 0.3501 | 0.3870 | thumb/Rum_Runner_Isle.png/1280px-Rum_Runner_Isle.png?fbd68a
Sea Dog's Rest | 0.1754 | 0.4564 | thumb/Sea_Dogs_Rest.png/1280px-Sea_Dogs_Rest.png?6bfe40
Twin Groves | 0.3322 | 0.4520 | thumb/Twin_Groves.png/1280px-Twin_Groves.png?8a0fbc
Lagoon of Whispers | 0.2244 | 0.4926 | thumb/Lagoon_of_Whispers.png/1280px-Lagoon_of_Whispers.png?61b834
Wanderers Refuge | 0.2880 | 0.4962 | thumb/WanderersRefuge_1.png/1280px-WanderersRefuge_1.png?a599f1
Mermaid's Hideaway | 0.1710 | 0.5200 | thumb/Mermaid%27s_Hideaway.png/1280px-Mermaid%27s_Hideaway.png?a7d5ef
Scurvy Isley | 0.4361 | 0.2109 | thumb/Scurvy_Isle.png/1280px-Scurvy_Isle.png?f3b5db
Old Faithful Isle | 0.4994 | 0.2155 | thumb/Old_Faithful_Isle.png/1280px-Old_Faithful_Isle.png?9df3f6
Black Sand Atoll | 0.5529 | 0.1896 | thumb/Black_Sand_Atoll.png/1280px-Black_Sand_Atoll.png?20bc7d
Marauder's Arch | 0.6113 | 0.1840 | thumb/Marauder%27s_Arch.png/1280px-Marauder%27s_Arch.png?6bcb64
Blind Man's Lagoon | 0.5316 | 0.2736 | thumb/Blind_Mans_Lagoon2.png/1280px-Blind_Mans_Lagoon2.png?203838
Black Water Enclave | 0.6348 | 0.2360 | thumb/Black_Water_Enclave.png/1280px-Black_Water_Enclave.png?bedba2
Plunderer's Plight | 0.6086 | 0.2751 | thumb/Plunderers_Plight.png/1280px-Plunderers_Plight.png?1ea69d
The Sunken Grove | 0.5652 | 0.3174 | thumb/Sunken_Grove.png/1280px-Sunken_Grove.png?3d0a14
Isle of Last Words | 0.5375 | 0.3769 | thumb/IsleOfLastWords_2.png/1280px-IsleOfLastWords_2.png?ce1cba
Shipwreck Bay | 0.4858 | 0.4196 | thumb/ShipwreckBay_1.png/1280px-ShipwreckBay_1.png?a00f49
Tri-Rock Isle | 0.6326 | 0.4095 | thumb/Tri-Rock_Isle.png/1280px-Tri-Rock_Isle.png?d7e0c2
The Crooked Masts | 0.5501 | 0.4477 | Crooked_Mast-s.png?ace353
Shiver Retreat | 0.6052 | 0.4476 | thumb/Shiver_Retreat.png/1280px-Shiver_Retreat.png?ffc6a7
Liar's Backbone | 0.6656 | 0.4408 | thumb/Liars_Backbone.png/1280px-Liars_Backbone.png?62ab66
Shark Tooth Key | 0.5843 | 0.5027 | thumb/SharkToothKey_1.png/1280px-SharkToothKey_1.png?edd849
Fools Lagoon | 0.3743 | 0.5531 | thumb/Fools_Lagoon.png/1280px-Fools_Lagoon.png?821533
Castaway Isle | 0.4152 | 0.5352 | thumb/CastawayIsle_1.png/1280px-CastawayIsle_1.png?d431d9
Plunder Valley | 0.3013 | 0.6115 | thumb/Plunder_Valley.png/1280px-Plunder_Valley.png?d0a93a
Chicken Isle | 0.3659 | 0.6040 | thumb/Chicken_Isle.png/1280px-Chicken_Isle.png?8d57bc
Snake Island | 0.4217 | 0.6012 | thumb/Snake_Island.png/1280px-Snake_Island.png?854eb9
Crook's Hollow | 0.4985 | 0.6062 | thumb/CrooksHollow_1.png/1280px-CrooksHollow_1.png?e03241
Barnacle Cay | 0.5531 | 0.5960 | thumb/Barnacle_Cay.png/1280px-Barnacle_Cay.png?1b3012
Discovery Ridge | 0.2392 | 0.6449 | thumb/DiscoveryRidge_2.png/1280px-DiscoveryRidge_2.png?ae3a10
Paradise Spring | 0.4574 | 0.6526 | thumb/ParadiseSpring_1.png/1280px-ParadiseSpring_1.png?e9fe0f
Old Salts Atoll | 0.2762 | 0.7000 | thumb/Old_Salts_Atoll.png/1280px-Old_Salts_Atoll.png?554cb2
Cutlass Cay | 0.4910 | 0.6807 | thumb/CutlassCay_1.png/1280px-CutlassCay_1.png?f8d0c4
Shark Bait Cove | 0.3309 | 0.7345 | thumb/SharkBaitCove_1.png/1280px-SharkBaitCove_1.png?4f86c2
Mutineer Rock | 0.5220 | 0.7273 | thumb/Mutineer_Rock.png/1280px-Mutineer_Rock.png?9f709d
Devil's Ridge | 0.5788 | 0.7280 | thumb/DevilsRidge_1.png/1280px-DevilsRidge_1.png?76c221
Lookout Point | 0.3804 | 0.7500 | thumb/LookoutPoint_1.png/1280px-LookoutPoint_1.png?583cb9
Booty Isle | 0.4204 | 0.7674 | thumb/Booty_Islea.png/1280px-Booty_Islea.png?7aeb75
Thieves' Haven | 0.4702 | 0.7438 | thumb/Thieves%27_Haven.png/1280px-Thieves%27_Haven.png?19f5f2
Scorched Pass | 0.8071 | 0.4396 | Scorched_Pass-s.png?2e95bf
Fetcher's Rest | 0.7547 | 0.4780 | Fetcher%27s_Rest-s.png?4fc2fe
Cursewater Shores | 0.8311 | 0.5188 | thumb/Cursewater_Shores.png/1280px-Cursewater_Shores.png?e44642
Cinder Islet | 0.7266 | 0.5554 | thumb/Cinder_Islet.png/1280px-Cinder_Islet.png?21177d
Flintlock Peninsula | 0.7824 | 0.5676 | thumb/Flintlock_Peninsula.png/1280px-Flintlock_Peninsula.png?249833
The Forsaken Brink | 0.7114 | 0.6187 | thumb/Forsaken_Brink.png/1280px-Forsaken_Brink.png?4f95c9
Ruby's Fall | 0.8425 | 0.6206 | thumb/Rubys_Fall.png/1280px-Rubys_Fall.png?d0cde0
Brimstone Rock | 0.8299 | 0.6988 | thumb/Brimstone_Rock3.png/1280px-Brimstone_Rock3.png?64a4e9
Glowstone Cay | 0.8808 | 0.7026 | thumb/Glowstone_Cay.png/1280px-Glowstone_Cay.png?3139ba
Flame's End | 0.7630 | 0.7340 | thumb/Flames_End0.png/1280px-Flames_End0.png?aea6d0
Roaring Sands | 0.7178 | 0.7982 | thumb/Roaring_Sands.png/1280px-Roaring_Sands.png?4c07cc
The Devil's Thirst | 0.7912 | 0.7921 | thumb/The_Devil%27s_Thirst.png/1280px-The_Devil%27s_Thirst.png?f4f357
Magma's Tide | 0.8508 | 0.7701 | thumb/Magmas_Tide0.png/1280px-Magmas_Tide0.png?aa749f
Ashen Reaches | 0.7454 | 0.8519 | thumb/Ashen_Reaches.png/1280px-Ashen_Reaches.png?ba21d5
Tribute Peak | 0.8409 | 0.1698 | Shores_of_Gold_quest.png?61c4da
The Glorious Sea Dog | 0.4338 | 0.4676 | thumb/Sea_Dogs_Tavern_01.png/1280px-Sea_Dogs_Tavern_01.png?5c600d
Sanctuary Outpost | 0.2718 | 0.3055 | thumb/Sanctuary_Outpost.png/1280px-Sanctuary_Outpost.png?b8bf3f
Port Merrick | 0.2309 | 0.4262 | thumb/Port_Merrick.png/1280px-Port_Merrick.png?f6d719
Dagger Tooth Outpost | 0.4957 | 0.3287 | thumb/DaggerToothOutpost_1.png/1280px-DaggerToothOutpost_1.png?b86768
Galleon's Grave Outpost | 0.6374 | 0.3353 | thumb/GalleonsGraveOutpost_2.png/1280px-GalleonsGraveOutpost_2.png?dcec4b
Plunder Outpost | 0.4128 | 0.6887 | thumb/PlunderOutpost_3.png/1280px-PlunderOutpost_3.png?fc629f
Ancient Spire Outpost | 0.5980 | 0.6471 | thumb/AncientSpireOutpost_1.png/1280px-AncientSpireOutpost_1.png?ad8478
Morrow's Peak Outpost | 0.7597 | 0.6513 | thumb/Morrow%27s_Peak_Outpost.png/1280px-Morrow%27s_Peak_Outpost.png?75c1c9
The Reaper's Hideout | 0.3743 | 0.4901 | thumb/The_Reaper%27s_Bones_Hideout.png/1280px-The_Reaper%27s_Bones_Hideout.png?7db2f2
Keel Haul Fort | 0.2031 | 0.2911 | thumb/Keel_Haul_Fort.png/1280px-Keel_Haul_Fort.png?2ba923
Hidden Spring Keep | 0.3739 | 0.3372 | thumb/Hidden_Spring_Keep.png/1280px-Hidden_Spring_Keep.png?752176
Sailor's Knot Stronghold | 0.2476 | 0.5580 | thumb/Sailor%27s_Knot_Stronghold.png/1280px-Sailor%27s_Knot_Stronghold.png?f4900a
Kraken Watchtower | 0.4521 | 0.2698 | thumb/Kraken_Watchtower.png/1280px-Kraken_Watchtower.png?3f411d
Shark Fin Camp | 0.5709 | 0.2438 | thumb/Shark_Fin_Camp_On1.png/1280px-Shark_Fin_Camp_On1.png?a75f53
Skull Keep | 0.5849 | 0.3904 | thumb/Skull_Keep.png/1280px-Skull_Keep.png?cd6f8f
Fort of the Damned | 0.4655 | 0.5538 | Fort_of_the_Damned_%28location%29.png?53fec0
Lost Gold Fort | 0.3508 | 0.6644 | thumb/LostGoldFort_1.png/1280px-LostGoldFort_1.png?f83e50
The Crow's Nest Fortress | 0.5359 | 0.6664 | Crow%27s_Nest_Fortress-s.png?c85acb
Molten Sands Fortress | 0.8702 | 0.4642 | Molten_Sands_Fortress-s.png?780ad9
The Spoils of Plenty Store | 0.1719 | 0.3123 | thumb/The_Spoils_of_Plenty_Store.png/1280px-The_Spoils_of_Plenty_Store.png?23fc57
The North Star Seapost | 0.3464 | 0.4219 | thumb/The_North_Star_Seapost.png/1280px-The_North_Star_Seapost.png?d513b6
Three Paces East Seapost | 0.6683 | 0.3990 | thumb/Three_Paces_East_Seapost.png/1280px-Three_Paces_East_Seapost.png?e719ca
The Finest Trading Post | 0.2881 | 0.6604 | thumb/The_Finest_Trading_Post.png/1280px-The_Finest_Trading_Post.png?ea0442
Stephen's Spoils | 0.4548 | 0.6004 | thumb/Stephen%27s_Spoils.png/1280px-Stephen%27s_Spoils.png?c5ee8b
Brian's Bazaar | 0.8374 | 0.4772 | thumb/Brian%27s_Bazaar.png/1280px-Brian%27s_Bazaar.png?fcd9b0
Roaring Traders | 0.7175 | 0.7450 | thumb/Roaring_Traders.png/1280px-Roaring_Traders.png?f268cb
Royal Crest Fortress | 0.3979 | 0.2632 | thumb/Royal_Crest_Fortress.png/1280px-Royal_Crest_Fortress.png?db3cba
Imperial Crown Fortress | 0.1477 | 0.4529 | thumb/Imperial_Crown_Fortress.png/1280px-Imperial_Crown_Fortress.png?afafd6
Traitor's Fate Fortress | 0.6624 | 0.2633 | thumb/Traitor%27s_Fate_Fortress.png/1280px-Traitor%27s_Fate_Fortress.png?9ca2d0
Mercy's End Fortress | 0.5842 | 0.5429 | thumb/Mercy%27s_End_Fortress.png/1280px-Mercy%27s_End_Fortress.png?b80696
Ancient Gold Fortress | 0.2701 | 0.7348 | thumb/Ancient_Gold_Fortress.png/1280px-Ancient_Gold_Fortress.png?8f33b4
`,
  },
  {
    map: "clairobscur",
    base: "https://clairobscur.wiki.gg/images/",
    list: `
Old Lumière | 0.4803 | 0.5094 | T_UI_Level_OldLumiere.png
Sacred River | 0.5154 | 0.5170 | T_UI_Level_SmallLevel_SacredRiver.png
Le Carrousel | 0.5382 | 0.5211 | T_UI_Level_SmallLevel_TheCarrousel.png
Frozen Hearts | 0.5682 | 0.5282 | T_UI_Level_SideLevel_FrozenHeart.png
The Chosen Path | 0.5499 | 0.4967 | T_UI_Level_SmallLevel_ChosenPath.png
Monoco's Station | 0.5062 | 0.5577 | T_UI_Level_MonocoStation.png
Flying Manor | 0.4971 | 0.5892 | T_UI_Level_SideLevel_CleasFlyingHouse.png
Floating Cemetery | 0.4269 | 0.5871 | T_UI_Level_SmallLevel_Cemetery.png
Falling Leaves | 0.4478 | 0.6100 | T_UI_Level_SideLevel_OrangeForest.png
Stone Quarry | 0.5545 | 0.6009 | T_UI_Level_SmallLevel_StoneQuarry.png
Forgotten Battlefield | 0.5423 | 0.6095 | T_UI_Level_ForgottenBattlefield.png
Coastal Cave | 0.6027 | 0.5831 | T_UI_Level_SmallLevel_CoastalCave.png
Sky Island | 0.6276 | 0.5882 | T_UI_Level_SmallLevel_FloatingIsland.png
White Sands | 0.6749 | 0.6288 | T_UI_Level_SmallLevel_WhiteSands.png
Boat Graveyard | 0.5865 | 0.6349 | T_UI_Level_MiniLevel_BoatGraveyardBlue.png
Blade's Graveyard | 0.5037 | 0.6644 | T_UI_Level_MiniLevel_BladeGraveyard.png
Crimson Forest | 0.4711 | 0.6923 | T_UI_Level_SideLevel_RedForest.png
Endless Tower | 0.4711 | 0.7137 | T_UI_Level_SideLevel_CleasTower.png
Endless Tower | 0.4711 | 0.7137 | T_UI_Level_SideLevel_CleasTowerEntrance.png
Flying Casino | 0.5850 | 0.7061 | T_UI_Level_SmallLevel_FlyingCasinoEntrance.png
Dark Shores | 0.5011 | 0.8407 | T_UI_Level_SideLevel_DarkShores.png
Lumière | 0.5580 | 0.8925 | T_UI_Level_Lumiere.png
Le Manoir | 0.3817 | 0.9169 | T_UI_Level_Manor.png
White Tree | 0.4765 | 0.7522 | T_UI_Level_MiniLevel_WhiteTree.png
Yellow Harvest | 0.5068 | 0.7630 | T_UI_Level_SideLevel_YellowForest.png
Dark Gestral Arena | 0.5016 | 0.7684 | T_UI_Level_SmallLevel_DarkGestralArena.png
Hidden Gestral Arena | 0.5096 | 0.7769 | T_UI_Level_SmallLevel_GestralHiddenArena.png
Gestral Village | 0.5224 | 0.7735 | T_UI_Level_GestralVillage.png
Ancient Sanctuary | 0.5246 | 0.7844 | T_UI_Level_AncientSanctuary.png
Red Woods | 0.4991 | 0.7895 | T_UI_Level_SmallLevel_RedWoods.png
Abbest Cave | 0.5127 | 0.7982 | T_UI_Level_SmallLevel_CaveAbbest.png
Flying Waters | 0.5276 | 0.7971 | T_UI_Level_FlyingWaters.png
Twilight Quarry | 0.5398 | 0.7963 | T_UI_Level_SideLevel_TwilightSanctuary.png
Esquie's Nest | 0.5410 | 0.7804 | T_UI_Level_EsquieNest.png
Stone Wave Cliffs | 0.5436 | 0.7458 | T_UI_Level_SeaCliff.png
Stone Wave Cliffs Cave | 0.5920 | 0.7512 | T_UI_Level_SmallLevel_StoneWaveCliffsCave.png
Spring Meadows | 0.5169 | 0.8125 | T_UI_Level_SpringMeadows.png
Spring Meadows | 0.5169 | 0.8125 | T_UI_Level_SmallLevel_SpringMeadows.png
The Reacher | 0.3993 | 0.3749 | T_UI_Level_SideLevel_Reacher.png
Visages | 0.4791 | 0.3937 | T_UI_Level_Visages.png
Visages | 0.4791 | 0.3937 | T_UI_Level_SmallLevel_Visages.png
Sirène | 0.5634 | 0.3733 | T_UI_Level_Sirene.png
Sinister Cave | 0.7601 | 0.3860 | T_UI_Level_SmallLevel_SinisterCave.png
The Canvas | 0.4887 | 0.3007 | T_UI_Level_SmallLevel_TheCanvas.png
Le Monolithe | 0.5469 | 0.1625 | T_UI_Level_MonolithPeak.png
Le Monolithe | 0.5469 | 0.1625 | T_UI_Level_MonolithInteriorClimb.png
Le Monolithe | 0.5469 | 0.1625 | T_UI_Level_Barrier.png
`,
  },
];
