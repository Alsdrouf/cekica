import type { Origin } from "../backend/src/contract.ts";
import type { ThemeId } from "./themes.mts";

type Shows = {
  theme: ThemeId;
  origin: Origin;
  /** Une série par ligne : Réponse | variantes | affiche sur TVmaze */
  list: string;
};

type Characters = {
  theme: ThemeId;
  origin: Origin;
  /** Les mauvais choix viennent de la même série. */
  show: string;
  /** Un personnage par ligne : Réponse | variantes | photo sur TVmaze */
  list: string;
};

export const shows: readonly Shows[] = [
  {
    theme: "affiche",
    origin: "fr",
    list: `Kaamelott |  | 345/863865
Hélène et les Garçons |  | 117/293822
Premiers Baisers |  | 319/799034
Le Miel et les Abeilles |  | 491/1229987
Caméra Café |  | 294/737323
Le Bureau des légendes |  | 247/619649
Les Revenants |  | 272/680355
Versailles |  | 34/86312
Arsène Lupin | lupin | 229/573852
Les Brigades du Tigre |  | 314/785878
Belle et Sébastien |  | 395/987627
Lupin | arsene lupin | 646/1617244
Un gars, une fille | un gars une fille | 294/737452
Commissaire Moulin |  | 354/886658
Les Filles d'à côté |  | 504/1261926
Plus belle la vie | pblv | 106/266192
Joséphine, ange gardien | josephine | 296/741228
Julie Lescaut |  | 86/216508
Navarro |  | 91/229422
Scènes de ménages |  | 74/185333
Soda |  | 216/540229
H |  | 27/67709
Dix pour cent | 10 pour cent | 26/66432
Engrenages |  | 11/28898
Fais pas ci, fais pas ça |  | 68/172200
Clem |  | 48/121654
Profilage |  | 251/628519
Candice Renoir |  | 469/1172938
HPI | haut potentiel intellectuel | 310/775589
Capitaine Marleau | marleau | 412/1030352
Validé |  | 249/623604
Family Business |  | 271/677998
Au service de la France |  | 30/77123
Bref |  | 557/1392780
Un village français |  | 66/165142
Braquo |  | 22/56669
Mafiosa |  | 17/44540
Baron noir |  | 44/111660
OVNI(s) | ovni | 296/740965
Skam France | skam | 145/362721
Sous le soleil |  | 140/350127
Une famille formidable |  | 23/58404
Demain nous appartient | dna | 260/652226
Ici tout commence |  | 278/696024
Le Visiteur du futur |  | 23/59855
Platane |  | 321/803551`,
  },
  {
    theme: "affiche",
    origin: "us",
    list: `Arcane |  | 536/1340287
Game of Thrones | got, le trone de fer | 498/1245274
Stranger Things |  | 595/1489169
Friends |  | 41/104565
Breaking Bad |  | 501/1253519
Les Simpson | the simpsons, simpsons | 637/1594614
X-Files | aux frontieres du reel, the x files | 501/1253511
The Big Bang Theory | big bang theory | 173/433868
Mercredi | wednesday | 657/1643958
Narcos |  | 498/1246087
Malcolm | malcolm in the middle | 549/1373492
Les Soprano | the sopranos | 4/11341
Dexter |  | 498/1246067
The Walking Dead | walking dead | 424/1061900
Dr House | house | 357/894990
Alerte à Malibu | baywatch | 206/515174
K 2000 | k2000, knight rider | 6/15722
L'Agence tous risques | the a team | 6/17013
MacGyver |  | 237/592622
Magnum | magnum pi | 6/16309
Twin Peaks |  | 397/992910
The Mandalorian | mandalorian | 501/1253498
Desperate Housewives |  | 4/11549
Les Experts | csi | 501/1254955
Miami Vice | deux flics a miami | 357/894989
Dallas |  | 6/15927
Buffy contre les vampires | buffy | 2/7490
Charmed |  | 90/226251
Smallville |  | 79/199609
How I Met Your Mother | himym | 0/2451
La Famille Addams | the addams family | 19/49618
South Park |  | 0/935
Succession |  | 453/1134275
Westworld |  | 445/1113927
Euphoria |  | 621/1552657
Prison Break |  | 104/261034
Le Prince de Bel-Air | the fresh prince of bel air | 4/11889
Hawaï police d'État | hawaii five o | 6/16397
Mission Impossible |  | 18/46969
Zorro |  | 20/50956
Power Rangers |  | 6/15520
Lost | les disparus | 0/1389
24 heures chrono | 24 | 0/2330
Grey's Anatomy |  | 644/1611931
The Office |  | 481/1204342
Brooklyn Nine-Nine | b99 | 402/1007484
Better Call Saul |  | 501/1253515
The Boys |  | 619/1547768
Suits |  | 393/983536
Modern Family |  | 359/898320
Gossip Girl |  | 499/1247570
Vampire Diaries | the vampire diaries | 271/677698
Supernatural |  | 445/1114097
Flash | the flash | 448/1121792
Arrow |  | 143/358967
House of Cards |  | 169/424482
Orange Is the New Black | oitnb | 203/508250
True Detective |  | 490/1226764
The Last of Us |  | 563/1409008
House of the Dragon |  | 627/1568449
Fallout |  | 599/1499142
Severance |  | 548/1371406
The Bear |  | 629/1574642
Ted Lasso |  | 634/1585930
The Witcher |  | 594/1486674
Umbrella Academy |  | 529/1324589
Riverdale |  | 455/1138820
13 Reasons Why |  | 258/646815
Starsky et Hutch |  | 22/55916
La Petite Maison dans la prairie |  | 11/28827
Drôles de dames | charlie's angels | 3/9311
Ma sorcière bien-aimée | bewitched | 206/515175
Happy Days |  | 8/21115
Star Trek |  | 496/1242166
Stargate SG-1 | stargate | 1/3027
Xena | xena la guerriere | 3/9021
Urgences | er | 4/11490
Sex and the City |  | 594/1486658
Beverly Hills | beverly hills 90210 | 495/1237709
Sauvés par le gong |  | 7/17943
La Fête à la maison | full house | 7/17933
Une nounou d'enfer | the nanny | 6/17252
Walker, Texas Ranger | walker | 70/176011
Bones |  | 80/201197
Mentalist | the mentalist | 0/1239
NCIS |  | 644/1611234
Esprits criminels | criminal minds | 626/1567475
Castle |  | 13/34761
Monk |  | 4/11451
Scrubs |  | 4/11371
That '70s Show | that 70s show | 4/11921
Hannah Montana |  | 6/15391
iCarly |  | 404/1011740
Heroes |  | 0/1904
Homeland |  | 498/1245275
Mad Men |  | 2/5589
The Wire | sur ecoute | 504/1260189
Spartacus |  | 354/886339
Mr. Robot |  | 211/528026
Andor |  | 564/1411766
Loki |  | 478/1195717
WandaVision |  | 295/738028
Daredevil |  | 171/429391
Cobra Kai |  | 536/1340290
Ozark |  | 398/996611
Les Tudors |  | 6/15022
Columbo |  | 3/9270`,
  },
  {
    theme: "affiche",
    origin: "world",
    list: `La Casa de Papel | money heist | 376/940830
Peaky Blinders |  | 48/122213
Squid Game |  | 576/1440521
Sherlock |  | 171/428042
Doctor Who | dr who | 488/1220400
Downton Abbey |  | 1/4601
Dark |  | 504/1262352
Amicalement vôtre | the persuaders | 23/59438
Chapeau melon et bottes de cuir | the avengers | 543/1357959
Vikings |  | 286/715906
Chernobyl |  | 193/482599
The Crown |  | 632/1580063
Sex Education |  | 483/1209495
Black Mirror |  | 564/1411764
Misfits |  | 6/15508
Fleabag |  | 192/482341
Mr. Bean |  | 45/113952
The IT Crowd |  | 4/11405
Elite |  | 529/1324751
Inspecteur Derrick | derrick | 57/143660
Rex, chien flic | rex | 24/62355`,
  },
  {
    theme: "affichedessin",
    origin: "fr",
    list: `Les Mondes engloutis |  | 200/501533
Il était une fois... l'homme | il etait une fois l'homme | 35/89249
Totally Spies! | totally spies | 638/1596958
Code Lyoko |  | 34/87258
Il était une fois... la vie | il etait une fois la vie | 629/1572629
Inspecteur Gadget |  | 495/1239435
Les Mystérieuses Cités d'or | les cites d'or | 63/157531
Ulysse 31 |  | 67/169872
Miraculous | ladybug, miraculous ladybug | 599/1499134
Oggy et les Cafards | oggy | 417/1043665
Barbapapa |  | 80/201839
Bonne nuit les petits |  | 192/481223
Chapi Chapo |  | 437/1094216
Wakfu |  | 34/86475
Titeuf |  | 482/1207058
Les Zinzins de l'espace |  | 194/485657
Martin Mystère |  | 54/137078
Cédric |  | 482/1205381
T'choupi |  | 466/1165292
Lucky Luke |  | 216/541115
Kaeloo |  | 657/1644595
Les Aventures de Tintin | tintin | 6/16996
Babar |  | 35/89247
Zig et Sharko |  | 237/594910
Grizzy et les Lemmings |  | 174/436407
Les Kassos |  | 659/1648331
Lastman |  | 87/218301
Foot 2 Rue |  | 100/251566
Galactik Football |  | 19/49889
Les Lapins Crétins |  | 19/47976
SamSam |  | 445/1114008
Corneil et Bernie |  | 244/610616`,
  },
  {
    theme: "affichedessin",
    origin: "us",
    list: `Denver, le dernier dinosaure | denver | 33/83145
Bob l'éponge | spongebob, bob l eponge | 594/1486607
Scooby-Doo | scoubidou, scooby doo | 528/1320376
Les Tortues Ninja | tmnt, tortues ninja | 5/14755
La Bande à Picsou | ducktales, picsou | 62/156739
Phinéas et Ferb | phineas et ferb | 595/1489325
Kim Possible |  | 158/396340
X-Men |  | 305/764844
Tic et Tac, les rangers du risque | tic et tac | 22/55233
Les Maîtres de l'univers | musclor, he man | 20/50749
Avatar, le dernier maître de l'air | avatar | 79/199224
Rick et Morty | rick and morty | 626/1566363
Futurama |  | 633/1584696
Les Griffin | family guy | 659/1649480
American Dad! | american dad | 659/1649251
BoJack Horseman |  | 405/1012627
Gravity Falls | souvenirs de gravity falls | 2/6140
Les Super Nanas | powerpuff girls | 11/27896
Le Laboratoire de Dexter |  | 11/27891
Courage, le chien froussard |  | 609/1523655
Ed, Edd et Eddy |  | 24/61412
Les Razmoket | rugrats | 402/1007439
La Famille Delajungle |  | 64/162179
Hé Arnold ! | hey arnold | 24/61868
Mes parrains sont magiques |  | 402/1006095
Jimmy Neutron |  | 494/1235083
Danny Fantôme | danny phantom | 478/1195260
Ben 10 |  | 6/16288
Les Pierrafeu | the flintstones | 11/29907
Les Jetson |  | 11/29999
Batman, la série animée | batman | 80/202273
Samouraï Jack |  | 33/82695
Teen Titans |  | 6/15290
La Cour de récré | recess | 23/58538
Invincible |  | 618/1545777
Regular Show |  | 599/1498208
The Amazing Digital Circus | digital circus | 483/1207540
Beavis et Butt-Head |  | 6/16043
Adventure Time |  | 1/4898
Hazbin Hotel |  | 594/1487307`,
  },
  {
    theme: "affichedessin",
    origin: "jp",
    list: `Juliette je t'aime | maison ikkoku | 462/1156313
Princesse Sarah |  | 20/51891
Astro le petit robot | astro boy, astro | 79/197961
Pokémon |  | 630/1576025
Naruto |  | 3/9744
Naruto Shippuden | naruto | 3/9413
L'Attaque des Titans | attack on titan, snk, shingeki no kyojin | 632/1582290
Dragon Ball Z | dbz, dragon ball | 11/29190
Death Note |  | 499/1249019
One Piece |  | 504/1262497
Demon Slayer | kimetsu no yaiba | 456/1140750
Jujutsu Kaisen | jjk | 608/1521905
Fullmetal Alchemist | fma | 20/51196
My Hero Academia | mha, boku no hero academia | 599/1499141
Neon Genesis Evangelion | evangelion | 11/27792
Tokyo Ghoul |  | 604/1510953
One Punch Man |  | 598/1496471
Bleach |  | 459/1148800
Hunter x Hunter | hxh | 223/559165
Cowboy Bebop |  | 178/446548
Sailor Moon |  | 291/728726
Olive et Tom | captain tsubasa | 485/1213495
Nicky Larson | city hunter | 26/66121
Goldorak |  | 69/173229
Chainsaw Man |  | 422/1056726
Albator |  | 108/270341
Capitaine Flam |  | 85/214811
Candy | candy candy | 69/174739
Les Chevaliers du Zodiaque | saint seiya | 20/52044
Yu-Gi-Oh! | yugioh | 68/171842
Spy x Family |  | 590/1477119
Oshi no Ko |  | 608/1521297
JoJo's Bizarre Adventure | jojo | 420/1052327
Dan Da Dan | dandadan | 537/1344868
Ken le Survivant | hokuto no ken | 86/215309
Frieren |  | 479/1198409
Black Clover |  | 564/1411801
Code Geass |  | 580/1451498
Haikyu!! | haikyu | 65/164065
Fairy Tail |  | 62/156497
Sword Art Online | sao | 573/1434479
Steins;Gate | steins gate | 373/933178
Blue Lock |  | 425/1064782
Vinland Saga |  | 508/1270295
Mob Psycho 100 |  | 508/1270187
Food Wars | shokugeki no soma | 256/640797
Soul Eater |  | 26/65118
Fate/Zero | fate zero | 398/996211
Re:Zero | re zero | 49/122624
Kill la Kill |  | 504/1262339
Gurren Lagann |  | 510/1275622
Inazuma Eleven |  | 57/143241
Beyblade |  | 253/634524
Digimon | digimon adventure | 8/21271
Détective Conan | conan | 646/1616242
Ranma ½ | ranma, ranma 1/2 | 11/28765
Slam Dunk |  | 20/50928
GTO | great teacher onizuka | 41/104546
Dr. Stone |  | 620/1550756
The Promised Neverland |  | 177/444843
Solo Leveling |  | 497/1244908
Kaiju No. 8 | kaiju n8 | 508/1271203
Dragon Ball |  | 436/1091415
Dragon Ball Super | dbs | 498/1247253
Akame ga Kill! | akame ga kill | 614/1535081
Overlord |  | 561/1403815
Black Butler |  | 644/1612163
Violet Evergarden |  | 504/1261954
Kaguya-sama: Love Is War | kaguya sama | 546/1366576
Sakura, chasseuse de cartes | cardcaptor sakura | 28/70118
Doraemon |  | 403/1007659
Heidi |  | 150/375655
Lady Oscar |  | 20/51901
Cat's Eyes | cat's eye, signe cat's eyes | 11/27795
Jeanne et Serge |  | 236/590049
Cobra |  | 254/635125
Shaman King |  | 404/1011777
Berserk |  | 396/991619
Hellsing |  | 178/446544
Trigun |  | 20/51222
Samurai Champloo |  | 21/53672
Maya l'abeille |  | 118/297150
Assassination Classroom |  | 632/1581272`,
  },
  {
    theme: "affichedessin",
    origin: "world",
    list: `Marsupilami |  | 62/156943
Les Schtroumpfs | the smurfs | 20/52251
Pat' Patrouille | paw patrol, la pat patrouille | 6/15988
Peppa Pig |  | 569/1423757
Shaun le mouton |  | 594/1486166
Pingu |  | 25/63991
Teletubbies | les teletubbies | 26/67264
Bluey |  | 512/1281879
Thomas et ses amis |  | 24/61753
Caillou |  | 40/101272
Franklin |  | 59/149564`,
  },
];

