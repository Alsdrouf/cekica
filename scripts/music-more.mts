import type { Music } from "./music.mts";

/** La suite de music.mts, avec les mêmes règles. Un interprète peut avoir plusieurs tubes. */
export const moreMusic: readonly Music[] = [
  {
    theme: "variete",
    origin: "fr",
    list: `1982 | Jean-Jacques Goldman | goldman | quand la musique est bonne
1984 | Jean-Jacques Goldman | goldman | envole-moi
1973 | Michel Sardou | sardou | la maladie d'amour
1978 | Michel Sardou | sardou | en chantant
1969 | Johnny Hallyday | johnny | que je t'aime
1986 | Johnny Hallyday | johnny | l'envie
1976 | Johnny Hallyday | johnny | gabrielle
1976 | Claude François | cloclo | cette année-là
1972 | Claude François | cloclo | le lundi au soleil
1977 | Claude François | cloclo | magnolias for ever
1975 | Joe Dassin | | l'été indien
1968 | Joe Dassin | | siffler sur la colline
1970 | Joe Dassin | | l'amérique
1974 | Dalida | | gigi l'amoroso
1973 | Dalida | | il venait d'avoir 18 ans
1957 | Édith Piaf | piaf | la foule
1959 | Édith Piaf | piaf | milord
1967 | Charles Aznavour | aznavour | emmenez-moi
1963 | Charles Aznavour | aznavour | for me formidable
1987 | Mylène Farmer | | sans contrefaçon
1986 | Mylène Farmer | | libertine
1983 | Renaud | | dès que le vent soufflera
1983 | Renaud | | morgane de toi
1978 | Daniel Balavoine | balavoine | le chanteur
1985 | Daniel Balavoine | balavoine | tous les cris les s.o.s.
1980 | Daniel Balavoine | balavoine | mon fils ma bataille
1981 | France Gall | | résiste
1965 | France Gall | | poupée de cire poupée de son
1980 | France Gall | | il jouait du piano debout
1990 | Michel Berger | | le paradis blanc
1977 | Michel Polnareff | polnareff | lettre à france
1966 | Michel Polnareff | polnareff | la poupée qui fait non
1985 | Laurent Voulzy | voulzy | belle-ile-en-mer
1991 | Laurent Voulzy | voulzy | le pouvoir des fleurs
1977 | Alain Souchon | souchon | allô maman bobo
1977 | Francis Cabrel | cabrel | petite marie
1994 | Francis Cabrel | cabrel | la corrida
1980 | Francis Cabrel | cabrel | l'encre de tes yeux
1989 | Patrick Bruel | bruel | place des grands hommes
2003 | Florent Pagny | pagny | ma liberté de penser
1988 | Florent Pagny | pagny | n'importe quoi
2014 | Louane | | jour 1
2017 | Louane | | si t'étais là
2020 | Vianney | | beau-papa
2014 | Vianney | | pas là
2014 | Kendji Girac | kendji | andalouse
1988 | Desireless | | john
1984 | Gilbert Montagné | | les sunlights des tropiques
1983 | La Compagnie Créole | compagnie creole | vive le douanier rousseau
1987 | La Compagnie Créole | compagnie creole | la machine à danser
1990 | Vanessa Paradis | | tandem
2021 | Clara Luciani | | respire encore
2016 | Christophe Maé | | il est où le bonheur
2016 | Slimane | | paname
1985 | Marc Lavoine | | les yeux revolver
1973 | Serge Gainsbourg | gainsbourg | je suis venu te dire que je m'en vais
1958 | Serge Gainsbourg | gainsbourg | le poinçonneur des lilas
2007 | Jenifer | | tourner ma page
1965 | Christophe | | aline
1974 | Christophe | | les mots bleus
1975 | Gérard Lenorman | | la ballade des gens heureux
1980 | Gérard Lenorman | | si j'étais président
1971 | Michel Delpech | | pour un flirt
1975 | Michel Delpech | | quand j'étais chanteur
1975 | Nino Ferrer | | le sud
1965 | Nino Ferrer | | mirza
1972 | Michel Fugain | | une belle histoire
1972 | Michel Fugain | | fais comme l'oiseau
1980 | Eddy Mitchell | | couleur menthe à l'eau
1964 | Sylvie Vartan | | la plus belle pour aller danser
1963 | Sheila | | l'école est finie
1962 | Françoise Hardy | | tous les garçons et les filles
1970 | Barbara | | l'aigle noir
1964 | Georges Brassens | brassens | les copains d'abord
1954 | Georges Brassens | brassens | chanson pour l'auvergnat
1971 | Léo Ferré | leo ferre | avec le temps
1964 | Jean Ferrat | | la montagne
1946 | Charles Trenet | trenet | la mer
1947 | Charles Trenet | trenet | douce france
1949 | Yves Montand | | les feuilles mortes
1961 | Gilbert Bécaud | becaud | et maintenant
1964 | Gilbert Bécaud | becaud | nathalie
1982 | Julien Clerc | | femmes je vous aime
1971 | Julien Clerc | | ce n'est rien
1977 | Yves Duteil | | prendre un enfant par la main
1972 | Maxime Le Forestier | | san francisco
1974 | Pierre Perret | | le zizi
1977 | Carlos | | big bisou
1987 | Bézu | bezu | à la queue leu leu
1999 | Émile et Images | emile et images | jusqu'au bout de la nuit
1985 | Jean-Pierre Mader | | macumba
1985 | Jean-Luc Lahaye | | papa chanteur
1981 | Herbert Léonard | | pour le plaisir
1965 | Hervé Vilard | | capri c'est fini
1980 | Richard Cocciante | cocciante | un coup de soleil
1990 | Didier Barbelivien | | à toutes les filles
1988 | Félix Gray | felix gray | la gitane
1989 | François Valéry | | aimons-nous vivants
1982 | Philippe Lavil | | il tape sur des bambous
1986 | Images | | corps à corps
1986 | Elsa | | t'en va pas
1987 | Patricia Kaas | | mademoiselle chante le blues
1988 | Patricia Kaas | | mon mec à moi
1993 | Liane Foly | | on a tous le droit
1990 | Pauline Ester | | oui je l'adore
1990 | Zouk Machine | | maldon
1996 | Pascal Obispo | obispo | lucie
2003 | Pascal Obispo | obispo | fan
2002 | Calogero | | en apesanteur
2004 | Calogero | | face à la mer
2000 | Hélène Ségara | | elle tu l'aimes
1998 | Larusso | | tu m'oublieras
1998 | Lââm | laam | chanter pour ceux
2003 | Nolwenn Leroy | | cassé
2010 | Nolwenn Leroy | | tri martolod
2004 | Amel Bent | | ma philosophie
2007 | Vitaa | | à fleur de toi
2005 | Raphaël | raphael | caravane
2004 | Cali | | elle m'a dit
2005 | Bénabar | benabar | le dîner
2001 | Bénabar | benabar | y'a une fille qu'habite chez moi
2005 | Olivia Ruiz | | la femme chocolat
2006 | Renan Luce | | la lettre
2008 | Grégoire | gregoire | toi + moi
2005 | Camille | | ta douleur
2010 | Camélia Jordana | | non non non
2016 | Claudio Capéo | capeo | un homme debout
2016 | Amir | | j'ai cherché
2016 | Amir | | on dirait
2016 | Boulevard des Airs | | emmène-moi
2018 | Trois Cafés Gourmands | | à nos souvenirs
2013 | Julien Doré | | chou wasabi
2013 | Julien Doré | | paris-seychelles
1999 | M | matthieu chedid | je dis aime
1999 | M | matthieu chedid | onde sensuelle
2020 | Benjamin Biolay | | comment est ta peine
2021 | Juliette Armanet | | le dernier jour du disco
2017 | Pomme | | on brûlera
2017 | Eddy de Pretto | | kid
2022 | Santa | | popcorn salé
2024 | Pierre Garnier | | ceux qu'on était
2018 | Hoshi | | ta marinière
2008 | Coeur de Pirate | cœur de pirate | comme des enfants
2001 | Zazie | | rue de la paix
2007 | Zazie | | je suis un homme
1993 | Axelle Red | | sensualité
2000 | Henri Salvador | | jardin d'hiver
1964 | Henri Salvador | | zorro est arrivé
1962 | Sacha Distel | | la belle vie
1964 | Enrico Macias | | les filles de mon pays
1987 | Demis Roussos | | quand je t'aime
1992 | Pow Wow | pow woow | le chat
1993 | Native | | si la vie demande ça
1996 | Teri Moïse | teri moise | les poèmes de michelle
1995 | Ophélie Winter | | dieu m'a donné la foi
1998 | Zebda | | tomber la chemise
1967 | Les Charlots | | paulette la reine des paupiettes
1992 | Les Innocents | | l'autre finistère
2005 | Pauline Croze | | t'es beau
2012 | Shy'm | shym | et alors
2013 | Emmanuel Moire | | beau malheur
2007 | Christophe Willem | | double je
1986 | Francis Lalanne | | on se retrouvera
1985 | Michel Jonasz | | la boîte de jazz
1992 | Véronique Sanson | | rien que de l'eau
1991 | Yannick Noah | | saga africa
2000 | Yannick Noah | | simon papa tara
2019 | Vitaa | | ça va ça vient`,
  },
  {
    theme: "variete",
    origin: "world",
    list: `1998 | Céline Dion | | s'il suffisait d'aimer
1995 | Céline Dion | | je sais pas
2003 | Céline Dion | | j'irai où tu iras
1986 | Lio | | les brunes comptent pas pour des prunes
1964 | Jacques Brel | brel | amsterdam
1959 | Jacques Brel | brel | la valse à mille temps
2001 | Garou | | sous le vent
2021 | Angèle | angele | bruxelles je t'aime
2018 | Angèle | angele | tout oublier
2013 | Stromae | | formidable
2009 | Stromae | | alors on danse
2013 | Stromae | | tous les mêmes
1993 | Roch Voisine | | la légende oochigeas
1996 | Lara Fabian | | tout
2002 | Natasha St-Pier | natasha st pier | tu trouveras
2000 | Isabelle Boulay | | parle-moi
1976 | Robert Charlebois | | je reviendrai à montréal
1963 | Salvatore Adamo | adamo | tombe la neige
1965 | Salvatore Adamo | adamo | les filles du bord de mer
 | Pierre Rapsat | | j'aime ta grand-mère
1991 | Maurane | | sur un prélude de bach
2015 | Loïc Nottet | loic nottet | rhythm inside
1999 | Luna Pop | lunapop | 50 special
1977 | Umberto Tozzi | | ti amo
1979 | Umberto Tozzi | | gloria
1983 | Toto Cutugno | | l'italiano
1990 | Eros Ramazzotti | | se bastasse una canzone
1981 | Ricchi e Poveri | | sarà perché ti amo
1987 | Zucchero | | senza una donna
1993 | Laura Pausini | | la solitudine
1995 | Andrea Bocelli | | con te partiro
1979 | Julio Iglesias | | vous les femmes
1981 | Nana Mouskouri | | je chante avec toi liberté
1970 | Mike Brant | | laisse-moi t'aimer
1972 | Mike Brant | | qui saura
1975 | Rika Zaraï | rika zarai | sans chemise sans pantalon
1975 | Nicole Croisille | | une femme avec toi
1992 | Jordy | | dur dur d'être bébé`,
  },
  {
    theme: "pop",
    origin: "fr",
    list: `2000 | Daft Punk | | one more time
1997 | Daft Punk | | around the world
2001 | Daft Punk | | harder better faster stronger
2019 | Aya Nakamura | | pookie
2018 | Aya Nakamura | | copines
2013 | Gims | maitre gims | bella
2013 | Gims | maitre gims | j'me tire
2015 | Gims | maitre gims | est-ce que tu m'aimes
2002 | David Guetta | | love don't let me go
2009 | David Guetta | | when love takes over
2009 | David Guetta | | memories
2006 | Justice | | we are your friends
2006 | Bob Sinclar | | world hold on
2006 | Bob Sinclar | | rock this party
2015 | Martin Solveig | | intoxicated
2021 | Kungs | | never going home
2022 | Kungs | | clap your hands
2018 | DJ Snake | | taki taki
2016 | DJ Snake | | let me love you
1980 | Ottawan | | haut les mains
2015 | Christine and the Queens | | tilted
2014 | Indila | | tourner dans le vide
2015 | Jain | | come
2012 | Keen'V | keen v | les mots
2001 | Lorie | | près de moi
2002 | L5 | l 5 | retiens moi
1999 | Cassius | | cassius 1999
2000 | Étienne de Crécy | etienne de crecy | am i wrong
2008 | Laurent Wolf | | no stress
 | Joachim Garraud | | street's sound
 | Antoine Clamaran | | get up
2015 | Petit Biscuit | | sunset lover
2010 | Kavinsky | | nightcall
2011 | Madeon | | pop culture
2014 | The Avener | | fade out lines
2015 | Feder | | goodbye
2013 | Klingande | | jubel
2015 | Synapson | | all in you
2010 | Lilly Wood and the Prick | | prayer in c
2015 | Robin Schulz | | sugar
2005 | Cascada | | everytime we touch
1998 | Moos | | au nom de la rose
2003 | Alizée | alizee | j'en ai marre
2012 | Tal | | le sens de la vie
2018 | Marwa Loud | | bad boy
2019 | Lynda | | adieu
2017 | Dadju | | reine
2019 | Dadju | | compliqué
2018 | Dadju | | jaloux
2020 | Tayc | | n'y pense plus
2020 | Franglish | | my salsa
2018 | Vegedream | | ramenez la coupe à la maison
2018 | Naza | | mmm
2017 | Keblack | | bazardée
2024 | Joé Dwèt Filé | joe dwet file | 4 kampé
1989 | Kaoma | | dançando lambada
1983 | Bibi Flash | | histoire d'un soir
1983 | Jakie Quartz | | mise au point
1986 | Caroline Loeb | | c'est la ouate
1987 | Mory Kanté | mory kante | yeke yeke
1976 | Jean-Michel Jarre | | oxygene, pt. 4
1981 | Rondo Veneziano | | la serenissima
2000 | Superfunk | | lucky star
2007 | Mr. Oizo | mr oizo, monsieur oizo | positif
2016 | Rilès | riles | brothers
2019 | Bon Entendeur | | le temps est bon
2017 | Polo & Pan | polo et pan | canopée
2015 | L'Impératrice | l'imperatrice | vanille fraise
2018 | Videoclub | | amour plastique
2020 | Hervé | | si bien du mal
2021 | Zaoui | | aller sans retour`,
  },
  {
    theme: "pop",
    origin: "us",
    list: `1982 | Michael Jackson | | thriller
1982 | Michael Jackson | | beat it
1987 | Michael Jackson | | smooth criminal
1987 | Michael Jackson | | bad
1991 | Michael Jackson | | black or white
2003 | Britney Spears | | toxic
2000 | Britney Spears | | oops i did it again
2008 | Britney Spears | | womanizer
2009 | Lady Gaga | | bad romance
2008 | Lady Gaga | | just dance
2025 | Lady Gaga | | abracadabra
1979 | Earth, Wind & Fire | earth wind and fire | boogie wonderland
2005 | Madonna | | hung up
1986 | Madonna | | la isla bonita
1984 | Madonna | | like a virgin
2008 | Beyoncé | | single ladies
2008 | Beyoncé | | halo
2024 | Beyoncé | | texas hold 'em
2012 | Bruno Mars | | locked out of heaven
2016 | Bruno Mars | | 24k magic
2014 | Mark Ronson | | uptown funk
2008 | Katy Perry | | i kissed a girl
2008 | Katy Perry | | hot n cold
2013 | Katy Perry | | roar
2014 | Taylor Swift | | blank space
2008 | Taylor Swift | | love story
2022 | Taylor Swift | | anti-hero
2024 | Billie Eilish | | birds of a feather
2019 | Billie Eilish | | everything i wanted
2018 | Ariana Grande | | thank u, next
2016 | Ariana Grande | | side to side
2013 | Miley Cyrus | | wrecking ball
2009 | Miley Cyrus | | party in the u.s.a.
2003 | Black Eyed Peas | the black eyed peas | where is the love
2005 | Black Eyed Peas | the black eyed peas | pump it
2004 | Maroon 5 | | this love
2014 | Maroon 5 | | sugar
2017 | Maroon 5 | | girls like you
1979 | Village People | | in the navy
1978 | Village People | | macho man
1977 | Donna Summer | | i feel love
1979 | Donna Summer | | bad girls
1998 | Cher | | strong enough
1997 | Backstreet Boys | | everybody
1983 | Cyndi Lauper | | time after time
1986 | Prince | | kiss
1984 | Prince | | when doves cry
2011 | LMFAO | | sexy and i know it
2024 | Sabrina Carpenter | | please please please
2021 | Olivia Rodrigo | | drivers license
2023 | Olivia Rodrigo | | vampire
1976 | Stevie Wonder | | sir duke
1984 | Stevie Wonder | | i just called to say i love you
1979 | Chic | | good times
1979 | Kool & The Gang | kool and the gang | ladies night
1981 | Kool & The Gang | kool and the gang | get down on it
1970 | The Jackson 5 | jackson five | abc
2006 | Justin Timberlake | | sexyback
2016 | Justin Timberlake | | can't stop the feeling
1984 | Tina Turner | | what's love got to do with it
2001 | Destiny's Child | | survivor
2001 | Alicia Keys | | fallin'
2012 | Alicia Keys | | girl on fire
1977 | Bill Withers | | lovely day
1999 | Christina Aguilera | | genie in a bottle
2002 | Christina Aguilera | | beautiful
2011 | Jennifer Lopez | j lo | on the floor
1999 | Jennifer Lopez | j lo | let's get loud
1994 | Mariah Carey | | all i want for christmas is you
1993 | Mariah Carey | | without you
2015 | Pharrell Williams | | freedom
2013 | Jason Derulo | | talk dirty
2020 | Jason Derulo | | savage love
2005 | Ne-Yo | neyo, ne yo | so sick
2004 | Usher | | yeah!
2010 | Usher | | dj got us fallin' in love
2006 | Akon | | smack that
2004 | Akon | | lonely
2011 | Pitbull | | give me everything
2013 | Pitbull | | timber
2009 | Pitbull | | i know you want me
2006 | Fergie | | big girls don't cry
2006 | Nelly Furtado | | say it right
2006 | Gwen Stefani | | the sweet escape
2008 | P!nk | pink | so what
2012 | P!nk | pink | just give me a reason
2004 | Kelly Clarkson | | because of you
2011 | Kelly Clarkson | | stronger
2014 | Meghan Trainor | | all about that bass
2022 | Meghan Trainor | | made you look
2016 | The Chainsmokers | chainsmokers | closer
2016 | The Chainsmokers | chainsmokers | don't let me down
2018 | Marshmello | | happier
2018 | Marshmello | | friends
2015 | Major Lazer | | lean on
2011 | Skrillex | | bangarang
2013 | OneRepublic | one republic | counting stars
2007 | OneRepublic | one republic | apologize
2024 | Benson Boone | | beautiful things
2023 | Teddy Swims | | lose control
2022 | Lizzo | | about damn time
2011 | Selena Gomez | | love you like a love song
2013 | Selena Gomez | | come and get it
2017 | Demi Lovato | | sorry not sorry
2015 | Fifth Harmony | | worth it
2017 | Camila Cabello | | havana
2017 | Charlie Puth | | attention
2016 | Charlie Puth | | we don't talk anymore
2017 | Khalid | | young dumb & broke
2022 | SZA | | kill bill
2019 | Dua Saleh | | sugar mama
2023 | Tyla | | water
2013 | John Legend | | all of me
2002 | Norah Jones | | don't know why
1961 | Ray Charles | | hit the road jack
1967 | Louis Armstrong | | what a wonderful world
1969 | Frank Sinatra | | my way
1980 | Frank Sinatra | | new york, new york
1965 | James Brown | | i got you
1968 | Marvin Gaye | | i heard it through the grapevine
1973 | Marvin Gaye | | let's get it on
1980 | Diana Ross | | upside down
1964 | The Temptations | | my girl
1966 | The Supremes | | you can't hurry love
1961 | Ben E. King | ben e king | stand by me
1974 | Barry White | | you're the first the last my everything
1983 | Lionel Richie | | all night long
1983 | Lionel Richie | | hello
1979 | Sister Sledge | | we are family
1982 | The Weather Girls | weather girls | it's raining men
1975 | KC and the Sunshine Band | kc & the sunshine band | that's the way
1995 | Diana King | | shy guy
1980 | Irene Cara | | fame
1988 | Bobby McFerrin | | don't worry be happy
1981 | Tom Tom Club | | genius of love
1978 | Blondie | | heart of glass
1980 | Blondie | | call me
1997 | Natalie Imbruglia | | torn
1997 | Hanson | | mmmbop
2001 | Hoku | | perfect day
1999 | TLC | | no scrubs
2000 | *NSYNC | nsync, n sync | bye bye bye
1996 | Toni Braxton | | un-break my heart
1991 | Crystal Waters | | gypsy woman
1993 | Robin S | | show me love
1990 | C+C Music Factory | c c music factory | gonna make you sweat
1990 | Deee-Lite | deee lite | groove is in the heart
2011 | Nicole Scherzinger | | don't hold your breath
2005 | The Pussycat Dolls | pussycat dolls | don't cha
2012 | Icona Pop | | i love it
2010 | Foster the People | | pumped up kicks
2007 | MGMT | | kids
2011 | Capital Cities | | safe and sound
2013 | American Authors | | best day of my life
2009 | Owl City | | fireflies
2009 | Train | | hey, soul sister
2008 | Jason Mraz | | i'm yours
2005 | Daniel Powter | | bad day
2006 | Jack Johnson | | upside down
2017 | Portugal. The Man | portugal the man | feel it still`,
  },
  {
    theme: "pop",
    origin: "world",
    list: `1979 | ABBA | | gimme! gimme! gimme!
1975 | ABBA | | mamma mia
1976 | ABBA | | money, money, money
2020 | The Weeknd | | save your tears
2016 | The Weeknd | | starboy
2015 | The Weeknd | | can't feel my face
2001 | Shakira | | whenever, wherever
2010 | Shakira | | waka waka
1999 | Vengaboys | | we're going to ibiza
2019 | Dua Lipa | | don't start now
2017 | Dua Lipa | | new rules
2018 | Dua Lipa | | one kiss
2012 | Rihanna | | diamonds
2007 | Rihanna | | don't stop the music
2011 | Rihanna | | we found love
2016 | Rihanna | | work
2011 | Adele | | someone like you
2015 | Adele | | hello
2021 | Adele | | easy on me
2017 | Ed Sheeran | | perfect
2014 | Ed Sheeran | | thinking out loud
2021 | Ed Sheeran | | bad habits
1998 | Spice Girls | | stop
1976 | Boney M. | boney m | daddy cool
1977 | Boney M. | boney m | ma baker
1978 | Boney M. | boney m | rivers of babylon
1984 | Wham! | wham | last christmas
1984 | George Michael | | careless whisper
1987 | George Michael | | faith
2011 | Avicii | | levels
2013 | Avicii | | hey brother
2014 | Avicii | | the nights
2023 | Kylie Minogue | | padam padam
1987 | Kylie Minogue | | the loco-motion
1985 | Modern Talking | | cheri, cheri lady
1986 | Modern Talking | | brother louie
2015 | Justin Bieber | | sorry
2015 | Justin Bieber | | love yourself
2021 | Justin Bieber | | peaches
2016 | Sia | | cheap thrills
2016 | Sia | | unstoppable
2006 | Amy Winehouse | | rehab
2007 | Amy Winehouse | | valerie
1972 | Elton John | | rocket man
1970 | Elton John | | your song
1971 | Elton John | | tiny dancer
1993 | Pet Shop Boys | | go west
1985 | Pet Shop Boys | | west end girls
2021 | BTS | | butter
2020 | BLACKPINK | black pink | how you like that
2019 | BLACKPINK | black pink | kill this love
2019 | Harry Styles | | watermelon sugar
2011 | One Direction | | what makes you beautiful
2013 | One Direction | | story of my life
1978 | Bob Marley | | is this love
1974 | Bob Marley | | no woman no cry
1977 | Bob Marley | | three little birds
1997 | Robbie Williams | | angels
2000 | Robbie Williams | | rock dj
2000 | Robbie Williams | | supreme
2005 | Magic System | | bouger bouger
2014 | Magic System | | magic in the air
1997 | Gala | | come into my life
1983 | Bonnie Tyler | | total eclipse of the heart
1984 | Bonnie Tyler | | holding out for a hero
1981 | Phil Collins | | in the air tonight
1989 | Phil Collins | | another day in paradise
1982 | Duran Duran | | hungry like the wolf
1981 | Duran Duran | | girls on film
1983 | Spandau Ballet | | gold
1983 | Spandau Ballet | | true
1984 | Tears for Fears | | shout
1985 | Tears for Fears | | everybody wants to rule the world
1981 | Soft Cell | | tainted love
1981 | The Human League | human league | don't you want me
1983 | Culture Club | | karma chameleon
1984 | Bronski Beat | | smalltown boy
1986 | Bananarama | | venus
1983 | Frankie Goes to Hollywood | | relax
1984 | Dead or Alive | | you spin me round
1977 | Bee Gees | | night fever
1977 | Bee Gees | | how deep is your love
1981 | Kim Wilde | | kids in america
1988 | Kim Wilde | | you came
1986 | Samantha Fox | | touch me
1987 | Sabrina | | boys
1983 | Nena | | 99 luftballons
1984 | Alphaville | | big in japan
1984 | Alphaville | | forever young
1985 | Falco | | rock me amadeus
1984 | Laura Branigan | | self control
1982 | Laura Branigan | | gloria
1985 | Baltimora | | tarzan boy
1984 | Opus | | live is life
1985 | Sandra | | maria magdalena
1985 | Kate Bush | | running up that hill
1990 | Sinéad O'Connor | sinead o connor | nothing compares 2 u
1988 | Enya | | orinoco flow
2000 | Enya | | only time
1990 | Enigma | | sadeness
1994 | Seal | | kiss from a rose
1984 | Sade | | smooth operator
1991 | Simply Red | | something got me started
2000 | Dido | | thank you
2000 | Craig David | | 7 days
2005 | James Blunt | | you're beautiful
2007 | James Blunt | | 1973
2007 | Mika | | relax, take it easy
2007 | Mika | | grace kelly
2011 | Mika | | elle me dit
2008 | Duffy | | mercy
2007 | Leona Lewis | | bleeding love
2006 | Lily Allen | | smile
2009 | Lily Allen | | fuck you
2004 | Natasha Bedingfield | | unwritten
2001 | Geri Halliwell | | it's raining men
2001 | Sophie Ellis-Bextor | sophie ellis bextor | murder on the dancefloor
2002 | t.A.T.u. | tatu, t a t u | all the things she said
2010 | Alexandra Stan | | mr. saxobeat
2008 | Inna | | hot
2009 | Edward Maya | | stereo love
2010 | Mohombi | | bumpy ride
2010 | Taio Cruz | | dynamite
2015 | Ellie Goulding | | love me like you do
2013 | Ellie Goulding | | burn
2014 | Calvin Harris | | summer
2011 | Calvin Harris | | feel so close
2015 | Jess Glynne | | hold my hand
2014 | Clean Bandit | | rather be
2017 | Clean Bandit | | symphony
2014 | Sam Smith | | stay with me
2022 | Sam Smith | | unholy
2018 | Lewis Capaldi | | someone you loved
2016 | Rag'n'Bone Man | rag n bone man | human
2011 | Jessie J | | price tag
2014 | Jessie J | | bang bang
2012 | Passenger | | let her go
2013 | Hozier | | take me to church
2013 | Milky Chance | | stolen dance
2015 | Alan Walker | | faded
2014 | Kygo | | firestone
2017 | Kygo | | it ain't me
2015 | Zara Larsson | | lush life
2010 | Robyn | | dancing on my own
1988 | Roxette | | the look
1988 | Roxette | | listen to your heart
1992 | Ace of Base | | all that she wants
1993 | Ace of Base | | the sign
1992 | Dr. Alban | dr alban | it's my life
1994 | Rednex | | cotton eye joe
2006 | Basshunter | | boten anna
2012 | Swedish House Mafia | | don't you worry child
2010 | Swedish House Mafia | | one
2012 | Loreen | | euphoria
2023 | Loreen | | tattoo
2023 | Käärijä | kaarija | cha cha cha
1994 | Scatman John | | scatman
1993 | 2 Unlimited | | no limit
1993 | Culture Beat | | mr. vain
1995 | La Bouche | | be my lover
1993 | Real McCoy | | another night
1995 | Captain Jack | | captain jack
1998 | Scooter | | how much is the fish
1999 | Darude | | sandstorm
1998 | ATB | | 9 pm
1998 | Alice Deejay | | better off alone
1995 | Robert Miles | | children
1995 | Faithless | | insomnia
1996 | The Prodigy | prodigy | firestarter
1996 | The Prodigy | prodigy | breathe
1998 | Fatboy Slim | | praise you
1998 | Fatboy Slim | | the rockafeller skank
2004 | The Chemical Brothers | chemical brothers | galvanize
1999 | The Chemical Brothers | chemical brothers | hey boy hey girl
1999 | Moby | | natural blues
1999 | Moby | | porcelain
1998 | Massive Attack | | teardrop
1994 | Portishead | | glory box
1998 | Morcheeba | | rome wasn't built in a day
2002 | Benny Benassi | | satisfaction
2004 | Eric Prydz | | call on me
1999 | Bomfunk MC's | bomfunk mcs | freestyler
2005 | Crazy Frog | | axel f
2020 | Tiësto | tiesto | the business
2013 | Martin Garrix | | animals
2016 | Martin Garrix | | in the name of love
2022 | Fred again.. | fred again | delilah
2020 | Purple Disco Machine | | hypnotized
2019 | Meduza | | piece of your heart
2020 | Joel Corry | | head & heart
2012 | Tom Odell | | another love
2022 | Rema | | calm down
2019 | CKay | | love nwantiti
2022 | Burna Boy | | last last
2020 | Wizkid | | essence
2019 | Master KG | | jerusalema
1994 | Youssou N'Dour | youssou n dour | 7 seconds
1996 | Khaled | cheb khaled | aïcha
1992 | Khaled | cheb khaled | didi
2012 | Khaled | cheb khaled | c'est la vie
1997 | Rachid Taha | | ya rayah
1997 | Faudel | | tellement je t'aime
2001 | Manu Chao | | me gustas tu
1998 | Manu Chao | | bongo bong
1998 | Manu Chao | | clandestino
1987 | Gipsy Kings | | bamboleo
1987 | Gipsy Kings | | djobi djoba
2004 | Juanes | | la camisa negra
2014 | Enrique Iglesias | | bailando
2001 | Enrique Iglesias | | hero
2016 | Alvaro Soler | | sofia
2017 | J Balvin | | mi gente
2024 | Karol G | | si antes te hubiera conocido
2020 | Bad Bunny | | dakiti
2025 | Bad Bunny | | dtmf
2011 | Michel Teló | michel telo | ai se eu te pego
2010 | Don Omar | | danza kuduro
2010 | Lucenzo | | vem dançar kuduro
2022 | Rosalía | rosalia | despechá
2018 | Rosalía | rosalia | malamente
1997 | Buena Vista Social Club | | chan chan
1998 | Celia Cruz | | la vida es un carnaval
 | Compay Segundo | | guantanamera
1992 | Inner Circle | | sweat
1994 | Ini Kamoze | | here comes the hotstepper
2000 | Shaggy | | it wasn't me
1995 | Shaggy | | boombastic
1983 | Jimmy Cliff | | reggae night
1983 | UB40 | | red red wine
1988 | Eddy Grant | | gimme hope jo'anna
2003 | Kevin Lyttle | | turn me on
2004 | Rupee | | tempted to touch
1983 | Matthew Wilder | | break my stride
1981 | Men at Work | | down under
1986 | Crowded House | | don't dream it's over
1997 | Savage Garden | | truly madly deeply
1995 | Peter Andre | | mysterious girl
1997 | Tina Arena | | aller plus haut
2018 | TWICE | | what is love
2023 | NewJeans | new jeans | super shy
2020 | Stray Kids | | god's menu
2024 | aespa | | supernova
2022 | LE SSERAFIM | | antifragile
2023 | FIFTY FIFTY | | cupid
2025 | JENNIE | | like jennie
2021 | LISA | | money`,
  },
  {
    theme: "pop",
    origin: "jp",
    list: `2021 | YOASOBI | | 怪物
2022 | Ado | | new genesis
2012 | LiSA | | crossing field
2015 | Aimer | | brave shine
2017 | Eve | | dramaturgy
2018 | Kenshi Yonezu | | lemon
2016 | RADWIMPS | | 前前前世
2019 | Official HIGE DANdism | higedan | pretender
2008 | Hatsune Miku | miku | world is mine
2020 | Vaundy | | 怪獣の花唄
2002 | Utada Hikaru | hikaru utada | simple and clean`,
  },
  {
    theme: "rock",
    origin: "fr",
    list: `2002 | Indochine | | j'ai demandé à la lune
1985 | Indochine | | trois nuits par semaine
2017 | Indochine | | la vie est belle
1982 | Téléphone | telephone | ça c'est vraiment toi
1982 | Téléphone | telephone | cendrillon
1984 | Téléphone | telephone | new york avec toi
2000 | Louise Attaque | | ton invitation
2001 | Noir Désir | noir desir | le vent nous portera
1997 | Noir Désir | noir desir | l'homme pressé
2003 | Kyo | | le chemin
2014 | Kyo | | le graal
1998 | Matmatah | | emma
1998 | Matmatah | | l'apologie
1988 | Niagara | | soleil d'hiver
1986 | Niagara | | l'amour à la plage
1986 | Les Rita Mitsouko | rita mitsouko | c'est comme ça
1986 | Les Rita Mitsouko | rita mitsouko | andy
2005 | Mickey 3D | | matador
1980 | Alain Bashung | bashung | gaby oh gaby
1991 | Alain Bashung | bashung | osez joséphine
1998 | Alain Bashung | bashung | la nuit je mens
1979 | Jacques Higelin | higelin | champagne
1978 | Hubert-Félix Thiéfaine | thiefaine | la fille du coupeur de joints
1985 | Bérurier Noir | berurier noir | salut à toi
 | Ludwig von 88 | | louison bobet for ever
 | Têtes Raides | les tetes raides | ginette
2001 | La Rue Ketanou | | les cigales
 | Les Ogres de Barback | | rue de paname
2007 | Les Fatals Picards | | l'amour à la française
2004 | Les Cowboys Fringants | cowboys fringants | les étoiles filantes
2003 | Tryo | | désolé pour hier soir
2004 | Sinsemilia | | tout le bonheur du monde
1998 | Pierpoljak | | je sais pas jouer
1993 | Billy Ze Kick | | mangez-moi ! mangez-moi !
2009 | Eiffel | | à tout moment la rue
1999 | Saez | damien saez | jeune et con
2003 | Pleymo | | new wave
2006 | Naast | | mauvais garçon
2007 | Plastiscines | | loser
2004 | Superbus | | radio song
2006 | Superbus | | lola
2002 | Archive | | again
2011 | Shaka Ponk | | let's bang
2002 | Carla Bruni | | quelqu'un m'a dit
1997 | Dolly | | je n'veux pas rester sage
1999 | Lofofora | | les gens
2021 | Feu! Chatterton | feu chatterton | monde nouveau
1991 | Les Négresses Vertes | | voilà l'été
1977 | Marie et les Garçons | | rien à dire
1978 | Starshooter | | betsy party
1978 | Bijou | | rock à la radio
1990 | Gérald de Palmas | de palmas | sur la route
2000 | Gérald de Palmas | de palmas | j'en rêve encore
1989 | Jean-Louis Aubert | aubert | voilà c'est fini
2005 | Raphael | | et dans 150 ans
2009 | Phoenix | | 1901
2012 | Skip the Use | | ghost
1991 | Stephan Eicher | | déjeuner en paix
1984 | Étienne Daho | daho | week-end à rome
1985 | Étienne Daho | daho | tombé pour la france`,
  },
  {
    theme: "rock",
    origin: "us",
    list: `1991 | Nirvana | | come as you are
1991 | Nirvana | | lithium
1978 | Toto | | hold the line
1982 | Toto | | rosanna
1987 | Guns N' Roses | guns n roses | welcome to the jungle
1991 | Guns N' Roses | guns n roses | november rain
1987 | Guns N' Roses | guns n roses | paradise city
1991 | Metallica | | nothing else matters
1986 | Metallica | | master of puppets
1988 | Metallica | | one
2003 | Linkin Park | | numb
2007 | Linkin Park | | what i've done
2024 | Linkin Park | | the emptiness machine
2004 | Green Day | | boulevard of broken dreams
1994 | Green Day | | basket case
1991 | Red Hot Chili Peppers | rhcp | under the bridge
2002 | Red Hot Chili Peppers | rhcp | can't stop
1999 | Red Hot Chili Peppers | rhcp | otherside
2000 | Bon Jovi | | it's my life
1986 | Bon Jovi | | you give love a bad name
1971 | The Doors | doors | riders on the storm
1967 | The Doors | doors | break on through
1973 | Aerosmith | | dream on
1975 | Aerosmith | | walk this way
1996 | Rage Against the Machine | ratm | bulls on parade
2001 | The White Stripes | white stripes | fell in love with a girl
1999 | blink-182 | blink 182 | what's my age again
2003 | blink-182 | blink 182 | i miss you
2003 | Evanescence | | my immortal
2007 | Foo Fighters | | the pretender
2005 | Foo Fighters | | best of you
2004 | The Killers | killers | somebody told me
2001 | System of a Down | soad | toxicity
2001 | System of a Down | soad | aerials
1998 | The Offspring | offspring | why don't you get a job
1994 | The Offspring | offspring | self esteem
1966 | The Beach Boys | beach boys | good vibrations
1966 | The Beach Boys | beach boys | wouldn't it be nice
1971 | Creedence Clearwater Revival | ccr, creedence | have you ever seen the rain
1969 | Creedence Clearwater Revival | ccr, creedence | bad moon rising
2012 | Imagine Dragons | | radioactive
2017 | Imagine Dragons | | thunder
1991 | R.E.M. | rem, r e m | shiny happy people
2016 | Twenty One Pilots | 21 pilots | heathens
2015 | Twenty One Pilots | 21 pilots | ride
1957 | Elvis Presley | elvis | jailhouse rock
1969 | Elvis Presley | elvis | suspicious minds
1956 | Elvis Presley | elvis | hound dog
1958 | Chuck Berry | | johnny b. goode
1955 | Little Richard | | tutti frutti
1957 | Jerry Lee Lewis | | great balls of fire
1957 | Buddy Holly | | peggy sue
1954 | Bill Haley | | rock around the clock
1967 | Jimi Hendrix | | purple haze
1966 | Jimi Hendrix | | hey joe
1968 | Janis Joplin | | piece of my heart
1965 | Bob Dylan | | like a rolling stone
1963 | Bob Dylan | | blowin' in the wind
1964 | Simon & Garfunkel | simon and garfunkel | the sound of silence
1968 | Simon & Garfunkel | simon and garfunkel | mrs. robinson
2002 | Johnny Cash | | hurt
1963 | Johnny Cash | | ring of fire
1984 | Bruce Springsteen | | born in the u.s.a.
1984 | Bruce Springsteen | | dancing in the dark
1993 | Bruce Springsteen | | streets of philadelphia
1989 | Tom Petty | | free fallin'
1977 | Talking Heads | | psycho killer
1976 | Ramones | the ramones | blitzkrieg bop
1969 | The Stooges | stooges, iggy pop | i wanna be your dog
1988 | Pixies | the pixies | where is my mind
1991 | Pearl Jam | | alive
1991 | Pearl Jam | | jeremy
1994 | Soundgarden | | black hole sun
1990 | Alice in Chains | | man in the box
1994 | Stone Temple Pilots | | interstate love song
1995 | The Smashing Pumpkins | smashing pumpkins | 1979
1995 | The Smashing Pumpkins | smashing pumpkins | bullet with butterfly wings
1998 | Korn | | freak on a leash
2000 | Limp Bizkit | | rollin'
2004 | Slipknot | | duality
1999 | Slipknot | | wait and bleed
1996 | Marilyn Manson | | the beautiful people
2000 | Papa Roach | | last resort
2001 | P.O.D. | pod, p o d | youth of the nation
2000 | Disturbed | | down with the sickness
2010 | Avenged Sevenfold | | nightmare
2007 | Paramore | | misery business
2008 | Paramore | | decode
2005 | Fall Out Boy | | sugar, we're goin down
2014 | Fall Out Boy | | centuries
2006 | My Chemical Romance | | welcome to the black parade
2005 | Panic! at the Disco | panic at the disco | i write sins not tragedies
2018 | Panic! at the Disco | panic at the disco | high hopes
2001 | Sum 41 | | fat lip
2001 | Sum 41 | | in too deep
2004 | Simple Plan | | welcome to my life
2002 | Good Charlotte | | lifestyles of the rich
2004 | Bowling for Soup | | 1985
2000 | Wheatus | | teenage dirtbag
1994 | Weezer | | buddy holly
1999 | Smash Mouth | | all star
2003 | Hoobastank | | the reason
2002 | 3 Doors Down | | here without you
2001 | The Calling | | wherever you will go
1998 | Goo Goo Dolls | | iris
2002 | Matchbox Twenty | | unwell
1995 | No Doubt | | don't speak
1995 | No Doubt | | just a girl
1993 | 4 Non Blondes | four non blondes | what's up?
1995 | Alanis Morissette | | ironic
1993 | Sheryl Crow | | all i wanna do
1984 | Bryan Adams | | summer of '69
1984 | Foreigner | | i want to know what love is
1976 | Boston | | more than a feeling
1976 | Kansas | | carry on wayward son
1977 | Kansas | | dust in the wind
1985 | Survivor | | burning heart
1984 | REO Speedwagon | | can't fight this feeling
1968 | Steppenwolf | | born to be wild
1989 | Alice Cooper | | poison
1972 | Alice Cooper | | school's out
1989 | Mötley Crüe | motley crue | kickstart my heart
1984 | Twisted Sister | | we're not gonna take it
1992 | Pantera | | walk
1992 | Megadeth | | symphony of destruction
1986 | Slayer | | raining blood
1973 | ZZ Top | | la grange
1983 | ZZ Top | | gimme all your lovin'
1999 | Santana | | smooth
1970 | Santana | | black magic woman
1977 | Fleetwood Mac | | dreams
1976 | Fleetwood Mac | | go your own way
1989 | The B-52's | b 52s | love shack
1986 | The Bangles | bangles | walk like an egyptian
1988 | The Bangles | bangles | eternal flame
1979 | The Knack | knack | my sharona
2001 | The Strokes | strokes | last nite
2003 | The Strokes | strokes | reptilia
2008 | Kings of Leon | | use somebody
2008 | Kings of Leon | | sex on fire
2011 | The Black Keys | black keys | lonely boy
2011 | The Black Keys | black keys | gold on the ceiling
2002 | Queens of the Stone Age | qotsa | no one knows
2002 | Audioslave | | like a stone
2003 | Jet | | are you gonna be my girl
2012 | The Lumineers | lumineers | ho hey
1998 | Lenny Kravitz | | fly away
1993 | Lenny Kravitz | | are you gonna go my way
2000 | Lenny Kravitz | | again
2001 | Tenacious D | | tribute`,
  },
  {
    theme: "rock",
    origin: "world",
    list: `1977 | Queen | | we will rock you
1978 | Queen | | don't stop me now
1977 | Queen | | we are the champions
1980 | Queen | | another one bites the dust
1984 | Queen | | i want to break free
2000 | Coldplay | | yellow
2002 | Coldplay | | the scientist
2002 | Coldplay | | clocks
2011 | Coldplay | | paradise
1965 | The Beatles | beatles | yesterday
1968 | The Beatles | beatles | hey jude
1970 | The Beatles | beatles | let it be
1969 | The Beatles | beatles | come together
1963 | The Beatles | beatles | twist and shout
1966 | The Beatles | beatles | yellow submarine
1966 | The Rolling Stones | rolling stones | paint it black
1981 | The Rolling Stones | rolling stones | start me up
1973 | The Rolling Stones | rolling stones | angie
1968 | The Rolling Stones | rolling stones | sympathy for the devil
1975 | Pink Floyd | | wish you were here
1973 | Pink Floyd | | money
1979 | Pink Floyd | | comfortably numb
1980 | AC/DC | acdc, ac dc | back in black
1990 | AC/DC | acdc, ac dc | thunderstruck
1975 | AC/DC | acdc, ac dc | t.n.t.
1983 | U2 | | sunday bloody sunday
2000 | U2 | | beautiful day
1991 | U2 | | one
1995 | Oasis | | don't look back in anger
1994 | Oasis | | live forever
2001 | Muse | | plug in baby
2006 | Muse | | supermassive black hole
2006 | Muse | | starlight
1997 | Radiohead | | karma police
1997 | Radiohead | | no surprises
2005 | Arctic Monkeys | | i bet you look good on the dancefloor
2007 | Arctic Monkeys | | 505
2013 | Arctic Monkeys | | why'd you only call me when you're high?
1984 | Scorpions | | still loving you
1984 | Scorpions | | rock you like a hurricane
1978 | The Police | police | roxanne
1979 | The Police | police | message in a bottle
1987 | Sting | | englishman in new york
1985 | Dire Straits | | money for nothing
1985 | Dire Straits | | walk of life
1972 | Deep Purple | | highway star
1970 | Deep Purple | | child in time
1971 | Led Zeppelin | | stairway to heaven
1970 | Led Zeppelin | | immigrant song
1975 | Led Zeppelin | | kashmir
1993 | The Cranberries | cranberries | linger
1992 | The Cranberries | cranberries | dreams
1970 | Black Sabbath | | iron man
1970 | Black Sabbath | | war pigs
1980 | Ozzy Osbourne | | crazy train
1979 | The Clash | clash | london calling
1982 | The Clash | clash | rock the casbah
1994 | Blur | | girls & boys
1989 | Depeche Mode | | personal jesus
1981 | Depeche Mode | | just can't get enough
1992 | The Cure | cure | friday i'm in love
1987 | The Cure | cure | just like heaven
1980 | The Cure | cure | a forest
2001 | Rammstein | | sonne
2001 | Rammstein | | ich will
2019 | Rammstein | | deutschland
2021 | Måneskin | maneskin | i wanna be your slave
2021 | Måneskin | maneskin | zitti e buoni
2001 | Gorillaz | | clint eastwood
2010 | Gorillaz | | on melancholy hill
1979 | Supertramp | | the logical song
1979 | Supertramp | | goodbye stranger
1992 | Iron Maiden | | fear of the dark
1982 | Iron Maiden | | the number of the beast
1982 | Iron Maiden | | run to the hills
1977 | David Bowie | bowie | heroes
1969 | David Bowie | bowie | space oddity
1983 | David Bowie | bowie | let's dance
1971 | David Bowie | bowie | life on mars
1971 | The Who | | baba o'riley
1965 | The Who | | my generation
1964 | The Kinks | kinks | you really got me
1964 | The Animals | animals | the house of the rising sun
1967 | Cream | | sunshine of your love
1967 | Procol Harum | | a whiter shade of pale
1968 | The Zombies | | time of the season
1991 | Genesis | | i can't dance
1983 | Genesis | | mama
1986 | Peter Gabriel | | sledgehammer
1986 | Status Quo | | in the army now
1977 | Status Quo | | rockin' all over the world
1983 | Billy Idol | | rebel yell
1982 | Billy Idol | | white wedding
1977 | Sex Pistols | | god save the queen
1976 | Sex Pistols | | anarchy in the u.k.
1980 | Joy Division | | love will tear us apart
1983 | New Order | | blue monday
1986 | The Smiths | smiths | there is a light that never goes out
1985 | Simple Minds | | don't you
1987 | Def Leppard | | pour some sugar on me
1987 | Whitesnake | | here i go again
1980 | Motörhead | motorhead | ace of spades
1980 | Judas Priest | | breaking the law
1995 | Pulp | | common people
1996 | Suede | | beautiful ones
1998 | Placebo | | every you every me
2003 | Placebo | | the bitter end
1995 | Garbage | | only happy when it rains
1996 | Skunk Anansie | | hedonism
2009 | Kasabian | | fire
2004 | Keane | | somewhere only we know
2006 | Snow Patrol | | chasing cars
2001 | Travis | | sing
2005 | Stereophonics | | dakota
2006 | The Fratellis | fratellis | chelsea dagger
2005 | Bloc Party | | banquet
2008 | Florence + the Machine | florence and the machine | dog days are over
2009 | Mumford & Sons | mumford and sons | little lion man
2009 | The xx | the xx | intro
2020 | Glass Animals | | heat waves
2013 | Bastille | | pompeii
2005 | Franz Ferdinand | | do you want to
2002 | Avril Lavigne | | complicated
2002 | Avril Lavigne | | sk8er boi
2007 | Avril Lavigne | | girlfriend
2004 | Arcade Fire | | wake up
2006 | Billy Talent | | red flag
2006 | Three Days Grace | | animal i have become
1968 | Steppenwolf | | magic carpet ride
1972 | Neil Young | | heart of gold
1987 | INXS | | need you tonight
1987 | Midnight Oil | | beds are burning
2007 | Tokio Hotel | | monsoon
2005 | Tokio Hotel | | durch den monsun
2000 | Within Temptation | | ice queen
2004 | Nightwish | | nemo
2003 | The Rasmus | rasmus | in the shadows
1999 | HIM | | join me in death
2006 | Lordi | | hard rock hallelujah
2008 | Volbeat | | still counting
2019 | Ghost | | mary on a cross
2016 | Ghost | | square hammer
2000 | The Hives | hives | hate to say i told you so
2019 | Sabaton | | bismarck
1996 | Sepultura | | roots bloody roots
1971 | Focus | | hocus pocus
1969 | Shocking Blue | | venus
1999 | dEUS | | instant street
2012 | Triggerfinger | | i follow rivers
2010 | Puggy | | when you know
2013 | Girls in Hawaii | | misses`,
  },
  {
    theme: "rap",
    origin: "fr",
    list: `2017 | Orelsan | | basique
2021 | Orelsan | | jour meilleur
2011 | Orelsan | | la terre est ronde
1997 | IAM | | demain c'est loin
1997 | IAM | | petit frère
1997 | IAM | | nés sous la même étoile
1998 | Suprême NTM | ntm | laisse pas traîner ton fils
1995 | Suprême NTM | ntm | la fièvre
1991 | MC Solaar | solaar | caroline
1993 | MC Solaar | solaar | nouveau western
2001 | MC Solaar | solaar | solaar pleure
2015 | Booba | | 92i veyron
2015 | Booba | | mové lang
2006 | Booba | | boulbi
2020 | Jul | | bande organisée
2016 | Jul | | on m'appelle l'ovni
2015 | Jul | | wesh alors
2019 | Nekfeu | | tricheur
2015 | Nekfeu | | ma dope
2016 | PNL | | naha
2016 | PNL | | da
2015 | PNL | | le monde ou rien
2019 | Ninho | | la vie qu'on mène
2019 | Ninho | | goutte d'eau
2018 | Soprano | | à la vie à l'amour
2014 | Soprano | | clown
2016 | Soprano | | en feu
2010 | Sexion d'Assaut | sexion d assaut | désolé
2012 | Sexion d'Assaut | sexion d assaut | ma direction
2014 | Black M | | mme pavoshko
2018 | Bigflo & Oli | bigflo et oli | plus tard
2018 | Bigflo & Oli | bigflo et oli | demain
2007 | Diam's | diams | jeune demoiselle
2003 | Diam's | diams | dj
2009 | Diam's | diams | si c'était le dernier
2002 | 113 | | au summum
2015 | Vald | | bonjour
2019 | Niska | | du lundi au lundi
2004 | Rohff | | la puissance
2018 | Lomepal | | 1000°c
1998 | Fonky Family | | sans rémission
2013 | Kaaris | | zoo
2017 | Damso | | macarena
2015 | Lacrim | | traîtres
2017 | Lacrim | | colonel carrillo
2009 | La Fouine | | du ferme
2011 | La Fouine | | papa
2006 | Sinik | | une époque formidable
2000 | Disiz | disiz la peste | j'pète les plombs
1996 | Doc Gynéco | doc gyneco | vanessa
1996 | Doc Gynéco | doc gyneco | dans ma rue
 | Psy 4 de la Rime | | te quiero
 | Psy 4 de la Rime | | visage de la honte
1999 | Saïan Supa Crew | saian supa crew | angela
2000 | Yannick | | ces soirées-là
1998 | Matt Houston | | r&b 2 rue
2004 | K-Maro | k maro | femme like u
2006 | Singuila | | rossignol
2003 | Willy Denzey | | le mur du son
1996 | Stomy Bugsy | | mon papa à moi est un gangster
1995 | Ministère A.M.E.R. | ministere amer | sacrifice de poulets
1991 | Les Inconnus | | auteuil neuilly passy
2006 | Fatal Bazooka | | fous ta cagoule
2007 | Fatal Bazooka | | j'aime trop ton boule
2007 | Fatal Bazooka | | mauvaise foi nocturne
2008 | Sefyu | | molotov 4
2011 | Youssoupha | | dreamin'
2012 | Youssoupha | | on se connaît
2008 | Médine | medine | don't panik
1998 | Oxmo Puccino | | l'enfant seul
2000 | Lunatic | | pas l'temps pour les regrets
 | Lord Kossity | | morenas
2003 | Mafia K'1 Fry | mafia k 1 fry | pour ceux
 | Hocus Pocus | | j'attends
 | Caballero & JeanJass | caballero et jeanjass | sur mon nom
2016 | Josman | | dans le vide
2020 | Laylow | | megatron
2020 | Freeze Corleone | | freeze raël
2018 | Dinos | | placebo
2020 | PLK | | un peu de haine
2020 | PLK | | pilote
2020 | Hatik | | angela
2017 | Moha La Squale | | bienvenue à la banane
2019 | RK | | euros
2018 | Rim'K | rim k | air max
2021 | Alonzo | | tout va bien
 | Alonzo | | la vie qu'on mène
2015 | MHD | | afro trap, pt. 3
2016 | MHD | | afro trap, pt. 7
2018 | Lartiste | | mafiosa
2018 | Dosseh | | habitué
2020 | Maes | | distant
2022 | SDM | | bolide allemand
2023 | Werenoi | | laboratoire
2022 | Favé | fave | urus
2021 | Ziak | | akimbo
2021 | Timal | | filtré
2019 | Zola | | extasy
2019 | Luidji | | système
2018 | Columbine | | enfants terribles
2017 | Roméo Elvis | romeo elvis | drôle de question
2019 | Roméo Elvis | romeo elvis | malade
2017 | Therapie Taxi | therapie taxi | hit sale
2017 | Chilla | | si j'étais un homme
2016 | Shay | | pmw
2024 | Theodora | | kongolese sous bbl
2006 | Keny Arkana | | la rage
2016 | Lorenzo | | freestyle du sale
2011 | Colonel Reyel | | celui
2011 | Colonel Reyel | | aurélie
 | La Harissa | | saudade
 | Reciprok | | libres comme l'air
1998 | Tribal Jam | | remémore-toi
1998 | Busta Flex | | j'fais mon job à plein temps
2000 | Assassin | | touche d'espoir
1999 | Faf Larage | | c'est dans la boîte
2000 | Bouga | | belsunce breakdown
1999 | Freeman | | bladi
1998 | Bisso Na Bisso | | bisso na bisso`,
  },
  {
    theme: "rap",
    origin: "us",
    list: `2002 | Eminem | | without me
2000 | Eminem | | stan
2010 | Eminem | | love the way you lie
2004 | Eminem | | mockingbird
1993 | Snoop Dogg | | gin and juice
2002 | Snoop Dogg | | beautiful
2005 | 50 Cent | | candy shop
2003 | 50 Cent | | p.i.m.p.
2005 | 50 Cent | | just a lil bit
1999 | Dr. Dre | dr dre | the next episode
1999 | Dr. Dre | dr dre | forgot about dre
1998 | 2Pac | tupac | changes
1996 | 2Pac | tupac | hit 'em up
1994 | The Notorious B.I.G. | notorious big, biggie | juicy
1994 | The Notorious B.I.G. | notorious big, biggie | big poppa
2005 | Kanye West | ye | gold digger
2008 | Kanye West | ye | heartless
2010 | Kanye West | ye | power
2003 | JAY-Z | jay z | 99 problems
2024 | Kendrick Lamar | | not like us
2012 | Kendrick Lamar | | swimming pools
2024 | Kendrick Lamar | | luther
2018 | Travis Scott | | sicko mode
2023 | Travis Scott | | fe!n
2021 | Lil Nas X | | industry baby
2021 | Lil Nas X | | montero
2000 | Cypress Hill | | (rock) superstar
2000 | Outkast | | ms. jackson
1996 | Fugees | the fugees | ready or not
2012 | Nicki Minaj | | starships
2011 | Macklemore | | can't hold us
2016 | Post Malone | | congratulations
2019 | Post Malone | | circles
2002 | Missy Elliott | | work it
2012 | Flo Rida | | whistle
2011 | Flo Rida | | good feeling
1994 | Beastie Boys | | sabotage
1986 | Beastie Boys | | (you gotta) fight for your right
2011 | Wiz Khalifa | | young, wild & free
2023 | Doja Cat | | paint the town red
2021 | Doja Cat | | woman
2018 | Cardi B | | i like it
1997 | Will Smith | | gettin' jiggy wit it
1997 | Will Smith | | miami
1982 | Grandmaster Flash | | the message
1986 | Run-DMC | run dmc | it's tricky
1989 | Public Enemy | | fight the power
1988 | N.W.A. | nwa, n w a | straight outta compton
1992 | Ice Cube | | it was a good day
1992 | Naughty By Nature | | hip hop hooray
1993 | Wu-Tang Clan | wu tang clan | c.r.e.a.m.
2000 | Wu-Tang Clan | wu tang clan | gravel pit
1994 | Nas | | n.y. state of mind
1996 | Nas | | if i ruled the world
1995 | Mobb Deep | | shook ones
1990 | A Tribe Called Quest | | can i kick it?
1989 | De La Soul | | me myself and i
1998 | Lauryn Hill | | doo wop
2002 | DMX | | x gon' give it to ya
1999 | DMX | | party up
2001 | Ja Rule | | always on time
2002 | Nelly | | hot in herre
2002 | Nelly | | dilemma
2001 | Busta Rhymes | | break ya neck
2005 | Busta Rhymes | | touch it
2006 | Ludacris | | money maker
2003 | Ludacris | | stand up
2000 | Xzibit | | x
2002 | Lil Jon | | get low
2004 | Terror Squad | | lean back
2005 | Chamillionaire | | ridin'
2007 | Timbaland | | the way i are
2008 | T.I. | ti, t i | live your life
2007 | T-Pain | t pain | buy u a drank
2008 | Lil Wayne | | lollipop
2008 | Lil Wayne | | a milli
2007 | Soulja Boy | | crank that
2008 | Kid Cudi | | day 'n' nite
2009 | Kid Cudi | | pursuit of happiness
2010 | B.o.B | bob, b o b | airplanes
2014 | J. Cole | j cole | no role modelz
2018 | Mac Miller | | self care
2018 | A$AP Rocky | asap rocky | praise the lord
2017 | Tyler, The Creator | tyler the creator | see you again
2019 | Tyler, The Creator | tyler the creator | earfquake
2017 | Future | | mask off
2016 | Migos | | bad and boujee
2015 | Desiigner | | panda
2014 | Fetty Wap | | trap queen
2018 | XXXTENTACION | xxxtentacion | sad!
2017 | Lil Uzi Vert | | xo tour llif3
2017 | Lil Pump | | gucci gang
2018 | 6ix9ine | 69, tekashi | fefe
2020 | DaBaby | | rockstar
2019 | Roddy Ricch | | the box
2019 | Pop Smoke | | dior
2020 | Megan Thee Stallion | | savage
2022 | Jack Harlow | | first class
2022 | Metro Boomin | | creepin'
2018 | 21 Savage | | a lot
2023 | Gunna | | fukumean
2017 | Playboi Carti | | magnolia
2017 | Logic | | 1-800-273-8255
2015 | G-Eazy | g eazy | me, myself & i
2012 | Baauer | | harlem shake
1991 | Marky Mark | | good vibrations
1992 | Sir Mix-A-Lot | sir mix a lot | baby got back
1989 | Tone-Loc | tone loc | funky cold medina
1987 | Salt-N-Pepa | salt n pepa | push it
1995 | Skee-Lo | skee lo | i wish
2000 | Afroman | | because i got high
1999 | Bloodhound Gang | the bloodhound gang | the bad touch
1988 | Rob Base | | it takes two
2000 | Jurassic 5 | | quality control
2011 | Gym Class Heroes | | stereo hearts
2010 | Far East Movement | | like a g6`,
  },
  {
    theme: "rap",
    origin: "world",
    list: `2016 | Drake | | one dance
2018 | Drake | | god's plan
2018 | Drake | | in my feelings
2017 | Damso | | j'respect r
2018 | Damso | | feu de bois
2023 | Central Cee | | sprinter
2024 | Central Cee | | band4band
2018 | Soolking | | dalida
2022 | Hamza | | fade up
2015 | Skepta | | shutdown
2019 | Stormzy | | vossi bop
2019 | Dave | | location
2021 | Tion Wayne | | body
2009 | K'naan | knaan | wavin' flag
2010 | Die Antwoord | | enter the ninja
2014 | Die Antwoord | | ugly boy
2013 | Fuse ODG | | azonto
2014 | L'Entourage | | soixante quinze
2001 | Starflam | | la sonora
2007 | James Deano | | les blancs ne savent pas danser`,
  },
];
