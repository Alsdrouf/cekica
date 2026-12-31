import type { Origin, ThemeId } from "../backend/src/contract.ts";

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
];
