/** La culture générale. Le format des lignes est expliqué dans quiz.mts. */
import type { ThemeId } from "./themes.mts";

export const CULTURE: readonly { theme: ThemeId; list: string }[] = [
  {
    theme: "quizhistoire",
    list: `
En quelle année a été prise la Bastille ? | 1789 | | 1792 / 1804 / 1776 | In what year was the Bastille stormed?
En quelle année l'homme a-t-il marché sur la Lune pour la première fois ? | 1969 | | 1961 / 1972 / 1959 | In what year did humans first walk on the Moon?
En quelle année est tombé le mur de Berlin ? | 1989 | | 1991 / 1985 / 1979 | In what year did the Berlin Wall fall?
En quelle année a coulé le Titanic ? | 1912 | | 1905 / 1918 / 1923 | In what year did the Titanic sink?
En quelle année a commencé la Première Guerre mondiale ? | 1914 | | 1912 / 1916 / 1918 | In what year did World War I start?
En quelle année s'est terminée la Seconde Guerre mondiale ? | 1945 | | 1944 / 1946 / 1943 | In what year did World War II end?
En quelle année Christophe Colomb est-il arrivé en Amérique ? | 1492 | | 1515 / 1453 / 1534 | In what year did Christopher Columbus reach the Americas?
Quelle bataille François Ier a-t-il gagnée en 1515 ? | Marignan | marignano | Azincourt / Austerlitz / Pavie | Which battle did Francis I of France win in 1515? | Marignano / Agincourt / Austerlitz / Pavia
Quelle bataille a mis fin au règne de Napoléon en 1815 ? | Waterloo | | Austerlitz / Trafalgar / Iéna | Which battle ended Napoleon's reign in 1815? | Waterloo / Austerlitz / Trafalgar / Jena
Sur quelle île Napoléon est-il mort ? | Sainte-Hélène | st helene, saint helene, st helena | Île d'Elbe / Corse / Sardaigne | On which island did Napoleon die? | Saint Helena / Elba / Corsica / Sardinia
Qui était surnommé le Roi-Soleil ? | Louis XIV | louis 14 | Louis XVI / Henri IV / François Ier | Who was known as the Sun King? | Louis XIV / Louis XVI / Henri IV / Francis I of France
Quel roi de France a été guillotiné en 1793 ? | Louis XVI | louis 16 | Louis XV / Charles X / Louis XVIII | Which French king was guillotined in 1793?
Qui a été le premier homme à marcher sur la Lune ? | Neil Armstrong | armstrong | Buzz Aldrin / Youri Gagarine / Michael Collins | Who was the first man to walk on the Moon? | Neil Armstrong / Buzz Aldrin / Yuri Gagarin / Michael Collins
Qui a été le premier homme dans l'espace ? | Youri Gagarine | gagarine, gagarin | Neil Armstrong / Alan Shepard / John Glenn | Who was the first man in space? | Yuri Gagarin / Neil Armstrong / Alan Shepard / John Glenn
Qui a été le premier président des États-Unis ? | George Washington | washington | Abraham Lincoln / Thomas Jefferson / Benjamin Franklin | Who was the first president of the United States?
Quel président américain a été assassiné à Dallas en 1963 ? | John F. Kennedy | kennedy, jfk, john kennedy | Abraham Lincoln / Richard Nixon / Lyndon B. Johnson | Which US president was assassinated in Dallas in 1963?
Quelle reine d'Égypte a aimé Jules César et Marc Antoine ? | Cléopâtre | cleopatra | Néfertiti / Hatchepsout / Isis | Which queen of Egypt loved Julius Caesar and Mark Antony? | Cleopatra / Nefertiti / Hatshepsut / Isis
Quel chef gaulois a perdu face à César à Alésia ? | Vercingétorix | | Clovis / Ambiorix / Brennus | Which Gallic chief lost to Caesar at Alesia?
Quelle ville romaine a été ensevelie par le Vésuve en 79 ? | Pompéi | pompeii | Carthage / Syracuse / Ostie | Which Roman city was buried by Vesuvius in 79 AD? | Pompeii / Carthage / Syracuse / Ostia
Qui a été sacré empereur à Rome en l'an 800 ? | Charlemagne | | Clovis / Jules César / Hugues Capet | Who was crowned emperor in Rome in the year 800? | Charlemagne / Clovis / Julius Caesar / Hugh Capet
Quelle ville Jeanne d'Arc a-t-elle délivrée en 1429 ? | Orléans | | Rouen / Reims / Calais | Which city did Joan of Arc free in 1429? | Orléans / Rouen / Reims / Calais
Dans quelle ville Jeanne d'Arc a-t-elle été brûlée ? | Rouen | | Orléans / Paris / Reims | In which city was Joan of Arc burned?
Qui a lancé l'appel du 18 juin 1940 ? | Charles de Gaulle | de gaulle | Jean Moulin / Philippe Pétain / Winston Churchill | Who made the appeal of 18 June 1940 from London?
Dans quelle région a eu lieu le débarquement du 6 juin 1944 ? | Normandie | normandy | Bretagne / Provence / Picardie | In which region did the D-Day landings take place? | Normandy / Brittany / Provence / Picardy
Quel mur séparait l'Angleterre romaine du nord de l'île ? | Mur d'Hadrien | hadrien, hadrian | Mur de Berlin / Mur des Lamentations / Mur de Trajan | Which wall marked the northern edge of Roman Britain? | Hadrian's Wall / Berlin Wall / Western Wall / Trajan's Wall
Combien de temps a duré la guerre de Cent Ans ? | 116 ans | 116 | 100 ans / 99 ans / 87 ans | How long did the Hundred Years' War last? | 116 years / 100 years / 99 years / 87 years
Qui a aboli la peine de mort en France en 1981, comme ministre de la Justice ? | Robert Badinter | badinter | Simone Veil / Jack Lang / Laurent Fabius | Which justice minister abolished the death penalty in France in 1981?
Quel peuple a construit le Machu Picchu ? | Incas | inca, les incas | Aztèques / Mayas / Olmèques | Which people built Machu Picchu? | Incas / Aztecs / Mayas / Olmecs
Quel peuple naviguait sur des drakkars ? | Vikings | viking, les vikings | Romains / Gaulois / Phéniciens | Which people sailed longships? | Vikings / Romans / Gauls / Phoenicians
Qui a mené l'indépendance de l'Inde par la non-violence ? | Gandhi | mahatma gandhi | Nehru / Nelson Mandela / Bouddha | Who led India to independence through non-violence? | Gandhi / Nehru / Nelson Mandela / Buddha
Qui est devenu président de l'Afrique du Sud en 1994 ? | Nelson Mandela | mandela | Desmond Tutu / Frederik de Klerk / Thabo Mbeki | Who became president of South Africa in 1994?
Qui a dit « I have a dream » en 1963 ? | Martin Luther King | luther king, mlk | Malcolm X / Barack Obama / John F. Kennedy | Who said "I have a dream" in 1963?
Quelle maladie a tué près d'un tiers de l'Europe au 14e siècle ? | La peste | peste noire, plague, black death, the black death | Le choléra / La variole / La grippe | Which disease killed about a third of Europe in the 14th century? | The plague / Cholera / Smallpox / Flu
Quel écrivain a publié « J'accuse » pendant l'affaire Dreyfus ? | Émile Zola | zola | Victor Hugo / Jean Jaurès / Guy de Maupassant | Which writer published "J'accuse" during the Dreyfus affair?
En quelle année les Françaises ont-elles obtenu le droit de vote ? | 1944 | | 1936 / 1918 / 1958 | In what year did French women win the right to vote?
En quelle année l'euro est-il arrivé dans les porte-monnaie ? | 2002 | | 1999 / 2000 / 2004 | In what year did euro coins and notes arrive?
Quel pays a offert la statue de la Liberté aux États-Unis ? | France | la france | Royaume-Uni / Italie / Espagne | Which country gave the Statue of Liberty to the United States? | France / United Kingdom / Italy / Spain
Quel explorateur a donné son nom à l'Amérique ? | Amerigo Vespucci | vespucci | Christophe Colomb / Magellan / Vasco de Gama | Which explorer gave America its name? | Amerigo Vespucci / Christopher Columbus / Magellan / Vasco da Gama
Quel était le nom d'Istanbul sous les Romains d'Orient ? | Constantinople | | Alexandrie / Babylone / Antioche | What was Istanbul called under the Eastern Romans? | Constantinople / Alexandria / Babylon / Antioch
Qui a inventé l'imprimerie à caractères mobiles en Europe ? | Gutenberg | johannes gutenberg | Galilée / Léonard de Vinci / Copernic | Who invented movable-type printing in Europe? | Gutenberg / Galileo / Leonardo da Vinci / Copernicus
`,
  },
  {
    theme: "quizgeo",
    list: `
Quel est le plus grand pays du monde ? | Russie | la russie, russia | Canada / Chine / États-Unis | What is the largest country in the world? | Russia / Canada / China / United States
Quel est le plus petit pays du monde ? | Vatican | le vatican, vatican city | Monaco / Saint-Marin / Malte | What is the smallest country in the world? | Vatican City / Monaco / San Marino / Malta
Quel est le plus grand océan ? | Pacifique | ocean pacifique, pacific | Atlantique / Indien / Arctique | What is the largest ocean? | Pacific / Atlantic / Indian / Arctic
Quelle est la plus haute montagne du monde ? | Everest | mont everest, mount everest | K2 / Kilimandjaro / Mont Blanc | What is the highest mountain in the world? | Everest / K2 / Kilimanjaro / Mont Blanc
Quel est le plus long fleuve de France ? | La Loire | | La Seine / Le Rhône / La Garonne | What is the longest river in France? | The Loire / The Seine / The Rhône / The Garonne
Quel fleuve traverse Paris ? | La Seine | | La Loire / La Marne / Le Rhône | Which river runs through Paris? | The Seine / The Loire / The Marne / The Rhône
Quel fleuve traverse Londres ? | La Tamise | thames | Le Danube / La Severn / Le Rhin | Which river runs through London? | The Thames / The Danube / The Severn / The Rhine
Quel fleuve traverse Le Caire ? | Le Nil | nile | Le Niger / Le Congo / L'Euphrate | Which river runs through Cairo? | The Nile / The Niger / The Congo / The Euphrates
Quel fleuve traverse Vienne et Budapest ? | Le Danube | | Le Rhin / L'Elbe / La Volga | Which river runs through Vienna and Budapest? | The Danube / The Rhine / The Elbe / The Volga
Quel est le plus grand désert chaud du monde ? | Sahara | le sahara | Gobi / Kalahari / Atacama | What is the largest hot desert in the world?
Dans quel pays se trouve le Kilimandjaro ? | Tanzanie | tanzania | Kenya / Éthiopie / Ouganda | In which country is Kilimanjaro? | Tanzania / Kenya / Ethiopia / Uganda
Dans quel pays se trouve le mont Fuji ? | Japon | japan | Chine / Corée du Sud / Népal | In which country is Mount Fuji? | Japan / China / South Korea / Nepal
Sur quel continent se trouve l'Égypte ? | Afrique | africa | Asie / Europe / Océanie | On which continent is most of Egypt? | Africa / Asia / Europe / Oceania
Combien y a-t-il d'États aux États-Unis ? | 50 | | 48 / 51 / 52 | How many states are there in the United States?
Quel est le plus grand État des États-Unis ? | Alaska | | Texas / Californie / Montana | What is the largest US state? | Alaska / Texas / California / Montana
Dans quel État américain se trouve Las Vegas ? | Nevada | | Californie / Arizona / Texas | In which US state is Las Vegas? | Nevada / California / Arizona / Texas
Quel détroit sépare l'Espagne du Maroc ? | Gibraltar | detroit de gibraltar | Bosphore / Béring / Magellan | Which strait separates Spain from Morocco? | Gibraltar / Bosphorus / Bering / Magellan
Quel canal relie la mer Rouge à la Méditerranée ? | Canal de Suez | suez | Canal de Panama / Canal de Corinthe / Canal du Midi | Which canal links the Red Sea to the Mediterranean? | Suez Canal / Panama Canal / Corinth Canal / Canal du Midi
Quelle mer borde Nice et Marseille ? | Méditerranée | mer mediterranee, mediterranean | Adriatique / Mer du Nord / Mer Noire | Which sea borders Nice and Marseille? | Mediterranean / Adriatic / North Sea / Black Sea
Quel pays a la forme d'une botte ? | Italie | l italie, italy | Grèce / Portugal / Norvège | Which country is shaped like a boot? | Italy / Greece / Portugal / Norway
Quel pays a une feuille d'érable sur son drapeau ? | Canada | | Suisse / Liban / Nouvelle-Zélande | Which country has a maple leaf on its flag? | Canada / Switzerland / Lebanon / New Zealand
Quel pays a un cèdre sur son drapeau ? | Liban | lebanon | Chypre / Canada / Syrie | Which country has a cedar on its flag? | Lebanon / Cyprus / Canada / Syria
De quelle couleur est la croix du drapeau suisse ? | Blanche | blanc, white | Rouge / Bleue / Noire | What colour is the cross on the Swiss flag? | White / Red / Blue / Black
Quel est le seul pays au drapeau ni carré ni rectangulaire ? | Népal | nepal | Bhoutan / Suisse / Qatar | Which is the only country whose flag is neither square nor rectangular? | Nepal / Bhutan / Switzerland / Qatar
Dans quel pays se trouve la ville de Pétra ? | Jordanie | jordan | Égypte / Israël / Turquie | In which country is the city of Petra? | Jordan / Egypt / Israel / Turkey
Dans quel pays se trouve le temple d'Angkor Vat ? | Cambodge | cambodia | Thaïlande / Vietnam / Birmanie | In which country is the temple of Angkor Wat? | Cambodia / Thailand / Vietnam / Myanmar
Dans quelle ville se trouve la Sagrada Família ? | Barcelone | barcelona | Madrid / Séville / Valence | In which city is the Sagrada Família? | Barcelona / Madrid / Seville / Valencia
Dans quelle ville se trouve la porte de Brandebourg ? | Berlin | | Munich / Vienne / Hambourg | In which city is the Brandenburg Gate? | Berlin / Munich / Vienna / Hamburg
Quelle est la plus grande île du monde ? | Groenland | greenland | Madagascar / Nouvelle-Guinée / Bornéo | What is the largest island in the world? | Greenland / Madagascar / New Guinea / Borneo
À quel pays appartient la Sicile ? | Italie | l italie, italy | Grèce / Espagne / Malte | Which country does Sicily belong to? | Italy / Greece / Spain / Malta
Quel est le plus profond lac du monde ? | Lac Baïkal | baikal | Lac Victoria / Lac Léman / Lac Supérieur | What is the deepest lake in the world? | Lake Baikal / Lake Victoria / Lake Geneva / Lake Superior
Quelle langue parle-t-on au Brésil ? | Portugais | portuguese | Espagnol / Brésilien / Français | What language is spoken in Brazil? | Portuguese / Spanish / Brazilian / French
Quelle est la monnaie du Japon ? | Yen | le yen | Yuan / Won / Roupie | What is the currency of Japan? | Yen / Yuan / Won / Rupee
Quelle est la monnaie du Royaume-Uni ? | Livre sterling | livre, pound, sterling | Euro / Dollar / Couronne | What is the currency of the United Kingdom? | Pound sterling / Euro / Dollar / Krone
Quelle ville française est surnommée la Ville rose ? | Toulouse | | Bordeaux / Montpellier / Nîmes | Which French city is nicknamed the Pink City?
Dans quel département se trouve le mont Saint-Michel ? | Manche | la manche | Ille-et-Vilaine / Calvados / Finistère | In which French department is Mont-Saint-Michel?
Quelle est la plus haute montagne d'Europe de l'Ouest ? | Mont Blanc | | Cervin / Mont Rose / Etna | What is the highest mountain in Western Europe? | Mont Blanc / Matterhorn / Monte Rosa / Etna
Quel pays compte le plus d'habitants avec la Chine ? | Inde | india | États-Unis / Indonésie / Brésil | Along with China, which country has the most people? | India / United States / Indonesia / Brazil
Quel océan sépare la France des États-Unis ? | Atlantique | ocean atlantique, atlantic | Pacifique / Indien / Arctique | Which ocean lies between France and the United States? | Atlantic / Pacific / Indian / Arctic
Dans quel pays se trouve la ville de Marrakech ? | Maroc | morocco | Tunisie / Algérie / Égypte | In which country is the city of Marrakesh? | Morocco / Tunisia / Algeria / Egypt
`,
  },
  {
    theme: "quizscience",
    list: `
Quelle est la formule de l'eau ? | H2O | h 2 o | CO2 / O2 / NaCl | What is the chemical formula of water?
Quel est le symbole chimique de l'or ? | Au | | Or / Ag / Go | What is the chemical symbol for gold? | Au / Gd / Ag / Go
Quel est le symbole chimique du fer ? | Fe | | Fr / F / Ir | What is the chemical symbol for iron?
Quel est le symbole chimique de l'argent ? | Ag | | Ar / Au / Si | What is the chemical symbol for silver?
Quel est le symbole chimique du sodium ? | Na | | So / S / Sn | What is the chemical symbol for sodium?
Quel est le symbole chimique du potassium ? | K | | P / Po / Pt | What is the chemical symbol for potassium?
Quel gaz est le plus présent dans l'air ? | Azote | l azote, nitrogen, diazote | Oxygène / Dioxyde de carbone / Hydrogène | Which gas makes up most of the air? | Nitrogen / Oxygen / Carbon dioxide / Hydrogen
Quel est l'élément le plus léger ? | Hydrogène | hydrogen | Hélium / Oxygène / Lithium | What is the lightest element? | Hydrogen / Helium / Oxygen / Lithium
Quel métal est liquide à température ambiante ? | Mercure | mercury | Plomb / Étain / Zinc | Which metal is liquid at room temperature? | Mercury / Lead / Tin / Zinc
Quelle planète est la plus proche du Soleil ? | Mercure | mercury | Vénus / Mars / Terre | Which planet is closest to the Sun? | Mercury / Venus / Mars / Earth
Quelle est la plus grosse planète du système solaire ? | Jupiter | | Saturne / Neptune / Uranus | What is the largest planet in the solar system? | Jupiter / Saturn / Neptune / Uranus
Quelle planète est surnommée la planète rouge ? | Mars | | Vénus / Jupiter / Mercure | Which planet is called the Red Planet? | Mars / Venus / Jupiter / Mercury
Combien y a-t-il de planètes dans le système solaire ? | 8 | huit, eight | 7 / 9 / 10 | How many planets are there in the solar system?
Quelle est la planète la plus chaude du système solaire ? | Vénus | venus | Mercure / Mars / Jupiter | What is the hottest planet in the solar system? | Venus / Mercury / Mars / Jupiter
Quelle planète est la plus loin du Soleil ? | Neptune | | Uranus / Saturne / Jupiter | Which planet is farthest from the Sun? | Neptune / Uranus / Saturn / Jupiter
Le Soleil est une… | Étoile | une etoile, star, a star | Planète / Comète / Galaxie | The Sun is a… | Star / Planet / Comet / Galaxy
Comment s'appelle notre galaxie ? | Voie lactée | la voie lactee, milky way | Andromède / Grande Ourse / Orion | What is our galaxy called? | Milky Way / Andromeda / Great Bear / Orion
Combien de minutes met la lumière du Soleil pour arriver sur Terre, environ ? | 8 | huit, eight | 1 / 24 / 60 | About how many minutes does sunlight take to reach Earth?
À combien de kilomètres par seconde va la lumière, environ ? | 300 000 | 300000 | 30 000 / 150 000 / 3 000 000 | About how many kilometres per second does light travel? | 300,000 / 30,000 / 150,000 / 3,000,000
Combien de dents a un adulte, avec les dents de sagesse ? | 32 | | 28 / 30 / 36 | How many teeth does an adult have, wisdom teeth included?
Combien d'os a un adulte, environ ? | 206 | | 106 / 306 / 406 | How many bones does an adult have?
Quel est le plus grand organe du corps humain ? | La peau | skin | Le foie / Le cerveau / L'intestin | What is the largest organ of the human body? | Skin / Liver / Brain / Intestine
Quel est le plus long os du corps ? | Fémur | femur | Tibia / Humérus / Radius | What is the longest bone in the body? | Femur / Tibia / Humerus / Radius
Où se trouve le plus petit os du corps ? | Oreille | dans l oreille, ear | Nez / Main / Pied | Where is the smallest bone in the body? | Ear / Nose / Hand / Foot
Quel organe pompe le sang ? | Le cœur | coeur, heart | Le foie / Les reins / Les poumons | Which organ pumps blood? | Heart / Liver / Kidneys / Lungs
Quelle vitamine le Soleil aide-t-il à fabriquer ? | Vitamine D | d | Vitamine A / Vitamine C / Vitamine K | Which vitamin does sunlight help us make? | Vitamin D / Vitamin A / Vitamin C / Vitamin K
Qui a trouvé la relation E = mc² ? | Albert Einstein | einstein | Isaac Newton / Galilée / Stephen Hawking | Who came up with E = mc²? | Albert Einstein / Isaac Newton / Galileo / Stephen Hawking
Quel savant aurait compris la gravité grâce à une pomme ? | Isaac Newton | newton | Galilée / Albert Einstein / Archimède | Which scientist is said to have understood gravity thanks to an apple? | Isaac Newton / Galileo / Albert Einstein / Archimedes
Qui aurait crié « Eurêka ! » dans son bain ? | Archimède | archimedes | Pythagore / Aristote / Platon | Who is said to have shouted "Eureka!" in the bath? | Archimedes / Pythagoras / Aristotle / Plato
Qui a découvert la pénicilline ? | Alexander Fleming | fleming | Louis Pasteur / Marie Curie / Edward Jenner | Who discovered penicillin?
Qui a mis au point le vaccin contre la rage ? | Louis Pasteur | pasteur | Alexander Fleming / Robert Koch / Edward Jenner | Who developed the rabies vaccine?
Qui a reçu un prix Nobel de physique puis un de chimie ? | Marie Curie | curie, pierre et marie curie | Albert Einstein / Rosalind Franklin / Niels Bohr | Who won a Nobel Prize in physics, then one in chemistry?
Qui a proposé la théorie de l'évolution par sélection naturelle ? | Charles Darwin | darwin | Gregor Mendel / Jean-Baptiste Lamarck / Louis Pasteur | Who proposed evolution by natural selection?
À quelle température l'eau bout-elle au niveau de la mer, en °C ? | 100 | | 90 / 120 / 80 | At what temperature does water boil at sea level, in °C?
Quelle forme de molécule a l'ADN ? | Double hélice | helice, helix, double helix | Anneau / Sphère / Cube | What shape is a DNA molecule? | Double helix / Ring / Sphere / Cube
Combien de chromosomes a une cellule humaine ? | 46 | | 23 / 42 / 48 | How many chromosomes does a human cell have?
Quel est le matériau naturel le plus dur ? | Diamant | le diamant, diamond | Quartz / Acier / Granit | What is the hardest natural material? | Diamond / Quartz / Steel / Granite
Quel appareil mesure les tremblements de terre ? | Sismographe | sismometre, seismograph, seismometer | Baromètre / Altimètre / Thermomètre | Which device measures earthquakes? | Seismograph / Barometer / Altimeter / Thermometer
Quel appareil mesure la pression de l'air ? | Baromètre | barometer | Thermomètre / Hygromètre / Anémomètre | Which device measures air pressure? | Barometer / Thermometer / Hygrometer / Anemometer
Combien de bits y a-t-il dans un octet ? | 8 | huit, eight | 2 / 16 / 10 | How many bits are there in a byte?
Comment s'appelle la transformation d'un liquide en gaz ? | Vaporisation | evaporation, vaporization, ebullition | Fusion / Solidification / Condensation | What do you call a liquid turning into a gas? | Vaporization / Melting / Freezing / Condensation
Quel gaz les plantes absorbent-elles pour la photosynthèse ? | Dioxyde de carbone | co2, gaz carbonique, carbon dioxide | Oxygène / Azote / Méthane | Which gas do plants take in for photosynthesis? | Carbon dioxide / Oxygen / Nitrogen / Methane
`,
  },
  {
    theme: "quizanimaux",
    list: `
Quel est le plus gros animal du monde ? | Baleine bleue | blue whale, rorqual bleu | Éléphant d'Afrique / Requin-baleine / Cachalot | What is the largest animal in the world? | Blue whale / African elephant / Whale shark / Sperm whale
Quel est l'animal terrestre le plus rapide ? | Guépard | cheetah | Lion / Antilope / Lévrier | What is the fastest land animal? | Cheetah / Lion / Antelope / Greyhound
Quel est l'animal le plus haut du monde ? | Girafe | giraffe | Éléphant / Autruche / Chameau | What is the tallest animal in the world? | Giraffe / Elephant / Ostrich / Camel
Combien de cœurs a une pieuvre ? | 3 | trois, three | 1 / 2 / 8 | How many hearts does an octopus have?
Combien de pattes a une araignée ? | 8 | huit, eight | 6 / 10 / 12 | How many legs does a spider have?
Combien de pattes a un insecte ? | 6 | six | 4 / 8 / 10 | How many legs does an insect have?
Quel est le plus grand oiseau du monde ? | Autruche | ostrich | Émeu / Aigle royal / Condor | What is the largest bird in the world? | Ostrich / Emu / Golden eagle / Condor
Quel oiseau ne vole pas et vit en Antarctique ? | Manchot | manchot empereur, penguin, pingouin | Macareux / Albatros / Goéland | Which flightless bird lives in Antarctica? | Penguin / Puffin / Albatross / Seagull
Quel mammifère peut vraiment voler ? | Chauve-souris | bat | Écureuil volant / Lémurien / Ornithorynque | Which mammal can truly fly? | Bat / Flying squirrel / Lemur / Platypus
Quel mammifère pond des œufs ? | Ornithorynque | platypus, echidne, echidna | Dauphin / Tatou / Kangourou | Which mammal lays eggs? | Platypus / Dolphin / Armadillo / Kangaroo
Comment s'appelle le petit du cheval ? | Poulain | foal, colt | Veau / Chevreau / Agneau | What is a baby horse called? | Foal / Calf / Kid / Lamb
Comment s'appelle le petit du cerf ? | Faon | fawn | Chiot / Marcassin / Ourson | What is a baby deer called? | Fawn / Puppy / Wild boar piglet / Bear cub
Comment s'appelle la femelle du cheval ? | Jument | mare | Vache / Biche / Truie | What is a female horse called? | Mare / Cow / Doe / Sow
Comment s'appelle le cri du cheval ? | Hennissement | hennir, neigh, whinny | Braiment / Mugissement / Bêlement | What is the sound of a horse called? | Neigh / Bray / Moo / Bleat
Que mange surtout le panda géant ? | Bambou | du bambou, bamboo | Eucalyptus / Poisson / Miel | What does the giant panda mostly eat? | Bamboo / Eucalyptus / Fish / Honey
De quel arbre le koala mange-t-il les feuilles ? | Eucalyptus | | Bambou / Acacia / Palmier | Which tree's leaves does the koala eat? | Eucalyptus / Bamboo / Acacia / Palm tree
Dans quel pays les kangourous vivent-ils à l'état sauvage ? | Australie | australia | Afrique du Sud / Argentine / Inde | In which country do kangaroos live in the wild? | Australia / South Africa / Argentina / India
Quel animal change de couleur pour communiquer ou se cacher ? | Caméléon | chameleon | Iguane / Gecko / Salamandre | Which animal changes colour to communicate or hide? | Chameleon / Iguana / Gecko / Salamander
Que produisent les abeilles ? | Du miel | miel, honey | De la soie / Du lait / De la sève | What do bees make? | Honey / Silk / Milk / Sap
Quel animal fabrique la soie ? | Ver à soie | bombyx, silkworm | Araignée de mer / Mouton / Fourmi | Which animal makes silk for clothes? | Silkworm / Spider crab / Sheep / Ant
Combien de bosses a un dromadaire ? | 1 | une, one | 2 / 3 / 0 | How many humps does a dromedary have?
Quel animal est le roi de la savane dans les contes ? | Lion | le lion | Éléphant / Tigre / Léopard | Which animal is the king of beasts in tales? | Lion / Elephant / Tiger / Leopard
De quelle couleur est le sang d'une pieuvre ? | Bleu | bleue, blue | Rouge / Vert / Jaune | What colour is an octopus's blood? | Blue / Red / Green / Yellow
Le dauphin est un… | Mammifère | mammal, un mammifere | Poisson / Reptile / Amphibien | A dolphin is a… | Mammal / Fish / Reptile / Amphibian
Quel poisson remonte les rivières pour pondre ? | Saumon | salmon | Thon / Sardine / Cabillaud | Which fish swims up rivers to lay its eggs? | Salmon / Tuna / Sardine / Cod
Quel animal construit des barrages ? | Castor | beaver | Loutre / Ragondin / Marmotte | Which animal builds dams? | Beaver / Otter / Coypu / Marmot
Quel félin a des rayures ? | Tigre | tiger | Lion / Jaguar / Puma | Which big cat has stripes? | Tiger / Lion / Jaguar / Puma
En quoi se transforme un têtard ? | Grenouille | frog, crapaud, toad | Lézard / Poisson / Serpent | What does a tadpole turn into? | Frog / Lizard / Fish / Snake
En quoi se transforme une chenille ? | Papillon | butterfly, moth | Scarabée / Libellule / Abeille | What does a caterpillar turn into? | Butterfly / Beetle / Dragonfly / Bee
Quel arbre donne des glands ? | Chêne | oak | Hêtre / Châtaignier / Érable | Which tree grows acorns? | Oak / Beech / Chestnut / Maple
Quel arbre est le symbole du Canada ? | Érable | maple | Sapin / Chêne / Bouleau | Which tree is the symbol of Canada? | Maple / Fir / Oak / Birch
Quelle fleur offre-t-on en France le 1er mai ? | Muguet | lily of the valley | Pivoine / Tulipe / Jonquille | Which flower do the French give on 1 May? | Lily of the valley / Peony / Tulip / Daffodil
Quelle fleur tourne sa tête vers le Soleil quand elle est jeune ? | Tournesol | sunflower | Marguerite / Coquelicot / Lavande | Which flower turns to face the Sun when young? | Sunflower / Daisy / Poppy / Lavender
Quel fruit vient du palmier-dattier ? | Datte | date | Noix de coco / Figue / Banane | Which fruit comes from the date palm? | Date / Coconut / Fig / Banana
Quel est le plus grand félin du monde ? | Tigre | tiger, tigre de siberie | Lion / Jaguar / Léopard | What is the largest cat in the world? | Tiger / Lion / Jaguar / Leopard
Quel animal dort la tête en bas ? | Chauve-souris | bat | Koala / Chouette / Écureuil | Which animal sleeps hanging upside down? | Bat / Koala / Owl / Squirrel
Quelle espèce de dinosaure avait trois cornes ? | Tricératops | triceratops | Stégosaure / Diplodocus / Vélociraptor | Which dinosaur had three horns? | Triceratops / Stegosaurus / Diplodocus / Velociraptor
Quel est le plus gros rongeur du monde ? | Capybara | | Castor / Porc-épic / Ragondin | What is the largest rodent in the world? | Capybara / Beaver / Porcupine / Coypu
Combien de temps vit en moyenne une ouvrière abeille en été ? | 6 semaines | six semaines, 6 weeks | 2 jours / 1 an / 5 ans | About how long does a worker bee live in summer? | 6 weeks / 2 days / 1 year / 5 years
`,
  },
  {
    theme: "quizarts",
    list: `
Qui a peint la Joconde ? | Léonard de Vinci | de vinci, da vinci, leonardo da vinci | Michel-Ange / Raphaël / Botticelli | Who painted the Mona Lisa? | Leonardo da Vinci / Michelangelo / Raphaël / Botticelli
Dans quel musée peut-on voir la Joconde ? | Louvre | le louvre, musee du louvre | Musée d'Orsay / Prado / British Museum | In which museum can you see the Mona Lisa? | Louvre / Musée d'Orsay / Prado / British Museum
Qui a peint « La Nuit étoilée » ? | Vincent van Gogh | van gogh | Claude Monet / Paul Gauguin / Paul Cézanne | Who painted "The Starry Night"?
Qui a peint « Guernica » ? | Pablo Picasso | picasso | Salvador Dalí / Joan Miró / Francisco de Goya | Who painted "Guernica"? | Pablo Picasso / Salvador Dalí / Joan Miró / Francisco Goya
Qui a peint les montres molles de « La Persistance de la mémoire » ? | Salvador Dalí | dali | René Magritte / Pablo Picasso / Max Ernst | Who painted the melting clocks of "The Persistence of Memory"?
Qui a peint des nymphéas dans son jardin de Giverny ? | Claude Monet | monet | Édouard Manet / Auguste Renoir / Edgar Degas | Who painted water lilies in his garden at Giverny?
Qui a peint « Le Cri » ? | Edvard Munch | munch | Gustav Klimt / Vincent van Gogh / Egon Schiele | Who painted "The Scream"?
Qui a peint « Le Baiser », couvert d'or ? | Gustav Klimt | klimt | Egon Schiele / Edvard Munch / Auguste Rodin | Who painted "The Kiss", covered in gold?
Qui a sculpté « Le Penseur » ? | Auguste Rodin | rodin | Camille Claudel / Michel-Ange / Alberto Giacometti | Who sculpted "The Thinker"? | Auguste Rodin / Camille Claudel / Michelangelo / Alberto Giacometti
Qui a peint le plafond de la chapelle Sixtine ? | Michel-Ange | michelangelo, michel ange | Raphaël / Léonard de Vinci / Le Caravage | Who painted the ceiling of the Sistine Chapel? | Michelangelo / Raphaël / Leonardo da Vinci / Caravaggio
Qui a peint « La Jeune Fille à la perle » ? | Johannes Vermeer | vermeer | Rembrandt / Rubens / Jan van Eyck | Who painted "Girl with a Pearl Earring"?
Quel artiste a peint des boîtes de soupe Campbell ? | Andy Warhol | warhol | Roy Lichtenstein / Keith Haring / Jackson Pollock | Which artist painted Campbell's soup cans?
Qui a écrit « Les Misérables » ? | Victor Hugo | hugo | Émile Zola / Honoré de Balzac / Alexandre Dumas | Who wrote "Les Misérables"?
Qui a écrit « Les Trois Mousquetaires » ? | Alexandre Dumas | dumas | Victor Hugo / Jules Verne / Théophile Gautier | Who wrote "The Three Musketeers"?
Qui a écrit « Le Petit Prince » ? | Antoine de Saint-Exupéry | saint exupery, st exupery | Jules Verne / Marcel Pagnol / Jacques Prévert | Who wrote "The Little Prince"?
Qui a écrit « Vingt mille lieues sous les mers » ? | Jules Verne | verne | H. G. Wells / Herman Melville / Alexandre Dumas | Who wrote "Twenty Thousand Leagues Under the Seas"?
Qui a écrit « Roméo et Juliette » ? | William Shakespeare | shakespeare | Molière / Jean Racine / Oscar Wilde | Who wrote "Romeo and Juliet"?
Qui a écrit « Le Malade imaginaire » ? | Molière | moliere | Jean Racine / Pierre Corneille / Beaumarchais | Who wrote "The Imaginary Invalid"?
Qui a écrit « L'Étranger » ? | Albert Camus | camus | Jean-Paul Sartre / Boris Vian / André Gide | Who wrote "The Stranger"?
Qui a écrit « Germinal » ? | Émile Zola | zola | Gustave Flaubert / Victor Hugo / Stendhal | Who wrote "Germinal"?
Qui a écrit « Madame Bovary » ? | Gustave Flaubert | flaubert | Stendhal / Honoré de Balzac / George Sand | Who wrote "Madame Bovary"?
Qui a écrit les fables « La Cigale et la Fourmi » et « Le Corbeau et le Renard » en français ? | Jean de La Fontaine | la fontaine | Charles Perrault / Molière / Voltaire | Which French poet wrote "The Crow and the Fox"?
Qui a écrit « 1984 » ? | George Orwell | orwell | Aldous Huxley / Ray Bradbury / H. G. Wells | Who wrote "1984"?
Qui a écrit « Le Seigneur des anneaux » ? | J. R. R. Tolkien | tolkien | C. S. Lewis / George R. R. Martin / J. K. Rowling | Who wrote "The Lord of the Rings"?
Qui a écrit « Harry Potter » ? | J. K. Rowling | rowling, jk rowling | Roald Dahl / C. S. Lewis / Suzanne Collins | Who wrote "Harry Potter"?
Qui a écrit « Charlie et la Chocolaterie » ? | Roald Dahl | dahl | Lewis Carroll / J. K. Rowling / Enid Blyton | Who wrote "Charlie and the Chocolate Factory"?
Qui a écrit « Alice au pays des merveilles » ? | Lewis Carroll | carroll | Roald Dahl / J. M. Barrie / Charles Dickens | Who wrote "Alice in Wonderland"?
Quel détective habite au 221B Baker Street ? | Sherlock Holmes | holmes | Hercule Poirot / Arsène Lupin / Jules Maigret | Which detective lives at 221B Baker Street?
Quelle romancière a créé Hercule Poirot ? | Agatha Christie | christie | Mary Higgins Clark / Patricia Highsmith / Virginia Woolf | Which novelist created Hercule Poirot?
Qui a écrit « Frankenstein » ? | Mary Shelley | shelley | Bram Stoker / Edgar Allan Poe / Emily Brontë | Who wrote "Frankenstein"?
Qui a écrit « Dracula » ? | Bram Stoker | stoker | Mary Shelley / Stephen King / Edgar Allan Poe | Who wrote "Dracula"?
Qui a dessiné Tintin ? | Hergé | herge | Franquin / Uderzo / Peyo | Who drew Tintin?
Qui a créé les Schtroumpfs ? | Peyo | | Hergé / Morris / Franquin | Who created the Smurfs?
Comment s'appelle le chien d'Obélix ? | Idéfix | dogmatix | Milou / Rantanplan / Cubitus | What is the name of Obelix's dog in French? | Idéfix / Milou / Rantanplan / Cubitus
Qui a composé la « Symphonie n° 5 » qui commence par « pom pom pom pom » ? | Ludwig van Beethoven | beethoven | Mozart / Jean-Sébastien Bach / Chopin | Who composed the Fifth Symphony that opens "da da da dum"? | Ludwig van Beethoven / Mozart / Johann Sebastian Bach / Chopin
Qui a composé « La Flûte enchantée » ? | Mozart | wolfgang amadeus mozart | Ludwig van Beethoven / Vivaldi / Giuseppe Verdi | Who composed "The Magic Flute"?
Qui a composé « Les Quatre Saisons » ? | Vivaldi | antonio vivaldi | Mozart / Jean-Sébastien Bach / Georges Bizet | Who composed "The Four Seasons"? | Vivaldi / Mozart / Johann Sebastian Bach / Georges Bizet
Qui a composé l'opéra « Carmen » ? | Georges Bizet | bizet | Giuseppe Verdi / Claude Debussy / Maurice Ravel | Who composed the opera "Carmen"?
Qui a composé le « Boléro » en 1928 ? | Maurice Ravel | ravel | Claude Debussy / Erik Satie / Georges Bizet | Who composed "Boléro" in 1928?
Qui a composé « Le Lac des cygnes » ? | Tchaïkovski | tchaikovsky, tchaikovski | Igor Stravinsky / Chopin / Franz Liszt | Who composed "Swan Lake"? | Tchaikovsky / Igor Stravinsky / Chopin / Franz Liszt
Combien de touches a un piano classique ? | 88 | | 76 / 92 / 100 | How many keys does a standard piano have?
Combien de cordes a un violon ? | 4 | quatre, four | 5 / 6 / 3 | How many strings does a violin have?
`,
  },
  {
    theme: "quizsport",
    list: `
Combien de joueurs a une équipe de foot sur le terrain ? | 11 | onze, eleven | 10 / 12 / 9 | How many players does a football team have on the pitch?
Combien de joueurs a une équipe de rugby à XV ? | 15 | quinze, fifteen | 13 / 11 / 7 | How many players are there in a rugby union team?
Combien de joueurs a une équipe de basket sur le terrain ? | 5 | cinq, five | 6 / 7 / 4 | How many players does a basketball team have on the court?
Combien de joueurs a une équipe de hand sur le terrain, gardien compris ? | 7 | sept, seven | 6 / 8 / 5 | How many players does a handball team have on court, goalkeeper included?
Combien de joueurs a une équipe de volley en salle sur le terrain ? | 6 | six | 5 / 7 / 8 | How many players does an indoor volleyball team have on court?
Tous les combien d'années ont lieu les Jeux olympiques d'été ? | 4 | quatre, 4 ans, four | 2 / 3 / 5 | Every how many years are the Summer Olympics held?
Combien d'anneaux y a-t-il sur le drapeau olympique ? | 5 | cinq, five | 4 / 6 / 7 | How many rings are on the Olympic flag?
Quelle ville a accueilli les Jeux olympiques d'été de 2024 ? | Paris | | Los Angeles / Tokyo / Londres | Which city hosted the 2024 Summer Olympics? | Paris / Los Angeles / Tokyo / London
Quelle ville a accueilli les Jeux olympiques d'été de 2012 ? | Londres | london | Pékin / Rio de Janeiro / Athènes | Which city hosted the 2012 Summer Olympics? | London / Beijing / Rio de Janeiro / Athens
Dans quel pays sont nés les Jeux olympiques antiques ? | Grèce | la grece, greece | Italie / Égypte / Turquie | In which country did the ancient Olympics begin? | Greece / Italy / Egypt / Turkey
Quel pays a gagné la Coupe du monde de foot 1998 ? | France | la france | Brésil / Allemagne / Croatie | Which country won the 1998 football World Cup? | France / Brazil / Germany / Croatia
Quel pays a gagné la Coupe du monde de foot 2010 ? | Espagne | spain | Pays-Bas / Allemagne / Italie | Which country won the 2010 football World Cup? | Spain / Netherlands / Germany / Italy
Quel pays a gagné la Coupe du monde de foot 2022 ? | Argentine | argentina | France / Croatie / Brésil | Which country won the 2022 football World Cup? | Argentina / France / Croatia / Brazil
Quel joueur a reçu un carton rouge en finale de la Coupe du monde 2006 ? | Zinédine Zidane | zidane | Marco Materazzi / Thierry Henry / Patrick Vieira | Which player was sent off in the 2006 World Cup final?
Dans quel sport Roger Federer a-t-il été champion ? | Tennis | | Golf / Ski / Badminton | In which sport was Roger Federer a champion? | Tennis / Golf / Skiing / Badminton
Dans quel sport Michael Jordan a-t-il été champion ? | Basket | basketball, basket ball | Base-ball / Football américain / Boxe | In which sport was Michael Jordan a champion? | Basketball / Baseball / American football / Boxing
Dans quel sport Teddy Riner est-il champion ? | Judo | | Boxe / Karaté / Lutte | In which sport is Teddy Riner a champion? | Judo / Boxing / Karate / Wrestling
Dans quel sport Michael Phelps a-t-il été champion ? | Natation | swimming | Athlétisme / Aviron / Plongeon | In which sport was Michael Phelps a champion? | Swimming / Athletics / Rowing / Diving
Dans quel sport Ayrton Senna a-t-il été champion ? | Formule 1 | f1, formula 1, formula one | Moto / Rallye / Cyclisme | In which sport was Ayrton Senna a champion? | Formula 1 / Motorcycling / Rally / Cycling
Qui détient le record du monde du 100 mètres depuis 2009 ? | Usain Bolt | bolt | Carl Lewis / Tyson Gay / Yohan Blake | Who has held the 100 metres world record since 2009?
De quelle couleur est le maillot du premier du Tour de France ? | Jaune | yellow, le maillot jaune | Vert / Blanc / Rouge | What colour jersey does the Tour de France leader wear? | Yellow / Green / White / Red
Quel maillot porte le meilleur grimpeur du Tour de France ? | Blanc à pois rouges | a pois, pois rouges, polka dot | Vert / Jaune / Rose | Which jersey does the Tour de France's best climber wear? | White with red polka dots / Green / Yellow / Pink
Sur quelle avenue finit d'habitude le Tour de France ? | Champs-Élysées | les champs elysees | Avenue Foch / Rue de Rivoli / Avenue Montaigne | On which avenue does the Tour de France usually finish?
Dans quelle ville se joue le tournoi de Roland-Garros ? | Paris | | Monaco / Lyon / Nice | In which city is the Roland-Garros tennis tournament played?
Sur quelle surface joue-t-on à Roland-Garros ? | Terre battue | clay | Gazon / Dur / Parquet | What surface is Roland-Garros played on? | Clay / Grass / Hard court / Wood
Sur quelle surface joue-t-on à Wimbledon ? | Gazon | herbe, grass | Terre battue / Dur / Moquette | What surface is Wimbledon played on? | Grass / Clay / Hard court / Carpet
Quel est le score de départ d'un jeu de tennis après un point ? | 15 | quinze, fifteen | 1 / 10 / 30 | In tennis, what is your score after winning one point?
Combien de trous a un parcours de golf complet ? | 18 | | 9 / 12 / 20 | How many holes are there on a full golf course?
Combien de quilles faut-il faire tomber au bowling ? | 10 | dix, ten | 9 / 12 / 8 | How many pins are there in ten-pin bowling?
Quelle distance fait un marathon, en kilomètres ? | 42,195 | 42, 42.195 | 40 / 45,5 / 50 | How long is a marathon, in kilometres? | 42.195 / 40 / 45.5 / 50
Combien d'épreuves y a-t-il dans un décathlon ? | 10 | dix, ten | 7 / 8 / 12 | How many events are there in a decathlon?
Quels sont les trois sports du triathlon ? | Natation, vélo et course | natation velo course a pied | Ski, tir et course / Escrime, vélo et aviron / Saut, lancer et course | What are the three sports of a triathlon? | Swimming, cycling and running / Skiing, shooting and running / Fencing, cycling and rowing / Jumping, throwing and running
Quelles sont les deux épreuves du biathlon d'hiver ? | Ski de fond et tir | ski et tir, skiing and shooting | Ski alpin et saut / Patinage et tir / Luge et ski de fond | What two sports make up winter biathlon? | Cross-country skiing and shooting / Alpine skiing and jumping / Skating and shooting / Luge and cross-country skiing
Quelle ceinture vient juste après la marron au judo ? | Noire | ceinture noire, black | Blanche / Bleue / Verte | Which judo belt comes right after brown? | Black / White / Blue / Green
De quel pays vient le sumo ? | Japon | japan | Chine / Mongolie / Corée du Sud | Which country does sumo come from? | Japan / China / Mongolia / South Korea
De quel pays vient le taekwondo ? | Corée | coree du sud, korea, south korea | Japon / Chine / Thaïlande | Which country does taekwondo come from? | Korea / Japan / China / Thailand
Quelle équipe de rugby danse le haka avant ses matchs ? | Nouvelle-Zélande | all blacks, new zealand | Australie / Afrique du Sud / Irlande | Which rugby team performs the haka before its matches? | New Zealand / Australia / South Africa / Ireland
Dans quel sport marque-t-on des touchdowns ? | Football américain | american football | Rugby / Base-ball / Cricket | In which sport do you score touchdowns? | American football / Rugby / Baseball / Cricket
Dans quel sport fait-on un home run ? | Base-ball | baseball | Cricket / Basket / Hockey sur glace | In which sport do you hit a home run? | Baseball / Cricket / Basketball / Ice hockey
Combien de points vaut un essai au rugby à XV, sans la transformation ? | 5 | cinq, five | 3 / 7 / 4 | How many points is a try worth in rugby union, without the conversion?
Dans quel club Lionel Messi a-t-il joué juste avant Miami ? | Paris Saint-Germain | psg, paris | FC Barcelone / Manchester City / Real Madrid | Which club did Lionel Messi play for just before Miami? | Paris Saint-Germain / FC Barcelona / Manchester City / Real Madrid
`,
  },
  {
    theme: "quizecran",
    list: `
Qui a réalisé « Titanic » et « Avatar » ? | James Cameron | cameron | Steven Spielberg / Ridley Scott / Peter Jackson | Who directed "Titanic" and "Avatar"?
Qui a réalisé « Jurassic Park » et « E.T. » ? | Steven Spielberg | spielberg | George Lucas / James Cameron / Robert Zemeckis | Who directed "Jurassic Park" and "E.T."?
Qui a réalisé « Pulp Fiction » ? | Quentin Tarantino | tarantino | Martin Scorsese / Guy Ritchie / David Fincher | Who directed "Pulp Fiction"?
Qui a réalisé « Inception » et « Interstellar » ? | Christopher Nolan | nolan | Denis Villeneuve / Ridley Scott / David Fincher | Who directed "Inception" and "Interstellar"?
Qui a réalisé « Le Voyage de Chihiro » ? | Hayao Miyazaki | miyazaki | Isao Takahata / Satoshi Kon / Makoto Shinkai | Who directed "Spirited Away"?
Qui joue Jack dans « Titanic » ? | Leonardo DiCaprio | dicaprio, di caprio | Brad Pitt / Matt Damon / Johnny Depp | Who plays Jack in "Titanic"?
Qui joue Jack Sparrow ? | Johnny Depp | depp | Orlando Bloom / Brad Pitt / Javier Bardem | Who plays Jack Sparrow?
Qui joue Iron Man dans les films Marvel ? | Robert Downey Jr. | robert downey jr, downey | Chris Evans / Chris Hemsworth / Mark Ruffalo | Who plays Iron Man in the Marvel films?
Comment s'appelle le lion père de Simba ? | Mufasa | | Scar / Rafiki / Zazu | What is the name of Simba's father?
Comment s'appelle le bonhomme de neige de « La Reine des neiges » ? | Olaf | | Sven / Kristoff / Hans | What is the snowman in "Frozen" called?
Quel petit poisson-clown son père cherche-t-il jusqu'à Sydney ? | Nemo | | Dory / Marin / Bubulle | Which little clownfish does his dad search for all the way to Sydney? | Nemo / Dory / Marlin / Bubbles
Comment s'appelle le cow-boy de « Toy Story » ? | Woody | | Buzz / Zigzag / Bo | What is the cowboy in "Toy Story" called? | Woody / Buzz / Slinky / Bo
De quelle couleur sont les Schtroumpfs ? | Bleus | bleu, blue | Verts / Violets / Jaunes | What colour are the Smurfs? | Blue / Green / Purple / Yellow
Qui est le père de Luke Skywalker ? | Dark Vador | darth vader, anakin skywalker, vador, anakin | Obi-Wan Kenobi / Han Solo / Palpatine | Who is Luke Skywalker's father? | Darth Vader / Obi-Wan Kenobi / Han Solo / Palpatine
De quelle couleur est le sabre laser de Yoda ? | Vert | green | Bleu / Rouge / Violet | What colour is Yoda's lightsaber? | Green / Blue / Red / Purple
Dans quelle école Harry Potter apprend-il la magie ? | Poudlard | hogwarts | Beauxbâtons / Durmstrang / Pré-au-Lard | Which school does Harry Potter go to? | Hogwarts / Beauxbatons / Durmstrang / Hogsmeade
Dans quelle maison de Poudlard est Harry Potter ? | Gryffondor | gryffindor | Serpentard / Serdaigle / Poufsouffle | Which Hogwarts house is Harry Potter in? | Gryffindor / Slytherin / Ravenclaw / Hufflepuff
Quel acteur jouait James Bond dans « Skyfall » ? | Daniel Craig | craig | Pierce Brosnan / Sean Connery / Roger Moore | Who played James Bond in "Skyfall"?
Quel est le matricule de James Bond ? | 007 | 7, 00 7 | 006 / 47 / 008 | What is James Bond's code number?
Dans quelle ville fictive vit Batman ? | Gotham City | gotham | Metropolis / Star City / Central City | In which fictional city does Batman live?
Comment s'appelle Superman au bureau ? | Clark Kent | kent | Bruce Wayne / Peter Parker / Barry Allen | What is Superman's name at the office?
Qui se cache sous le masque de Spider-Man à l'origine ? | Peter Parker | parker | Clark Kent / Tony Stark / Matt Murdock | Who is the original Spider-Man under the mask?
Dans quelle ville vivent les Simpson ? | Springfield | | South Park / Quahog / Bikini Bottom | In which town do the Simpsons live?
Quel métier fait Walter White au début de « Breaking Bad » ? | Professeur de chimie | prof de chimie, prof, chemistry teacher, teacher | Pharmacien / Dentiste / Policier | What is Walter White's job at the start of "Breaking Bad"? | Chemistry teacher / Pharmacist / Dentist / Police officer
Comment s'appelle le café de « Friends » ? | Central Perk | | MacLaren's / Café des Musées / Monk's Café | What is the café in "Friends" called?
Dans « Game of Thrones », quelle famille a un loup pour emblème ? | Stark | les stark | Lannister / Baratheon / Targaryen | In "Game of Thrones", which house has a wolf on its banner?
Dans « Stranger Things », comment s'appelle la fille aux pouvoirs ? | Onze | eleven, 11 | Max / Nancy / Robin | In "Stranger Things", what is the girl with powers called? | Eleven / Max / Nancy / Robin
Dans « Les Simpson », quel instrument joue Lisa ? | Saxophone | saxo, sax | Trompette / Flûte / Piano | In "The Simpsons", which instrument does Lisa play? | Saxophone / Trumpet / Flute / Piano
Comment s'appelle le frère de Mario ? | Luigi | | Wario / Toad / Yoshi | What is Mario's brother called?
Quel est le métier de Mario à l'origine ? | Plombier | plumber, charpentier, carpenter | Cuisinier / Médecin / Facteur | What is Mario best known for doing as a job? | Plumber / Cook / Doctor / Postman
Comment s'appelle le héros de « The Legend of Zelda » ? | Link | | Zelda / Ganon / Epona | What is the hero of "The Legend of Zelda" called?
Quel Pokémon accompagne Sacha ? | Pikachu | | Évoli / Salamèche / Miaouss | Which Pokémon travels with Ash? | Pikachu / Eevee / Charmander / Meowth
Dans quel jeu doit-on survivre face aux Creepers ? | Minecraft | | Fortnite / Terraria / Roblox | In which game do you have to survive Creepers?
Quelle société a créé la PlayStation ? | Sony | | Nintendo / Microsoft / Sega | Which company created the PlayStation?
Quelle société a créé Sonic ? | Sega | | Nintendo / Sony / Atari | Which company created Sonic?
Dans quel jeu joue-t-on Geralt de Riv ? | The Witcher | witcher, the witcher 3 | Skyrim / Dark Souls / Dragon Age | In which game do you play Geralt of Rivia?
Quel jeu de blocs qui tombent vient d'Union soviétique ? | Tetris | | Pac-Man / Pong / Puyo Puyo | Which falling-blocks game comes from the Soviet Union?
Combien de fantômes poursuivent Pac-Man ? | 4 | quatre, four | 3 / 5 / 6 | How many ghosts chase Pac-Man?
Dans quel film chante-t-on « Hakuna Matata » ? | Le Roi lion | roi lion, the lion king, lion king | Tarzan / Le Livre de la jungle / Madagascar | Which film features the song "Hakuna Matata"? | The Lion King / Tarzan / The Jungle Book / Madagascar
Qui jouait Obélix dans « Mission Cléopâtre » ? | Gérard Depardieu | depardieu | Christian Clavier / Jamel Debbouze / Jean Reno | Who played Obelix in "Mission Cleopatra"?
Quel film raconte l'amitié d'Omar Sy et d'un riche en fauteuil roulant ? | Intouchables | the intouchables | Samba / Chocolat / Lupin | Which film shows the friendship between Omar Sy's character and a rich man in a wheelchair? | The Intouchables / Samba / Chocolat / Lupin
`,
  },
  {
    theme: "quizquotidien",
    list: `
Quel est l'ingrédient principal du guacamole ? | Avocat | l avocat, avocado | Petit pois / Concombre / Courgette | What is the main ingredient of guacamole? | Avocado / Peas / Cucumber / Courgette
Quel est l'ingrédient principal du houmous ? | Pois chiches | pois chiche, chickpeas, chickpea | Lentilles / Haricots blancs / Aubergine | What is the main ingredient of hummus? | Chickpeas / Lentils / White beans / Aubergine
De quel pays vient la pizza ? | Italie | l italie, italy | Grèce / États-Unis / Espagne | Which country does pizza come from? | Italy / Greece / United States / Spain
De quel pays viennent les sushis tels qu'on les connaît ? | Japon | japan | Chine / Corée du Sud / Thaïlande | Which country does sushi as we know it come from? | Japan / China / South Korea / Thailand
De quel pays vient la paella ? | Espagne | spain | Portugal / Mexique / Italie | Which country does paella come from? | Spain / Portugal / Mexico / Italy
De quel pays vient la feta ? | Grèce | greece | Italie / Turquie / Bulgarie | Which country does feta come from? | Greece / Italy / Turkey / Bulgaria
Quel fromage met-on dans un tiramisu ? | Mascarpone | | Ricotta / Mozzarella / Parmesan | Which cheese goes into a tiramisu?
Quel fromage met-on dans une tartiflette ? | Reblochon | | Camembert / Comté / Roquefort | Which cheese goes into a tartiflette?
Avec le lait de quel animal fait-on le roquefort ? | Brebis | la brebis, sheep, ewe | Vache / Chèvre / Bufflonne | Which animal's milk is Roquefort made from? | Sheep / Cow / Goat / Buffalo
Avec quel fruit fait-on du vin ? | Le raisin | grape, grapes | La pomme / La cerise / La prune | Which fruit is wine made from? | Grapes / Apples / Cherries / Plums
Avec quel fruit fait-on du cidre ? | La pomme | apple, apples | Le raisin / La fraise / L'abricot | Which fruit is cider made from? | Apples / Grapes / Strawberries / Apricots
Avec quoi fait-on le chocolat ? | Cacao | le cacao, feves de cacao, cocoa | Café / Vanille / Caroube | What is chocolate made from? | Cocoa / Coffee / Vanilla / Carob
De quelle plante vient la vanille ? | Orchidée | une orchidee, orchid | Cactus / Palmier / Rosier | What kind of plant does vanilla come from? | Orchid / Cactus / Palm tree / Rose bush
Quelle épice est la plus chère du monde ? | Safran | le safran, saffron | Cannelle / Vanille / Curcuma | What is the most expensive spice in the world? | Saffron / Cinnamon / Vanilla / Turmeric
Que met-on dans une quiche lorraine, en plus des œufs et de la crème ? | Des lardons | lardons, bacon | Du saumon / Des épinards / Du thon | What goes into a quiche Lorraine besides eggs and cream? | Bacon / Salmon / Spinach / Tuna
Quel légume fait pleurer quand on le coupe ? | Oignon | l oignon, onion | Poivron / Carotte / Radis | Which vegetable makes you cry when you cut it? | Onion / Pepper / Carrot / Radish
La tomate est, pour un botaniste, un… | Fruit | un fruit | Légume / Tubercule / Champignon | To a botanist, a tomato is a… | Fruit / Vegetable / Tuber / Mushroom
Combien y a-t-il de grammes dans un kilo ? | 1000 | 1 000, mille | 100 / 500 / 10 000 | How many grams are there in a kilo? | 1000 / 100 / 500 / 10,000
Combien y a-t-il de centilitres dans un litre ? | 100 | cent | 10 / 1000 / 50 | How many centilitres are there in a litre?
Combien y a-t-il d'œufs dans une douzaine ? | 12 | douze, twelve | 10 / 6 / 20 | How many eggs are there in a dozen?
Combien de jours y a-t-il dans une année bissextile ? | 366 | | 365 / 364 / 367 | How many days are there in a leap year?
Quel mois n'a que 28 ou 29 jours ? | Février | fevrier, february | Janvier / Avril / Novembre | Which month has only 28 or 29 days? | February / January / April / November
Combien y a-t-il de signes du zodiaque ? | 12 | douze, twelve | 10 / 13 / 14 | How many signs of the zodiac are there?
Combien de couleurs donne-t-on d'habitude à l'arc-en-ciel ? | 7 | sept, seven | 5 / 6 / 8 | How many colours is a rainbow usually said to have?
Quelle couleur obtient-on en mélangeant du bleu et du jaune ? | Vert | du vert, green | Violet / Orange / Marron | What colour do you get by mixing blue and yellow paint? | Green / Purple / Orange / Brown
Quelle couleur obtient-on en mélangeant du rouge et du jaune ? | Orange | | Rose / Marron / Violet | What colour do you get by mixing red and yellow paint? | Orange / Pink / Brown / Purple
Combien de cases a un échiquier ? | 64 | | 36 / 81 / 100 | How many squares are there on a chessboard?
Quelle pièce faut-il protéger à tout prix aux échecs ? | Le roi | roi, king | La reine / La tour / Le fou | Which chess piece must you protect at all costs? | The king / The queen / The rook / The bishop
Combien de cartes y a-t-il dans un jeu classique, sans les jokers ? | 52 | | 54 / 32 / 48 | How many cards are in a standard deck, without jokers?
Au Monopoly français, quelle est la rue la plus chère ? | Rue de la Paix | la paix, paix | Champs-Élysées / Boulevard de Belleville / Avenue Foch | In French Monopoly, which street is the most expensive?
Combien de points vaut la lettre K au Scrabble français ? | 10 | dix, ten | 5 / 8 / 1 | How many points is the letter K worth in French Scrabble?
Quel numéro appelle-t-on pour les urgences partout en Europe ? | 112 | | 15 / 911 / 999 | Which emergency number works all over Europe?
Quel jour fête-t-on la fête nationale française ? | 14 juillet | le 14 juillet, 14 july | 8 mai / 11 novembre / 1er mai | On what date is France's national day? | 14 July / 8 May / 11 November / 1 May
Quel jour tombe Halloween ? | 31 octobre | 31 october, october 31 | 1er novembre / 30 octobre / 25 décembre | On what date is Halloween? | 31 October / 1 November / 30 October / 25 December
Quelle est la devise de la France, avec Liberté et Égalité ? | Fraternité | fraternite, fraternity | Solidarité / Unité / Justice | What comes after "Liberty, Equality" in the French motto? | Fraternity / Solidarity / Unity / Justice
Combien de rayures rouges et blanches a le drapeau américain ? | 13 | treize, thirteen | 50 / 12 / 11 | How many red and white stripes does the American flag have?
Quelle marque de voitures a un lion pour logo ? | Peugeot | | Renault / Citroën / Fiat | Which car brand has a lion as its logo?
Quelle entreprise a créé l'iPhone ? | Apple | | Samsung / Google / Nokia | Which company created the iPhone?
Dans quelle ville se trouve la tour penchée ? | Pise | pisa | Rome / Venise / Florence | In which city is the Leaning Tower? | Pisa / Rome / Venice / Florence
`,
  },
];
