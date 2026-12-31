import type { Origin, ThemeId } from "../backend/src/contract.ts";

type Music = {
  theme: ThemeId;
  origin: Origin;
  /**
   * Une musique par ligne : Réponse | variantes | recherche Deezer | mot attendu dans le
   * titre, l'album ou l'interprète. La recherche peut être « #123 », une piste précise.
   * Pour les tubes, la réponse est l'interprète : Interprète | variantes | chanson.
   */
  list: string;
};

export const music: readonly Music[] = [
  {
    theme: "film",
    origin: "fr",
    list: `Amélie Poulain | le fabuleux destin d'amelie poulain, amelie | comptine d'un autre été yann tiersen | comptine
Intouchables | | una mattina ludovico einaudi | mattina
Les Choristes | | vois sur ton chemin bruno coulais | chemin
Le Grand Bleu | | the big blue overture eric serra | grand bleu
Léon | leon the professional | shape of my heart sting | shape of my heart
Le Cinquième Élément | the fifth element, 5e element | the diva dance eric serra | diva
La Boum | | reality richard sanderson | reality
Les Aventures de Rabbi Jacob | rabbi jacob | les aventures de rabbi jacob vladimir cosma | rabbi jacob
Le Grand Blond avec une chaussure noire | le grand blond | le grand blond avec une chaussure noire vladimir cosma | grand blond
L'Aile ou la Cuisse | | l'aile ou la cuisse vladimir cosma | aile ou la cuisse
La Chèvre | | la chèvre vladimir cosma | chevre
Les Demoiselles de Rochefort | | chanson des jumelles demoiselles de rochefort | jumelles
Les Parapluies de Cherbourg | | les parapluies de cherbourg michel legrand | parapluies
Un homme et une femme | | un homme et une femme francis lai | homme et une femme
Le Professionnel | | chi mai ennio morricone | chi mai
Le Clan des Siciliens | | #1815387907 |
Le Gendarme de Saint-Tropez | le gendarme | douliou douliou saint tropez | tropez
Jeux interdits | | jeux interdits narciso yepes | interdit
La Famille Bélier | | je vole louane | je vole
La Folie des grandeurs | | la folie des grandeurs michel polnareff | folie des grandeurs
Les Bronzés | | #3500234341 |
La Cité de la peur | | la carioca alain chabat gérard darmon | carioca
Brice de Nice | | le casse de brice jean dujardin | brice
Les Visiteurs | | enae volare mezzo eric lévi | volare
La Môme | la vie en rose | non je ne regrette rien édith piaf | regrette`,
  },
  {
    theme: "film",
    origin: "us",
    list: `Star Wars | la guerre des etoiles | star wars main title john williams | star wars
Pirates des Caraïbes | pirates of the caribbean | he's a pirate klaus badelt | pirate
Titanic | | my heart will go on celine dion | heart will go
Jurassic Park | | theme from jurassic park john williams | jurassic
Les Dents de la mer | jaws | #65443651 |
Indiana Jones | | raiders march john williams | raiders
Retour vers le futur | back to the future | #119871328 |
Rocky | | gonna fly now bill conti | gonna fly
Rocky III | rocky 3, rocky | eye of the tiger survivor | eye of the tiger
Mission Impossible | | mission impossible theme lalo schifrin | mission
Inception | | time hans zimmer inception | time
Interstellar | | cornfield chase hans zimmer | cornfield
Gladiator | | now we are free hans zimmer lisa gerrard | now we are free
Le Parrain | the godfather | godfather nino rota love theme | godfather
Pulp Fiction | | misirlou dick dale | misirlou
SOS Fantômes | ghostbusters | ghostbusters ray parker jr | ghostbusters
Grease | | you're the one that i want john travolta | one that i want
Dirty Dancing | | the time of my life bill medley | time of my life
Bodyguard | the bodyguard | i will always love you whitney houston | always love you
La La Land | | city of stars ryan gosling | city of stars
Avengers | the avengers | the avengers alan silvestri | avengers
Forrest Gump | | forrest gump suite alan silvestri | gump
8 Mile | | lose yourself eminem | lose yourself
Top Gun | | danger zone kenny loggins | danger zone
Flashdance | | flashdance what a feeling irene cara | feeling
Footloose | | footloose kenny loggins | footloose
Fight Club | | where is my mind pixies | where is my mind
Matrix | the matrix | #123491176 |
The Dark Knight | batman, le chevalier noir | a dark knight hans zimmer james newton howard | dark knight
Superman | | superman main title john williams | superman
E.T. l'extra-terrestre | et, e t | flying theme e.t. john williams | flying
La Liste de Schindler | schindler's list | schindler's list theme john williams | schindler
Edward aux mains d'argent | edward scissorhands | ice dance danny elfman | ice dance
L'Exorciste | the exorcist | tubular bells mike oldfield | tubular bells
Halloween | | halloween theme john carpenter | halloween
Psychose | psycho | psycho the murder bernard herrmann | murder
Terminator 2 | terminator | terminator 2 main title brad fiedel | terminator
Kill Bill | | battle without honor or humanity tomoyasu hotei | battle without
Pretty Woman | | oh pretty woman roy orbison | pretty woman
Le Flic de Beverly Hills | beverly hills cop | axel f harold faltermeyer | axel f
The Blues Brothers | blues brothers | #13100386 |
La Fièvre du samedi soir | saturday night fever | stayin' alive bee gees | stayin
Men in Black | mib | men in black will smith | men in black
Space Jam | | space jam quad city dj's | space jam
Twilight | | bella's lullaby carter burwell | bella
Hunger Games | the hunger games | the hanging tree james newton howard jennifer lawrence | hanging tree
Requiem for a Dream | | lux aeterna clint mansell | lux aeterna
Drive | | nightcall kavinsky | nightcall
Oppenheimer | | can you hear the music ludwig göransson | can you hear
Fast and Furious 7 | fast and furious | see you again wiz khalifa | see you again
The Greatest Showman | | this is me keala settle | this is me
Spider-Man | | spider-man main title danny elfman | spider
Le Magicien d'Oz | the wizard of oz | over the rainbow judy garland | over the rainbow
2001, l'Odyssée de l'espace | 2001 | also sprach zarathustra 2001 a space odyssey | zarathustra
Les Gardiens de la Galaxie | guardians of the galaxy | hooked on a feeling blue swede | hooked
Reservoir Dogs | | stuck in the middle with you stealers wheel | stuck in the middle
Barbie | | what was i made for billie eilish | made for
Wayne's World | | dream weaver gary wright | dream weaver
Austin Powers | | soul bossa nova quincy jones | bossa nova`,
  },
  {
    theme: "film",
    origin: "world",
    list: `Harry Potter | | hedwig's theme john williams | hedwig
Le Seigneur des Anneaux | lord of the rings, lotr | concerning hobbits howard shore | hobbits
James Bond | 007 | james bond theme john barry | bond
Skyfall | james bond | skyfall adele | skyfall
Le Bon, la Brute et le Truand | the good the bad and the ugly | #3089012 |
Il était une fois dans l'Ouest | once upon a time in the west | man with a harmonica ennio morricone | harmonica
Slumdog Millionaire | | jai ho a.r. rahman | jai ho
Mamma Mia! | | mamma mia meryl streep | mamma mia
Trainspotting | | born slippy underworld | born slippy
Cinema Paradiso | | cinema paradiso ennio morricone | paradiso
Le Troisième Homme | the third man | the third man theme anton karas | third man
Les Chariots de feu | chariots of fire | chariots of fire vangelis | chariots`,
  },
  {
    theme: "film",
    origin: "jp",
    list: `Furyo | merry christmas mr lawrence | merry christmas mr lawrence ryuichi sakamoto | lawrence
Godzilla | | godzilla main title akira ifukube | godzilla
L'Été de Kikujiro | kikujiro | summer joe hisaishi | summer`,
  },
  {
    theme: "anim",
    origin: "fr",
    list: `Arthur et les Minimoys | arthur | arthur et les minimoys eric serra | minimoys
Les Douze Travaux d'Astérix | asterix | astérix les douze travaux gérard calvi | aster
Ernest et Célestine | | ernest et célestine vincent courtois | celestine
Les Triplettes de Belleville | | #3441946471 |`,
  },
  {
    theme: "anim",
    origin: "us",
    list: `Le Roi Lion | lion king | hakuna matata le roi lion | hakuna
La Reine des neiges | frozen | libérée délivrée | délivrée
Toy Story | | je suis ton ami charlélie couture | ami
Shrek | | all star smash mouth | all star
Aladdin | | ce rêve bleu aladdin | reve bleu
La Petite Sirène | the little mermaid | sous l'océan la petite sirène | ocean
La Belle et la Bête | beauty and the beast | histoire éternelle la belle et la bête | histoire eternelle
Le Livre de la jungle | the jungle book | il en faut peu pour être heureux | il en faut peu
Vaiana | moana | le bleu lumière cerise calixte | bleu lumiere
Coco | | ne m'oublie pas coco | oublie pas
Encanto | | ne parlons pas de bruno encanto | bruno
Mulan | | comme un homme mulan | comme un homme
Pocahontas | | #714372362 |
Hercule | hercules | de zéro en héros hercule | hero
Tarzan | | toujours dans mon coeur phil collins | coeur
Les Aristochats | aristochats | tout le monde veut devenir un cat | cat
Blanche-Neige et les Sept Nains | blanche neige | heigh-ho blanche neige | heigh
Là-haut | up | married life michael giacchino | married life
Ratatouille | | le festin camille | festin
Les Indestructibles | the incredibles | the incredits michael giacchino | incredits
Moi, moche et méchant 2 | moi moche et mechant, les minions | happy pharrell williams | happy
Madagascar | | i like to move it madagascar | move it
Anastasia | | loin du froid de décembre anastasia | decembre
L'Étrange Noël de monsieur Jack | l'etrange noel de mr jack | this is halloween danny elfman | this is halloween
KPop Demon Hunters | k pop demon hunters | golden huntr/x | golden
Dragons | how to train your dragon | test drive john powell | test drive
Spider-Man: New Generation | spider man, spider verse | sunflower post malone swae lee | sunflower
Raiponce | tangled | je veux y croire raiponce | y croire
Monstres et Cie | monsters inc | monsters inc randy newman | monsters`,
  },
  {
    theme: "anim",
    origin: "jp",
    list: `Le Voyage de Chihiro | chihiro, spirited away | one summer's day joe hisaishi | summer
Le Château ambulant | howl's moving castle | merry-go-round of life joe hisaishi | merry
Mon voisin Totoro | totoro | my neighbor totoro joe hisaishi | totoro
Princesse Mononoké | mononoke | princess mononoke joe hisaishi | mononoke
Ponyo sur la falaise | ponyo | ponyo on the cliff by the sea joe hisaishi | ponyo
Kiki la petite sorcière | kiki | a town with an ocean view joe hisaishi | ocean view
Your Name | kimi no na wa | sparkle radwimps | sparkle
Akira | | kaneda geinoh yamashirogumi | kaneda
Le Château dans le ciel | laputa | laputa castle in the sky joe hisaishi | sky`,
  },
  {
    theme: "serie",
    origin: "fr",
    list: `Kaamelott | | kaamelott alexandre astier | kaamelott
Hélène et les Garçons | | hélène et les garçons générique | garcons
Premiers Baisers | | #99314696 |
Le Miel et les Abeilles | | le miel et les abeilles | abeilles
Caméra Café | | caméra café générique | camera cafe
Le Bureau des légendes | | le bureau des légendes rob | legendes
Les Revenants | | hungry face mogwai | hungry face
Versailles | | outro m83 | outro
Arsène Lupin | lupin | gentleman cambrioleur jacques dutronc | cambrioleur
Les Brigades du Tigre | | la complainte des apaches | apaches
Belle et Sébastien | | l'oiseau belle et sébastien | oiseau
Lupin | arsene lupin | lupin mathieu lamboley | lupin
Un gars, une fille | un gars une fille | un gars une fille générique | un gars
Commissaire Moulin | | commissaire moulin générique | moulin
Les Filles d'à côté | | les filles d'à côté générique | filles d'a cote`,
  },
  {
    theme: "serie",
    origin: "us",
    list: `Arcane | | #1535046792 |
Game of Thrones | got, le trone de fer | game of thrones main title ramin djawadi | main title
Stranger Things | | stranger things kyle dixon michael stein | stranger things
Friends | | i'll be there for you the rembrandts | be there for you
Breaking Bad | | breaking bad main title theme dave porter | breaking bad
Les Simpson | the simpsons, simpsons | #2786250902 |
X-Files | aux frontieres du reel, the x files | x-files theme mark snow | x-files
The Big Bang Theory | big bang theory | big bang theory theme barenaked ladies | big bang
Mercredi | wednesday | paint it black wednesday addams cello | paint it black
Narcos | | tuyo rodrigo amarante | tuyo
Malcolm | malcolm in the middle | #2425476855 |
Les Soprano | the sopranos | woke up this morning a3 | woke up this morning
Dexter | | dexter main title rolfe kent | dexter
The Walking Dead | walking dead | #414308332 |
Dr House | house | teardrop massive attack | teardrop
Alerte à Malibu | baywatch | i'm always here jimi jamison | always here
K 2000 | k2000, knight rider | knight rider theme | knight rider
L'Agence tous risques | the a team | the a-team theme mike post | a-team
MacGyver | | macgyver theme randy edelman | macgyver
Magnum | magnum pi | magnum p.i. theme mike post | magnum
Twin Peaks | | twin peaks theme angelo badalamenti | twin peaks
The Mandalorian | mandalorian | the mandalorian ludwig göransson | mandalorian
Desperate Housewives | | desperate housewives danny elfman | housewives
Les Experts | csi | who are you the who | who are you
Miami Vice | deux flics a miami | miami vice theme jan hammer | miami vice
Dallas | | dallas theme jerrold immel | dallas
Buffy contre les vampires | buffy | buffy the vampire slayer nerf herder | buffy
Charmed | | how soon is now love spit love | how soon is now
Smallville | | save me remy zero | save me
How I Met Your Mother | himym | hey beautiful the solids | hey beautiful
La Famille Addams | the addams family | the addams family vic mizzy | addams
South Park | | south park theme primus | south park
Succession | | succession main title theme nicholas britell | succession
Westworld | | westworld main title ramin djawadi | westworld
Euphoria | | all for us labrinth zendaya | all for us
Prison Break | | #118207582 |
Le Prince de Bel-Air | the fresh prince of bel air | fresh prince of bel-air dj jazzy jeff | bel-air
Hawaï police d'État | hawaii five o | hawaii five-o the ventures | hawaii
Mission Impossible | | mission impossible lalo schifrin | mission
Zorro | | #2085321387 |`,
  },
  {
    theme: "serie",
    origin: "world",
    list: `La Casa de Papel | money heist | my life is going on cecilia krull | my life is going on
Peaky Blinders | | red right hand nick cave | red right hand
Squid Game | | way back then jung jae il | way back
Sherlock | | sherlock opening titles david arnold michael price | sherlock
Doctor Who | dr who | doctor who theme murray gold | doctor who
Downton Abbey | | #1728101187 |
Dark | | goodbye apparat | goodbye
Amicalement vôtre | the persuaders | the persuaders john barry | persuaders
Benny Hill | | yakety sax boots randolph | yakety
Chapeau melon et bottes de cuir | the avengers | #97415020 |`,
  },
  {
    theme: "enfance",
    origin: "fr",
    list: `Les Mondes engloutis | | #93111672 |
Il était une fois... l'homme | il etait une fois l'homme | #1186037482 |
Totally Spies! | totally spies | #3073728231 |
Code Lyoko | | un monde sans danger code lyoko | sans danger
Il était une fois... la vie | il etait une fois la vie | hymne à la vie sandra kim | vie
Inspecteur Gadget | | inspecteur gadget générique | gadget
Les Mystérieuses Cités d'or | les cites d'or | les mystérieuses cités d'or générique | cites d'or
Ulysse 31 | | ulysse 31 générique | ulysse
Miraculous | ladybug, miraculous ladybug | miraculous ladybug générique lou | miraculous
Oggy et les Cafards | oggy | #417705542 |
Barbapapa | | barbapapa générique | barbapapa
L'Île aux enfants | casimir | l'île aux enfants casimir | enfants
Bonne nuit les petits | | bonne nuit les petits générique | bonne nuit
Chapi Chapo | | chapi chapo | chapi
Wakfu | | wakfu générique | wakfu`,
  },
  {
    theme: "enfance",
    origin: "us",
    list: `Denver, le dernier dinosaure | denver | #1744602287 |
Bob l'éponge | spongebob, bob l eponge | spongebob squarepants theme | spongebob
Scooby-Doo | scoubidou, scooby doo | scooby doo where are you | scooby
Les Tortues Ninja | tmnt, tortues ninja | les tortues ninja générique | tortues
La Bande à Picsou | ducktales, picsou | la bande à picsou générique | picsou
La Panthère rose | the pink panther | the pink panther theme henry mancini | pink panther
Phinéas et Ferb | phineas et ferb | today is gonna be a great day bowling for soup | great day
Kim Possible | | #855956772 |
Power Rangers | | go go power rangers theme ron wasserman | power rangers
X-Men | | x-men the animated series theme | x-men
Tic et Tac, les rangers du risque | tic et tac | tic et tac les rangers du risque générique | rangers du risque
Les Maîtres de l'univers | musclor, he man | les maîtres de l'univers générique | univers`,
  },
  {
    theme: "anime",
    origin: "jp",
    list: `Juliette je t'aime | maison ikkoku | #16576217 |
Princesse Sarah | | #1263897752 |
Astro le petit robot | astro boy, astro | #3731420812 |
Pokémon | | générique pokemon attrapez-les tous | pokemon
Naruto | | sadness and sorrow naruto | sadness
Naruto Shippuden | naruto | blue bird ikimono gakari | blue bird
L'Attaque des Titans | attack on titan, snk, shingeki no kyojin | guren no yumiya linked horizon | guren
Dragon Ball Z | dbz, dragon ball | cha la head cha la | cha-la
Death Note | | #2665292252 |
One Piece | | we are hiroshi kitadani one piece | we are
Demon Slayer | kimetsu no yaiba | gurenge lisa | gurenge
Jujutsu Kaisen | jjk | kaikai kitan eve | kaikai
Fullmetal Alchemist | fma | again yui fullmetal alchemist | again
My Hero Academia | mha, boku no hero academia | peace sign kenshi yonezu | peace sign
Neon Genesis Evangelion | evangelion | a cruel angel's thesis yoko takahashi | cruel
Tokyo Ghoul | | unravel tk from ling tosite sigure | unravel
One Punch Man | | #4293120472 |
Bleach | | asterisk orange range | aster
Hunter x Hunter | hxh | departure masatoshi ono | departure
Cowboy Bebop | | tank! the seatbelts | tank
Sailor Moon | | #976656202 |
Olive et Tom | captain tsubasa | olive et tom générique | olive et tom
Nicky Larson | city hunter | get wild tm network | get wild
Goldorak | | goldorak générique | goldorak
Chainsaw Man | | kick back kenshi yonezu | kick back
Albator | | albator générique eric charden | albator
Capitaine Flam | | capitaine flam générique | flam
Candy | candy candy | candy générique dessin animé | candy
Les Chevaliers du Zodiaque | saint seiya | les chevaliers du zodiaque bernard minet | zodiaque
Yu-Gi-Oh! | yugioh | yu-gi-oh theme | yu-gi-oh
Spy x Family | | mixed nuts official hige dandism | mixed nuts
Oshi no Ko | | idol yoasobi | idol
JoJo's Bizarre Adventure | jojo | bloody stream coda | bloody stream
Dan Da Dan | dandadan | otonoke creepy nuts | otonoke
Ken le Survivant | hokuto no ken | ai wo torimodose crystal king | ai
Frieren | | yusha yoasobi | yoasobi
Black Clover | | black catcher vickeblanka | black catcher
Demon Slayer: Le Train de l'infini | demon slayer | homura lisa | homura`,
  },
  {
    theme: "jeurecent",
    origin: "fr",
    list: `Assassin's Creed II | assassin's creed | ezio's family jesper kyd | ezio
Assassin's Creed IV: Black Flag | assassin's creed, black flag | assassin's creed iv black flag main theme brian tyler | black flag
Clair Obscur: Expedition 33 | expedition 33, clair obscur | lumière lorien testard clair obscur | lumi
Rayman Legends | rayman | rayman legends christophe héral | rayman
Dishonored | | the drunken whaler dishonored | whaler
Life Is Strange | | to all of you syd matters | to all of you
Detroit: Become Human | detroit | detroit become human kara main theme philip sheppard | kara
A Plague Tale | a plague tale innocence | a plague tale olivier derivière | plague
Dead Cells | | dead cells yoann laulan prisoner's awakening | prisoner
Heavy Rain | | heavy rain normand corbeil ethan mars | ethan
Far Cry 3 | far cry | make it bun dem skrillex damian marley | bun dem
Dofus | | dofus | dofus`,
  },
  {
    theme: "jeurecent",
    origin: "us",
    list: `The Last of Us | tlou | the last of us gustavo santaolalla | last of us
Skyrim | the elder scrolls, elder scrolls v skyrim | dragonborn jeremy soule | dragonborn
Undertale | | megalovania toby fox | megalovania
Deltarune | | rude buster toby fox | rude buster
Red Dead Redemption 2 | red dead redemption, rdr2, red dead | unshaken d'angelo red dead redemption 2 | unshaken
GTA San Andreas | gta, grand theft auto | grand theft auto san andreas theme michael hunter | san andreas
GTA IV | gta 4, gta | soviet connection michael hunter | soviet
Portal | | #3947067451 |
Doom | | bfg division mick gordon | bfg
League of Legends | lol | #109701582 |
God of War | | god of war bear mccreary | god of war
Stardew Valley | | stardew valley overture concernedape | stardew
Plants vs. Zombies | plantes contre zombies | plants vs zombies laura shigihara grasswalk | grass
Fallout 4 | fallout | fallout 4 main theme inon zur | fallout 4
Fallout: New Vegas | fallout | big iron marty robbins | big iron
Uncharted | | nate's theme greg edmonson | nate
World of Warcraft | wow | legends of azeroth world of warcraft | azeroth
Overwatch | | #857705452 |
Call of Duty: Modern Warfare 2 | call of duty, cod | modern warfare 2 opening titles hans zimmer | warfare
Half-Life 2 | half life | #3947008371 |
Borderlands | | ain't no rest for the wicked cage the elephant | wicked
Geometry Dash | | stereo madness forever bound | stereo madness
Five Nights at Freddy's | fnaf | five nights at freddy's the living tombstone | five nights
Hades | | hades darren korb no escape | escape
Journey | | #1240919852 |
Guitar Hero III | guitar hero | through the fire and flames dragonforce | fire and flames
Terraria | | #2482478311 |`,
  },
  {
    theme: "jeurecent",
    origin: "world",
    list: `Minecraft | | sweden c418 minecraft | sweden
The Witcher 3 | the witcher, witcher | #448311922 |
Hollow Knight | | hollow knight christopher larkin | hollow knight
Angry Birds | | angry birds theme | angry birds
Cyberpunk 2077 | cyberpunk | i really want to stay at your house rosa walton | stay at your
Celeste | | resurrections lena raine celeste | resurrections
Cuphead | | cuphead floral fury kristofer maddigan | floral
Mass Effect 2 | mass effect | suicide mission jack wall | suicide mission
Ori and the Blind Forest | ori | ori lost in the storm gareth coker | ori
Hotline Miami | | hydrogen m.o.o.n. | hydrogen
Baldur's Gate 3 | baldur's gate, bg3 | down by the river borislav slavov | down by the river
Balatro | | balatro main theme louisf | balatro
Subnautica | | subnautica abandon ship simon chylinski | abandon ship
Gris | | #598615992 |
Payday 2 | payday | payday 2 razormind simon viklund | razormind
Genshin Impact | genshin | genshin impact main theme yu-peng chen | genshin`,
  },
  {
    theme: "jeurecent",
    origin: "jp",
    list: `Shadow of the Colossus | | #722636382 |
Animal Crossing: New Horizons | animal crossing | animal crossing new horizons theme | animal crossing
Elden Ring | | elden ring main theme | elden ring
Dark Souls | | gwyn lord of cinder motoi sakuraba | gwyn
Persona 5 | persona | last surprise lyn persona 5 | last surprise
NieR: Automata | nier | weight of the world nier automata | weight of the world
Devil May Cry 5 | devil may cry, dmc | devil trigger casey edwards | devil trigger
Monster Hunter | | proof of a hero monster hunter | proof of a hero
Wii Sports | wii | wii sports theme | wii sports
Super Smash Bros. Ultimate | super smash bros, smash bros | lifelight super smash bros ultimate | lifelight
Splatoon | | #1076116562 |
Metal Gear Rising | metal gear | rules of nature jamie christopherson | rules of nature
Zelda: Breath of the Wild | the legend of zelda, zelda, breath of the wild, botw | breath of the wild main theme | breath of the wild
Super Mario Galaxy | mario, super mario, mario galaxy | gusty garden galaxy | gusty garden
Bloodborne | | cleric beast bloodborne | cleric beast`,
  },
  {
    theme: "jeuretro",
    origin: "jp",
    list: `Kingdom Hearts | | dearly beloved yoko shimomura | dearly beloved
Super Mario Bros. | mario, super mario | #639180512 |
The Legend of Zelda | zelda | #3666793632 |
Zelda: Ocarina of Time | zelda, the legend of zelda, ocarina of time | #4339413942 |
Final Fantasy VII | final fantasy, ff7 | one-winged angel nobuo uematsu | wing
Final Fantasy X | final fantasy, ffx, ff10 | to zanarkand nobuo uematsu | zanarkand
Sonic the Hedgehog | sonic | green hill zone sonic masato nakamura | green hill
Street Fighter II | street fighter | guile theme street fighter ii | guile
Pokémon Rouge et Bleu | pokemon | pokemon red blue pallet town theme | pallet
Metal Gear Solid | mgs, metal gear | metal gear solid main theme | metal gear
Mario Kart 64 | mario kart | mario kart 64 theme | mario kart
Silent Hill 2 | silent hill | theme of laura akira yamaoka | laura
Castlevania | | bloody tears castlevania | bloody tears
Mega Man 2 | mega man, megaman | dr wily stage mega man 2 | wily
Chrono Trigger | | #78517489 |
Pac-Man | pacman | pac-man fever | pac-man
Kirby | | kirby gourmet race | gourmet race
Donkey Kong Country | donkey kong | #3704145232 |
Tekken 3 | tekken | tekken 3 theme | tekken
F-Zero | f zero | big blue f-zero | big blue
Super Mario 64 | mario, super mario | dire dire docks super mario 64 | dire
Resident Evil 2 | resident evil | resident evil 2 save room theme | resident evil`,
  },
  {
    theme: "jeuretro",
    origin: "world",
    list: `Tetris | | #14779855 |
Battlefield 1942 | battlefield | battlefield 1942 theme | battlefield
Tomb Raider | | tomb raider theme nathan mccree | tomb raider`,
  },
  {
    theme: "jeuretro",
    origin: "us",
    list: `Diablo II | diablo | tristram matt uelmen | tristram
Halo | | halo theme mjolnir mix martin o'donnell | halo
Les Sims | the sims, sims | the sims mark russo now entering | sims
Tony Hawk's Pro Skater | tony hawk | superman goldfinger | superman
Crash Bandicoot | | crash bandicoot n sane trilogy | crash
Doom (1993) | doom | at doom's gate bobby prince | doom
The Secret of Monkey Island | monkey island | monkey island theme michael land | monkey island
Mortal Kombat | | techno syndrome mortal kombat the immortals | techno syndrome
StarCraft | | starcraft terran theme | terran`,
  },
  {
    theme: "variete",
    origin: "fr",
    list: `Jean-Jacques Goldman | goldman | je marche seul
Michel Sardou | sardou | les lacs du connemara
Patrick Sébastien | sebastien | les sardines
Images | les demons de minuit | les démons de minuit
Francis Cabrel | cabrel | je l'aime à mourir
Johnny Hallyday | johnny | allumer le feu
Claude François | cloclo | alexandrie alexandra
Joe Dassin | | les champs-élysées
Dalida | | laissez-moi danser
Édith Piaf | piaf | la vie en rose
Charles Aznavour | aznavour | la bohème
Mylène Farmer | | désenchantée
Renaud | | mistral gagnant
Daniel Balavoine | balavoine | l'aziza
France Gall | | ella, elle l'a
Michel Berger | | la groupie du pianiste
Michel Polnareff | polnareff | on ira tous au paradis
Laurent Voulzy | voulzy | rockollection
Alain Souchon | souchon | foule sentimentale
Patrick Bruel | bruel | casser la voix
Florent Pagny | pagny | savoir aimer
Louane | | avenir
Vianney | | je m'en vais
Zaz | | je veux
Kendji Girac | kendji | color gitano
Desireless | | voyage voyage
Jeanne Mas | | en rouge et noir
Gold | | capitaine abandonné
Gilbert Montagné | | on va s'aimer
Début de Soirée | | nuit de folie
La Compagnie Créole | | c'est bon pour le moral
Partenaire Particulier | | partenaire particulier
Vanessa Paradis | | joe le taxi
Alizée | | moi... lolita
Clara Luciani | | la grenade
Christophe Maé | | on s'attache
Philippe Katerine | katerine | louxor j'adore
Pierre Bachelet | | les corons
Jacques Dutronc | dutronc | et moi, et moi, et moi
Zaho de Sagazan | | la symphonie des éclairs
Slimane | | mon amour
Marc Lavoine | | elle a les yeux revolver
Serge Gainsbourg | gainsbourg | bonnie and clyde
Hugues Aufray | | santiano
Gérard Blanc | | une autre histoire
Peter et Sloane | peter & sloane | besoin de rien envie de toi
Les Poppys | poppys | non non rien n'a changé
Jenifer | | au soleil
Tryo | | l'hymne de nos campagnes`,
  },
  {
    theme: "variete",
    origin: "world",
    list: `Céline Dion | | pour que tu m'aimes encore
Lio | | banana split
Jacques Brel | brel | ne me quitte pas
Plastic Bertrand | | ça plane pour moi
Garou | | seul
Angèle | | balance ton quoi
Stromae | | papaoutai
Roch Voisine | | hélène
Lara Fabian | | je t'aime
Annie Cordy | | tata yoyo`,
  },
  {
    theme: "pop",
    origin: "fr",
    list: `Daft Punk | | get lucky
Aya Nakamura | | djadja
Gims | maitre gims | sapés comme jamais
David Guetta | guetta | titanium
Justice | | d.a.n.c.e
Stardust | | music sounds better with you
Modjo | | lady hear me tonight
Bob Sinclar | | love generation
Martin Solveig | | hello
Kungs | | this girl
Ofenbach | | be mine
M83 | | midnight city
Phoenix | | lisztomania
DJ Snake | | turn down for what
Patrick Hernandez | | born to be alive
Cerrone | | supernature
Ottawan | | d.i.s.c.o.
Willy William | | ego
Mr. Oizo | mr oizo | flat beat
Air | | sexy boy
Christine and the Queens | | christine
Yelle | | à cause des garçons
Keen'V | keen v | j'aimerais trop
Wejdene | | anissa
Jain | | makeba
Lorie | | sur un air latino
Imany | | don't be so shy
Indila | | dernière danse
Collectif Métissé | | laisse tomber tes problèmes
L5 | | toutes les femmes de ta vie`,
  },
  {
    theme: "pop",
    origin: "us",
    list: `Michael Jackson | mj | billie jean
Britney Spears | britney | baby one more time
Lady Gaga | | poker face
Earth, Wind & Fire | earth wind and fire | september
Madonna | | like a prayer
Beyoncé | | crazy in love
Bruno Mars | | just the way you are
Katy Perry | | firework
Taylor Swift | | shake it off
Billie Eilish | | bad guy
Ariana Grande | | 7 rings
Miley Cyrus | | flowers
Black Eyed Peas | the black eyed peas | i gotta feeling
Maroon 5 | | moves like jagger
Village People | | y.m.c.a.
Gloria Gaynor | | i will survive
Donna Summer | | hot stuff
Whitney Houston | | i wanna dance with somebody
Cher | | believe
Backstreet Boys | | i want it that way
Cyndi Lauper | | girls just want to have fun
Prince | | purple rain
LMFAO | | party rock anthem
Sabrina Carpenter | | espresso
Olivia Rodrigo | | good 4 u
Stevie Wonder | | superstition
Chic | | le freak
Kool & The Gang | kool and the gang | celebration
The Jackson 5 | jackson 5, jackson five | i want you back
Kesha | | tik tok
Lana Del Rey | | summertime sadness
Justin Timberlake | | cry me a river
Gnarls Barkley | | crazy
Tina Turner | | the best
Destiny's Child | | say my name
Ricky Martin | | livin' la vida loca
Alicia Keys | | no one
Chappell Roan | | good luck babe
Aretha Franklin | | respect
Bill Withers | | ain't no sunshine`,
  },
  {
    theme: "pop",
    origin: "world",
    list: `ABBA | | dancing queen
Gala | | freed from desire
The Weeknd | weeknd | blinding lights
Eiffel 65 | | blue da ba dee
Rick Astley | | never gonna give you up
Luis Fonsi | | despacito
Shakira | | hips don't lie
Vengaboys | | boom boom boom boom
Tones and I | | dance monkey
a-ha | aha | take on me
Magic System | | #431338152
Dua Lipa | | levitating
Rihanna | | umbrella
Adele | | rolling in the deep
Ed Sheeran | | shape of you
Spice Girls | the spice girls | wannabe
Aqua | | barbie girl
Boney M. | boney m | rasputin
Wham! | wham | wake me up before you go-go
Eurythmics | | sweet dreams
Psy | | gangnam style
Avicii | | wake me up
Kylie Minogue | | can't get you out of my head
Modern Talking | | you're my heart, you're my soul
Lou Bega | | mambo no. 5
O-Zone | ozone | dragostea din tei
Haddaway | | what is love
Corona | | the rhythm of the night
Justin Bieber | | baby
Sia | | chandelier
Lorde | | royals
Gotye | | somebody that i used to know
Amy Winehouse | | back to black
Elton John | | i'm still standing
Pet Shop Boys | | it's a sin
Las Ketchup | | aserejé
Kaoma | | lambada
Daddy Yankee | | gasolina
BTS | | dynamite
BLACKPINK | | ddu-du ddu-du
ROSÉ | rose | apt.
Harry Styles | | as it was
Technotronic | | pump up the jam
Snap! | snap | rhythm is a dancer
Bob Marley | bob marley and the wailers | could you be loved
Los Del Rio | | macarena
Carly Rae Jepsen | | call me maybe
Robbie Williams | | feel
Sean Paul | | get busy`,
  },
  {
    theme: "pop",
    origin: "jp",
    list: `YOASOBI | | #824731152 |
Kyary Pamyu Pamyu | | ponponpon
PIKOTARO | | ppap
Miki Matsubara | | stay with me
Mariya Takeuchi | | plastic love
Ado | | usseewa
Fujii Kaze | | shinunoga e-wa
Hikaru Utada | utada hikaru | first love
Creepy Nuts | | bling-bang-bang-born
Perfume | | polyrhythm`,
  },
  {
    theme: "rock",
    origin: "fr",
    list: `Indochine | | l'aventurier
Téléphone | telephone | un autre monde
Trust | | antisocial
Louise Attaque | | j't'emmène au vent
Superbus | | butterfly
BB Brunes | | dis-moi
Kyo | | dernière danse
Les Négresses Vertes | negresses vertes | zobi la mouche
Mano Negra | | mala vida
Matmatah | | lambé an dro
Niagara | | pendant que les champs brûlent
Shaka Ponk | | i'm picky
Gojira | | stranded
Les Wampas | | manu chao
Skip the Use | | nameless world
Les Rita Mitsouko | rita mitsouko | marcia baïla
Axel Bauer | | cargo de nuit
Mickey 3D | | respire
Dionysos | | song for jedi
Luke | | la sentinelle
Astonvilla | | raisonne
Taxi Girl | | cherchez le garçon`,
  },
  {
    theme: "rock",
    origin: "us",
    list: `Nirvana | | smells like teen spirit
Toto | | africa
Guns N' Roses | guns n roses, guns and roses | sweet child o' mine
Metallica | | enter sandman
Linkin Park | | in the end
Green Day | | american idiot
Red Hot Chili Peppers | rhcp | californication
Bon Jovi | | livin' on a prayer
Journey | | don't stop believin'
Eagles | the eagles | hotel california
The Doors | doors | light my fire
Aerosmith | | i don't want to miss a thing
Rage Against the Machine | ratm | killing in the name
The White Stripes | white stripes | seven nation army
blink-182 | blink 182 | all the small things
Evanescence | | bring me to life
Foo Fighters | | everlong
The Killers | killers | mr. brightside
Van Halen | | jump
KISS | | i was made for lovin' you
Joan Jett & the Blackhearts | joan jett | i love rock 'n roll
System of a Down | soad | chop suey
The Offspring | offspring | pretty fly
The Beach Boys | beach boys | surfin' u.s.a.
Creedence Clearwater Revival | creedence, ccr | fortunate son
Imagine Dragons | | believer
Lynyrd Skynyrd | | sweet home alabama
R.E.M. | rem | losing my religion
Tracy Chapman | | fast car
Twenty One Pilots | | stressed out`,
  },
  {
    theme: "rock",
    origin: "world",
    list: `Queen | | bohemian rhapsody
Coldplay | | viva la vida
The Beatles | beatles | here comes the sun
The Rolling Stones | rolling stones | satisfaction
Pink Floyd | | another brick in the wall
AC/DC | acdc | highway to hell
U2 | | with or without you
Oasis | | wonderwall
Muse | | uprising
Radiohead | | creep
Arctic Monkeys | | do i wanna know
Scorpions | | wind of change
The Police | police | every breath you take
Dire Straits | | sultans of swing
Deep Purple | | smoke on the water
Led Zeppelin | led zep | whole lotta love
The Cranberries | cranberries | zombie
Black Sabbath | | paranoid
The Clash | clash | should i stay or should i go
Blur | | song 2
Depeche Mode | | enjoy the silence
The Cure | cure | boys don't cry
Rammstein | | du hast
Måneskin | maneskin | beggin'
Gorillaz | | feel good inc.
Europe | | the final countdown
Nickelback | | how you remind me
The Verve | verve | bitter sweet symphony
Supertramp | | breakfast in america
Iron Maiden | | the trooper
Franz Ferdinand | | take me out
Tame Impala | | the less i know the better`,
  },
  {
    theme: "rock",
    origin: "jp",
    list: `BABYMETAL | | gimme chocolate
ONE OK ROCK | | wherever you are
X Japan | | kurenai
L'Arc-en-Ciel | larc en ciel | driver's high`,
  },
  {
    theme: "rap",
    origin: "fr",
    list: `Orelsan | | la quête
IAM | | je danse le mia
Suprême NTM | ntm | ma benz
MC Solaar | | bouge de là
Manau | | la tribu de dana
Booba | | dkr
Jul | | tchikita
Nekfeu | | on verra
PNL | | au dd
Ninho | | lettre à une femme
13 Organisé | 13 organise | bande organisée
Soprano | | cosmo
Sexion d'Assaut | | avant qu'elle parte
Black M | | sur ma route
Bigflo & Oli | bigflo et oli | dommage
Diam's | diams | la boulette
Sniper | | gravé dans la roche
113 | | tonton du bled
Kaaris | | tchoin
Vald | | désaccordé
Gazo | | die
Tiakola | | meuda
Niska | | réseaux
Naps | | la kiffance
Fonky Family | | art de rue
Rohff | | qui est l'exemple
Kery James | | banlieusards
Lomepal | | trop beau
Heuss L'enfoiré | heuss | moulaga
L'Algérino | algerino | les menottes
Lartiste | | chocolat
Doc Gynéco | | né ici
Ménélik | | bye bye
Alliance Ethnik | | respect
Tragédie | | hey oh
Casseurs Flowters | | la mort du disco
Passi | | je zappe et je mate
Koba LaD | | rr 9.1
SCH | | champs-élysées
Leto | | macaroni`,
  },
  {
    theme: "rap",
    origin: "us",
    list: `Eminem | | the real slim shady
Snoop Dogg | snoop | drop it like it's hot
50 Cent | | in da club
Dr. Dre | | still d.r.e.
2Pac | tupac | california love
The Notorious B.I.G. | notorious big, biggie | hypnotize
Kanye West | ye | stronger
JAY-Z | jay z | empire state of mind
Kendrick Lamar | | humble
Travis Scott | | goosebumps
Coolio | | gangsta's paradise
Lil Nas X | | old town road
Cypress Hill | | insane in the brain
Outkast | | hey ya
Fugees | the fugees | killing me softly
The Sugarhill Gang | sugarhill gang | rapper's delight
Vanilla Ice | | ice ice baby
MC Hammer | | u can't touch this
House of Pain | | jump around
Nicki Minaj | | super bass
Macklemore | macklemore and ryan lewis | thrift shop
Post Malone | | rockstar
Warren G | | regulate
Missy Elliott | | get ur freak on
Flo Rida | | low
Beastie Boys | | intergalactic
Juice WRLD | | lucid dreams
Wiz Khalifa | | black and yellow
Doja Cat | | say so
Cardi B | | bodak yellow`,
  },
  {
    theme: "rap",
    origin: "world",
    list: `Drake | | hotline bling
Damso | | macarena
M.I.A. | mia | paper planes
Benny B | | vous êtes fous
Central Cee | | doja
Soolking | | guérilla
Hamza | | life
Dizzee Rascal | | bonkers`,
  },
  {
    theme: "enfance",
    origin: "world",
    list: `Marsupilami | | #3980343321 |
Les Schtroumpfs | the smurfs | la schtroumpf party | schtroumpf
Pat' Patrouille | paw patrol, la pat patrouille | #727411222 |`,
  },
];
