import type { Origin } from "../backend/src/contract.ts";

/** Où Steam range ses bandes-annonces. */
export const TRAILERS = "https://video.akamai.steamstatic.com/store_trailers/";

type Part = {
  origin: Origin;
  /** Un jeu par ligne : année | nom | autres réponses | seconde de départ | numéro chez Steam. */
  list: string;
};

/**
 * Les bandes-annonces de jeux. Chaque passage de 30 secondes a été regardé : le titre du
 * jeu n'y apparaît pas.
 */
export const trailers: readonly Part[] = [
  {
    origin: "fr",
    list: `
2009 | Assassin's Creed II | assassin's creed | 20 | 5282
2013 | Assassin's Creed IV: Black Flag | assassin's creed, black flag | 26 | 2029477
2025 | Clair Obscur: Expedition 33 | expedition 33, clair obscur | 14 | 257129803
2013 | Rayman Legends | rayman | 29 | 2029252
2012 | Dishonored |  | 14 | 81912
2015 | Life Is Strange |  | 14 | 2036996
2018 | Detroit: Become Human | detroit | 14 | 256784014
2011 | Rayman Origins | rayman | 20 | 81478
2016 | Dishonored 2 |  | 14 | 256669327
2018 | Assassin's Creed Odyssey |  | 14 | 256730989
2014 | Assassin's Creed Unity |  | 14 | 2033803
2017 | Assassin's Creed Origins |  | 14 | 256686972
2022 | Sifu |  | 14 | 256922296
2022 | Stray |  | 23 | 256844882
2021 | Road 96 |  | 50 | 256843496
2021 | Deathloop |  | 32 | 256851423
2022 | A Plague Tale: Requiem | plague tale requiem | 14 | 256911442
2020 | Immortals Fenyx Rising |  | 14 | 256919698
2018 | The Crew 2 |  | 14 | 256721114
2002 | Syberia |  | 14 | 80827
1991 | Another World |  | 14 | 256663989
1994 | Little Big Adventure | lba | 14 | 256888698
2025 | Assassin's Creed Shadows | assassin's creed | 23 | 257202269
2016 | Furi |  | 14 | 256666510
2017 | Prey |  | 14 | 256684390
2016 | Watch Dogs 2 | watch dogs, watch dogs 2 | 53 | 256674622
2016 | Steep |  | 17 | 256669302
2020 | Microsoft Flight Simulator | flight simulator | 32 | 257058239
2023 | Chants of Sennaar |  | 14 | 256942086
2024 | Prince of Persia The Lost Crown | prince of persia, the lost crown | 14 | 257028572
2003 | Beyond Good & Evil | bge | 14 | 99051
2014 | Watch Dogs |  | 14 | 2031722
`,
  },
  {
    origin: "us",
    list: `
2013 | The Last of Us | tlou | 14 | 256936971
2015 | Undertale |  | 20 | 256655616
2018 | Red Dead Redemption 2 | red dead redemption, rdr2, red dead | 14 | 256768371
2008 | GTA IV | gta 4, gta | 17 | 5152
2016 | Doom |  | 14 | 256662459
2018 | God of War |  | 23 | 256864004
2016 | Stardew Valley |  | 41 | 256815967
2015 | Fallout 4 | fallout | 14 | 256658080
2007 | Uncharted |  | 20 | 256910607
2016 | Overwatch |  | 14 | 256980013
2009 | Call of Duty: Modern Warfare 2 | call of duty, cod | 35 | 5470
2004 | Half-Life 2 | half life | 17 | 904
2009 | Borderlands |  | 14 | 256747008
2020 | Hades |  | 14 | 256801252
2012 | Journey |  | 14 | 256780780
2011 | Terraria |  | 41 | 2040428
2007 | BioShock |  | 14 | 984
2013 | BioShock Infinite |  | 20 | 2028471
2008 | Dead Space |  | 41 | 5163
2009 | Left 4 Dead 2 | left for dead 2, l4d2 | 14 | 5952
2007 | Team Fortress 2 | tf2 | 14 | 256698790
2011 | Portal 2 |  | 17 | 5787
2018 | Among Us |  | 29 | 257195243
2010 | Red Dead Redemption | red dead | 14 | 257062972
2006 | Oblivion | the elder scrolls iv | 14 | 5286
2023 | Starfield |  | 26 | 257028289
2021 | Halo Infinite |  | 14 | 256864075
2019 | Slay the Spire |  | 47 | 256740869
2016 | Firewatch |  | 14 | 256658413
2019 | Outer Wilds |  | 14 | 256711433
2014 | Les Sims 4 | sims 4 | 14 | 256911304
2016 | Civilization VI | civilization, civ 6 | 14 | 256672695
2008 | Spore |  | 20 | 5158
2018 | Marvel's Spider-Man | spider-man, spiderman | 14 | 256900369
2020 | Ghost of Tsushima |  | 32 | 257022043
2016 | Titanfall 2 |  | 14 | 256789725
2019 | Star Wars Jedi: Fallen Order | jedi fallen order | 14 | 256764626
2015 | Batman: Arkham Knight | arkham knight | 14 | 2038213
2023 | Hogwarts Legacy | hogwarts legacy l'heritage de poudlard | 14 | 256930504
2013 | The Stanley Parable | stanley parable | 14 | 2029779
1993 | Doom (1993) | doom | 20 | 257043641
1990 | The Secret of Monkey Island | monkey island | 47 | 256948820
1999 | Age of Empires II | age of empires, aoe2 | 14 | 256753456
1996 | Quake |  | 53 | 256847481
2022 | Grounded |  | 14 | 257016122
2017 | ARK: Survival Evolved | ark | 14 | 256836250
2023 | Counter-Strike 2 | counter-strike, cs, counter strike, cs2, cs go, csgo | 35 | 256970298
2016 | XCOM 2 | xcom | 14 | 256660486
2022 | Dwarf Fortress |  | 17 | 257091619
2023 | Ooblets |  | 14 | 256973751
2021 | Back 4 Blood |  | 14 | 256919551
2018 | State of Decay 2 | state of decay | 50 | 256777924
2021 | Poppy Playtime |  | 14 | 256849757
2023 | Remnant II | remnant 2, remnant | 14 | 256960118
2019 | Katana ZERO |  | 17 | 256748374
2016 | Enter the Gungeon | gungeon | 20 | 256747259
2014 | The Binding of Isaac: Rebirth | the binding of isaac, binding of isaac, isaac | 14 | 2034156
2017 | What Remains of Edith Finch | edith finch | 14 | 256683776
2021 | Life is Strange: True Colors | life is strange | 32 | 256850740
2012 | The Walking Dead | walking dead | 14 | 81627
2016 | Oxenfree |  | 14 | 256658573
2021 | Kena: Bridge of Spirits | kena | 29 | 256901146
2016 | ABZU |  | 14 | 256666154
2021 | Psychonauts 2 | psychonauts | 14 | 256843249
2020 | Crash Bandicoot 4 | crash bandicoot, crash 4 | 14 | 256910152
2018 | Spyro Reignited Trilogy | spyro | 50 | 256752581
2021 | Ratchet & Clank: Rift Apart | ratchet et clank, ratchet and clank | 14 | 256959863
2023 | Marvel's Spider-Man 2 | spider-man 2, spider-man, spiderman | 14 | 257093509
2020 | The Last of Us Part II | the last of us 2, the last of us, tlou 2 | 14 | 257082073
2023 | Star Wars Jedi: Survivor | star wars, jedi survivor | 14 | 256941959
2025 | Avowed |  | 29 | 256952393
2019 | The Outer Worlds | outer worlds | 14 | 256806023
2021 | New World |  | 35 | 257064019
2024 | Last Epoch |  | 14 | 257182181
2021 | Splitgate |  | 14 | 256906245
2018 | Insurgency: Sandstorm | insurgency | 14 | 256852612
2015 | Call of Duty: Black Ops III | call of duty, black ops 3, cod bo3, bo3 | 14 | 256672764
2020 | DOOM Eternal | doom | 47 | 256857551
2013 | Saints Row IV | saints row, saints row 4 | 29 | 256919499
2016 | The Witness | witness | 14 | 256659068
2018 | Return of the Obra Dinn | obra dinn | 14 | 256728392
2017 | Gorogoa |  | 14 | 256702749
2024 | Little Kitty, Big City |  | 20 | 257016666
2023 | Sun Haven |  | 14 | 256935032
2024 | Animal Well |  | 14 | 257005943
2024 | UFO 50 |  | 14 | 257056145
2014 | The Elder Scrolls Online | elder scrolls online, teso, eso | 53 | 256848720
2019 | Mortal Kombat 11 | mortal kombat, mk11 | 14 | 256742028
2017 | Brawlhalla |  | 14 | 257009777
2020 | Bugsnax |  | 14 | 256883893
2022 | Escape Academy |  | 47 | 256896287
2025 | Dispatch |  | 17 | 257199366
2025 | Mage Arena |  | 14 | 257157825
2014 | Banished |  | 14 | 2029783
2021 | Subnautica: Below Zero | subnautica | 14 | 256830049
2024 | 7 Days to Die | seven days to die | 53 | 257032424
1996 | Crash Bandicoot |  | 32 | 256711003
`,
  },
  {
    origin: "world",
    list: `
2017 | Hollow Knight |  | 41 | 256679401
2020 | Cyberpunk 2077 | cyberpunk | 14 | 257081132
2018 | Celeste |  | 14 | 256706951
2017 | Cuphead |  | 14 | 256705156
2010 | Mass Effect 2 | mass effect | 14 | 5518
2015 | Ori and the Blind Forest | ori | 14 | 256661627
2012 | Hotline Miami |  | 14 | 82136
2023 | Baldur's Gate 3 | baldur's gate, bg3 | 14 | 256961600
2018 | Subnautica |  | 14 | 256706800
2018 | Gris |  | 14 | 256738119
2013 | Payday 2 | payday | 14 | 256766497
2017 | Horizon Zero Dawn | horizon | 14 | 256899640
2021 | It Takes Two |  | 14 | 256827093
2019 | Control |  | 23 | 256795675
2010 | Alan Wake |  | 17 | 81422
2010 | Limbo |  | 14 | 80896
2016 | Inside |  | 14 | 256658556
2017 | Little Nightmares |  | 14 | 256683915
2016 | Human: Fall Flat | human fall flat | 14 | 257175671
2023 | Lethal Company |  | 14 | 256961309
2020 | Phasmophobia |  | 14 | 257182182
2017 | PUBG | playerunknown's battlegrounds | 14 | 257200883
2018 | Rust |  | 20 | 256684736
2015 | Cities: Skylines |  | 35 | 256785384
2020 | Factorio |  | 14 | 256796273
2013 | Papers, Please | papers please | 35 | 2028977
2022 | Vampire Survivors |  | 26 | 256911886
2022 | Tunic |  | 14 | 256863992
2019 | Metro Exodus |  | 14 | 256833673
2015 | Dying Light |  | 38 | 257022021
2018 | Frostpunk |  | 56 | 256846520
2018 | Kingdom Come: Deliverance | kingdom come | 14 | 256686725
2010 | Mafia II | mafia 2 | 14 | 5838
2012 | Euro Truck Simulator 2 | euro truck simulator | 47 | 257079603
2013 | Tomb Raider (2013) | tomb raider | 14 | 2028387
2021 | Hitman 3 |  | 14 | 257050591
2019 | Disco Elysium |  | 17 | 256827872
2014 | Goat Simulator |  | 14 | 2031563
2025 | Hollow Knight: Silksong | silksong | 14 | 256742997
2011 | Batman: Arkham City | arkham city | 14 | 81216
2019 | Untitled Goose Game |  | 14 | 256777797
2013 | Don't Starve |  | 14 | 2028889
1999 | RollerCoaster Tycoon |  | 14 | 2032519
2002 | Mafia |  | 14 | 256701735
2025 | ARC Raiders | arc raider | 14 | 257204152
2024 | Helldivers 2 | helldivers | 14 | 256994373
2025 | Schedule I | schedule 1 | 14 | 257047509
2025 | PEAK |  | 14 | 257155585
2025 | R.E.P.O. | repo | 17 | 257102296
2024 | Content Warning |  | 35 | 257012412
2023 | Lies of P |  | 14 | 256973331
2025 | Split Fiction |  | 29 | 257108061
2025 | Kingdom Come: Deliverance II | kingdom come, kcd 2, kingdom come deliverance 2 | 20 | 257078265
2023 | Dave the Diver |  | 14 | 256955037
2020 | Deep Rock Galactic | drg | 14 | 257031000
2022 | Raft |  | 14 | 256892239
2018 | The Forest |  | 14 | 256715589
2024 | Sons Of The Forest |  | 14 | 256932123
2024 | Satisfactory |  | 14 | 257053861
2018 | DayZ |  | 14 | 256790900
2017 | Escape from Tarkov | tarkov | 14 | 257196338
2019 | Hunt: Showdown 1896 | hunt showdown | 14 | 257046461
2023 | Payday 3 | payday | 14 | 256953021
2018 | Overcooked! 2 | overcooked | 14 | 256803126
2020 | Moving Out |  | 59 | 256783465
2017 | Gang Beasts |  | 14 | 257075225
2017 | Stick Fight: The Game | stick fight | 14 | 256694999
2020 | Golf With Your Friends | golf it | 17 | 257052332
2020 | Unrailed! |  | 38 | 256801370
2018 | Pummel Party |  | 14 | 256729701
2022 | PlateUp! | plateup | 17 | 256899319
2024 | Supermarket Simulator |  | 26 | 257158250
2018 | House Flipper |  | 14 | 256720507
2021 | Farming Simulator 22 | farming simulator | 14 | 256861560
2016 | Planet Coaster |  | 29 | 256674785
2019 | Planet Zoo |  | 14 | 256766382
2021 | Jurassic World Evolution 2 | jurassic world evolution, jurassic world | 14 | 256859644
2018 | Two Point Hospital |  | 14 | 256727161
2019 | Anno 1800 | anno | 14 | 256918685
2021 | Age of Empires IV | age of empires, aoe 4 | 14 | 256858859
2022 | Total War: WARHAMMER III | total war warhammer, warhammer | 14 | 256874322
2016 | Hearts of Iron IV | hearts of iron, hoi4 | 14 | 257012977
2016 | Stellaris |  | 32 | 257021701
2018 | RimWorld |  | 14 | 256731486
2019 | Oxygen Not Included |  | 14 | 256757654
2019 | They Are Billions |  | 14 | 256753058
2022 | Dorfromantik |  | 14 | 256884304
2019 | My Time at Portia |  | 14 | 256740554
2023 | Coral Island |  | 17 | 257140404
2023 | Dead Island 2 | dead island | 14 | 257052632
2022 | Dying Light 2 | dying light | 53 | 257002864
2010 | Amnesia: The Dark Descent | amnesia | 35 | 901419
2013 | Outlast |  | 29 | 2029177
2015 | SOMA |  | 14 | 256702525
2014 | Alien: Isolation | alien | 14 | 2033960
2023 | Lords of the Fallen |  | 35 | 256969357
2017 | Hellblade: Senua's Sacrifice | hellblade, senua's sacrifice | 14 | 256691711
2020 | Ghostrunner |  | 14 | 256806956
2008 | Mirror's Edge | mirrors edge | 23 | 2029872
2019 | My Friend Pedro |  | 14 | 256764790
2019 | Blasphemous |  | 14 | 256761817
2016 | Darkest Dungeon |  | 26 | 256659907
2021 | Inscryption |  | 14 | 256852985
2021 | Loop Hero |  | 14 | 256821038
2022 | Cult of the Lamb |  | 14 | 256900500
2021 | Sable |  | 50 | 256852595
2017 | A Hat in Time |  | 14 | 256691322
2020 | Sackboy: A Big Adventure | sackboy a big adventure | 14 | 256883077
2022 | Horizon Forbidden West | horizon | 29 | 257007287
2024 | Indiana Jones and the Great Circle | indiana jones | 14 | 257185004
2015 | Black Desert |  | 14 | 256982644
2024 | V Rising |  | 14 | 257010443
2024 | Core Keeper |  | 14 | 257192050
2025 | Abiotic Factor |  | 14 | 257172169
2020 | Squad |  | 14 | 257058446
2021 | Hell Let Loose |  | 14 | 257017963
2013 | War Thunder |  | 14 | 257073838
2010 | World of Tanks | wot | 14 | 257192527
2017 | Wolfenstein II: The New Colossus | wolfenstein, wolfenstein 2, the new colossus | 14 | 256698438
2010 | Metro 2033 | metro | 14 | 2034233
2023 | Atomic Heart |  | 14 | 256931819
2015 | Mad Max |  | 14 | 2038914
2015 | Just Cause 3 | just cause | 14 | 256657632
2019 | Need for Speed Heat | need for speed, nfs heat | 14 | 256823664
2014 | Assetto Corsa |  | 14 | 256704196
2015 | BeamNG.drive | beamng, beam ng | 14 | 256985226
2018 | Wreckfest |  | 14 | 256776559
2024 | EA SPORTS FC 25 | fc 25, ea fc 25, ea sports fc, fifa | 14 | 257046237
2022 | Session: Skate Sim | session | 14 | 256894393
2015 | Kerbal Space Program | ksp, kerbal | 14 | 256721665
2014 | Elite Dangerous |  | 14 | 2038136
2021 | Escape Simulator |  | 14 | 257007254
2023 | Viewfinder |  | 14 | 256937530
2014 | The Talos Principle | talos principle | 14 | 2036095
2024 | Manor Lords |  | 41 | 257018065
2023 | Against the Storm |  | 47 | 256983576
2023 | Cocoon |  | 14 | 256972490
2024 | Nine Sols |  | 41 | 257026674
2024 | Neva |  | 14 | 257065609
2017 | The Escapists 2 | the escapists | 14 | 256689565
2015 | Prison Architect |  | 20 | 256657032
2023 | Pizza Tower |  | 14 | 256918530
2024 | Stellar Blade |  | 14 | 257154206
2024 | Liar's Bar | liars bar | 26 | 257054157
2015 | Stranded Deep |  | 14 | 256853391
2018 | Conan Exiles | conan | 14 | 257064833
1996 | Tomb Raider |  | 14 | 257000645
`,
  },
  {
    origin: "jp",
    list: `
2022 | Elden Ring |  | 32 | 256845672
2011 | Dark Souls |  | 50 | 256717563
2016 | Persona 5 | persona | 14 | 256901688
2017 | NieR: Automata | nier | 14 | 256680536
2019 | Devil May Cry 5 | devil may cry, dmc | 29 | 256814530
2017 | Resident Evil 7 |  | 14 | 256665616
2016 | Final Fantasy XV | final fantasy 15 | 26 | 256710657
2023 | Final Fantasy XVI | final fantasy 16 | 47 | 257046857
2015 | Yakuza 0 |  | 26 | 256724036
2006 | Okami |  | 38 | 256696531
2009 | Bayonetta |  | 35 | 256682839
2024 | Tekken 8 |  | 17 | 256969811
2024 | Dragon's Dogma 2 |  | 14 | 257009939
2017 | Dragon Quest XI |  | 14 | 256810682
2010 | Danganronpa |  | 35 | 256660841
2005 | Phoenix Wright: Ace Attorney | ace attorney, phoenix wright | 14 | 256759767
2017 | Sonic Mania |  | 14 | 256693466
2022 | Sonic Frontiers |  | 14 | 256914493
2018 | Octopath Traveler |  | 35 | 256747854
2023 | Armored Core VI | armored core | 20 | 256967675
2021 | Tales of Arise |  | 14 | 256851045
2024 | Palworld |  | 14 | 257161157
2019 | Death Stranding |  | 14 | 256878923
1997 | Final Fantasy VII | final fantasy, ff7 | 14 | 2028802
1999 | Final Fantasy VIII | ff8 | 29 | 2030359
2000 | Final Fantasy IX | ff9 | 14 | 256662807
1996 | Metal Slug | metal slug 1 | 14 | 2039759
1999 | Shenmue |  | 14 | 256724404
2000 | Jet Set Radio |  | 17 | 82033
2001 | Ikaruga |  | 14 | 2030894
2025 | Monster Hunter Wilds | monster hunter | 14 | 257205915
2020 | Resident Evil 3 | resident evil | 44 | 256770315
2020 | Nioh 2 | nioh | 50 | 256821631
2019 | Code Vein |  | 14 | 256808460
2024 | Metaphor: ReFantazio | metaphor | 14 | 257064847
2024 | Persona 3 Reload | persona 3, persona | 44 | 256997669
2020 | Final Fantasy VII Remake | final fantasy 7 remake, final fantasy vii, final fantasy 7, ff7, final fantasy | 14 | 256878899
2021 | Scarlet Nexus |  | 23 | 256801335
2016 | Tales of Berseria | berseria | 50 | 256675911
2025 | Silent Hill f | silent hill | 26 | 257204093
2020 | Dragon Ball Z: Kakarot | dragon ball, dbz kakarot | 14 | 256773099
2016 | Naruto Shippuden: Ultimate Ninja Storm 4 | naruto, naruto storm 4, naruto ultimate ninja storm | 14 | 256660475
2023 | One Piece Odyssey | one piece | 17 | 256928630
2005 | Resident Evil 4 | re4 | 47 | 256998124
2001 | Silent Hill 2 | silent hill | 29 | 257063160
1995 | Chrono Trigger |  | 38 | 256710027
1998 | Resident Evil 2 | resident evil | 14 | 256741828
2001 | Devil May Cry |  | 14 | 256708400
`,
  },
];