export const characters: readonly Characters[] = [
  {
    theme: "perso",
    origin: "fr",
    show: "Kaamelott",
    list: `Arthur | roi arthur | 26/66288
Léodagan |  | 26/66289
Perceval |  | 26/66291
Guenièvre |  | 26/66293
Lancelot |  | 26/66290
Karadoc |  | 26/66299
Bohort |  | 26/66300
Père Blaise |  | 26/66292
Séli |  | 26/66294
Merlin |  | 26/66302
Yvain |  | 26/66304
Élias de Kelliwic'h | elias | 26/66298
Méléagant |  | 26/66303
Guethenoc |  | 26/66296`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Scènes de ménages",
    list: `Liliane |  | 74/185334
José |  | 74/185335
Huguette |  | 74/185343
Raymond |  | 74/185342`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Fais pas ci, fais pas ça",
    list: `Fabienne Lepic |  | 68/172201
Renaud Lepic |  | 68/172202
Denis Bouley |  | 68/172203
Valérie Bouley |  | 68/172204`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Le Bureau des légendes",
    list: `Guillaume Debailly | malotru | 23/59426`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Lupin",
    list: `Assane Diop |  | 478/1195714`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "H",
    list: `Aymé |  | 27/67714
Sabri |  | 27/67713
Jamel |  | 27/67715`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Dix pour cent",
    list: `Andréa Martel |  | 26/66434
Mathias Barneville |  | 26/66435`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Engrenages",
    list: `Laure Berthaud |  | 11/28899
Joséphine Karlsson |  | 11/28901`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Le Visiteur du futur",
    list: `Le Visiteur |  | 23/59857
Henry Castafolte | castafolte | 23/59858`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Candice Renoir",
    list: `Candice Renoir |  | 226/566110`,
  },
  {
    theme: "perso",
    origin: "fr",
    show: "Navarro",
    list: `Commissaire Navarro | navarro | 91/229423`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Game of Thrones",
    list: `Tyrion Lannister | tyrion | 607/1519071
Jon Snow |  | 63/158800
Cersei Lannister | cersei | 607/1519051
Daenerys Targaryen | daenerys, khaleesi | 567/1418483
Sansa Stark | sansa | 607/1519103
Arya Stark | arya | 607/1519122
Jaime Lannister | jaime | 64/162190
Theon Greyjoy | theon | 607/1519209
Brienne de Torth | brienne | 0/593
Joffrey Baratheon | joffrey | 607/1519063
Ned Stark | eddard stark, ned | 607/1519217
Jorah Mormont | jorah | 0/1457
Samwell Tarly | sam, samwell | 0/591
Varys |  | 0/596
Littlefinger | petyr baelish | 607/1519223
Bran Stark | bran | 63/158816
Le Limier | sandor clegane, the hound | 63/158819
Bronn |  | 0/592
Tormund | tormund giantsbane | 1/3169
Melisandre |  | 607/1519030
Tywin Lannister | tywin | 0/602
Margaery Tyrell | margaery | 211/529552
Missandei |  | 0/611`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Stranger Things",
    list: `Mike Wheeler | mike | 602/1506088
Dustin Henderson | dustin | 602/1506079
Jim Hopper | hopper | 602/1506096
Steve Harrington | steve | 602/1506068
Eleven | onze, 11 | 602/1506071
Will Byers | will | 602/1506058
Max Mayfield | max | 604/1512324
Joyce Byers | joyce | 602/1506062
Lucas Sinclair | lucas | 602/1506089
Nancy Wheeler | nancy | 602/1506076
Jonathan Byers | jonathan | 602/1506084
Robin Buckley | robin | 410/1025596
Vecna | henry creel | 413/1032505
Billy Hargrove | billy | 132/332011`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Friends",
    list: `Rachel Green | rachel | 3/7875
Monica Geller | monica | 3/7879
Phoebe Buffay | phoebe | 3/7876
Joey Tribbiani | joey | 3/7877
Chandler Bing | chandler | 3/7878
Ross Geller | ross | 3/7880`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Breaking Bad",
    list: `Walter White | heisenberg | 0/2404
Jesse Pinkman | jesse | 0/2408
Saul Goodman | saul | 0/2403
Hank Schrader | hank | 0/2407
Gus Fring | gustavo fring, gus | 0/2402
Skyler White | skyler | 0/2409
Mike Ehrmantraut | mike | 0/2401`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "X-Files",
    list: `Dana Scully | scully | 37/94053
Fox Mulder | mulder | 37/94052`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Big Bang Theory",
    list: `Leonard Hofstadter | leonard | 175/439562
Sheldon Cooper | sheldon | 175/439561
Howard Wolowitz | howard | 175/439567
Raj Koothrappali | raj | 175/439564
Penny |  | 175/439563
Amy Farrah Fowler | amy | 175/439565
Bernadette |  | 175/439566`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Mercredi",
    list: `Mercredi Addams | mercredi, wednesday | 432/1082139
Enid Sinclair | enid | 440/1100599
La Chose | the thing | 432/1082158`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Narcos",
    list: `Pablo Escobar | escobar | 126/315894
Javier Peña | pena | 16/41386`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Malcolm",
    list: `Hal |  | 4/11769
Reese |  | 4/11766
Dewey |  | 4/11765
Malcolm |  | 4/11764
Lois |  | 4/11767
Francis |  | 4/11768`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Les Soprano",
    list: `Tony Soprano |  | 4/11342
Carmela Soprano | carmela | 4/11343`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Dexter",
    list: `Dexter Morgan | dexter | 0/2226
Debra Morgan | debra | 0/2227`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Walking Dead",
    list: `Daryl Dixon | daryl | 166/417474
Rick Grimes | rick | 166/417473
Michonne |  | 166/417476
Negan |  | 81/204644
Glenn Rhee | glenn | 44/111991
Carl Grimes | carl | 44/111990
Maggie Greene | maggie | 166/417475
Carol Peletier | carol | 166/417477`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Dr House",
    list: `Dr House | gregory house | 0/1348
James Wilson | wilson | 0/1349
Lisa Cuddy | cuddy | 0/1352`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "K 2000",
    list: `Michael Knight |  | 6/15723`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "L'Agence tous risques",
    list: `Hannibal Smith | hannibal | 6/17014
Barracuda | baracus, mister t | 58/147359
Futé | faceman, face | 6/17015
Looping | murdock | 6/17016`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Twin Peaks",
    list: `Dale Cooper |  | 378/945612
Audrey Horne |  | 0/2163
Laura Palmer |  | 30/75458`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Mandalorian",
    list: `Le Mandalorien | mando, mandalorian, din djarin | 450/1127373
Bo-Katan |  | 450/1127372`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Desperate Housewives",
    list: `Susan Mayer | susan | 4/11551
Lynette Scavo | lynette | 4/11550
Bree Van de Kamp | bree | 4/11554
Gabrielle Solis | gabrielle, gaby | 4/11552`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Les Experts",
    list: `Gil Grissom | grissom | 0/1487
Catherine Willows |  | 0/888`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Miami Vice",
    list: `Sonny Crockett | crockett | 6/15256
Ricardo Tubbs | tubbs | 6/15259`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Dallas",
    list: `J.R. Ewing | jr, j r ewing | 22/55574
Bobby Ewing | bobby | 44/110192
Sue Ellen Ewing | sue ellen | 156/390101`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Buffy contre les vampires",
    list: `Buffy Summers | buffy | 567/1418508
Willow Rosenberg | willow | 2/7493
Rupert Giles | giles | 594/1485773
Spike |  | 570/1425362
Angel |  | 594/1485790
Alex Harris | xander, alex | 2/7492`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Charmed",
    list: `Piper Halliwell | piper | 4/10856
Phoebe Halliwell | phoebe | 4/10855
Prue Halliwell | prue | 4/10858
Paige Matthews | paige | 4/10857`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Smallville",
    list: `Clark Kent | superman | 3/8997
Lex Luthor |  | 3/9008
Lana Lang |  | 3/9011`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "How I Met Your Mother",
    list: `Ted Mosby | ted | 0/2452
Marshall Eriksen | marshall | 0/2455
Robin Scherbatsky | robin | 0/2456
Barney Stinson | barney | 0/2453
Lily Aldrin | lily | 0/2454`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "La Famille Addams",
    list: `Gomez Addams | gomez | 19/49619
Morticia Addams | morticia | 19/49620
Max | lurch | 19/49626
Oncle Fétide | fester, fetide | 19/49621
Cousin Machin | itt | 19/49625`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Succession",
    list: `Kendall Roy | kendall | 158/397192
Logan Roy | logan | 158/397191
Roman Roy | roman | 158/397194
Shiv Roy | siobhan, shiv | 158/397193`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Westworld",
    list: `Dolores Abernathy | dolores | 73/184643
L'Homme en noir | man in black | 78/196648`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Euphoria",
    list: `Rue Bennett | rue | 203/509026
Jules Vaughn | jules | 203/509035
Maddy Perez | maddy | 203/509030
Nate Jacobs | nate | 203/509031
Cassie Howard | cassie | 203/509037`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Prison Break",
    list: `Michael Scofield | scofield | 4/11419
Lincoln Burrows | linc, burrows | 4/11420
T-Bag | theodore bagwell, tbag | 4/11429
Fernando Sucre | sucre | 4/11433
Sara Tancredi | sara | 4/11421`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Le Prince de Bel-Air",
    list: `Will Smith | will | 4/11890
Carlton Banks | carlton | 95/238205
Oncle Phil | philip banks, phil | 95/238202
Hilary Banks | hilary | 95/238208
Geoffrey |  | 4/11893`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Peaky Blinders",
    list: `Tommy Shelby | thomas shelby, tommy | 135/337778
Arthur Shelby | arthur | 135/337769
Polly Gray | polly | 135/337777`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Squid Game",
    list: `Seong Gi-hun | gi hun, 456, sung gi hun | 572/1431002
Front Man |  | 572/1431004`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Sherlock",
    list: `Sherlock Holmes | sherlock | 91/228015
Dr Watson | john watson, watson | 91/228016`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Doctor Who",
    list: `Le 10e Docteur | david tennant | 1/3183
Le 11e Docteur | matt smith | 14/36499
Rose Tyler |  | 1/3190
Le 12e Docteur | peter capaldi | 107/268354
Amy Pond | amy | 1/3186
Clara Oswald | clara | 1/3185
Martha Jones | martha | 1/3189
River Song |  | 139/349807
Donna Noble | donna | 1/3187`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Chapeau melon et bottes de cuir",
    list: `John Steed | steed | 543/1357944
Emma Peel |  | 543/1357945`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Alerte à Malibu",
    list: `Mitch Buchannon | mitch | 6/17082
C.J. Parker | cj, cj parker | 6/17085`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "MacGyver",
    list: `MacGyver |  | 287/717816`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Magnum",
    list: `Thomas Magnum | magnum | 6/16310
Higgins | jonathan higgins | 6/16311`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Zorro",
    list: `Zorro |  | 20/50964
Sergent Garcia | garcia | 20/50969
Bernardo |  | 20/50967`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Lost",
    list: `Jack Shephard | jack | 0/1390
Kate Austen | kate | 0/1392
Hurley | hugo reyes | 0/1397
Sawyer | james ford | 0/1396
John Locke | locke | 0/1391
Sayid Jarrah | sayid | 0/1393`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "24 heures chrono",
    list: `Jack Bauer |  | 86/216875
Chloe O'Brian | chloe | 86/216876
David Palmer |  | 86/216890`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Grey's Anatomy",
    list: `Meredith Grey | meredith | 0/1314
Derek Shepherd | derek | 0/1322
Cristina Yang | cristina | 1/3522
Miranda Bailey | bailey | 143/357611
Alex Karev | karev | 143/357610`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Office",
    list: `Dwight Schrute | dwight | 4/11326
Jim Halpert | jim | 4/11324
Pam Beesly | pam | 4/11325
Michael Scott |  | 4/11323`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Brooklyn Nine-Nine",
    list: `Jake Peralta | peralta, jake | 253/633728
Raymond Holt | holt | 253/633727
Rosa Diaz | rosa | 253/633730
Amy Santiago | amy | 253/633733
Terry Jeffords | terry | 253/633734
Gina Linetti | gina | 0/1720
Charles Boyle | boyle | 253/633729`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Better Call Saul",
    list: `Kim Wexler | kim | 45/113923`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Boys",
    list: `Billy Butcher | butcher | 526/1315508
Le Protecteur | homelander, protecteur | 526/1315514
Stella | starlight, annie | 526/1315516
Hughie Campbell | hughie | 526/1315510`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Suits",
    list: `Harvey Specter | harvey | 161/404014
Mike Ross |  | 0/2433
Donna Paulsen | donna | 161/404015
Louis Litt | louis | 161/404013`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Modern Family",
    list: `Phil Dunphy | phil | 151/379464
Gloria Pritchett | gloria | 151/379463
Cameron Tucker | cameron | 151/379467
Mitchell Pritchett | mitchell | 151/379468`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Gossip Girl",
    list: `Serena van der Woodsen | serena | 84/210391
Blair Waldorf | blair | 4/11755
Chuck Bass | chuck | 4/11757
Dan Humphrey | dan | 4/11758`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Vampire Diaries",
    list: `Stefan Salvatore | stefan | 570/1425603
Damon Salvatore | damon | 0/465
Elena Gilbert | elena | 0/1494`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Supernatural",
    list: `Sam Winchester | sam | 0/210
Dean Winchester | dean | 0/209
Castiel |  | 19/49796`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Flash",
    list: `Barry Allen | flash | 95/239388`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Arrow",
    list: `Oliver Queen | arrow | 0/44`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "House of Cards",
    list: `Frank Underwood | underwood | 114/286141
Claire Underwood |  | 114/286142`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Orange Is the New Black",
    list: `Piper Chapman | piper | 0/2415
Crazy Eyes | suzanne | 0/2427
Red |  | 0/2430`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "True Detective",
    list: `Rust Cohle | rustin cohle | 0/1586`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Last of Us",
    list: `Ellie | ellie williams | 564/1412483
Joel | joel miller | 564/1412482`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "House of the Dragon",
    list: `Daemon Targaryen | daemon | 626/1565190
Rhaenyra Targaryen | rhaenyra | 626/1565189
Alicent Hightower | alicent | 626/1565193`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Fallout",
    list: `La Goule | the ghoul, ghoul, cooper howard | 583/1459143
Lucy MacLean | lucy | 514/1285180`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Severance",
    list: `Mark Scout | mark | 407/1018894
Helly R. | helly | 628/1570381`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Bear",
    list: `Carmy Berzatto | carmy | 413/1034302`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Ted Lasso",
    list: `Ted Lasso |  | 276/690411
Roy Kent |  | 276/690416`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "The Witcher",
    list: `Geralt de Riv | geralt | 218/545468
Yennefer |  | 218/545470
Ciri | cirilla | 473/1183383
Jaskier |  | 232/581424`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Riverdale",
    list: `Betty Cooper | betty | 173/432534
Veronica Lodge | veronica | 173/432536
Jughead Jones | jughead | 173/432535
Archie Andrews | archie | 173/432532
Cheryl Blossom | cheryl | 173/432531`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Starsky et Hutch",
    list: `Starsky |  | 22/55917
Hutch |  | 22/55918
Huggy les bons tuyaux | huggy | 22/55919`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "La Petite Maison dans la prairie",
    list: `Laura Ingalls |  | 11/28832
Charles Ingalls |  | 11/28828
Nellie Oleson |  | 139/347604`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Ma sorcière bien-aimée",
    list: `Samantha Stephens | samantha | 620/1551844`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Happy Days",
    list: `Fonzie | fonzarelli | 8/21117`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Star Trek",
    list: `Spock | mr spock | 430/1075002
Capitaine Kirk | kirk, james kirk | 430/1075001`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Stargate SG-1",
    list: `Teal'c |  | 1/3032
Daniel Jackson |  | 1/3029
Jack O'Neill |  | 1/3028
Samantha Carter |  | 1/3030`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Xena",
    list: `Xena |  | 28/71442
Gabrielle |  | 3/9023`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Urgences",
    list: `Doug Ross |  | 4/11495
John Carter |  | 4/11503`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Sex and the City",
    list: `Carrie Bradshaw | carrie | 107/269787
Samantha Jones | samantha | 107/269788
Charlotte York | charlotte | 107/269790
Miranda Hobbes | miranda | 107/269791`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Beverly Hills",
    list: `Brandon Walsh | brandon | 6/15699
Brenda Walsh | brenda | 6/15700
Dylan McKay | dylan | 112/281456
Kelly Taylor | kelly | 112/281440
Steve Sanders |  | 112/281442`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Sauvés par le gong",
    list: `Zack Morris | zack | 7/17944
Screech Powers | screech | 7/17948
A.C. Slater | slater | 142/355515
Kelly Kapowski |  | 7/17945`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "La Fête à la maison",
    list: `Jesse Katsopolis | jesse | 40/101876
Michelle Tanner | michelle | 40/101875
Danny Tanner | danny | 40/101877`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Une nounou d'enfer",
    list: `Fran Fine | fran | 148/370317
Niles |  | 35/89941
Maxwell Sheffield |  | 35/89944`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Walker, Texas Ranger",
    list: `Cordell Walker | walker | 3/9278
Trivette |  | 418/1046741`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Bones",
    list: `Temperance Brennan | bones, brennan | 0/1168
Seeley Booth | booth | 0/1171`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Mentalist",
    list: `Patrick Jane |  | 182/455785
Teresa Lisbon | lisbon | 182/455786`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "NCIS",
    list: `Leroy Jethro Gibbs | gibbs | 365/914732
Abby Sciuto | abby | 85/214320
Tony DiNozzo | dinozzo | 85/214324
Timothy McGee | mcgee | 534/1337141
Ziva David | ziva | 89/223819
Ducky | docteur mallard | 191/478054`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Esprits criminels",
    list: `Penelope Garcia | garcia | 140/350224
Spencer Reid | reid | 77/192641
Derek Morgan | morgan | 0/572`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Castle",
    list: `Richard Castle | castle | 36/90302
Kate Beckett | beckett | 36/90308`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Monk",
    list: `Adrian Monk | monk | 4/11452`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Scrubs",
    list: `J.D. | jd, john dorian | 4/11372
Turk |  | 4/11373
Dr Cox | perry cox | 4/11376
Le concierge | janitor | 4/11377
Elliot Reid | elliot | 4/11374`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "That '70s Show",
    list: `Fez |  | 4/11929
Kelso |  | 4/11933
Jackie |  | 4/11922
Eric Forman |  | 4/11923
Hyde |  | 158/397086`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Hannah Montana",
    list: `Hannah Montana | miley stewart | 6/15392`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "iCarly",
    list: `Carly Shay | carly | 463/1158721
Sam Puckett | sam | 463/1158724
Freddie Benson | freddie | 463/1158722`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Heroes",
    list: `Hiro Nakamura | hiro | 94/235928
Sylar |  | 94/235922
Claire Bennet | claire | 94/235930`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Homeland",
    list: `Carrie Mathison |  | 0/94
Nicholas Brody | brody | 0/95`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Mad Men",
    list: `Don Draper |  | 2/5590
Peggy Olson |  | 2/5592
Roger Sterling |  | 2/5595`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Mr. Robot",
    list: `Elliot Alderson | elliot | 214/537262`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Andor",
    list: `Cassian Andor | andor | 568/1421865`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Loki",
    list: `Sylvie |  | 332/831013
Mobius |  | 321/804325`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "WandaVision",
    list: `Agatha Harkness | agatha | 292/732148`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Daredevil",
    list: `Daredevil | matt murdock | 10/25062
Le Caïd | wilson fisk, kingpin | 10/25063
Punisher | frank castle | 49/122932`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Cobra Kai",
    list: `Daniel LaRusso |  | 525/1313586
Johnny Lawrence |  | 525/1313587`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Ozark",
    list: `Ruth Langmore |  | 274/686044
Marty Byrde |  | 389/973442`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "La Casa de Papel",
    list: `Denver |  | 380/951059`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Vikings",
    list: `Ragnar Lothbrok | ragnar | 0/252
Lagertha |  | 0/253
Floki |  | 45/112898
Ivar le Désossé | ivar | 54/136547
Björn Côtes-de-Fer | bjorn | 0/255
Rollo |  | 8/22031`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "The Crown",
    list: `Elizabeth II | la reine | 83/208640
Lady Di | princesse diana, diana | 284/712099`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Sex Education",
    list: `Otis Milburn | otis | 227/569611`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Skins",
    list: `Effy Stonem | effy | 4/11518
Tony Stonem |  | 4/11519
Cook |  | 4/11532`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Misfits",
    list: `Nathan Young | nathan | 65/163673`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "The IT Crowd",
    list: `Maurice Moss | moss | 4/11408
Roy |  | 4/11406
Jen |  | 4/11407`,
  },
  {
    theme: "perso",
    origin: "world",
    show: "Inspecteur Derrick",
    list: `Derrick | stephan derrick | 57/143661`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Arcane",
    list: `Jinx |  | 549/1374574
Vi |  | 549/1374575
Caitlyn |  | 549/1374576
Jayce |  | 549/1374577
Viktor |  | 549/1374578
Silco |  | 549/1374584
Ekko |  | 549/1374581`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "Les Simpson",
    list: `Homer Simpson | homer | 0/2107
Marge Simpson | marge | 497/1243770
Lisa Simpson | lisa | 497/1243772
Bart Simpson | bart | 0/2193
Moe Szyslak | moe | 0/2118
M. Burns | burns, monsieur burns, mr burns | 497/1243773
Clancy Wiggum | wiggum | 0/2200
Principal Skinner | skinner | 0/2194
Ned Flanders | flanders | 497/1243778
Krusty le Clown | krusty | 0/2201
Apu |  | 0/2186
Nelson |  | 497/1243777
Barney Gumble |  | 497/1243782
Smithers |  | 0/2111
Grand-père Simpson | abraham simpson, abe, papy simpson | 497/1243779
Maggie Simpson | maggie | 497/1243780
Ralph Wiggum | ralph | 497/1243784
Dr Hibbert | hibbert | 497/1243785
Willie le jardinier | willie | 497/1243786
Le maire Quimby | quimby | 0/2192
Le vendeur de BD | comic book guy | 497/1243794
Lenny | lenny leonard | 0/2176
Carl | carl carlson | 497/1243774
Otto | otto mann | 497/1243796`,
  },
  {
    theme: "perso",
    origin: "us",
    show: "South Park",
    list: `Eric Cartman | cartman | 21/54631
Stan Marsh | stan | 402/1006725
Kyle Broflovski | kyle | 0/1060
Kenny McCormick | kenny | 0/1061
Butters |  | 90/227355
Randy Marsh | randy | 402/1006705
M. Mackey | mackey | 90/227348
M. Garrison | garrison | 402/1006706`,
  },
  {
    theme: "persodessin",
    origin: "fr",
    show: "Totally Spies!",
    list: `Sam |  | 25/64236
Clover |  | 25/64237
Alex |  | 25/64238
Jerry |  | 25/64235
Mandy |  | 25/64239`,
  },
  {
    theme: "persodessin",
    origin: "fr",
    show: "Miraculous",
    list: `Ladybug | marinette | 535/1338734
Adrien Agreste | chat noir, adrien | 437/1093350`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Bob l'éponge",
    list: `Bob l'éponge | bob, spongebob | 485/1212605
Carlo Tentacule | carlo, squidward | 96/240250
Patrick Étoile | patrick | 96/240249
Capitaine Krabs | krabs, eugene krabs | 96/240253
Gary |  | 96/240248
Sandy Écureuil | sandy | 96/240252
Plankton |  | 583/1458007`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Les Tortues Ninja",
    list: `Michelangelo | mikey | 96/240959
Maître Splinter | splinter | 96/240582
Leonardo |  | 96/240942
Donatello |  | 96/240957
Raphael |  | 96/240585
April O'Neil | april | 96/240940
Karai |  | 96/242020`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Phinéas et Ferb",
    list: `Ferb |  | 462/1155551
Doofenshmirtz | docteur doofenshmirtz | 462/1155323
Perry l'ornithorynque | perry | 462/1155549
Phinéas |  | 357/894526
Candice Flynn | candice, candace | 462/1155322`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Kim Possible",
    list: `Kim Possible | kim | 52/131059
Robin Trépide | ron, ron stoppable, robin | 52/131061
Rufus |  | 52/131062`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Les Maîtres de l'univers",
    list: `Musclor | he-man, prince adam | 328/820084
Skeletor |  | 535/1339944
Teela |  | 603/1507933
Orko | gorpo | 535/1339566`,
  },
  {
    theme: "persodessin",
    origin: "world",
    show: "Les Schtroumpfs",
    list: `Grand Schtroumpf | papa schtroumpf | 359/897910
Gargamel |  | 359/897916
Schtroumpfette |  | 359/897888`,
  },
  {
    theme: "persodessin",
    origin: "world",
    show: "Pat' Patrouille",
    list: `Marcus | marshall | 96/240238
Chase |  | 96/240235
Ruben | rubble | 96/240242
Stella | skye | 96/240236
Ryder |  | 96/240237
Rocky |  | 96/240234
Zuma |  | 96/240243`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "X-Men",
    list: `Wolverine | logan, serval | 287/718717
Professeur Xavier | professeur x, charles xavier | 287/718719
Cyclope |  | 287/718722
Jubilé |  | 287/718716
Tornade | storm | 287/718715
Malicia | rogue | 287/718721
Le Fauve | beast, fauve | 287/718720
Gambit |  | 287/718714`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Avatar, le dernier maître de l'air",
    list: `Aang |  | 541/1354308
Katara |  | 541/1354309
Sokka |  | 96/241921
Zuko |  | 541/1354311
Iroh | oncle iroh | 96/241924
Toph |  | 96/241922
Appa |  | 96/241930
Azula |  | 96/241912`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Rick et Morty",
    list: `Rick Sanchez | rick | 105/262781
Morty Smith | morty | 105/262782
Summer Smith | summer | 427/1069321
Jerry Smith | jerry | 427/1069308
Beth Smith | beth | 105/262783`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Futurama",
    list: `Fry |  | 482/1206192
Bender |  | 482/1206191
Leela |  | 482/1206195
Professeur Farnsworth | professeur | 482/1206194
Zoidberg |  | 482/1206196
Hermès | hermes conrad | 482/1206199
Amy |  | 482/1206193`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Les Griffin",
    list: `Peter Griffin | peter | 34/86852
Meg Griffin | meg | 34/86859
Lois Griffin | lois | 53/133961
Stewie Griffin | stewie | 34/86855
Brian Griffin | brian | 34/86856
Quagmire | glenn quagmire | 409/1024699
Chris Griffin | chris | 34/86860`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "American Dad!",
    list: `Stan Smith | stan | 50/126932
Roger |  | 41/103303
Klaus |  | 50/126924
Francine Smith | francine | 50/126933
Steve Smith | steve | 50/126931`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "BoJack Horseman",
    list: `BoJack Horseman | bojack | 59/149097
Todd |  | 59/149099
Princess Carolyn |  | 59/149100
Mr. Peanutbutter | mister peanutbutter | 59/149096`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Gravity Falls",
    list: `Dipper Pines | dipper | 15/37870
Mabel Pines | mabel | 15/37868
Oncle Stan | grunkle stan, stan | 15/37872
Mousse | soos | 15/37869
Wendy |  | 15/37871`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Courage, le chien froussard",
    list: `Muriel |  | 576/1441175`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Ed, Edd et Eddy",
    list: `Ed |  | 562/1405650
Double D | edd, double d | 562/1405652
Eddy |  | 562/1405654`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Les Razmoket",
    list: `Tommy Cornichon | tommy, tommy pickles, casse-bonbon | 72/181305
Angelica Cornichon | angelica | 72/181297
La Binocle | chuckie | 72/181306`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "La Famille Delajungle",
    list: `Éliza Delajungle | eliza | 591/1478331
Darwin |  | 591/1478335
Donnie | donny | 591/1478334
Nigel Delajungle | nigel | 591/1478330`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Mes parrains sont magiques",
    list: `Timmy Turner | timmy | 96/241904
Cosmo |  | 96/241905
Wanda |  | 96/241908
Vicky |  | 402/1006097
M. Crocker | crocker | 533/1334266`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Jimmy Neutron",
    list: `Jimmy Neutron | jimmy | 86/215410
Sheen Estevez | sheen | 86/215414
Carl Wheezer | carl | 86/215404
Goddard |  | 86/215415`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Les Pierrafeu",
    list: `Fred Pierrafeu | fred, fred flintstone | 33/84767
Wilma Pierrafeu | wilma, wilma flintstone | 33/84769
Barney Laroche | barney | 33/84764
Betty Laroche | betty | 33/84765
Dino |  | 33/84762
Bamm-Bamm |  | 33/84766`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Les Jetson",
    list: `George Jetson | george | 522/1307476
Jane Jetson | jane | 522/1307473
Judy Jetson | judy | 522/1307472
Rosie |  | 520/1301047`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Batman, la série animée",
    list: `Batman |  | 298/745544
Alfred |  | 298/745549
Robin |  | 298/745557
Le Joker | joker | 298/745555
Harley Quinn |  | 310/775794
Commissaire Gordon | gordon | 298/745545`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Samouraï Jack",
    list: `Samouraï Jack | jack | 97/243407`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Teen Titans",
    list: `Beast Boy |  | 394/985974
Starfire |  | 562/1407241
Cyborg |  | 562/1407242
Raven |  | 562/1407244
Robin |  | 562/1407243`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "La Cour de récré",
    list: `Vince |  | 86/215577
Mikey |  | 86/215580
Gretchen |  | 86/215576
Spinelli |  | 86/215574
T.J. | tj | 86/215575
Gus |  | 86/215579`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Invincible",
    list: `Invincible | mark grayson | 301/753505
Omni-Man | nolan grayson, omniman | 301/753506`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Regular Show",
    list: `Mordecai |  | 95/237939
Rigby |  | 95/237943
Benson |  | 95/237947
Pops |  | 95/237941
Skips |  | 95/237948`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "The Amazing Digital Circus",
    list: `Pomni |  | 566/1415906
Caine |  | 566/1415907
Jax |  | 566/1415908
Kinger |  | 566/1415909
Ragatha |  | 566/1415910
Gangle |  | 566/1415911
Zooble |  | 566/1415912`,
  },
  {
    theme: "persodessin",
    origin: "world",
    show: "Peppa Pig",
    list: `Peppa | peppa pig | 507/1269672
George | george pig | 507/1269674
Papa Pig |  | 507/1269675
Maman Pig |  | 507/1269673`,
  },
  {
    theme: "persodessin",
    origin: "world",
    show: "Teletubbies",
    list: `Tinky Winky |  | 30/75003
Dipsy |  | 30/75008
Laa-Laa | laa laa | 30/75005
Po |  | 30/75007`,
  },
  {
    theme: "persodessin",
    origin: "world",
    show: "Bluey",
    list: `Bandit |  | 506/1266377
Chilli |  | 506/1266376`,
  },
  {
    theme: "persodessin",
    origin: "fr",
    show: "Les Aventures de Tintin",
    list: `Tintin |  | 48/120448
Milou |  | 45/112992
Capitaine Haddock | haddock | 159/399382
Professeur Tournesol | tournesol | 159/399387
La Castafiore | bianca castafiore | 46/117168
Dupond et Dupont | dupont, dupond | 159/399389`,
  },
  {
    theme: "persodessin",
    origin: "world",
    show: "Franklin",
    list: `Franklin |  | 389/973260`,
  },
  {
    theme: "persodessin",
    origin: "fr",
    show: "Grizzy et les Lemmings",
    list: `Grizzy |  | 523/1307730`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Juliette je t'aime",
    list: `Juliette Rosier | juliette, kyoko | 69/173063
Hugo | godai | 69/173056`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Pokémon",
    list: `Sacha | ash | 562/1405009
Pikachu |  | 562/1405010
Ondine | misty | 575/1439985
Pierre | brock | 630/1576033
Professeur Chen | chen | 576/1440172
Jessie |  | 630/1576039
James |  | 630/1576040
Miaouss |  | 630/1576041`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Naruto",
    list: `Naruto Uzumaki | naruto | 352/882219
Sakura Haruno | sakura | 352/882221
Sasuke Uchiha | sasuke | 352/882224
Kakashi Hatake | kakashi | 352/882236`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Naruto Shippuden",
    list: `Tsunade |  | 610/1526234
Shikamaru Nara | shikamaru | 610/1526210
Itachi Uchiha | itachi | 610/1526223
Gaara |  | 610/1526235
Hinata Hyuga | hinata | 610/1526216
Gaï Maito | gai | 610/1526220
Rock Lee |  | 610/1526213
Orochimaru |  | 610/1526221
Obito Uchiha | tobi, obito, madara | 610/1526231
Sai |  | 610/1526219
Kabuto | kabuto yakushi | 610/1526222
Neji Hyuga | neji | 610/1526215
Minato Namikaze | minato | 610/1526229
Killer Bee |  | 610/1526228
Kiba Inuzuka | kiba | 610/1526217
Choji Akimichi | choji | 610/1526211
Ino Yamanaka | ino | 610/1526212
Tenten |  | 610/1526214
Hiruzen Sarutobi | hiruzen, sarutobi | 610/1526230
Shino Aburame | shino | 610/1526218`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "L'Attaque des Titans",
    list: `Mikasa Ackerman | mikasa | 527/1319658
Eren Jäger | eren | 527/1319656
Armin Arlert | armin | 527/1319659`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Dragon Ball Z",
    list: `Son Gohan | gohan, sangohan | 566/1416973
Son Goku | goku, sangoku | 569/1423044
Krilin |  | 569/1423156
Vegeta |  | 569/1423112
Piccolo |  | 566/1416988
Bulma |  | 569/1423155
Tortue Géniale | kame sennin, maitre roshi | 566/1417150
Yamcha |  | 566/1417167
Freeza | frieza, freezer | 568/1422489
Cell |  | 569/1423096
Majin Boo | buu, boo | 569/1422540
Trunks |  | 566/1416984
Chi-Chi |  | 566/1417149`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Death Note",
    list: `Light Yagami | light, kira | 578/1446211
Ryuk |  | 535/1338369
L |  | 535/1338641
Misa Amane | misa | 568/1420649
Near |  | 537/1342942`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "One Piece",
    list: `Monkey D. Luffy | luffy | 65/163776
Nami |  | 65/163777
Roronoa Zoro | zoro | 65/163779
Sanji |  | 65/163780
Usopp |  | 65/163782
Tony Tony Chopper | chopper | 65/163781
Nico Robin | robin | 65/163778
Franky |  | 65/163775
Brook |  | 65/163774
Jinbe | jinbei | 398/996608`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Jujutsu Kaisen",
    list: `Yuji Itadori | itadori, yuji | 608/1521602
Megumi Fushiguro | fushiguro, megumi | 608/1521603
Satoru Gojo | gojo | 608/1521610
Nobara Kugisaki | nobara | 608/1521615
Sukuna | ryomen sukuna | 542/1356107
Kento Nanami | nanami | 608/1521586
Panda |  | 608/1521611`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Fullmetal Alchemist",
    list: `Edward Elric | edward | 574/1435091
Alphonse Elric | alphonse | 574/1435089
Roy Mustang | mustang | 574/1435092
Winry Rockbell | winry | 574/1435094
Riza Hawkeye | riza | 574/1435237`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "My Hero Academia",
    list: `Izuku Midoriya | deku, midoriya | 65/164722
Katsuki Bakugo | bakugo | 65/164723
Shoto Todoroki | todoroki | 420/1051321
Ochaco Uraraka | uraraka | 420/1051471
All Might |  | 420/1051019`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Neon Genesis Evangelion",
    list: `Shinji Ikari | shinji | 576/1440160
Rei Ayanami | rei | 576/1440159
Asuka Langley | asuka | 576/1440161`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Tokyo Ghoul",
    list: `Ken Kaneki | kaneki | 68/171279
Toka Kirishima | touka, toka | 68/171278`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "One Punch Man",
    list: `Saitama |  | 74/186022
Genos |  | 74/186021`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Bleach",
    list: `Ichigo Kurosaki | ichigo | 427/1067784
Rukia Kuchiki | rukia | 427/1067786
Orihime Inoue | orihime | 427/1067783
Uryu Ishida | uryu, ishida | 96/240536
Renji Abarai | renji | 96/240541
Chad | sado | 427/1067782`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Hunter x Hunter",
    list: `Gon Freecss | gon | 637/1594910
Kirua | killua | 637/1594911
Kurapika |  | 637/1594913
Leorio | leolio | 637/1594912
Hisoka |  | 637/1594914`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Cowboy Bebop",
    list: `Spike Spiegel | spike | 63/159619
Jet Black | jet | 63/159617
Faye Valentine | faye | 63/159620
Ed | ed, edward | 63/159621`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Chainsaw Man",
    list: `Denji |  | 427/1067775
Makima |  | 427/1067776
Aki Hayakawa | aki | 427/1067778
Power |  | 427/1067777`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Candy",
    list: `Candy |  | 69/174745
Anthony |  | 69/174744
Terry | terrence | 69/174743`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Yu-Gi-Oh!",
    list: `Seto Kaiba | kaiba | 68/171918
Joey Wheeler | joey, jonouchi | 68/171917
Yugi Muto | yugi | 68/171921
Téa Gardner | anzu, tea | 68/171919`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Spy x Family",
    list: `Anya Forger | anya | 408/1021386
Loid Forger | loid, twilight | 408/1021389
Yor Forger | yor | 408/1021387
Bond |  | 558/1395690
Damian |  | 597/1493409`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Oshi no Ko",
    list: `Ai Hoshino | ai | 574/1435033
Aqua Hoshino | aqua | 610/1527318
Ruby Hoshino | ruby | 610/1527317
Kana Arima | kana | 610/1527320`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "JoJo's Bizarre Adventure",
    list: `Jotaro Kujo | jotaro | 65/164769
Joseph Joestar | joseph | 65/164737
Josuke Higashikata | josuke | 424/1061192
Giorno Giovanna | giorno | 424/1062258
Dio Brando | dio | 65/164735
Jean-Pierre Polnareff | polnareff | 65/164772
Jolyne Cujoh | jolyne | 431/1079237`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Frieren",
    list: `Frieren |  | 577/1444039
Fern |  | 577/1444044
Stark |  | 577/1444050`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Black Clover",
    list: `Asta |  | 627/1567743
Noelle Silva | noelle | 627/1567745
Yami Sukehiro | yami | 627/1567744
Yuno |  | 627/1567760`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Dan Da Dan",
    list: `Momo Ayase | momo | 653/1633352
Okarun | ken takakura | 653/1633353`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Nicky Larson",
    list: `Nicky Larson | ryo saeba | 477/1192705
Laura Marconi | laura, kaori | 558/1395327`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Code Geass",
    list: `Lelouch | zero | 349/874742
C.C. | cc | 349/874761`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Haikyu!!",
    list: `Shoyo Hinata | hinata | 649/1622983
Tobio Kageyama | kageyama | 649/1622985`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Fairy Tail",
    list: `Grey Fullbuster | grey, gray | 65/162714
Lucy Heartfilia | lucy | 65/162715
Happy |  | 65/162713
Erza Scarlett | erza | 65/162717
Natsu Dragnir | natsu, natsu dragneel | 65/162712`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Sword Art Online",
    list: `Kirito |  | 566/1416477
Asuna |  | 566/1416478
Sinon |  | 566/1416481`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Steins;Gate",
    list: `Rintaro Okabe | okabe | 421/1052760
Kurisu Makise | kurisu | 421/1052761`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Blue Lock",
    list: `Yoichi Isagi | isagi | 425/1063809
Meguru Bachira | bachira | 425/1063811`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Vinland Saga",
    list: `Thorfinn |  | 569/1422812
Askeladd |  | 566/1415472`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Mob Psycho 100",
    list: `Mob | shigeo kageyama | 437/1094473
Arataka Reigen | reigen | 437/1094471`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Food Wars",
    list: `Erina Nakiri | erina | 63/159006`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Re:Zero",
    list: `Subaru Natsuki | subaru | 65/163359
Emilia |  | 65/163358
Rem |  | 65/163363
Ram |  | 65/163361
Beatrice |  | 65/163365`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Kill la Kill",
    list: `Ryuko Matoi | ryuko | 610/1525455
Satsuki Kiryuin | satsuki | 610/1525457`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Gurren Lagann",
    list: `Simon |  | 421/1052766
Yoko Littner | yoko | 421/1052767
Kamina |  | 421/1052765`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Détective Conan",
    list: `Conan Edogawa | conan | 638/1597007
Kogoro Mouri | kogoro | 638/1597010
Ran Mouri | ran | 638/1597009`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Ranma ½",
    list: `Ranma Saotome | ranma | 570/1426503
Akane Tendo | akane | 570/1426504
Shampoo |  | 570/1426505`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Demon Slayer",
    list: `Tanjiro Kamado | tanjiro | 363/908504
Nezuko Kamado | nezuko | 363/908506
Zenitsu Agatsuma | zenitsu | 363/908507
Inosuke Hashibira | inosuke | 363/908505`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Assassination Classroom",
    list: `Koro-sensei | koro sensei | 467/1169378
Nagisa |  | 363/907738`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Dr. Stone",
    list: `Senku Ishigami | senku | 609/1523405
Chrome |  | 609/1523408
Kohaku |  | 609/1523412`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "The Promised Neverland",
    list: `Emma |  | 349/873851
Norman |  | 349/873847
Ray |  | 349/873846`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Solo Leveling",
    list: `Sung Jinwoo | jinwoo, sung jin woo | 556/1390384`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Black Butler",
    list: `Sebastian Michaelis | sebastian | 572/1430120
Ciel Phantomhive | ciel | 572/1430256`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Overlord",
    list: `Ainz Ooal Gown | ainz | 404/1012115
Albedo |  | 404/1012131`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Kaguya-sama: Love Is War",
    list: `Kaguya Shinomiya | kaguya | 256/641356
Chika Fujiwara | chika | 256/641358`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Sakura, chasseuse de cartes",
    list: `Sakura Kinomoto | sakura | 568/1420651`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Dragon Ball Super",
    list: `Beerus | bills | 66/165895
Whis |  | 66/166439`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Dragon Ball",
    list: `Son Goku | goku, son goku, sangoku | 573/1433964`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Berserk",
    list: `Guts |  | 198/496356
Griffith |  | 198/496355
Casca |  | 198/496354`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Samurai Champloo",
    list: `Mugen |  | 68/171132
Jin |  | 68/171126
Fuu |  | 68/171127`,
  },
  {
    theme: "persodessin",
    origin: "jp",
    show: "Fate/Zero",
    list: `Saber |  | 574/1437183
Gilgamesh |  | 574/1437191
Kiritsugu |  | 574/1437186`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Adventure Time",
    list: `Finn |  | 357/894261
Jake |  | 357/894265
Princesse Chewing-Gum | bubblegum | 357/894262
Marceline |  | 357/894263
Le Roi des Glaces | ice king | 68/171094
BMO |  | 357/894272`,
  },
  {
    theme: "persodessin",
    origin: "us",
    show: "Hazbin Hotel",
    list: `Alastor |  | 498/1246859
Charlie |  | 498/1246852
Angel Dust |  | 498/1246858
Vaggie |  | 498/1246854`,
  },
];
