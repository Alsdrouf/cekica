import type { Origin } from "../backend/src/contract.ts";
import type { ThemeId } from "./themes.mts";

export type Music = {
  theme: ThemeId;
  origin: Origin;
  /**
   * Une musique par ligne : Année | Réponse | variantes | recherche Deezer | mot attendu dans le
   * titre, l'album ou l'interprète. La recherche peut être « #123 », une piste précise.
   * Pour les tubes, la réponse est l'interprète : Année | Interprète | variantes | chanson.
   */
  list: string;
};

export const music: readonly Music[] = [
  {
    theme: "film",
    origin: "fr",
    list: `2001 | Amélie Poulain | le fabuleux destin d'amelie poulain, amelie | comptine d'un autre été yann tiersen | comptine
2011 | Intouchables | | una mattina ludovico einaudi | mattina
2004 | Les Choristes | | vois sur ton chemin bruno coulais | chemin
1988 | Le Grand Bleu | | the big blue overture eric serra | grand bleu
1994 | Léon | leon the professional | shape of my heart sting | shape of my heart
1997 | Le Cinquième Élément | the fifth element, 5e element | the diva dance eric serra | diva
1980 | La Boum | | reality richard sanderson | reality
1973 | Les Aventures de Rabbi Jacob | rabbi jacob | les aventures de rabbi jacob vladimir cosma | rabbi jacob
1972 | Le Grand Blond avec une chaussure noire | le grand blond | le grand blond avec une chaussure noire vladimir cosma | grand blond
1976 | L'Aile ou la Cuisse | | l'aile ou la cuisse vladimir cosma | aile ou la cuisse
1981 | La Chèvre | | la chèvre vladimir cosma | chevre
1967 | Les Demoiselles de Rochefort | | chanson des jumelles demoiselles de rochefort | jumelles
1964 | Les Parapluies de Cherbourg | | les parapluies de cherbourg michel legrand | parapluies
1966 | Un homme et une femme | | un homme et une femme francis lai | homme et une femme
1981 | Le Professionnel | | chi mai ennio morricone | chi mai
1969 | Le Clan des Siciliens | | #1815387907 |
1964 | Le Gendarme de Saint-Tropez | le gendarme | douliou douliou saint tropez | tropez
1952 | Jeux interdits | | jeux interdits narciso yepes | interdit
2014 | La Famille Bélier | | je vole louane | je vole
1971 | La Folie des grandeurs | | la folie des grandeurs michel polnareff | folie des grandeurs
1978 | Les Bronzés | | #3500234341 |
1994 | La Cité de la peur | | la carioca alain chabat gérard darmon | carioca
2005 | Brice de Nice | | le casse de brice jean dujardin | brice
1993 | Les Visiteurs | | enae volare mezzo eric lévi | volare
2007 | La Môme | la vie en rose | non je ne regrette rien édith piaf | regrette`,
  },
  {
    theme: "film",
    origin: "us",
    list: `1977 | Star Wars | la guerre des etoiles | star wars main title john williams | star wars
2003 | Pirates des Caraïbes | pirates of the caribbean | he's a pirate klaus badelt | pirate
1997 | Titanic | | my heart will go on celine dion | heart will go
1993 | Jurassic Park | | theme from jurassic park john williams | jurassic
1975 | Les Dents de la mer | jaws | #65443651 |
1981 | Indiana Jones | | raiders march john williams | raiders
1985 | Retour vers le futur | back to the future | #119871328 |
1976 | Rocky | | gonna fly now bill conti | gonna fly
1982 | Rocky III | rocky 3, rocky | eye of the tiger survivor | eye of the tiger
1996 | Mission Impossible | | mission impossible theme lalo schifrin | mission
2010 | Inception | | time hans zimmer inception | time
2014 | Interstellar | | cornfield chase hans zimmer | cornfield
2000 | Gladiator | | now we are free hans zimmer lisa gerrard | now we are free
1972 | Le Parrain | the godfather | godfather nino rota love theme | godfather
1994 | Pulp Fiction | | misirlou dick dale | misirlou
1984 | SOS Fantômes | ghostbusters | ghostbusters ray parker jr | ghostbusters
1978 | Grease | | you're the one that i want john travolta | one that i want
1987 | Dirty Dancing | | the time of my life bill medley | time of my life
1992 | Bodyguard | the bodyguard | i will always love you whitney houston | always love you
2016 | La La Land | | city of stars ryan gosling | city of stars
2012 | Avengers | the avengers | the avengers alan silvestri | avengers
1994 | Forrest Gump | | forrest gump suite alan silvestri | gump
2002 | 8 Mile | | lose yourself eminem | lose yourself
1986 | Top Gun | | danger zone kenny loggins | danger zone
1983 | Flashdance | | flashdance what a feeling irene cara | feeling
1984 | Footloose | | footloose kenny loggins | footloose
1999 | Fight Club | | where is my mind pixies | where is my mind
1999 | Matrix | the matrix | #123491176 |
2008 | The Dark Knight | batman, le chevalier noir | a dark knight hans zimmer james newton howard | dark knight
1978 | Superman | | superman main title john williams | superman
1982 | E.T. l'extra-terrestre | et, e t | flying theme e.t. john williams | flying
1993 | La Liste de Schindler | schindler's list | schindler's list theme john williams | schindler
1990 | Edward aux mains d'argent | edward scissorhands | ice dance danny elfman | ice dance
1973 | L'Exorciste | the exorcist | tubular bells mike oldfield | tubular bells
1978 | Halloween | | halloween theme john carpenter | halloween
1960 | Psychose | psycho | psycho the murder bernard herrmann | murder
1991 | Terminator 2 | terminator | terminator 2 main title brad fiedel | terminator
2003 | Kill Bill | | battle without honor or humanity tomoyasu hotei | battle without
1990 | Pretty Woman | | oh pretty woman roy orbison | pretty woman
1984 | Le Flic de Beverly Hills | beverly hills cop | axel f harold faltermeyer | axel f
1980 | The Blues Brothers | blues brothers | #13100386 |
1977 | La Fièvre du samedi soir | saturday night fever | stayin' alive bee gees | stayin
1997 | Men in Black | mib | men in black will smith | men in black
1996 | Space Jam | | space jam quad city dj's | space jam
2008 | Twilight | | bella's lullaby carter burwell | bella
2014 | Hunger Games : La Révolte | hunger games, the hunger games | the hanging tree james newton howard jennifer lawrence | hanging tree
2000 | Requiem for a Dream | | lux aeterna clint mansell | lux aeterna
2011 | Drive | | nightcall kavinsky | nightcall
2023 | Oppenheimer | | can you hear the music ludwig göransson | can you hear
2015 | Fast and Furious 7 | fast and furious | see you again wiz khalifa | see you again
2017 | The Greatest Showman | | this is me keala settle | this is me
2002 | Spider-Man | | spider-man main title danny elfman | spider
1939 | Le Magicien d'Oz | the wizard of oz | over the rainbow judy garland | over the rainbow
1968 | 2001, l'Odyssée de l'espace | 2001 | also sprach zarathustra 2001 a space odyssey | zarathustra
2014 | Les Gardiens de la Galaxie | guardians of the galaxy | hooked on a feeling blue swede | hooked
1992 | Reservoir Dogs | | stuck in the middle with you stealers wheel | stuck in the middle
2023 | Barbie | | what was i made for billie eilish | made for
1992 | Wayne's World | | dream weaver gary wright | dream weaver
1997 | Austin Powers | | soul bossa nova quincy jones | bossa nova`,
  },
  {
    theme: "film",
    origin: "world",
    list: `2001 | Harry Potter | | hedwig's theme john williams | hedwig
2001 | Le Seigneur des Anneaux | lord of the rings, lotr | concerning hobbits howard shore | hobbits
1962 | James Bond | 007 | james bond theme john barry | bond
2012 | Skyfall | james bond | skyfall adele | skyfall
1966 | Le Bon, la Brute et le Truand | the good the bad and the ugly | #3089012 |
1968 | Il était une fois dans l'Ouest | once upon a time in the west | man with a harmonica ennio morricone | harmonica
2008 | Slumdog Millionaire | | jai ho a.r. rahman | jai ho
2008 | Mamma Mia! | | mamma mia meryl streep | mamma mia
1996 | Trainspotting | | born slippy underworld | born slippy
1988 | Cinema Paradiso | | cinema paradiso ennio morricone | paradiso
1949 | Le Troisième Homme | the third man | the third man theme anton karas | third man
1981 | Les Chariots de feu | chariots of fire | chariots of fire vangelis | chariots`,
  },
  {
    theme: "film",
    origin: "jp",
    list: `1983 | Furyo | merry christmas mr lawrence | merry christmas mr lawrence ryuichi sakamoto | lawrence
1954 | Godzilla | | godzilla main title akira ifukube | godzilla
1999 | L'Été de Kikujiro | kikujiro | summer joe hisaishi | summer`,
  },
  {
    theme: "anim",
    origin: "fr",
    list: `2006 | Arthur et les Minimoys | arthur | arthur et les minimoys eric serra | minimoys
1976 | Les Douze Travaux d'Astérix | asterix | astérix les douze travaux gérard calvi | aster
2012 | Ernest et Célestine | | ernest et célestine vincent courtois | celestine
2003 | Les Triplettes de Belleville | | #3441946471 |`,
  },
  {
    theme: "anim",
    origin: "us",
    list: `1994 | Le Roi Lion | lion king | hakuna matata le roi lion | hakuna
2013 | La Reine des neiges | frozen | libérée délivrée | délivrée
1995 | Toy Story | | je suis ton ami charlélie couture | ami
2001 | Shrek | | all star smash mouth | all star
1992 | Aladdin | | ce rêve bleu aladdin | reve bleu
1989 | La Petite Sirène | the little mermaid | sous l'océan la petite sirène | ocean
1991 | La Belle et la Bête | beauty and the beast | histoire éternelle la belle et la bête | histoire eternelle
1967 | Le Livre de la jungle | the jungle book | il en faut peu pour être heureux | il en faut peu
2016 | Vaiana | moana | le bleu lumière cerise calixte | bleu lumiere
2017 | Coco | | ne m'oublie pas coco | oublie pas
2021 | Encanto | | ne parlons pas de bruno encanto | bruno
1998 | Mulan | | comme un homme mulan | comme un homme
1995 | Pocahontas | | #714372362 |
1997 | Hercule | hercules | de zéro en héros hercule | hero
1999 | Tarzan | | toujours dans mon coeur phil collins | coeur
1970 | Les Aristochats | aristochats | tout le monde veut devenir un cat | cat
1937 | Blanche-Neige et les Sept Nains | blanche neige | heigh-ho blanche neige | heigh
2009 | Là-haut | up | married life michael giacchino | married life
2007 | Ratatouille | | le festin camille | festin
2004 | Les Indestructibles | the incredibles | the incredits michael giacchino | incredits
2013 | Moi, moche et méchant 2 | moi moche et mechant, les minions | happy pharrell williams | happy
2005 | Madagascar | | i like to move it madagascar | move it
1997 | Anastasia | | loin du froid de décembre anastasia | decembre
1993 | L'Étrange Noël de monsieur Jack | l'etrange noel de mr jack | this is halloween danny elfman | this is halloween
2025 | KPop Demon Hunters | k pop demon hunters | golden huntr/x | golden
2010 | Dragons | how to train your dragon | test drive john powell | test drive
2018 | Spider-Man: New Generation | spider man, spider verse | sunflower post malone swae lee | sunflower
2010 | Raiponce | tangled | je veux y croire raiponce | y croire
2001 | Monstres et Cie | monsters inc | monsters inc randy newman | monsters`,
  },
  {
    theme: "anim",
    origin: "jp",
    list: `2001 | Le Voyage de Chihiro | chihiro, spirited away | one summer's day joe hisaishi | summer
2004 | Le Château ambulant | howl's moving castle | merry-go-round of life joe hisaishi | merry
1988 | Mon voisin Totoro | totoro | my neighbor totoro joe hisaishi | totoro
1997 | Princesse Mononoké | mononoke | princess mononoke joe hisaishi | mononoke
2008 | Ponyo sur la falaise | ponyo | ponyo on the cliff by the sea joe hisaishi | ponyo
1989 | Kiki la petite sorcière | kiki | a town with an ocean view joe hisaishi | ocean view
2016 | Your Name | kimi no na wa | sparkle radwimps | sparkle
1988 | Akira | | kaneda geinoh yamashirogumi | kaneda
1986 | Le Château dans le ciel | laputa | laputa castle in the sky joe hisaishi | sky`,
  },
  {
    theme: "serie",
    origin: "fr",
    list: `2005 | Kaamelott | | kaamelott alexandre astier | kaamelott
1992 | Hélène et les Garçons | | hélène et les garçons générique | garcons
1991 | Premiers Baisers | | #99314696 |
1992 | Le Miel et les Abeilles | | le miel et les abeilles | abeilles
2001 | Caméra Café | | caméra café générique | camera cafe
2015 | Le Bureau des légendes | | le bureau des légendes rob | legendes
2012 | Les Revenants | | hungry face mogwai | hungry face
2015 | Versailles | | outro m83 | outro
1971 | Arsène Lupin | lupin | gentleman cambrioleur jacques dutronc | cambrioleur
1974 | Les Brigades du Tigre | | la complainte des apaches | apaches
1965 | Belle et Sébastien | | l'oiseau belle et sébastien | oiseau
2021 | Lupin | arsene lupin | lupin mathieu lamboley | lupin
1999 | Un gars, une fille | un gars une fille | un gars une fille générique | un gars
1976 | Commissaire Moulin | | commissaire moulin générique | moulin`,
  },
  {
    theme: "serie",
    origin: "us",
    list: `2021 | Arcane | | #1535046792 |
2011 | Game of Thrones | got, le trone de fer | game of thrones main title ramin djawadi | main title
2016 | Stranger Things | | stranger things kyle dixon michael stein | stranger things
1994 | Friends | | i'll be there for you the rembrandts | be there for you
2008 | Breaking Bad | | breaking bad main title theme dave porter | breaking bad
1989 | Les Simpson | the simpsons, simpsons | #2786250902 |
1993 | X-Files | aux frontieres du reel, the x files | x-files theme mark snow | x-files
2007 | The Big Bang Theory | big bang theory | big bang theory theme barenaked ladies | big bang
2022 | Mercredi | wednesday | paint it black wednesday addams cello | paint it black
2015 | Narcos | | tuyo rodrigo amarante | tuyo
2000 | Malcolm | malcolm in the middle | #2425476855 |
1999 | Les Soprano | the sopranos | woke up this morning a3 | woke up this morning
2006 | Dexter | | dexter main title rolfe kent | dexter
2010 | The Walking Dead | walking dead | #414308332 |
2004 | Dr House | house | teardrop massive attack | teardrop
1989 | Alerte à Malibu | baywatch | i'm always here jimi jamison | always here
1982 | K 2000 | k2000, knight rider | knight rider theme | knight rider
1983 | L'Agence tous risques | the a team | the a-team theme mike post | a-team
1985 | MacGyver | | macgyver theme randy edelman | macgyver
1980 | Magnum | magnum pi | magnum p.i. theme mike post | magnum
1990 | Twin Peaks | | twin peaks theme angelo badalamenti | twin peaks
2019 | The Mandalorian | mandalorian | the mandalorian ludwig göransson | mandalorian
2004 | Desperate Housewives | | desperate housewives danny elfman | housewives
2000 | Les Experts | csi | who are you the who | who are you
1984 | Miami Vice | deux flics a miami | miami vice theme jan hammer | miami vice
1978 | Dallas | | dallas theme jerrold immel | dallas
1997 | Buffy contre les vampires | buffy | buffy the vampire slayer nerf herder | buffy
1998 | Charmed | | how soon is now love spit love | how soon is now
2001 | Smallville | | save me remy zero | save me
2005 | How I Met Your Mother | himym | hey beautiful the solids | hey beautiful
1964 | La Famille Addams | the addams family | the addams family vic mizzy | addams
1997 | South Park | | south park theme primus | south park
2018 | Succession | | succession main title theme nicholas britell | succession
2016 | Westworld | | westworld main title ramin djawadi | westworld
2019 | Euphoria | | all for us labrinth zendaya | all for us
2005 | Prison Break | | #118207582 |
1990 | Le Prince de Bel-Air | the fresh prince of bel air | fresh prince of bel-air dj jazzy jeff | bel-air
1968 | Hawaï police d'État | hawaii five o | hawaii five-o the ventures | hawaii
1966 | Mission Impossible | | mission impossible lalo schifrin | mission
1957 | Zorro | | #2085321387 |`,
  },
  {
    theme: "serie",
    origin: "world",
    list: `2017 | La Casa de Papel | money heist | my life is going on cecilia krull | my life is going on
2013 | Peaky Blinders | | red right hand nick cave | red right hand
2021 | Squid Game | | way back then jung jae il | way back
2010 | Sherlock | | sherlock opening titles david arnold michael price | sherlock
1963 | Doctor Who | dr who | doctor who theme murray gold | doctor who
2010 | Downton Abbey | | #1728101187 |
2017 | Dark | | goodbye apparat | goodbye
1971 | Amicalement vôtre | the persuaders | the persuaders john barry | persuaders
1969 | Benny Hill | | yakety sax boots randolph | yakety
1961 | Chapeau melon et bottes de cuir | the avengers | #97415020 |`,
  },
  {
    theme: "enfance",
    origin: "fr",
    list: `1985 | Les Mondes engloutis | | #93111672 |
1978 | Il était une fois... l'homme | il etait une fois l'homme | #1186037482 |
2001 | Totally Spies! | totally spies | #3073728231 |
2003 | Code Lyoko | | un monde sans danger code lyoko | sans danger
1987 | Il était une fois... la vie | il etait une fois la vie | hymne à la vie sandra kim | vie
1983 | Inspecteur Gadget | | inspecteur gadget générique | gadget
1982 | Les Mystérieuses Cités d'or | les cites d'or | les mystérieuses cités d'or générique | cites d'or
1981 | Ulysse 31 | | ulysse 31 générique | ulysse
2015 | Miraculous | ladybug, miraculous ladybug | miraculous ladybug générique lou | miraculous
1998 | Oggy et les Cafards | oggy | #417705542 |
1974 | Barbapapa | | barbapapa générique | barbapapa
1974 | L'Île aux enfants | casimir | l'île aux enfants casimir | enfants
1962 | Bonne nuit les petits | | bonne nuit les petits générique | bonne nuit
1974 | Chapi Chapo | | chapi chapo | chapi
2008 | Wakfu | | wakfu générique | wakfu`,
  },
  {
    theme: "enfance",
    origin: "us",
    list: `1988 | Denver, le dernier dinosaure | denver | #1744602287 |
1999 | Bob l'éponge | spongebob, bob l eponge | spongebob squarepants theme | spongebob
1969 | Scooby-Doo | scoubidou, scooby doo | scooby doo where are you | scooby
1987 | Les Tortues Ninja | tmnt, tortues ninja | les tortues ninja générique | tortues
1987 | La Bande à Picsou | ducktales, picsou | la bande à picsou générique | picsou
1969 | La Panthère rose | the pink panther | the pink panther theme henry mancini | pink panther
2007 | Phinéas et Ferb | phineas et ferb | today is gonna be a great day bowling for soup | great day
2002 | Kim Possible | | #855956772 |
1993 | Power Rangers | | go go power rangers theme ron wasserman | power rangers
1992 | X-Men | | x-men the animated series theme | x-men
1989 | Tic et Tac, les rangers du risque | tic et tac | tic et tac les rangers du risque générique | rangers du risque
1983 | Les Maîtres de l'univers | musclor, he man | les maîtres de l'univers générique | univers`,
  },
  {
    theme: "anime",
    origin: "jp",
    list: `1986 | Juliette je t'aime | maison ikkoku | #16576217 |
1985 | Princesse Sarah | | #1263897752 |
1980 | Astro le petit robot | astro boy, astro | #3731420812 |
1997 | Pokémon | | générique pokemon attrapez-les tous | pokemon
2002 | Naruto | | sadness and sorrow naruto | sadness
2007 | Naruto Shippuden | naruto | blue bird ikimono gakari | blue bird
2013 | L'Attaque des Titans | attack on titan, snk, shingeki no kyojin | guren no yumiya linked horizon | guren
1989 | Dragon Ball Z | dbz, dragon ball | cha la head cha la | cha-la
2006 | Death Note | | #2665292252 |
1999 | One Piece | | we are hiroshi kitadani one piece | we are
2019 | Demon Slayer | kimetsu no yaiba | gurenge lisa | gurenge
2020 | Jujutsu Kaisen | jjk | kaikai kitan eve | kaikai
2009 | Fullmetal Alchemist: Brotherhood | fullmetal alchemist, fma | again yui fullmetal alchemist | again
2016 | My Hero Academia | mha, boku no hero academia | peace sign kenshi yonezu | peace sign
1995 | Neon Genesis Evangelion | evangelion | a cruel angel's thesis yoko takahashi | cruel
2014 | Tokyo Ghoul | | unravel tk from ling tosite sigure | unravel
2015 | One Punch Man | | #4293120472 |
2004 | Bleach | | asterisk orange range | aster
2011 | Hunter x Hunter | hxh | departure masatoshi ono | departure
1998 | Cowboy Bebop | | tank! the seatbelts | tank
1992 | Sailor Moon | | #976656202 |
1983 | Olive et Tom | captain tsubasa | olive et tom générique | olive et tom
1987 | Nicky Larson | city hunter | get wild tm network | get wild
1975 | Goldorak | | goldorak générique | goldorak
2022 | Chainsaw Man | | kick back kenshi yonezu | kick back
1978 | Albator | | albator générique eric charden | albator
1978 | Capitaine Flam | | capitaine flam générique | flam
1976 | Candy | candy candy | candy générique dessin animé | candy
1986 | Les Chevaliers du Zodiaque | saint seiya | les chevaliers du zodiaque bernard minet | zodiaque
2000 | Yu-Gi-Oh! | yugioh | yu-gi-oh theme | yu-gi-oh
2022 | Spy x Family | | mixed nuts official hige dandism | mixed nuts
2023 | Oshi no Ko | | idol yoasobi | idol
2012 | JoJo's Bizarre Adventure | jojo | bloody stream coda | bloody stream
2024 | Dan Da Dan | dandadan | otonoke creepy nuts | otonoke
1984 | Ken le Survivant | hokuto no ken | ai wo torimodose crystal king | ai
2023 | Frieren | | yusha yoasobi | yoasobi
2017 | Black Clover | | black catcher vickeblanka | black catcher
2020 | Demon Slayer: Le Train de l'infini | demon slayer | homura lisa | homura`,
  },
  {
    theme: "jeurecent",
    origin: "fr",
    list: `2009 | Assassin's Creed II | assassin's creed | ezio's family jesper kyd | ezio
2013 | Assassin's Creed IV: Black Flag | assassin's creed, black flag | assassin's creed iv black flag main theme brian tyler | black flag
2025 | Clair Obscur: Expedition 33 | expedition 33, clair obscur | lumière lorien testard clair obscur | lumi
2013 | Rayman Legends | rayman | rayman legends christophe héral | rayman
2012 | Dishonored | | the drunken whaler dishonored | whaler
2015 | Life Is Strange | | to all of you syd matters | to all of you
2018 | Detroit: Become Human | detroit | detroit become human kara main theme philip sheppard | kara
2019 | A Plague Tale | a plague tale innocence | a plague tale olivier derivière | plague
2018 | Dead Cells | | dead cells yoann laulan prisoner's awakening | prisoner
2010 | Heavy Rain | | heavy rain normand corbeil ethan mars | ethan
2012 | Far Cry 3 | far cry | make it bun dem skrillex damian marley | bun dem
2004 | Dofus | | dofus | dofus`,
  },
  {
    theme: "jeurecent",
    origin: "us",
    list: `2013 | The Last of Us | tlou | the last of us gustavo santaolalla | last of us
2011 | Skyrim | the elder scrolls, elder scrolls v skyrim | dragonborn jeremy soule | dragonborn
2015 | Undertale | | megalovania toby fox | megalovania
2018 | Deltarune | | rude buster toby fox | rude buster
2018 | Red Dead Redemption 2 | red dead redemption, rdr2, red dead | unshaken d'angelo red dead redemption 2 | unshaken
2004 | GTA San Andreas | gta, grand theft auto | grand theft auto san andreas theme michael hunter | san andreas
2008 | GTA IV | gta 4, gta | soviet connection michael hunter | soviet
2007 | Portal | | #3947067451 |
2016 | Doom | | bfg division mick gordon | bfg
2009 | League of Legends | lol | #109701582 |
2018 | God of War | | god of war bear mccreary | god of war
2016 | Stardew Valley | | stardew valley overture concernedape | stardew
2009 | Plants vs. Zombies | plantes contre zombies | plants vs zombies laura shigihara grasswalk | grass
2015 | Fallout 4 | fallout | fallout 4 main theme inon zur | fallout 4
2010 | Fallout: New Vegas | fallout | big iron marty robbins | big iron
2007 | Uncharted | | nate's theme greg edmonson | nate
2004 | World of Warcraft | wow | legends of azeroth world of warcraft | azeroth
2016 | Overwatch | | #857705452 |
2009 | Call of Duty: Modern Warfare 2 | call of duty, cod | modern warfare 2 opening titles hans zimmer | warfare
2004 | Half-Life 2 | half life | #3947008371 |
2009 | Borderlands | | ain't no rest for the wicked cage the elephant | wicked
2013 | Geometry Dash | | stereo madness forever bound | stereo madness
2014 | Five Nights at Freddy's | fnaf | five nights at freddy's the living tombstone | five nights
2020 | Hades | | hades darren korb no escape | escape
2012 | Journey | | #1240919852 |
2007 | Guitar Hero III | guitar hero | through the fire and flames dragonforce | fire and flames
2011 | Terraria | | #2482478311 |`,
  },
  {
    theme: "jeurecent",
    origin: "world",
    list: `2011 | Minecraft | | sweden c418 minecraft | sweden
2015 | The Witcher 3 | the witcher, witcher | #448311922 |
2017 | Hollow Knight | | hollow knight christopher larkin | hollow knight
2009 | Angry Birds | | angry birds theme | angry birds
2020 | Cyberpunk 2077 | cyberpunk | i really want to stay at your house rosa walton | stay at your
2018 | Celeste | | resurrections lena raine celeste | resurrections
2017 | Cuphead | | cuphead floral fury kristofer maddigan | floral
2010 | Mass Effect 2 | mass effect | suicide mission jack wall | suicide mission
2015 | Ori and the Blind Forest | ori | ori lost in the storm gareth coker | ori
2012 | Hotline Miami | | hydrogen m.o.o.n. | hydrogen
2023 | Baldur's Gate 3 | baldur's gate, bg3 | down by the river borislav slavov | down by the river
2024 | Balatro | | balatro main theme louisf | balatro
2018 | Subnautica | | subnautica abandon ship simon chylinski | abandon ship
2018 | Gris | | #598615992 |
2013 | Payday 2 | payday | payday 2 razormind simon viklund | razormind
2020 | Genshin Impact | genshin | genshin impact main theme yu-peng chen | genshin`,
  },
  {
    theme: "jeurecent",
    origin: "jp",
    list: `2005 | Shadow of the Colossus | | #722636382 |
2020 | Animal Crossing: New Horizons | animal crossing | animal crossing new horizons theme | animal crossing
2022 | Elden Ring | | elden ring main theme | elden ring
2011 | Dark Souls | | gwyn lord of cinder motoi sakuraba | gwyn
2016 | Persona 5 | persona | last surprise lyn persona 5 | last surprise
2017 | NieR: Automata | nier | weight of the world nier automata | weight of the world
2019 | Devil May Cry 5 | devil may cry, dmc | devil trigger casey edwards | devil trigger
2004 | Monster Hunter | | proof of a hero monster hunter | proof of a hero
2006 | Wii Sports | wii | wii sports theme | wii sports
2018 | Super Smash Bros. Ultimate | super smash bros, smash bros | lifelight super smash bros ultimate | lifelight
2015 | Splatoon | | #1076116562 |
2013 | Metal Gear Rising | metal gear | rules of nature jamie christopherson | rules of nature
2017 | Zelda: Breath of the Wild | the legend of zelda, zelda, breath of the wild, botw | breath of the wild main theme | breath of the wild
2007 | Super Mario Galaxy | mario, super mario, mario galaxy | gusty garden galaxy | gusty garden
2015 | Bloodborne | | cleric beast bloodborne | cleric beast`,
  },
  {
    theme: "jeuretro",
    origin: "jp",
    list: `2002 | Kingdom Hearts | | dearly beloved yoko shimomura | dearly beloved
1985 | Super Mario Bros. | mario, super mario | #639180512 |
1986 | The Legend of Zelda | zelda | #3666793632 |
1998 | Zelda: Ocarina of Time | zelda, the legend of zelda, ocarina of time | #4339413942 |
1997 | Final Fantasy VII | final fantasy, ff7 | one-winged angel nobuo uematsu | wing
2001 | Final Fantasy X | final fantasy, ffx, ff10 | to zanarkand nobuo uematsu | zanarkand
1991 | Sonic the Hedgehog | sonic | green hill zone sonic masato nakamura | green hill
1991 | Street Fighter II | street fighter | guile theme street fighter ii | guile
1996 | Pokémon Rouge et Bleu | pokemon | pokemon red blue pallet town theme | pallet
1998 | Metal Gear Solid | mgs, metal gear | metal gear solid main theme | metal gear
1996 | Mario Kart 64 | mario kart | mario kart 64 theme | mario kart
2001 | Silent Hill 2 | silent hill | theme of laura akira yamaoka | laura
1986 | Castlevania | | bloody tears castlevania | bloody tears
1988 | Mega Man 2 | mega man, megaman | dr wily stage mega man 2 | wily
1995 | Chrono Trigger | | #78517489 |
1980 | Pac-Man | pacman | pac-man fever | pac-man
1992 | Kirby | | kirby gourmet race | gourmet race
1994 | Donkey Kong Country | donkey kong | #3704145232 |
1997 | Tekken 3 | tekken | tekken 3 theme | tekken
1990 | F-Zero | f zero | big blue f-zero | big blue
1996 | Super Mario 64 | mario, super mario | dire dire docks super mario 64 | dire
1998 | Resident Evil 2 | resident evil | resident evil 2 save room theme | resident evil`,
  },
  {
    theme: "jeuretro",
    origin: "world",
    list: `1984 | Tetris | | #14779855 |
2002 | Battlefield 1942 | battlefield | battlefield 1942 theme | battlefield
1996 | Tomb Raider | | tomb raider theme nathan mccree | tomb raider`,
  },
  {
    theme: "jeuretro",
    origin: "us",
    list: `2000 | Diablo II | diablo | tristram matt uelmen | tristram
2001 | Halo | | halo theme mjolnir mix martin o'donnell | halo
2000 | Les Sims | the sims, sims | the sims mark russo now entering | sims
1999 | Tony Hawk's Pro Skater | tony hawk | superman goldfinger | superman
1996 | Crash Bandicoot | | crash bandicoot n sane trilogy | crash
1993 | Doom (1993) | doom | at doom's gate bobby prince | doom
1990 | The Secret of Monkey Island | monkey island | monkey island theme michael land | monkey island
1992 | Mortal Kombat | | techno syndrome mortal kombat the immortals | techno syndrome
1998 | StarCraft | | starcraft terran theme | terran`,
  },
  {
    theme: "variete",
    origin: "fr",
    list: `1985 | Jean-Jacques Goldman | goldman | je marche seul
1981 | Michel Sardou | sardou | les lacs du connemara
2006 | Patrick Sébastien | sebastien | les sardines
1986 | Images | les demons de minuit | les démons de minuit
1979 | Francis Cabrel | cabrel | je l'aime à mourir
1998 | Johnny Hallyday | johnny | allumer le feu
1977 | Claude François | cloclo | alexandrie alexandra
1969 | Joe Dassin | | les champs-élysées
1979 | Dalida | | laissez-moi danser
1947 | Édith Piaf | piaf | la vie en rose
1965 | Charles Aznavour | aznavour | la bohème
1991 | Mylène Farmer | | désenchantée
1985 | Renaud | | mistral gagnant
1985 | Daniel Balavoine | balavoine | l'aziza
1987 | France Gall | | ella, elle l'a
1980 | Michel Berger | | la groupie du pianiste
1972 | Michel Polnareff | polnareff | on ira tous au paradis
1977 | Laurent Voulzy | voulzy | rockollection
1993 | Alain Souchon | souchon | foule sentimentale
1989 | Patrick Bruel | bruel | casser la voix
1997 | Florent Pagny | pagny | savoir aimer
2014 | Louane | | avenir
2016 | Vianney | | je m'en vais
2010 | Zaz | | je veux
2014 | Kendji Girac | kendji | color gitano
1986 | Desireless | | voyage voyage
1986 | Jeanne Mas | | en rouge et noir
1985 | Gold | | capitaine abandonné
1984 | Gilbert Montagné | | on va s'aimer
1988 | Début de Soirée | | nuit de folie
1983 | La Compagnie Créole | | c'est bon pour le moral
1985 | Partenaire Particulier | | partenaire particulier
1987 | Vanessa Paradis | | joe le taxi
2000 | Alizée | | moi... lolita
2018 | Clara Luciani | | la grenade
2007 | Christophe Maé | | on s'attache
2005 | Philippe Katerine | katerine | louxor j'adore
1982 | Pierre Bachelet | | les corons
1966 | Jacques Dutronc | dutronc | et moi, et moi, et moi
2023 | Zaho de Sagazan | | la symphonie des éclairs
2024 | Slimane | | mon amour
1985 | Marc Lavoine | | elle a les yeux revolver
1968 | Serge Gainsbourg | gainsbourg | bonnie and clyde
1961 | Hugues Aufray | | santiano
1987 | Gérard Blanc | | une autre histoire
1984 | Peter et Sloane | peter & sloane | besoin de rien envie de toi
1971 | Les Poppys | poppys | non non rien n'a changé
2002 | Jenifer | | au soleil
1998 | Tryo | | l'hymne de nos campagnes`,
  },
  {
    theme: "variete",
    origin: "world",
    list: `1995 | Céline Dion | | pour que tu m'aimes encore
1979 | Lio | | banana split
1959 | Jacques Brel | brel | ne me quitte pas
1977 | Plastic Bertrand | | ça plane pour moi
2001 | Garou | | seul
2019 | Angèle | | balance ton quoi
2013 | Stromae | | papaoutai
1989 | Roch Voisine | | hélène
1997 | Lara Fabian | | je t'aime
1981 | Annie Cordy | | tata yoyo`,
  },
  {
    theme: "pop",
    origin: "fr",
    list: `2013 | Daft Punk | | get lucky
2018 | Aya Nakamura | | djadja
2015 | Gims | maitre gims | sapés comme jamais
2011 | David Guetta | guetta | titanium
2007 | Justice | | d.a.n.c.e
1998 | Stardust | | music sounds better with you
2000 | Modjo | | lady hear me tonight
2005 | Bob Sinclar | | love generation
2010 | Martin Solveig | | hello
2016 | Kungs | | this girl
2016 | Ofenbach | | be mine
2011 | M83 | | midnight city
2009 | Phoenix | | lisztomania
2013 | DJ Snake | | turn down for what
1978 | Patrick Hernandez | | born to be alive
1977 | Cerrone | | supernature
1979 | Ottawan | | d.i.s.c.o.
2015 | Willy William | | ego
1999 | Mr. Oizo | mr oizo | flat beat
1998 | Air | | sexy boy
2014 | Christine and the Queens | | christine
2007 | Yelle | | à cause des garçons
2011 | Keen'V | keen v | j'aimerais trop
2020 | Wejdene | | anissa
2015 | Jain | | makeba
2003 | Lorie | | sur un air latino
2014 | Imany | | don't be so shy
2013 | Indila | | dernière danse
2009 | Collectif Métissé | | laisse tomber tes problèmes
2001 | L5 | | toutes les femmes de ta vie`,
  },
  {
    theme: "pop",
    origin: "us",
    list: `1982 | Michael Jackson | mj | billie jean
1998 | Britney Spears | britney | baby one more time
2008 | Lady Gaga | | poker face
1978 | Earth, Wind & Fire | earth wind and fire | september
1989 | Madonna | | like a prayer
2003 | Beyoncé | | crazy in love
2010 | Bruno Mars | | just the way you are
2010 | Katy Perry | | firework
2014 | Taylor Swift | | shake it off
2019 | Billie Eilish | | bad guy
2019 | Ariana Grande | | 7 rings
2023 | Miley Cyrus | | flowers
2009 | Black Eyed Peas | the black eyed peas | i gotta feeling
2011 | Maroon 5 | | moves like jagger
1978 | Village People | | y.m.c.a.
1978 | Gloria Gaynor | | i will survive
1979 | Donna Summer | | hot stuff
1987 | Whitney Houston | | i wanna dance with somebody
1998 | Cher | | believe
1999 | Backstreet Boys | | i want it that way
1983 | Cyndi Lauper | | girls just want to have fun
1984 | Prince | | purple rain
2011 | LMFAO | | party rock anthem
2024 | Sabrina Carpenter | | espresso
2021 | Olivia Rodrigo | | good 4 u
1972 | Stevie Wonder | | superstition
1978 | Chic | | le freak
1980 | Kool & The Gang | kool and the gang | celebration
1969 | The Jackson 5 | jackson 5, jackson five | i want you back
2009 | Kesha | | tik tok
2012 | Lana Del Rey | | summertime sadness
2002 | Justin Timberlake | | cry me a river
2006 | Gnarls Barkley | | crazy
1989 | Tina Turner | | the best
1999 | Destiny's Child | | say my name
1999 | Ricky Martin | | livin' la vida loca
2007 | Alicia Keys | | no one
2024 | Chappell Roan | | good luck babe
1967 | Aretha Franklin | | respect
1971 | Bill Withers | | ain't no sunshine`,
  },
  {
    theme: "pop",
    origin: "world",
    list: `1976 | ABBA | | dancing queen
1996 | Gala | | freed from desire
2019 | The Weeknd | weeknd | blinding lights
1998 | Eiffel 65 | | blue da ba dee
1987 | Rick Astley | | never gonna give you up
2017 | Luis Fonsi | | despacito
2006 | Shakira | | hips don't lie
1998 | Vengaboys | | boom boom boom boom
2019 | Tones and I | | dance monkey
1985 | a-ha | aha | take on me
1999 | Magic System | | #431338152
2020 | Dua Lipa | | levitating
2007 | Rihanna | | umbrella
2010 | Adele | | rolling in the deep
2017 | Ed Sheeran | | shape of you
1996 | Spice Girls | the spice girls | wannabe
1997 | Aqua | | barbie girl
1978 | Boney M. | boney m | rasputin
1984 | Wham! | wham | wake me up before you go-go
1983 | Eurythmics | | sweet dreams
2012 | Psy | | gangnam style
2013 | Avicii | | wake me up
2001 | Kylie Minogue | | can't get you out of my head
1984 | Modern Talking | | you're my heart, you're my soul
1999 | Lou Bega | | mambo no. 5
2003 | O-Zone | ozone | dragostea din tei
1993 | Haddaway | | what is love
1993 | Corona | | the rhythm of the night
2010 | Justin Bieber | | baby
2014 | Sia | | chandelier
2013 | Lorde | | royals
2011 | Gotye | | somebody that i used to know
2006 | Amy Winehouse | | back to black
1983 | Elton John | | i'm still standing
1987 | Pet Shop Boys | | it's a sin
2002 | Las Ketchup | | aserejé
1989 | Kaoma | | lambada
2004 | Daddy Yankee | | gasolina
2020 | BTS | | dynamite
2018 | BLACKPINK | | ddu-du ddu-du
2024 | ROSÉ | rose | apt.
2022 | Harry Styles | | as it was
1989 | Technotronic | | pump up the jam
1992 | Snap! | snap | rhythm is a dancer
1980 | Bob Marley | bob marley and the wailers | could you be loved
1993 | Los Del Rio | | macarena
2011 | Carly Rae Jepsen | | call me maybe
2002 | Robbie Williams | | feel
2003 | Sean Paul | | get busy`,
  },
  {
    theme: "pop",
    origin: "jp",
    list: `2019 | YOASOBI | | #824731152 |
2011 | Kyary Pamyu Pamyu | | ponponpon
2016 | PIKOTARO | | ppap
1979 | Miki Matsubara | | stay with me
1984 | Mariya Takeuchi | | plastic love
2020 | Ado | | usseewa
2020 | Fujii Kaze | | shinunoga e-wa
1999 | Hikaru Utada | utada hikaru | first love
2024 | Creepy Nuts | | bling-bang-bang-born
2007 | Perfume | | polyrhythm`,
  },
  {
    theme: "rock",
    origin: "fr",
    list: `1982 | Indochine | | l'aventurier
1984 | Téléphone | telephone | un autre monde
1980 | Trust | | antisocial
1997 | Louise Attaque | | j't'emmène au vent
2006 | Superbus | | butterfly
2007 | BB Brunes | | dis-moi
2003 | Kyo | | dernière danse
1988 | Les Négresses Vertes | negresses vertes | zobi la mouche
1988 | Mano Negra | | mala vida
1998 | Matmatah | | lambé an dro
1990 | Niagara | | pendant que les champs brûlent
2011 | Shaka Ponk | | i'm picky
2016 | Gojira | | stranded
2003 | Les Wampas | | manu chao
2013 | Skip the Use | | nameless world
1984 | Les Rita Mitsouko | rita mitsouko | marcia baïla
1983 | Axel Bauer | | cargo de nuit
2003 | Mickey 3D | | respire
2002 | Dionysos | | song for jedi
2004 | Luke | | la sentinelle
2002 | Astonvilla | | raisonne
1980 | Taxi Girl | | cherchez le garçon`,
  },
  {
    theme: "rock",
    origin: "us",
    list: `1991 | Nirvana | | smells like teen spirit
1982 | Toto | | africa
1987 | Guns N' Roses | guns n roses, guns and roses | sweet child o' mine
1991 | Metallica | | enter sandman
2000 | Linkin Park | | in the end
2004 | Green Day | | american idiot
1999 | Red Hot Chili Peppers | rhcp | californication
1986 | Bon Jovi | | livin' on a prayer
1981 | Journey | | don't stop believin'
1976 | Eagles | the eagles | hotel california
1967 | The Doors | doors | light my fire
1998 | Aerosmith | | i don't want to miss a thing
1992 | Rage Against the Machine | ratm | killing in the name
2003 | The White Stripes | white stripes | seven nation army
1999 | blink-182 | blink 182 | all the small things
2003 | Evanescence | | bring me to life
1997 | Foo Fighters | | everlong
2003 | The Killers | killers | mr. brightside
1984 | Van Halen | | jump
1979 | KISS | | i was made for lovin' you
1981 | Joan Jett & the Blackhearts | joan jett | i love rock 'n roll
2001 | System of a Down | soad | chop suey
1998 | The Offspring | offspring | pretty fly
1963 | The Beach Boys | beach boys | surfin' u.s.a.
1969 | Creedence Clearwater Revival | creedence, ccr | fortunate son
2017 | Imagine Dragons | | believer
1974 | Lynyrd Skynyrd | | sweet home alabama
1991 | R.E.M. | rem | losing my religion
1988 | Tracy Chapman | | fast car
2015 | Twenty One Pilots | | stressed out`,
  },
  {
    theme: "rock",
    origin: "world",
    list: `1975 | Queen | | bohemian rhapsody
2008 | Coldplay | | viva la vida
1969 | The Beatles | beatles | here comes the sun
1965 | The Rolling Stones | rolling stones | satisfaction
1979 | Pink Floyd | | another brick in the wall
1979 | AC/DC | acdc | highway to hell
1987 | U2 | | with or without you
1995 | Oasis | | wonderwall
2009 | Muse | | uprising
1992 | Radiohead | | creep
2013 | Arctic Monkeys | | do i wanna know
1990 | Scorpions | | wind of change
1983 | The Police | police | every breath you take
1978 | Dire Straits | | sultans of swing
1972 | Deep Purple | | smoke on the water
1969 | Led Zeppelin | led zep | whole lotta love
1994 | The Cranberries | cranberries | zombie
1970 | Black Sabbath | | paranoid
1982 | The Clash | clash | should i stay or should i go
1997 | Blur | | song 2
1990 | Depeche Mode | | enjoy the silence
1979 | The Cure | cure | boys don't cry
1997 | Rammstein | | du hast
2017 | Måneskin | maneskin | beggin'
2005 | Gorillaz | | feel good inc.
1986 | Europe | | the final countdown
2001 | Nickelback | | how you remind me
1997 | The Verve | verve | bitter sweet symphony
1979 | Supertramp | | breakfast in america
1983 | Iron Maiden | | the trooper
2004 | Franz Ferdinand | | take me out
2015 | Tame Impala | | the less i know the better`,
  },
  {
    theme: "rock",
    origin: "jp",
    list: `2014 | BABYMETAL | | gimme chocolate
2010 | ONE OK ROCK | | wherever you are
1989 | X Japan | | kurenai
1999 | L'Arc-en-Ciel | larc en ciel | driver's high`,
  },
  {
    theme: "rap",
    origin: "fr",
    list: `2021 | Orelsan | | la quête
1993 | IAM | | je danse le mia
1998 | Suprême NTM | ntm | ma benz
1990 | MC Solaar | | bouge de là
1998 | Manau | | la tribu de dana
2016 | Booba | | dkr
2016 | Jul | | tchikita
2015 | Nekfeu | | on verra
2019 | PNL | | au dd
2020 | Ninho | | lettre à une femme
2020 | 13 Organisé | 13 organise | bande organisée
2014 | Soprano | | cosmo
2012 | Sexion d'Assaut | | avant qu'elle parte
2014 | Black M | | sur ma route
2017 | Bigflo & Oli | bigflo et oli | dommage
2006 | Diam's | diams | la boulette
2003 | Sniper | | gravé dans la roche
1999 | 113 | | tonton du bled
2017 | Kaaris | | tchoin
2018 | Vald | | désaccordé
2022 | Gazo | | die
2022 | Tiakola | | meuda
2017 | Niska | | réseaux
2021 | Naps | | la kiffance
2001 | Fonky Family | | art de rue
2001 | Rohff | | qui est l'exemple
2008 | Kery James | | banlieusards
2019 | Lomepal | | trop beau
2019 | Heuss L'enfoiré | heuss | moulaga
2018 | L'Algérino | algerino | les menottes
2016 | Lartiste | | chocolat
1996 | Doc Gynéco | | né ici
1997 | Ménélik | | bye bye
1994 | Alliance Ethnik | | respect
2003 | Tragédie | | hey oh
2013 | Casseurs Flowters | | la mort du disco
1997 | Passi | | je zappe et je mate
2019 | Koba LaD | | rr 9.1
2015 | SCH | | champs-élysées
2020 | Leto | | macaroni`,
  },
  {
    theme: "rap",
    origin: "us",
    list: `2000 | Eminem | | the real slim shady
2004 | Snoop Dogg | snoop | drop it like it's hot
2003 | 50 Cent | | in da club
1999 | Dr. Dre | | still d.r.e.
1995 | 2Pac | tupac | california love
1997 | The Notorious B.I.G. | notorious big, biggie | hypnotize
2007 | Kanye West | ye | stronger
2009 | JAY-Z | jay z | empire state of mind
2017 | Kendrick Lamar | | humble
2016 | Travis Scott | | goosebumps
1995 | Coolio | | gangsta's paradise
2019 | Lil Nas X | | old town road
1993 | Cypress Hill | | insane in the brain
2003 | Outkast | | hey ya
1996 | Fugees | the fugees | killing me softly
1979 | The Sugarhill Gang | sugarhill gang | rapper's delight
1990 | Vanilla Ice | | ice ice baby
1990 | MC Hammer | | u can't touch this
1992 | House of Pain | | jump around
2011 | Nicki Minaj | | super bass
2012 | Macklemore | macklemore and ryan lewis | thrift shop
2017 | Post Malone | | rockstar
1994 | Warren G | | regulate
2001 | Missy Elliott | | get ur freak on
2007 | Flo Rida | | low
1998 | Beastie Boys | | intergalactic
2018 | Juice WRLD | | lucid dreams
2010 | Wiz Khalifa | | black and yellow
2019 | Doja Cat | | say so
2017 | Cardi B | | bodak yellow`,
  },
  {
    theme: "rap",
    origin: "world",
    list: `2015 | Drake | | hotline bling
2017 | Damso | | macarena
2007 | M.I.A. | mia | paper planes
1990 | Benny B | | vous êtes fous
2022 | Central Cee | | doja
2018 | Soolking | | guérilla
2017 | Hamza | | life
2009 | Dizzee Rascal | | bonkers`,
  },
  {
    theme: "enfance",
    origin: "world",
    list: `2000 | Marsupilami | | #3980343321 |
1981 | Les Schtroumpfs | the smurfs | la schtroumpf party | schtroumpf
2013 | Pat' Patrouille | paw patrol, la pat patrouille | #727411222 |`,
  },
];
