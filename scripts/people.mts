import type { Origin } from "../backend/src/contract.ts";
import type { ThemeId } from "./themes.mts";

type People = {
  theme: ThemeId;
  origin: Origin;
  /** Les mauvais choix viennent du même groupe. */
  group: string;
  /** Une personne par ligne : Réponse | variantes | page Wikipédia FR si différente */
  list: string;
};

export const people: readonly People[] = [
  {
    theme: "foot",
    origin: "fr",
    group: "foot",
    list: `Zinédine Zidane | zizou
Kylian Mbappé
Antoine Griezmann
Thierry Henry
Didier Deschamps
Karim Benzema
Olivier Giroud
Paul Pogba
N'Golo Kanté
Hugo Lloris
Michel Platini
Éric Cantona
Franck Ribéry
Ousmane Dembélé
Fabien Barthez
Raphaël Varane
Eduardo Camavinga
Aimé Jacquet
Bixente Lizarazu
Lilian Thuram`,
  },
  {
    theme: "foot",
    origin: "world",
    group: "foot",
    list: `Lionel Messi
Cristiano Ronaldo | cr7
Neymar
Ronaldinho
Zlatan Ibrahimović | zlatan
Erling Haaland
David Beckham
Pelé
Diego Maradona
Mohamed Salah
Robert Lewandowski
Luka Modrić
José Mourinho
Pep Guardiola
Lamine Yamal
Jude Bellingham`,
  },
  {
    theme: "sport",
    origin: "fr",
    group: "sportif",
    list: `Teddy Riner
Tony Parker
Antoine Dupont
Victor Wembanyama | wemby
Léon Marchand
Martin Fourcade
Yannick Noah
Sébastien Loeb
Pierre Gasly
Sébastien Chabal
Alain Prost
Gaël Monfils
Jo-Wilfried Tsonga
Kevin Mayer
Rudy Gobert
Félix Lebrun
Philippe Candeloro
Fabien Galthié`,
  },
  {
    theme: "sport",
    origin: "fr",
    group: "sportive",
    list: `Marie-José Pérec
Laure Manaudou
Clarisse Agbégnénou
Amélie Mauresmo
Marion Bartoli
Pauline Ferrand-Prévot
Wendie Renard`,
  },
  {
    theme: "sport",
    origin: "us",
    group: "sportif",
    list: `LeBron James
Mike Tyson
Michael Jordan
Kobe Bryant
Stephen Curry
Shaquille O'Neal | shaq
Tiger Woods
Michael Phelps
Tom Brady
Tony Hawk
Mohamed Ali | muhammad ali, cassius clay
John Cena
Floyd Mayweather | | Floyd Mayweather Jr.`,
  },
  {
    theme: "sport",
    origin: "us",
    group: "sportive",
    list: `Serena Williams
Simone Biles
Venus Williams
Lindsey Vonn
Ronda Rousey`,
  },
  {
    theme: "sport",
    origin: "world",
    group: "sportif",
    list: `Rafael Nadal
Roger Federer
Usain Bolt
Lewis Hamilton
Novak Djokovic
Conor McGregor
Max Verstappen
Michael Schumacher
Fernando Alonso
Charles Leclerc | | Charles Leclerc (pilote automobile)
Carlos Alcaraz
Jannik Sinner
Tadej Pogačar`,
  },
  {
    theme: "sport",
    origin: "world",
    group: "sportive",
    list: `Maria Sharapova
Iga Świątek`,
  },
  {
    theme: "sport",
    origin: "jp",
    group: "sportif",
    list: `Shohei Ohtani
Kei Nishikori`,
  },
  {
    theme: "cinema",
    origin: "fr",
    group: "acteur",
    list: `Omar Sy
Jean Dujardin
Gérard Depardieu
Jean Reno
Vincent Cassel
Louis de Funès
Jean-Paul Belmondo | bebel
Alain Delon
Daniel Auteuil
Christian Clavier
Dany Boon
Kad Merad
Pierre Niney
François Cluzet
Franck Dubosc
Gérard Jugnot
Romain Duris
Guillaume Canet
Gilles Lellouche
Fabrice Luchini
Coluche
Bourvil
Fernandel
François Civil
Thierry Lhermitte
Alain Chabat
Mathieu Kassovitz
Tahar Rahim
Pierre Richard
Jean Rochefort`,
  },
  {
    theme: "cinema",
    origin: "fr",
    group: "actrice",
    list: `Marion Cotillard
Audrey Tautou
Sophie Marceau
Catherine Deneuve
Léa Seydoux
Brigitte Bardot
Eva Green
Juliette Binoche
Isabelle Huppert
Isabelle Adjani
Josiane Balasko
Adèle Exarchopoulos
Virginie Efira
Mélanie Laurent
Camille Cottin
Valérie Lemercier
Karin Viard
Alexandra Lamy
Vanessa Paradis
Leïla Bekhti
Mimie Mathy
Fanny Ardant`,
  },
  {
    theme: "cinema",
    origin: "us",
    group: "acteur",
    list: `Brad Pitt
Leonardo DiCaprio | di caprio
Tom Cruise
Will Smith
Johnny Depp
Dwayne Johnson | the rock
Morgan Freeman
Robert Downey Jr. | downey
Samuel L. Jackson
Arnold Schwarzenegger | schwarzy
Timothée Chalamet
Harrison Ford
Tom Hanks
Robert De Niro
Al Pacino
Denzel Washington
Adam Sandler
Nicolas Cage
George Clooney
Sylvester Stallone
Bruce Willis
Matt Damon
Ben Affleck
Chris Pratt
Chris Evans | | Chris Evans (acteur)
Adam Driver
Zac Efron
Jack Black
Vin Diesel
Danny DeVito
Pedro Pascal
Bryan Cranston
Eddie Murphy
Jason Momoa
Ben Stiller
Owen Wilson
Jack Nicholson
Clint Eastwood
Bruce Lee`,
  },
  {
    theme: "cinema",
    origin: "us",
    group: "actrice",
    list: `Angelina Jolie
Scarlett Johansson
Jennifer Lawrence
Zendaya
Julia Roberts
Natalie Portman
Anne Hathaway
Meryl Streep
Jennifer Aniston
Cameron Diaz
Sandra Bullock
Emma Stone
Jenna Ortega
Sydney Sweeney
Megan Fox
Whoopi Goldberg
Uma Thurman
Halle Berry
Reese Witherspoon
Kristen Stewart
Sarah Jessica Parker
Eva Longoria
Winona Ryder
Sigourney Weaver
Marilyn Monroe`,
  },
  {
    theme: "cinema",
    origin: "us",
    group: "realisateur",
    list: `Steven Spielberg
Quentin Tarantino
Tim Burton
George Lucas
Martin Scorsese
Francis Ford Coppola
Walt Disney
Stan Lee`,
  },
  {
    theme: "cinema",
    origin: "world",
    group: "realisateur",
    list: `Christopher Nolan
James Cameron
Alfred Hitchcock
Peter Jackson`,
  },
  {
    theme: "cinema",
    origin: "fr",
    group: "realisateur",
    list: `Luc Besson
Claude Lelouch
Michel Gondry
François Truffaut`,
  },
  {
    theme: "cinema",
    origin: "jp",
    group: "realisateur",
    list: `Hayao Miyazaki
Takeshi Kitano
Akira Kurosawa`,
  },
  {
    theme: "cinema",
    origin: "world",
    group: "acteur",
    list: `Keanu Reeves
Jim Carrey
Ryan Reynolds
Jackie Chan
Daniel Radcliffe
Hugh Jackman
Daniel Craig
Sean Connery
Rowan Atkinson | mr bean
Cillian Murphy
Tom Holland | | Tom Holland (acteur)
Benedict Cumberbatch
Robert Pattinson
Jason Statham
Orlando Bloom
Idris Elba
Javier Bardem
Antonio Banderas
Jean-Claude Van Damme | jcvd
Henry Cavill
Chris Hemsworth
Ryan Gosling
Hugh Grant
Ian McKellen
Benoît Poelvoorde
Heath Ledger
Mads Mikkelsen
Anthony Hopkins
Charlie Chaplin | charlot`,
  },
  {
    theme: "cinema",
    origin: "world",
    group: "actrice",
    list: `Margot Robbie
Pamela Anderson
Emma Watson
Penélope Cruz
Kate Winslet
Keira Knightley
Monica Bellucci
Nicole Kidman
Charlize Theron
Gal Gadot
Millie Bobby Brown
Helena Bonham Carter
Cate Blanchett
Salma Hayek
Ana de Armas
Emilia Clarke
Audrey Hepburn`,
  },
  {
    theme: "musique",
    origin: "fr",
    group: "chanteuse",
    list: `Aya Nakamura
Mylène Farmer
Édith Piaf
Dalida
France Gall
Louane | | Louane
Clara Luciani
Vitaa
Amel Bent
Jenifer | | Jenifer
Zaz | | Zaz (chanteuse)
Françoise Hardy
Patricia Kaas
Juliette Armanet
Zaho de Sagazan
Nolwenn Leroy
Alizée | | Alizée
Sheila | | Sheila
Shy'm
Véronique Sanson`,
  },
  {
    theme: "musique",
    origin: "fr",
    group: "chanteur",
    list: `Johnny Hallyday
Serge Gainsbourg
Charles Aznavour
Jean-Jacques Goldman
Francis Cabrel
Renaud | | Renaud (chanteur)
Michel Sardou
Claude François | cloclo
Patrick Bruel
Florent Pagny
Vianney | | Vianney (chanteur)
M. Pokora | matt pokora, pokora | M. Pokora
David Guetta
Pascal Obispo
Julien Doré
Slimane | | Slimane (chanteur)
Kendji Girac
Étienne Daho
Jacques Dutronc
Jean-Michel Jarre
Calogero | | Calogero
Eddy Mitchell
Christophe Maé
Michel Polnareff
Alain Souchon
Philippe Katerine
Patrick Sébastien`,
  },
  {
    theme: "musique",
    origin: "fr",
    group: "rappeur",
    list: `Soprano | | Soprano (rappeur)
Jul | | Jul (rappeur)
Gims | maitre gims
Orelsan
Booba
Nekfeu
Ninho | | Ninho
JoeyStarr
MC Solaar
Black M
DJ Snake
Lomepal
Oxmo Puccino
Kery James`,
  },
  {
    theme: "musique",
    origin: "us",
    group: "chanteuse",
    list: `Beyoncé
Taylor Swift
Lady Gaga
Madonna | | Madonna (chanteuse)
Billie Eilish
Ariana Grande
Katy Perry
Britney Spears
Miley Cyrus
Selena Gomez
Olivia Rodrigo
Sabrina Carpenter
Cher | | Cher (artiste)
Whitney Houston
Tina Turner
Alicia Keys
Nicki Minaj
Cardi B
Doja Cat
Christina Aguilera
Jennifer Lopez | jlo
Lana Del Rey
Mariah Carey
Gwen Stefani`,
  },
  {
    theme: "musique",
    origin: "us",
    group: "chanteur",
    list: `Michael Jackson
Elvis Presley
Bruno Mars
Pharrell Williams
Stevie Wonder
Prince | | Prince (musicien)
Kurt Cobain
Justin Timberlake
Frank Sinatra
Bob Dylan
Johnny Cash
Ray Charles
Louis Armstrong
Lenny Kravitz
Jimi Hendrix
Bruce Springsteen
James Brown
Usher | | Usher
Marilyn Manson`,
  },
  {
    theme: "musique",
    origin: "us",
    group: "rappeur",
    list: `Eminem
Snoop Dogg | snoop
Kanye West | ye
50 Cent
Jay-Z
Travis Scott
Kendrick Lamar
Post Malone
Lil Wayne
Tupac Shakur | 2pac, tupac
Lil Nas X
Dr. Dre
Tyler, The Creator`,
  },
  {
    theme: "musique",
    origin: "world",
    group: "chanteuse",
    list: `Rihanna
Adele | | Adele (chanteuse)
Shakira
Céline Dion
Angèle | | Angèle (chanteuse)
Dua Lipa
Amy Winehouse
Björk
Avril Lavigne
Rosalía | | Rosalía (chanteuse)
Sia | | Sia (chanteuse)`,
  },
  {
    theme: "musique",
    origin: "world",
    group: "chanteur",
    list: `Elton John
Freddie Mercury
Stromae
Ed Sheeran
Justin Bieber
David Bowie
Bob Marley
John Lennon
Paul McCartney
Mick Jagger
Sting | | Sting
Harry Styles
Bono | | Bono (chanteur)
Psy | | Psy (chanteur)
Jacques Brel
The Weeknd | weeknd
Ozzy Osbourne
Phil Collins
George Michael
Enrique Iglesias
Robbie Williams
Garou | | Garou
Drake | | Drake (rappeur)
Damso`,
  },
  {
    theme: "media",
    origin: "fr",
    group: "animateur",
    list: `Cyril Hanouna
Nagui
Jean-Pierre Foucault
Denis Brogniart
Michel Drucker
Arthur | | Arthur (animateur)
Stéphane Bern
Jean-Luc Reichmann
Laurent Ruquier
Thierry Ardisson
Stéphane Plaza
Julien Lepers
Nikos Aliagas
Camille Combal
Harry Roselmack
Antoine de Caunes
Yann Barthès
Philippe Etchebest
Cyril Lignac
Thierry Marx`,
  },
  {
    theme: "media",
    origin: "fr",
    group: "animatrice",
    list: `Karine Le Marchand
Claire Chazal
Élise Lucet
Faustine Bollaert
Anne-Sophie Lapix
Alessandra Sublet
Nabilla | nabilla benattia | Nabilla Benattia
Léna Situations | lena mahfouf | Léna Situations`,
  },
  {
    theme: "media",
    origin: "fr",
    group: "humoriste",
    list: `Gad Elmaleh
Jamel Debbouze
Florence Foresti
Kev Adams
Élie Semoun
Alexandre Astier
Laurent Gerra
Muriel Robin
Jérôme Commandeur
Fabrice Éboué
Squeezie
Cyprien | cyprien iov | Cyprien Iov
Mister V
Inoxtag
Norman Thavaud | norman`,
  },
  {
    theme: "media",
    origin: "us",
    group: "celebrite",
    list: `Oprah Winfrey
Kim Kardashian
Ellen DeGeneres
Jimmy Fallon
MrBeast | mister beast
Kylie Jenner
Paris Hilton
Conan O'Brien
Jimmy Kimmel
Joe Rogan
Logan Paul`,
  },
  {
    theme: "media",
    origin: "world",
    group: "celebrite",
    list: `Gordon Ramsay
PewDiePie
Jamie Oliver
Khaby Lame
Naomi Campbell`,
  },
  {
    theme: "histoire",
    origin: "fr",
    group: "politicien",
    list: `Emmanuel Macron
Charles de Gaulle
Jacques Chirac
Nicolas Sarkozy
François Hollande
François Mitterrand
Valéry Giscard d'Estaing | giscard
Georges Pompidou
Édouard Philippe
Gabriel Attal
Jean-Luc Mélenchon
Jean Lassalle
François Bayrou
Dominique de Villepin
Bruno Le Maire
Jordan Bardella
Lionel Jospin`,
  },
  {
    theme: "histoire",
    origin: "fr",
    group: "politicienne",
    list: `Ségolène Royal
Marine Le Pen
Simone Veil
Brigitte Macron
Christiane Taubira
Rachida Dati
Anne Hidalgo
Christine Lagarde
Élisabeth Borne
Roselyne Bachelot`,
  },
  {
    theme: "histoire",
    origin: "fr",
    group: "historique",
    list: `Napoléon Ier | napoleon, napoleon bonaparte
Louis XIV | louis 14, roi soleil
Louis XVI | louis 16
Marie-Antoinette | marie antoinette d'autriche | Marie-Antoinette d'Autriche
Victor Hugo
Molière
Voltaire
Marie Curie
Louis Pasteur
Gustave Eiffel
Jules Verne
Coco Chanel
Jacques-Yves Cousteau | commandant cousteau
Antoine de Saint-Exupéry
Arthur Rimbaud
Charles Baudelaire
Claude Monet
Maximilien de Robespierre
Simone de Beauvoir
Jean Moulin
Joséphine Baker`,
  },
  {
    theme: "histoire",
    origin: "us",
    group: "politicien",
    list: `Barack Obama
Donald Trump
John F. Kennedy | jfk, kennedy | John Fitzgerald Kennedy
Bill Clinton
George W. Bush
Joe Biden
Martin Luther King | martin luther king jr | Martin Luther King
Malcolm X
Ronald Reagan
Bernie Sanders`,
  },
  {
    theme: "histoire",
    origin: "us",
    group: "politicienne",
    list: `Hillary Clinton
Michelle Obama
Kamala Harris
Rosa Parks`,
  },
  {
    theme: "histoire",
    origin: "us",
    group: "historique",
    list: `Abraham Lincoln
George Washington
Neil Armstrong
Andy Warhol
Al Capone
Benjamin Franklin
Stephen King
Edgar Allan Poe`,
  },
  {
    theme: "histoire",
    origin: "world",
    group: "politicien",
    list: `Nelson Mandela
Winston Churchill
Vladimir Poutine
Volodymyr Zelensky
Charles III | le roi charles, prince charles, charles 3 | Charles III (roi du Royaume-Uni)
Pape François | le pape, pape francois | François (pape)
Jean-Paul II | jean paul 2, le pape
Kim Jong-un
Justin Trudeau
Boris Johnson
Fidel Castro
Che Guevara | le che
Gandhi | mahatma gandhi | Mohandas Karamchand Gandhi`,
  },
  {
    theme: "histoire",
    origin: "world",
    group: "politicienne",
    list: `Élisabeth II | la reine elizabeth, queen elizabeth, elizabeth 2
Angela Merkel
Lady Diana | lady di, diana spencer | Diana Spencer
Margaret Thatcher
Mère Teresa | mere theresa | Mère Teresa
J. K. Rowling | rowling`,
  },
  {
    theme: "histoire",
    origin: "world",
    group: "historique",
    list: `Albert Einstein
Frida Kahlo
Salvador Dalí
Pablo Picasso
Léonard de Vinci | leonard de vinci, da vinci
Vincent van Gogh | van gogh
Karl Marx
Sigmund Freud
Charles Darwin
Isaac Newton
William Shakespeare
Mozart | wolfgang amadeus mozart | Wolfgang Amadeus Mozart
Beethoven | ludwig van beethoven | Ludwig van Beethoven
Stephen Hawking
Jules César | cesar
Nikola Tesla
Agatha Christie`,
  },
  {
    theme: "tech",
    origin: "fr",
    group: "tech",
    list: `Bernard Arnault
Xavier Niel
Thomas Pesquet
Bernard Tapie
Vincent Bolloré
François-Henri Pinault`,
  },
  {
    theme: "tech",
    origin: "us",
    group: "tech",
    list: `Elon Musk
Mark Zuckerberg
Bill Gates
Steve Jobs
Jeff Bezos
Sam Altman
Warren Buffett
Tim Cook
Buzz Aldrin`,
  },
  {
    theme: "tech",
    origin: "world",
    group: "tech",
    list: `Richard Branson
Linus Torvalds`,
  },
  {
    theme: "tech",
    origin: "jp",
    group: "tech",
    list: `Shigeru Miyamoto
Hideo Kojima`,
  },
  {
    theme: "foot",
    origin: "fr",
    group: "foot",
    list: `Emmanuel Petit
Patrick Vieira
David Trezeguet
Robert Pirès
Laurent Blanc
Marcel Desailly
Jean-Pierre Papin
Just Fontaine
Claude Makélélé
Blaise Matuidi
Dimitri Payet
Hatem Ben Arfa
Samir Nasri
Aurélien Tchouaméni
Bradley Barcola
Désiré Doué
Michael Olise
Marcus Thuram
William Saliba
Mike Maignan
Raymond Domenech
Arsène Wenger
Youri Djorkaeff
Djibril Cissé
Nicolas Anelka
Adil Rami
Presnel Kimpembe
Théo Hernandez
Dayot Upamecano
Randal Kolo Muani`,
  },
  {
    theme: "foot",
    origin: "world",
    group: "foot",
    list: `Ronaldo | ronaldo nazario, r9 | Ronaldo (football, 1976)
Johan Cruyff
Franz Beckenbauer
Andrés Iniesta
Xavi | xavi hernandez | Xavi Hernández
Sergio Ramos
Gerard Piqué | pique
Iker Casillas
Gianluigi Buffon
Francesco Totti
Andrea Pirlo
Luís Figo
Kaká
Roberto Carlos | | Roberto Carlos (football)
Rivaldo
Romário
Samuel Eto'o | eto'o
Didier Drogba
Sadio Mané
Wayne Rooney
Steven Gerrard
Harry Kane
Gareth Bale
Eden Hazard
Kevin De Bruyne
Romelu Lukaku
Thibaut Courtois
Virgil van Dijk
Luis Suárez | suarez | Luis Suárez (football, 1987)
Ángel Di María | di maria
Sergio Agüero | aguero
Edinson Cavani
Manuel Neuer
Thomas Müller | | Thomas Müller (football)
Achraf Hakimi
Vinícius Júnior | vinicius
Raphinha
Rodri | | Rodri (football, 1996)
Khvicha Kvaratskhelia | kvara
Gianluigi Donnarumma
Son Heung-min | son
Carlo Ancelotti
Jürgen Klopp
Luis Enrique | | Luis Enrique (football)
George Best
Alexia Putellas
Aitana Bonmatí`,
  },
  {
    theme: "sport",
    origin: "fr",
    group: "sportif",
    list: `Tony Estanguet
Camille Lacourt
Florent Manaudou
Alain Bernard
Renaud Lavillenie
Christophe Lemaitre
Sébastien Ogier
Romain Grosjean
Esteban Ocon
Fabio Quartararo
Bernard Hinault
Raymond Poulidor
Julian Alaphilippe
Thibaut Pinot
Laurent Fignon
Nikola Karabatic
Earvin Ngapeth
David Douillet
Brahim Asloum
Jean-Claude Killy
Alexis Pinturault
Brian Joubert
Richard Gasquet
Frédéric Michalak
Jonah Lomu
Quentin Fillon Maillet
Romain Ntamack
Evan Fournier
Boris Diaw
Nicolas Batum
Cyril Gane
Francis Ngannou`,
  },
  {
    theme: "sport",
    origin: "fr",
    group: "sportive",
    list: `Laura Flessel
Mélina Robert-Michon
Christine Arron
Caroline Garcia
Jeannie Longo
Surya Bonaly
Tessa Worley
Marie-Amélie Le Fur
Estelle Mossely
Romane Dicko
Cassandre Beaugrand
Perrine Laffont
Justine Braisaz-Bouchet`,
  },
  {
    theme: "sport",
    origin: "us",
    group: "sportif",
    list: `Dennis Rodman
Magic Johnson
Larry Bird
Kevin Durant
James Harden
Carl Lewis
Jesse Owens
Andre Agassi
Pete Sampras
John McEnroe
Babe Ruth
Patrick Mahomes
Lance Armstrong
Noah Lyles
Hulk Hogan
The Undertaker | undertaker | The Undertaker
Shaun White
Evander Holyfield
O. J. Simpson
Travis Kelce`,
  },
  {
    theme: "sport",
    origin: "us",
    group: "sportive",
    list: `Coco Gauff
Megan Rapinoe
Katie Ledecky
Florence Griffith-Joyner
Allyson Felix
Naomi Osaka
Alex Morgan`,
  },
  {
    theme: "sport",
    origin: "world",
    group: "sportif",
    list: `Andy Murray
Björn Borg
Boris Becker
Ayrton Senna
Niki Lauda
Sebastian Vettel
Lando Norris
George Russell | | George Russell (pilote automobile)
Valentino Rossi
Marc Márquez
Luka Dončić
Giannis Antetokounmpo
Dirk Nowitzki
Khabib Nurmagomedov
Oleksandr Usyk
Armand Duplantis | mondo duplantis
Eliud Kipchoge
Mo Farah
Jonas Vingegaard
Remco Evenepoel
Eddy Merckx
Chris Froome
Marco Odermatt
Garry Kasparov
Magnus Carlsen`,
  },
  {
    theme: "sport",
    origin: "world",
    group: "sportive",
    list: `Steffi Graf
Martina Hingis
Justine Henin
Aryna Sabalenka
Nadia Comăneci
Ona Carbonell
Monica Seles`,
  },
  {
    theme: "cinema",
    origin: "fr",
    group: "acteur",
    list: `Philippe Noiret
Lino Ventura
Jean Gabin
Yves Montand
Michel Serrault
Michel Galabru
Jacques Villeret
Patrick Dewaere
Lambert Wilson
Vincent Lindon
Vincent Lacoste
Raphaël Quenard
Louis Garrel
Clovis Cornillac
Christophe Lambert | | Christophe Lambert
Samy Naceri
Frédéric Diefenthal
Ramzy Bedia
Éric Judor
Franck Gastambide
Benoît Magimel
Olivier Marchal
José Garcia | | José Garcia (acteur)
Denis Podalydès
Bruno Solo
Yvan Le Bolloc'h
Jean Marais
Gérard Philipe
Bernard Blier
Darry Cowl
Dominique Pinon
Reda Kateb
Swann Arlaud
Tomer Sisley
Christian Bujeau`,
  },
  {
    theme: "cinema",
    origin: "fr",
    group: "actrice",
    list: `Emmanuelle Béart
Charlotte Gainsbourg
Charlotte Le Bon
Simone Signoret
Annie Girardot
Romy Schneider
Jeanne Moreau
Miou-Miou
Nathalie Baye
Agnès Jaoui
Chantal Lauby
Marie-Anne Chazel
Sandrine Kiberlain
Emmanuelle Devos
Cécile de France
Ludivine Sagnier
Louise Bourgoin
Noémie Merlant
Lyna Khoudri
Anaïs Demoustier
Laetitia Casta
Clotilde Courau
Bérénice Bejo
Audrey Fleurot
Audrey Lamy
Isabelle Nanty
Catherine Frot
Fanny Cottençon
Corinne Masiero
Ingrid Chauvin
Véronique Genest
Marina Foïs
Zabou Breitman
Laure Calamy
Blanche Gardin`,
  },
  {
    theme: "cinema",
    origin: "us",
    group: "acteur",
    list: `Joaquin Phoenix
Edward Norton
Kevin Spacey
Kevin Costner
Michael Douglas
Dustin Hoffman
Robert Redford
Paul Newman
Marlon Brando
James Dean
Steve McQueen
John Wayne
Humphrey Bogart
Robin Williams
Bill Murray
Steve Martin
Tom Selleck
Patrick Swayze
Richard Gere
John Travolta
Kurt Russell
Jeff Goldblum
Jeff Bridges
Willem Dafoe
Steve Buscemi
John Malkovich
Woody Harrelson
Matthew McConaughey
Christopher Walken
Christopher Lloyd
Michael J. Fox | michael j fox
Mark Wahlberg
Mark Ruffalo
Jeremy Renner
Paul Rudd
Will Ferrell
Steve Carell
Seth Rogen
Jonah Hill
Channing Tatum
Bradley Cooper
Jake Gyllenhaal
Joseph Gordon-Levitt
Ashton Kutcher
Jared Leto
Tobey Maguire
Elijah Wood
Macaulay Culkin
Chadwick Boseman
Michael B. Jordan
Jamie Foxx
Kevin Hart
Danny Glover
Mel Gibson
Neil Patrick Harris
Jim Parsons
Peter Dinklage
Aaron Paul
Austin Butler
Glen Powell
Jeremy Allen White
Oscar Isaac
Viggo Mortensen
Mickey Rourke
Chuck Norris
Danny Trejo
Ron Perlman
Buster Keaton
Leonard Nimoy`,
  },
  {
    theme: "cinema",
    origin: "us",
    group: "actrice",
    list: `Jodie Foster
Michelle Pfeiffer
Susan Sarandon
Geena Davis
Demi Moore
Sharon Stone
Meg Ryan
Kim Basinger
Drew Barrymore
Kirsten Dunst
Jennifer Garner
Jennifer Connelly
Jessica Alba
Jessica Chastain
Jessica Biel
Amy Adams
Zoe Saldana
Viola Davis
Octavia Spencer
Lupita Nyong'o
Brie Larson
Elizabeth Olsen
Dakota Johnson
Dakota Fanning
Elle Fanning
Blake Lively
Mila Kunis
Grace Kelly
Judy Garland
Jane Fonda
Liza Minnelli
Diane Keaton
Glenn Close
Kathy Bates
Jamie Lee Curtis
Carrie Fisher
Courteney Cox
Lisa Kudrow
Gillian Anderson
Sarah Michelle Gellar
Alyssa Milano
Shannen Doherty
Teri Hatcher
Kaley Cuoco
Maya Hawke
Hunter Schafer
Rachel McAdams
Christina Ricci
Lucy Liu
Michelle Rodriguez | | Michelle Rodriguez (actrice)
Milla Jovovich
Melissa McCarthy
Goldie Hawn
Kathryn Hahn`,
  },
  {
    theme: "cinema",
    origin: "us",
    group: "realisateur",
    list: `Stanley Kubrick
David Lynch
Woody Allen
David Fincher
Wes Anderson
Spike Lee
Sofia Coppola
Greta Gerwig
J. J. Abrams
Michael Bay
Orson Welles
Jordan Peele
Zack Snyder
Robert Zemeckis
Joel Coen
Matt Groening
Mel Brooks`,
  },
  {
    theme: "cinema",
    origin: "world",
    group: "realisateur",
    list: `Ridley Scott
Danny Boyle
Guy Ritchie
Denis Villeneuve
Xavier Dolan
Pedro Almodóvar
Federico Fellini
Sergio Leone
Roman Polanski
Lars von Trier
Guillermo del Toro
Alfonso Cuarón
Bong Joon-ho
Taika Waititi
Emir Kusturica
Ennio Morricone
Hans Zimmer
John Williams | | John Williams (compositeur)`,
  },
  {
    theme: "cinema",
    origin: "fr",
    group: "realisateur",
    list: `Jean-Luc Godard
Claude Zidi
Gérard Oury
Jean-Pierre Jeunet
Jacques Audiard
Agnès Varda
François Ozon
Jean-Pierre Melville
Justine Triet
Michel Hazanavicius
Cédric Klapisch
Claude Chabrol
Jacques Tati
Georges Méliès`,
  },
  {
    theme: "cinema",
    origin: "world",
    group: "acteur",
    list: `Russell Crowe
Colin Farrell
Colin Firth
Jude Law
Ewan McGregor
Liam Neeson
Pierce Brosnan
Roger Moore
Michael Caine
Gary Oldman
Alan Rickman
Patrick Stewart
Christopher Lee
Ralph Fiennes
Tom Hiddleston
Tom Hardy
Tom Felton
Rupert Grint
Eddie Redmayne
Andrew Garfield
Christian Bale
Michael Fassbender
James McAvoy
Martin Freeman
Matt Smith | | Matt Smith (acteur)
David Tennant
Hugh Laurie
Sacha Baron Cohen
Simon Pegg
Christoph Waltz
Daniel Brühl
Stellan Skarsgård
Alexander Skarsgård
Bill Skarsgård
Kit Harington
Nikolaj Coster-Waldau
Sean Bean
Barry Keoghan
Andrew Scott | | Andrew Scott (acteur)
Dev Patel
Shah Rukh Khan
Jet Li
Lee Jung-jae
Paul Mescal
Diego Luna
Gael García Bernal
Roberto Benigni
Marcello Mastroianni
Michael Cera
Rami Malek
Mike Myers
Leslie Nielsen
William Shatner
Donald Sutherland
Kiefer Sutherland
Matthew Perry | | Matthew Perry (acteur)
Seth MacFarlane`,
  },
  {
    theme: "cinema",
    origin: "world",
    group: "actrice",
    list: `Emily Blunt
Tilda Swinton
Judi Dench
Helen Mirren
Maggie Smith
Kate Beckinsale
Rosamund Pike
Florence Pugh
Saoirse Ronan
Anya Taylor-Joy
Lily Collins
Lily James
Rebecca Ferguson | | Rebecca Ferguson (actrice)
Alicia Vikander
Noomi Rapace
Sophie Turner
Maisie Williams
Lena Headey
Daisy Ridley
Felicity Jones
Carey Mulligan
Phoebe Waller-Bridge
Olivia Colman
Julie Andrews
Elizabeth Taylor
Vivien Leigh
Ingrid Bergman
Sophia Loren
Claudia Cardinale
Gina Lollobrigida
Greta Garbo
Naomi Watts
Toni Collette
Michelle Yeoh
Zhang Ziyi
Úrsula Corberó
Sofía Vergara
Sandra Oh
Nina Dobrev
Diane Kruger
Mia Goth`,
  },
  {
    theme: "cinema",
    origin: "jp",
    group: "acteur",
    list: `Toshirō Mifune
Ken Watanabe
Hiroyuki Sanada`,
  },
  {
    theme: "musique",
    origin: "fr",
    group: "chanteuse",
    list: `Jane Birkin
Barbara | | Barbara (chanteuse)
Sylvie Vartan
Chantal Goya
Dorothée | | Dorothée (animatrice)
Lorie | | Lorie Pester
Hélène Ségara
Lara Fabian
Pomme | | Pomme (chanteuse)
Hoshi | | Hoshi (chanteuse)
Yseult | | Yseult (chanteuse)
Eva Queen
Wejdene
Imany
Camélia Jordana
Christine and the Queens
Catherine Ringer
Zazie
Axelle Red
Olivia Ruiz
Mireille Mathieu
Nana Mouskouri
Desireless
Jeanne Mas
Lio | | Lio (chanteuse)
Diam's | diams
Tal | | Tal (chanteuse)
Marina Kaye
Santa | | Santa (chanteuse)
Héléna | | Helena (chanteuse)`,
  },
  {
    theme: "musique",
    origin: "fr",
    group: "chanteur",
    list: `Georges Brassens
Léo Ferré
Gilbert Bécaud
Yves Duteil
Joe Dassin
Julien Clerc
Laurent Voulzy
Daniel Balavoine
Michel Berger
Michel Fugain
Michel Delpech
Gérard Lenorman
Alain Bashung
Bernard Lavilliers
Hubert-Félix Thiéfaine
Marc Lavoine
Patrick Fiori
Grégory Lemarchal
Bénabar
Raphaël | | Raphaël (chanteur)
Matthieu Chedid | -m-, m
Benjamin Biolay
Bertrand Cantat
Francis Lalanne
Didier Barbelivien
Charles Trenet
Henri Salvador
Eddy de Pretto
Pierre Garnier | | Pierre Garnier (chanteur)
Bob Sinclar
Martin Solveig
Amir | | Amir (chanteur)
Claudio Capéo
Gauvain Sers
Tété
Doc Gynéco | | Doc Gynéco
Manu Chao
Yannick | | Yannick (chanteur)
Pierre Perret
Carlos | | Carlos (chanteur)
Jean Ferrat
Christophe Willem
Vincent Delerm`,
  },
  {
    theme: "musique",
    origin: "fr",
    group: "rappeur",
    list: `Akhenaton | | Akhenaton (rappeur)
Kool Shen
Rohff
La Fouine
Sinik
Youssoupha
Médine | | Médine (rappeur)
Niska
PLK | | PLK (rappeur)
SCH | | SCH (rappeur)
Gazo
Tiakola
Kaaris
Lacrim
Naps
Alonzo | | Alonzo (rappeur)
Bigflo et Oli
Vald | | Vald
Seth Gueko
Alkpote
Disiz | disiz la peste
Grand Corps Malade
Abd al Malik | | Abd al Malik (artiste)
Passi
Stomy Bugsy
Dadju
Werenoi
Laylow
Josman
Sofiane | fianso | Sofiane (rappeur)`,
  },
  {
    theme: "musique",
    origin: "us",
    group: "chanteuse",
    list: `Pink | p!nk | Pink (chanteuse)
Kesha | ke$ha
Demi Lovato
Norah Jones
Aretha Franklin
Diana Ross
Donna Summer
Janis Joplin
Ella Fitzgerald
Billie Holiday
Nina Simone
Dolly Parton
Janet Jackson
Fergie | | Fergie (chanteuse)
Stevie Nicks
Patti Smith
Debbie Harry
Courtney Love
Hayley Williams
Missy Elliott
Lizzo
SZA
Megan Thee Stallion
Cyndi Lauper
Barbra Streisand
Gloria Gaynor
Gloria Estefan
Kelly Clarkson
Kelly Rowland
Lauryn Hill
Erykah Badu
Camila Cabello
Chappell Roan
Tate McRae
Halsey | | Halsey (chanteuse)
Bebe Rexha
Meghan Trainor
Carly Rae Jepsen
Hilary Duff
Addison Rae
Gracie Abrams`,
  },
  {
    theme: "musique",
    origin: "us",
    group: "chanteur",
    list: `John Legend
Chris Brown
Jason Derulo
Ne-Yo
Shawn Mendes
Charlie Puth
Nick Jonas
Joe Jonas
Jon Bon Jovi | bon jovi
Axl Rose
Slash | | Slash (musicien)
Steven Tyler
James Hetfield
Kirk Hammett
Dave Grohl
Chester Bennington
Billie Joe Armstrong
Iggy Pop
Lou Reed
Jim Morrison
Neil Diamond
Billy Joel
Lionel Richie
Marvin Gaye
Otis Redding
B. B. King | bb king
Chuck Berry
Little Richard
Barry White
Nat King Cole
Dean Martin
Tony Bennett
Miles Davis
John Coltrane
Tom Waits
Beck | | Beck (musicien)
Jack White
Moby
Skrillex
Marshmello
Eddie Van Halen
Alice Cooper
Gene Simmons
Teddy Swims
Benson Boone
Ricky Martin
Marc Anthony`,
  },
  {
    theme: "musique",
    origin: "us",
    group: "rappeur",
    list: `Ice Cube
Ice-T
LL Cool J
Busta Rhymes
Nas | | Nas (rappeur)
The Notorious B.I.G. | biggie, notorious big
P. Diddy | puff daddy, diddy, sean combs | Sean Combs
Pitbull | | Pitbull (rappeur)
will.i.am
Flavor Flav
Macklemore
Wiz Khalifa
Tyga
J. Cole
ASAP Rocky | a$ap rocky
Future | | Future (rappeur)
Mac Miller
XXXTentacion
Juice Wrld
Lil Jon
Method Man
Nelly | | Nelly (rappeur)
T-Pain
Childish Gambino | donald glover | Donald Glover
Flo Rida
Coolio
MC Hammer
Vanilla Ice
Machine Gun Kelly | | Machine Gun Kelly (chanteur)`,
  },
  {
    theme: "musique",
    origin: "world",
    group: "chanteuse",
    list: `Kylie Minogue
Annie Lennox
Kate Bush
Ellie Goulding
Lily Allen
Jessie J
Rita Ora
Charli XCX
Raye | | Raye (chanteuse)
Florence Welch
Dido | | Dido (chanteuse)
Victoria Beckham
Geri Halliwell
Mel B
Alanis Morissette
Nelly Furtado
Shania Twain
Loreen
Zara Larsson
Robyn
Tove Lo
Agnetha Fältskog
Nena | | Nena
Karol G
Anitta | | Anitta (chanteuse)
Becky G
Cesária Évora
Miriam Makeba
Lorde | | Lorde (chanteuse)
Dolores O'Riordan
Sinéad O'Connor
Enya
Siouxsie Sioux
Bonnie Tyler
Cœur de pirate | coeur de pirate
Lynda Lemay
Laura Pausini
Tyla`,
  },
  {
    theme: "musique",
    origin: "world",
    group: "chanteur",
    list: `Ringo Starr
George Harrison
Keith Richards
Roger Waters
David Gilmour
Robert Plant
Jimmy Page
Eric Clapton
Rod Stewart
Chris Martin
Thom Yorke
Damon Albarn
Liam Gallagher
Noel Gallagher
Morrissey
Robert Smith | the cure | Robert Smith (musicien)
Brian May
Roger Daltrey
Peter Gabriel
Boy George
Seal | | Seal (chanteur)
Tom Jones | | Tom Jones (chanteur)
Cat Stevens
James Blunt
Sam Smith
Lewis Capaldi
Louis Tomlinson
Zayn Malik
Niall Horan
Liam Payne
Calvin Harris
Mika | | Mika (chanteur)
Hozier
Bryan Adams
Leonard Cohen
Neil Young
Michael Bublé
Julio Iglesias
Luis Fonsi
Bad Bunny
Daddy Yankee
J Balvin
Maluma
Juanes
Carlos Santana
Eros Ramazzotti
Zucchero
Andrea Bocelli
Luciano Pavarotti
Angus Young
Michael Hutchence
Avicii
Tiësto
Giorgio Moroder
Till Lindemann
Khaled | cheb khaled | Khaled (chanteur)
Faudel
Rachid Taha
Youssou N'Dour
Fela Kuti
Burna Boy
Salvatore Adamo
Arno | | Arno (chanteur)
Roch Voisine
Corneille | | Corneille (chanteur)
Jimmy Cliff
Peter Tosh`,
  },
  {
    theme: "musique",
    origin: "jp",
    group: "chanteur",
    list: `Ryūichi Sakamoto
Joe Hisaishi`,
  },
  {
    theme: "musique",
    origin: "jp",
    group: "chanteuse",
    list: `Yoko Ono
Hikaru Utada
Kyary Pamyu Pamyu`,
  },
  {
    theme: "media",
    origin: "fr",
    group: "animateur",
    list: `Patrick Poivre d'Arvor | ppda
Jean-Luc Delarue
Benjamin Castaldi
Christophe Dechavanne
Patrick Sabatier
Guy Lux
Laurent Boyer
Vincent Lagaf'
Olivier Minne
Bruno Guillon
Laurent Delahousse
Gilles Bouleau
David Pujadas
Jean-Pierre Pernaut
Pascal Praud
Bernard Pivot
Cyril Féraud
Samuel Étienne
Jamy Gourmaud | jamy
Fred Courant
Marc-Olivier Fogiel
Augustin Trapenard
Bernard Montiel
Jean-Marc Morandini
Michel Cymes
Frédéric Lopez
Mac Lesggy
Stéphane Rotenberg
Norbert Tarayre
Jean-François Piège
Paul Bocuse
Bernard de La Villardière
Jérôme Bonaldi`,
  },
  {
    theme: "media",
    origin: "fr",
    group: "animatrice",
    list: `Évelyne Dhéliat
Sophie Davant
Valérie Damidot
Flavie Flament
Cristina Cordula
Laurence Boccolini
Estelle Denis
Virginie Guilhaume
Évelyne Thomas
Maïtena Biraben
Anne Roumanoff
Marie-Sophie Lacarrau
Léa Salamé
Apolline de Malherbe
Audrey Crespo-Mara
Daphné Bürki
Tina Kieffer
Hélène Darroze
Iris Mittenaere
Alexandra Rosenfeld
Enora Malagré
Zahia Dehar`,
  },
  {
    theme: "media",
    origin: "fr",
    group: "humoriste",
    list: `Pierre Desproges
Raymond Devos
Michel Leeb
Patrick Timsit
Pierre Palmade
Michèle Laroque
Dieudonné
Jean-Marie Bigard
Stéphane Guillon
Thomas Ngijol
Fary
Paul Mirabel
Haroun | | Haroun (humoriste)
Roman Frayssinet
Panayotis Pascot
Malik Bentalha
Ahmed Sylla
Claudia Tagbo
Nora Hamzawi
Bérengère Krief
Nicolas Canteloup
Yves Lecoq
Laurent Baffie
Guy Bedos
Élie Kakou
Alex Lutz
Bruno Sanches
Mcfly et Carlito
Joueur du Grenier
Natoo
Amixem
Michou | | Michou (vidéaste)
Zerator
Gotaga
Kameto`,
  },
  {
    theme: "media",
    origin: "us",
    group: "celebrite",
    list: `Kris Jenner
Kendall Jenner
Khloé Kardashian
Caitlyn Jenner
Nicole Richie
Hugh Hefner
Larry King
David Letterman
Jay Leno
Stephen Colbert
Trevor Noah
Steve Harvey
Dr. Phil | phil mcgraw | Phil McGraw
Martha Stewart
Jerry Springer
Bob Ross
Cindy Crawford
Tyra Banks
Gigi Hadid
Bella Hadid
Emily Ratajkowski
Hailey Bieber
Charli D'Amelio
Bella Poarch
Dave Chappelle
Chris Rock
Amy Schumer
Jerry Seinfeld
Louis C.K.
Kai Cenat
Markiplier`,
  },
  {
    theme: "media",
    origin: "world",
    group: "celebrite",
    list: `James Corden
Ricky Gervais
Simon Cowell
Piers Morgan
Jeremy Clarkson
Richard Hammond
David Attenborough
Bear Grylls
Steve Irwin
Kate Moss
Claudia Schiffer
Heidi Klum
Gisele Bündchen
Adriana Lima
Karl Lagerfeld
Gianni Versace
Giorgio Armani
KSI | | KSI
Ibai Llanos
Georgina Rodríguez
Meghan Markle | | Meghan Markle`,
  },
  {
    theme: "histoire",
    origin: "fr",
    group: "politicien",
    list: `Alain Juppé
François Fillon
Manuel Valls
Jean-Marie Le Pen
Éric Zemmour
Olivier Besancenot
Philippe Poutou
Arnaud Montebourg
Benoît Hamon
Jack Lang
Laurent Fabius
Robert Badinter
Raymond Barre
Gérald Darmanin
Olivier Véran
Jean Castex
Bernard Kouchner
José Bové
Daniel Cohn-Bendit
Nicolas Hulot
Dominique Strauss-Kahn | dsk
Jérôme Cahuzac
Michel Barnier
Sébastien Lecornu
Patrick Balkany
François Ruffin
Raphaël Glucksmann
Fabien Roussel
Bertrand Delanoë`,
  },
  {
    theme: "histoire",
    origin: "fr",
    group: "politicienne",
    list: `Martine Aubry
Édith Cresson
Nathalie Kosciusko-Morizet | nkm
Najat Vallaud-Belkacem
Valérie Pécresse
Marion Maréchal
Marlène Schiappa
Mathilde Panot
Sandrine Rousseau
Clémentine Autain
Cécile Duflot
Eva Joly
Michèle Alliot-Marie
Arlette Laguiller
Nathalie Arthaud
Bernadette Chirac
Carla Bruni
Cécilia Attias
Valérie Trierweiler
Yaël Braun-Pivet`,
  },
  {
    theme: "histoire",
    origin: "fr",
    group: "historique",
    list: `Napoléon III
François Ier | | François Ier (roi de France)
Henri IV | | Henri IV (roi de France)
Louis XV
Jeanne d'Arc
Philippe Pétain
Jean Jaurès
Léon Blum
Georges Clemenceau
Jules Ferry
Robert Schuman
Danton | georges danton | Georges Jacques Danton
Lafayette | la fayette | Gilbert du Motier de La Fayette
Cardinal de Richelieu | richelieu
Jean-Paul Sartre
Albert Camus
Marcel Proust
Émile Zola
Honoré de Balzac
Gustave Flaubert
Guy de Maupassant
Alexandre Dumas
George Sand
Colette
Marcel Pagnol
Jacques Prévert
Boris Vian
Jean Cocteau
Jean de La Fontaine
Jean Racine
Jean-Jacques Rousseau
René Descartes
Blaise Pascal
Denis Diderot
Montesquieu
Paul Verlaine
Paul Cézanne
Paul Gauguin
Auguste Renoir
Edgar Degas
Henri Matisse
Édouard Manet
Henri de Toulouse-Lautrec
Auguste Rodin
Camille Claudel
Claude Debussy
Maurice Ravel
Erik Satie
Georges Bizet
Hector Berlioz
Pierre Curie
Louis Braille
Louis Lumière
Roland Garros | | Roland Garros (aviateur)
Jean Mermoz
Alfred Dreyfus
Landru | henri desire landru | Henri Désiré Landru
Jacques Mesrine
Abbé Pierre
Christian Dior
Yves Saint Laurent | ysl | Yves Saint Laurent (couturier)
Jean Paul Gaultier | | Jean-Paul Gaultier
René Goscinny
Hergé`,
  },
  {
    theme: "histoire",
    origin: "us",
    group: "politicien",
    list: `Al Gore
Richard Nixon
Jimmy Carter
Mike Pence
J. D. Vance | jd vance
Dick Cheney
Colin Powell
Henry Kissinger
Mitt Romney
John McCain
Robert F. Kennedy
Barry Goldwater
Lyndon B. Johnson
Gerald Ford
Rudy Giuliani
Marco Rubio
Ron DeSantis
Gavin Newsom
Zohran Mamdani
Dwight D. Eisenhower | eisenhower`,
  },
  {
    theme: "histoire",
    origin: "us",
    group: "politicienne",
    list: `Nancy Pelosi
Alexandria Ocasio-Cortez | aoc
Sarah Palin
Condoleezza Rice
Melania Trump
Jackie Kennedy | jacqueline kennedy | Jacqueline Kennedy-Onassis
Ivanka Trump
Eleanor Roosevelt
Elizabeth Warren
Angela Davis`,
  },
  {
    theme: "histoire",
    origin: "us",
    group: "historique",
    list: `Franklin D. Roosevelt | roosevelt
Theodore Roosevelt
Thomas Jefferson
Ulysses S. Grant
Thomas Edison
Henry Ford
Mark Twain
Ernest Hemingway
Walt Whitman
Amelia Earhart
Buffalo Bill
Sitting Bull
Geronimo
Harry Houdini
H. P. Lovecraft | lovecraft
John D. Rockefeller
Robert Oppenheimer | oppenheimer
J. Edgar Hoover
Lee Harvey Oswald
Ted Bundy
Orville Wright
Helen Keller
Harriet Tubman
Truman Capote
Jackson Pollock
Keith Haring
Jean-Michel Basquiat
George R. R. Martin`,
  },
  {
    theme: "histoire",
    origin: "world",
    group: "politicien",
    list: `Mikhaïl Gorbatchev
Boris Eltsine
Joseph Staline | staline
Lénine | | Vladimir Ilitch Lénine
Léon Trotski
Nikita Khrouchtchev
Mao Zedong | mao
Xi Jinping
Deng Xiaoping
Hô Chi Minh
Adolf Hitler | hitler
Benito Mussolini | mussolini
Francisco Franco | franco
Augusto Pinochet
Salvador Allende
Hugo Chávez
Nicolás Maduro
Lula | luiz inacio lula da silva | Luiz Inácio Lula da Silva
Jair Bolsonaro
Javier Milei
Silvio Berlusconi
Matteo Renzi
Tony Blair
Gordon Brown
David Cameron
Rishi Sunak
Keir Starmer
Helmut Kohl
Gerhard Schröder
Olaf Scholz
Friedrich Merz
Viktor Orbán
Recep Tayyip Erdoğan | erdogan
Mustafa Kemal Atatürk | ataturk
Benyamin Netanyahou | netanyahou, netanyahu
Yasser Arafat
Yitzhak Rabin
Saddam Hussein
Mouammar Kadhafi | kadhafi
Bachar el-Assad
Ali Khamenei
Oussama ben Laden | ben laden
Hosni Moubarak
Habib Bourguiba
Mohammed VI
Hassan II
Abdelaziz Bouteflika
Thomas Sankara
Patrice Lumumba
Robert Mugabe
Desmond Tutu
Kofi Annan
Ban Ki-moon
António Guterres
Dalaï-lama | | Tenzin Gyatso
Léon XIV
Benoît XVI
Prince William | william | William de Galles
Prince Harry | harry | Henry de Sussex
Prince Philip | | Philip Mountbatten
Philippe de Belgique | | Philippe (roi des Belges)
Juan Carlos | juan carlos ier | Juan Carlos Ier
Albert II de Monaco | albert ii
Kim Jong-il
Julian Assange
Lech Wałęsa
Narendra Modi`,
  },
  {
    theme: "histoire",
    origin: "world",
    group: "politicienne",
    list: `Jacinda Ardern
Giorgia Meloni
Ursula von der Leyen
Indira Gandhi
Golda Meir
Theresa May
Liz Truss
Sanna Marin
Aung San Suu Kyi
Benazir Bhutto
Kate Middleton | catherine middleton | Catherine Middleton
Camilla Parker Bowles | camilla
Eva Perón | evita
Malala Yousafzai
Greta Thunberg
Dilma Rousseff`,
  },
  {
    theme: "histoire",
    origin: "world",
    group: "historique",
    list: `Christophe Colomb
Magellan | fernand de magellan | Fernand de Magellan
Marco Polo
Vasco de Gama
Alexandre le Grand
Socrate
Platon
Aristote
Cléopâtre VII | cleopatre
Toutânkhamon | toutankhamon
Ramsès II
Néfertiti
Gengis Khan
Attila
Saladin
Soliman le Magnifique
Henri VIII
Élisabeth Ire | | Élisabeth Ire (reine d'Angleterre)
Reine Victoria | victoria | Victoria (reine)
Nicolas II
Raspoutine
Catherine II
Pierre le Grand | | Pierre Ier le Grand
Otto von Bismarck | bismarck
Frédéric II de Prusse
Horatio Nelson
Laurence d'Arabie | lawrence d'arabie | Thomas Edward Lawrence
Martin Luther
Galilée | | Galilée (savant)
Emiliano Zapata | zapata
Nicolas Copernic
Michel-Ange
Botticelli | sandro botticelli | Sandro Botticelli
Rembrandt
Johannes Vermeer | vermeer
Gustav Klimt
Edvard Munch
René Magritte
Vassily Kandinsky
Piet Mondrian
Francisco de Goya | goya
Diego Vélasquez
Joan Miró
Jean-Sébastien Bach | bach
Frédéric Chopin | chopin
Antonio Vivaldi | vivaldi
Richard Wagner
Piotr Ilitch Tchaïkovski | tchaikovski
Franz Liszt
Franz Schubert
Giuseppe Verdi
Léon Tolstoï | tolstoi
Fiodor Dostoïevski | dostoievski
Franz Kafka
Oscar Wilde
Charles Dickens
Jane Austen
Virginia Woolf
George Orwell
J. R. R. Tolkien | tolkien
Arthur Conan Doyle
Roald Dahl
Miguel de Cervantes
Dante | dante alighieri | Dante Alighieri
Friedrich Nietzsche
Emmanuel Kant
Alfred Nobel
Alexander Fleming
Ada Lovelace
Alan Turing
Max Planck
Niels Bohr
Dmitri Mendeleïev
Youri Gagarine
Valentina Terechkova
Anne Frank
Florence Nightingale
Mata Hari
Pancho Villa
Simón Bolívar
Carl Gustav Jung
Jésus | jesus christ | Jésus de Nazareth
Confucius
Bouddha | siddhartha gautama | Siddhartha Gautama`,
  },
  {
    theme: "histoire",
    origin: "jp",
    group: "historique",
    list: `Hirohito
Shinzō Abe
Naruhito
Yukio Mishima
Haruki Murakami
Hokusai`,
  },
  {
    theme: "tech",
    origin: "fr",
    group: "tech",
    list: `Claudie Haigneré
Jean-Loup Chrétien
Patrick Drahi
Liliane Bettencourt
Marcel Dassault
Serge Dassault
Michel-Édouard Leclerc
Carlos Ghosn
Louis Renault | | Louis Renault (industriel)
Marc Simoncini
Arthur Mensch
Yann Le Cun`,
  },
  {
    theme: "tech",
    origin: "us",
    group: "tech",
    list: `Steve Wozniak
Larry Page
Sergey Brin
Steve Ballmer
Larry Ellison
Jack Dorsey
Michael Bloomberg
Peter Thiel
Palmer Luckey
Sam Bankman-Fried
Elizabeth Holmes
Edward Snowden
Aaron Swartz
Gabe Newell
John Carmack
Marissa Mayer
Alan Shepard
John Glenn
Neil deGrasse Tyson
Carl Sagan
Richard Feynman`,
  },
  {
    theme: "tech",
    origin: "world",
    group: "tech",
    list: `Satya Nadella
Sundar Pichai
Jensen Huang
Jack Ma
Tim Berners-Lee
Pavel Durov
Daniel Ek
James Dyson
Zhang Yiming
Markus Persson | notch
Demis Hassabis
Ingvar Kamprad
Lakshmi Mittal
Enzo Ferrari
Ferdinand Porsche`,
  },
  {
    theme: "tech",
    origin: "jp",
    group: "tech",
    list: `Satoru Iwata
Akio Morita
Hidetaka Miyazaki
Soichiro Honda`,
  },
];
