import type { Origin } from "../backend/src/contract.ts";
import type { ThemeId } from "./themes.mts";

type Part = {
  theme: ThemeId;
  origin: Origin;
  /** Un clip par ligne : année | artiste | autres réponses | chanson | suite de l'adresse chez iTunes. */
  list: string;
};

/**
 * Les clips de chansons déjà dans les gros tubes. Ceux où le nom de l'artiste ou de la
 * chanson s'affiche ont été enlevés.
 */
export const clips: readonly Part[] = [
  {
    theme: "clippop",
    origin: "fr",
    list: `
2000 | Daft Punk |  | One More Time | itunes-assets/Video125/v4/f9/0e/d6/f90ed60a-a987-1dbb-a971-16a810c8ead0/mzvf_204661328966719781.640x480.h264lc.U.p.m4v
2005 | Daft Punk |  | Robot Rock | itunes-assets/Video128/v4/c6/a9/c1/c6a9c121-2e1f-3a4f-d361-719a3cb216e6/mzvf_8189153051084848512.640x480.h264lc.U.p.m4v
2017 | Aya Nakamura |  | Comportement | itunes-assets/Video125/v4/13/75/7c/13757cfe-68e5-5832-83fb-1cfa582ae2a8/mzvf_2900765032209131768.1920w.h264lc.U.p.m4v
2019 | Aya Nakamura |  | Pookie | itunes-assets/Video123/v4/6f/c0/ba/6fc0ba3d-ecac-3639-7e50-13d9b3b126a0/mzvf_5368383403924686795.1920w.h264lc.U.p.m4v
2015 | Gims | maitre gims | Est-ce que tu m'aimes ? | itunes-assets/Video221/v4/f3/8c/e3/f38ce31b-92a5-2185-b2f6-36c6d4b63dba/mzvf_453725180856363319.1920w.h264lc.U.p.m4v
2013 | Gims | maitre gims | Bella | itunes-assets/Video211/v4/31/3b/f2/313bf2b7-0c99-bfac-1d46-5ede0554bc7d/mzvf_11445420787612691221.1920w.h264lc.U.p.m4v
2009 | David Guetta |  | When Love Takes Over (feat. Kelly Rowland) | itunes-assets/Video122/v4/36/8d/d5/368dd579-8b94-60f0-6414-9147ca9132e4/mzvf_12922550029944976047.640x360.h264lc.U.p.m4v
2009 | David Guetta |  | Memories (feat. Kid Cudi) | itunes-assets/Video118/v4/7e/e1/3b/7ee13b93-4333-7386-ca6b-203162a49a85/mzvf_284830894217439361.640x364.h264lc.U.p.m4v
2011 | Justice |  | Civilization | itunes-assets/Video113/v4/52/fb/07/52fb074f-614b-5a31-9d1b-c660ee528867/mzvf_16858922578708556252.640x272.h264lc.U.p.m4v
2006 | Justice |  | We Are Your Friends | itunes-assets/Video125/v4/13/22/93/132293e0-66b0-7593-fbba-093ca2b655d6/mzvf_8744737784185987571.640x480.h264lc.U.p.m4v
1998 | Stardust |  | Music Sounds Better With You | itunes-assets/Video113/v4/d2/4d/8c/d24d8c8e-ab75-f163-4070-cc52bf8e8b4f/mzvf_11989608183643103769.720w.h264lc.U.p.m4v
2000 | Modjo |  | Lady (Hear Me Tonight) | itunes-assets/Video125/v4/88/82/73/88827322-37fe-3be2-b35e-98bf519f71c7/mzvf_7468439202057652520.1920w.h264lc.U.p.m4v
2005 | Bob Sinclar |  | Love Generation | itunes-assets/Video221/v4/64/28/c9/6428c986-3090-49ca-2c5e-dc0efccfb43e/mzvf_3883230850197487269.1920w.h264lc.U.p.m4v
2006 | Bob Sinclar |  | Rock This Party (Everybody Dance Now) | itunes-assets/Video221/v4/4e/a1/21/4ea1217d-384a-23de-804a-f38a2918c6b6/mzvf_2360894899885220112.1920w.h264lc.U.p.m4v
2010 | Martin Solveig |  | Hello | itunes-assets/Video221/v4/a9/d5/87/a9d58719-c4a2-270e-9b95-027b1c6203cd/mzvf_3671642071686064953.1920w.h264lc.U.p.m4v
2016 | Kungs |  | This Girl (Kungs Vs. Cookin' On 3 Burners) | itunes-assets/Video113/v4/b0/e9/ab/b0e9abd3-3cbb-f09e-14bc-c7965b0dab4a/mzvf_9039402801539314457.1920w.h264lc.U.p.m4v
2021 | Kungs |  | Never Going Home | itunes-assets/Video125/v4/5f/32/9e/5f329e98-dfe1-8c87-d956-2b33cb44ef3a/mzvf_11243514664812778915.1920w.h264lc.U.p.m4v
2016 | Ofenbach |  | Be Mine | itunes-assets/Video115/v4/ba/78/b1/ba78b140-e5cb-912f-e96f-f93ba16c758a/mzvf_701116984909158674.1920w.h264lc.U.p.m4v
2018 | Ofenbach |  | Katchi | itunes-assets/Video128/v4/06/0a/85/060a8556-c75e-ade8-b448-256ce3251b21/mzvf_2779480820352457926.1920w.h264lc.U.p.m4v
2019 | DJ Snake |  | Loco Contigo | itunes-assets/Video113/v4/f3/a0/db/f3a0dbec-b8b5-c1e6-04c4-0eb136d37969/mzvf_3826140306986649645.1920w.h264lc.U.p.m4v
1998 | Air |  | Kelly Watch the Stars | itunes-assets/Video118/v4/b1/3c/a6/b13ca6ce-4a65-8c5f-15d1-f02029524910/mzvf_8521154453913895572.640x372.h264lc.U.p.m4v
1998 | Air |  | Sexy Boy | itunes-assets/Video115/v4/b9/0e/02/b90e0268-fe06-e2dd-8297-1ae9e585aa03/mzvf_8792545827612004305.640x480.h264lc.U.p.m4v
2014 | Christine and the Queens |  | Saint Claude (Version Française) | itunes-assets/Video126/v4/5b/29/11/5b29111f-3182-38ac-e711-50f60420d860/mzvf_10634623470322711288.1920w.h264lc.U.p.m4v
2015 | Christine and the Queens |  | Tilted | itunes-assets/Video116/v4/0e/97/dd/0e97dd43-e3d7-c1e5-510c-05c834f79a28/mzvf_17393682145695525362.1920w.h264lc.U.p.m4v
2007 | Yelle |  | À cause des garçons | itunes-assets/Video128/v4/15/8c/10/158c1079-0ff6-f8e1-ba02-c6b0662fb3f8/mzvf_1034515080986831298.640x380.h264lc.U.p.m4v
2007 | Yelle |  | Je veux te voir | itunes-assets/Video115/v4/4f/57/9e/4f579e61-deda-47d2-a889-519008fa815d/mzvf_1543397246006184490.640x480.h264lc.U.p.m4v
2020 | Wejdene |  | Anissa | itunes-assets/Video113/v4/d0/4e/38/d04e38b3-a333-5f97-4743-7c62500c26ad/mzvf_3871813539053102280.1920w.h264lc.U.p.m4v
2015 | Jain |  | Come | itunes-assets/Video128/v4/e2/f9/5a/e2f95a09-e0d4-401d-ede9-87955d188d41/mzvf_1451918600819671931.1920w.h264lc.U.p.m4v
2014 | Indila |  | Tourner Dans Le Vide | itunes-assets/Video115/v4/78/49/17/7849179c-309f-cae2-2ea4-a627f63166b5/mzvf_436031664091140347.1920w.h264lc.U.p.m4v
2013 | Indila |  | Dernière danse | itunes-assets/Video115/v4/71/2d/46/712d461e-068d-4891-f2e7-bd25492c6bdf/mzvf_3748856359992343696.1920w.h264lc.U.p.m4v
2013 | Collectif Métissé |  | Z Dance | itunes-assets/Video113/v4/e7/5d/55/e75d55ae-6ffb-9806-69f9-0ceaedb3c318/mzvf_2582227031238750308.1920w.h264lc.U.p.m4v
2001 | L5 |  | Toutes les femmes de ta vie | itunes-assets/Video211/v4/c0/4c/80/c04c804b-7135-6e27-9b5a-69ba0ae30f33/mzvf_10075014863677315638.1920w.h264lc.U.p.m4v
2020 | Petit Biscuit |  | Drivin Thru the Night | itunes-assets/Video114/v4/bf/57/b7/bf57b7ce-dda6-8b0b-15b4-42125b1cb122/mzvf_4169685729644553855.1920w.h264lc.U.p.m4v
2014 | The Avener |  | Fade Out Lines | itunes-assets/Video118/v4/a5/d3/9a/a5d39ad2-203a-218d-82d5-b042080a6e84/mzvf_6082305521894089997.1920w.h264lc.U.p.m4v
2015 | Feder |  | Goodbye (feat. Lyse) | itunes-assets/Video125/v4/bb/60/35/bb6035e9-0fdb-432e-01e7-78ea76b8e256/mzvf_2467043100454666046.1920w.h264lc.U.p.m4v
2013 | Klingande |  | Jubel | itunes-assets/Video124/v4/66/50/e8/6650e8c1-9b34-917a-a2a8-b81999bcdc73/mzvf_10837912325034970447.1920w.h264lc.U.p.m4v
2015 | Synapson |  | All in You | itunes-assets/Video128/v4/80/95/be/8095be10-482f-09c8-958f-d99dcc3d1b33/mzvf_6608313087202408968.1920w.h264lc.U.p.m4v
2015 | Robin Schulz |  | Sugar (feat. Francesco Yates) | itunes-assets/Video115/v4/79/34/66/793466ae-53b0-3d6b-57f6-b857bccd4555/mzvf_1584019969548544873.1920w.h264lc.U.p.m4v
2000 | Alizée |  | L'Alizé | itunes-assets/Video115/v4/fd/32/0d/fd320da1-e8ce-b657-b764-d9d85efc0cd2/mzvf_2327481056727574404.1920w.h264lc.U.p.m4v
2003 | Alizée | alizee | J'en ai marre ! | itunes-assets/Video125/v4/0f/16/4b/0f164b6d-92cb-51c6-6c83-394e0abdf9ca/mzvf_608376455299903458.1920w.h264lc.U.p.m4v
2018 | Marwa Loud |  | Bad boy | itunes-assets/Video114/v4/fa/99/e6/fa99e670-6d72-32e5-110c-59e91129baf6/mzvf_1302750561819627074.1920w.h264lc.U.p.m4v
2019 | Lynda |  | Adieu | itunes-assets/Video113/v4/42/ed/65/42ed65f1-d089-5d5a-1e2e-1d7f3acaec20/mzvf_11269669897072233900.1920w.h264lc.U.p.m4v
2019 | Dadju |  | Compliqué | itunes-assets/Video123/v4/eb/d2/ef/ebd2ef29-53aa-b482-d9d6-d619ea5557b3/mzvf_5190952110549079965.1920w.h264lc.U.p.m4v
2020 | Tayc |  | N'y pense plus | itunes-assets/Video221/v4/88/93/d4/8893d44a-d2a6-4cd5-ca4f-64cc6f95a72e/mzvf_13257535102837074410.1920w.h264lc.U.p.m4v
2020 | Franglish |  | My Salsa | itunes-assets/Video124/v4/1c/43/9d/1c439d58-da22-1c7c-587d-afe0c4640ea5/mzvf_11758415048662701535.1920w.h264lc.U.p.m4v
1987 | Mory Kanté | mory kante | Yeke Yeke | itunes-assets/Video115/v4/1f/18/4d/1f184d83-e9f0-1515-2a6f-c9875050a2ee/mzvf_5049100476212110759.640x480.h264lc.U.p.m4v
2019 | Bon Entendeur |  | Le temps est bon | itunes-assets/Video114/v4/a6/69/89/a6698955-8093-3e49-9263-d60b3a2ffac4/mzvf_8043537625578023839.1920w.h264lc.U.p.m4v
2018 | Videoclub |  | Amour plastique | itunes-assets/Video123/v4/99/69/02/99690255-1006-e082-134a-87c205b1eff4/mzvf_11775232494375678744.1920w.h264lc.U.p.m4v
2020 | Hervé |  | Si bien du mal | itunes-assets/Video113/v4/25/dd/e0/25dde0a3-b3e0-630d-290d-6e26ba36a4c5/mzvf_17213814288455171877.1920w.h264lc.U.p.m4v
2025 | Théodora | theodora | FASHION DESIGNA | itunes-assets/Video211/v4/b3/90/05/b390058a-7681-26ae-8467-f880f6d530af/mzvf_7374714165482344541.1920w.h264lc.U.p.m4v
2021 | Mentissa |  | Et Bam | itunes-assets/Video116/v4/f7/6b/c5/f76bc546-03ec-abd5-2756-33a7b71f303f/mzvf_9988337931063369398.1920w.h264lc.U.p.m4v
2021 | Angèle |  | Démons | itunes-assets/Video116/v4/ad/c4/eb/adc4eb1d-4454-f08d-f049-157a13f353d2/mzvf_11167225587478421610.1920w.h264lc.U.p.m4v
2000 | Demon |  | You Are My High | itunes-assets/Video113/v4/ae/01/bd/ae01bd89-b9ca-68c4-6765-78688a0febbe/mzvf_12316150699202206667.1280w.h264lc.U.p.m4v
2005 | Pinocchio |  | t'es pas cap pinocchio | itunes-assets/Video115/v4/49/42/8c/49428ca0-9b5f-7079-25b7-b2e87ad80746/mzvf_290745852424388863.640x480.h264lc.U.p.m4v
2003 | DJ Bobo |  | Chihuahua | itunes-assets/Video125/v4/ef/aa/db/efaadb9e-d8c2-73cd-57fd-7cab22240223/mzvf_4283086524396314378.640x474.h264lc.U.p.m4v
2008 | Christophe Maé |  | Belle demoiselle | itunes-assets/Video118/v4/c1/cf/d2/c1cfd249-b3ed-bb90-0009-d2aaff6a3261/mzvf_4723240256612269240.640x352.h264lc.U.p.m4v
`,
  },
  {
    theme: "clippop",
    origin: "jp",
    list: `
2011 | Kyary Pamyu Pamyu |  | PONPONPON | itunes-assets/Video128/v4/37/36/db/3736dba7-bf66-d312-6591-aaeb7e490dba/mzvf_3622870734149961570.640x368.h264lc.U.p.m4v
2016 | PIKOTARO |  | PPAP (Pen Pineapple Apple Pen) | itunes-assets/Video115/v4/74/ee/84/74ee8400-5aeb-edb3-c139-f720699f195c/mzvf_279761737242678273.1920w.h264lc.U.p.m4v
2022 | Ado |  | New Genesis | itunes-assets/Video122/v4/be/21/ea/be21eaab-d5b9-cdbc-26a6-a4b4b96686f5/mzvf_1302814465795882241.1920w.h264lc.U.p.m4v
1999 | Hikaru Utada | utada hikaru | First Love | itunes-assets/Video113/v4/c5/e3/48/c5e34888-72e5-7722-334f-7bab742fdde1/mzvf_613277714224550912.640x478.h264lc.U.p.m4v
2007 | Perfume |  | Polyrhythm | itunes-assets/Video123/v4/53/02/35/53023532-7a31-070a-2361-6343714938f2/mzvf_11911958346822249917.640x472.h264lc.U.p.m4v
2012 | LiSA |  | Crossing Field | itunes-assets/Video114/v4/ca/d4/4b/cad44b23-98a7-64f5-998e-2c2e1f3f06b4/mzvf_2765249424655826092.1920w.h264lc.U.p.m4v
2017 | Eve |  | Dramaturgy | itunes-assets/Video114/v4/79/ec/37/79ec370b-da15-817f-56bd-4bd36b30ba23/mzvf_13002915366257933232.1920w.h264lc.U.p.m4v
2019 | Official HIGE DANdism | higedan | Pretender | itunes-assets/Video113/v4/e4/14/ce/e414ce41-1fe9-f55c-dbcb-2eb9fd87f3a9/mzvf_8474120450182749019.1920w.h264lc.U.p.m4v
`,
  },
  {
    theme: "clippop",
    origin: "us",
    list: `
1995 | Michael Jackson |  | They Don't Care About Us | itunes-assets/Video221/v4/e9/ff/5f/e9ff5fac-b87e-90f0-ba43-69953f44e74f/mzvf_8388714491125819814.640x360.h264lc.U.p.m4v
1982 | Michael Jackson |  | Thriller | itunes-assets/Video116/v4/56/55/9d/56559da3-d9a9-f9da-346e-92138e8b48e7/mzvf_18103395950301923765.1920w.h264lc.U.p.m4v
2007 | Britney Spears | britney | Gimme More | itunes-assets/Video124/v4/c6/38/7f/c6387fa5-1ff1-6fac-0792-24b88de82adb/mzvf_10995039250507593582.640x336.h264lc.U.p.m4v
2001 | Britney Spears | britney | I'm A Slave 4 U | itunes-assets/Video211/v4/5f/35/f7/5f35f790-a14d-d412-e41a-1f57c65a9fd7/mzvf_8997860195080594703.640x478.h264lc.U.p.m4v
2011 | Lady Gaga | gaga | Born This Way | itunes-assets/Video114/v4/0f/c5/eb/0fc5ebf2-ec5b-204a-3685-a8a593e9f339/mzvf_6621409359455921881.640x358.h264lc.U.p.m4v
2008 | Lady Gaga |  | Poker Face | itunes-assets/Video124/v4/dd/b9/3f/ddb93fb8-4d80-9b3b-10bb-de2b33675b10/mzvf_12243362422069226698.1920w.h264lc.U.p.m4v
1978 | Earth, Wind & Fire | earth wind and fire | September | itunes-assets/Video114/v4/95/d5/a9/95d5a9d6-bec0-0cd6-950d-76330f81cc0c/mzvf_1096274041260243400.1920w.h264lc.U.p.m4v
2005 | Madonna |  | Hung Up | itunes-assets/Video128/v4/b2/1c/4d/b21c4d0d-3a02-a61a-6c16-943ea4e6bb80/mzvf_2042412450269633749.640x480.h264lc.U.p.m4v
1984 | Madonna |  | Material Girl | itunes-assets/Video211/v4/5b/de/b6/5bdeb6f3-51d5-b842-87a1-39624f588109/mzvf_14124371343079396733.640x480.h264lc.U.p.m4v
2008 | Beyoncé |  | Single Ladies (Put a Ring on It) | itunes-assets/Video112/v4/01/19/0c/01190cde-22bf-2275-6c95-bf5671bbb1a2/mzvf_12191896140334699835.640x354.h264lc.U.p.m4v
2006 | Beyoncé |  | Irreplaceable | itunes-assets/Video211/v4/61/d2/c5/61d2c542-fff3-68e8-1595-078dc23eae0b/mzvf_11137629459868374027.1920w.h264lc.U.p.m4v
2012 | Bruno Mars |  | Locked out of Heaven | itunes-assets/Video115/v4/6d/d8/29/6dd829e6-0854-765c-5ef1-9b3148fba47c/mzvf_95849504336801751.720w.h264lc.U.p.m4v
2010 | Bruno Mars |  | Grenade | itunes-assets/Video122/v4/42/e2/2a/42e22a65-0dc1-452f-c139-bf6a4d67ab27/mzvf_17527679592056099616.1920w.h264lc.U.p.m4v
2010 | Katy Perry |  | Firework | itunes-assets/Video112/v4/27/e8/92/27e892e2-c689-afdc-3067-631e45a3c603/mzvf_398630244203628397.1920w.h264lc.U.p.m4v
2013 | Katy Perry |  | Dark Horse | itunes-assets/Video126/v4/d3/19/ea/d319ea1c-99b4-76fe-0891-c11e5adbb71b/mzvf_15206591362713274507.1920w.h264lc.U.p.m4v
2008 | Taylor Swift |  | Love Story | itunes-assets/Video124/v4/68/d0/19/68d01911-7a7e-80ef-6d06-a88b5485a6e0/mzvf_4682133704382268439.1920w.h264lc.U.p.m4v
2022 | Taylor Swift |  | Anti-Hero | itunes-assets/Video122/v4/4b/ac/17/4bac17d7-a394-d064-f04b-0e1e35244ae3/mzvf_12546939368894606814.1920w.h264lc.U.p.m4v
2018 | Billie Eilish |  | lovely | itunes-assets/Video128/v4/81/b3/8e/81b38ed3-d480-5e88-3698-d4cc3e12a786/mzvf_2546781700947582786.1920w.h264lc.U.p.m4v
2019 | Billie Eilish |  | bad guy | itunes-assets/Video123/v4/f1/11/44/f1114424-1c3d-63b5-1038-ccc966e583a6/mzvf_8742754467212406443.1920w.h264lc.U.p.m4v
2014 | Ariana Grande |  | Problem | itunes-assets/Video116/v4/37/71/0a/37710ae1-f5f0-7a47-a2ec-6f297a77517e/mzvf_7474076111740063104.1920w.h264lc.U.p.m4v
2018 | Ariana Grande |  | no tears left to cry | itunes-assets/Video118/v4/e3/2f/77/e32f7769-3171-13ad-98c8-dd3fc9fa39fa/mzvf_688481170114358410.1920w.h264lc.U.p.m4v
2009 | Miley Cyrus |  | The Climb | itunes-assets/Video221/v4/7f/cf/bf/7fcfbf38-0ddf-4648-cd47-e9e151f6198a/mzvf_2336622228273323574.640x480.h264lc.U.p.m4v
2023 | Miley Cyrus |  | Flowers | itunes-assets/Video113/v4/b6/05/8b/b6058b72-3db6-e7b3-6c89-f5fd723b2549/mzvf_18410895694226836940.1920w.h264lc.U.p.m4v
2009 | Black Eyed Peas |  | Boom Boom Pow | itunes-assets/Video116/v4/34/34/14/34341497-430f-7d90-ea40-1819b30a5b49/mzvf_14475210397101409423.1920w.h264lc.U.p.m4v
2005 | Black Eyed Peas | the black eyed peas | Pump It | itunes-assets/Video112/v4/42/b7/e2/42b7e289-c7cd-f789-012c-89da6f011e80/mzvf_13577712125166506694.1920w.h264lc.U.p.m4v
2004 | Maroon 5 |  | This Love | itunes-assets/Video124/v4/e2/d3/ac/e2d3ac6e-a1bf-09b2-f7f9-125a90268394/mzvf_10456357640564373193.1920w.h264lc.U.p.m4v
2011 | Maroon 5 |  | Moves Like Jagger | itunes-assets/Video128/v4/93/e1/46/93e14641-f626-5b15-6c95-1de6de3abb39/mzvf_5221108033666274115.1920w.h264lc.U.p.m4v
1978 | Gloria Gaynor |  | I Will Survive | itunes-assets/Video125/v4/ad/69/ee/ad69ee6d-e3fc-2b34-76a7-e53f3ade8f00/mzvf_2080256313473934557.640x464.h264lc.U.p.m4v
1977 | Donna Summer |  | I Feel Love | itunes-assets/Video118/v4/29/ab/88/29ab88c0-7265-bfb7-6089-b717a5a50f7e/mzvf_9126112171887344958.640x464.h264lc.U.p.m4v
1979 | Donna Summer |  | Hot Stuff | itunes-assets/Video124/v4/ca/42/55/ca425539-2034-acfc-f932-791355b1e0ba/mzvf_243667549616096241.1920w.h264lc.U.p.m4v
1987 | Whitney Houston |  | So Emotional | itunes-assets/Video115/v4/48/db/0e/48db0eae-7fea-a70e-9d9e-e55c9618b842/mzvf_3985792217209825303.640x464.h264lc.U.p.m4v
1998 | Whitney Houston |  | It's Not Right But It's Okay | itunes-assets/Video126/v4/dc/3d/6d/dc3d6d47-1026-db42-ba78-e1a02490a580/mzvf_11503211641314136872.1920w.h264lc.U.p.m4v
1998 | Cher |  | Believe | itunes-assets/Video128/v4/5d/1d/cc/5d1dcc91-a92d-e21d-dc13-928f94825b93/mzvf_1154902250276037900.640x364.h264lc.U.p.m4v
1998 | Cher |  | Strong Enough | itunes-assets/Video126/v4/75/5f/f2/755ff25d-8cb7-3701-3feb-a168a13bf73e/mzvf_7772160557626729870.1920w.h264lc.U.p.m4v
1996 | Backstreet Boys |  | Quit Playing Games (With My Heart) | itunes-assets/Video126/v4/ca/2c/15/ca2c15d1-b94d-5525-37cd-b0929f369cd0/mzvf_8497391644130485354.1920w.h264lc.U.p.m4v
2000 | Backstreet Boys |  | Shape of My Heart | itunes-assets/Video116/v4/2d/2c/84/2d2c844a-dfef-7fbc-203b-e025a89c34c1/mzvf_1305932140320377929.1920w.h264lc.U.p.m4v
1983 | Cyndi Lauper |  | Time After Time | itunes-assets/Video116/v4/9a/e6/1e/9ae61e24-0d76-36d5-8f2f-b6bbe33323d6/mzvf_13098595414867626371.1920w.h264lc.U.p.m4v
1983 | Cyndi Lauper |  | Girls Just Want to Have Fun | itunes-assets/Video126/v4/82/63/0b/82630beb-408f-ba32-7cff-6467e0cac811/mzvf_13442715739053132624.1920w.h264lc.U.p.m4v
1984 | Prince |  | When Doves Cry | itunes-assets/Video115/v4/6e/46/55/6e4655ae-e84a-d8d2-1bd2-30343f8e7a5b/mzvf_8205238287901022069.640x480.h264lc.U.p.m4v
1986 | Prince |  | Kiss | itunes-assets/Video125/v4/74/ed/7f/74ed7ff2-8d9b-ca5b-e962-eb597196707b/mzvf_9205293166543634378.640x480.h264lc.U.p.m4v
2011 | LMFAO |  | Sexy And I Know It | itunes-assets/Video211/v4/11/1d/5d/111d5dd4-60ac-7151-4ef6-ce471048ab74/mzvf_8938514173826898998.1920w.h264lc.U.p.m4v
2011 | LMFAO |  | Party Rock Anthem | itunes-assets/Video123/v4/b1/69/db/b169db6c-8143-c982-fcbb-22316f8a3adb/mzvf_2126344234403599963.1920w.h264lc.U.p.m4v
2023 | Sabrina Carpenter |  | Nonsense | itunes-assets/Video122/v4/2b/3d/da/2b3dda56-6519-7e67-294c-9983cc21b2b8/mzvf_6864711821954257082.1920w.h264lc.U.p.m4v
2024 | Sabrina Carpenter |  | Please Please Please | itunes-assets/Video221/v4/86/18/dc/8618dc18-d0d5-9065-b441-37b62da9cbb4/mzvf_1366308519672644120.1920w.h264lc.U.p.m4v
2023 | Olivia Rodrigo |  | vampire | itunes-assets/Video221/v4/76/97/ad/7697adef-2d82-ba45-a43a-db13b62ff788/mzvf_6406500860207175678.1920w.h264lc.U.p.m4v
2021 | Olivia Rodrigo |  | good 4 u | itunes-assets/Video125/v4/98/17/25/981725ec-f3cd-efd7-c1d7-3e0c6e092d67/mzvf_2255569068920362052.1920w.h264lc.U.p.m4v
1978 | Chic |  | Le Freak | itunes-assets/Video125/v4/7d/5d/8b/7d5d8b57-cc39-e59f-95b5-7f3b9bb34c16/mzvf_1862418269749786247.640x480.h264lc.U.p.m4v
1979 | Chic |  | Good Times | itunes-assets/Video125/v4/67/4a/ad/674aad53-cba6-c505-42dd-36130bc7d1a1/mzvf_3212684411269916492.640x480.h264lc.U.p.m4v
1981 | Kool & The Gang | kool and the gang | Get Down On It | itunes-assets/Video123/v4/a2/2b/85/a22b85dc-af35-eb3d-e276-20119fd65457/mzvf_6535716223920238871.640x480.h264lc.U.p.m4v
1980 | Kool & The Gang | kool and the gang | Celebration | itunes-assets/Video112/v4/6b/78/e6/6b78e6db-da1f-726d-1045-f3b0befeef7b/mzvf_1814655309318762610.1920w.h264lc.U.p.m4v
2010 | Kesha |  | We R Who We R | itunes-assets/Video126/v4/ae/d2/4c/aed24c81-1a27-c16a-de21-6b7e6a1f6ded/mzvf_18003716891488807349.640x312.h264lc.U.p.m4v
2010 | Kesha |  | Your Love Is My Drug | itunes-assets/Video118/v4/33/bd/18/33bd1892-f7f8-54a4-da44-7cc493ee97db/mzvf_4457787102155661715.640x384.h264lc.U.p.m4v
2002 | Justin Timberlake |  | Cry Me a River | itunes-assets/Video116/v4/17/f9/17/17f917a1-e21b-aeb4-89ca-cc454a9e8df0/mzvf_9536990773524171358.640x480.h264lc.U.p.m4v
2006 | Justin Timberlake |  | SexyBack (feat. Timbaland) | itunes-assets/Video211/v4/13/e6/45/13e64500-27a6-3946-469a-4e4b7c7dc394/mzvf_5621313534075750367.1920w.h264lc.U.p.m4v
2006 | Gnarls Barkley |  | Crazy | itunes-assets/Video118/v4/32/08/46/320846da-b71a-a400-64ac-13a6347b9075/mzvf_7321182465742344834.640x480.h264lc.U.p.m4v
1989 | Tina Turner |  | The Best | itunes-assets/Video115/v4/d2/b8/32/d2b8324a-c682-b5f2-34dc-8ccb5bad37e5/mzvf_567554718568316939.640x480.h264lc.U.p.m4v
1984 | Tina Turner |  | What's Love Got to Do with It | itunes-assets/Video115/v4/e6/6e/80/e66e80d6-9e1c-bb51-fad7-bc99b72f1cf1/mzvf_442077974636283635.640x480.h264lc.U.p.m4v
1999 | Destiny's Child |  | Say My Name | itunes-assets/Video114/v4/41/22/2f/41222ff2-6b9b-33b8-9054-a63f016b876c/mzvf_15078615488416663127.640x464.h264lc.U.p.m4v
2001 | Destiny's Child |  | Survivor | itunes-assets/Video116/v4/5f/5e/c2/5f5ec278-aa01-37c9-388c-f9eb07ad9cc2/mzvf_11825661666810151621.1920w.h264lc.U.p.m4v
1999 | Ricky Martin |  | Livin' la Vida Loca | itunes-assets/Video221/v4/8f/29/fc/8f29fc9e-695c-3a64-543e-6414795ff738/mzvf_18001294972617223283.1920w.h264lc.U.p.m4v
2001 | Alicia Keys |  | Fallin' | itunes-assets/Video126/v4/61/15/df/6115df5a-0ecf-13a4-5550-4811a5af5b83/mzvf_4288868479025364908.1920w.h264lc.U.p.m4v
2007 | Alicia Keys |  | No One | itunes-assets/Video114/v4/fd/dc/24/fddc248f-400f-42a1-b067-045fa5ca3518/mzvf_2116915067983936291.1920w.h264lc.U.p.m4v
2024 | Chappell Roan |  | Good Luck, Babe! | itunes-assets/Video221/v4/54/f6/7a/54f67a52-6848-18af-1fc6-705b2038693d/mzvf_5830791654989817578.1920w.h264lc.U.p.m4v
2024 | Chappell Roan |  | HOT TO GO! | itunes-assets/Video126/v4/16/1e/ab/161eab6d-71f3-f246-3b9d-612c9ad38328/mzvf_8793165293958801462.1920w.h264lc.U.p.m4v
1968 | Aretha Franklin |  | Think | itunes-assets/Video126/v4/8e/b4/67/8eb46731-ccb3-4d97-faf2-b0a7957de99d/mzvf_17086216298794255465.640x480.h264lc.U.p.m4v
2014 | Mark Ronson |  | Uptown Funk (feat. Bruno Mars) | itunes-assets/Video115/v4/50/ba/ef/50baefe2-c0af-649a-9da2-3e942b5e5327/mzvf_4661933614973419102.1920w.h264lc.U.p.m4v
2006 | Christina Aguilera |  | Candyman | itunes-assets/Video128/v4/a9/b9/ed/a9b9ed1c-d686-230c-cba3-804ecfbcf428/mzvf_7500613297090668489.640x464.h264lc.U.p.m4v
1999 | Christina Aguilera |  | Genie In a Bottle | itunes-assets/Video115/v4/de/ba/37/deba37a9-50db-9cf7-2e3a-74eceb92e002/mzvf_6581630655159616792.640x464.h264lc.U.p.m4v
2011 | Jennifer Lopez | j lo | On The Floor | itunes-assets/Video126/v4/9d/9a/06/9d9a06c3-6a45-c6f5-2b3b-34e0dec3ad6f/mzvf_8683454302179959460.1920w.h264lc.U.p.m4v
1994 | Mariah Carey |  | All I Want for Christmas Is You | itunes-assets/Video116/v4/ea/e5/a4/eae5a4f2-e32f-8777-15d0-4270028d0382/mzvf_4877991298167830075.640x470.h264lc.U.p.m4v
1995 | Mariah Carey |  | Fantasy | itunes-assets/Video126/v4/69/92/b2/6992b20f-4b71-51d3-34c1-95ef2aab0891/mzvf_18180122402607009872.1920w.h264lc.U.p.m4v
2015 | Pharrell Williams |  | Freedom | itunes-assets/Video114/v4/e8/f1/0c/e8f10c09-466b-0a9f-b853-6d5ce254702a/mzvf_13904256152808554154.1920w.h264lc.U.p.m4v
2004 | Usher |  | Yeah! (feat. Lil Jon & Ludacris) | itunes-assets/Video115/v4/e0/c6/1c/e0c61c82-4118-fdfe-5967-671eb169c090/mzvf_7934831528722847141.640x350.h264lc.U.p.m4v
2010 | Usher |  | DJ Got Us Fallin' In Love (feat. Pitbull) | itunes-assets/Video126/v4/76/e0/5e/76e05e6c-43b8-495a-c193-e3ce77861c7d/mzvf_3470756890822304427.1920w.h264lc.U.p.m4v
2006 | Akon |  | Smack That | itunes-assets/Video211/v4/da/cc/0d/dacc0d4f-1fdd-f255-3ca2-453d47ec427b/mzvf_12399347080466237547.1920w.h264lc.U.p.m4v
2004 | Akon |  | Lonely | itunes-assets/Video122/v4/4e/92/3d/4e923d3c-5585-5405-c619-93637c493f65/mzvf_8392557809791327334.1920w.h264lc.U.p.m4v
2009 | Pitbull |  | I Know You Want Me (Calle Ocho) | itunes-assets/Video115/v4/df/55/ff/df55ffd2-92ed-5713-5016-12a976d5ed31/mzvf_8423793958996664926.640x352.h264lc.U.p.m4v
2011 | Pitbull |  | Give Me Everything (feat. Nayer) | itunes-assets/Video112/v4/8a/31/34/8a31346f-82c9-0a14-a1d8-5719e5d40349/mzvf_1871668563218926957.1920w.h264lc.U.p.m4v
2006 | Fergie |  | Big Girls Don't Cry (Personal) | itunes-assets/Video112/v4/97/92/fa/9792faef-4a9a-faa5-2227-2b1680b46d3b/mzvf_13659292067895922435.1920w.h264lc.U.p.m4v
2006 | Gwen Stefani |  | The Sweet Escape | itunes-assets/Video113/v4/c0/1b/8d/c01b8d08-f7e0-8878-2705-c81e7e1215d3/mzvf_859290453602459902.1920w.h264lc.U.p.m4v
2008 | P!nk | pink | So What | itunes-assets/Video125/v4/69/a1/5f/69a15ffe-4a31-3779-72b4-51b47b126e9c/mzvf_14579887916018903478.640x480.h264lc.U.p.m4v
2012 | P!nk | pink | Just Give Me a Reason (feat. Nate Ruess) | itunes-assets/Video124/v4/61/06/59/610659c8-ae27-ac47-7ec1-5a5f6f572678/mzvf_11347694837728502283.1920w.h264lc.U.p.m4v
2004 | Kelly Clarkson |  | Because of You | itunes-assets/Video112/v4/9b/fb/6d/9bfb6d7e-2fe9-0f66-dc2c-f3f499c8a5bc/mzvf_1473664105890583725.1920w.h264lc.U.p.m4v
2011 | Kelly Clarkson |  | Stronger (What Doesn't Kill You) | itunes-assets/Video115/v4/fe/a1/19/fea1191f-df15-4e06-1aa4-83bf545ce7d9/mzvf_8851568451721326774.1920w.h264lc.U.p.m4v
2022 | Meghan Trainor |  | Made You Look | itunes-assets/Video122/v4/5b/5c/22/5b5c22ad-11a6-51f3-396e-16e9eff39299/mzvf_5450088383744873702.1920w.h264lc.U.p.m4v
2014 | Meghan Trainor |  | All About That Bass | itunes-assets/Video113/v4/ee/77/66/ee776664-79e6-6143-6301-b70bea5f4d2b/mzvf_1088575601253407805.1920w.h264lc.U.p.m4v
2016 | The Chainsmokers | chainsmokers | Closer | itunes-assets/Video124/v4/c6/0f/5c/c60f5c59-1d8d-198d-6841-ec8cafd5ffa3/mzvf_9346149757719981131.1920w.h264lc.U.p.m4v
2016 | The Chainsmokers | chainsmokers | Don't Let Me Down | itunes-assets/Video124/v4/21/f7/61/21f7619d-5bed-cdb8-3187-91eb6a93376b/mzvf_9712447068173058127.1920w.h264lc.U.p.m4v
2018 | Marshmello |  | Happier | itunes-assets/Video221/v4/58/25/8a/58258a73-a201-f909-4f9d-0335534b3116/mzvf_12015412753006155369.1920w.h264lc.U.p.m4v
2015 | Major Lazer |  | Lean On | itunes-assets/Video126/v4/e5/c9/28/e5c92876-b4b1-c364-777d-af9af962f2d7/mzvf_11426276361898444799.1920w.h264lc.U.p.m4v
2013 | OneRepublic | one republic | Counting Stars | itunes-assets/Video123/v4/ea/04/ae/ea04aee6-8196-9304-3011-38e4b9ba63b9/mzvf_7697457495129995203.1920w.h264lc.U.p.m4v
2007 | OneRepublic | one republic | Apologize | itunes-assets/Video114/v4/49/2a/47/492a47b6-64f1-2f3d-c5f9-c55a6f809a1c/mzvf_3461892833222880285.1920w.h264lc.U.p.m4v
2024 | Benson Boone |  | Beautiful Things | itunes-assets/Video126/v4/f5/de/43/f5de43d9-ab04-d554-46f3-056a66349078/mzvf_15273774509146797501.1920w.h264lc.U.p.m4v
2019 | Lizzo |  | Truth Hurts | itunes-assets/Video123/v4/0c/c2/cd/0cc2cd3e-db4f-f055-e0cc-b577dc2ddf75/mzvf_12635159145820641303.1920w.h264lc.U.p.m4v
2011 | Selena Gomez |  | Love You Like A Love Song | itunes-assets/Video114/v4/d7/05/1e/d7051ecb-17b9-7812-b888-31d6153a49de/mzvf_9143342056320183029.640x358.h264lc.U.p.m4v
2009 | Selena Gomez |  | Naturally | itunes-assets/Video126/v4/f7/9e/58/f79e58f0-1404-c006-8b3d-ea3f6d36af94/mzvf_6331911621034764727.1920w.h264lc.U.p.m4v
2011 | Demi Lovato |  | Give Your Heart a Break | itunes-assets/Video124/v4/a4/dd/67/a4dd67d1-c831-d6bf-3471-c040c53caa30/mzvf_6395051725265605052.1920w.h264lc.U.p.m4v
2015 | Fifth Harmony |  | Worth It (feat. Kid Ink) | itunes-assets/Video116/v4/a6/ea/c8/a6eac852-9db3-6f99-578b-4a02496ded69/mzvf_16407388301125047835.1920w.h264lc.U.p.m4v
2017 | Camila Cabello |  | Havana (feat. Young Thug) | itunes-assets/Video114/v4/e7/15/be/e715be9e-7f0f-1796-6707-9cd843b572dc/mzvf_3023968652927826025.1920w.h264lc.U.p.m4v
2016 | Charlie Puth |  | We Don't Talk Anymore (feat. Selena Gomez) | itunes-assets/Video125/v4/a3/43/f3/a343f343-9ff5-cf95-2e93-179645202e30/mzvf_5495462730760956645.1920w.h264lc.U.p.m4v
2017 | Charlie Puth |  | Attention | itunes-assets/Video128/v4/d0/96/f6/d096f6fb-e096-4596-c4a2-113c81e79c86/mzvf_7611118264304738984.1920w.h264lc.U.p.m4v
2017 | Khalid |  | Young Dumb & Broke | itunes-assets/Video115/v4/2b/15/88/2b1588e1-0fb5-2add-ef30-2de35d36c1a8/mzvf_6639798811060263019.1920w.h264lc.U.p.m4v
2023 | Tyla |  | Water | itunes-assets/Video116/v4/aa/dc/03/aadc0351-b67c-31ce-01de-da8e84389b81/mzvf_4972597706072933175.1920w.h264lc.U.p.m4v
2013 | John Legend |  | All of Me | itunes-assets/Video211/v4/b7/a2/3b/b7a23b82-d831-2b87-7a31-4caf85674f23/mzvf_12758184209680896707.1920w.h264lc.U.p.m4v
2002 | Norah Jones |  | Don't Know Why | itunes-assets/Video112/v4/e5/19/e3/e519e3ed-fcfd-5918-d0e1-c3aebd64cea0/mzvf_1196538385208330227.1920w.h264lc.U.p.m4v
1961 | Ray Charles |  | Hit the Road Jack | itunes-assets/Video122/v4/8d/50/04/8d500478-c2fd-0757-ce86-4c220f95beab/mzvf_8033097659050530062.1920w.h264lc.U.p.m4v
1967 | Louis Armstrong |  | What A Wonderful World | itunes-assets/Video124/v4/79/09/e6/7909e67d-f119-6768-c0bc-9063228f22c2/mzvf_6063414241029040025.1920w.h264lc.U.p.m4v
1965 | James Brown |  | I Got You (I Feel Good) | itunes-assets/Video125/v4/46/bc/81/46bc8180-30bf-f4d4-f9c8-0c355fe10366/mzvf_558620638117266488.640x480.h264lc.U.p.m4v
1971 | Marvin Gaye |  | What's Going On | itunes-assets/Video221/v4/b3/1e/cc/b31ecc63-6e72-80f6-d475-fb0a6a689f2f/mzvf_14058030871170517891.1920w.h264lc.U.p.m4v
1966 | The Supremes |  | You Can't Hurry Love | itunes-assets/Video123/v4/cb/41/f6/cb41f60d-e4a0-e410-2530-0b16106e1844/mzvf_10087856483850636765.1920w.h264lc.U.p.m4v
1979 | Sister Sledge |  | We Are Family | itunes-assets/Video125/v4/3b/8a/10/3b8a10cd-9abe-f7b7-1326-70f105104e80/mzvf_5606068743095125734.640x480.h264lc.U.p.m4v
1982 | The Weather Girls | weather girls | It's Raining Men | itunes-assets/Video125/v4/84/0d/f7/840df72c-3cae-54d2-3a6f-1d8b5c54324c/mzvf_6306347727544942959.640x464.h264lc.U.p.m4v
1988 | Bobby McFerrin |  | Don't Worry Be Happy | itunes-assets/Video112/v4/8b/c7/db/8bc7db2f-571b-e300-c675-1dd0d4f2c595/mzvf_4961390967475588684.1920w.h264lc.U.p.m4v
1981 | Tom Tom Club |  | Genius of Love | itunes-assets/Video211/v4/1c/e9/24/1ce924d2-942d-609a-a552-34c9b022db3a/mzvf_2409937335761728101.1920w.h264lc.U.p.m4v
1980 | Blondie |  | Call Me | itunes-assets/Video118/v4/9c/a3/f1/9ca3f162-01df-0718-c4ba-bf941828be76/mzvf_524167295153169408.640x480.h264lc.U.p.m4v
1978 | Blondie |  | Heart Of Glass | itunes-assets/Video122/v4/7c/19/b3/7c19b304-92f2-efcb-85e3-ca8ad132cb7d/mzvf_13833002527341036382.1920w.h264lc.U.p.m4v
1997 | Natalie Imbruglia |  | Torn | itunes-assets/Video126/v4/a0/43/ad/a043ad17-f208-7aad-7eff-dcbbfa03394a/mzvf_16786596507247984499.1920w.h264lc.U.p.m4v
1997 | Hanson |  | MMMBop | itunes-assets/Video122/v4/8a/05/0e/8a050e93-7731-558a-fec2-a660e90783af/mzvf_9208084530003484878.1920w.h264lc.U.p.m4v
2000 | *NSYNC | nsync, n sync | Bye Bye Bye | itunes-assets/Video116/v4/90/d0/cf/90d0cf46-7485-4877-c429-c31a13029c73/mzvf_7282194811868963331.1920w.h264lc.U.p.m4v
1996 | Toni Braxton |  | Un-Break My Heart | itunes-assets/Video116/v4/6d/13/6d/6d136d89-10a0-2e64-76f8-dd3998e6d14f/mzvf_1167585725011583577.1920w.h264lc.U.p.m4v
1991 | Crystal Waters |  | Gypsy Woman (She's Homeless) (La Da Dee La Da Da) | itunes-assets/Video112/v4/3c/3d/63/3c3d637a-e01d-ad3a-e609-63a920ecfa45/mzvf_17861176098091768620.1920w.h264lc.U.p.m4v
1993 | Robin S |  | Show Me Love | itunes-assets/Video125/v4/06/85/46/06854663-1696-ad01-ea17-2230861e5025/mzvf_6840365206471906025.640x368.h264lc.U.p.m4v
1990 | Deee-Lite | deee lite | Groove Is in the Heart | itunes-assets/Video125/v4/de/4d/bb/de4dbbb1-dd86-0b33-7581-4503f4d2ba4a/mzvf_6267067549765510952.640x480.h264lc.U.p.m4v
2011 | Nicole Scherzinger |  | Don't Hold Your Breath | itunes-assets/Video123/v4/1f/4b/2f/1f4b2f38-050e-e07f-3611-8468f6d8ad18/mzvf_4482348890871652548.1920w.h264lc.U.p.m4v
2005 | The Pussycat Dolls | pussycat dolls | Don't Cha | itunes-assets/Video221/v4/92/31/d1/9231d1eb-6ea9-d5ae-cfba-9b5a717e155b/mzvf_6792396811417571128.1920w.h264lc.U.p.m4v
2012 | Icona Pop |  | I Love It (feat. Charli XCX) | itunes-assets/Video118/v4/77/74/30/7774308a-1750-c40a-85ca-5414f6f3057f/mzvf_883587939668497370.720w.h264lc.U.p.m4v
2010 | Foster the People |  | Pumped Up Kicks | itunes-assets/Video115/v4/d6/9d/c3/d69dc33e-20b6-9e75-14fa-6cd7d8469a1a/mzvf_4744119519477147731.720w.h264lc.U.p.m4v
2013 | American Authors |  | Best Day Of My Life | itunes-assets/Video118/v4/90/34/93/903493d0-d66e-d201-2e9f-b1be79d116f5/mzvf_1017962515477860460.1920w.h264lc.U.p.m4v
2009 | Owl City |  | Fireflies | itunes-assets/Video122/v4/a4/89/cc/a489ccd2-d1c5-f77f-ec70-45c0e664b753/mzvf_17829732897841307662.1920w.h264lc.U.p.m4v
2009 | Train |  | Hey, Soul Sister | itunes-assets/Video125/v4/df/14/ee/df14ee42-8990-db7e-4e88-49bece5bbda6/mzvf_8767992669222687330.1920w.h264lc.U.p.m4v
2008 | Jason Mraz |  | I'm Yours | itunes-assets/Video125/v4/fe/cf/2d/fecf2d62-a5d8-6048-d1d2-2be6cea9b3af/mzvf_8301984594163047864.720w.h264lc.U.p.m4v
2005 | Daniel Powter |  | Bad Day | itunes-assets/Video125/v4/9c/9d/71/9c9d717e-d01b-cbb4-3505-337aa9d9666a/mzvf_4645054855872424876.640x480.h264lc.U.p.m4v
2017 | Portugal. The Man | portugal the man | Feel It Still | itunes-assets/Video118/v4/d7/05/5d/d7055d58-57d9-58f8-4e03-60f209c22bff/mzvf_5946118177827155658.1920w.h264lc.U.p.m4v
2025 | Alex Warren |  | Ordinary | itunes-assets/Video211/v4/66/b9/fa/66b9fabc-525a-ac82-752d-287ab3e336fd/mzvf_337244832534794556.1920w.h264lc.U.p.m4v
2021 | Doja Cat |  | Need to Know | itunes-assets/Video116/v4/48/5e/3e/485e3e0f-1c21-26b2-6c79-0e5a26317dad/mzvf_2051659310253540258.1920w.h264lc.U.p.m4v
2020 | Surf Mesa |  | ily (i love you baby) | itunes-assets/Video113/v4/f4/23/9b/f4239b6c-4c15-a96d-c834-cf768f4c7d20/mzvf_3449341247728648837.1920w.h264lc.U.p.m4v
2020 | Ava Max |  | Kings & Queens | itunes-assets/Video123/v4/da/f0/0d/daf00def-e10b-1834-9651-c2e24a736f1b/mzvf_7545462875645991690.1920w.h264lc.U.p.m4v
2018 | Ava Max |  | Sweet but Psycho | itunes-assets/Video112/v4/65/fe/cd/65fecd73-4c91-1258-a476-7dfcc3a433e3/mzvf_9855592949425419459.1920w.h264lc.U.p.m4v
2021 | Silk Sonic | bruno mars | Leave the Door Open | itunes-assets/Video114/v4/fa/6f/4b/fa6f4b15-3858-bc5d-da57-86fc6aa01ef8/mzvf_3771882151086996774.1920w.h264lc.U.p.m4v
1983 | Pointer Sisters |  | I'm So Excited | itunes-assets/Video126/v4/98/fa/79/98fa7968-8784-e6f6-0c60-7623b84dc8c5/mzvf_2499136583825046023.640x480.h264lc.U.p.m4v
1984 | Pointer Sisters |  | Jump (For My Love) | itunes-assets/Video115/v4/1b/05/33/1b0533ba-c534-72b5-1e66-b0a626b11602/mzvf_2578705595727233162.640x480.h264lc.U.p.m4v
1981 | Olivia Newton-John |  | Physical (Remastered 2021) | itunes-assets/Video221/v4/a5/0c/75/a50c7564-fcdb-408e-ad05-72886e222827/mzvf_8457214987417195027.1920w.h264lc.U.p.m4v
1983 | Shannon |  | Let the Music Play | itunes-assets/Video115/v4/6a/e1/e2/6ae1e26b-30b9-a615-9d77-58aae82fb0f3/mzvf_4993863562266541739.640x448.h264lc.U.p.m4v
1986 | Janet Jackson |  | Nasty | itunes-assets/Video122/v4/19/16/51/19165178-23c9-ca81-95b9-e5e9b00ab1b4/mzvf_8972682395212364533.1920w.h264lc.U.p.m4v
1997 | Janet Jackson |  | Together Again | itunes-assets/Video122/v4/d7/f1/b1/d7f1b1b6-13e4-44af-4a88-eb9f35994349/mzvf_8371784413909310120.1920w.h264lc.U.p.m4v
1988 | Paula Abdul |  | Straight Up | itunes-assets/Video122/v4/0f/f3/de/0ff3de8d-186c-3f08-0ada-85037e5741aa/mzvf_5472787676806239720.1920w.h264lc.U.p.m4v
1989 | Paula Abdul |  | Opposites Attract | itunes-assets/Video122/v4/04/8d/12/048d1266-dc2e-a551-8b53-f98f6cc9b5a1/mzvf_3853602443739327815.1920w.h264lc.U.p.m4v
1987 | Belinda Carlisle |  | Heaven Is A Place On Earth | itunes-assets/Video123/v4/94/d2/0c/94d20c78-bb4e-5431-9c46-8a28261250ab/mzvf_6809138963074240068.640x480.h264lc.U.p.m4v
1987 | Tiffany |  | I Think We're Alone Now | itunes-assets/Video122/v4/a4/81/9b/a4819b36-f82d-7582-2207-482d6422d3cf/mzvf_15888506321229246505.1920w.h264lc.U.p.m4v
1978 | Chaka Khan |  | I'm Every Woman | itunes-assets/Video125/v4/4c/b0/2f/4cb02f83-3c5d-ce8e-4436-644beb132d80/mzvf_2070848826449995059.640x360.h264lc.U.p.m4v
1984 | Chaka Khan |  | I Feel for You | itunes-assets/Video116/v4/21/30/a0/2130a094-4bd3-42b6-2f46-a5ffe19e76c2/mzvf_5981450712548522151.640x360.h264lc.U.p.m4v
1984 | Rockwell |  | Somebody's Watching Me | itunes-assets/Video122/v4/e9/c8/38/e9c83856-2c75-5112-ab0a-23da1e44575e/mzvf_17734896453272922122.1920w.h264lc.U.p.m4v
1980 | Lipps Inc. |  | Funkytown | itunes-assets/Video122/v4/f0/3e/1f/f03e1f9f-d66d-0faf-760b-5852c5ed2072/mzvf_3276574940556080386.720w.h264lc.U.p.m4v
1988 | Bobby Brown |  | My Prerogative | itunes-assets/Video122/v4/46/9c/31/469c311d-77f8-eeec-6eab-4c906eec66dc/mzvf_16254185496269448498.1920w.h264lc.U.p.m4v
1986 | Cameo |  | Word Up | itunes-assets/Video116/v4/f7/a0/d7/f7a0d78b-8f32-e611-f88a-7b791086085a/mzvf_17894554355582157919.1920w.h264lc.U.p.m4v
1968 | Otis Redding |  | (Sittin' On) the Dock of the Bay | itunes-assets/Video114/v4/4d/cc/82/4dcc8240-e397-be73-411b-9053fc28f216/mzvf_11783891334445823821.640x392.h264lc.U.p.m4v
1964 | Roy Orbison |  | Oh, Pretty Woman | itunes-assets/Video211/v4/4a/73/c3/4a73c3c1-8f3e-95f4-16a3-341b34359416/mzvf_17066655988318538260.1920w.h264lc.U.p.m4v
1964 | Dean Martin |  | Sway (Quien Sera) | itunes-assets/Video126/v4/56/ca/23/56ca231b-88f9-8851-e981-c37c8bd42d8a/mzvf_7465252814294022500.1920w.h264lc.U.p.m4v
1956 | The Platters |  | Only You | itunes-assets/Video114/v4/9c/a3/ae/9ca3ae4c-4e05-df62-d579-96a08ba24916/mzvf_6083596256119812869.640x480.h264lc.U.p.m4v
1987 | Nina Simone |  | My Baby Just Cares for Me | itunes-assets/Video126/v4/95/0b/c1/950bc1a2-ec05-8f63-ca75-22ebd12bdef7/mzvf_10450403950544002749.1920w.h264lc.U.p.m4v
1974 | Carl Douglas |  | Kung Fu Fighting | itunes-assets/Video221/v4/f7/0e/d5/f70ed56c-989e-06c1-1bd4-770a4ba468da/mzvf_8540026474228988043.1920w.h264lc.U.p.m4v
1997 | Meredith Brooks |  | Bitch | itunes-assets/Video116/v4/87/8d/c1/878dc1fa-5ae9-d18e-a176-6b98449a006e/mzvf_13003883541823590742.1920w.h264lc.U.p.m4v
2002 | Vanessa Carlton |  | A Thousand Miles | itunes-assets/Video122/v4/59/8f/49/598f4901-736a-d238-67fc-a6154521668b/mzvf_640475310357880881.1920w.h264lc.U.p.m4v
2002 | Michelle Branch |  | All You Wanted | itunes-assets/Video211/v4/4f/2f/79/4f2f798e-8a9f-2159-7562-0a21ae1b5a98/mzvf_12841768255170286993.640x480.h264lc.U.p.m4v
2005 | Pussycat Dolls |  | Buttons | itunes-assets/Video116/v4/f6/33/03/f63303c1-3a4c-6de3-c4b7-84d375681289/mzvf_16786052950449296757.1920w.h264lc.U.p.m4v
2013 | John Newman |  | Love Me Again | itunes-assets/Video221/v4/cc/65/87/cc65877e-854e-0a3f-d024-0556aabea943/mzvf_9687439138959414652.1920w.h264lc.U.p.m4v
2015 | Walk the Moon |  | Shut Up and Dance | itunes-assets/Video122/v4/28/ce/7f/28ce7fdc-6956-de56-f059-1c3a18c83068/mzvf_7693481610437765769.1920w.h264lc.U.p.m4v
2015 | X Ambassadors |  | Renegades | itunes-assets/Video113/v4/0b/c6/bd/0bc6bdc1-f5f1-b2e7-e5b3-a36a27f4898d/mzvf_3303610684947766163.1920w.h264lc.U.p.m4v
2019 | Jonas Brothers |  | Sucker | itunes-assets/Video124/v4/fd/57/49/fd57494e-325b-478e-9d26-d52a2a1f0b08/mzvf_7604388111543852888.1920w.h264lc.U.p.m4v
2014 | Magic! |  | Rude | itunes-assets/Video124/v4/cf/c4/3a/cfc43ae8-3eca-7933-6a86-05b4ac3a7b48/mzvf_10189143856293191354.1920w.h264lc.U.p.m4v
2014 | Nico & Vinz |  | Am I Wrong | itunes-assets/Video125/v4/5c/7d/5e/5c7d5e84-7c8b-5266-d18b-1d231a6d811d/mzvf_579767892653019204.1920w.h264lc.U.p.m4v
`,
  },
  {
    theme: "clippop",
    origin: "world",
    list: `
1979 | ABBA |  | Voulez-Vous | itunes-assets/Video128/v4/0e/4d/21/0e4d2125-8f6c-0f6a-7fec-ac29797cd9be/mzvf_7611783310035509520.640x480.h264lc.U.p.m4v
1980 | ABBA |  | The Winner Takes It All | itunes-assets/Video116/v4/49/2a/1c/492a1cb2-d577-8715-df2c-e234e6c68674/mzvf_17232434555706259656.1920w.h264lc.U.p.m4v
1996 | Gala |  | Freed From Desire | itunes-assets/Video221/v4/01/f7/76/01f776b2-f6ae-8a49-c356-a9e0cf8da2ee/mzvf_16726743621410349740.1920w.h264lc.U.p.m4v
1997 | Gala |  | Come Into My Life (Molella And Phil Jay Edit Mix) | itunes-assets/Video211/v4/68/ef/0c/68ef0ceb-ae00-509b-59ef-c271ff867706/mzvf_8316233762102116399.1920w.h264lc.U.p.m4v
2019 | The Weeknd | weeknd | Blinding Lights | itunes-assets/Video113/v4/6a/e8/e0/6ae8e039-4855-c1ec-ab87-1a349010859a/mzvf_5162835731448030244.1920w.h264lc.U.p.m4v
2020 | The Weeknd |  | Save Your Tears | itunes-assets/Video126/v4/29/18/ff/2918ff05-1a1e-f2e5-568b-ec36721d3d81/mzvf_3547631354101689958.1920w.h264lc.U.p.m4v
2017 | Luis Fonsi |  | Échame La Culpa | itunes-assets/Video125/v4/04/70/6a/04706a1c-1e44-ea74-da41-08f934ba5152/mzvf_891935802685263904.1920w.h264lc.U.p.m4v
2017 | Luis Fonsi |  | Despacito | itunes-assets/Video113/v4/7d/3a/0f/7d3a0f2f-d6e4-7a16-270e-b55bba51bfdd/mzvf_7121888991840733127.1920w.h264lc.U.p.m4v
2009 | Shakira |  | She Wolf | itunes-assets/Video115/v4/6e/cc/a2/6ecca2dd-b2d5-736f-6416-85350ff3ae24/mzvf_12327606305322596490.640x344.h264lc.U.p.m4v
2001 | Shakira |  | Whenever, Wherever | itunes-assets/Video116/v4/7b/ed/fb/7bedfb8a-d80a-cd85-ccd0-009aa9566fc0/mzvf_17612631001086983769.1920w.h264lc.U.p.m4v
2019 | Tones and I |  | Dance Monkey | itunes-assets/Video123/v4/82/61/d7/8261d7c6-5768-d900-c2f6-243a575ed135/mzvf_6194236609583729816.1920w.h264lc.U.p.m4v
1985 | a-ha | aha | Take on Me | itunes-assets/Video113/v4/16/c5/ec/16c5ec0a-6b40-8037-19b8-f9f14973bd07/mzvf_14873405459366711464.640x480.h264lc.U.p.m4v
2019 | Dua Lipa |  | Don't Start Now | itunes-assets/Video123/v4/7b/a2/bb/7ba2bb3a-9de0-9552-1f5d-8263c76e1458/mzvf_10826493143241679259.1920w.h264lc.U.p.m4v
2024 | Dua Lipa |  | Illusion | itunes-assets/Video211/v4/f2/bc/d9/f2bcd9a1-b73f-724f-b3ef-79a3696d6003/mzvf_1819630548082172769.1920w.h264lc.U.p.m4v
2007 | Rihanna |  | Don't Stop The Music | itunes-assets/Video122/v4/27/87/7b/27877bdb-0068-7184-7800-6c494e5a1722/mzvf_11973328662846770645.640x480.h264lc.U.p.m4v
2012 | Rihanna |  | Diamonds | itunes-assets/Video128/v4/97/78/f1/9778f1f2-128d-919f-1991-c4ebfe3f16e5/mzvf_2393841020513467978.640x198.h264lc.U.p.m4v
2011 | Adele |  | Someone Like You | itunes-assets/Video125/v4/8d/1e/ce/8d1ecec5-7100-a447-29db-132ce985e275/mzvf_3668860903835658389.640x360.h264lc.U.p.m4v
2010 | Adele |  | Rolling in the Deep | itunes-assets/Video114/v4/6b/98/83/6b988399-96fd-8252-1a2a-dcb9db1e301e/mzvf_14540600905205243450.1920w.h264lc.U.p.m4v
2021 | Ed Sheeran |  | Bad Habits | itunes-assets/Video126/v4/a0/92/f3/a092f3fb-f183-9a58-c7ce-594a68b70ada/mzvf_5705213849602001944.1920w.h264lc.U.p.m4v
2017 | Ed Sheeran |  | Shape of You | itunes-assets/Video128/v4/7d/20/97/7d20970d-1c88-e231-d482-fa3bf633b1c6/mzvf_558761094258746398.1920w.h264lc.U.p.m4v
1997 | Spice Girls |  | Spice Up Your Life | itunes-assets/Video128/v4/ae/36/e9/ae36e9dc-7213-bfa8-9185-add002d99b0a/mzvf_8575233752777465581.640x352.h264lc.U.p.m4v
1996 | Spice Girls |  | 2 Become 1 | itunes-assets/Video125/v4/8d/2f/43/8d2f4399-d959-41e0-7d2e-efd479eda38a/mzvf_3442087179584370245.1920w.h264lc.U.p.m4v
1998 | Aqua |  | Turn Back Time | itunes-assets/Video122/v4/12/72/82/127282c6-544f-2a94-76f7-7a1b2b38a3ab/mzvf_8262378140297700417.1920w.h264lc.U.p.m4v
1976 | Boney M. | boney m | Daddy Cool | itunes-assets/Video122/v4/53/35/04/53350410-9f9d-91fa-90fe-7ecc577f137c/mzvf_2806646943180211598.720w.h264lc.U.p.m4v
1978 | Boney M. | boney m | Rivers of Babylon | itunes-assets/Video114/v4/ff/7a/4a/ff7a4a24-12ac-3fe4-1a7b-15e47d999f00/mzvf_3562843600924975585.640x464.h264lc.U.p.m4v
1984 | Wham! | wham | Wake Me Up Before You Go-Go | itunes-assets/Video125/v4/65/e0/40/65e040cf-ea13-4daf-248f-b5e43556a854/mzvf_276366915572013859.640x448.h264lc.U.p.m4v
1986 | Wham! |  | I'm Your Man | itunes-assets/Video115/v4/de/63/43/de634332-1c10-8754-29c3-2dc0aef784f1/mzvf_9070913322654342729.640x464.h264lc.U.p.m4v
1985 | Eurythmics |  | There Must Be an Angel (Playing With My Heart) | itunes-assets/Video113/v4/cf/20/1a/cf201a13-174c-f790-7280-bf6f2b9f31e1/mzvf_17746876962673598835.640x464.h264lc.U.p.m4v
1983 | Eurythmics |  | Here Comes the Rain Again | itunes-assets/Video126/v4/8d/24/15/8d24154b-df64-15d0-77f2-d7bea7a3f3c0/mzvf_15204090509121566046.640x480.h264lc.U.p.m4v
2012 | Psy |  | Gangnam Style (강남스타일) | itunes-assets/Video126/v4/a2/85/9c/a2859cf0-c304-9e94-fe57-e65da03accf2/mzvf_17602472422042116532.1920w.h264lc.U.p.m4v
2013 | Avicii |  | Hey Brother | itunes-assets/Video123/v4/ee/2a/3e/ee2a3eff-54ce-5c34-ddc6-0a042574c21a/mzvf_1156481772385059076.1920w.h264lc.U.p.m4v
2014 | Avicii |  | The Nights | itunes-assets/Video126/v4/99/f8/2a/99f82afb-cfac-11c2-c1fc-ce122f34821c/mzvf_11527887676129495600.1920w.h264lc.U.p.m4v
2003 | Kylie Minogue | kylie | Slow | itunes-assets/Video115/v4/97/fe/4a/97fe4a05-2ee0-ce6d-04d8-4a69b5048556/mzvf_4007658357556225021.640x480.h264lc.U.p.m4v
1987 | Kylie Minogue |  | The Loco-Motion | itunes-assets/Video116/v4/8a/e2/6d/8ae26d32-7703-d0db-3372-46e70e36fc35/mzvf_17692243288563195196.640x480.h264lc.U.p.m4v
1985 | Modern Talking |  | Cheri Cheri Lady | itunes-assets/Video114/v4/1b/af/9d/1baf9d48-af3a-5485-bcff-b28f0615916a/mzvf_16493548488173310081.640x448.h264lc.U.p.m4v
1986 | Modern Talking |  | Brother Louie | itunes-assets/Video126/v4/b9/20/f8/b920f8d9-e15f-7add-73f1-e122c904f89a/mzvf_13158990940420154371.720w.h264lc.U.p.m4v
1999 | Lou Bega |  | Mambo No. 5 (a Little Bit of...) | itunes-assets/Video125/v4/50/84/42/508442f3-2b7c-1f3a-1081-9f609a183ac5/mzvf_8233824648951047986.640x480.h264lc.U.p.m4v
2003 | O-Zone | ozone | Dragostea din tei | itunes-assets/Video118/v4/0d/1b/2e/0d1b2e87-b5d4-14b3-fe7e-aafb1ebc8bac/mzvf_3173889249361093882.640x368.h264lc.U.p.m4v
1993 | Haddaway |  | What Is Love | itunes-assets/Video221/v4/1c/d4/49/1cd449d0-472e-6feb-c066-8e061e1ae446/mzvf_3388704150680233912.1920w.h264lc.U.p.m4v
1993 | Corona |  | The Rhythm Of The Night | itunes-assets/Video125/v4/46/4f/14/464f14ba-23d2-f637-22c9-2743d4dadc7c/mzvf_5259052967578766915.640x360.h264lc.U.p.m4v
2015 | Justin Bieber |  | Sorry | itunes-assets/Video113/v4/65/c5/02/65c5021c-4d33-7fd3-bde4-143510d0e11c/mzvf_8572548118545651452.1920w.h264lc.U.p.m4v
2010 | Justin Bieber |  | Baby | itunes-assets/Video112/v4/73/4c/91/734c911a-2b77-f86c-7af3-8bda0221e1cb/mzvf_17064215027404432602.1920w.h264lc.U.p.m4v
2014 | Sia |  | Chandelier | itunes-assets/Video125/v4/de/0f/94/de0f9499-95bc-2f8c-ad5c-7d3c5b93bfe7/mzvf_5571770484868778850.1920w.h264lc.U.p.m4v
2016 | Sia |  | Cheap Thrills | itunes-assets/Video114/v4/db/29/ce/db29ce24-6798-360f-294a-d66bdb688eea/mzvf_6591849304046076031.1920w.h264lc.U.p.m4v
2013 | Lorde |  | Royals | itunes-assets/Video123/v4/36/ad/f8/36adf854-3b9e-438e-994d-9d8ec1dd6d86/mzvf_4931292269041989741.1920w.h264lc.U.p.m4v
2011 | Gotye |  | Somebody That I Used To Know | itunes-assets/Video115/v4/59/0d/8a/590d8ae3-b93c-8513-f72b-a7b637629ecb/mzvf_4253039453625278131.640x360.h264lc.U.p.m4v
2006 | Amy Winehouse |  | Back To Black | itunes-assets/Video113/v4/09/54/63/095463a9-0ff6-2bd9-687d-5aa6ed04eb41/mzvf_5792423512169110675.640x360.h264lc.U.p.m4v
2006 | Amy Winehouse |  | Rehab | itunes-assets/Video112/v4/63/1a/71/631a71b1-ce49-50b7-1e04-76e16b59dad0/mzvf_13048122186667445368.1920w.h264lc.U.p.m4v
1970 | Elton John |  | Your Song | itunes-assets/Video128/v4/cd/e0/fd/cde0fdbe-996e-ec38-b086-20aa75dfa926/mzvf_352424277162917368.640x480.h264lc.U.p.m4v
1971 | Elton John |  | Tiny Dancer | itunes-assets/Video123/v4/55/f7/e3/55f7e311-5365-bc9a-c626-5e324b5e48ea/mzvf_1100764526730656240.1920w.h264lc.U.p.m4v
1986 | Pet Shop Boys |  | Suburbia | itunes-assets/Video125/v4/bd/0e/d8/bd0ed8b7-2932-f95f-0546-bcec3d309fc7/mzvf_8250616049883331920.640x384.h264lc.U.p.m4v
1985 | Pet Shop Boys |  | West End Girls | itunes-assets/Video128/v4/0e/01/c7/0e01c720-4086-46bd-c6c8-b33769b829d2/mzvf_6815139511232657756.640x480.h264lc.U.p.m4v
1989 | Kaoma |  | Lambada | itunes-assets/Video113/v4/3f/7e/4b/3f7e4bcf-7856-9237-624e-e3e19da65d91/mzvf_3684798524347932873.1920w.h264lc.U.p.m4v
2004 | Daddy Yankee |  | Gasolina | itunes-assets/Video126/v4/09/76/50/097650d7-446c-abed-ae44-0c0f207e7999/mzvf_16945844961811743921.1920w.h264lc.U.p.m4v
2020 | BTS |  | Dynamite | itunes-assets/Video122/v4/93/63/31/93633131-d689-2624-acbb-915ece6ea64b/mzvf_6877246918315942679.1920w.h264lc.U.p.m4v
2021 | BTS |  | Butter | itunes-assets/Video122/v4/93/e5/e0/93e5e0ef-804f-68bc-3ed9-29acb811b65d/mzvf_11499601436674575141.1920w.h264lc.U.p.m4v
2019 | BLACKPINK | black pink | Kill This Love | itunes-assets/Video113/v4/e0/5b/5f/e05b5fc8-471d-ab82-41ed-2453f1c6c3d5/mzvf_5319188511423602681.1920w.h264lc.U.p.m4v
2022 | BLACKPINK |  | Shut Down | itunes-assets/Video122/v4/e8/b1/38/e8b138e9-20b9-41f1-1e8c-62a5e9eeb98f/mzvf_4333052644188003167.1920w.h264lc.U.p.m4v
2024 | ROSÉ | rose | APT. | itunes-assets/Video221/v4/a1/f5/76/a1f5765f-8943-2c41-1c3e-ce0a868005f5/mzvf_9070800018203349043.1920w.h264lc.U.p.m4v
2017 | Harry Styles |  | Sign of the Times | itunes-assets/Video112/v4/9e/b7/2f/9eb72f94-cd1b-8a01-4635-819e7bc1c9da/mzvf_17267570733786090243.1920w.h264lc.U.p.m4v
2019 | Harry Styles |  | Watermelon Sugar | itunes-assets/Video114/v4/9d/17/0c/9d170c2f-75da-bfb5-228c-fe8d63404a8b/mzvf_7877482060556380880.1920w.h264lc.U.p.m4v
1989 | Technotronic |  | Pump Up The Jam | itunes-assets/Video128/v4/4d/6a/45/4d6a450c-95da-adf5-8b29-329d4099a693/mzvf_1869152230082690810.640x464.h264lc.U.p.m4v
1990 | Snap! |  | The Power | itunes-assets/Video221/v4/7d/24/cd/7d24cd08-8809-02e7-085c-7e1617015956/mzvf_3397417936933387097.1920w.h264lc.U.p.m4v
1992 | Snap! | snap | Rhythm Is a Dancer | itunes-assets/Video211/v4/6a/36/fa/6a36fabf-8031-6057-ac93-0b74b540bec4/mzvf_17962567704420961827.1920w.h264lc.U.p.m4v
1974 | Bob Marley |  | No Woman, No Cry | itunes-assets/Video126/v4/da/01/25/da012504-df37-315e-a07e-539f683ddbbe/mzvf_4065743669272637072.1920w.h264lc.U.p.m4v
1978 | Bob Marley |  | Is This Love | itunes-assets/Video112/v4/7b/43/d2/7b43d297-f287-8b88-7d7b-d9dc3ad1db25/mzvf_13087414744892400603.1920w.h264lc.U.p.m4v
1993 | Los Del Rio |  | Macarena | itunes-assets/Video123/v4/c1/1d/b3/c11db335-b007-7bf0-83d9-d0659c851a01/mzvf_7216607303010028245.640x480.h264lc.U.p.m4v
2011 | Carly Rae Jepsen |  | Call Me Maybe | itunes-assets/Video124/v4/41/22/88/41228814-380b-b8f1-dc15-f741725d87d1/mzvf_7104184340543606379.1920w.h264lc.U.p.m4v
2002 | Robbie Williams |  | Feel | itunes-assets/Video116/v4/72/1b/cc/721bcc54-7942-9aa6-953a-bdb481c921a9/mzvf_13617942464993116888.720w.h264lc.U.p.m4v
1997 | Robbie Williams |  | Angels | itunes-assets/Video112/v4/81/58/79/81587916-4d01-6c6d-e682-d708c89dc36c/mzvf_5685778176559987155.1920w.h264lc.U.p.m4v
2003 | Sean Paul |  | Get Busy | itunes-assets/Video116/v4/7e/56/31/7e563189-b6f5-eae9-06b5-0c02e5cd031b/mzvf_12769960230341131383.640x480.h264lc.U.p.m4v
2006 | Nelly Furtado |  | Promiscuous | itunes-assets/Video221/v4/b7/39/dd/b739dd51-16fc-5ad9-58e5-673f5d408f76/mzvf_1603829665021764955.1920w.h264lc.U.p.m4v
2006 | Nelly Furtado |  | Maneater | itunes-assets/Video112/v4/f3/4b/05/f34b053d-abfb-8e71-33ee-7a241a85721c/mzvf_1171355221909519814.1920w.h264lc.U.p.m4v
1990 | George Michael |  | Freedom! '90 | itunes-assets/Video113/v4/d0/81/ba/d081ba6b-4606-72f8-7b5f-346415acdc35/mzvf_4824783050761626674.640x472.h264lc.U.p.m4v
1987 | George Michael |  | Faith | itunes-assets/Video116/v4/b6/02/53/b602536a-2a70-bd75-9d36-b943f2f08b7a/mzvf_5670075795829953627.640x464.h264lc.U.p.m4v
2011 | One Direction |  | What Makes You Beautiful | itunes-assets/Video115/v4/01/c2/31/01c23126-50e9-5fd0-688b-805ba1a8931c/mzvf_637762426949767064.1920w.h264lc.U.p.m4v
2013 | One Direction |  | Story of My Life | itunes-assets/Video123/v4/19/35/bf/1935bf18-98a8-25b5-bec1-47db51dd9773/mzvf_6068057145051536229.1920w.h264lc.U.p.m4v
1984 | Bonnie Tyler |  | Holding Out for a Hero | itunes-assets/Video123/v4/82/b4/bb/82b4bbad-0569-977b-f5f4-bb5b4fb7a11c/mzvf_5420454647907441449.1920w.h264lc.U.p.m4v
1983 | Bonnie Tyler |  | Total Eclipse of the Heart | itunes-assets/Video125/v4/0b/22/64/0b226484-6759-f4aa-1d38-abadb1036bc4/mzvf_16995303328840984946.1920w.h264lc.U.p.m4v
1989 | Phil Collins |  | Another Day in Paradise | itunes-assets/Video211/v4/28/ac/3d/28ac3d64-1c37-5d5b-0554-7757faeea70c/mzvf_886273056041444218.640x360.h264lc.U.p.m4v
1981 | Phil Collins |  | In the Air Tonight | itunes-assets/Video221/v4/f8/de/40/f8de4097-53f2-6c89-6420-f99db9efb51e/mzvf_17793957905655634083.640x360.h264lc.U.p.m4v
1981 | Duran Duran |  | Girls On Film | itunes-assets/Video128/v4/31/7e/2c/317e2c9f-7d97-dcda-f5b1-0b28e25d21ae/mzvf_4226051227490684828.640x480.h264lc.U.p.m4v
1982 | Duran Duran |  | Hungry Like the Wolf | itunes-assets/Video125/v4/79/63/65/796365fb-8239-0e30-f4ec-dfe2c5438de6/mzvf_289964626420199097.640x372.h264lc.U.p.m4v
1983 | Spandau Ballet |  | True | itunes-assets/Video115/v4/b3/2b/88/b32b889c-ccc8-c2a3-508c-9dde739eb261/mzvf_6783176432031090409.640x480.h264lc.U.p.m4v
1983 | Spandau Ballet |  | Gold | itunes-assets/Video125/v4/92/c6/c1/92c6c15d-eaf7-7ecc-dcde-d6edb3bae2cf/mzvf_8473959854859923251.640x480.h264lc.U.p.m4v
1981 | Soft Cell |  | Tainted Love | itunes-assets/Video123/v4/67/9a/0f/679a0fda-537d-e729-7d7b-4ee96bfa1c4d/mzvf_6865656154530817561.640x480.h264lc.U.p.m4v
1981 | The Human League | human league | Don't You Want Me | itunes-assets/Video123/v4/e7/4e/06/e74e06fe-7943-826d-de83-2fef005f7a70/mzvf_776501105815836068.1920w.h264lc.U.p.m4v
1983 | Culture Club |  | Karma Chameleon | itunes-assets/Video113/v4/b5/58/7b/b5587b1b-e5b0-326f-23f1-6a6e404237b9/mzvf_11426433631854804323.1920w.h264lc.U.p.m4v
1985 | Bronski Beat |  | Hit That Perfect Beat | itunes-assets/Video126/v4/de/f9/1b/def91beb-6d69-a6f2-366e-f08d9d52fe3d/mzvf_13482911565946114254.640x480.h264lc.U.p.m4v
1984 | Bronski Beat |  | Smalltown Boy | itunes-assets/Video126/v4/e6/fb/5a/e6fb5a98-4c33-9f0e-2924-3be1e293f94e/mzvf_10195442891865486551.640x480.h264lc.U.p.m4v
1986 | Bananarama |  | Venus | itunes-assets/Video126/v4/54/dc/10/54dc1090-43f0-3f91-639b-d6168af547cb/mzvf_3410523275552163381.640x480.h264lc.U.p.m4v
1983 | Frankie Goes to Hollywood |  | Relax | itunes-assets/Video128/v4/fc/5b/ab/fc5bab85-bfa4-603b-eeab-de4922acb7b5/mzvf_4523830507925071163.640x480.h264lc.U.p.m4v
1984 | Dead or Alive |  | You Spin Me Round (Like A Record) | itunes-assets/Video123/v4/64/fb/8b/64fb8bec-8596-7348-5445-d0a792a1f874/mzvf_958485977959066554.1920w.h264lc.U.p.m4v
1977 | Bee Gees |  | How Deep Is Your Love | itunes-assets/Video112/v4/9b/6f/93/9b6f93fb-a9f7-95b2-8095-7d8464f52d1f/mzvf_17790230398893346222.1920w.h264lc.U.p.m4v
1977 | Bee Gees |  | Night Fever | itunes-assets/Video122/v4/43/5a/20/435a20ed-475e-6faa-bace-f2df970f9ff5/mzvf_17317802352852891734.1920w.h264lc.U.p.m4v
1981 | Kim Wilde |  | View From a Bridge | itunes-assets/Video211/v4/3d/0c/36/3d0c3605-3abb-bfcb-52cb-bf6b76f2f1df/mzvf_3325042696411002582.640x376.h264lc.U.p.m4v
1981 | Kim Wilde |  | Kids In America | itunes-assets/Video221/v4/24/88/23/24882391-a48d-977e-8799-94eb868d947d/mzvf_10964249641082407636.640x220.h264lc.U.p.m4v
1986 | Samantha Fox |  | Touch Me (I Want Your Body) | itunes-assets/Video124/v4/fb/81/ed/fb81ed39-603e-ecfb-1218-0e6a72d13753/mzvf_4321905892909986908.640x464.h264lc.U.p.m4v
1983 | Nena |  | 99 Luftballons | itunes-assets/Video124/v4/0e/35/d4/0e35d45d-9fba-8459-90cd-b62635d1a2d2/mzvf_4693961640341614396.640x480.h264lc.U.p.m4v
1984 | Alphaville |  | Big in Japan | itunes-assets/Video125/v4/28/41/6e/28416e82-5217-094d-ffd6-ac8c88d06bc7/mzvf_6942025078009566886.640x480.h264lc.U.p.m4v
1986 | Falco |  | Vienna Calling | itunes-assets/Video211/v4/8b/f4/3a/8bf43af1-c179-430a-b86d-f6c963b7dce4/mzvf_7325050631365835722.720w.h264lc.U.p.m4v
1985 | Falco |  | Rock Me Amadeus | itunes-assets/Video211/v4/3e/6a/4b/3e6a4b3a-1128-86d6-bb9f-361bef7557ff/mzvf_4079996128809432573.1920w.h264lc.U.p.m4v
1990 | Sinéad O'Connor | sinead o connor | Nothing Compares 2 U | itunes-assets/Video116/v4/e8/32/4f/e8324f6f-152f-08fa-e1e1-6d715e4585b3/mzvf_8414642024520105037.1920w.h264lc.U.p.m4v
1988 | Enya |  | Orinoco Flow (Sail Away) | itunes-assets/Video115/v4/3f/76/a8/3f76a805-8bef-622e-99e8-82ed21fa0c63/mzvf_8560086714193050970.640x480.h264lc.U.p.m4v
2000 | Enya |  | Only Time | itunes-assets/Video125/v4/a6/d5/44/a6d544ab-8f02-5b71-2e1c-ca0163e8355a/mzvf_7702084240697114862.640x336.h264lc.U.p.m4v
1990 | Enigma |  | Sadeness | itunes-assets/Video118/v4/b8/a3/5d/b8a35df4-af0e-3e5f-88aa-0b84b1ea5795/mzvf_6754177324741532964.640x480.h264lc.U.p.m4v
1994 | Seal |  | Kiss from a Rose | itunes-assets/Video211/v4/f8/c1/70/f8c17029-6b96-55b1-56ac-4a93d9c38ae2/mzvf_3558315822287654137.1920w.h264lc.U.p.m4v
1984 | Sade |  | Smooth Operator | itunes-assets/Video125/v4/5f/f1/0e/5ff10e3b-31fd-ca5d-ebf1-c1bafce5436e/mzvf_5922376592754365243.640x472.h264lc.U.p.m4v
1991 | Simply Red |  | Something Got Me Started | itunes-assets/Video112/v4/7a/09/54/7a0954b1-ae68-68dd-09ad-6f5507f5bd4e/mzvf_6477290288389845516.640x480.h264lc.U.p.m4v
2000 | Dido |  | Thank You | itunes-assets/Video221/v4/8f/20/3c/8f203c92-fe6a-ca58-094e-db12e94e4e2a/mzvf_15084249074145658964.1920w.h264lc.U.p.m4v
2000 | Craig David |  | 7 Days | itunes-assets/Video221/v4/b1/6e/76/b16e7603-7c8e-a520-93c6-776c0f5e4fc2/mzvf_16411265111568945939.1920w.h264lc.U.p.m4v
2007 | James Blunt |  | 1973 | itunes-assets/Video115/v4/db/a6/8b/dba68b32-03aa-61f3-f884-75e7b7fc5803/mzvf_8698901970734702878.640x256.h264lc.U.p.m4v
2005 | James Blunt |  | You're Beautiful | itunes-assets/Video115/v4/71/6b/dc/716bdc1f-0944-ed2e-59a8-01dd3dda9515/mzvf_2793457273929473180.640x352.h264lc.U.p.m4v
2007 | Mika |  | Grace Kelly | itunes-assets/Video112/v4/bd/57/0c/bd570c28-3b51-6b28-cd2a-18026ef84465/mzvf_3032604466697425950.640x358.h264lc.U.p.m4v
2011 | Mika |  | Elle me dit | itunes-assets/Video125/v4/e7/b6/9c/e7b69c4f-da28-2534-8895-4da7ec8c7fcf/mzvf_472770729302849254.1920w.h264lc.U.p.m4v
2008 | Duffy |  | Mercy | itunes-assets/Video124/v4/12/e6/af/12e6af66-57c9-cd3f-21b5-d687bd0f5e20/mzvf_14311991396039265854.640x400.h264lc.U.p.m4v
2007 | Leona Lewis |  | Bleeding Love | itunes-assets/Video125/v4/a2/8e/ee/a28eee01-96de-ce36-6f61-b67b47a5a27a/mzvf_13163662394714562706.640x350.h264lc.U.p.m4v
2006 | Lily Allen |  | Smile | itunes-assets/Video118/v4/a9/8c/6c/a98c6c3a-517b-ccae-cd17-b5deaa11521e/mzvf_1538866418317967402.640x400.h264lc.U.p.m4v
2004 | Natasha Bedingfield |  | Unwritten | itunes-assets/Video112/v4/33/c8/13/33c8135a-53bc-d0e2-b27c-52457a0a710f/mzvf_2622708406336758162.1920w.h264lc.U.p.m4v
2001 | Geri Halliwell |  | It's Raining Men | itunes-assets/Video113/v4/3a/d9/96/3ad99611-fe9f-67e3-f58e-f27621eebc36/mzvf_7454193994985822880.640x480.h264lc.U.p.m4v
2001 | Sophie Ellis-Bextor | sophie ellis bextor | Murder On The Dancefloor | itunes-assets/Video126/v4/89/18/fb/8918fb33-638b-71d3-3847-6ef0024de380/mzvf_8220957713069950024.1920w.h264lc.U.p.m4v
2010 | Alexandra Stan |  | Mr. Saxobeat | itunes-assets/Video115/v4/3c/26/72/3c26725c-71d5-c8d2-fc48-6970b99f9946/mzvf_1670713540102323977.640x288.h264lc.U.p.m4v
2008 | Inna |  | Hot | itunes-assets/Video115/v4/0e/3b/16/0e3b164d-7840-957d-d46e-bfb8cca9fdae/mzvf_5481262763619570640.640x288.h264lc.U.p.m4v
2009 | Edward Maya |  | Stereo Love | itunes-assets/Video115/v4/6b/a9/27/6ba92719-7e10-40a2-c1bf-6311cb91f690/mzvf_1365051058110364994.640x368.h264lc.U.p.m4v
2010 | Mohombi |  | Bumpy Ride | itunes-assets/Video123/v4/e1/dc/76/e1dc7690-3747-0557-b7ac-5bf05fe30c40/mzvf_5522154034356383485.640x360.h264lc.U.p.m4v
2010 | Taio Cruz |  | Dynamite | itunes-assets/Video128/v4/a1/3b/81/a13b81a5-e439-9421-7211-6b98bb897602/mzvf_5415238967438785815.640x272.h264lc.U.p.m4v
2013 | Ellie Goulding |  | Burn | itunes-assets/Video116/v4/7d/18/b8/7d18b805-c017-fe3c-44f7-10ca0281b87d/mzvf_8887804456200750356.1920w.h264lc.U.p.m4v
2015 | Ellie Goulding |  | Love Me Like You Do | itunes-assets/Video123/v4/60/5e/6c/605e6c70-3f80-aa6d-7785-5a8c04b4fd8e/mzvf_8539079447886225297.1920w.h264lc.U.p.m4v
2011 | Calvin Harris |  | Feel So Close | itunes-assets/Video115/v4/40/5c/72/405c72db-16de-95d5-b660-1814da69bc66/mzvf_6219495256060417510.640x256.h264lc.U.p.m4v
2015 | Jess Glynne |  | Hold My Hand | itunes-assets/Video125/v4/ac/81/d0/ac81d0c4-3758-049f-42e9-c3c74210e6ae/mzvf_5890843541079292423.1920w.h264lc.U.p.m4v
2017 | Clean Bandit |  | Symphony (feat. Zara Larsson) | itunes-assets/Video115/v4/c9/5a/50/c95a5033-480d-100a-0cc8-b2a7827571b5/mzvf_6205112341677768044.1920w.h264lc.U.p.m4v
2014 | Clean Bandit |  | Rather Be (feat. Jess Glynne) | itunes-assets/Video118/v4/19/70/85/1970854c-49e6-ce07-96cf-8a04d74c026a/mzvf_3924288623529523228.1920w.h264lc.U.p.m4v
2014 | Sam Smith |  | Stay With Me | itunes-assets/Video124/v4/da/f7/a5/daf7a568-aa4e-9cb9-1647-0bf8c83b9d5f/mzvf_13837598337334261064.1920w.h264lc.U.p.m4v
2022 | Sam Smith |  | Unholy | itunes-assets/Video122/v4/5d/30/ca/5d30ca17-9719-5dad-7fa5-312d174c733e/mzvf_360195257022305593.1920w.h264lc.U.p.m4v
2018 | Lewis Capaldi |  | Someone You Loved | itunes-assets/Video221/v4/45/9d/f6/459df66d-3f15-19fd-8876-c8d9509db678/mzvf_8629500785966619729.1920w.h264lc.U.p.m4v
2016 | Rag'n'Bone Man | rag n bone man | Human | itunes-assets/Video126/v4/12/38/78/12387861-92d2-1ae0-31d9-e0cf6ebda30f/mzvf_10288255227577959352.1920w.h264lc.U.p.m4v
2011 | Jessie J |  | Price Tag | itunes-assets/Video124/v4/bf/5d/5f/bf5d5fd7-17a8-6246-d3dd-3097c35af0d3/mzvf_15751137257436373982.1920w.h264lc.U.p.m4v
2014 | Jessie J |  | Bang Bang | itunes-assets/Video123/v4/f1/bd/f3/f1bdf326-55c3-46f4-0c1b-06683c672816/mzvf_1973971083465424411.1920w.h264lc.U.p.m4v
2012 | Passenger |  | Let Her Go | itunes-assets/Video122/v4/c4/17/4f/c4174fda-c415-3254-4cc0-5c203c576e34/mzvf_11694265726763034416.1920w.h264lc.U.p.m4v
2013 | Hozier |  | Take Me To Church | itunes-assets/Video114/v4/32/56/2a/32562a73-9f2e-1002-b518-df4845ec31e9/mzvf_4215844727587228573.1920w.h264lc.U.p.m4v
2013 | Milky Chance |  | Stolen Dance | itunes-assets/Video211/v4/dd/dc/63/dddc63b7-cc20-e822-09f7-7c2767666930/mzvf_13703429109400004939.1920w.h264lc.U.p.m4v
2015 | Alan Walker |  | Faded | itunes-assets/Video114/v4/29/fc/ac/29fcac7b-e113-02e5-5789-3824b8bc64cb/mzvf_9062446058571212928.1920w.h264lc.U.p.m4v
2014 | Kygo |  | Firestone | itunes-assets/Video118/v4/6e/f5/49/6ef549f7-5229-3442-9e01-fcbbf2e3b7c3/mzvf_3894444765290265405.1920w.h264lc.U.p.m4v
2017 | Kygo |  | It Ain't Me | itunes-assets/Video123/v4/f8/d2/bc/f8d2bcff-1633-7d0f-6fd8-49ec2514a0a9/mzvf_6051723165249443838.1920w.h264lc.U.p.m4v
2015 | Zara Larsson |  | Lush Life | itunes-assets/Video124/v4/23/03/07/230307e0-be30-7b03-ca9d-6398e502cba0/mzvf_12471613437794931295.1920w.h264lc.U.p.m4v
2010 | Robyn |  | Dancing On My Own | itunes-assets/Video113/v4/fc/c2/2d/fcc22d42-5ed2-67f2-9b2e-aeacfee84e17/mzvf_7172426422221446252.640x360.h264lc.U.p.m4v
1988 | Roxette |  | Listen To Your Heart | itunes-assets/Video113/v4/83/ca/4b/83ca4be0-1724-71b8-3d18-88d342ae1429/mzvf_6526989058960572028.640x480.h264lc.U.p.m4v
1988 | Roxette |  | The Look | itunes-assets/Video125/v4/2e/2c/c3/2e2cc3b9-a5a0-6845-8674-b9eeb1113424/mzvf_2234450145976223169.640x480.h264lc.U.p.m4v
1993 | Ace of Base |  | The Sign | itunes-assets/Video125/v4/0e/42/f1/0e42f1a9-a63a-1259-0cb3-7dfd031c8a4a/mzvf_2847994087839593374.640x480.h264lc.U.p.m4v
1992 | Ace of Base |  | All That She Wants | itunes-assets/Video126/v4/a0/3d/d0/a03dd0d6-102c-64a6-22ef-a1e424343092/mzvf_5497736932526513802.1920w.h264lc.U.p.m4v
1992 | Dr. Alban | dr alban | It's My Life | itunes-assets/Video221/v4/ea/26/7f/ea267f2b-1157-5bd1-5f05-acda09b2162d/mzvf_4771047475141269774.1920w.h264lc.U.p.m4v
1994 | Rednex |  | Cotton Eye Joe | itunes-assets/Video125/v4/a7/e5/3d/a7e53d63-329a-92f7-db0a-8e5aceacc03f/mzvf_9156970898316073103.640x432.h264lc.U.p.m4v
2010 | Swedish House Mafia |  | One (Your Name) | itunes-assets/Video211/v4/c2/fb/0e/c2fb0eb1-be14-cd99-4bc5-b63f23cfa578/mzvf_9521848811709183294.720w.h264lc.U.p.m4v
1995 | La Bouche |  | Be My Lover | itunes-assets/Video126/v4/f2/ce/98/f2ce9875-63c0-8b8a-f4e7-7c5f950e4103/mzvf_2191311737619701876.640x480.h264lc.U.p.m4v
1993 | Real McCoy |  | Another Night | itunes-assets/Video116/v4/af/46/e5/af46e5f1-60e6-04aa-4c18-0ce440f7ed8e/mzvf_13065882551621901083.640x480.h264lc.U.p.m4v
1998 | Scooter |  | How Much Is The Fish? | itunes-assets/Video126/v4/19/68/cc/1968cc05-c448-57cb-9a19-e6b9dc654f88/mzvf_5050871196033358789.720w.h264lc.U.p.m4v
1999 | Darude |  | Sandstorm | itunes-assets/Video128/v4/96/cb/a6/96cba6d8-7450-29f9-ee54-7244baba6c06/mzvf_2775422311246775834.640x336.h264lc.U.p.m4v
1998 | ATB |  | 9Pm (Till I Come) | itunes-assets/Video118/v4/6d/68/ac/6d68acba-8dfa-89ef-a31f-2391b2178db5/mzvf_3698547659007207855.640x342.h264lc.U.p.m4v
1995 | Robert Miles |  | Children | itunes-assets/Video116/v4/58/79/71/5879717f-706a-1d3c-d4cc-39c2f44711f5/mzvf_12467033760850688660.640x480.h264lc.U.p.m4v
1995 | Faithless |  | Insomnia | itunes-assets/Video125/v4/a6/ac/7c/a6ac7ced-5e00-d1b2-5a88-8b3cf809c5de/mzvf_6509511270629153819.1920w.h264lc.U.p.m4v
1996 | The Prodigy | prodigy | Firestarter | itunes-assets/Video115/v4/fd/18/79/fd1879e2-64fc-2127-9103-58535fe728f9/mzvf_803176379879304822.640x480.h264lc.U.p.m4v
1998 | Fatboy Slim |  | Praise You | itunes-assets/Video118/v4/ce/cc/97/cecc97a7-42e4-936e-05b3-99dca3829caf/mzvf_6906133079772352081.640x480.h264lc.U.p.m4v
1999 | The Chemical Brothers | chemical brothers | Hey Boy Hey Girl | itunes-assets/Video125/v4/70/62/20/706220c6-c291-0a2d-bc33-7f465ccb8c8e/mzvf_8488449502816691584.640x360.h264lc.U.p.m4v
1999 | Moby |  | Natural Blues | itunes-assets/Video125/v4/3d/b8/45/3db845bf-62d5-6a39-843e-310cae61cc79/mzvf_5036758440344693362.1920w.h264lc.U.p.m4v
1994 | Portishead |  | Glory Box | itunes-assets/Video122/v4/81/a7/db/81a7db64-342b-0542-ea7d-0c8b82ce429e/mzvf_3427333941602910020.1920w.h264lc.U.p.m4v
2002 | Benny Benassi |  | Satisfaction | itunes-assets/Video118/v4/c4/af/51/c4af5106-f79b-2c06-e592-d86dceb06ef2/mzvf_2895108490484566075.640x384.h264lc.U.p.m4v
2004 | Eric Prydz |  | Call on Me | itunes-assets/Video113/v4/69/04/07/69040790-c3b3-e291-a795-02ffd0257f8a/mzvf_14718650637078825641.1920w.h264lc.U.p.m4v
1999 | Bomfunk MC's | bomfunk mcs | Freestyler | itunes-assets/Video115/v4/5c/f3/22/5cf32285-967b-33e9-a527-f804165fbb1c/mzvf_8716621038247699597.640x368.h264lc.U.p.m4v
2020 | Tiësto | tiesto | The Business | itunes-assets/Video126/v4/3f/39/5e/3f395ef4-6f8a-af67-389c-4b4860dd7fc0/mzvf_11285251644745955637.1920w.h264lc.U.p.m4v
2016 | Martin Garrix |  | In the Name of Love | itunes-assets/Video115/v4/40/40/2d/40402d32-e1c4-9891-c817-ac7c17d0cc5c/mzvf_6308541781981896433.1920w.h264lc.U.p.m4v
2019 | Meduza |  | Piece Of Your Heart | itunes-assets/Video123/v4/2a/a4/00/2aa40083-e931-b024-fb08-8a0c642a7157/mzvf_2449917934798390014.1920w.h264lc.U.p.m4v
2020 | Joel Corry |  | Lonely | itunes-assets/Video113/v4/e6/a3/a2/e6a3a2df-01b5-14b6-9011-67636c945e25/mzvf_1660980452883502810.1920w.h264lc.U.p.m4v
2020 | Joel Corry |  | Head & Heart (feat. MNEK) | itunes-assets/Video124/v4/79/af/39/79af39c9-173b-0d9e-243a-8b43d9e572f1/mzvf_10923285498691332137.1920w.h264lc.U.p.m4v
2022 | Rema |  | Calm Down | itunes-assets/Video122/v4/c5/0f/35/c50f359a-147b-ade3-72eb-3fa10da30825/mzvf_4531143328050527796.1920w.h264lc.U.p.m4v
2019 | CKay |  | love nwantiti (ah ah ah) | itunes-assets/Video126/v4/da/11/d6/da11d62b-2dcc-2ba5-8518-bef8be50bd6a/mzvf_577099989384752000.1920w.h264lc.U.p.m4v
2020 | Wizkid |  | Essence (feat. Tems) | itunes-assets/Video125/v4/67/a0/de/67a0de4f-4862-5ff3-c058-b862e94b10e8/mzvf_16394189556509909565.1920w.h264lc.U.p.m4v
1996 | Khaled | cheb khaled | Aïcha | itunes-assets/Video211/v4/5f/91/ba/5f91ba62-b2e2-f3dd-3270-8cbf024cbfe5/mzvf_2118771892582937827.1920w.h264lc.U.p.m4v
1998 | Manu Chao |  | Bongo Bong | itunes-assets/Video124/v4/c3/d4/5e/c3d45ec3-b52e-d726-9b54-f3b520863113/mzvf_10341849117930878502.1920w.h264lc.U.p.m4v
1998 | Manu Chao |  | Clandestino | itunes-assets/Video124/v4/7f/51/00/7f510051-924e-86e5-5c7a-44cad5c2d352/mzvf_6492458764471519831.1920w.h264lc.U.p.m4v
2004 | Juanes |  | La Camisa Negra | itunes-assets/Video115/v4/38/f5/51/38f551d1-54fd-613e-c8b9-24c5a3f970c5/mzvf_12898885659256380728.1920w.h264lc.U.p.m4v
2014 | Enrique Iglesias |  | Bailando | itunes-assets/Video113/v4/8a/7a/5b/8a7a5b6c-5248-2428-377c-109b9d2904ef/mzvf_795787098834438928.1920w.h264lc.U.p.m4v
2016 | Alvaro Soler |  | Sofia | itunes-assets/Video125/v4/95/b7/c3/95b7c358-5217-b86e-90e7-83e7323c10aa/mzvf_635206087803218278.1920w.h264lc.U.p.m4v
2017 | J Balvin |  | Mi Gente | itunes-assets/Video113/v4/f8/4e/40/f84e404f-d7b1-5856-e559-871357fb37e9/mzvf_2943638547841866864.1920w.h264lc.U.p.m4v
2024 | Karol G |  | Si Antes Te Hubiera Conocido | itunes-assets/Video221/v4/3b/30/60/3b3060e9-60a4-562e-2d63-791b3da7e230/mzvf_14170463672084524635.1920w.h264lc.U.p.m4v
2022 | Bad Bunny |  | Tití Me Preguntó | itunes-assets/Video211/v4/a4/56/8f/a4568fb3-749a-f507-6d17-e404db8de151/mzvf_2384142999161683328.1920w.h264lc.U.p.m4v
2025 | Bad Bunny |  | NUEVAYoL | itunes-assets/Video221/v4/87/cb/2c/87cb2c80-c2ea-e8da-35ce-0e5561072bde/mzvf_12635398882558319817.1920w.h264lc.U.p.m4v
2010 | Don Omar |  | Danza Kuduro | itunes-assets/Video112/v4/3e/ac/25/3eac25f7-1473-d814-ec19-a2882c2c0b90/mzvf_14330974033587054633.720w.h264lc.U.p.m4v
2018 | Rosalía | rosalia | MALAMENTE | itunes-assets/Video115/v4/c4/f0/c3/c4f0c332-9188-397f-d471-68627381769b/mzvf_3421970993238446525.1920w.h264lc.U.p.m4v
1997 | Buena Vista Social Club |  | Chan Chan | itunes-assets/Video221/v4/bd/32/7a/bd327acf-7e06-2bbd-3314-4acd69c9c430/mzvf_203396998743864640.1920w.h264lc.U.p.m4v
1992 | Inner Circle |  | Sweat (A La La La La Long) | itunes-assets/Video126/v4/96/d0/59/96d059b8-377b-0bba-664b-0779b8282804/mzvf_1791149531656047237.640x420.h264lc.U.p.m4v
1995 | Shaggy |  | Boombastic | itunes-assets/Video211/v4/26/01/bc/2601bc36-085b-ca3c-23f1-0b1361e0cede/mzvf_446323229337439008.1920w.h264lc.U.p.m4v
1983 | UB40 |  | Red Red Wine | itunes-assets/Video126/v4/61/2c/4e/612c4ef2-7846-521d-b47f-b31ee114d23e/mzvf_1130929225404756826.1920w.h264lc.U.p.m4v
2003 | Kevin Lyttle |  | Turn Me On | itunes-assets/Video125/v4/44/61/b4/4461b4d5-8bc4-19ee-14aa-feb68b8baab1/mzvf_4580743870886102224.640x480.h264lc.U.p.m4v
2004 | Rupee |  | Tempted to Touch | itunes-assets/Video125/v4/6c/c6/9e/6cc69eb2-8845-3804-c563-c6663f1cde2b/mzvf_623324911810487561.640x336.h264lc.U.p.m4v
1983 | Matthew Wilder |  | Break My Stride | itunes-assets/Video221/v4/1b/9b/2e/1b9b2eaa-5189-29d7-ebc4-b8b9aa80b85b/mzvf_11287875588425658163.720w.h264lc.U.p.m4v
1986 | Crowded House |  | Don't Dream It's Over | itunes-assets/Video112/v4/4b/ed/a0/4beda048-d41f-80c6-64ed-7d586fd8a474/mzvf_9227115484572226931.1920w.h264lc.U.p.m4v
1997 | Savage Garden |  | Truly Madly Deeply | itunes-assets/Video116/v4/c0/87/11/c0871169-9e9c-8f33-ccc0-51cd4b7032be/mzvf_11846191034115330859.640x480.h264lc.U.p.m4v
1997 | Tina Arena |  | Aller Plus Haut | itunes-assets/Video115/v4/a3/72/a0/a372a0fb-c4ad-2a07-405f-6f2df2fddd03/mzvf_5850568012055094449.720w.h264lc.U.p.m4v
2018 | TWICE |  | What is Love? | itunes-assets/Video125/v4/1f/d8/6f/1fd86fca-72a0-f932-3f42-12841467e583/mzvf_4562316771629329305.1920w.h264lc.U.p.m4v
2023 | NewJeans | new jeans | Super Shy | itunes-assets/Video126/v4/8d/5d/8e/8d5d8e52-e663-03d2-8123-f4d0c0534d20/mzvf_16465303026140525626.1920w.h264lc.U.p.m4v
2022 | NewJeans |  | Hype Boy | itunes-assets/Video112/v4/c6/60/17/c66017bc-9efd-348e-32bb-35f07cc50821/mzvf_7377631067371282175.1920w.h264lc.U.p.m4v
2020 | Stray Kids |  | God’s Menu | itunes-assets/Video113/v4/cf/e0/c4/cfe0c486-e804-9727-9503-d8ffb560e411/mzvf_10634652379117100327.1920w.h264lc.U.p.m4v
2021 | Stray Kids |  | Thunderous | itunes-assets/Video125/v4/4d/cb/d7/4dcbd76c-7ea8-64b8-0245-bcd097ff626b/mzvf_3939785118628347534.1920w.h264lc.U.p.m4v
2024 | aespa |  | Supernova | itunes-assets/Video221/v4/ba/cf/5e/bacf5eff-6508-c5f0-0500-f97f56fcd9d3/mzvf_10965732690865732860.1920w.h264lc.U.p.m4v
2023 | FIFTY FIFTY |  | Cupid | itunes-assets/Video211/v4/1d/73/98/1d739873-f41d-04cc-2b46-acc743334932/mzvf_7188618440438508646.1920w.h264lc.U.p.m4v
2014 | Charli XCX | charli | Boom Clap | itunes-assets/Video125/v4/3d/f0/bc/3df0bc6e-9f8f-368e-a710-dc793d48db90/mzvf_2038251915621342971.1920w.h264lc.U.p.m4v
2024 | Myles Smith |  | Stargazing | itunes-assets/Video221/v4/c3/0b/b5/c30bb5b5-16de-c547-3abe-26b15cfb4fac/mzvf_287742374124325159.1920w.h264lc.U.p.m4v
2024 | Artemas |  | i like the way you kiss me | itunes-assets/Video221/v4/a0/f5/6b/a0f56b36-d382-e4da-a7a2-db7753277125/mzvf_7597316157931931417.1920w.h264lc.U.p.m4v
2021 | Glass Animals |  | Tangerine | itunes-assets/Video114/v4/6c/8d/ee/6c8deeea-d70a-1ef6-b2ac-6ea73bc0388f/mzvf_13773663326122389776.1920w.h264lc.U.p.m4v
2020 | Topic |  | Breaking Me | itunes-assets/Video113/v4/df/25/ee/df25ee3f-8ce5-6054-dc50-81c90d692d48/mzvf_13727625653817564123.1920w.h264lc.U.p.m4v
2020 | Regard |  | Ride It | itunes-assets/Video123/v4/15/15/ad/1515adc7-883e-463d-1936-898e0281740f/mzvf_8680487558349373272.1920w.h264lc.U.p.m4v
2023 | Peggy Gou |  | (It Goes Like) Nanana | itunes-assets/Video116/v4/51/56/58/515658cf-92ff-6329-b62c-719b6bb527f8/mzvf_1396428263350365913.1920w.h264lc.U.p.m4v
2023 | Jung Kook | bts | Standing Next to You | itunes-assets/Video116/v4/51/38/2b/51382b3e-c547-5be1-de67-7be5de5cf1a4/mzvf_11348259037404150128.1920w.h264lc.U.p.m4v
2024 | Jimin | bts | Who | itunes-assets/Video221/v4/f5/10/dd/f510dd35-17cf-85de-0ed3-9704864e627e/mzvf_4684267009312274379.1920w.h264lc.U.p.m4v
2023 | IVE |  | I AM | itunes-assets/Video211/v4/c0/b8/06/c0b806c3-3fe4-9566-61e9-fe34bd8b79d0/mzvf_11023660300368366884.1920w.h264lc.U.p.m4v
2012 | BIGBANG |  | Fantastic Baby | itunes-assets/Video125/v4/25/66/8b/25668bf9-4474-0f5e-ba4d-8671e367a15c/mzvf_7049330588282066277.1920w.h264lc.U.p.m4v
2019 | Itzy |  | DALLA DALLA | itunes-assets/Video114/v4/be/5d/d3/be5dd35a-d032-63d7-60a5-21316c67e594/mzvf_2824643758665009033.1920w.h264lc.U.p.m4v
2020 | Maluma |  | Hawái | itunes-assets/Video116/v4/39/f1/9a/39f19afb-93ff-0aa4-c26a-d353e20b581f/mzvf_2366455928295481141.1920w.h264lc.U.p.m4v
2015 | Nicky Jam |  | El Perdon | itunes-assets/Video116/v4/5b/86/06/5b8606e0-969f-6802-d2fa-5b41efd7b800/mzvf_15079468832522684898.1920w.h264lc.U.p.m4v
2024 | Baby Lasagna |  | Rim Tim Tagi Dim | itunes-assets/Video221/v4/d8/d2/83/d8d283d5-ccd9-24bb-ed0a-965bb81c0373/mzvf_9337124378689059013.1920w.h264lc.U.p.m4v
2017 | Davido |  | Fall | itunes-assets/Video115/v4/23/87/03/23870318-aada-2d74-1922-d47d874052ff/mzvf_3486643040040977375.1920w.h264lc.U.p.m4v
2023 | Davido |  | UNAVAILABLE (feat. Musa Keys) | itunes-assets/Video116/v4/19/7f/2c/197f2c9c-c3fa-72b1-8b9d-da661cd5fde0/mzvf_12307029062470156341.1920w.h264lc.U.p.m4v
2010 | Yolanda Be Cool |  | We No Speak Americano | itunes-assets/Video125/v4/3d/b6/35/3db63584-0b34-13cf-b925-be32cc1d59a0/mzvf_5553953136117786005.640x384.h264lc.U.p.m4v
2022 | Stromae |  | Santé | itunes-assets/Video112/v4/6f/09/5d/6f095df4-ac46-f49e-1a64-b9e216c5d6d4/mzvf_7032230365082731410.1920w.h264lc.U.p.m4v
2015 | Lost Frequencies |  | Reality | itunes-assets/Video125/v4/fb/16/f2/fb16f213-436c-5468-05b1-5f33d1674060/mzvf_4280883681853845543.640x272.h264lc.U.p.m4v
2015 | Lost Frequencies |  | Are You With Me | itunes-assets/Video221/v4/35/88/2b/35882b2c-289b-d3cf-ebd4-f1f53c34eb7b/mzvf_4952038323485813488.640x268.h264lc.U.p.m4v
2014 | Hardwell |  | Dare You | itunes-assets/Video112/v4/d0/31/3b/d0313b39-c1bc-2865-4b30-994066f0cac6/mzvf_14063305981046721980.640x260.h264lc.U.p.m4v
2013 | Dimitri Vegas & Like Mike |  | Tremor | itunes-assets/Video128/v4/c8/53/27/c85327d7-d5c8-9148-2852-3ad43b0654c1/mzvf_1340164239929562385.640x268.h264lc.U.p.m4v
2010 | Selah Sue |  | This World | itunes-assets/Video125/v4/e4/4f/82/e44f826a-f800-3585-10c7-2f6449e2ba12/mzvf_5115975418465175735.1920w.h264lc.U.p.m4v
1986 | The Communards |  | Don't Leave Me This Way (with Sarah Jane Morris) | itunes-assets/Video116/v4/ac/9f/00/ac9f0027-0f70-1a83-5e8e-947328005aeb/mzvf_2957502908412855082.640x480.h264lc.U.p.m4v
1988 | Erasure |  | A Little Respect | itunes-assets/Video118/v4/14/f1/da/14f1da15-6adb-2784-91e3-e9339607ad99/mzvf_2395858583828036406.640x480.h264lc.U.p.m4v
1982 | Dexys Midnight Runners |  | Come On Eileen | itunes-assets/Video112/v4/6d/56/f5/6d56f5cb-5794-b3f2-e1f2-ce9a82cdbf36/mzvf_1546576547556239948.1920w.h264lc.U.p.m4v
1982 | Madness |  | Our House | itunes-assets/Video221/v4/55/01/d3/5501d3fe-8812-b2fb-95f6-a23ae5c9840b/mzvf_11111544603830711096.640x480.h264lc.U.p.m4v
1986 | Mel & Kim |  | Showing Out (Get Fresh At the Weekend) [7''Version] | itunes-assets/Video211/v4/e9/98/b5/e998b595-d8f6-4833-69b3-5c1d34646415/mzvf_9874317651164055895.640x480.h264lc.U.p.m4v
1988 | Yazz |  | The Only Way Is Up | itunes-assets/Video118/v4/43/d8/56/43d856de-7db3-d932-7b5c-c019071e1818/mzvf_2305218664762396830.640x478.h264lc.U.p.m4v
1989 | Black Box |  | Ride on Time | itunes-assets/Video123/v4/93/4a/1f/934a1fdc-b495-9380-2ecc-66286e34c258/mzvf_16604363480646563984.1920w.h264lc.U.p.m4v
1983 | Gazebo |  | I Like Chopin | itunes-assets/Video126/v4/5e/a3/50/5ea3506d-4e46-6418-6e6a-8ba3bb870b6b/mzvf_16169346972890419784.720w.h264lc.U.p.m4v
1994 | Whigfield |  | Saturday Night | itunes-assets/Video115/v4/cb/6c/7a/cb6c7aba-97d2-5b68-db03-192ff21efbbc/mzvf_5669689876213494229.640x360.h264lc.U.p.m4v
1997 | No Mercy |  | Please Don't Go | itunes-assets/Video116/v4/84/b3/81/84b381ad-95dc-5eb0-2280-dd23cc34aca3/mzvf_8791853135322884716.720w.h264lc.U.p.m4v
1994 | East 17 |  | Stay Another Day | itunes-assets/Video123/v4/96/f5/e8/96f5e89d-5de8-438d-6545-c8cb218b94b7/mzvf_12979743091478823598.1920w.h264lc.U.p.m4v
1995 | Take That |  | Back for Good | itunes-assets/Video113/v4/3f/e4/8a/3fe48a05-fcef-1e24-da58-6c2d37fa37ab/mzvf_3266826236928351802.1920w.h264lc.U.p.m4v
1999 | Westlife |  | Swear It Again | itunes-assets/Video115/v4/f3/3c/31/f33c3184-c813-2b45-9c83-7272e4c172a2/mzvf_7290110064856545224.640x464.h264lc.U.p.m4v
1998 | Steps |  | Tragedy | itunes-assets/Video113/v4/60/72/54/60725466-0f1c-ef58-caac-45d4e7059ed8/mzvf_6051221050588771264.1920w.h264lc.U.p.m4v
2008 | Kat DeLuna |  | Whine Up (feat. Elephant Man) | itunes-assets/Video114/v4/5a/e3/e6/5ae3e638-2637-f954-9255-031786a60f70/mzvf_3018400069517044910.640x464.h264lc.U.p.m4v
2009 | Agnes |  | Release Me | itunes-assets/Video211/v4/5f/19/d5/5f19d55b-3d20-1546-ffb2-12070cbd6fd1/mzvf_11814534530898990462.1920w.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprap",
    origin: "fr",
    list: `
2002 | 113 |  | Au summum | itunes-assets/Video118/v4/3e/52/52/3e5252a4-ba6d-b86a-dbd0-4804997e2d6a/mzvf_8456173122729421575.720w.h264lc.U.p.m4v
1999 | 113 |  | Tonton du bled | itunes-assets/Video221/v4/fa/4d/67/fa4d67c3-5680-74a4-26c0-146a653cc3cc/mzvf_9762151382209535653.1920w.h264lc.U.p.m4v
2017 | Dadju |  | Bob Marley | itunes-assets/Video115/v4/c2/ec/b0/c2ecb07f-25fc-86c6-d79e-e1d7045f6d98/mzvf_7375191906236245309.1920w.h264lc.U.p.m4v
2009 | Orelsan |  | Différent | itunes-assets/Video115/v4/00/6b/51/006b519e-177e-bb88-271e-1cb43d6259f2/mzvf_4308525826474658941.640x360.h264lc.U.p.m4v
2017 | Orelsan |  | La pluie (feat. Stromae) | itunes-assets/Video211/v4/db/06/32/db0632a6-2fba-2b25-3db1-348d9d8fcdfc/mzvf_12855269017188692767.1920w.h264lc.U.p.m4v
2013 | IAM |  | Les Raisons De La Colère | itunes-assets/Video115/v4/78/e8/af/78e8af78-e92b-a066-0a68-403ed2a97962/mzvf_1327086096386506094.640x268.h264lc.U.p.m4v
1993 | IAM |  | Je danse le Mia | itunes-assets/Video125/v4/b1/e8/45/b1e84594-2011-a27f-96e7-884ceaeec490/mzvf_7967443211664966190.640x480.h264lc.U.p.m4v
2003 | MC Solaar |  | Inch'allah | itunes-assets/Video123/v4/cb/62/61/cb626129-df40-aff6-404f-7714b13a6f98/mzvf_1528545050431582089.640x360.h264lc.U.p.m4v
2001 | MC Solaar |  | Hasta la Vista | itunes-assets/Video123/v4/6b/c2/2a/6bc22a8e-14be-7327-acf3-956f186cb81c/mzvf_1109226287193668144.640x360.h264lc.U.p.m4v
1998 | Manau |  | La tribu de Dana | itunes-assets/Video221/v4/96/d5/fe/96d5fec6-0da9-135b-0992-f2d134802bff/mzvf_3432255715249661663.1920w.h264lc.U.p.m4v
2015 | Booba |  | 92i veyron | itunes-assets/Video123/v4/39/30/5c/39305c2a-d518-126a-39f5-add219e80450/mzvf_2007680965696443367.1920w.h264lc.U.p.m4v
2018 | Jul |  | Toto et Ninetta | itunes-assets/Video116/v4/52/99/74/52997494-27fa-f6ea-eefb-3aff37cd2608/mzvf_6713437710234316201.1920w.h264lc.U.p.m4v
2015 | Nekfeu |  | Ma dope | itunes-assets/Video116/v4/0d/71/2c/0d712c65-958b-9106-b520-afaad987544d/mzvf_7511447554182791817.1920w.h264lc.U.p.m4v
2015 | Nekfeu |  | On verra | itunes-assets/Video126/v4/81/8b/6d/818b6de6-5ae4-8695-5408-a0362706982a/mzvf_12566596683619769692.1920w.h264lc.U.p.m4v
2018 | Soprano |  | À la vie à l'amour | itunes-assets/Video128/v4/a1/51/c4/a151c4eb-96c5-ebb8-0d8f-3bd187f64397/mzvf_6703147566230061295.1920w.h264lc.U.p.m4v
2014 | Soprano |  | Clown | itunes-assets/Video118/v4/b4/67/f2/b467f271-c7bc-4fbf-b77a-79b5aa06b199/mzvf_3932635424178287028.1920w.h264lc.U.p.m4v
2010 | Sexion d'Assaut |  | Casquette à l'envers | itunes-assets/Video115/v4/a6/88/81/a688816e-2853-573b-d812-9d96705c6ec8/mzvf_3086808308322099222.640x344.h264lc.U.p.m4v
2010 | Sexion d'Assaut | sexion d assaut | Désolé | itunes-assets/Video115/v4/04/39/23/04392360-7425-ce5f-4fbe-207cc34354a2/mzvf_4720425089175594211.640x264.h264lc.U.p.m4v
2014 | Black M |  | Mme Pavoshko | itunes-assets/Video114/v4/47/02/0d/47020df3-7e40-79b9-78ee-63b894e9fbf8/mzvf_3745865140831527342.1920w.h264lc.U.p.m4v
2014 | Black M |  | Sur ma route | itunes-assets/Video124/v4/3d/c0/1f/3dc01f63-4532-2b99-0e93-d0007a795e3b/mzvf_1171539595711992189.1920w.h264lc.U.p.m4v
2017 | Bigflo & Oli | bigflo et oli | Dommage | itunes-assets/Video118/v4/35/5c/50/355c502c-d13c-e2f9-b2fe-e46394b89ee8/mzvf_1255296701864716265.1920w.h264lc.U.p.m4v
2019 | Bigflo & Oli | bigflo et oli | Promesses | itunes-assets/Video113/v4/94/89/44/94894453-9f07-7ae6-b8f8-8bb7a823cc21/mzvf_7578778088622160450.1920w.h264lc.U.p.m4v
2006 | Diam's | diams | La Boulette (Génération Nan Nan) | itunes-assets/Video125/v4/13/c1/71/13c1716a-a35e-301e-c32f-94d914dfed65/mzvf_5348257715612853595.640x480.h264lc.U.p.m4v
2006 | Diam's | diams | Confessions Nocturnes | itunes-assets/Video115/v4/4b/46/e0/4b46e07b-e5b6-c5c4-1df7-970c841ef029/mzvf_3712948167914903834.640x360.h264lc.U.p.m4v
2022 | Tiakola |  | La clé | itunes-assets/Video116/v4/09/0a/ea/090aeaf8-67b7-bff1-88e2-9fc4d1929a74/mzvf_4788143540208696325.1920w.h264lc.U.p.m4v
1998 | Fonky Family |  | Sans rémission | itunes-assets/Video128/v4/ef/11/bc/ef11bc7e-8c9b-6963-c80f-d6100b6313bf/mzvf_584736721611173020.640x328.h264lc.U.p.m4v
2001 | Fonky Family |  | Art de rue | itunes-assets/Video221/v4/c9/8f/2e/c98f2ef1-afe9-f18b-533e-a621f9847e99/mzvf_16607533845498960552.1920w.h264lc.U.p.m4v
2004 | Rohff |  | La Puissance | itunes-assets/Video125/v4/bf/9b/f8/bf9bf87e-d7cc-9fc7-8d8b-2384a332c8d4/mzvf_2268967893795773409.640x360.h264lc.U.p.m4v
2001 | Rohff |  | Qui est l'exemple ? | itunes-assets/Video115/v4/36/16/9f/36169fc6-13c1-f488-ea95-e13255fd26dd/mzvf_372009526799969301.640x476.h264lc.U.p.m4v
2018 | Lomepal |  | Yeux disent | itunes-assets/Video128/v4/2e/16/04/2e1604e2-e03f-d935-43d2-1ea208c83535/mzvf_7080531263162199927.1920w.h264lc.U.p.m4v
2018 | Lartiste |  | Mafiosa (feat. Caroliina) | itunes-assets/Video118/v4/7e/95/35/7e953577-0526-0c44-cfa7-7b54b2f16954/mzvf_8608027971361009602.1920w.h264lc.U.p.m4v
2016 | Lartiste |  | Chocolat (feat. Awa Imani) | itunes-assets/Video124/v4/32/33/ac/3233ac72-2b5c-6757-813b-02d808865f3d/mzvf_7992661666374848439.1920w.h264lc.U.p.m4v
1997 | Ménélik |  | Bye Bye (feat. Imane D.) | itunes-assets/Video115/v4/7b/ae/ec/7baeec22-3fb7-1e83-dc25-1ddc84454e14/mzvf_8840138490232679463.640x480.h264lc.U.p.m4v
2009 | La Fouine |  | Du ferme | itunes-assets/Video128/v4/46/34/93/46349343-4ce7-0f48-66c6-c7e5ebee3bfe/mzvf_93062165937755593.640x272.h264lc.U.p.m4v
2011 | La Fouine |  | Papa | itunes-assets/Video128/v4/1b/49/22/1b49229b-c811-ebf6-e565-d3bbe7aaffbd/mzvf_5550389983302261055.640x256.h264lc.U.p.m4v
2000 | Disiz | disiz la peste | J'Pète Les Plombs | itunes-assets/Video118/v4/eb/5a/fe/eb5afe6b-1cbb-e878-5d94-32fa82d87930/mzvf_2967114635584496981.640x360.h264lc.U.p.m4v
2003 | Disiz |  | Jeune de banlieue | itunes-assets/Video118/v4/33/a5/fc/33a5fc12-f261-e5ca-8a89-1f9ff171395b/mzvf_158759138983506276.640x360.h264lc.U.p.m4v
 | Psy 4 de la Rime |  | Visage de la honte | itunes-assets/Video125/v4/60/52/01/605201ce-da10-1910-76df-d2f4574ca974/mzvf_638162721157259157.640x226.h264lc.U.p.m4v
1999 | Saïan Supa Crew | saian supa crew | Angela | itunes-assets/Video115/v4/b5/a8/2e/b5a82e8d-f2d3-a156-8a9c-412d9fae91b0/mzvf_3377213405160919508.640x380.h264lc.U.p.m4v
1998 | Stomy Bugsy |  | Gangster d'amour | itunes-assets/Video114/v4/89/18/aa/8918aa03-df26-347c-c204-ac200b01de72/mzvf_8466817789010573177.640x464.h264lc.U.p.m4v
1996 | Stomy Bugsy |  | Mon papa à moi est un gangster | itunes-assets/Video211/v4/54/bd/75/54bd75cd-4079-65a3-72ab-617e5747e954/mzvf_14800552862643014973.1920w.h264lc.U.p.m4v
2007 | Fatal Bazooka |  | J'aime trop ton boule (Shake ton booty) | itunes-assets/Video211/v4/38/0f/67/380f6715-c7f5-e372-cc9a-cb4346b1aeff/mzvf_15325942801446009474.640x480.h264lc.U.p.m4v
2006 | Fatal Bazooka |  | Fous ta cagoule | itunes-assets/Video211/v4/db/02/18/db0218f7-3fbe-02dc-700d-1598cd1f429e/mzvf_2132658847940983087.640x480.h264lc.U.p.m4v
2008 | Sefyu |  | Molotov 4 | itunes-assets/Video128/v4/87/65/a0/8765a0ed-a8f5-63d1-5328-ac01aeb392ed/mzvf_3495541662334434896.640x480.h264lc.U.p.m4v
2012 | Youssoupha |  | On se connaît | itunes-assets/Video123/v4/41/f3/b8/41f3b81f-1f61-c5ef-dcba-3e6706e24599/mzvf_7731415736837479768.1920w.h264lc.U.p.m4v
2003 | Mafia K'1 Fry | mafia k 1 fry | Pour ceux | itunes-assets/Video114/v4/bf/7d/a2/bf7da230-fa7a-d159-e55b-b034d0e12004/mzvf_496279798592954727.640x480.h264lc.U.p.m4v
2020 | PLK |  | Pilote (feat. Hamza) | itunes-assets/Video124/v4/17/40/1b/17401bf7-53b0-7fab-c934-3b14ea107428/mzvf_13488772696341579483.1920w.h264lc.U.p.m4v
2018 | Dosseh |  | Habitué | itunes-assets/Video125/v4/e4/2c/9a/e42c9aab-9044-120b-1477-fe6bcc4c7e05/mzvf_15370760947030394562.1920w.h264lc.U.p.m4v
2017 | Therapie Taxi | therapie taxi | Hit Sale | itunes-assets/Video118/v4/ca/eb/dd/caebdde4-9a40-5d23-c787-145495b1099e/mzvf_2215919050574887103.1920w.h264lc.U.p.m4v
2017 | Chilla |  | Si j'étais un homme | itunes-assets/Video123/v4/ed/c0/7f/edc07fb9-8c19-8faa-e6f2-12e317f36230/mzvf_461641332294013491.1920w.h264lc.U.p.m4v
2011 | Colonel Reyel |  | Celui | itunes-assets/Video123/v4/6d/2f/8f/6d2f8f61-7237-e7f1-0f5b-f3b345babcb4/mzvf_11809466081669026247.640x360.h264lc.U.p.m4v
 | Reciprok |  | Libres comme l'air... | itunes-assets/Video126/v4/30/aa/60/30aa60fa-da9c-a1a5-b64b-7c8c09b0f17e/mzvf_1642036240546978755.640x480.h264lc.U.p.m4v
1998 | Ärsenik | arsenik | Boxe avec les mots | itunes-assets/Video128/v4/7f/bf/12/7fbf12fb-1ebe-1ddc-2408-5f8d8f38c2c9/mzvf_3878844272583635607.640x476.h264lc.U.p.m4v
1998 | Ärsenik | arsenik | Affaires de famille (feat. Doc Gynéco) | itunes-assets/Video115/v4/ee/2e/24/ee2e2425-62e0-a5fe-0e50-2de04f6df2fa/mzvf_811495609664334927.640x396.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprap",
    origin: "us",
    list: `
2013 | Eminem |  | Rap God | itunes-assets/Video124/v4/db/bd/ef/dbbdeff1-5844-8b02-476a-098f1b5bb9c8/mzvf_3700420558321309096.1920w.h264lc.U.p.m4v
2000 | Eminem |  | Stan | itunes-assets/Video122/v4/5b/1c/f1/5b1cf1f9-ce71-888b-ecd7-1b84261d36f7/mzvf_188122443604353665.1920w.h264lc.U.p.m4v
2007 | Snoop Dogg | snoop | Sensual Seduction | itunes-assets/Video116/v4/9a/1b/36/9a1b3664-0507-16e6-82bb-e648ac143204/mzvf_2302440478673688040.1920w.h264lc.U.p.m4v
2004 | Snoop Dogg | snoop | Drop It Like It's Hot | itunes-assets/Video122/v4/f1/18/51/f1185184-9bce-0550-1a71-68733ea9d760/mzvf_16043931849375427690.1920w.h264lc.U.p.m4v
2007 | 50 Cent |  | Ayo Technology | itunes-assets/Video114/v4/4a/bb/8e/4abb8ef8-99a2-b643-dba0-ab39115c28ef/mzvf_12282684487404136910.640x288.h264lc.U.p.m4v
2005 | 50 Cent |  | Candy Shop | itunes-assets/Video114/v4/42/f4/6b/42f46b71-43a9-b6d5-8d14-3c09bfabc14b/mzvf_4209408969406057592.640x480.h264lc.U.p.m4v
1999 | Dr. Dre | dr dre | Forgot About Dre | itunes-assets/Video126/v4/14/7e/2d/147e2d52-8149-d067-9bd0-a34b364f3580/mzvf_1603326158378130610.640x472.h264lc.U.p.m4v
1999 | Dr. Dre | dr dre | The Next Episode | itunes-assets/Video126/v4/28/c7/a2/28c7a205-234a-4b89-8984-99fcae5994e8/mzvf_14341658724014001179.1920w.h264lc.U.p.m4v
1995 | 2Pac | tupac | Dear Mama | itunes-assets/Video112/v4/0f/4f/79/0f4f79f4-29e7-885a-f1ff-cfe1780dda2a/mzvf_11039278501673535660.640x480.h264lc.U.p.m4v
1996 | 2Pac | tupac | Do For Love | itunes-assets/Video126/v4/93/da/54/93da54d4-0000-6456-6496-c80ed7448379/mzvf_4898544783549806437.1920w.h264lc.U.p.m4v
1997 | The Notorious B.I.G. | biggie | Mo Money Mo Problems (feat. Puff Daddy & Mase) | itunes-assets/Video211/v4/c6/8b/9c/c68b9c2d-1799-40a5-2425-c21fcdbf1771/mzvf_6548184383113106240.640x480.h264lc.U.p.m4v
1994 | The Notorious B.I.G. | notorious big, biggie | Juicy | itunes-assets/Video115/v4/30/35/22/3035221b-d3e8-3dd7-d217-4259620155c7/mzvf_3399340801086057718.640x368.h264lc.U.p.m4v
2008 | Kanye West | ye | Heartless | itunes-assets/Video125/v4/34/37/d2/3437d2a8-0c99-a15b-fa7d-7bff9b25cbbb/mzvf_11668248260621861341.640x456.h264lc.U.p.m4v
2010 | Kanye West | kanye, ye | Runaway | itunes-assets/Video113/v4/c1/b5/a3/c1b5a359-415f-2a67-da88-48b5643ba68a/mzvf_4337855227447975823.640x358.h264lc.U.p.m4v
2009 | JAY-Z | jay z | Run This Town | itunes-assets/Video116/v4/63/71/14/637114cb-3432-5d15-62de-1b08a39d84a3/mzvf_12927364281079392885.720w.h264lc.U.p.m4v
2003 | JAY-Z | jay z | Dirt Off Your Shoulder | itunes-assets/Video123/v4/dc/14/70/dc14700f-9bb3-eb07-539b-a913cc501dd2/mzvf_13071071636277253216.640x472.h264lc.U.p.m4v
2024 | Kendrick Lamar |  | luther | itunes-assets/Video211/v4/9c/1f/b4/9c1fb45e-2d6f-dfec-417e-505888393068/mzvf_8741738360778228765.1920w.h264lc.U.p.m4v
2016 | Travis Scott |  | BUTTERFLY EFFECT | itunes-assets/Video128/v4/7b/48/41/7b4841b9-61ba-5ec4-ac45-9d28c15c2a4d/mzvf_5241717596520291660.1920w.h264lc.U.p.m4v
1995 | Coolio |  | Gangsta's Paradise | itunes-assets/Video116/v4/fa/1e/e9/fa1ee911-5bb3-46fd-c6cd-03e7a169085c/mzvf_5843098153996948106.640x464.h264lc.U.p.m4v
2019 | Lil Nas X |  | Panini | itunes-assets/Video112/v4/96/1e/f8/961ef82f-470c-1817-0304-79e806b671b3/mzvf_5569269727307793181.1920w.h264lc.U.p.m4v
2000 | Cypress Hill |  | (Rock) Superstar (feat. Chino Moreno & Everlast) | itunes-assets/Video126/v4/b5/e0/50/b5e05052-ccc1-488a-35fd-9dea35db3b17/mzvf_10826489226048221528.640x480.h264lc.U.p.m4v
2003 | Outkast |  | Hey Ya! | itunes-assets/Video123/v4/c8/d9/a3/c8d9a3ea-3fa2-790b-6169-cfe50ef0f490/mzvf_6185779358819871758.640x464.h264lc.U.p.m4v
2000 | Outkast |  | Ms. Jackson | itunes-assets/Video114/v4/f6/28/aa/f628aaa2-0fcc-8db0-b429-96af90351b23/mzvf_8503789486865387852.1920w.h264lc.U.p.m4v
1990 | Vanilla Ice |  | Ice Ice Baby | itunes-assets/Video112/v4/39/0d/04/390d0452-1010-10f6-1e2f-fe2f1647284a/mzvf_15232889612601647458.1920w.h264lc.U.p.m4v
1990 | MC Hammer |  | U Can't Touch This | itunes-assets/Video116/v4/24/fe/2e/24fe2e78-fce5-9030-8ae8-8ab69cdb334e/mzvf_302957783223832992.1920w.h264lc.U.p.m4v
1992 | House of Pain |  | Jump Around | itunes-assets/Video122/v4/08/a8/2a/08a82a0e-157d-ccb8-e19b-b87b2d21a7e5/mzvf_15270767405058987343.1920w.h264lc.U.p.m4v
2011 | Macklemore |  | Can't Hold Us (feat. Ray Dalton) | itunes-assets/Video122/v4/6a/bf/52/6abf52cc-91e6-eaba-edda-eb01f6d1c87a/mzvf_2591672689265922719.1920w.h264lc.U.p.m4v
2019 | Post Malone |  | Circles | itunes-assets/Video123/v4/69/24/20/692420ff-badf-ea3c-6dd3-ed0f2b42b1a3/mzvf_6320451650183790985.1920w.h264lc.U.p.m4v
2018 | Post Malone |  | Sunflower | itunes-assets/Video221/v4/45/ed/92/45ed92a9-ea14-2e29-bb09-9a317279bf6a/mzvf_8854186558197081921.1920w.h264lc.U.p.m4v
1994 | Warren G |  | Regulate | itunes-assets/Video123/v4/33/2a/c1/332ac1af-db0a-ebfc-a6d5-a4c09cf1c6b9/mzvf_9201597114538124735.640x480.h264lc.U.p.m4v
2002 | Missy Elliott |  | Work It | itunes-assets/Video113/v4/fa/2d/3b/fa2d3b75-244c-2669-d222-97fac8f21f36/mzvf_18142228483475066254.640x320.h264lc.U.p.m4v
2007 | Flo Rida |  | Low (feat. T-Pain) | itunes-assets/Video122/v4/21/b8/d7/21b8d711-f223-6164-97f1-3b8cfef899bf/mzvf_16271463331409751467.640x272.h264lc.U.p.m4v
2012 | Flo Rida |  | Whistle | itunes-assets/Video221/v4/c5/f3/be/c5f3befe-a0d3-e12d-b4f0-e47bcf225df8/mzvf_3821486534150781330.1920w.h264lc.U.p.m4v
1994 | Beastie Boys |  | Sabotage | itunes-assets/Video221/v4/7d/71/3b/7d713bb6-c83f-cd32-b198-e7ccc293ef91/mzvf_1947535973073274192.1920w.h264lc.U.p.m4v
1986 | Beastie Boys |  | No Sleep Till Brooklyn | itunes-assets/Video124/v4/ef/47/c4/ef47c4fd-de76-3c73-e511-47b1a9441379/mzvf_7965599455686351776.1920w.h264lc.U.p.m4v
2011 | Wiz Khalifa |  | Roll Up | itunes-assets/Video211/v4/f6/29/75/f62975d9-9f50-5949-640a-5644095447ad/mzvf_2718044153252173895.1920w.h264lc.U.p.m4v
2020 | Cardi B |  | WAP (feat. Megan Thee Stallion) | itunes-assets/Video124/v4/f2/ba/40/f2ba40af-676a-8655-13a2-2534aa9633f0/mzvf_16284042996996313543.1920w.h264lc.U.p.m4v
2018 | Drake |  | Nice For What | itunes-assets/Video118/v4/ca/35/d9/ca35d982-0d24-499c-1d01-22198ad41bfc/mzvf_4986878721461479727.1920w.h264lc.U.p.m4v
1997 | Will Smith |  | Miami | itunes-assets/Video126/v4/ec/99/84/ec998410-6101-07a9-ff07-15b8a13f4aae/mzvf_7615658275658670643.640x480.h264lc.U.p.m4v
1986 | Run-DMC | run dmc | It's Tricky | itunes-assets/Video126/v4/4d/37/31/4d3731f9-69ff-159b-2b9e-94d3a26e0067/mzvf_6360922012575167182.1920w.h264lc.U.p.m4v
1988 | N.W.A. | nwa | Express Yourself | itunes-assets/Video116/v4/70/f5/d7/70f5d717-d854-7672-edb1-83964a08e5e2/mzvf_2447284313278799164.1920w.h264lc.U.p.m4v
1992 | Ice Cube |  | It Was A Good Day | itunes-assets/Video122/v4/d6/97/3e/d6973ecc-5c23-6378-2f40-2952e756ce12/mzvf_15028981717925550324.1920w.h264lc.U.p.m4v
1992 | Naughty By Nature |  | Hip Hop Hooray | itunes-assets/Video116/v4/30/ff/a0/30ffa038-93c5-baab-2f02-d3d04a25d0a9/mzvf_8738199675224522896.640x464.h264lc.U.p.m4v
1993 | Wu-Tang Clan | wu tang clan | C.R.E.A.M. (Cash Rules Everything Around Me) | itunes-assets/Video125/v4/88/88/51/888851a8-2409-fe3c-eaf8-69a0b23f15b5/mzvf_8524165065741770154.640x360.h264lc.U.p.m4v
2000 | Wu-Tang Clan | wu tang clan | Gravel Pit (feat. RZA, Method Man, Ghostface Killah, Raekwon & U-God) | itunes-assets/Video116/v4/68/61/98/68619853-a3f8-fffa-085f-c89b722fa153/mzvf_3614141584573899961.1920w.h264lc.U.p.m4v
2003 | Nas |  | Made You Look | itunes-assets/Video116/v4/fb/bb/ad/fbbbada9-ce3a-9a34-5532-f1269965d5dd/mzvf_12120083808795062463.1920w.h264lc.U.p.m4v
1989 | De La Soul |  | Me Myself and I | itunes-assets/Video126/v4/f1/07/23/f1072385-eccf-90d4-ffa6-b4aad672d14d/mzvf_11787346478581258693.1920w.h264lc.U.p.m4v
1998 | Lauryn Hill |  | Doo Wop (That Thing) | itunes-assets/Video211/v4/b1/52/8c/b1528ced-9be1-2034-ea06-ab04aa3bef02/mzvf_18115687007745753956.1920w.h264lc.U.p.m4v
2002 | DMX |  | X Gon' Give It To Ya | itunes-assets/Video122/v4/5d/8b/74/5d8b74e8-f9cc-e6d1-73fe-73b28fac532d/mzvf_13626841224827549576.1920w.h264lc.U.p.m4v
1999 | DMX |  | Party Up | itunes-assets/Video122/v4/2d/c2/b3/2dc2b33e-3d68-5cd5-6ce3-dfeca924ce14/mzvf_8361512594262230351.1920w.h264lc.U.p.m4v
2001 | Ja Rule |  | Always On Time | itunes-assets/Video126/v4/c2/d5/27/c2d527f1-c14e-e26d-d9f8-c46a38a81588/mzvf_9745925081089720397.1920w.h264lc.U.p.m4v
2005 | Busta Rhymes |  | Touch It | itunes-assets/Video115/v4/4a/21/36/4a213664-a5ba-546a-0a3f-b903e118b2f6/mzvf_5473911223517911633.640x448.h264lc.U.p.m4v
1997 | Busta Rhymes |  | Put Your Hands Where My Eyes Could See (feat. Jamal) | itunes-assets/Video125/v4/ee/d5/e3/eed5e3dc-ef1d-a41f-4e21-bd7799386357/mzvf_4387168388933594269.640x480.h264lc.U.p.m4v
2006 | Ludacris |  | Money Maker | itunes-assets/Video122/v4/7b/c0/da/7bc0da5f-f1cf-77c1-0b6f-32f31b707160/mzvf_6040146626016899514.1920w.h264lc.U.p.m4v
2003 | Ludacris |  | Stand Up | itunes-assets/Video112/v4/4a/c9/47/4ac94773-9885-8376-ea8e-df5d1ef50c58/mzvf_13913366553671682563.1920w.h264lc.U.p.m4v
2002 | Lil Jon |  | Get Low | itunes-assets/Video125/v4/e4/a1/3b/e4a13b36-60a2-e6b5-bcb5-48f13c36999f/mzvf_3250992499674698686.640x352.h264lc.U.p.m4v
2004 | Terror Squad |  | Lean Back | itunes-assets/Video122/v4/50/05/36/5005365d-cefe-3dd0-c227-c6a8bf685bc6/mzvf_9291882127889186039.1920w.h264lc.U.p.m4v
2005 | Chamillionaire |  | Ridin' | itunes-assets/Video126/v4/5a/8c/c4/5a8cc40a-d942-91f3-1840-3212ea8f59d7/mzvf_18203692629104187496.1920w.h264lc.U.p.m4v
2007 | Timbaland |  | The Way I Are | itunes-assets/Video112/v4/53/bf/f5/53bff547-1ef3-8dfd-bc9c-f3da9dd6ee79/mzvf_10586940361106501085.1920w.h264lc.U.p.m4v
2007 | T-Pain | t pain | Buy U a Drank (Shawty Snappin') (feat. Yung Joc) | itunes-assets/Video114/v4/80/fd/dd/80fddddc-5eb6-b8dc-aa26-73b3ed18688d/mzvf_10646068345367718453.1920w.h264lc.U.p.m4v
2008 | Lil Wayne |  | Lollipop | itunes-assets/Video112/v4/57/87/bb/5787bbb8-9fc8-409e-3f6c-266c4eb9670f/mzvf_17175783442700658958.1920w.h264lc.U.p.m4v
2008 | Kid Cudi |  | Day 'N' Nite (Nightmare) | itunes-assets/Video122/v4/be/2e/be/be2ebe86-cf31-ff2f-e591-b72a9ce5e795/mzvf_15984231446894233574.1920w.h264lc.U.p.m4v
2009 | Kid Cudi |  | Pursuit Of Happiness (Nightmare) | itunes-assets/Video122/v4/9f/24/c1/9f24c175-1d20-951c-f96c-cdf5f55b1b28/mzvf_12912723057229363942.1920w.h264lc.U.p.m4v
2010 | B.o.B | bob, b o b | Airplanes (feat. Hayley Williams of Paramore) | itunes-assets/Video118/v4/06/ea/96/06ea9694-86e9-92e4-3366-2b2b9bcd6e7a/mzvf_7553084706007046131.1920w.h264lc.U.p.m4v
2015 | Desiigner |  | Panda | itunes-assets/Video125/v4/a6/ad/a9/a6ada90e-4ba3-14cd-b9da-eff1cb053df0/mzvf_7887055677965381774.1920w.h264lc.U.p.m4v
2018 | XXXTENTACION | xxxtentacion | SAD! | itunes-assets/Video115/v4/b1/80/c5/b180c53d-06ce-62df-0ce6-028aade128e3/mzvf_5595941368422935315.1920w.h264lc.U.p.m4v
2015 | G-Eazy | g eazy | Me, Myself & I | itunes-assets/Video124/v4/2d/47/78/2d477852-a2e6-6d76-b31f-e679b484be90/mzvf_7420189053809767600.1920w.h264lc.U.p.m4v
1991 | Marky Mark |  | Good Vibrations | itunes-assets/Video122/v4/7f/c3/a5/7fc3a5ed-8e3d-dd3a-6d5a-610ac5666c0f/mzvf_13234998791274958776.1920w.h264lc.U.p.m4v
1989 | Tone-Loc | tone loc | Funky Cold Medina | itunes-assets/Video118/v4/89/3a/41/893a417e-ccf6-9f3d-70ea-f8815a726ad6/mzvf_1412067299903125546.640x464.h264lc.U.p.m4v
1987 | Salt-N-Pepa | salt n pepa | Push It | itunes-assets/Video112/v4/02/1a/3c/021a3c64-5dc0-5282-765f-32f052d76159/mzvf_15395570667007556455.1920w.h264lc.U.p.m4v
1986 | Salt-N-Pepa |  | Shoop | itunes-assets/Video126/v4/4a/cb/ca/4acbca04-cfdb-c2b3-6898-ba656d591388/mzvf_2368851996685635638.1920w.h264lc.U.p.m4v
1995 | Skee-Lo | skee lo | I Wish | itunes-assets/Video211/v4/28/e1/b3/28e1b3fc-6fef-482c-f6b7-e2d40d3e8911/mzvf_6936740911819204660.1920w.h264lc.U.p.m4v
1999 | Bloodhound Gang | the bloodhound gang | The Bad Touch | itunes-assets/Video115/v4/86/99/cd/8699cdde-f905-243c-3b09-d843eaf45f76/mzvf_17735495163507427820.640x376.h264lc.U.p.m4v
1988 | Rob Base |  | It Takes Two (Re-Recorded / Remastered) | itunes-assets/Video115/v4/a1/53/9f/a1539fd9-fb28-a619-a852-077165efaf4d/mzvf_6367232931178988220.640x480.h264lc.U.p.m4v
2011 | Gym Class Heroes |  | Stereo Hearts (feat. Adam Levine) | itunes-assets/Video125/v4/fd/2b/cd/fd2bcdca-b60d-a184-4001-0bbadb89bdfc/mzvf_3977712067627961642.720w.h264lc.U.p.m4v
2010 | Far East Movement |  | Like A G6 | itunes-assets/Video128/v4/11/8e/0b/118e0b11-6b14-fd11-e25c-8203f9caed34/mzvf_7521391924755424765.640x320.h264lc.U.p.m4v
2020 | Internet Money |  | Lemonade (feat. NAV) | itunes-assets/Video126/v4/25/d8/ef/25d8efac-324e-35e6-a9e2-10157fd9d479/mzvf_9454513627052482510.1920w.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprap",
    origin: "world",
    list: `
2009 | Dizzee Rascal |  | Bonkers | itunes-assets/Video125/v4/12/0c/68/120c68dd-a650-1bc1-110e-346eaa836197/mzvf_2762816140413117942.640x352.h264lc.U.p.m4v
2009 | K'naan | knaan | Wavin' Flag | itunes-assets/Video115/v4/d4/ae/c2/d4aec201-9ee6-56d0-a184-c295fb596a8d/mzvf_17505380864055532854.1920w.h264lc.U.p.m4v
2010 | Die Antwoord |  | Enter The Ninja | itunes-assets/Video125/v4/2d/72/a3/2d72a32c-3a05-3ff9-0e2c-ec86f245f920/mzvf_4587115768664966989.640x476.h264lc.U.p.m4v
2007 | James Deano |  | Les Blancs Ne Savent Pas Danser | itunes-assets/Video128/v4/6b/06/35/6b063563-70bb-4de4-1a73-bf548dafd64a/mzvf_2003769024462711671.640x416.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprock",
    origin: "fr",
    list: `
2022 | Phoenix |  | Alpha Zulu | itunes-assets/Video112/v4/7c/7c/ee/7c7ceef0-b9b0-ac82-1aea-8fa429ce5480/mzvf_17522786349175166019.1920w.h264lc.U.p.m4v
2017 | Indochine |  | La vie est belle | itunes-assets/Video124/v4/e1/9c/ea/e19ceaac-579e-2e9d-e9d6-f70669968340/mzvf_3808569198221119325.1920w.h264lc.U.p.m4v
2002 | Indochine |  | Marilyn | itunes-assets/Video124/v4/c6/96/9d/c6969d0f-e524-afce-36e2-5d723c85fa24/mzvf_8897143209264224496.1920w.h264lc.U.p.m4v
1984 | Téléphone | telephone | Un autre monde | itunes-assets/Video128/v4/14/ab/07/14ab07c9-0b0e-2248-7c61-99e9e60d5798/mzvf_7875343340287673163.640x480.h264lc.U.p.m4v
1984 | Téléphone |  | Le Jour s'est levé | itunes-assets/Video211/v4/a8/af/04/a8af04e8-d56e-d2c0-5ba3-103f609db803/mzvf_13466478988308745267.640x480.h264lc.U.p.m4v
1997 | Louise Attaque |  | Léa | itunes-assets/Video116/v4/0a/18/1d/0a181dad-94aa-5965-ae81-d2cbf42359dc/mzvf_5349005727042846079.1920w.h264lc.U.p.m4v
1997 | Louise Attaque |  | Les nuits parisiennes | itunes-assets/Video125/v4/58/bf/31/58bf3175-a03f-fd15-27b2-4993b7c1b8c8/mzvf_373794183908718755.1920w.h264lc.U.p.m4v
2006 | Superbus |  | Butterfly | itunes-assets/Video113/v4/cd/c5/fa/cdc5fa3a-d237-82b5-0932-ac09c18e0776/mzvf_133627350312491003.720w.h264lc.U.p.m4v
2006 | Superbus |  | Lola | itunes-assets/Video221/v4/67/76/2f/67762f51-f9a3-cdf5-a172-4399ef27f743/mzvf_1752076904348250339.1920w.h264lc.U.p.m4v
2005 | BB Brunes |  | Le gang | itunes-assets/Video118/v4/c1/db/f6/c1dbf68c-a59a-55e2-d209-c4509763eb20/mzvf_1220292910915146229.640x480.h264lc.U.p.m4v
2007 | BB Brunes |  | Dis-moi | itunes-assets/Video118/v4/ca/03/ce/ca03ce2a-d0e5-e7a6-ec9e-203796e7d609/mzvf_1794191288116720732.640x384.h264lc.U.p.m4v
2003 | Kyo |  | Le chemin (feat. Sita) | itunes-assets/Video123/v4/c9/cf/ca/c9cfca7e-0267-c057-e64b-4392ac52f662/mzvf_8941855225695460060.1920w.h264lc.U.p.m4v
2004 | Kyo |  | Je saigne encore | itunes-assets/Video116/v4/fd/00/df/fd00dfeb-7688-05c4-041a-cb118f8f6cc6/mzvf_289921491666900496.1920w.h264lc.U.p.m4v
1987 | Mano Negra |  | King Kong Five | itunes-assets/Video221/v4/28/d4/40/28d4409f-9d03-3489-339e-49a12ac4bc0b/mzvf_2507437587644285301.1920w.h264lc.U.p.m4v
1988 | Niagara |  | Soleil d'hiver | itunes-assets/Video221/v4/5a/6a/9f/5a6a9f31-0e85-5d9e-e22e-526a0125767b/mzvf_13547870032079683665.1920w.h264lc.U.p.m4v
1990 | Niagara |  | Pendant que les champs brûlent | itunes-assets/Video116/v4/3c/44/32/3c443299-3807-6f50-e79a-b18254f8c993/mzvf_16586469458592036276.1920w.h264lc.U.p.m4v
2011 | Shaka Ponk |  | I'm Picky | itunes-assets/Video114/v4/2f/70/f5/2f70f529-1eff-203c-d972-4662adfc4212/mzvf_508701794879312872.1920w.h264lc.U.p.m4v
2011 | Shaka Ponk |  | Let's Bang | itunes-assets/Video123/v4/7e/fe/f4/7efef4fb-dc58-4608-a010-bea07be39e9d/mzvf_6945623249129963257.1920w.h264lc.U.p.m4v
2021 | Gojira |  | Amazonia | itunes-assets/Video124/v4/a2/e6/63/a2e6630a-e3ad-20d7-d17c-d36de35f48d9/mzvf_15898232414065216782.1920w.h264lc.U.p.m4v
2012 | Gojira |  | L'enfant sauvage | itunes-assets/Video118/v4/91/45/36/9145360c-ee79-7d30-030a-c19e3f8fadf3/mzvf_2818698875258523301.1920w.h264lc.U.p.m4v
2012 | Skip the Use |  | Ghost | itunes-assets/Video128/v4/d5/55/dc/d555dc01-7df8-7042-1b8d-78b971ee319c/mzvf_1693331390608173487.1920w.h264lc.U.p.m4v
2013 | Skip the Use |  | Nameless World | itunes-assets/Video114/v4/3e/29/cd/3e29cd10-688a-fdd9-1c99-2304d9aa4c7b/mzvf_4032232156027020801.1920w.h264lc.U.p.m4v
1986 | Les Rita Mitsouko | rita mitsouko | C'est comme ça | itunes-assets/Video113/v4/93/b9/5e/93b95e00-c0dd-9337-956a-07fdef7da2bb/mzvf_5385244955971756431.1920w.h264lc.U.p.m4v
1986 | Les Rita Mitsouko | rita mitsouko | Andy | itunes-assets/Video123/v4/04/dd/e0/04dde09c-573d-a56f-4320-52e17c34ab3b/mzvf_16318643191747994000.1920w.h264lc.U.p.m4v
2003 | Mickey 3D |  | Respire | itunes-assets/Video115/v4/49/75/ad/4975add1-c055-5660-3adf-04909c14ede0/mzvf_6536925768745293489.640x364.h264lc.U.p.m4v
2005 | Mickey 3D |  | Matador | itunes-assets/Video126/v4/e4/a3/3c/e4a33c73-048a-695c-95e7-9c24bec3f6c0/mzvf_2617444592681398071.640x332.h264lc.U.p.m4v
2005 | Dionysos |  | Tes lacets sont des fées | itunes-assets/Video115/v4/90/3f/a0/903fa022-dfd9-ad48-cb8f-a2b5ef6d4196/mzvf_6787666877301628100.640x360.h264lc.U.p.m4v
2002 | Dionysos |  | Song For Jedi | itunes-assets/Video126/v4/62/70/a2/6270a28a-8173-8c79-bada-029041143554/mzvf_272185053518420446.1920w.h264lc.U.p.m4v
2004 | Luke |  | La sentinelle | itunes-assets/Video125/v4/93/75/98/937598b6-2ad1-4377-91f9-aeb8e4b3086a/mzvf_6378516057051804971.640x454.h264lc.U.p.m4v
1996 | Noir Désir |  | Un jour en France | itunes-assets/Video113/v4/95/72/94/957294d8-9fbf-83c0-db8d-bb4271c0239b/mzvf_8729568542035433428.640x480.h264lc.U.p.m4v
2001 | Noir Désir |  | Lost | itunes-assets/Video113/v4/22/85/35/2285358c-55ea-0a75-565a-933adc54194d/mzvf_1146398316541122923.640x476.h264lc.U.p.m4v
1998 | Alain Bashung | bashung | La nuit je mens | itunes-assets/Video116/v4/de/c6/35/dec6359d-b679-7296-98a2-795a8dc33e52/mzvf_14169136517525833516.720w.h264lc.U.p.m4v
1991 | Alain Bashung | bashung | Osez Joséphine | itunes-assets/Video221/v4/be/c2/f5/bec2f58b-3b18-fed6-4bf2-eaa5c11727d6/mzvf_7703136864179885627.1920w.h264lc.U.p.m4v
2007 | Les Fatals Picards |  | L'Amour à la française | itunes-assets/Video128/v4/53/fa/26/53fa26b9-603e-b661-27dd-f61fb485bad1/mzvf_8660961850450943883.640x336.h264lc.U.p.m4v
2004 | Les Cowboys Fringants | cowboys fringants | Les étoiles filantes | itunes-assets/Video116/v4/ec/18/a9/ec18a99e-25d0-7390-0c6c-25773857abd9/mzvf_3745310639453302092.640x368.h264lc.U.p.m4v
1998 | Pierpoljak |  | Je sais pas jouer | itunes-assets/Video125/v4/ca/cc/37/cacc37f3-3857-06be-51d9-140944c6ae47/mzvf_1856719987227903527.640x480.h264lc.U.p.m4v
1993 | Billy Ze Kick |  | Mangez-moi ! Mangez-moi ! | itunes-assets/Video128/v4/bf/98/c5/bf98c5ae-5993-76f5-b8ef-7e55d2871c33/mzvf_2769014907483303969.640x478.h264lc.U.p.m4v
2006 | Naast |  | Mauvais garçon | itunes-assets/Video125/v4/4d/26/7f/4d267f06-8f5a-f039-3ea4-54db9b00df5a/mzvf_9123249104464642005.640x352.h264lc.U.p.m4v
2007 | Plastiscines |  | Loser | itunes-assets/Video125/v4/68/5b/a6/685ba69b-a6f0-79b4-53a5-11504e0e09a2/mzvf_7022653803864571536.640x376.h264lc.U.p.m4v
2002 | Archive |  | Again | itunes-assets/Video124/v4/ab/d0/72/abd0727a-46c5-741c-6aae-de494f5d00b2/mzvf_17633667568217955196.1920w.h264lc.U.p.m4v
2002 | Carla Bruni |  | Quelqu'un m'a dit | itunes-assets/Video113/v4/3e/31/52/3e3152d4-8094-2654-b272-7b49a284a77b/mzvf_7909268573532865280.640x456.h264lc.U.p.m4v
2021 | Feu! Chatterton | feu chatterton | Monde Nouveau | itunes-assets/Video124/v4/35/3d/0b/353d0b89-58ad-b32d-fc7a-2358d02c237d/mzvf_16442890214900979956.1920w.h264lc.U.p.m4v
2025 | Feu! Chatterton |  | Allons Voir | itunes-assets/Video221/v4/32/87/e4/3287e446-8f55-fa21-1467-50976bb16207/mzvf_9461314621850482966.1920w.h264lc.U.p.m4v
1989 | Jean-Louis Aubert | aubert | Voilà c'est fini | itunes-assets/Video123/v4/94/e6/d3/94e6d345-a725-1a2a-b351-c473f7adecce/mzvf_9533955384789565968.640x480.h264lc.U.p.m4v
1991 | Stephan Eicher |  | Déjeuner en paix | itunes-assets/Video211/v4/2f/33/b8/2f33b8aa-e4a5-af7c-24e4-a1f489b915d3/mzvf_3593783993214681689.1920w.h264lc.U.p.m4v
1985 | Étienne Daho | daho | Tombé pour la France | itunes-assets/Video128/v4/d7/86/24/d78624b0-1b17-d937-eb85-f7bd9b20b0a7/mzvf_5476367360366028482.640x480.h264lc.U.p.m4v
1982 | Bill Baxter |  | Embrasse moi idiot | itunes-assets/Video116/v4/d3/7f/61/d37f610b-1143-52cb-c948-f6407b66a778/mzvf_13403170576330999582.640x480.h264lc.U.p.m4v
1985 | Gamine |  | Voilà Les Anges | itunes-assets/Video128/v4/79/bc/6f/79bc6f63-e08d-f3ec-ba47-bc17a55e8c4b/mzvf_1842197926011205742.640x400.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprock",
    origin: "jp",
    list: `
1989 | X Japan |  | Kurenai | itunes-assets/Video221/v4/d1/10/0e/d1100ea0-553f-8c28-342c-9aa044103f0f/mzvf_8025969201230880919.1920w.h264lc.U.p.m4v
1999 | L'Arc-en-Ciel | larc en ciel | Driver's High | itunes-assets/Video124/v4/c8/8c/70/c88c70c0-90be-3861-e669-c71e7d37d578/mzvf_3700319721635302258.1920w.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprock",
    origin: "us",
    list: `
2005 | Panic! at the Disco | panic at the disco | I Write Sins Not Tragedies | itunes-assets/Video116/v4/88/fd/9f/88fd9fb2-fb4e-d72e-8f8a-4d8a2603f726/mzvf_661901343750552736.640x480.h264lc.U.p.m4v
2018 | Panic! at the Disco | panic at the disco | High Hopes | itunes-assets/Video128/v4/3e/62/f3/3e62f3b7-2147-22a3-2b3a-a77467f568b4/mzvf_6186923040842845340.1920w.h264lc.U.p.m4v
1993 | Nirvana |  | Rape Me | itunes-assets/Video113/v4/46/9d/80/469d8016-83b5-50aa-c096-4385693a9e9b/mzvf_14732409924808330270.640x472.h264lc.U.p.m4v
1991 | Nirvana |  | Lithium | itunes-assets/Video112/v4/3d/5d/c5/3d5dc57d-10d4-dff9-b0ed-c6274b45fd7d/mzvf_15858094040092858984.1920w.h264lc.U.p.m4v
1982 | Toto |  | Africa | itunes-assets/Video126/v4/93/70/cb/9370cb1b-74f1-5a97-7f9f-5d9e92080db4/mzvf_17506846927183031268.1920w.h264lc.U.p.m4v
1982 | Toto |  | Rosanna | itunes-assets/Video116/v4/d9/eb/dc/d9ebdc0c-3490-4322-3e09-ae4c6a52bc60/mzvf_3342222395915394762.1920w.h264lc.U.p.m4v
1991 | Guns N' Roses | guns n roses | Don't Cry (Original) | itunes-assets/Video125/v4/af/52/a5/af52a5b4-b37b-f6ab-9da3-962852d4d98f/mzvf_7710544820143161629.1920w.h264lc.U.p.m4v
1987 | Guns N' Roses | guns n roses | Welcome To The Jungle | itunes-assets/Video125/v4/69/bb/47/69bb4727-bff7-b489-7d53-96a8fdc92fe8/mzvf_7083911182114182670.1920w.h264lc.U.p.m4v
1991 | Metallica |  | Enter Sandman | itunes-assets/Video115/v4/46/8c/a8/468ca832-d4b4-2697-48ad-880b19a418a3/mzvf_11493128386207614423.640x464.h264lc.U.p.m4v
1991 | Metallica |  | Nothing Else Matters | itunes-assets/Video115/v4/0a/08/22/0a082264-26e2-0086-a688-d93ea2d72e8d/mzvf_15163604368397481300.640x464.h264lc.U.p.m4v
2000 | Linkin Park |  | Crawling | itunes-assets/Video116/v4/d9/e3/c0/d9e3c07d-6c82-74c8-5b95-9f65c183921f/mzvf_3198812379925091228.640x272.h264lc.U.p.m4v
2003 | Linkin Park |  | Numb | itunes-assets/Video116/v4/d8/7f/62/d87f6247-6dfe-ff0a-f4f7-db42ce027788/mzvf_13712631624066583526.640x304.h264lc.U.p.m4v
1997 | Green Day |  | Good Riddance (Time of Your Life) | itunes-assets/Video118/v4/9b/ff/44/9bff44bb-e793-408a-10a9-fbfa534f45d2/mzvf_50759317427989135.640x480.h264lc.U.p.m4v
2008 | Green Day |  | Know Your Enemy | itunes-assets/Video115/v4/a3/d3/1b/a3d31beb-1194-1296-86bd-7b88a49558a0/mzvf_5699497571512180993.640x256.h264lc.U.p.m4v
2002 | Red Hot Chili Peppers | rhcp | Can't Stop | itunes-assets/Video125/v4/3a/12/dd/3a12dd75-7a07-0c2a-6dc3-d2e8c44aa618/mzvf_7805434451392209974.640x432.h264lc.U.p.m4v
2002 | Red Hot Chili Peppers | rhcp | By the Way | itunes-assets/Video115/v4/9c/cf/f8/9ccff8cd-7e9b-d1f5-77ce-78cb1b4dd40e/mzvf_1217542074411159695.640x360.h264lc.U.p.m4v
1994 | Bon Jovi |  | Always | itunes-assets/Video122/v4/80/bd/96/80bd9664-c3d3-6409-3e8e-0e6a26f0822a/mzvf_6341711734047421876.640x472.h264lc.U.p.m4v
2000 | Bon Jovi |  | It's My Life | itunes-assets/Video126/v4/a4/f9/8e/a4f98ed3-1094-b099-393f-e071bd39d072/mzvf_9297821656228991299.1920w.h264lc.U.p.m4v
1981 | Journey |  | Don't Stop Believin' | itunes-assets/Video126/v4/c7/ab/ac/c7abac34-fbd6-573b-c95d-653908cec7a5/mzvf_4171493119026369918.1920w.h264lc.U.p.m4v
1967 | The Doors |  | The End | itunes-assets/Video125/v4/40/fa/bb/40fabbd2-e474-069b-1407-16de55f37cbb/mzvf_1488260787500884714.640x360.h264lc.U.p.m4v
1967 | The Doors | doors | Break on Through (To the Other Side) | itunes-assets/Video116/v4/00/f5/1f/00f51f00-447a-7289-e9d4-8eb3fc9f7f39/mzvf_6402326955103800967.640x480.h264lc.U.p.m4v
1975 | Aerosmith |  | Walk This Way | itunes-assets/Video123/v4/a2/06/d1/a206d11a-2ea6-0fd5-650c-8a264d29047f/mzvf_14751809889575519495.640x480.h264lc.U.p.m4v
1993 | Aerosmith |  | Cryin' | itunes-assets/Video112/v4/11/39/ea/1139ea45-4eca-1181-1cb6-456ddc779c97/mzvf_9294845301016654939.1920w.h264lc.U.p.m4v
1992 | Rage Against the Machine | ratm | Bullet In the Head | itunes-assets/Video114/v4/ab/ba/7e/abba7ef8-dc48-3468-e87f-30bf38225c02/mzvf_15011582888157868958.1920w.h264lc.U.p.m4v
1996 | Rage Against the Machine | ratm | Bulls On Parade | itunes-assets/Video124/v4/ca/e0/d4/cae0d44c-8612-3042-ba29-c7c97492e2a1/mzvf_1443995531279634928.1920w.h264lc.U.p.m4v
2003 | blink-182 | blink 182 | I Miss You | itunes-assets/Video118/v4/f2/8c/1d/f28c1d2f-c94c-e306-3331-4424328c7ae4/mzvf_3370305521083696585.640x464.h264lc.U.p.m4v
1999 | blink-182 | blink 182 | All The Small Things | itunes-assets/Video122/v4/8f/0e/cd/8f0ecd0c-d51c-d912-145a-429980190e44/mzvf_1210267719739808537.1920w.h264lc.U.p.m4v
2006 | Evanescence |  | Call Me When You're Sober | itunes-assets/Video211/v4/5b/e1/05/5be1056a-1cad-8eb3-f9d8-16b08b252257/mzvf_5235824632269136875.1920w.h264lc.U.p.m4v
2003 | Evanescence |  | Going Under | itunes-assets/Video116/v4/d5/13/69/d51369c8-a302-63c5-b651-9cc1fb7f4546/mzvf_2578979864756099937.1920w.h264lc.U.p.m4v
1997 | Foo Fighters |  | Everlong | itunes-assets/Video221/v4/e4/95/26/e495269c-6306-a882-eeed-7e8f3e134570/mzvf_11719934527274453003.1920w.h264lc.U.p.m4v
2007 | Foo Fighters |  | The Pretender | itunes-assets/Video221/v4/dc/cc/b0/dcccb0ce-fdad-f736-a85d-4b7cd8fa7072/mzvf_9471231565972478198.1920w.h264lc.U.p.m4v
2020 | The Killers |  | Caution | itunes-assets/Video123/v4/51/b1/8b/51b18b67-7c7e-9cb5-97f5-bcd01a27be16/mzvf_8835579297353014570.1920w.h264lc.U.p.m4v
2003 | The Killers | killers | Mr. Brightside | itunes-assets/Video126/v4/2b/19/22/2b19229b-4278-f567-3530-e6b8ebbc96dc/mzvf_780890194109872580.1920w.h264lc.U.p.m4v
1984 | Van Halen |  | Panama | itunes-assets/Video221/v4/28/df/f1/28dff10f-6e37-f297-704c-c459aa3997af/mzvf_12688517193117581052.1920w.h264lc.U.p.m4v
1984 | Van Halen |  | Jump | itunes-assets/Video221/v4/7d/da/45/7dda4503-1473-85e4-2337-32ead51c954d/mzvf_2997870850126154319.1920w.h264lc.U.p.m4v
1979 | KISS |  | I Was Made For Lovin' You | itunes-assets/Video114/v4/5c/62/51/5c62510b-ea58-7e77-9e0e-dd4624e576b3/mzvf_15327726462478387137.1920w.h264lc.U.p.m4v
1981 | Joan Jett & the Blackhearts | joan jett | I Love Rock 'N Roll | itunes-assets/Video211/v4/78/32/d1/7832d113-fd18-f243-b61a-a97aa292f4c3/mzvf_1440790353792835655.1920w.h264lc.U.p.m4v
2020 | System of a Down |  | Protect The Land | itunes-assets/Video124/v4/7f/51/18/7f511804-c5ae-9fd9-0c5f-12316f41617a/mzvf_10685567521395895079.1920w.h264lc.U.p.m4v
2005 | System of a Down |  | B.Y.O.B. | itunes-assets/Video124/v4/e5/62/ed/e562ed90-2265-b50e-73d5-274886f3b9bc/mzvf_11511502627299511525.1920w.h264lc.U.p.m4v
2008 | The Offspring |  | You're Gonna Go Far, Kid | itunes-assets/Video113/v4/4d/2c/9a/4d2c9a9f-79ec-432e-a14c-71c277772c4b/mzvf_6459813703026138178.640x348.h264lc.U.p.m4v
1998 | The Offspring | offspring | Why Don't You Get A Job | itunes-assets/Video112/v4/dc/24/41/dc2441a1-e067-f566-2694-385f3eb6f653/mzvf_17746719765828466635.1920w.h264lc.U.p.m4v
1963 | The Beach Boys | beach boys | Surfin' U.S.A. | itunes-assets/Video115/v4/03/65/a2/0365a235-ceec-f0a8-5fb8-28dd74176c45/mzvf_5551251704936859051.640x480.h264lc.U.p.m4v
1966 | The Beach Boys | beach boys | Wouldn't It Be Nice | itunes-assets/Video122/v4/7e/63/2f/7e632fe5-d808-e76d-ddaa-db94f178049e/mzvf_557055064726308766.1920w.h264lc.U.p.m4v
1969 | Creedence Clearwater Revival | ccr, creedence | Bad Moon Rising | itunes-assets/Video122/v4/b8/c8/ea/b8c8ea1c-2c00-5838-14a0-e40116193861/mzvf_8883938660339811222.1920w.h264lc.U.p.m4v
1969 | Creedence Clearwater Revival | creedence, ccr | Fortunate Son | itunes-assets/Video112/v4/12/a7/cf/12a7cf92-b4c3-8281-51e5-8fa76e4cfc8d/mzvf_6108789141887205828.1920w.h264lc.U.p.m4v
2012 | Imagine Dragons |  | Radioactive | itunes-assets/Video128/v4/ce/dd/ff/ceddfff5-e9ca-d650-a5c1-bc7e5be06f32/mzvf_2737412515562943691.640x236.h264lc.U.p.m4v
2013 | Imagine Dragons |  | Demons | itunes-assets/Video113/v4/58/87/6d/58876d9e-a498-8047-3d37-2a1edb579604/mzvf_3976086605600471957.640x268.h264lc.U.p.m4v
1974 | Lynyrd Skynyrd |  | Sweet Home Alabama | itunes-assets/Video126/v4/5c/62/ad/5c62adb9-80e4-8b1d-87be-5183e5f15e2f/mzvf_11968721436324477623.1920w.h264lc.U.p.m4v
1973 | Lynyrd Skynyrd |  | Free Bird | itunes-assets/Video122/v4/c4/40/ca/c440cade-c319-7565-8e25-7e0902e2452e/mzvf_6828492322935277833.1920w.h264lc.U.p.m4v
1987 | R.E.M. |  | It's The End Of The World As We Know It (And I Feel Fine) | itunes-assets/Video112/v4/50/3d/5d/503d5dbc-737c-45e8-91f6-2aa930258d50/mzvf_13584296279210453110.1920w.h264lc.U.p.m4v
1987 | R.E.M. |  | The One I Love | itunes-assets/Video221/v4/14/22/42/1422424b-c369-554f-f3b7-55bf9277456d/mzvf_2823938323496352368.1920w.h264lc.U.p.m4v
1988 | Tracy Chapman |  | Fast Car | itunes-assets/Video128/v4/82/23/1e/82231ea8-fa62-9f3e-7b14-b53ecbc039de/mzvf_2015626794011619653.640x480.h264lc.U.p.m4v
2015 | Twenty One Pilots | 21 pilots | Ride | itunes-assets/Video112/v4/89/09/bd/8909bddb-c8fd-cd67-c0b4-0ac4b56f4b3f/mzvf_11060863484191758171.720w.h264lc.U.p.m4v
2016 | Twenty One Pilots | 21 pilots | Heathens | itunes-assets/Video116/v4/71/21/f9/7121f96e-4673-6007-0211-39098cb36de2/mzvf_15410888572538527162.1920w.h264lc.U.p.m4v
1969 | Elvis Presley | elvis | Suspicious Minds | itunes-assets/Video114/v4/fe/96/bb/fe96bb49-78ed-7f55-066c-1edcc2889811/mzvf_709381162364631080.640x360.h264lc.U.p.m4v
1956 | Elvis Presley | elvis | Hound Dog | itunes-assets/Video114/v4/b2/f2/c8/b2f2c848-dde9-d45d-1a92-ae71ff4b3967/mzvf_15755048597485653825.1920w.h264lc.U.p.m4v
1957 | Jerry Lee Lewis |  | Great Balls of Fire | itunes-assets/Video118/v4/3f/8d/01/3f8d01c6-4285-c20f-ad9d-304d863795f2/mzvf_5933333117494737770.640x480.h264lc.U.p.m4v
1957 | Buddy Holly |  | Peggy Sue | itunes-assets/Video115/v4/ea/00/cf/ea00cfed-c305-a010-02a3-df3e47ceaa7f/mzvf_328140730491031737.1920w.h264lc.U.p.m4v
1954 | Bill Haley |  | Rock Around the Clock ('60s Mix) | itunes-assets/Video124/v4/35/27/ed/3527ed07-e176-ee0d-ee2e-09dd421498f2/mzvf_1339347295254843188.640x472.h264lc.U.p.m4v
1973 | Bob Dylan |  | Knockin' On Heaven's Door | itunes-assets/Video221/v4/74/2c/16/742c169f-ab4c-0430-d2ac-d7a39b68d37e/mzvf_5507596790596927630.1920w.h264lc.U.p.m4v
1963 | Johnny Cash |  | Ring of Fire | itunes-assets/Video115/v4/31/ed/34/31ed340d-5768-2763-751c-21041c4ead57/mzvf_4397086009554915432.640x480.h264lc.U.p.m4v
2002 | Johnny Cash |  | Hurt | itunes-assets/Video122/v4/8c/d5/d3/8cd5d3e7-92a1-a5c5-6126-fe5375942e0a/mzvf_7398206437947281127.1920w.h264lc.U.p.m4v
1993 | Bruce Springsteen |  | Streets of Philadelphia | itunes-assets/Video115/v4/d2/c1/4e/d2c14e55-7416-9aea-5e4e-d807ff4a44ab/mzvf_1909030624931151553.640x464.h264lc.U.p.m4v
1984 | Bruce Springsteen |  | Dancing In the Dark | itunes-assets/Video221/v4/99/7e/18/997e18f3-adf6-3fd3-6c22-76f5ecea3be8/mzvf_17107783556355699183.640x480.h264lc.U.p.m4v
1989 | Tom Petty |  | Free Fallin' | itunes-assets/Video125/v4/ab/8d/79/ab8d791e-20ca-2a19-b09d-89b5a784604c/mzvf_7126241519374102192.640x480.h264lc.U.p.m4v
1985 | Talking Heads |  | Road to Nowhere | itunes-assets/Video122/v4/2a/4a/60/2a4a6078-f045-624d-34b3-97b1330f19ad/mzvf_1645037347409972257.640x480.h264lc.U.p.m4v
1980 | Talking Heads |  | Once in a Lifetime | itunes-assets/Video112/v4/f6/cc/1b/f6cc1b8f-eaac-c4f0-872a-38d7ab24f1f8/mzvf_6877368514024368225.640x480.h264lc.U.p.m4v
1976 | Ramones | the ramones | Blitzkrieg Bop | itunes-assets/Video221/v4/b0/af/9c/b0af9cf9-a2d6-d7c6-b924-c3b615d116e6/mzvf_12527909447775268573.1920w.h264lc.U.p.m4v
1994 | Soundgarden |  | Black Hole Sun | itunes-assets/Video128/v4/1e/33/cc/1e33ccc9-9c45-6081-89c4-dc7d2b8dfb6e/mzvf_60150733602377785.640x476.h264lc.U.p.m4v
1991 | Soundgarden |  | Rusty Cage | itunes-assets/Video113/v4/43/c2/24/43c224bb-38b0-2572-30ac-d63c141725ec/mzvf_12241527022221864909.1920w.h264lc.U.p.m4v
1990 | Alice in Chains |  | Man in the Box | itunes-assets/Video221/v4/25/9a/1e/259a1e99-4c32-d0e2-9dcd-30cb2faa0f97/mzvf_2384982172792483270.1920w.h264lc.U.p.m4v
1992 | Alice in Chains |  | Would? (2022 Remaster) | itunes-assets/Video114/v4/d7/b7/77/d7b77733-2ab4-1adc-47f8-dd2160cb6c4a/mzvf_10655495049722561090.1920w.h264lc.U.p.m4v
1994 | Stone Temple Pilots |  | Interstate Love Song | itunes-assets/Video211/v4/5b/74/b7/5b74b7b8-6932-e4f0-383c-35f346d34a95/mzvf_11855182852000312284.1920w.h264lc.U.p.m4v
1995 | The Smashing Pumpkins | smashing pumpkins | Bullet With Butterfly Wings | itunes-assets/Video122/v4/fb/28/e3/fb28e377-acc2-3667-f519-eb009ee76317/mzvf_9333858713495905508.1920w.h264lc.U.p.m4v
1995 | The Smashing Pumpkins | smashing pumpkins | 1979 | itunes-assets/Video122/v4/64/ea/41/64ea4128-6175-6ab7-09d6-d0a98166b15d/mzvf_16369057024568695428.1920w.h264lc.U.p.m4v
1999 | Limp Bizkit |  | Nookie | itunes-assets/Video112/v4/02/cc/1b/02cc1bfe-d5ff-354c-0c7a-4d02fcbb38d0/mzvf_9219883017962710796.1920w.h264lc.U.p.m4v
2000 | Limp Bizkit |  | Rollin' (Air Raid Vehicle) | itunes-assets/Video112/v4/08/c8/3d/08c83d13-845a-3a95-d4f8-5058606a1835/mzvf_17204852354194921500.1920w.h264lc.U.p.m4v
1999 | Slipknot |  | Wait and Bleed | itunes-assets/Video115/v4/3e/75/fd/3e75fd46-5e04-f981-e989-9e898c52855b/mzvf_5775882067637542429.640x480.h264lc.U.p.m4v
2004 | Slipknot |  | Duality | itunes-assets/Video115/v4/02/0d/db/020ddbd4-1bae-4c2a-dcfa-ec4120f54219/mzvf_4565646771089144441.640x480.h264lc.U.p.m4v
1996 | Marilyn Manson |  | The Beautiful People | itunes-assets/Video114/v4/7c/e1/ef/7ce1ef2b-64e3-e33c-8cf3-39bc3d19057d/mzvf_10477508260434252829.640x480.h264lc.U.p.m4v
2000 | Papa Roach |  | Last Resort | itunes-assets/Video122/v4/ec/0d/d8/ec0dd817-102b-6708-4a85-5ce2b3694a43/mzvf_9251699796635302672.1920w.h264lc.U.p.m4v
2005 | Avenged Sevenfold | a7x | Bat Country | itunes-assets/Video125/v4/2d/e7/56/2de7561c-64a5-08ee-b779-68d6523b4cf3/mzvf_3769189090400777160.640x480.h264lc.U.p.m4v
2013 | Avenged Sevenfold | a7x | Hail to the King | itunes-assets/Video113/v4/54/8e/aa/548eaa38-992d-3b91-4fed-c46065e3578b/mzvf_12745941488775551926.1920w.h264lc.U.p.m4v
2008 | Paramore |  | Decode | itunes-assets/Video115/v4/1b/94/b7/1b94b7e1-e6ae-f76c-7510-ce8550de4788/mzvf_217883110649558749.640x336.h264lc.U.p.m4v
2007 | Paramore |  | Misery Business | itunes-assets/Video125/v4/2f/fb/b3/2ffbb373-52d5-e06a-844e-62f9ea4f38d7/mzvf_7108767961317005019.640x336.h264lc.U.p.m4v
2013 | Fall Out Boy |  | My Songs Know What You Did In The Dark (Light Em Up) | itunes-assets/Video113/v4/e0/2e/ff/e02eff05-fe73-3d0d-7a06-3996bdf7727a/mzvf_1604121125519726628.640x274.h264lc.U.p.m4v
2014 | Fall Out Boy |  | Centuries | itunes-assets/Video113/v4/07/ef/2b/07ef2b1d-57fa-6eac-72e7-8e1ae54f1921/mzvf_5217521513584684564.1920w.h264lc.U.p.m4v
2004 | My Chemical Romance | mcr | Helena | itunes-assets/Video115/v4/ff/3c/7f/ff3c7ffb-90af-0062-a4f2-158708012435/mzvf_8759338317022224860.640x480.h264lc.U.p.m4v
2006 | My Chemical Romance | mcr | Teenagers | itunes-assets/Video211/v4/a8/9b/fe/a89bfe52-edc6-5214-bb08-f3c6690a3601/mzvf_3687529029692120190.640x272.h264lc.U.p.m4v
2001 | Sum 41 |  | Fat Lip | itunes-assets/Video112/v4/5f/16/99/5f1699e0-5515-1a26-d180-3b8a4f872dbf/mzvf_12263595997701110380.1920w.h264lc.U.p.m4v
2001 | Sum 41 |  | In Too Deep | itunes-assets/Video221/v4/30/5d/b5/305db565-1e92-0820-34dc-6933f1254824/mzvf_2592621457392833288.1920w.h264lc.U.p.m4v
2004 | Simple Plan |  | Welcome to My Life | itunes-assets/Video125/v4/e4/43/af/e443af1d-6199-bab2-c3bb-7a9cdf8fb8e6/mzvf_2300501531577262714.640x384.h264lc.U.p.m4v
2004 | Bowling for Soup |  | 1985 | itunes-assets/Video115/v4/ab/4c/38/ab4c38a8-ee22-a23d-6bac-d3991c2924b8/mzvf_1390843833950022717.640x472.h264lc.U.p.m4v
2000 | Wheatus |  | Teenage Dirtbag | itunes-assets/Video126/v4/bd/49/6e/bd496e84-6449-b174-fe3f-f7813e4c6962/mzvf_3344762813566539477.640x480.h264lc.U.p.m4v
1994 | Weezer |  | Buddy Holly | itunes-assets/Video124/v4/ca/09/ad/ca09ad88-4aa0-7e08-99b3-7a8aaf028c8b/mzvf_5797413511096475089.1920w.h264lc.U.p.m4v
2003 | Hoobastank |  | The Reason | itunes-assets/Video114/v4/bb/6a/74/bb6a742a-edf7-c8db-a84e-15932a0d822b/mzvf_1135392124007055307.1920w.h264lc.U.p.m4v
2002 | 3 Doors Down |  | Here Without You | itunes-assets/Video122/v4/87/7d/45/877d452e-76c9-3a3b-36da-db1582808fae/mzvf_13694103650022567528.1920w.h264lc.U.p.m4v
2001 | The Calling |  | Wherever You Will Go | itunes-assets/Video116/v4/73/1c/78/731c78ad-cb1f-838d-f39b-84ac63a7b021/mzvf_13522828531199824751.640x480.h264lc.U.p.m4v
1995 | Goo Goo Dolls |  | Name | itunes-assets/Video221/v4/a4/bb/bd/a4bbbdfd-b875-7879-70ed-d3ca517b1459/mzvf_7993192099382536895.1920w.h264lc.U.p.m4v
1998 | Goo Goo Dolls |  | Iris | itunes-assets/Video211/v4/22/f5/12/22f51252-f0b7-b763-6c2a-bd1c0790cb83/mzvf_5140544135323295754.1920w.h264lc.U.p.m4v
2002 | Matchbox Twenty |  | Unwell | itunes-assets/Video211/v4/6f/62/54/6f625444-9f65-820a-e55a-af6f68151887/mzvf_7762839169113269845.640x480.h264lc.U.p.m4v
1995 | No Doubt |  | Just A Girl | itunes-assets/Video124/v4/f4/31/d5/f431d512-a2a3-2f76-a32f-0a8fc5c52271/mzvf_8444666110093575805.1920w.h264lc.U.p.m4v
1995 | No Doubt |  | Don't Speak | itunes-assets/Video211/v4/fc/36/f3/fc36f32a-d6f7-3692-baea-54d7df464fd3/mzvf_5359599615939101493.1920w.h264lc.U.p.m4v
1993 | 4 Non Blondes | four non blondes | What's Up? | itunes-assets/Video221/v4/25/5e/09/255e09cf-2bd1-878b-d28c-bf41d4ff3e54/mzvf_680768995244791454.1920w.h264lc.U.p.m4v
1995 | Alanis Morissette |  | Ironic | itunes-assets/Video123/v4/ad/df/37/addf37ad-9c72-4b14-8db1-a2452dcb15a1/mzvf_5515507081579342665.1920w.h264lc.U.p.m4v
1993 | Sheryl Crow |  | All I Wanna Do | itunes-assets/Video116/v4/bd/22/69/bd226951-8a27-773e-9a4a-1a8d38f635ee/mzvf_4889350933880208539.1920w.h264lc.U.p.m4v
1984 | Bryan Adams |  | Summer Of '69 | itunes-assets/Video221/v4/a5/bd/90/a5bd9087-7cc7-489b-77fb-e1b53e772ba0/mzvf_18025805146969901137.1920w.h264lc.U.p.m4v
1984 | Foreigner |  | I Want to Know What Love Is | itunes-assets/Video113/v4/8d/95/1e/8d951ee5-0078-70f0-651b-703f83371c33/mzvf_18180144205631488727.640x480.h264lc.U.p.m4v
1985 | Survivor |  | Burning Heart | itunes-assets/Video126/v4/d0/0d/21/d00d2121-0120-7518-907d-ed7085f7a8b4/mzvf_154938437165411107.640x476.h264lc.U.p.m4v
1981 | Survivor |  | Eye of the Tiger | itunes-assets/Video114/v4/f8/ec/01/f8ec01ef-2f1f-df65-0bdc-3a40c885c489/mzvf_2980938205962995630.1920w.h264lc.U.p.m4v
1984 | REO Speedwagon |  | Can't Fight This Feeling | itunes-assets/Video126/v4/48/ea/cb/48eacb36-fa4d-08fe-aa8b-6399773b6f82/mzvf_1317366102659862519.1920w.h264lc.U.p.m4v
1989 | Alice Cooper |  | Poison | itunes-assets/Video116/v4/6e/99/ed/6e99edbc-bc1f-4f6c-e558-d04a0971f785/mzvf_1016746795881933323.640x480.h264lc.U.p.m4v
1972 | Alice Cooper |  | School's Out | itunes-assets/Video118/v4/4e/33/ed/4e33ed7f-b047-473b-f5b0-70025e4634a6/mzvf_8276368249941813510.640x360.h264lc.U.p.m4v
1989 | Mötley Crüe | motley crue | Kickstart My Heart | itunes-assets/Video126/v4/94/8b/c7/948bc7c0-57be-a8ef-1066-9598021bd8ad/mzvf_3085305667082666010.640x480.h264lc.U.p.m4v
1984 | Twisted Sister |  | We're Not Gonna Take It | itunes-assets/Video125/v4/20/a7/dd/20a7dd08-0e1f-5550-ef56-b495447ee3a5/mzvf_3084808373798892854.640x480.h264lc.U.p.m4v
1992 | Megadeth |  | Symphony Of Destruction | itunes-assets/Video211/v4/ff/e8/3c/ffe83c7e-b329-15e6-2433-9b505a6b029a/mzvf_2969907843571220028.1920w.h264lc.U.p.m4v
1986 | Slayer |  | Raining Blood | itunes-assets/Video115/v4/2b/a6/1b/2ba61bb3-ba44-3bfa-d238-c9312e5c3d76/mzvf_4588285261382189032.640x478.h264lc.U.p.m4v
1983 | ZZ Top |  | Sharp Dressed Man | itunes-assets/Video118/v4/e6/36/07/e6360797-79ff-a528-3cc3-5cf152163cfb/mzvf_818056269290200339.640x360.h264lc.U.p.m4v
1983 | ZZ Top |  | Legs | itunes-assets/Video116/v4/af/b4/f6/afb4f617-3f27-a063-b2af-20cfbbeac5cf/mzvf_12828757736844465025.1920w.h264lc.U.p.m4v
1970 | Santana |  | Black Magic Woman | itunes-assets/Video115/v4/c3/79/7d/c3797d68-778d-4470-978c-f08ed210a651/mzvf_2288330860410295591.640x360.h264lc.U.p.m4v
1999 | Santana |  | Smooth (feat. Rob Thomas) | itunes-assets/Video115/v4/a1/52/36/a1523671-a9ad-2c41-9cf7-6b02688b91f2/mzvf_2769452417523925440.640x360.h264lc.U.p.m4v
1989 | The B-52's | b 52s | Love Shack | itunes-assets/Video125/v4/91/69/ac/9169ac57-2f0c-4063-726d-2f986f800d5c/mzvf_408742320566591320.640x480.h264lc.U.p.m4v
1979 | The Knack | knack | My Sharona | itunes-assets/Video116/v4/2c/e8/98/2ce898e7-5803-f65c-6d54-05e13ada2a98/mzvf_959397128293194791.1920w.h264lc.U.p.m4v
2003 | The Strokes | strokes | Reptilia | itunes-assets/Video123/v4/d8/e0/5e/d8e05ecc-c1d4-a0f5-9211-048d943b2899/mzvf_10738401530262555545.1920w.h264lc.U.p.m4v
2001 | The Strokes | strokes | Last Nite | itunes-assets/Video124/v4/94/a9/69/94a96974-b071-8027-ae9a-9f4823aac78e/mzvf_13896687783569606431.1920w.h264lc.U.p.m4v
2008 | Kings of Leon |  | Sex on Fire | itunes-assets/Video114/v4/e2/9a/c6/e29ac68a-9fbf-2033-13ba-ea3976d9501d/mzvf_4395571073022589027.1920w.h264lc.U.p.m4v
2010 | The Black Keys |  | Tighten Up | itunes-assets/Video125/v4/16/37/0a/16370ace-6f0a-1521-db3b-07294cba5501/mzvf_5190815000137492744.720w.h264lc.U.p.m4v
2011 | The Black Keys | black keys | Lonely Boy | itunes-assets/Video128/v4/71/28/b6/7128b6e8-bc85-d478-4b66-d2f98d30454c/mzvf_6101236521561602793.1920w.h264lc.U.p.m4v
2002 | Queens of the Stone Age | qotsa | No One Knows | itunes-assets/Video122/v4/b2/3a/cf/b23acf47-c317-c7ae-559e-63a65334d49e/mzvf_13924251690019567213.1920w.h264lc.U.p.m4v
2002 | Audioslave |  | Like a Stone | itunes-assets/Video114/v4/93/3a/3a/933a3af3-ec58-375d-5c65-f7e19d2ef6b5/mzvf_15113453465232577060.1920w.h264lc.U.p.m4v
2012 | The Lumineers | lumineers | Ho Hey | itunes-assets/Video221/v4/95/00/f7/9500f743-67bc-1566-a5b9-8056450d479c/mzvf_11021245335216152607.1920w.h264lc.U.p.m4v
1998 | Lenny Kravitz |  | Fly Away | itunes-assets/Video124/v4/de/01/a8/de01a817-6ced-861c-1e8c-603357091d59/mzvf_13923219194830985209.1920w.h264lc.U.p.m4v
1993 | Lenny Kravitz |  | Are You Gonna Go My Way | itunes-assets/Video211/v4/8a/77/67/8a77672d-0a22-4303-a223-1391ca58d078/mzvf_13124828684116939343.1920w.h264lc.U.p.m4v
2001 | Tenacious D |  | Tribute | itunes-assets/Video114/v4/ac/34/61/ac346108-e36e-b117-8198-e98b736eb752/mzvf_8153018703129209502.640x468.h264lc.U.p.m4v
2020 | AJR |  | Bang! | itunes-assets/Video126/v4/bb/e7/42/bbe7420d-b82d-3588-b9bc-dc2c6b1aee23/mzvf_6125860185442691149.1920w.h264lc.U.p.m4v
2021 | AJR |  | World's Smallest Violin | itunes-assets/Video211/v4/4f/8f/71/4f8f7140-e3ca-97b9-b617-4e66527afbc3/mzvf_8758852698792039418.1920w.h264lc.U.p.m4v
2023 | Noah Kahan |  | Stick Season | itunes-assets/Video122/v4/d9/d2/b5/d9d2b5d5-9268-3a5d-4db3-4668543c3171/mzvf_8378670583342926457.1920w.h264lc.U.p.m4v
2023 | Bad Omens |  | Just Pretend | itunes-assets/Video211/v4/c1/12/23/c11223d7-7e73-6af1-7a25-5bc1e2891f82/mzvf_6847924062249984085.1920w.h264lc.U.p.m4v
2020 | Phoebe Bridgers |  | Kyoto | itunes-assets/Video116/v4/54/97/78/54977894-5623-bb86-3a80-d25ff819d62a/mzvf_10979605376329219721.1920w.h264lc.U.p.m4v
2001 | Tool |  | Schism | itunes-assets/Video123/v4/31/68/37/31683784-3bf3-5526-6865-b499a2595dc1/mzvf_1503542992814535273.640x342.h264lc.U.p.m4v
1984 | Ratt |  | Round and Round | itunes-assets/Video128/v4/4a/26/0e/4a260e57-ef30-5f13-23b8-76aefaf4e3c8/mzvf_6586567679779888688.640x480.h264lc.U.p.m4v
1986 | Cinderella |  | Nobody's Fool | itunes-assets/Video122/v4/ac/c1/f0/acc1f0fc-5871-9a12-2413-93577c689430/mzvf_15735422689375070865.1920w.h264lc.U.p.m4v
1981 | Rick Springfield |  | Jessie's Girl | itunes-assets/Video115/v4/74/8d/6d/748d6d54-0a62-313c-ab5d-60bfafa66f52/mzvf_2014612103764686075.640x480.h264lc.U.p.m4v
1981 | Pat Benatar |  | Love Is A Battlefield | itunes-assets/Video116/v4/1c/9d/8f/1c9d8f0a-7cad-9014-3c0b-0581789e2f6a/mzvf_801304565303874983.1920w.h264lc.U.p.m4v
1984 | Don Henley |  | The Boys Of Summer | itunes-assets/Video122/v4/60/db/23/60db2342-e124-eebd-5f42-02b67cc06968/mzvf_17313610725399488697.1920w.h264lc.U.p.m4v
1983 | Quiet Riot |  | Cum on Feel the Noize | itunes-assets/Video118/v4/0b/6a/0b/0b6a0b77-6574-c394-67cf-77cb335cfbc9/mzvf_6761143693831602492.640x464.h264lc.U.p.m4v
1988 | Poison |  | Every Rose Has Its Thorn | itunes-assets/Video112/v4/30/d3/b5/30d3b5ee-5fe4-8fa5-1702-eb813cbbc09c/mzvf_10107072001781514912.1920w.h264lc.U.p.m4v
1980 | Devo |  | Whip It | itunes-assets/Video115/v4/67/db/f3/67dbf3d5-bb41-f807-60ec-244b958971ed/mzvf_5811192329848744964.640x480.h264lc.U.p.m4v
1994 | Beck |  | Loser | itunes-assets/Video126/v4/bd/2b/df/bd2bdf31-d1eb-3aac-8097-13d8a0318506/mzvf_15937194157104405683.1920w.h264lc.U.p.m4v
1994 | Hole |  | Celebrity Skin | itunes-assets/Video112/v4/13/83/17/138317f2-62cf-c95d-127e-cc91806568c2/mzvf_14073086307371441973.1920w.h264lc.U.p.m4v
1997 | Deftones |  | My Own Summer (Shove It) | itunes-assets/Video124/v4/33/77/8e/33778e87-d843-d134-c53d-376e6837f7ad/mzvf_369580468604598260.640x480.h264lc.U.p.m4v
2000 | Deftones |  | Change (In the House of Flies) | itunes-assets/Video221/v4/62/42/9b/62429bed-37b8-bb3a-02c5-2b449d81277c/mzvf_4059662966892823880.1920w.h264lc.U.p.m4v
1997 | Third Eye Blind |  | Semi-Charmed Life | itunes-assets/Video221/v4/bd/11/30/bd1130a4-f641-1ecc-cb76-37bd4f38d03f/mzvf_7353941266148938152.1920w.h264lc.U.p.m4v
2006 | The All-American Rejects |  | Dirty Little Secret | itunes-assets/Video122/v4/97/80/de/9780deea-e297-b893-e95f-9bff251a6be4/mzvf_13345637049675040945.1920w.h264lc.U.p.m4v
2005 | The All-American Rejects |  | Move Along | itunes-assets/Video221/v4/f6/79/6f/f6796f03-715d-1d50-2d6e-93edf3f7f58f/mzvf_666109163716838344.1920w.h264lc.U.p.m4v
2001 | Jimmy Eat World |  | The Middle | itunes-assets/Video221/v4/50/d7/7f/50d77f13-a04f-ff3d-fd86-ad558e94315e/mzvf_1081325459234860806.1920w.h264lc.U.p.m4v
2003 | Yellowcard |  | Ocean Avenue | itunes-assets/Video116/v4/b7/e8/e2/b7e8e249-6692-5646-2a11-b98f969ba996/mzvf_12100713256647427411.1920w.h264lc.U.p.m4v
2006 | Hinder |  | Lips Of An Angel | itunes-assets/Video112/v4/0e/36/c9/0e36c92f-2eb7-38fb-4107-81927c39f6c4/mzvf_4592585776486351869.1920w.h264lc.U.p.m4v
2013 | Cage the Elephant |  | Come A Little Closer | itunes-assets/Video125/v4/1f/98/15/1f9815e5-6569-edc1-17a2-dd85825050ac/mzvf_8678319596433964322.1920w.h264lc.U.p.m4v
2010 | Cage the Elephant |  | Ain't No Rest For The Wicked | itunes-assets/Video128/v4/c8/e1/80/c8e1805e-9d23-db80-31d7-a2967f1b8a47/mzvf_741406671048763639.1920w.h264lc.U.p.m4v
2017 | Greta Van Fleet |  | Highway Tune | itunes-assets/Video123/v4/19/44/58/19445873-8638-497d-9a34-401923f575bf/mzvf_3785514324941758208.1920w.h264lc.U.p.m4v
2008 | Vampire Weekend |  | A-Punk | itunes-assets/Video125/v4/47/f3/68/47f368af-3834-8e49-d7a9-704c71c4aaf3/mzvf_8735817354626421250.640x426.h264lc.U.p.m4v
1965 | The Mamas & The Papas |  | California Dreamin' | itunes-assets/Video125/v4/41/19/73/41197343-578e-bef3-e80b-8af36e6c9c5e/mzvf_8289159109263869124.1920w.h264lc.U.p.m4v
1967 | The Velvet Underground |  | Sunday Morning | itunes-assets/Video118/v4/d9/29/b7/d929b78a-d947-0345-eeee-9b8a413eca12/mzvf_2087736750443857404.1920w.h264lc.U.p.m4v
1977 | Iggy Pop |  | Lust For Life | itunes-assets/Video115/v4/4a/bf/47/4abf47cc-71a2-5ee3-4756-af3ae5dac671/mzvf_6590325262262954794.640x480.h264lc.U.p.m4v
1977 | Iggy Pop |  | The Passenger | itunes-assets/Video114/v4/48/6e/1c/486e1c6f-4f85-8f52-40f9-75aba37b843e/mzvf_6091806725083906598.1920w.h264lc.U.p.m4v
1977 | Meat Loaf |  | Paradise By the Dashboard Light | itunes-assets/Video118/v4/5f/ea/2e/5fea2e42-bdaf-0f4f-a952-51903ab42843/mzvf_943984512939171433.640x464.h264lc.U.p.m4v
1993 | Meat Loaf |  | I'd Do Anything For Love (But I Won't Do That) | itunes-assets/Video116/v4/05/2b/73/052b7356-7198-c1cc-2183-80b70678948f/mzvf_17275321204579800202.1920w.h264lc.U.p.m4v
1977 | Kiss |  | Detroit Rock City | itunes-assets/Video124/v4/34/bd/30/34bd303d-cb68-404b-3837-96485198cde6/mzvf_8027391067601810818.1920w.h264lc.U.p.m4v
`,
  },
  {
    theme: "cliprock",
    origin: "world",
    list: `
2008 | MGMT |  | Time to Pretend | itunes-assets/Video115/v4/08/45/65/084565df-b506-ba3e-6038-43f99143b428/mzvf_10621506435671642071.640x480.h264lc.U.p.m4v
2008 | MGMT |  | Electric Feel | itunes-assets/Video125/v4/c9/28/4a/c9284a46-66c1-3f76-4488-6b8579896081/mzvf_1723021002146257481.1920w.h264lc.U.p.m4v
2024 | Hozier |  | Too Sweet | itunes-assets/Video221/v4/b3/8a/ee/b38aee08-835a-b129-d731-435cdb0baaf0/mzvf_13736009468983609590.1920w.h264lc.U.p.m4v
2020 | Glass Animals |  | Heat Waves | itunes-assets/Video126/v4/16/6a/59/166a59c7-1a68-f86c-4775-5ac6587aaf2a/mzvf_15041381053737364344.1920w.h264lc.U.p.m4v
1984 | Queen |  | I Want to Break Free | itunes-assets/Video211/v4/02/31/56/0231560b-2e85-c61a-dae3-f221c392093b/mzvf_5931410679405795494.720w.h264lc.U.p.m4v
1981 | Queen |  | Under Pressure (feat. David Bowie) | itunes-assets/Video211/v4/0f/49/5e/0f495e70-95c6-826a-59de-b0c5d4e47873/mzvf_8741299327367214913.720w.h264lc.U.p.m4v
2005 | Coldplay |  | Speed of Sound | itunes-assets/Video125/v4/75/21/40/75214024-255f-6085-0304-9fdc3c4a7f01/mzvf_7576154841730480204.640x364.h264lc.U.p.m4v
2002 | Coldplay |  | The Scientist | itunes-assets/Video125/v4/65/28/d2/6528d200-7393-29e7-d279-a626fcf9b050/mzvf_5680319513519479187.640x348.h264lc.U.p.m4v
1965 | The Beatles |  | Help! | itunes-assets/Video112/v4/f4/1d/dc/f41ddc7c-173e-bd1d-8024-025d908af437/mzvf_13108957301701377490.640x480.h264lc.U.p.m4v
1970 | The Beatles | beatles | Let It Be | itunes-assets/Video128/v4/82/65/14/82651432-fdb0-7cb0-1d5c-f37ec631a4a1/mzvf_2059206483639894288.640x480.h264lc.U.p.m4v
1978 | The Rolling Stones |  | Miss You | itunes-assets/Video122/v4/ea/18/6d/ea186dd8-f437-10a6-2cd0-8d0c9f538a81/mzvf_450098413308551566.640x480.h264lc.U.p.m4v
1981 | The Rolling Stones | rolling stones | Start Me Up | itunes-assets/Video114/v4/78/08/f6/7808f6e0-49f6-d988-5b53-3e51100721b7/mzvf_6376985185387866076.720w.h264lc.U.p.m4v
1975 | Pink Floyd |  | Wish You Were Here | itunes-assets/Video123/v4/68/36/52/683652a0-72fa-65e4-7acd-4cbbd8919b63/mzvf_17323162685612015819.1920w.h264lc.U.p.m4v
1994 | Pink Floyd |  | High Hopes | itunes-assets/Video124/v4/f4/e6/8e/f4e68ee1-346d-a719-5956-b186202d6954/mzvf_11157812616267234002.1920w.h264lc.U.p.m4v
1976 | AC/DC | acdc | Dirty Deeds Done Dirt Cheap | itunes-assets/Video114/v4/f3/ef/39/f3ef3967-b6bb-69f7-7224-d196ac0e9f18/mzvf_15590747317175374277.640x480.h264lc.U.p.m4v
1990 | AC/DC | acdc, ac dc | Thunderstruck | itunes-assets/Video125/v4/b7/16/ed/b716ed5b-8a14-9ee8-79c1-abbd765ac501/mzvf_6518326561759345677.640x368.h264lc.U.p.m4v
2004 | U2 |  | Vertigo | itunes-assets/Video125/v4/d0/d6/04/d0d604d4-6683-87a0-bd05-f353132320ac/mzvf_327686618584822170.720w.h264lc.U.p.m4v
2000 | U2 |  | Elevation | itunes-assets/Video125/v4/f8/91/68/f8916866-0012-5ac2-7771-4956b09836e6/mzvf_8554950172909499844.720w.h264lc.U.p.m4v
1994 | Oasis |  | Cigarettes & Alcohol | itunes-assets/Video116/v4/d6/6d/1a/d66d1afa-0abf-3384-a6c7-58ddafeadbf7/mzvf_4219397879777056825.1920w.h264lc.U.p.m4v
1995 | Oasis |  | Don't Look Back In Anger | itunes-assets/Video114/v4/b9/54/93/b9549308-c9f0-c753-0c79-9f7d98b9d542/mzvf_16092081402285674240.1920w.h264lc.U.p.m4v
2009 | Muse |  | Undisclosed Desires | itunes-assets/Video118/v4/65/09/54/6509542f-0ca5-9340-10a8-3056e89531e8/mzvf_7249617026290147061.640x368.h264lc.U.p.m4v
2006 | Muse |  | Starlight | itunes-assets/Video115/v4/e5/9d/8d/e59d8d33-3524-c6f0-6251-9e5cb29c78d4/mzvf_914323373532625668.640x320.h264lc.U.p.m4v
1997 | Radiohead |  | No Surprises | itunes-assets/Video114/v4/29/8f/fb/298ffb96-c291-cd86-bfeb-6a08828d7401/mzvf_4408747173374332362.1920w.h264lc.U.p.m4v
1997 | Radiohead |  | Paranoid Android | itunes-assets/Video114/v4/eb/47/36/eb47368c-d7fe-cdf8-403a-b0f844dd2c38/mzvf_2377241617155275630.1920w.h264lc.U.p.m4v
2013 | Arctic Monkeys |  | Do I Wanna Know? | itunes-assets/Video126/v4/5e/3e/33/5e3e3344-4170-5a7b-1504-2c5d25d40522/mzvf_4498489315556964561.640x360.h264lc.U.p.m4v
2007 | Arctic Monkeys |  | Fluorescent Adolescent | itunes-assets/Video116/v4/99/7c/ed/997cedc1-c041-2f9a-fc63-ceb0a7fcd905/mzvf_4498779231568672077.640x336.h264lc.U.p.m4v
1984 | Scorpions |  | Still Loving You | itunes-assets/Video125/v4/2a/ba/84/2aba84cd-cf1f-6efc-bb2d-88637b60cc38/mzvf_296700493636089794.640x360.h264lc.U.p.m4v
1990 | Scorpions |  | Wind Of Change | itunes-assets/Video116/v4/a1/59/e5/a159e594-2695-a318-ac82-a591c086811d/mzvf_6793881842535825998.1920w.h264lc.U.p.m4v
1981 | The Police |  | Every Little Thing She Does Is Magic | itunes-assets/Video115/v4/9d/19/f6/9d19f61d-5ec4-bc81-abba-98ced71f92e6/mzvf_9056824859775316565.640x478.h264lc.U.p.m4v
1978 | The Police |  | So Lonely | itunes-assets/Video125/v4/3b/2a/c4/3b2ac406-fa40-5237-dc3c-c7be93e7d618/mzvf_3762380127713539823.640x478.h264lc.U.p.m4v
1985 | Dire Straits |  | Money For Nothing | itunes-assets/Video116/v4/64/e9/1e/64e91efb-6cdc-9385-14f4-f7ea18490506/mzvf_7336449548811786955.1920w.h264lc.U.p.m4v
1985 | Dire Straits |  | Walk Of Life | itunes-assets/Video126/v4/67/67/69/676769a5-1fd1-69a9-af8e-48a16e34b618/mzvf_6887377102804132026.1920w.h264lc.U.p.m4v
1972 | Deep Purple |  | Highway Star | itunes-assets/Video221/v4/19/30/37/1930372f-541b-541f-9921-7199e1c25dc8/mzvf_7857503274326404720.1920w.h264lc.U.p.m4v
1972 | Deep Purple |  | Smoke On The Water | itunes-assets/Video122/v4/80/8e/21/808e219a-d031-e009-009c-664ac00baf2c/mzvf_1373362129306619917.1920w.h264lc.U.p.m4v
1969 | Led Zeppelin | led zep | Whole Lotta Love | itunes-assets/Video124/v4/3d/d1/f0/3dd1f0f6-42a8-9be6-fbf0-9e8b0bee14da/mzvf_16932982199202444225.640x480.h264lc.U.p.m4v
1971 | Led Zeppelin |  | Rock and Roll | itunes-assets/Video114/v4/0f/d6/0a/0fd60ad4-bfb1-0c9c-4c1b-213f81e08fe7/mzvf_15196472501155236486.1920w.h264lc.U.p.m4v
1992 | The Cranberries | cranberries | Dreams | itunes-assets/Video115/v4/19/b8/f8/19b8f866-6a1d-1818-b1d4-02051e6e462f/mzvf_994077177555097502.1920w.h264lc.U.p.m4v
1993 | The Cranberries | cranberries | Linger | itunes-assets/Video221/v4/dd/11/bf/dd11bf3b-38d0-0d44-e8cc-bf593900c9e6/mzvf_17303776611127627197.1920w.h264lc.U.p.m4v
1979 | The Clash | clash | London Calling | itunes-assets/Video114/v4/9f/04/f9/9f04f90a-b300-b443-2d91-3b1500ba5469/mzvf_10516103617487743669.640x464.h264lc.U.p.m4v
1982 | The Clash | clash | Rock the Casbah | itunes-assets/Video112/v4/4d/20/b5/4d20b547-73f5-2bae-b258-5eeaf8c6d5f8/mzvf_6434206241686685031.640x480.h264lc.U.p.m4v
1997 | Blur |  | Song 2 | itunes-assets/Video118/v4/eb/aa/45/ebaa45d1-4042-1fcc-67b7-e574be5c979a/mzvf_4877640554366330315.640x480.h264lc.U.p.m4v
1984 | Depeche Mode |  | People Are People | itunes-assets/Video125/v4/c3/9b/a9/c39ba938-0a68-c3ce-9e5c-51c05b2a4d61/mzvf_3226920583864483636.640x480.h264lc.U.p.m4v
1990 | Depeche Mode |  | Enjoy the Silence | itunes-assets/Video125/v4/f5/94/7c/f5947cf7-2639-6918-f675-01f86ab357dc/mzvf_8574812802705192296.640x480.h264lc.U.p.m4v
1989 | The Cure |  | Lovesong | itunes-assets/Video124/v4/7e/a8/10/7ea810e9-d24d-8e77-571f-f46c26725e91/mzvf_14379548490325236969.1920w.h264lc.U.p.m4v
1980 | The Cure | cure | A Forest | itunes-assets/Video124/v4/d4/3f/62/d43f6213-d3d0-416c-b41f-8be7f7881a62/mzvf_1303591552713640069.1920w.h264lc.U.p.m4v
2004 | Rammstein |  | Mein Teil | itunes-assets/Video118/v4/40/16/04/401604d7-76c1-16e2-539c-9c43b7270fe8/mzvf_8189973854466541310.640x352.h264lc.U.p.m4v
2001 | Rammstein |  | Sonne | itunes-assets/Video125/v4/dd/01/a2/dd01a2aa-fc85-ac2f-34f3-6b11319186c3/mzvf_5593343085121303610.640x228.h264lc.U.p.m4v
2023 | Måneskin | maneskin | THE LONELIEST | itunes-assets/Video122/v4/9a/1e/85/9a1e857d-51bc-0e32-7cb6-f399c74f0a5e/mzvf_11315342939345137089.1920w.h264lc.U.p.m4v
2021 | Måneskin | maneskin | ZITTI E BUONI | itunes-assets/Video124/v4/2d/5f/f9/2d5ff921-76a3-3845-0e4d-05a60074eefe/mzvf_3043255261195343483.1920w.h264lc.U.p.m4v
2001 | Gorillaz |  | Clint Eastwood | itunes-assets/Video125/v4/37/6f/30/376f30c5-3c31-3674-53ab-39bebf708a73/mzvf_8435194272596979093.640x480.h264lc.U.p.m4v
2010 | Gorillaz |  | On Melancholy Hill | itunes-assets/Video128/v4/0d/c9/60/0dc96009-c81d-0052-d946-c4dcc86119d4/mzvf_1109440911128727073.640x360.h264lc.U.p.m4v
2001 | Nickelback |  | How You Remind Me | itunes-assets/Video128/v4/0e/99/da/0e99dae8-bee1-38ab-55e1-6361a584e8a5/mzvf_5069850440619153684.640x320.h264lc.U.p.m4v
1997 | The Verve | verve | Bitter Sweet Symphony | itunes-assets/Video125/v4/66/91/74/66917491-42f1-51da-f744-5e7af323e826/mzvf_1023262133874788411.640x478.h264lc.U.p.m4v
1979 | Supertramp |  | The Logical Song | itunes-assets/Video122/v4/6e/50/7a/6e507a2e-0dfa-5605-6473-99368c94d808/mzvf_6673654971789273363.640x480.h264lc.U.p.m4v
1983 | Iron Maiden |  | The Trooper | itunes-assets/Video116/v4/50/ec/0a/50ec0aa6-a645-646f-f712-596b293e2ffe/mzvf_9845656234439491458.640x480.h264lc.U.p.m4v
1982 | Iron Maiden |  | Run to the Hills | itunes-assets/Video116/v4/a3/f3/8e/a3f38ea6-462a-662a-11b3-57d18f3af04d/mzvf_3751398321575187811.640x480.h264lc.U.p.m4v
2004 | Franz Ferdinand |  | Take Me Out | itunes-assets/Video116/v4/93/73/f2/9373f2b3-ae55-239b-f295-3140c7c805f5/mzvf_3303813036074991991.720w.h264lc.U.p.m4v
2005 | Franz Ferdinand |  | Do You Want To | itunes-assets/Video122/v4/51/fe/6a/51fe6a02-7db1-e735-8df3-c0d2a3b64f5f/mzvf_2450619762905686857.720w.h264lc.U.p.m4v
2012 | Tame Impala |  | Elephant | itunes-assets/Video113/v4/10/22/49/102249d4-46c4-d08a-d4a8-17993147664a/mzvf_16434365950086228250.640x474.h264lc.U.p.m4v
1987 | Sting |  | Englishman In New York | itunes-assets/Video124/v4/47/bc/2c/47bc2c0b-ebfb-32a6-c5a3-854e7270f5e7/mzvf_18108995831393286017.1920w.h264lc.U.p.m4v
1983 | David Bowie | bowie | Modern Love | itunes-assets/Video118/v4/70/a2/5a/70a25a85-f92d-944f-26ff-c1a8ebad2e75/mzvf_6793965199342364468.640x480.h264lc.U.p.m4v
1972 | David Bowie | bowie | Starman | itunes-assets/Video112/v4/1c/cf/70/1ccf70e3-bbed-73a2-eb86-ab081de962fb/mzvf_8798060756343211675.640x480.h264lc.U.p.m4v
1971 | The Who |  | Baba O'Riley | itunes-assets/Video123/v4/ea/6d/7a/ea6d7ab4-189a-98ae-4ab1-9ae584f7f07d/mzvf_15206359998861649156.1920w.h264lc.U.p.m4v
1967 | Cream |  | Sunshine Of Your Love | itunes-assets/Video211/v4/90/de/30/90de30c7-02d4-b443-2b11-740e4db60fea/mzvf_12053374094446111673.1920w.h264lc.U.p.m4v
1967 | Procol Harum |  | A Whiter Shade of Pale | itunes-assets/Video125/v4/a7/f9/e0/a7f9e013-d09e-2a13-a24d-0d42959b8e31/mzvf_5543359806535034153.640x360.h264lc.U.p.m4v
1986 | Peter Gabriel |  | Sledgehammer | itunes-assets/Video116/v4/4a/86/1c/4a861c38-693a-b5d0-3471-f970750f5d92/mzvf_4369446736988274089.1920w.h264lc.U.p.m4v
1986 | Status Quo |  | In The Army Now | itunes-assets/Video113/v4/70/a2/18/70a21815-2edd-c93a-f463-bf54328f5f74/mzvf_6444978530979822638.640x480.h264lc.U.p.m4v
1983 | Billy Idol |  | Rebel Yell | itunes-assets/Video211/v4/e5/6d/56/e56d5682-f8e0-cea4-8c92-4e5455862e4d/mzvf_12230046982520251361.1920w.h264lc.U.p.m4v
1982 | Billy Idol |  | White Wedding | itunes-assets/Video211/v4/6e/1a/a9/6e1aa970-b60d-6f9e-c6b7-24e1534093dd/mzvf_7062165282682736562.1920w.h264lc.U.p.m4v
1976 | Sex Pistols |  | Anarchy In The UK | itunes-assets/Video211/v4/b8/c1/42/b8c142cf-0277-2900-2937-63af8dedba17/mzvf_6585438351241735480.1920w.h264lc.U.p.m4v
1977 | Sex Pistols |  | God Save The Queen | itunes-assets/Video221/v4/c9/1a/b7/c91ab7d1-a429-b74d-5af5-2e6bcc1b1cd2/mzvf_9417458941373321579.1920w.h264lc.U.p.m4v
1980 | Joy Division |  | Love Will Tear Us Apart | itunes-assets/Video118/v4/2c/da/d9/2cdad90c-7b42-81c7-3670-6a45233b4d59/mzvf_5509398119400169203.640x480.h264lc.U.p.m4v
1983 | New Order |  | Blue Monday '88 | itunes-assets/Video128/v4/46/ef/03/46ef0337-a0dd-84df-e792-4839a39c5728/mzvf_6498034468709996836.640x480.h264lc.U.p.m4v
1984 | The Smiths |  | How Soon Is Now? | itunes-assets/Video125/v4/d7/07/af/d707af30-8506-5c09-a535-d9dcaebda850/mzvf_4238865431485845183.640x480.h264lc.U.p.m4v
1983 | The Smiths |  | This Charming Man | itunes-assets/Video125/v4/87/ea/40/87ea40ef-0bcf-f9ea-df48-dd46497e7993/mzvf_54720133746878528.640x480.h264lc.U.p.m4v
1985 | Simple Minds |  | Don't You (Forget About Me) | itunes-assets/Video221/v4/23/e0/e4/23e0e43a-5ba6-7518-b9f2-7b1c86e80c8c/mzvf_12940432594703793630.1920w.h264lc.U.p.m4v
1987 | Def Leppard |  | Hysteria | itunes-assets/Video118/v4/df/68/23/df6823e0-6ce5-1ec4-20d4-2fc2ea5be1e6/mzvf_2797395196866432105.1920w.h264lc.U.p.m4v
1987 | Def Leppard |  | Pour Some Sugar On Me | itunes-assets/Video115/v4/7e/d3/0d/7ed30d2f-35c2-378d-de0d-99072a6bb197/mzvf_22016258603275965.1920w.h264lc.U.p.m4v
1980 | Motörhead | motorhead | Ace of Spades | itunes-assets/Video221/v4/c4/7a/9f/c47a9f4c-a73e-18c2-d248-3e9b9eac8a9c/mzvf_7804496996965328844.1920w.h264lc.U.p.m4v
1990 | Judas Priest |  | Painkiller | itunes-assets/Video115/v4/83/53/14/83531468-722b-a718-4c8e-1b3c57117d7f/mzvf_11732063849539535914.1920w.h264lc.U.p.m4v
1980 | Judas Priest |  | Breaking the Law | itunes-assets/Video126/v4/80/7d/2b/807d2b72-761b-6dd1-ef14-9a180499701f/mzvf_3419480218630378483.1920w.h264lc.U.p.m4v
1996 | Suede |  | Beautiful Ones (Remastered) | itunes-assets/Video211/v4/7a/dd/b5/7addb56e-d5b1-6ec8-2b0d-ad5d0f3128b2/mzvf_7416506051996496104.1920w.h264lc.U.p.m4v
1998 | Placebo |  | Every You Every Me | itunes-assets/Video126/v4/14/4c/ec/144cec76-7187-3762-eff7-48ddfa2c1412/mzvf_1273175579776296231.1920w.h264lc.U.p.m4v
2006 | Placebo |  | Meds | itunes-assets/Video126/v4/2c/9e/2a/2c9e2a35-5e83-aa88-67b6-396b40cd691d/mzvf_11545730563150646081.1920w.h264lc.U.p.m4v
1995 | Garbage |  | Only Happy When It Rains | itunes-assets/Video211/v4/03/aa/9e/03aa9e02-2792-c999-b0bf-38ba3b43c58e/mzvf_14894375071081542546.1920w.h264lc.U.p.m4v
2009 | Kasabian |  | Fire | itunes-assets/Video122/v4/be/c5/37/bec537ae-4bc1-3131-e6b4-442ffa6b7003/mzvf_8085068550604809679.640x350.h264lc.U.p.m4v
2004 | Keane |  | Somewhere Only We Know | itunes-assets/Video118/v4/9c/d3/10/9cd31019-d2de-343b-70ea-80ca265c5cb2/mzvf_908549990612068672.640x384.h264lc.U.p.m4v
2006 | Snow Patrol |  | Chasing Cars | itunes-assets/Video211/v4/98/d1/1c/98d11c0e-419c-e7cb-1adf-f83d850e1194/mzvf_3301862469430967527.1920w.h264lc.U.p.m4v
2005 | Stereophonics |  | Dakota | itunes-assets/Video221/v4/35/c4/57/35c4570b-ebfb-c668-3fa4-cc6b36252784/mzvf_12384005226037462215.1920w.h264lc.U.p.m4v
2006 | The Fratellis | fratellis | Chelsea Dagger | itunes-assets/Video123/v4/61/94/13/619413f1-ba48-09de-e327-d4a8d1c69221/mzvf_5379866035170213033.640x416.h264lc.U.p.m4v
2005 | Bloc Party |  | Banquet | itunes-assets/Video122/v4/31/a8/0d/31a80dc1-38b0-4bdd-bd4e-974b6ac8eac5/mzvf_14758741372423742419.640x368.h264lc.U.p.m4v
2008 | Florence + the Machine | florence and the machine | Dog Days Are Over | itunes-assets/Video128/v4/58/8d/dd/588ddd53-7a9d-c0ec-2163-334d77843880/mzvf_199357343448067488.640x352.h264lc.U.p.m4v
2009 | Mumford & Sons | mumford and sons | Little Lion Man | itunes-assets/Video124/v4/97/1a/f5/971af550-499e-e9e3-386f-710851f6bdaf/mzvf_7711662568812589388.1920w.h264lc.U.p.m4v
2013 | Bastille |  | Pompeii | itunes-assets/Video128/v4/19/23/90/1923902c-f99a-8572-2242-664f7ae707a4/mzvf_5012251005337923980.1920w.h264lc.U.p.m4v
2007 | Avril Lavigne |  | Girlfriend | itunes-assets/Video118/v4/b1/4a/ee/b14aee57-c13a-35a1-ad18-846ac6e83760/mzvf_3025181746685013694.640x464.h264lc.U.p.m4v
2002 | Avril Lavigne |  | Sk8er Boi | itunes-assets/Video112/v4/e4/94/c8/e494c899-cc3a-ad25-cd98-f6fef2a081e7/mzvf_11949730708134701432.1920w.h264lc.U.p.m4v
2004 | Arcade Fire |  | Wake Up | itunes-assets/Video112/v4/c5/c6/c0/c5c6c087-a2f7-f1ee-c7b3-41e1a9794b5d/mzvf_17254945074553444807.1920w.h264lc.U.p.m4v
2006 | Three Days Grace |  | Animal I Have Become | itunes-assets/Video118/v4/bc/22/21/bc2221a6-3a57-6893-89a5-795f23cfd9f5/mzvf_4271874076819604171.640x464.h264lc.U.p.m4v
1987 | INXS |  | New Sensation | itunes-assets/Video113/v4/bd/61/57/bd615712-e901-127b-45a3-7de32f544218/mzvf_12941743850833406005.1920w.h264lc.U.p.m4v
1987 | INXS |  | Never Tear Us Apart | itunes-assets/Video211/v4/e9/1f/19/e91f1961-a961-eb93-7a82-02e367dad152/mzvf_11514785528899024850.1920w.h264lc.U.p.m4v
1987 | Midnight Oil |  | Beds Are Burning | itunes-assets/Video126/v4/a8/f9/c1/a8f9c11c-c546-d8d5-758b-7c1b1ddeb97a/mzvf_11295639124530853910.640x480.h264lc.U.p.m4v
2007 | Tokio Hotel |  | Monsoon | itunes-assets/Video113/v4/d7/05/4b/d7054b82-4321-489e-f092-5a34e1a96d63/mzvf_2009191395429863600.640x336.h264lc.U.p.m4v
2006 | Within Temptation |  | What Have You Done (feat. Keith Caputo) | itunes-assets/Video126/v4/19/58/88/19588888-1151-6e3c-e901-02b4d2c37ab2/mzvf_15385952272848634199.1920w.h264lc.U.p.m4v
2005 | Within Temptation |  | Angels | itunes-assets/Video126/v4/6f/40/ce/6f40cefb-56cd-9c7e-ecbc-8d00ff4ac6d7/mzvf_10560502782992437088.1920w.h264lc.U.p.m4v
2005 | Nightwish |  | Wish I Had an Angel | itunes-assets/Video128/v4/3a/a4/bf/3aa4bfc2-de67-e2b4-ef3e-89b05951d9b6/mzvf_1825010080095514128.640x352.h264lc.U.p.m4v
2004 | Nightwish |  | Nemo | itunes-assets/Video221/v4/66/98/87/66988768-1567-2305-ffaf-75e52f4e47f6/mzvf_603240876380431616.1920w.h264lc.U.p.m4v
2003 | The Rasmus | rasmus | In the Shadows | itunes-assets/Video116/v4/a1/bc/03/a1bc039d-40b2-ea32-9dbb-485534775426/mzvf_16618991576541582137.1920w.h264lc.U.p.m4v
2018 | Ghost |  | Dance Macabre | itunes-assets/Video124/v4/55/6a/8b/556a8b97-79c2-0a05-e1a5-9296bd6b6214/mzvf_9371368649197998574.640x480.h264lc.U.p.m4v
2022 | Ghost |  | Call Me Little Sunshine | itunes-assets/Video116/v4/9a/cc/8a/9acc8a3b-6870-5f73-acd7-c9a77cd07f27/mzvf_9079947497442576221.1920w.h264lc.U.p.m4v
2019 | Sabaton |  | Bismarck | itunes-assets/Video221/v4/ad/8e/dc/ad8edcbf-872e-7af4-4818-fc2dd8bce588/mzvf_16723511392578367780.1920w.h264lc.U.p.m4v
2024 | Fontaines D.C. |  | Favourite | itunes-assets/Video211/v4/07/da/0e/07da0e31-5b07-6353-1900-f982c3a328f8/mzvf_2246230571982487171.1920w.h264lc.U.p.m4v
2020 | Fontaines D.C. |  | A Hero's Death | itunes-assets/Video221/v4/c8/ff/cf/c8ffcfef-da89-20d9-b0f9-3580afbfd569/mzvf_18188763688619907739.1920w.h264lc.U.p.m4v
2021 | Wet Leg |  | Chaise Longue | itunes-assets/Video211/v4/e1/bf/35/e1bf35a1-19c2-450d-edc2-b0e823c23c3b/mzvf_17155823927326131270.1920w.h264lc.U.p.m4v
2020 | Royal Blood |  | Trouble’s Coming | itunes-assets/Video114/v4/20/7e/56/207e56b8-eceb-be85-057e-00f88055782d/mzvf_13629549198952919376.1920w.h264lc.U.p.m4v
2021 | Inhaler |  | Cheer Up Baby | itunes-assets/Video126/v4/c5/97/a1/c597a1d0-9e08-9d66-2082-3a4cc96fa97a/mzvf_11410834133792159926.1920w.h264lc.U.p.m4v
2021 | Turnstile |  | MYSTERY | itunes-assets/Video116/v4/60/46/65/60466514-c5d4-ded0-0c17-54c6991b3e9c/mzvf_11470301358452493835.1920w.h264lc.U.p.m4v
2025 | Turnstile |  | NEVER ENOUGH | itunes-assets/Video211/v4/b1/f8/5b/b1f85b43-2725-0129-5721-6376ad434c5d/mzvf_4404847855629852969.1920w.h264lc.U.p.m4v
1982 | Asia |  | Heat Of The Moment | itunes-assets/Video112/v4/4f/dd/b4/4fddb4d7-6ce5-c29b-e686-0b97df3e5ed2/mzvf_11730488601584220889.1920w.h264lc.U.p.m4v
1989 | The Stone Roses |  | I Wanna Be Adored | itunes-assets/Video125/v4/c5/c8/f4/c5c8f4e1-93b9-2b28-5b03-e8e7532137f0/mzvf_1296514723775000699.640x466.h264lc.U.p.m4v
2005 | Kaiser Chiefs |  | I Predict A Riot | itunes-assets/Video124/v4/45/c3/17/45c317eb-98e2-3663-6566-cfd8bbdec371/mzvf_14582703457579273552.640x480.h264lc.U.p.m4v
2007 | Kaiser Chiefs |  | Ruby | itunes-assets/Video128/v4/5d/40/80/5d4080e2-b13d-4601-703f-99cbc11c18bc/mzvf_1604010393149181737.1920w.h264lc.U.p.m4v
2004 | The Libertines |  | Can't Stand Me Now | itunes-assets/Video125/v4/04/94/b5/0494b51a-bc43-4413-d10e-59e9ecd7ed15/mzvf_6976147477079387363.640x426.h264lc.U.p.m4v
2006 | Razorlight |  | America | itunes-assets/Video123/v4/8b/15/8f/8b158fc2-7e4f-0bf8-e3be-f81d6a37a88a/mzvf_16870767778807550942.1920w.h264lc.U.p.m4v
2007 | The Wombats |  | Let's Dance to Joy Division | itunes-assets/Video118/v4/65/93/7e/65937e81-22ea-9f8b-135e-96d7afc0a4da/mzvf_342187429881651.640x360.h264lc.U.p.m4v
2008 | The Ting Tings |  | Shut Up And Let Me Go | itunes-assets/Video115/v4/a6/2d/8b/a62d8be8-9c03-14e3-a79e-a611d456f184/mzvf_4874390990488357022.640x348.h264lc.U.p.m4v
2008 | The Ting Tings |  | That's Not My Name | itunes-assets/Video125/v4/05/0a/32/050a32c0-a1eb-627b-dbd1-a81d907822cb/mzvf_923710959119965949.640x352.h264lc.U.p.m4v
`,
  },
  {
    theme: "clipvariete",
    origin: "fr",
    list: `
2012 | Tal |  | On avance | itunes-assets/Video112/v4/03/a3/c4/03a3c491-0ad7-fec9-f409-7590a56913ac/mzvf_12802375820792421386.640x352.h264lc.U.p.m4v
2013 | Tal |  | Danse (feat. Flo Rida) | itunes-assets/Video125/v4/6e/b9/60/6eb960a3-c14d-0461-c672-722fc289ccc7/mzvf_4404735581974389051.1920w.h264lc.U.p.m4v
2007 | Vitaa |  | A fleur de toi | itunes-assets/Video113/v4/a2/77/12/a277127b-295e-b2d0-0977-22c80e50d68e/mzvf_3638304642084243511.640x272.h264lc.U.p.m4v
2019 | Vitaa |  | Ça va ça vient | itunes-assets/Video123/v4/27/c5/fd/27c5fd03-c0a9-2819-caaf-d26bd6ab5f1f/mzvf_6741745295673290646.1920w.h264lc.U.p.m4v
2007 | Christophe Maé |  | On s'attache | itunes-assets/Video112/v4/ca/78/db/ca78dba9-1bb4-d345-49d9-18e83d24382c/mzvf_17871886194265340883.640x352.h264lc.U.p.m4v
1997 | Jean-Jacques Goldman | goldman | On ira | itunes-assets/Video115/v4/d8/62/f7/d862f738-5874-aaeb-ba85-9edf55b89b3f/mzvf_15878256410303869536.1920w.h264lc.U.p.m4v
1982 | Jean-Jacques Goldman | goldman | Comme toi | itunes-assets/Video114/v4/e0/f8/4a/e0f84a9b-0521-adce-954e-4ef193e7dc80/mzvf_15723495910282581524.1920w.h264lc.U.p.m4v
1981 | Michel Sardou | sardou | Les lacs du Connemara | itunes-assets/Video113/v4/08/5c/d1/085cd183-9e97-f53b-fd87-6b12b681ed41/mzvf_3698888304980368583.640x480.h264lc.U.p.m4v
1978 | Michel Sardou | sardou | En chantant | itunes-assets/Video123/v4/4b/e4/57/4be45715-a755-bce3-e0af-7a3ad1956f02/mzvf_18159983267322219145.640x436.h264lc.U.p.m4v
1986 | Images |  | Corps à corps | itunes-assets/Video126/v4/5e/2a/90/5e2a904f-e61d-bd1f-fa5b-4a367b83ed16/mzvf_4958132489145233343.720w.h264lc.U.p.m4v
1980 | Francis Cabrel | cabrel | L'encre de tes yeux | itunes-assets/Video211/v4/9f/66/0b/9f660bb3-4d03-a847-53da-ccf64bcb571e/mzvf_1653265798043166384.1920w.h264lc.U.p.m4v
1977 | Francis Cabrel | cabrel | Petite Marie | itunes-assets/Video116/v4/c4/3d/14/c43d1407-513d-d889-ce02-8f056e4cda66/mzvf_18301673506881725968.1920w.h264lc.U.p.m4v
1976 | Johnny Hallyday | johnny | Gabrielle | itunes-assets/Video112/v4/95/6c/91/956c91ee-0245-d071-1518-9b387682d42d/mzvf_5677489610336727494.640x352.h264lc.U.p.m4v
1991 | Johnny Hallyday | johnny | Diego, libre dans sa tête | itunes-assets/Video122/v4/d3/1e/32/d31e326b-2771-868d-089d-d0d4c2867ca1/mzvf_3577120492256331128.640x352.h264lc.U.p.m4v
1970 | Joe Dassin |  | L'Amérique | itunes-assets/Video126/v4/11/e4/f5/11e4f599-6382-e52a-c08d-eab7a0dd81bf/mzvf_7194814012510382832.1920w.h264lc.U.p.m4v
1975 | Joe Dassin |  | L'été indien | itunes-assets/Video116/v4/30/46/46/30464681-c048-5d6b-9173-edf6dccbc513/mzvf_15920511091320382731.1920w.h264lc.U.p.m4v
1977 | Dalida |  | Salma Ya Salama | itunes-assets/Video124/v4/44/4f/07/444f076b-e118-82cb-1990-90cad38decc3/mzvf_16577365717281955529.640x480.h264lc.U.p.m4v
1973 | Dalida |  | Paroles… paroles… | itunes-assets/Video112/v4/ad/73/9f/ad739fe9-f6a8-71ba-2f41-ad5fb15d3062/mzvf_6653524680398997542.1920w.h264lc.U.p.m4v
1947 | Édith Piaf | piaf | La Vie en Rose | itunes-assets/Video221/v4/80/ac/9c/80ac9c9a-0d25-4c45-6860-ef827ab41de5/mzvf_11138268360462292272.640x480.h264lc.U.p.m4v
1986 | Mylène Farmer |  | Libertine | itunes-assets/Video115/v4/dd/67/12/dd671271-3961-c0aa-8661-c459f67cdaca/mzvf_4017929559266772749.640x270.h264lc.U.p.m4v
2018 | Mylène Farmer |  | Rolling Stone | itunes-assets/Video115/v4/cf/73/91/cf739125-f688-15ce-1f33-29dfd190121e/mzvf_6436911604116209515.1920w.h264lc.U.p.m4v
2002 | Renaud |  | Manhattan-Kaboul | itunes-assets/Video128/v4/8d/50/22/8d502297-604a-b9f5-ab2a-8992c45619cf/mzvf_5977495342383315072.640x320.h264lc.U.p.m4v
1983 | Renaud |  | Dès que le vent soufflera | itunes-assets/Video125/v4/fd/59/c2/fd59c23b-0781-f3e4-c37f-5f92278445a9/mzvf_2878436279550389895.640x480.h264lc.U.p.m4v
1985 | Daniel Balavoine | balavoine | L'Aziza | itunes-assets/Video221/v4/b4/52/af/b452afef-fdc3-490d-9b6b-d2b05473c51b/mzvf_13120888518062118862.1920w.h264lc.U.p.m4v
1987 | France Gall |  | Évidemment | itunes-assets/Video115/v4/c0/5d/1a/c05d1a4e-ff29-596a-0027-b19a751956c9/mzvf_2376303506323840835.640x480.h264lc.U.p.m4v
1981 | France Gall |  | Résiste | itunes-assets/Video125/v4/fa/ef/72/faef7274-10a6-ee28-7db3-f307826fd224/mzvf_7520316260652720140.640x412.h264lc.U.p.m4v
1990 | Michel Berger |  | Le paradis blanc | itunes-assets/Video125/v4/ae/e9/10/aee910a9-f936-8983-4dbd-86a9dbe64d38/mzvf_391593337708583802.640x376.h264lc.U.p.m4v
1977 | Michel Polnareff | polnareff | Lettre à France | itunes-assets/Video112/v4/68/29/cb/6829cb91-d7db-dc8f-dbb1-ba7ff985840b/mzvf_9443810854477975859.1920w.h264lc.U.p.m4v
2006 | Laurent Voulzy |  | Derniers baisers | itunes-assets/Video125/v4/86/da/9f/86da9faf-e525-2963-03a1-0ecd20c7d67f/mzvf_1767441960062914940.640x368.h264lc.U.p.m4v
1985 | Laurent Voulzy | voulzy | Belle-Île-en-Mer, Marie-Galante | itunes-assets/Video211/v4/f6/2e/0c/f62e0c8f-6058-07f4-c7d3-eff16fffc29b/mzvf_1210675528345725684.1920w.h264lc.U.p.m4v
2005 | Alain Souchon |  | Et si en plus y'a personne | itunes-assets/Video125/v4/10/d9/1d/10d91dd3-90d4-796b-1fe5-5a7466362c2c/mzvf_4584567692917419284.640x360.h264lc.U.p.m4v
1993 | Alain Souchon | souchon | Foule sentimentale | itunes-assets/Video123/v4/39/6e/98/396e9863-9aa2-10c5-37c2-5a8dd34fd62a/mzvf_7887147893991077763.640x480.h264lc.U.p.m4v
1989 | Patrick Bruel | bruel | Place des grands hommes | itunes-assets/Video221/v4/d4/32/e6/d432e6df-0189-5ca5-79c2-e42d22a27894/mzvf_1249759241772399667.1920w.h264lc.U.p.m4v
2003 | Florent Pagny | pagny | Ma liberté de penser | itunes-assets/Video115/v4/c3/ff/97/c3ff971a-6e22-aaf3-0224-112b94dde05d/mzvf_3204039042621316311.640x360.h264lc.U.p.m4v
1997 | Florent Pagny | pagny | Savoir aimer | itunes-assets/Video221/v4/42/ab/c1/42abc1b4-0851-8f29-c966-59425b7e34f7/mzvf_8613982544774113927.1920w.h264lc.U.p.m4v
2025 | Louane |  | maman | itunes-assets/Video211/v4/54/ac/a9/54aca95d-2f3f-acae-78fc-f9f6e3533792/mzvf_1377274213817870617.1920w.h264lc.U.p.m4v
2014 | Louane |  | Avenir | itunes-assets/Video115/v4/2b/fb/08/2bfb0890-2fac-ed82-7fed-fe347a886093/mzvf_2603589717414439216.1920w.h264lc.U.p.m4v
2017 | Vianney |  | Dumbo | itunes-assets/Video113/v4/b3/6a/63/b36a6390-3c31-0c6d-babc-2608fe4589dd/mzvf_4989771002670253611.1920w.h264lc.U.p.m4v
2016 | Vianney |  | Je m'en vais | itunes-assets/Video113/v4/ec/fb/86/ecfb86a5-2782-7bbe-35b6-205fda374562/mzvf_3349350054519674793.1920w.h264lc.U.p.m4v
2011 | Zaz |  | La fée | itunes-assets/Video123/v4/7f/bc/58/7fbc588b-1d9d-2f55-aaf0-004bb46ad2cf/mzvf_11307115816505201318.640x360.h264lc.U.p.m4v
2010 | Zaz |  | Je veux | itunes-assets/Video123/v4/ff/29/5a/ff295a92-f519-9aa4-50d4-fdb89f0b7ef4/mzvf_2713804704903989802.1920w.h264lc.U.p.m4v
2015 | Kendji Girac | kendji | Me Quemo | itunes-assets/Video113/v4/2c/d0/bf/2cd0bf59-2830-27fb-0676-2f75279514d7/mzvf_3796155423505396722.1920w.h264lc.U.p.m4v
2021 | Kendji Girac | kendji | Evidemment | itunes-assets/Video116/v4/7f/e4/b0/7fe4b05f-5928-119f-824c-5e362074d218/mzvf_13060531871153298677.1920w.h264lc.U.p.m4v
1986 | Jeanne Mas |  | En rouge et noir | itunes-assets/Video123/v4/42/af/fc/42affcb1-2f1f-65b5-60fe-e3a895e95317/mzvf_3470556564858810385.640x480.h264lc.U.p.m4v
1985 | Gold |  | Capitaine abandonné | itunes-assets/Video116/v4/3b/cc/dc/3bccdc0f-aed6-a906-3f93-8bfc494c8b63/mzvf_18153548375463829661.1920w.h264lc.U.p.m4v
1983 | La Compagnie Créole | compagnie creole | Vive le Douanier Rousseau | itunes-assets/Video115/v4/96/93/a8/9693a85d-2ac5-2b52-cf47-f8eb38e77a96/mzvf_9102000787484333441.640x480.h264lc.U.p.m4v
1987 | La Compagnie Créole | compagnie creole | La machine à danser | itunes-assets/Video115/v4/c2/a0/d1/c2a0d1f9-d96d-501a-3f9a-5ac7e9f1fb23/mzvf_3706176691784131126.640x480.h264lc.U.p.m4v
1987 | Vanessa Paradis |  | Joe le taxi | itunes-assets/Video113/v4/82/72/cc/8272cc08-dc3f-0daf-5e8a-3051704b736d/mzvf_6379330069476791399.640x392.h264lc.U.p.m4v
1990 | Vanessa Paradis |  | Tandem | itunes-assets/Video113/v4/2c/0a/98/2c0a9841-897f-afe4-0e46-4b91b8eb8f1d/mzvf_8387845169398567471.640x480.h264lc.U.p.m4v
2018 | Clara Luciani |  | La grenade | itunes-assets/Video124/v4/6d/1a/ee/6d1aee04-00b4-f230-30d4-23f3c3bbcb6b/mzvf_3057495843410463923.1920w.h264lc.U.p.m4v
2021 | Clara Luciani |  | Le reste | itunes-assets/Video115/v4/e9/9f/93/e99f935c-4025-105d-ecdf-de99d847ad35/mzvf_6419351727358452685.1920w.h264lc.U.p.m4v
2005 | Philippe Katerine | katerine | Louxor j'adore | itunes-assets/Video113/v4/a1/00/ee/a100ee5b-b25f-8fc2-40ae-9f7fd1632ade/mzvf_2993410738087065792.640x352.h264lc.U.p.m4v
1982 | Pierre Bachelet |  | Les corons | itunes-assets/Video211/v4/ab/06/1f/ab061f9a-9e8d-18b3-8f54-03942ebeb75f/mzvf_14219705775574167462.1920w.h264lc.U.p.m4v
1966 | Jacques Dutronc | dutronc | Et moi, et moi, et moi | itunes-assets/Video126/v4/b5/4a/ba/b54abae0-3059-c581-9142-39bc8cdd4bc7/mzvf_13013333353585154216.1920w.h264lc.U.p.m4v
1966 | Jacques Dutronc |  | Les cactus | itunes-assets/Video122/v4/f8/4c/c0/f84cc059-90bd-13df-3b21-a89b2fdcb60b/mzvf_5899857053220142343.1920w.h264lc.U.p.m4v
2023 | Zaho de Sagazan |  | La symphonie des éclairs | itunes-assets/Video126/v4/c7/67/ea/c767eaec-e355-277b-a067-5430ec629a3b/mzvf_5892814822797130064.1920w.h264lc.U.p.m4v
2023 | Zaho de Sagazan | zaho | Aspiration | itunes-assets/Video126/v4/9a/1e/18/9a1e18e8-4506-8b4e-3a40-5d50401e2094/mzvf_6318572875965472483.1920w.h264lc.U.p.m4v
2016 | Slimane |  | Paname | itunes-assets/Video123/v4/fe/de/ec/fedeec95-7329-9f63-863d-25076f76bf22/mzvf_6158935452816163928.1920w.h264lc.U.p.m4v
2024 | Slimane |  | Mon amour | itunes-assets/Video221/v4/09/c1/31/09c13119-cd63-23ba-c7b9-c28b3a7504ed/mzvf_10104162081997331522.1920w.h264lc.U.p.m4v
1985 | Marc Lavoine |  | Elle a les yeux revolver | itunes-assets/Video221/v4/ec/aa/e7/ecaae74e-e5e4-a6fe-0d93-3be610815e7d/mzvf_14930517470457283633.1920w.h264lc.U.p.m4v
1968 | Serge Gainsbourg | gainsbourg | Bonnie And Clyde | itunes-assets/Video125/v4/91/9b/30/919b30bd-197b-581c-ffec-57fab4b10193/mzvf_2389030000368911443.640x480.h264lc.U.p.m4v
1979 | Serge Gainsbourg | gainsbourg | Aux armes et caetera | itunes-assets/Video125/v4/a3/fa/32/a3fa3274-9fa6-82cb-ecfd-a86a235bba5c/mzvf_17090123281964831179.640x480.h264lc.U.p.m4v
1961 | Hugues Aufray |  | Santiano | itunes-assets/Video122/v4/2b/a5/07/2ba507da-d221-ffc8-66e6-0e48bd332ccb/mzvf_13933794250937790823.640x480.h264lc.U.p.m4v
2002 | Jenifer |  | Au soleil | itunes-assets/Video128/v4/f5/e0/d3/f5e0d3a8-9fed-1fef-e2b0-3b146f233584/mzvf_1644308875291150463.640x400.h264lc.U.p.m4v
2007 | Jenifer |  | Tourner ma page | itunes-assets/Video115/v4/98/6f/01/986f0119-1ed2-58a9-3221-d0c81dd0f44e/mzvf_1914730715240532960.640x360.h264lc.U.p.m4v
1974 | Christophe |  | Les mots bleus | itunes-assets/Video124/v4/2b/be/d6/2bbed655-60d7-e579-103c-3abf03b09862/mzvf_1102926114740661593.720w.h264lc.U.p.m4v
1965 | Christophe |  | Aline | itunes-assets/Video124/v4/78/57/97/78579763-39cc-882d-1f7c-4be45534f950/mzvf_13906700896121736747.720w.h264lc.U.p.m4v
1966 | Nino Ferrer |  | Le téléfon | itunes-assets/Video114/v4/7e/90/b1/7e90b152-903d-952b-6aa5-706c48ca4d38/mzvf_6545191047168942091.720w.h264lc.U.p.m4v
1965 | Nino Ferrer |  | Mirza | itunes-assets/Video124/v4/87/d1/5d/87d15d9e-b242-fcde-05a1-c140a3d137ad/mzvf_11792249522737682456.640x480.h264lc.U.p.m4v
1972 | Michel Fugain |  | Une belle histoire | itunes-assets/Video125/v4/d3/8f/75/d38f75ef-45ff-0562-a947-875dc7b02d95/mzvf_15663483407607313492.1920w.h264lc.U.p.m4v
1980 | Eddy Mitchell |  | Couleur menthe à l'eau | itunes-assets/Video126/v4/b0/23/d9/b023d933-744e-a9fd-8c75-29a36076889d/mzvf_6385813527272504639.1920w.h264lc.U.p.m4v
1970 | Barbara |  | L'Aigle Noir | itunes-assets/Video112/v4/16/22/e1/1622e1ed-557a-9d8b-f359-c95850df415d/mzvf_5159050900446517617.1920w.h264lc.U.p.m4v
1982 | Julien Clerc |  | Femmes... Je vous aime | itunes-assets/Video221/v4/e7/05/c6/e705c613-04c6-f24c-9f65-9e89fa6c3496/mzvf_7008578103489284747.1920w.h264lc.U.p.m4v
1983 | Julien Clerc |  | Lili voulait aller danser | itunes-assets/Video211/v4/9a/8e/7f/9a8e7f42-bd6d-1251-1a57-2446f3860ba6/mzvf_10031528906643433731.1920w.h264lc.U.p.m4v
1985 | Jean-Pierre Mader |  | Macumba | itunes-assets/Video221/v4/27/e8/f1/27e8f1d4-1e18-bc49-c0ae-c8a8dfba8d71/mzvf_11341475595822544473.720w.h264lc.U.p.m4v
1985 | Jean-Luc Lahaye |  | Femme que j'aime | itunes-assets/Video211/v4/5a/3a/d6/5a3ad630-4bf4-2ba2-1127-f10128d852e0/mzvf_5274188280064071229.1920w.h264lc.U.p.m4v
1987 | Patricia Kaas |  | Mademoiselle chante le blues | itunes-assets/Video113/v4/5c/f9/21/5cf921b1-4093-7522-b756-ea9f79f4da3d/mzvf_3145255325899254033.640x316.h264lc.U.p.m4v
1996 | Pascal Obispo | obispo | Lucie | itunes-assets/Video211/v4/28/9c/63/289c63cb-e288-e73c-9ed2-fe7a2b9c6f64/mzvf_3702827219874445962.1920w.h264lc.U.p.m4v
2002 | Calogero |  | En apesanteur | itunes-assets/Video125/v4/d9/e8/86/d9e8868f-54ba-205a-2933-1ca4b22f4152/mzvf_2093470185411063047.640x330.h264lc.U.p.m4v
2004 | Calogero |  | Face à la mer | itunes-assets/Video115/v4/16/f6/b8/16f6b8b7-1df8-dfb2-5d40-147f1b85fdac/mzvf_8651530139545171444.640x434.h264lc.U.p.m4v
1996 | Hélène Ségara |  | Je vous aime adieu | itunes-assets/Video113/v4/76/e5/74/76e57433-e866-dcf7-5da4-88b30a61e7a2/mzvf_9238917546875023882.640x480.h264lc.U.p.m4v
1999 | Hélène Ségara |  | Il y a trop de gens qui t'aiment | itunes-assets/Video114/v4/a4/9e/94/a49e946b-323e-2bf7-f74d-138bbf2e4b21/mzvf_16031898285233995657.640x460.h264lc.U.p.m4v
1998 | Larusso |  | Tu m'oublieras | itunes-assets/Video123/v4/c0/88/f7/c088f791-c64e-e16a-b464-8de078b6f114/mzvf_2382321854106877787.640x400.h264lc.U.p.m4v
2003 | Nolwenn Leroy |  | Cassé | itunes-assets/Video118/v4/b8/39/33/b839338c-fd4a-a3d3-80b0-b59f6e0d7e03/mzvf_1997398873721270995.640x398.h264lc.U.p.m4v
2004 | Amel Bent |  | Ma philosophie | itunes-assets/Video125/v4/fa/f9/ae/faf9ae61-cfa0-bfb0-d4b6-b2ccf0e34fb2/mzvf_8190552089994714653.640x466.h264lc.U.p.m4v
2005 | Raphaël | raphael | Caravane | itunes-assets/Video128/v4/5e/85/1d/5e851dcf-40ad-ef7d-cbd2-d4f8f6f8aa3d/mzvf_1858789644970589865.640x280.h264lc.U.p.m4v
2004 | Cali |  | Elle m'a dit | itunes-assets/Video124/v4/8b/d6/eb/8bd6eb75-eb93-6eec-5812-fd736b7defbe/mzvf_11201436039859065382.640x312.h264lc.U.p.m4v
2005 | Bénabar | benabar | Le dîner | itunes-assets/Video116/v4/31/e2/a7/31e2a712-1e52-5da6-2f6b-152c90fd9daa/mzvf_16689286613832122221.640x480.h264lc.U.p.m4v
2005 | Olivia Ruiz |  | La femme chocolat | itunes-assets/Video113/v4/d1/bb/ab/d1bbab69-8e01-55b4-06b1-2d05e0c51538/mzvf_7631759576850517092.640x480.h264lc.U.p.m4v
2006 | Renan Luce |  | La lettre | itunes-assets/Video211/v4/4a/c5/4b/4ac54be6-defe-933f-16ff-a10e812637c3/mzvf_178095098190009327.1920w.h264lc.U.p.m4v
1998 | Tryo |  | L'hymne de nos campagnes | itunes-assets/Video211/v4/15/d0/02/15d0020e-223d-3532-06be-f587d4c8402e/mzvf_7570769029507888066.640x480.h264lc.U.p.m4v
2010 | Camélia Jordana |  | Non non non (Ecouter Barbara) | itunes-assets/Video115/v4/6b/34/33/6b343341-b5e5-146a-14cb-04d29a956528/mzvf_6433865873611821753.640x352.h264lc.U.p.m4v
2016 | Amir |  | J'ai cherché | itunes-assets/Video122/v4/33/22/7e/33227e46-8458-5a6f-7c2e-bc343d074c20/mzvf_15935883075402214669.1920w.h264lc.U.p.m4v
2016 | Amir |  | On dirait | itunes-assets/Video211/v4/1a/97/0e/1a970e81-00ad-d576-eaf6-00f179e1573e/mzvf_7793820106649398556.1920w.h264lc.U.p.m4v
2016 | Boulevard des Airs |  | Emmène-moi | itunes-assets/Video221/v4/19/79/09/197909b5-cdcb-ab92-bb75-c99239c33afa/mzvf_14620703686959705501.1920w.h264lc.U.p.m4v
2013 | Julien Doré |  | Paris-Seychelles | itunes-assets/Video125/v4/fe/90/65/fe906556-6b95-92f8-02de-7fc0f31bf78b/mzvf_6286966362650151678.1920w.h264lc.U.p.m4v
2013 | Julien Doré |  | Chou wasabi (feat. Micky Green) | itunes-assets/Video125/v4/bd/cc/92/bdcc92e5-d9fc-fdb9-2cd0-18cfb26ade1b/mzvf_7173931321852350602.1920w.h264lc.U.p.m4v
1999 | M | matthieu chedid | Je dis aime | itunes-assets/Video124/v4/ef/3c/2f/ef3c2f6e-221e-0ee3-0f06-3d8557a4f41d/mzvf_3947905794869650612.640x480.h264lc.U.p.m4v
1999 | M | matthieu chedid | Onde sensuelle | itunes-assets/Video118/v4/4f/ef/a4/4fefa4e6-4279-d99e-d888-d437c4ba1da2/mzvf_9209347675384767563.640x388.h264lc.U.p.m4v
2020 | Benjamin Biolay |  | Comment est ta peine ? | itunes-assets/Video113/v4/c0/1c/09/c01c0924-3dee-0445-5d6c-514a6b34e22c/mzvf_17470649144530974834.1920w.h264lc.U.p.m4v
2022 | Juliette Armanet |  | Flamme | itunes-assets/Video122/v4/f3/0c/eb/f30ceb90-ca6f-989c-e83a-2a56945322fd/mzvf_11044775214783477999.1920w.h264lc.U.p.m4v
2021 | Juliette Armanet |  | Le Dernier Jour du Disco | itunes-assets/Video115/v4/1a/f2/a2/1af2a238-0957-e643-3ac5-20ad65a9058c/mzvf_4063596998828229957.1920w.h264lc.U.p.m4v
2022 | Pomme |  | Nelly | itunes-assets/Video116/v4/30/ba/46/30ba46aa-3db3-8ba8-47db-f2131d60cfe2/mzvf_6264930236597136893.1920w.h264lc.U.p.m4v
2024 | Santa |  | Recommence-moi | itunes-assets/Video221/v4/91/4e/68/914e68ed-a3d8-c2a0-42dc-a890c1178e76/mzvf_654794721142915179.1920w.h264lc.U.p.m4v
2022 | Santa |  | Popcorn Salé | itunes-assets/Video126/v4/62/ab/1c/62ab1c94-e7d9-a817-831e-19f35ffad753/mzvf_14817408426476196667.1920w.h264lc.U.p.m4v
2024 | Pierre Garnier |  | Chaque seconde (feat. M. Pokora) | itunes-assets/Video221/v4/f8/64/8d/f8648d73-7889-5560-6ae6-1e41e928891f/mzvf_10390305936715079954.1920w.h264lc.U.p.m4v
2024 | Pierre Garnier |  | Ceux qu'on était | itunes-assets/Video221/v4/ec/85/73/ec857381-926d-7584-6c84-17ef2046988d/mzvf_157069294313041518.1920w.h264lc.U.p.m4v
2001 | Zazie |  | Rue de la Paix | itunes-assets/Video128/v4/50/7f/dc/507fdc85-b7af-3f64-89f7-19ba3f640a3f/mzvf_9187366252913805339.640x480.h264lc.U.p.m4v
2007 | Zazie |  | Je suis un homme | itunes-assets/Video125/v4/44/8e/f8/448ef843-119a-ab7c-18a4-bb1f4798bab7/mzvf_5249703914675058931.640x272.h264lc.U.p.m4v
1993 | Axelle Red |  | Sensualité | itunes-assets/Video211/v4/01/d0/78/01d07887-c2bd-df17-1fcf-cc4afd31699f/mzvf_2986467942336267775.1920w.h264lc.U.p.m4v
2000 | Henri Salvador |  | Jardin d'hiver | itunes-assets/Video128/v4/30/68/c2/3068c2ce-286c-07ad-91ca-e43a3423f127/mzvf_9163806544647351227.640x364.h264lc.U.p.m4v
1964 | Enrico Macias |  | Les filles de mon pays | itunes-assets/Video116/v4/38/42/60/384260d1-7c4e-b297-7bcf-1f95657432f3/mzvf_5324894323344278339.640x480.h264lc.U.p.m4v
1996 | Étienne Daho |  | Le Premier jour (Du reste de ta vie) | itunes-assets/Video125/v4/93/05/3c/93053c8f-3c2e-2654-7635-4dbddb791b3d/mzvf_3210573672307618212.640x476.h264lc.U.p.m4v
1987 | Demis Roussos |  | Quand je t'aime | itunes-assets/Video211/v4/f6/f7/1c/f6f71c3e-5559-dcce-b706-f0bd0ed00b6e/mzvf_9503112759631701391.1920w.h264lc.U.p.m4v
1993 | Native |  | Si la vie demande ça | itunes-assets/Video116/v4/c1/23/26/c123261d-a823-36fd-f0a6-0d1091a1f8e0/mzvf_908194866147503734.1920w.h264lc.U.p.m4v
1996 | Teri Moïse | teri moise | Les poèmes de Michelle | itunes-assets/Video123/v4/2e/f5/65/2ef565fd-dcc8-469d-b50d-6c2afde1ea15/mzvf_15637374867947027916.640x480.h264lc.U.p.m4v
1997 | Ophélie Winter |  | Le feu qui m'attise | itunes-assets/Video126/v4/6c/ae/71/6cae719f-cece-d648-3970-8427ce275ae6/mzvf_10217000260976489511.1920w.h264lc.U.p.m4v
1995 | Ophélie Winter |  | Dieu m'a donné la foi | itunes-assets/Video116/v4/1b/72/05/1b720508-c393-ba1e-47a8-03cfe73982e7/mzvf_14901920325279330220.1920w.h264lc.U.p.m4v
1998 | Zebda |  | Tomber la chemise | itunes-assets/Video211/v4/0c/a8/87/0ca887f7-f820-806e-43f2-0b1cc95d98b9/mzvf_9794216706148688473.1920w.h264lc.U.p.m4v
2005 | Pauline Croze |  | T'es beau | itunes-assets/Video128/v4/19/61/7b/19617b1a-1d19-54c2-df1d-d463a6ba8d90/mzvf_6244916135554710951.640x480.h264lc.U.p.m4v
2012 | Shy'm | shym | Et alors ! | itunes-assets/Video116/v4/c8/07/6e/c8076e3d-a8cf-4b8e-b093-fced78996ca5/mzvf_8145936427017401559.1920w.h264lc.U.p.m4v
2005 | Emmanuel Moire |  | Je fais de toi mon essentiel (feat. Anne-Laure Girbal) | itunes-assets/Video125/v4/5c/de/cb/5cdecbb2-78dc-17fb-729f-9525a023fe3d/mzvf_7594914316753519624.640x288.h264lc.U.p.m4v
2013 | Emmanuel Moire |  | Beau malheur | itunes-assets/Video118/v4/5f/e9/5d/5fe95d94-a37b-8d66-70dd-b9d9873bc871/mzvf_7100310413273307213.640x334.h264lc.U.p.m4v
2007 | Christophe Willem |  | Double je | itunes-assets/Video125/v4/54/7a/27/547a27d4-e26b-9d0f-e64b-d5aebfbcdadb/mzvf_613797059234628745.640x344.h264lc.U.p.m4v
1992 | Véronique Sanson |  | Rien que de l'eau | itunes-assets/Video115/v4/89/62/96/89629694-5b3b-17d4-8a95-5c0e5f3edb49/mzvf_7170852139242355341.640x452.h264lc.U.p.m4v
2000 | Yannick Noah |  | Simon Papa Tara | itunes-assets/Video115/v4/a7/6e/d8/a76ed886-0274-d121-b540-f5618440fe21/mzvf_8012883700866281242.720w.h264lc.U.p.m4v
1991 | Yannick Noah |  | Saga Africa (ambiance secousse) | itunes-assets/Video211/v4/3f/1d/de/3f1dde01-fce5-f9c1-6e77-c2361d11a9ac/mzvf_2668628270099733690.1920w.h264lc.U.p.m4v
2024 | Helena |  | Mauvais Garçon | itunes-assets/Video221/v4/09/fe/15/09fe159d-3c9b-ba67-b36c-83716e05c7b0/mzvf_8966305878363917332.1920w.h264lc.U.p.m4v
2021 | Barbara Pravi |  | Voilà | itunes-assets/Video124/v4/b1/34/04/b1340464-5191-712b-2b1f-a83d44080d6f/mzvf_5039901679602346551.1920w.h264lc.U.p.m4v
2015 | Fréro Delavega |  | Le chant des sirènes | itunes-assets/Video115/v4/dc/43/1e/dc431eef-8f28-a9f5-4e3f-49be8f55e873/mzvf_964935444436367506.1920w.h264lc.U.p.m4v
2014 | Fréro Delavega |  | Sweet Darling | itunes-assets/Video123/v4/5e/c2/42/5ec24267-914c-c9c8-b63e-a77373a0df36/mzvf_3285272566519432915.1920w.h264lc.U.p.m4v
2015 | Marina Kaye |  | Homeless | itunes-assets/Video115/v4/e6/cf/b3/e6cfb371-4a39-aa0f-9d40-3302b877ffa0/mzvf_5713088464968535776.1920w.h264lc.U.p.m4v
2011 | Brigitte |  | Battez-vous | itunes-assets/Video115/v4/63/75/1d/63751dff-3966-95e9-a312-b88792d48b09/mzvf_3198082195303968903.640x360.h264lc.U.p.m4v
2014 | Brigitte |  | A bouche que veux-tu | itunes-assets/Video118/v4/d4/f9/cf/d4f9cfc0-ce99-117f-050e-d936150d8b80/mzvf_7482568009509947228.1920w.h264lc.U.p.m4v
2010 | Ben l'Oncle Soul |  | Soulman | itunes-assets/Video123/v4/ce/36/18/ce36184d-027d-36e1-cb70-099acf42fb7f/mzvf_1967245642983699281.640x276.h264lc.U.p.m4v
2018 | Jérémy Frerot |  | Revoir | itunes-assets/Video114/v4/95/80/c5/9580c559-6ced-6951-e861-15d3a9ee5d99/mzvf_2137465140097400693.1920w.h264lc.U.p.m4v
2018 | Gauvain Sers |  | Les oubliés | itunes-assets/Video124/v4/8f/e9/a5/8fe9a5fa-79b8-02e0-9575-6945637b8598/mzvf_8640402070171069118.1920w.h264lc.U.p.m4v
1999 | David Hallyday |  | Tu ne m'as pas laissé le temps | itunes-assets/Video211/v4/1b/26/36/1b263661-41c2-2d01-8ac2-654e31d5cce2/mzvf_10175080215890892001.1920w.h264lc.U.p.m4v
1964 | Claude Nougaro |  | Armstrong | itunes-assets/Video211/v4/ed/09/b0/ed09b09c-a218-527d-f196-20b8f7cd7270/mzvf_10013497622199197512.640x480.h264lc.U.p.m4v
2000 | Patrick Fiori |  | Que tu reviennes | itunes-assets/Video125/v4/e8/78/ed/e878edca-15ec-71f5-983e-e18493105aba/mzvf_266379725542435970.720w.h264lc.U.p.m4v
2009 | Mozart l'opéra rock | mozart | L'assasymphonie | itunes-assets/Video211/v4/3f/37/fb/3f37fb4e-3274-0eee-912b-2ec4c1fa37bf/mzvf_3497744078491048287.640x272.h264lc.U.p.m4v
2009 | Mozart l'opéra rock | mozart | Tatoue moi | itunes-assets/Video211/v4/ce/9a/cb/ce9acbe3-9c58-3db0-cebe-6c26a4198a81/mzvf_7429254769723351647.640x352.h264lc.U.p.m4v
`,
  },
  {
    theme: "clipvariete",
    origin: "world",
    list: `
2013 | Stromae |  | Tous les mêmes | itunes-assets/Video125/v4/aa/d2/97/aad29733-d6a2-6e07-f4a2-d082c925c950/mzvf_9099133866452877040.1920w.h264lc.U.p.m4v
2021 | Angèle | angele | Bruxelles je t’aime | itunes-assets/Video116/v4/aa/12/e5/aa12e574-a7af-0abd-5f9f-145e9cc2657d/mzvf_3352224930152501745.1920w.h264lc.U.p.m4v
1995 | Céline Dion |  | Je sais pas | itunes-assets/Video116/v4/82/02/d8/8202d8d9-d13e-701c-b648-6868943745d7/mzvf_15359616760868860610.640x480.h264lc.U.p.m4v
1995 | Céline Dion |  | Pour que tu m'aimes encore | itunes-assets/Video124/v4/d6/ab/d4/d6abd460-8414-649a-73e3-c5bb6aa1493e/mzvf_9315975152343399396.1920w.h264lc.U.p.m4v
1959 | Jacques Brel | brel | La Valse à mille temps | itunes-assets/Video126/v4/5d/06/88/5d068844-b5cd-c080-0eaf-7f8f7f4460cf/mzvf_453642308715469922.1920w.h264lc.U.p.m4v
1977 | Plastic Bertrand |  | Ca Plane Pour Moi | itunes-assets/Video123/v4/ee/a5/68/eea568b6-bfed-8734-c6c1-06af86582c2e/mzvf_9075975644536353290.640x360.h264lc.U.p.m4v
2001 | Garou |  | Seul | itunes-assets/Video116/v4/e2/6f/42/e26f4283-39ac-dcd2-6b0b-f984feb3d152/mzvf_7424732039946499678.640x384.h264lc.U.p.m4v
1989 | Roch Voisine |  | Hélène | itunes-assets/Video118/v4/94/c7/62/94c762ed-cc2c-0ec9-f24c-6bed7ddffb3e/mzvf_4904374802921332016.1920w.h264lc.U.p.m4v
2000 | Isabelle Boulay |  | Parle-moi | itunes-assets/Video114/v4/d4/ec/1f/d4ec1f87-ddf9-d019-d69e-6284080d76ab/mzvf_4679866627011934061.640x408.h264lc.U.p.m4v
2015 | Loïc Nottet | loic nottet | Rhythm Inside | itunes-assets/Video124/v4/55/f3/f0/55f3f020-3319-17b6-f846-6f58a1a7c5a2/mzvf_5317625761256875368.1920w.h264lc.U.p.m4v
1983 | Toto Cutugno |  | L'italiano | itunes-assets/Video211/v4/47/6d/66/476d66d8-cb75-ca50-96b6-274f0f127b03/mzvf_1948177374705817749.1920w.h264lc.U.p.m4v
1990 | Eros Ramazzotti |  | Se bastasse una canzone | itunes-assets/Video211/v4/96/93/b0/9693b082-eebf-235e-b3c0-6bdd88f139ed/mzvf_9591449286736068420.640x480.h264lc.U.p.m4v
1995 | Andrea Bocelli |  | Con Te Partirò | itunes-assets/Video125/v4/b3/b9/d3/b3b9d354-ee35-b24d-db7a-9fe886a7385c/mzvf_1316786777458322539.1920w.h264lc.U.p.m4v
`,
  },
];
