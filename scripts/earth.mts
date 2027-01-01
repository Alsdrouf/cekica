import type { MapId, ThemeId } from "./themes.mts";

type Part = {
  map: MapId;
  theme: ThemeId;
  /** Un lieu par ligne : nom | latitude | longitude | photo sur Wikimedia Commons. */
  list: string;
};

/**
 * De vrais lieux à placer sur une carte. Les noms, les points et les photos viennent de
 * Wikipédia et Wikidata, et chaque photo a été regardée : pas de carte, de drapeau ni de montage.
 */
export const earth: readonly Part[] = [
  {
    map: "monde",
    theme: "mondemonument",
    list: `
Statue de la Liberté, New York | 40.6892 | -74.0444 | f/fd/Statue_of_Liberty%2C_statue%2C_Liberty_Island%2C_New_York.jpg/1280px-Statue_of_Liberty%2C_statue%2C_Liberty_Island%2C_New_York.jpg
Pont du Golden Gate, San Francisco | 37.8197 | -122.4786 | 3/3c/GG-ftpoint-bridge-2.jpg/1280px-GG-ftpoint-bridge-2.jpg
Mont Rushmore, Dakota du Sud | 43.8801 | -103.4594 | 8/87/Mount_Rushmore_detail_view_%28100MP%29.jpg/1280px-Mount_Rushmore_detail_view_%28100MP%29.jpg
Capitole des États-Unis, Washington | 38.8897 | -77.0089 | a/a3/United_States_Capitol_west_front_edit2.jpg/1280px-United_States_Capitol_west_front_edit2.jpg
Empire State Building, New York | 40.7484 | -73.9858 | 1/10/Empire_State_Building_%28aerial_view%29.jpg
Times Square, New York | 40.7566 | -73.9863 | 3/3a/Times_Square_April_2022_by_Don_Ramey_Logan.jpg/1280px-Times_Square_April_2022_by_Don_Ramey_Logan.jpg
Panneau Hollywood, Los Angeles | 34.1342 | -118.3216 | f/f8/Hollywood_sign_in_Los_Angeles.jpg/1280px-Hollywood_sign_in_Los_Angeles.jpg
Gateway Arch, Saint-Louis | 38.6245 | -90.1847 | 0/00/St_Louis_night_expblend_cropped.jpg/1280px-St_Louis_night_expblend_cropped.jpg
Space Needle, Seattle | 47.6204 | -122.3491 | 2/23/Space_Needle_2011-07-04.jpg/1280px-Space_Needle_2011-07-04.jpg
Barrage Hoover, Nevada | 36.0161 | -114.7374 | 2/2c/Hoover_Dam_and_Black_Canyon_seen_from_the_Mike_O%27Callaghan%E2%80%93Pat_Tillman_Memorial_Bridge%2C_panorama%2C_Arizona%E2%80%93Nevada.jpg/1280px-Hoover_Dam_and_Black_Canyon_seen_from_the_Mike_O%27Callaghan%E2%80%93Pat_Tillman_Memorial_Bridge%2C_panorama%2C_Arizona%E2%80%93Nevada.jpg
Île d'Alcatraz, San Francisco | 37.8269 | -122.4231 | 6/68/Alcatraz_aerial.jpg/1280px-Alcatraz_aerial.jpg
Las Vegas Strip | 36.1169 | -115.1448 | 1/1e/The_Vegas_Strip_by_Don_Ramey_Logan.jpg/1280px-The_Vegas_Strip_by_Don_Ramey_Logan.jpg
Mission Alamo, San Antonio | 29.4258 | -98.4861 | 1/1e/Alamo_pano.jpg/1280px-Alamo_pano.jpg
Tour CN, Toronto | 43.6425 | -79.3871 | b/b7/CN_Tower_from_Puente_de_Luz%2C_Toronto%2C_Ontario%2C_2025-08-25_01.jpg/1280px-CN_Tower_from_Puente_de_Luz%2C_Toronto%2C_Ontario%2C_2025-08-25_01.jpg
Château Frontenac, Québec | 46.8118 | -71.2053 | 8/87/Fairmont_Le_Ch%C3%A2teau_Frontenac_in_2026.jpg/1280px-Fairmont_Le_Ch%C3%A2teau_Frontenac_in_2026.jpg
Chichén Itzá, Mexique | 20.6831 | -88.5686 | 8/8d/El_Castillo_Stitch_2008_Edit_1.jpg/1280px-El_Castillo_Stitch_2008_Edit_1.jpg
Teotihuacan, Mexique | 19.6917 | -98.8417 | 0/06/View_from_Pyramide_de_la_luna.jpg/1280px-View_from_Pyramide_de_la_luna.jpg
Tikal, Guatemala | 17.2221 | -89.6236 | 0/06/Tikal_Temple1_2006_08_11.JPG/1280px-Tikal_Temple1_2006_08_11.JPG
Canal de Panama | 9.1200 | -79.7500 | f/f7/Panama_Canal_Gatun_Locks.jpg/1280px-Panama_Canal_Gatun_Locks.jpg
Cathédrale de Brasilia, Brésil | -15.7983 | -47.8756 | 2/2e/Webysther_20180212160350_-_Catedral_Metropolitana_Nossa_Senhora_Aparecida.jpg/1280px-Webysther_20180212160350_-_Catedral_Metropolitana_Nossa_Senhora_Aparecida.jpg
Machu Picchu, Pérou | -13.1633 | -72.5456 | 1/13/Before_Machu_Picchu.jpg/1280px-Before_Machu_Picchu.jpg
Géoglyphes de Nazca, Pérou | -14.7167 | -75.1333 | 2/20/L%C3%ADneas_de_Nazca%2C_Nazca%2C_Per%C3%BA%2C_2015-07-29%2C_DD_58.JPG/1280px-L%C3%ADneas_de_Nazca%2C_Nazca%2C_Per%C3%BA%2C_2015-07-29%2C_DD_58.JPG
Chan Chan, Pérou | -8.1048 | -79.0730 | d/d3/Chan_Chan%2C_2023_%2832%29.jpg/1280px-Chan_Chan%2C_2023_%2832%29.jpg
Saqsaywaman, Pérou | -13.5078 | -71.9822 | f/f1/Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_36.JPG/1280px-Sacsayhuam%C3%A1n%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_36.JPG
Île de Pâques, Chili | -27.1194 | -109.3547 | c/c2/Amanecer_en_Tongariki%2C_Isla_de_Pascua_-_Flickr_-_Alanbritom.jpg/1280px-Amanecer_en_Tongariki%2C_Isla_de_Pascua_-_Flickr_-_Alanbritom.jpg
Obélisque de Buenos Aires, Argentine | -34.6036 | -58.3817 | 0/00/ObeliscoBA2015.2.jpg/1280px-ObeliscoBA2015.2.jpg
Big Ben, Londres | 51.5007 | -0.1245 | 0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg/1280px-Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg
Tower Bridge, Londres | 51.5056 | -0.0753 | 4/46/Tower_Bridge_at_dawn_24-01-2015.jpg/1280px-Tower_Bridge_at_dawn_24-01-2015.jpg
Palais de Buckingham, Londres | 51.5010 | -0.1420 | 8/8d/Buckingham_Palace_London_Morning_2020_01_%28cropped%29.jpg/1280px-Buckingham_Palace_London_Morning_2020_01_%28cropped%29.jpg
London Eye, Londres | 51.5033 | -0.1197 | a/a8/London_Eye_seen_from_the_north_bank_of_the_Thames%2C_London.jpg/1280px-London_Eye_seen_from_the_north_bank_of_the_Thames%2C_London.jpg
Stonehenge, Angleterre | 51.1789 | -1.8264 | 3/3c/Stonehenge2007_07_30.jpg/1280px-Stonehenge2007_07_30.jpg
Château d'Édimbourg, Écosse | 55.9486 | -3.2008 | 8/8f/Scotland-2016-Aerial-Edinburgh_Castle.jpg/1280px-Scotland-2016-Aerial-Edinburgh_Castle.jpg
Tour de Londres | 51.5081 | -0.0761 | e/ec/Tower_of_London_from_the_Shard_%288515883950%29.jpg/1280px-Tower_of_London_from_the_Shard_%288515883950%29.jpg
Cathédrale Saint-Paul de Londres | 51.5136 | -0.0981 | c/cb/St_Pauls_aerial_%28cropped%29.jpg/1280px-St_Pauls_aerial_%28cropped%29.jpg
Château de Windsor, Angleterre | 51.4839 | -0.6044 | 8/8f/Windsor_Castle_at_Sunset_-_Nov_2006.jpg/1280px-Windsor_Castle_at_Sunset_-_Nov_2006.jpg
Chaussée des Géants, Irlande du Nord | 55.2405 | -6.5114 | c/c0/Causeway-code_poet-4.jpg/1280px-Causeway-code_poet-4.jpg
Atomium, Bruxelles | 50.8950 | 4.3414 | 6/67/The_Atomium_during_civil_twilight_%28DSCF1135%29.jpg/1280px-The_Atomium_during_civil_twilight_%28DSCF1135%29.jpg
Grand-Place de Bruxelles | 50.8467 | 4.3525 | a/ae/Grand_Place_Bruselas_2.jpg/1280px-Grand_Place_Bruselas_2.jpg
Manneken-Pis, Bruxelles | 50.8450 | 4.3500 | c/c4/Bruxelles_Manneken_Pis_cropped.jpg/1280px-Bruxelles_Manneken_Pis_cropped.jpg
Kinderdijk, Pays-Bas | 51.8825 | 4.6494 | 9/97/Kinderdijk11.JPG
Porte de Brandebourg, Berlin | 52.5163 | 13.3777 | 8/80/Berlin_-_0266_-_16052015_-_Brandenburger_Tor.jpg/1280px-Berlin_-_0266_-_16052015_-_Brandenburger_Tor.jpg
Palais du Reichstag, Berlin | 52.5186 | 13.3760 | 0/0d/Berlin_reichstag_west_panorama_2.jpg/1280px-Berlin_reichstag_west_panorama_2.jpg
Château de Neuschwanstein, Bavière | 47.5578 | 10.7499 | e/ef/Schloss_Neuschwanstein_%2845_mm%29.jpg/1280px-Schloss_Neuschwanstein_%2845_mm%29.jpg
Cathédrale de Cologne, Allemagne | 50.9414 | 6.9577 | a/af/K%C3%B6lner_Dom_-_Westfassade_2022_ohne_Ger%C3%BCst-0968.jpg/1280px-K%C3%B6lner_Dom_-_Westfassade_2022_ohne_Ger%C3%BCst-0968.jpg
Fernsehturm de Berlin | 52.5208 | 13.4094 | f/f4/Fernsehturm%2C_Berl%C3%ADn%2C_Alemania%2C_2016-04-22%2C_DD_31-33_HDR.jpg/1280px-Fernsehturm%2C_Berl%C3%ADn%2C_Alemania%2C_2016-04-22%2C_DD_31-33_HDR.jpg
Château de Schönbrunn, Vienne | 48.1847 | 16.3118 | c/c4/Schloss_Sch%C3%B6nbrunn_Wien_2014_%28Zuschnitt_1%29.jpg/1280px-Schloss_Sch%C3%B6nbrunn_Wien_2014_%28Zuschnitt_1%29.jpg
Hallstatt, Autriche | 47.5667 | 13.6500 | b/b0/Hallstatt_-_Zentrum_.JPG/1280px-Hallstatt_-_Zentrum_.JPG
Château de Chillon, Suisse | 46.4142 | 6.9275 | 6/6d/Chillon_viewed_from_south_2021.jpg/1280px-Chillon_viewed_from_south_2021.jpg
Kapellbrücke, Lucerne | 47.0517 | 8.3076 | 3/3d/Kapellbr%C3%BCcke_Dawn.jpg/1280px-Kapellbr%C3%BCcke_Dawn.jpg
Colisée, Rome | 41.8905 | 12.4926 | d/de/Colosseo_2020.jpg/1280px-Colosseo_2020.jpg
Fontaine de Trevi, Rome | 41.9009 | 12.4832 | 0/01/Trevi_Fountain_-_Roma_cropped.jpg/1280px-Trevi_Fountain_-_Roma_cropped.jpg
Panthéon, Rome | 41.8986 | 12.4768 | e/ef/Pantheon_Rom_1_cropped.jpg/1280px-Pantheon_Rom_1_cropped.jpg
Basilique Saint-Pierre, Vatican | 41.9022 | 12.4533 | f/f5/Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg/1280px-Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg
Tour de Pise | 43.7230 | 10.3966 | 2/2a/Exterior_of_the_Leaning_Tower_%28Pisa%29_in_April_2024.jpg/1280px-Exterior_of_the_Leaning_Tower_%28Pisa%29_in_April_2024.jpg
Cathédrale Santa Maria del Fiore, Florence | 43.7732 | 11.2567 | a/a5/Catedral%2C_Florencia%2C_Italia%2C_2022-09-19%2C_DD_91.jpg/1280px-Catedral%2C_Florencia%2C_Italia%2C_2022-09-19%2C_DD_91.jpg
Ponte Vecchio, Florence | 43.7680 | 11.2532 | e/e3/Arno_River_and_Ponte_Vecchio%2C_Florence.jpg/1280px-Arno_River_and_Ponte_Vecchio%2C_Florence.jpg
Pont du Rialto, Venise | 45.4360 | 12.3284 | c/cc/Rialto_Bridge_1_%287224051360%29.jpg/1280px-Rialto_Bridge_1_%287224051360%29.jpg
Pompéi, Italie | 40.7506 | 14.4897 | 5/5f/Pompeii_%284873744179%29.jpg/1280px-Pompeii_%284873744179%29.jpg
Dôme de Milan | 45.4644 | 9.1915 | 7/70/Milan_Cathedral_from_Piazza_del_Duomo.jpg/1280px-Milan_Cathedral_from_Piazza_del_Duomo.jpg
Matera, Italie | 40.6719 | 16.5954 | 7/7f/Matera_-_View_from_Sant%27Agostino.jpg/1280px-Matera_-_View_from_Sant%27Agostino.jpg
Alberobello, Italie | 40.7833 | 17.2333 | 5/5f/Alberobello_-_View_from_Piazza_Giangirolamo_II_-_03.jpg/1280px-Alberobello_-_View_from_Piazza_Giangirolamo_II_-_03.jpg
Sagrada Família, Barcelone | 41.4034 | 2.1744 | 7/78/SF_maig_2026.jpg/1280px-SF_maig_2026.jpg
Parc Güell, Barcelone | 41.4138 | 2.1528 | b/b8/Barcelone_-_Parc_G%C3%BCell_-_Entr%C3%A9e.jpg/1280px-Barcelone_-_Parc_G%C3%BCell_-_Entr%C3%A9e.jpg
Musée Guggenheim, Bilbao | 43.2686 | -2.9343 | c/c7/Museo_Guggenheim%2C_Bilbao_%2831273245344%29.jpg/1280px-Museo_Guggenheim%2C_Bilbao_%2831273245344%29.jpg
Aqueduc de Ségovie, Espagne | 40.9480 | -4.1177 | f/f4/Aqueduct_of_Segovia_08.jpg/1280px-Aqueduct_of_Segovia_08.jpg
Mosquée-cathédrale de Cordoue | 37.8790 | -4.7795 | 6/6c/Mezquita_de_C%C3%B3rdoba_desde_el_aire_%28C%C3%B3rdoba%2C_Espa%C3%B1a%29.jpg/1280px-Mezquita_de_C%C3%B3rdoba_desde_el_aire_%28C%C3%B3rdoba%2C_Espa%C3%B1a%29.jpg
Cathédrale de Saint-Jacques-de-Compostelle, Espagne | 42.8806 | -8.5446 | a/a9/Santiago_cathedral_2021.jpg/1280px-Santiago_cathedral_2021.jpg
Place d'Espagne, Séville | 37.3770 | -5.9873 | b/b6/Plaza_de_Espa%C3%B1a_%28Sevilla%29_-_01.jpg/1280px-Plaza_de_Espa%C3%B1a_%28Sevilla%29_-_01.jpg
Tour de Belém, Lisbonne | 38.6914 | -9.2158 | f/fa/Bel%C3%A9m_Tower_in_Lisbon%2C_Portugal.jpg/1280px-Bel%C3%A9m_Tower_in_Lisbon%2C_Portugal.jpg
Palais national de Pena, Sintra | 38.7875 | -9.3903 | 3/3e/Sintra_-_Palacio_da_Pena_%2820332995770%29.jpg/1280px-Sintra_-_Palacio_da_Pena_%2820332995770%29.jpg
Pont Dom-Luís, Porto | 41.1399 | -8.6093 | e/e8/Puente_Don_Luis_I%2C_Oporto%2C_Portugal%2C_2012-05-09%2C_DD_02.JPG/1280px-Puente_Don_Luis_I%2C_Oporto%2C_Portugal%2C_2012-05-09%2C_DD_02.JPG
Acropole d'Athènes | 37.9715 | 23.7265 | c/c6/Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg/1280px-Attica_06-13_Athens_50_View_from_Philopappos_-_Acropolis_Hill.jpg
Parthénon, Athènes | 37.9715 | 23.7267 | d/da/The_Parthenon_in_Athens.jpg
Cnossos, Crète | 35.2983 | 25.1622 | e/ea/Knossos_-_North_Portico_02.jpg/1280px-Knossos_-_North_Portico_02.jpg
Delphes, Grèce | 38.4830 | 22.5010 | d/d4/Delphi_Composite.jpg
Santorin, Grèce | 36.3880 | 25.4598 | 2/22/Santor%C3%ADni_aerial.jpg/1280px-Santor%C3%ADni_aerial.jpg
Dubrovnik, Croatie | 42.6408 | 18.1089 | 6/67/The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg/1280px-The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg
Palais de Dioclétien, Split | 43.5081 | 16.4397 | 1/1c/View_of_Diocletian%27s_Palace%2C_Split_01.jpg/1280px-View_of_Diocletian%27s_Palace%2C_Split_01.jpg
Stari Most, Mostar | 43.3371 | 17.8148 | d/d7/Mostar_Old_Town_Panorama_2007.jpg/1280px-Mostar_Old_Town_Panorama_2007.jpg
Pont Charles, Prague | 50.0864 | 14.4117 | a/a3/Puente_Carlos%2C_Praga%2C_Rep%C3%BAblica_Checa%2C_2022-07-02%2C_DD_215.jpg/1280px-Puente_Carlos%2C_Praga%2C_Rep%C3%BAblica_Checa%2C_2022-07-02%2C_DD_215.jpg
Château de Prague | 50.0898 | 14.3984 | e/e8/Chateau_de_Prague.jpg/1280px-Chateau_de_Prague.jpg
Parlement hongrois, Budapest | 47.5071 | 19.0454 | 2/29/Budapeszt-parlament.jpg/1280px-Budapeszt-parlament.jpg
Bastion des pêcheurs, Budapest | 47.5028 | 19.0344 | 4/4f/20190502_Baszta_Rybacka_w_Budapeszcie_1026_1969_DxO.jpg/1280px-20190502_Baszta_Rybacka_w_Budapeszcie_1026_1969_DxO.jpg
Château de Bran, Roumanie | 45.5150 | 25.3672 | 1/17/Castelul_Bran2.jpg/1280px-Castelul_Bran2.jpg
Palais du Parlement, Bucarest | 44.4275 | 26.0875 | 6/60/Avenida_de_la_Uni%C3%B3n%2C_Bucarest%2C_Ruman%C3%ADa%2C_2016-05-29%2C_DD_57.jpg/1280px-Avenida_de_la_Uni%C3%B3n%2C_Bucarest%2C_Ruman%C3%ADa%2C_2016-05-29%2C_DD_57.jpg
Château du Wawel, Cracovie | 50.0544 | 19.9366 | 8/87/Wawel_%284%29.jpg/1280px-Wawel_%284%29.jpg
Cathédrale Saint-Basile, Moscou | 55.7525 | 37.6231 | 9/9e/Moscow_05-2012_StBasilCathedral.jpg/1280px-Moscow_05-2012_StBasilCathedral.jpg
Kremlin de Moscou | 55.7525 | 37.6171 | f/f5/Moscow_05-2012_Kremlin_22.jpg/1280px-Moscow_05-2012_Kremlin_22.jpg
Palais d'Hiver, Saint-Pétersbourg | 59.9403 | 30.3139 | 7/75/Winter_Palace_Panorama_2.jpg/1280px-Winter_Palace_Panorama_2.jpg
Peterhof, Saint-Pétersbourg | 59.8830 | 29.9000 | b/ba/Grand_Cascade_of_Peterhof_01.jpg/1280px-Grand_Cascade_of_Peterhof_01.jpg
Centrale nucléaire de Tchernobyl, Ukraine | 51.3892 | 30.0993 | 7/73/Chernobyl_NPP_Site_Panorama_with_NSC_Construction_-_June_2013.jpg/1280px-Chernobyl_NPP_Site_Panorama_with_NSC_Construction_-_June_2013.jpg
Pont de l'Øresund, Danemark et Suède | 55.5753 | 12.8269 | 0/06/%C3%96resundsbron_fr%C3%A5n_Lernacken.jpg/1280px-%C3%96resundsbron_fr%C3%A5n_Lernacken.jpg
Musée Vasa, Stockholm | 59.3279 | 18.0914 | 4/43/Stockholm_Vasa_Museum_and_Nordic_Museum_09.jpg/1280px-Stockholm_Vasa_Museum_and_Nordic_Museum_09.jpg
Bryggen, Bergen | 60.3975 | 5.3233 | e/e3/Bryggen_%286-2007%29.jpg
Hallgrímskirkja, Reykjavik | 64.1418 | -21.9268 | a/a6/Hallgr%C3%ADmskirkja_%2816282067598%29.jpg/1280px-Hallgr%C3%ADmskirkja_%2816282067598%29.jpg
Sainte-Sophie, Istanbul | 41.0085 | 28.9800 | 4/4a/Hagia_Sophia_%28228968325%29.jpeg/1280px-Hagia_Sophia_%28228968325%29.jpeg
Mosquée bleue, Istanbul | 41.0053 | 28.9768 | 0/03/Istanbul_%2834223582516%29_%28cropped%29.jpg/1280px-Istanbul_%2834223582516%29_%28cropped%29.jpg
Pamukkale, Turquie | 37.9239 | 29.1233 | d/de/Pamukkale_30.jpg/1280px-Pamukkale_30.jpg
Éphèse, Turquie | 37.9417 | 27.3433 | 8/84/Ephesus_Celsus_Library_Fa%C3%A7ade.jpg/1280px-Ephesus_Celsus_Library_Fa%C3%A7ade.jpg
Göbekli Tepe, Turquie | 37.2230 | 38.9224 | d/d5/G%C3%B6bekli_Tepe%2C_Urfa.jpg/1280px-G%C3%B6bekli_Tepe%2C_Urfa.jpg
Nemrut Dağı, Turquie | 37.9808 | 38.7411 | a/a1/NemrutTumulusundAufstieg.jpg/1280px-NemrutTumulusundAufstieg.jpg
Dôme du Rocher, Jérusalem | 31.7781 | 35.2353 | c/c3/Jerusalem_DomeoftheRock_J65.JPG/1280px-Jerusalem_DomeoftheRock_J65.JPG
Mur des Lamentations, Jérusalem | 31.7769 | 35.2343 | 8/82/Klagemauer.JPG/1280px-Klagemauer.JPG
Massada, Israël | 31.3156 | 35.3536 | 1/14/Israel-2013-Aerial_21-Masada.jpg/1280px-Israel-2013-Aerial_21-Masada.jpg
Pétra, Jordanie | 30.3292 | 35.4436 | 2/23/View_of_Petra.jpg/1280px-View_of_Petra.jpg
Palmyre, Syrie | 34.5542 | 38.2667 | c/cd/Palmyra%2C_Syria_-_2.jpg/1280px-Palmyra%2C_Syria_-_2.jpg
Baalbek, Liban | 34.0069 | 36.2039 | c/c0/Baalbek-109914.jpg/1280px-Baalbek-109914.jpg
Burj al-Arab, Dubaï | 25.1411 | 55.1856 | 1/1c/Burj_Al_Arab_and_Jumeirah_Beach_%289601659067%29.jpg/1280px-Burj_Al_Arab_and_Jumeirah_Beach_%289601659067%29.jpg
Mosquée Cheikh Zayed, Abou Dabi | 24.4120 | 54.4740 | 0/01/Sheikh_Zayed_Mosque_Silhouette.jpg/1280px-Sheikh_Zayed_Mosque_Silhouette.jpg
Mosquée al-Haram, La Mecque | 21.4220 | 39.8260 | 3/3f/Great_Mosque_of_Mecca1.jpg/1280px-Great_Mosque_of_Mecca1.jpg
Kaaba, La Mecque | 21.4225 | 39.8262 | 3/3d/The_Kabah_in_the_Grand_Mosque_of_Makkah_from_the_second_floor%2C_Saudi_Arabia_%282%29_%2852500916902%29.jpg/1280px-The_Kabah_in_the_Grand_Mosque_of_Makkah_from_the_second_floor%2C_Saudi_Arabia_%282%29_%2852500916902%29.jpg
Place Naghch-e Djahan, Ispahan | 32.6582 | 51.6773 | a/aa/%D9%86%D9%82%D8%B4_%D8%AC%D9%87%D8%A7%D9%86%DB%B1.jpg/1280px-%D9%86%D9%82%D8%B4_%D8%AC%D9%87%D8%A7%D9%86%DB%B1.jpg
Pyramide de Khéops, Gizeh | 29.9789 | 31.1339 | a/a0/Great_Pyramid_of_Giza.jpg/1280px-Great_Pyramid_of_Giza.jpg
Sphinx de Gizeh | 29.9753 | 31.1378 | 1/18/The_amazing_Sphinx.jpg/1280px-The_amazing_Sphinx.jpg
Temples d'Abou Simbel, Égypte | 22.3371 | 31.6261 | 6/63/Panorama_Abu_Simbel_crop.jpg/1280px-Panorama_Abu_Simbel_crop.jpg
Leptis Magna, Libye | 32.6350 | 14.2986 | 1/1f/00IMGL4379.jpg/1280px-00IMGL4379.jpg
Amphithéâtre d'El Jem, Tunisie | 35.2964 | 10.7069 | 3/36/Anfiteatro%2C_El_Jem%2C_T%C3%BAnez%2C_2016-09-04%2C_DD_55-66_HDR_PAN.jpg/1280px-Anfiteatro%2C_El_Jem%2C_T%C3%BAnez%2C_2016-09-04%2C_DD_55-66_HDR_PAN.jpg
Mosquée Hassan-II, Casablanca | 33.6085 | -7.6326 | https://thumb.wikimedia.org/wikipedia/fr/thumb/f/fc/Mosqu%C3%A9e_Hassan_II_-_2016-04-13.jpg/1280px-Mosqu%C3%A9e_Hassan_II_-_2016-04-13.jpg
Ksar d'Aït-ben-Haddou, Maroc | 31.0472 | -7.1289 | d/d5/Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg/1280px-Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg
Place Jemaa el-Fna, Marrakech | 31.6260 | -7.9891 | 7/79/Djemaa_el_Fna.jpg/1280px-Djemaa_el_Fna.jpg
Chefchaouen, Maroc | 35.1714 | -5.2697 | e/e3/CHEFCHAOUEN_KASBAH.jpg
Grande mosquée de Djenné, Mali | 13.9052 | -4.5553 | c/ce/Great_Mosque_of_Djenn%C3%A9_1.jpg
Monument de la Renaissance africaine, Dakar | 14.7222 | -17.4950 | 1/12/African_Renaissance_Monument_%285502494604%29.jpg/1280px-African_Renaissance_Monument_%285502494604%29.jpg
Basilique de Yamoussoukro, Côte d'Ivoire | 6.8112 | -5.2970 | https://thumb.wikimedia.org/wikipedia/fr/thumb/6/64/Basilique_Notre-Dame_de_la_Paix_Yamoussoukro.jpg/1280px-Basilique_Notre-Dame_de_la_Paix_Yamoussoukro.jpg
Lalibela, Éthiopie | 12.0300 | 39.0400 | 0/0a/Lalibela_Village.jpg/1280px-Lalibela_Village.jpg
Grand Zimbabwe | -20.2733 | 30.9330 | 1/18/Great-Zimbabwe.jpg/1280px-Great-Zimbabwe.jpg
Robben Island, Afrique du Sud | -33.8067 | 18.3662 | 2/24/Robben_Island_-_Cape_Town%2C_South_Africa_%283883849594%29.jpg/1280px-Robben_Island_-_Cape_Town%2C_South_Africa_%283883849594%29.jpg
Taj Mahal, Agra | 27.1750 | 78.0419 | b/bd/Taj_Mahal%2C_Agra%2C_India_edit3.jpg/1280px-Taj_Mahal%2C_Agra%2C_India_edit3.jpg
Harmandir Sahib, Amritsar | 31.6199 | 74.8765 | 4/4d/Hamandir_Sahib_%28Golden_Temple%29.jpg/1280px-Hamandir_Sahib_%28Golden_Temple%29.jpg
Palais des vents, Jaipur | 26.9239 | 75.8267 | 3/37/Hawa_Mahal_2011.jpg/1280px-Hawa_Mahal_2011.jpg
Fort d'Amber, Jaipur | 26.9859 | 75.8507 | 3/3e/Amber_Palace-View_from_Maothi_Lake-20131017.jpg/1280px-Amber_Palace-View_from_Maothi_Lake-20131017.jpg
Temple du Lotus, New Delhi | 28.5531 | 77.2587 | d/d3/Lotus_temple_Delhi.jpg/1280px-Lotus_temple_Delhi.jpg
Khajurâho, Inde | 24.8500 | 79.9300 | 7/7a/Khajuraho_140.jpg/1280px-Khajuraho_140.jpg
Hampi, Inde | 15.3333 | 76.4667 | 0/02/Hampi-Old-And-New.jpg/1280px-Hampi-Old-And-New.jpg
Ellorâ, Inde | 20.0264 | 75.1792 | 8/87/Kailasha_temple_at_ellora.JPG
Bodnath, Katmandou | 27.7215 | 85.3618 | 1/1f/Surrounding_Buddha.jpg/1280px-Surrounding_Buddha.jpg
Palais du Potala, Lhassa | 29.6579 | 91.1172 | d/dd/Potala_Palace%2C_August_2009.jpg/1280px-Potala_Palace%2C_August_2009.jpg
Taktshang, Bhoutan | 27.4917 | 89.3633 | 0/0c/Taktshang_cropped.jpg/1280px-Taktshang_cropped.jpg
Grande Muraille, Chine | 40.3347 | 116.0450 | f/fa/Great_Wall_of_China_July_2006.JPG/1280px-Great_Wall_of_China_July_2006.JPG
Cité interdite, Pékin | 39.9147 | 116.3906 | e/e0/%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD_%2820315852831%29-_cropped.jpg/1280px-%E6%99%AF%E5%B1%B1%E5%85%AC%E5%9B%AD_%2820315852831%29-_cropped.jpg
Stade national de Pékin | 39.9917 | 116.3906 | 4/44/Beijing_national_stadium_4.jpg/1280px-Beijing_national_stadium_4.jpg
Armée de terre cuite, Xi'an | 34.3849 | 109.2731 | b/b5/A_rank_of_terracotta_soldiers.jpg/1280px-A_rank_of_terracotta_soldiers.jpg
Grand Bouddha de Leshan, Chine | 29.5470 | 103.7692 | 3/38/Leshan_Buddha_Statue_View.JPG/1280px-Leshan_Buddha_Statue_View.JPG
Tour de Canton | 23.1091 | 113.3192 | 7/79/Canton_tower_in_asian_games_opening_ceremony.jpg/1280px-Canton_tower_in_asian_games_opening_ceremony.jpg
Taipei 101, Taïwan | 25.0336 | 121.5650 | 0/02/Taipei_101_in_2019.jpg
Gyeongbokgung, Séoul | 37.5799 | 126.9768 | b/be/%EC%97%AD%EC%82%AC%EC%86%8D%EC%9C%BC%EB%A1%9C.jpg/1280px-%EC%97%AD%EC%82%AC%EC%86%8D%EC%9C%BC%EB%A1%9C.jpg
Hôtel Ryugyong, Pyongyang | 39.0364 | 125.7306 | a/a5/Pr%C3%A1zdn%C3%A9_slnice_a_rozestav%C4%9Bn%C3%BD_hotel_Ryugyong_-_panoramio.jpg/1280px-Pr%C3%A1zdn%C3%A9_slnice_a_rozestav%C4%9Bn%C3%BD_hotel_Ryugyong_-_panoramio.jpg
Tokyo Skytree | 35.7101 | 139.8107 | f/fa/Tokyo_Skytree_2023_2.jpg/1280px-Tokyo_Skytree_2023_2.jpg
Tour de Tokyo | 35.6586 | 139.7456 | 3/3f/Tokyo_Tower_20060211.JPG/1280px-Tokyo_Tower_20060211.JPG
Fushimi Inari-taisha, Kyoto | 34.9672 | 135.7728 | 1/16/KyotoFushimiInariLarge.jpg/1280px-KyotoFushimiInariLarge.jpg
Kinkaku-ji, Kyoto | 35.0395 | 135.7284 | d/de/Water_reflection_of_Kinkaku-ji_Temple_a_sunny_day%2C_Kyoto%2C_Japan.jpg/1280px-Water_reflection_of_Kinkaku-ji_Temple_a_sunny_day%2C_Kyoto%2C_Japan.jpg
Château de Himeji, Japon | 34.8394 | 134.6939 | c/c1/Himeji_castle_in_may_2015.jpg/1280px-Himeji_castle_in_may_2015.jpg
Dôme de Genbaku, Hiroshima | 34.3956 | 132.4536 | 7/77/Genbaku_Dome04-r.JPG/1280px-Genbaku_Dome04-r.JPG
Château d'Osaka | 34.6874 | 135.5258 | 1/15/Nishinomaru_Garden_Osaka_Castle06s4s4272.jpg/1280px-Nishinomaru_Garden_Osaka_Castle06s4s4272.jpg
Itsukushima-jinja, Japon | 34.2962 | 132.3195 | 0/0e/Itsukushima_Gate.jpg/1280px-Itsukushima_Gate.jpg
Angkor Vat, Cambodge | 13.4125 | 103.8668 | 3/3b/Angkor_wat_2025_reflet.jpg/1280px-Angkor_wat_2025_reflet.jpg
Bayon, Cambodge | 13.4411 | 103.8586 | f/fa/Bayon%2C_Angkor_Thom%2C_Camboya%2C_2013-08-17%2C_DD_37.JPG/1280px-Bayon%2C_Angkor_Thom%2C_Camboya%2C_2013-08-17%2C_DD_37.JPG
Wat Arun, Bangkok | 13.7437 | 100.4889 | 5/54/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%81%E0%B8%88%E0%B9%89%E0%B8%871.jpg/1280px-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B9%81%E0%B8%88%E0%B9%89%E0%B8%871.jpg
Palais royal, Bangkok | 13.7501 | 100.4920 | 8/85/0005574-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%A3%E0%B8%A1%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%B1%E0%B8%87%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A3%E0%B8%B2%E0%B8%A8%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1.jpg/1280px-0005574-%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%A3%E0%B8%A1%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%A7%E0%B8%B1%E0%B8%87%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%A3%E0%B8%B1%E0%B8%95%E0%B8%99%E0%B8%A3%E0%B8%B2%E0%B8%A8%E0%B8%94%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%A1.jpg
Ayutthaya, Thaïlande | 14.3478 | 100.5606 | a/a2/%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%AA%E0%B8%A3%E0%B8%A3%E0%B9%80%E0%B8%9E%E0%B8%8A%E0%B8%8D%E0%B9%8C348.jpg/1280px-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%A8%E0%B8%A3%E0%B8%B5%E0%B8%AA%E0%B8%A3%E0%B8%A3%E0%B9%80%E0%B8%9E%E0%B8%8A%E0%B8%8D%E0%B9%8C348.jpg
Tours Petronas, Kuala Lumpur | 3.1578 | 101.7117 | 7/74/Kuala_Lumpur_-_panoramio_%2818%29.jpg/1280px-Kuala_Lumpur_-_panoramio_%2818%29.jpg
Grottes de Batu, Malaisie | 3.2374 | 101.6839 | 3/39/Batu_caves-_vue_d%27ensemble_de_la_montagne.jpg/1280px-Batu_caves-_vue_d%27ensemble_de_la_montagne.jpg
Marina Bay Sands, Singapour | 1.2825 | 103.8600 | 3/33/Marina_Bay_Sands_Hotel_3_%2831345110894%29.jpg/1280px-Marina_Bay_Sands_Hotel_3_%2831345110894%29.jpg
Merlion, Singapour | 1.2868 | 103.8544 | 8/81/Singapore_Merlion_BCT.jpg/1280px-Singapore_Merlion_BCT.jpg
Temple de Borobudur, Java | -7.6079 | 110.2038 | b/bf/Borobudur_Northwest_View.jpg
Temple de Prambanan, Java | -7.7522 | 110.4917 | d/d1/Prambanan_Complex_1.jpg/1280px-Prambanan_Complex_1.jpg
Tanah Lot, Bali | -8.6211 | 115.0867 | 6/64/Tanah-Lot_Bali_Indonesia_Pura-Tanah-Lot-01.jpg/1280px-Tanah-Lot_Bali_Indonesia_Pura-Tanah-Lot-01.jpg
Pagode Shwedagon, Rangoun | 16.7983 | 96.1494 | a/a3/Yangon_-_Shwedagon_Pagoda_03.jpg/1280px-Yangon_-_Shwedagon_Pagoda_03.jpg
Hội An, Viêt Nam | 15.8777 | 108.3327 | 0/01/Hoi_An_%28I%29.jpg/1280px-Hoi_An_%28I%29.jpg
Opéra de Sydney | -33.8571 | 151.2149 | 9/92/Sydney_Opera_House_from_Circular_Quay%2C_2023%2C_10.jpg/1280px-Sydney_Opera_House_from_Circular_Quay%2C_2023%2C_10.jpg
Château de Kilkenny, Irlande | 52.6503 | -7.2492 | 1/18/Kilkenny-castle.jpg
Rock of Cashel, Irlande | 52.5200 | -7.8903 | 8/81/Cashel_rock.jpg/1280px-Cashel_rock.jpg
Eilean Donan, Écosse | 57.2740 | -5.5161 | 6/67/Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg/1280px-Eilean_Donan_Castle%2C_Scotland_-_Jan_2011.jpg
Viaduc de Glenfinnan, Écosse | 56.8763 | -5.4316 | 1/17/Glenfinnan_Viaduct.jpg/1280px-Glenfinnan_Viaduct.jpg
Château de Bled, Slovénie | 46.3697 | 14.1006 | 3/3c/4260_Bled%2C_Slovenia_-_panoramio.jpg/1280px-4260_Bled%2C_Slovenia_-_panoramio.jpg
Château de Predjama, Slovénie | 45.8156 | 14.1266 | 0/0e/H%C3%B6hlenburg_Predjama_in_Slovenien.jpg/1280px-H%C3%B6hlenburg_Predjama_in_Slovenien.jpg
Monastère de Rila, Bulgarie | 42.1332 | 23.3404 | b/b6/Rila_klooster.jpeg/1280px-Rila_klooster.jpeg
La Valette, Malte | 35.8978 | 14.5125 | 2/29/Malta%2C_2010_-_panoramio_-_Bengt_Nyman_%2823%29.jpg/1280px-Malta%2C_2010_-_panoramio_-_Bengt_Nyman_%2823%29.jpg
Tallinn, Estonie | 59.4333 | 24.7306 | 9/92/Tallinna_vanalinn_2015.jpg/1280px-Tallinna_vanalinn_2015.jpg
Château de Trakai, Lituanie | 54.6520 | 24.9340 | a/ac/Trakai_Traku_Salos_Pilis_03.jpg/1280px-Trakai_Traku_Salos_Pilis_03.jpg
Tour Azadi, Téhéran | 35.6994 | 51.3378 | 3/3e/Azadi_Tower%2C_Tehran.jpg/1280px-Azadi_Tower%2C_Tehran.jpg
Kuwait Towers, Koweït | 29.3900 | 48.0031 | d/df/Kuwait_towers.jpg/1280px-Kuwait_towers.jpg
Derinkuyu, Turquie | 38.3833 | 34.7500 | a/aa/Derinkuyu_Underground_City.JPG/1280px-Derinkuyu_Underground_City.JPG
Palenque, Mexique | 17.4842 | -92.0464 | 5/50/055_Palenque_Pakal_Maji_%2829%29.JPG/1280px-055_Palenque_Pakal_Maji_%2829%29.JPG
Tulum, Mexique | 20.2147 | -87.4289 | 8/85/Tulum_2.jpg/1280px-Tulum_2.jpg
Christ Rédempteur, Rio de Janeiro | -22.9519 | -43.2106 | 4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg/1280px-Christ_the_Redeemer_-_Cristo_Redentor.jpg
Mur d'Hadrien, Angleterre | 55.0167 | -2.2833 | 3/3a/Section_of_Hadrian%27s_Wall_1.jpg/1280px-Section_of_Hadrian%27s_Wall_1.jpg
Place Saint-Marc, Venise | 45.4339 | 12.3381 | 1/17/Piazza_San_Marco_%28Venice%29_at_night-msu-2021-6449-.jpg/1280px-Piazza_San_Marco_%28Venice%29_at_night-msu-2021-6449-.jpg
Alhambra, Grenade | 37.1775 | -3.5900 | 1/1e/Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg/1280px-Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg
Météores, Grèce | 39.7142 | 21.6311 | 7/7c/Meteora%27s_monastery_2.jpg/1280px-Meteora%27s_monastery_2.jpg
Statue de la Mère-Patrie, Kiev | 50.4265 | 30.5632 | https://thumb.wikimedia.org/wikipedia/en/thumb/4/43/%C2%AB%D0%91%D0%B0%D1%82%D1%8C%D0%BA%D1%96%D0%B2%D1%89%D0%B8%D0%BD%D0%B0-%D0%9C%D0%B0%D1%82%D0%B8_%D0%BD%D0%B0_%D1%84%D0%BE%D0%BD%D1%96_%D0%BF%D0%BE%D1%85%D0%BC%D1%83%D1%80%D0%BE%D0%B3%D0%BE_%D0%BD%D0%B5%D0%B1%D0%B0%C2%BB.jpg/1280px-%C2%AB%D0%91%D0%B0%D1%82%D1%8C%D0%BA%D1%96%D0%B2%D1%89%D0%B8%D0%BD%D0%B0-%D0%9C%D0%B0%D1%82%D0%B8_%D0%BD%D0%B0_%D1%84%D0%BE%D0%BD%D1%96_%D0%BF%D0%BE%D1%85%D0%BC%D1%83%D1%80%D0%BE%D0%B3%D0%BE_%D0%BD%D0%B5%D0%B1%D0%B0%C2%BB.jpg
Opéra d'Oslo | 59.9069 | 10.7536 | 3/39/Oslo_Opera_House_-_2025.jpg/1280px-Oslo_Opera_House_-_2025.jpg
Registan, Samarcande | 39.6547 | 66.9756 | 8/8c/RegistanSquare_Samarkand.jpg/1280px-RegistanSquare_Samarkand.jpg
Temple de Karnak, Louxor | 25.7183 | 32.6583 | 6/60/Temple_de_Louxor_68.jpg/1280px-Temple_de_Louxor_68.jpg
Porte de l'Inde, Bombay | 18.9220 | 72.8347 | 3/3a/Mumbai_03-2016_30_Gateway_of_India.jpg/1280px-Mumbai_03-2016_30_Gateway_of_India.jpg
Tour Perle de l'Orient, Shanghai | 31.2417 | 121.4947 | 6/6d/Oriental_Pearl_Tower_20251126.jpg/1280px-Oriental_Pearl_Tower_20251126.jpg
Rizières de Longsheng, Chine | 25.7500 | 110.1333 | d/d7/LongshengRiceTerrace.jpg/1280px-LongshengRiceTerrace.jpg
Tour N de Séoul | 37.5512 | 126.9883 | https://upload.wikimedia.org/wikipedia/en/a/a6/NamsanTower_%28Cropped%29.jpeg
Temples de Bagan, Birmanie | 21.1725 | 94.8600 | 8/89/Bagan%2C_Burma.jpg/1280px-Bagan%2C_Burma.jpg
Pont d'Or, Viêt Nam | 15.9949 | 107.9963 | e/ee/Golden_Bridge_Vietnam.jpg/1280px-Golden_Bridge_Vietnam.jpg
Harbour Bridge, Sydney | -33.8522 | 151.2106 | 5/55/Sydney_Harbour_Bridge-16_October_2025.jpg/1280px-Sydney_Harbour_Bridge-16_October_2025.jpg
Hobbiton, Nouvelle-Zélande | -37.8575 | 175.6797 | c/ca/Waterhouse_Lake_Front.jpg/1280px-Waterhouse_Lake_Front.jpg
Sky Tower, Auckland | -36.8485 | 174.7623 | f/f6/Sky_Tower%2C_Auckland_-_0206_%28cropped%29.jpg/1280px-Sky_Tower%2C_Auckland_-_0206_%28cropped%29.jpg
Maison des Têtes noires, Riga | 56.9472 | 24.1069 | 0/03/House_of_Blackheads_at_Dusk_3%2C_Riga%2C_Latvia_-_Diliff.jpg/1280px-House_of_Blackheads_at_Dusk_3%2C_Riga%2C_Latvia_-_Diliff.jpg
Vallée des Rois, Louxor | 25.7408 | 32.6022 | 0/0c/Luxor%2C_Tal_der_K%C3%B6nige_%281995%2C_860x605%29.jpg
`,
  },
  {
    map: "monde",
    theme: "mondenature",
    list: `
Grand Canyon, Arizona | 36.1000 | -113.2333 | 2/25/Grand_Canyon_North.jpg/1280px-Grand_Canyon_North.jpg
Antelope Canyon, Arizona | 36.8578 | -111.3722 | 3/32/Lower_Antelope_Canyon_478.jpg/1280px-Lower_Antelope_Canyon_478.jpg
Half Dome, Californie | 37.7458 | -119.5331 | d/d6/Half_Dome_from_Glacier_Point%2C_Yosemite_NP_-_Diliff.jpg/1280px-Half_Dome_from_Glacier_Point%2C_Yosemite_NP_-_Diliff.jpg
Vallée de la Mort, Californie | 36.2433 | -116.8333 | 4/44/Badwater_Desolation.jpg/1280px-Badwater_Desolation.jpg
Grand Prismatic Spring, Yellowstone | 44.5251 | -110.8382 | 0/0b/Aerial_image_of_Grand_Prismatic_Spring_%28view_from_the_south%29.jpg/1280px-Aerial_image_of_Grand_Prismatic_Spring_%28view_from_the_south%29.jpg
Devils Tower, Wyoming | 44.5904 | -104.7149 | 4/46/Devils_Tower_CROP.jpg/1280px-Devils_Tower_CROP.jpg
Delicate Arch, Utah | 38.7436 | -109.4994 | 5/52/Delicate_Arch_in_Arches_National_Park_3.jpg/1280px-Delicate_Arch_in_Arches_National_Park_3.jpg
Parc national de Bryce Canyon, Utah | 37.6389 | -112.1701 | 4/4d/USA_10654_Bryce_Canyon_Luca_Galuzzi_2007.jpg/1280px-USA_10654_Bryce_Canyon_Luca_Galuzzi_2007.jpg
Parc national des White Sands, Nouveau-Mexique | 32.7797 | -106.1717 | 6/6a/Balloon_Rally_White_Sands_NM.jpg/1280px-Balloon_Rally_White_Sands_NM.jpg
Denali, Alaska | 63.0695 | -151.0074 | 9/91/Wonder_Lake_and_Denali.jpg/1280px-Wonder_Lake_and_Denali.jpg
Everglades, Floride | 26.0000 | -80.7000 | 3/36/Everglades_Sawgrass_Prairie_Moni3.JPG/1280px-Everglades_Sawgrass_Prairie_Moni3.JPG
Chutes du Niagara, États-Unis et Canada | 43.0795 | -79.0747 | 5/56/Niagara_Falls_Sunset_%28cropped%29.jpg/1280px-Niagara_Falls_Sunset_%28cropped%29.jpg
Lac Moraine, Canada | 51.3253 | -116.1834 | 5/5f/Lac_Moraine.jpg/1280px-Lac_Moraine.jpg
Rocher Percé, Québec | 48.5239 | -64.1994 | 1/1c/Perc%C3%A9%2C_Quebec%2C_Canada_2.jpg/1280px-Perc%C3%A9%2C_Quebec%2C_Canada_2.jpg
Mont Saint Helens, État de Washington | 46.1914 | -122.1956 | c/cc/Mount_St._Helens6.jpg/1280px-Mount_St._Helens6.jpg
Crater Lake, Oregon | 42.9300 | -122.1200 | e/ee/Day_181_-_Crater_Lake%2C_Oregon_%2818695528363%29.jpg/1280px-Day_181_-_Crater_Lake%2C_Oregon_%2818695528363%29.jpg
Popocatepetl, Mexique | 19.0188 | -98.6202 | a/a5/Mexico-Popocatepetl.jpg/1280px-Mexico-Popocatepetl.jpg
Salto Ángel, Venezuela | 5.9675 | -62.5356 | b/b6/Salto_angel_descubierto.jpg/1280px-Salto_angel_descubierto.jpg
Mont Roraima, Venezuela | 5.1410 | -60.7638 | 3/35/Roraima3_%2879%29.JPG/1280px-Roraima3_%2879%29.JPG
Cotopaxi, Équateur | -0.6801 | -78.4380 | 7/74/V%C3%B3lcan_Cotopaxi.jpg
Chimborazo, Équateur | -1.4640 | -78.8150 | 9/92/David_Torres_Costales_Chimborazo_Riobamba_Ecuador_Monta%C3%B1a_Mas_Alta_del_Mundo.jpg/1280px-David_Torres_Costales_Chimborazo_Riobamba_Ecuador_Monta%C3%B1a_Mas_Alta_del_Mundo.jpg
Lac Titicaca, Pérou et Bolivie | -15.8333 | -69.3333 | d/d3/Lake_Titicaca_on_the_Andes_from_Bolivia.jpg
Vinicunca, Pérou | -13.8694 | -71.3031 | 4/4c/Vinicunca.jpg/1280px-Vinicunca.jpg
Huacachina, Pérou | -14.0875 | -75.7633 | 5/57/Oasis_Huacachina.JPG/1280px-Oasis_Huacachina.JPG
Parc national Torres del Paine, Chili | -51.0389 | -73.1244 | 5/52/Torres_del_Paine.jpg/1280px-Torres_del_Paine.jpg
Glacier Perito Moreno, Argentine | -50.5019 | -73.1530 | 5/5c/Perito_Moreno_Glacier_Patagonia_Argentina_Luca_Galuzzi_2005.JPG/1280px-Perito_Moreno_Glacier_Patagonia_Argentina_Luca_Galuzzi_2005.JPG
Fitz Roy, Patagonie | -49.2711 | -73.0431 | 7/7a/Fitz_Roy_2.jpg/1280px-Fitz_Roy_2.jpg
Aconcagua, Argentine | -32.6533 | -70.0111 | c/c8/Aconcagua_13.JPG/1280px-Aconcagua_13.JPG
Chutes d'Iguazú, Argentine et Brésil | -25.6959 | -54.4369 | 8/83/Iguacu-004.jpg/1280px-Iguacu-004.jpg
Parc national des Lençóis Maranhenses, Brésil | -2.5333 | -43.1167 | 9/97/Lencois_Maranhenses_8.jpg/1280px-Lencois_Maranhenses_8.jpg
Falaises de Moher, Irlande | 52.9724 | -9.4296 | 5/51/Ireland_CliffsMoher.JPG/1280px-Ireland_CliffsMoher.JPG
Loch Ness, Écosse | 57.2889 | -4.4625 | 5/51/LochNessUrquhart.jpg
Old Man of Storr, Écosse | 57.5069 | -6.1746 | 3/37/Old_Man_of_Storr_%28Sunrise%29.jpg/1280px-Old_Man_of_Storr_%28Sunrise%29.jpg
Durdle Door, Angleterre | 50.6211 | -2.2767 | 6/64/Durdle_Door_Overview.jpg/1280px-Durdle_Door_Overview.jpg
Cervin, Suisse et Italie | 45.9764 | 7.6586 | a/a5/Matterhorn_as_seen_from_Zermatt%2C_Wallis%2C_Switzerland%2C_2012_August.jpg/1280px-Matterhorn_as_seen_from_Zermatt%2C_Wallis%2C_Switzerland%2C_2012_August.jpg
Eiger, Suisse | 46.5776 | 8.0053 | 1/10/Eiger_2415.jpg/1280px-Eiger_2415.jpg
Chutes du Rhin, Suisse | 47.6772 | 8.6158 | e/e7/Chutes_du_Rhin_-_Octobre_2021.jpg/1280px-Chutes_du_Rhin_-_Octobre_2021.jpg
Tre Cime di Lavaredo, Italie | 46.6186 | 12.3056 | 4/4f/2019_Tre_Cime.jpg/1280px-2019_Tre_Cime.jpg
Vésuve, Naples | 40.8227 | 14.4291 | 5/5e/Il_cratere_del_Vulcano_-_panoramio.jpg/1280px-Il_cratere_del_Vulcano_-_panoramio.jpg
Etna, Sicile | 37.7550 | 14.9950 | 8/8d/Mt_Etna_and_Catania.JPG/1280px-Mt_Etna_and_Catania.JPG
Stromboli, Italie | 38.8040 | 15.2233 | e/e0/Aerial_image_of_Stromboli_%28view_from_the_northeast%29.jpg/1280px-Aerial_image_of_Stromboli_%28view_from_the_northeast%29.jpg
Cinque Terre, Italie | 44.1069 | 9.7292 | d/d2/Manarola_NW_Cemetery_Corniglia_Monterosso_Cinque_Terre_Sep23_A7C_06872.jpg/1280px-Manarola_NW_Cemetery_Corniglia_Monterosso_Cinque_Terre_Sep23_A7C_06872.jpg
Scala dei Turchi, Sicile | 37.2900 | 13.4728 | 1/10/Scala_dei_Turchi_Agrigento_Sicilia_%2836752503125%29.jpg/1280px-Scala_dei_Turchi_Agrigento_Sicilia_%2836752503125%29.jpg
Teide, Canaries | 28.2728 | -16.6423 | 2/29/Roque_Cinchado_und_Teide_%28Zuschnitt%29.jpg/1280px-Roque_Cinchado_und_Teide_%28Zuschnitt%29.jpg
Parc national des lacs de Plitvice, Croatie | 44.8778 | 15.6144 | 9/9d/Plitvice_Lakes_National_Park_%282%29.jpg/1280px-Plitvice_Lakes_National_Park_%282%29.jpg
Lac de Bled, Slovénie | 46.3644 | 14.0947 | 8/84/Lake_Bled_from_the_Mountain.jpg/1280px-Lake_Bled_from_the_Mountain.jpg
Bouches de Kotor, Monténégro | 42.4333 | 18.6582 | 7/78/1_perast_aerial_2016.jpg/1280px-1_perast_aerial_2016.jpg
Baie du Naufrage, Grèce | 37.8595 | 20.6244 | 0/0b/Cyclades_navagio_greece.jpg/1280px-Cyclades_navagio_greece.jpg
Mont Olympe, Grèce | 40.0819 | 22.3492 | e/e8/Olympus_National_Park_30.jpg/1280px-Olympus_National_Park_30.jpg
Cappadoce, Turquie | 38.6706 | 34.8392 | a/a3/Cappadocia_Aerial_View_Landscape.jpg/1280px-Cappadocia_Aerial_View_Landscape.jpg
Geirangerfjord, Norvège | 62.1210 | 7.1290 | 5/5f/GeirangerFjord.jpg
Preikestolen, Norvège | 58.9865 | 6.1884 | f/f2/Preikestolen_de_face.jpg/1280px-Preikestolen_de_face.jpg
Trolltunga, Norvège | 60.1330 | 6.7541 | 4/43/Trolltunga_2.jpg/1280px-Trolltunga_2.jpg
Îles Lofoten, Norvège | 68.1667 | 13.7500 | 5/59/Moskenes_Reinebringen_lub_2025-07-21_img09_Aussicht.jpg/1280px-Moskenes_Reinebringen_lub_2025-07-21_img09_Aussicht.jpg
Skógafoss, Islande | 63.5297 | -19.5139 | 9/98/Sk%C3%B3gafoss_July_2014.JPG/1280px-Sk%C3%B3gafoss_July_2014.JPG
Seljalandsfoss, Islande | 63.6158 | -19.9928 | c/c3/Seljalandsfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-17%2C_DD_117.JPG/1280px-Seljalandsfoss%2C_Su%C3%B0urland%2C_Islandia%2C_2014-08-17%2C_DD_117.JPG
Gullfoss, Islande | 64.3261 | -20.1211 | 3/3f/GullfossOverview.jpg/1280px-GullfossOverview.jpg
Jökulsárlón, Islande | 64.0703 | -16.2117 | a/a5/Jokulsarlon_lake%2C_Iceland.jpg/1280px-Jokulsarlon_lake%2C_Iceland.jpg
Kirkjufell, Islande | 64.9394 | -23.3119 | e/e1/Kirkjufell.jpg/1280px-Kirkjufell.jpg
Mer Morte, Israël et Jordanie | 31.5000 | 35.5000 | 2/21/Dead_Sea_by_David_Shankbone.jpg/1280px-Dead_Sea_by_David_Shankbone.jpg
Wadi Rum, Jordanie | 29.5732 | 35.4213 | d/da/21_Lawrence_of_Arabia_Spring_-_Magnificent_Views_at_the_Top_of_the_Trail_-_panoramio.jpg/1280px-21_Lawrence_of_Arabia_Spring_-_Magnificent_Views_at_the_Top_of_the_Trail_-_panoramio.jpg
Elbrouz, Russie | 43.3527 | 42.4377 | c/c7/Mount_Elbrus_May_2008.jpg/1280px-Mount_Elbrus_May_2008.jpg
Klioutchevskoï, Kamtchatka | 56.0595 | 160.6458 | a/aa/Kamchatka_River_-_panoramio_%283%29.jpg/1280px-Kamchatka_River_-_panoramio_%283%29.jpg
Everest, Népal et Chine | 27.9883 | 86.9253 | f/f0/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006_edit_1.jpg/1280px-Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006_edit_1.jpg
K2, Pakistan et Chine | 35.8814 | 76.5136 | 8/8c/K2%2C_Mount_Godwin_Austen%2C_Chogori%2C_Savage_Mountain.jpg/1280px-K2%2C_Mount_Godwin_Austen%2C_Chogori%2C_Savage_Mountain.jpg
Ama Dablam, Népal | 27.8611 | 86.8611 | e/e1/AmaDablam.JPG/1280px-AmaDablam.JPG
Nanga Parbat, Pakistan | 35.2392 | 74.5900 | b/b9/Nanga_Parbat_from_air.jpg/1280px-Nanga_Parbat_from_air.jpg
Zhangjiajie, Chine | 29.1333 | 110.4833 | 6/62/1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg/1280px-1_zhangjiajie_huangshizhai_wulingyuan_panorama_2012.jpg
Lijiang, Chine | 26.8833 | 100.2333 | 1/12/Lijiang-canales-l02.jpg/1280px-Lijiang-canales-l02.jpg
Mont Fuji, Japon | 35.3607 | 138.7274 | c/cd/Fuji_Kawaguchi_357.JPG/1280px-Fuji_Kawaguchi_357.JPG
Baie d'Along, Viêt Nam | 20.9000 | 107.1000 | e/e4/Halong_ensemble_%28colour_corrected%29.jpg
Railay, Thaïlande | 8.0106 | 98.8394 | 6/6f/Sea_shore.jpg/1280px-Sea_shore.jpg
Chocolate Hills, Philippines | 9.9170 | 124.1700 | a/ac/Bohol_Hills%2C_Chocolate_Hills%2C_Philippines.jpg/1280px-Bohol_Hills%2C_Chocolate_Hills%2C_Philippines.jpg
Mayon, Philippines | 13.2570 | 123.6850 | 8/81/Mt.Mayon_tam3rd.jpg
Bromo, Java | -7.9420 | 112.9500 | 8/8b/Mount_Bromo_closeup_on_sunrise_2.jpg/1280px-Mount_Bromo_closeup_on_sunrise_2.jpg
Krakatoa, Indonésie | -6.1020 | 105.4230 | d/db/Anak_Krakatau-1.JPG/1280px-Anak_Krakatau-1.JPG
Kelimutu, Indonésie | -8.7606 | 121.8050 | c/c3/Kelimutu_2007-07-21.jpg/1280px-Kelimutu_2007-07-21.jpg
Uluru, Australie | -25.3451 | 131.0364 | c/c2/Uluru%2C_helicopter_view%2C_cropped.jpg/1280px-Uluru%2C_helicopter_view%2C_cropped.jpg
Wave Rock, Australie | -32.4439 | 118.8983 | f/fe/WaveRock.jpg/1280px-WaveRock.jpg
Lac Hillier, Australie | -34.0958 | 123.2028 | a/a7/Lake_Hillier_2_Middle_Island_Recherche_Archipelago_NR_IV-2011.JPG/1280px-Lake_Hillier_2_Middle_Island_Recherche_Archipelago_NR_IV-2011.JPG
Plage de Whitehaven, Australie | -20.2816 | 149.0381 | 5/54/Whitehaven_Bay_and_Beach.jpg/1280px-Whitehaven_Bay_and_Beach.jpg
Milford Sound, Nouvelle-Zélande | -44.6374 | 167.9016 | 2/24/Milford_Sound-Nueva_Zelanda06.JPG/1280px-Milford_Sound-Nueva_Zelanda06.JPG
Mont Cook, Nouvelle-Zélande | -43.5950 | 170.1421 | b/bf/Aoraki_Mount_Cook.JPG/1280px-Aoraki_Mount_Cook.JPG
Mont Ngauruhoe, Nouvelle-Zélande | -39.1584 | 175.6348 | 8/85/Le_Ngauruhoe_et_le_Ruapehu_vus_du_sommet_du_Tongariro.jpg/1280px-Le_Ngauruhoe_et_le_Ruapehu_vus_du_sommet_du_Tongariro.jpg
Moorea, Polynésie française | -17.5350 | -149.8350 | f/f9/Moorea_-_Vue_avion_%281%29.JPG
Kilimandjaro, Tanzanie | -3.0762 | 37.3528 | 6/6c/Kilimanjaro_from_Amboseli.jpg/1280px-Kilimanjaro_from_Amboseli.jpg
Mont Kenya | -0.1561 | 37.3181 | 2/25/Mount_kenya.JPG/1280px-Mount_kenya.JPG
Lac Natron, Tanzanie | -2.4221 | 35.9922 | 6/6d/NatronGelai2.jpg/1280px-NatronGelai2.jpg
Lac Rose, Sénégal | 14.8386 | -17.2306 | e/e1/Lac_Rose_in_Senegal.jpg/1280px-Lac_Rose_in_Senegal.jpg
Chutes Victoria, Zambie et Zimbabwe | -17.9244 | 25.8567 | 2/27/VictoriaFalls3.JPG/1280px-VictoriaFalls3.JPG
Delta de l'Okavango, Botswana | -19.2833 | 22.9000 | 6/61/Okavango11.jpg/1280px-Okavango11.jpg
Sossusvlei, Namibie | -24.7330 | 15.3670 | 6/65/Thorn_Tree_Sossusvlei_Namib_Desert_Namibia_Luca_Galuzzi_2004.JPG/1280px-Thorn_Tree_Sossusvlei_Namib_Desert_Namibia_Luca_Galuzzi_2004.JPG
Dead Vlei, Namibie | -24.7633 | 15.2947 | 3/3f/Parched-earth-dead-vlei.jpg/1280px-Parched-earth-dead-vlei.jpg
Canyon de la rivière Fish, Namibie | -27.7187 | 17.5786 | 0/09/Fish_River_Canyon_Namibia.jpg/1280px-Fish_River_Canyon_Namibia.jpg
Montagne de la Table, Le Cap | -33.9625 | 18.4106 | d/dc/Table_Mountain_DanieVDM.jpg/1280px-Table_Mountain_DanieVDM.jpg
Cap de Bonne-Espérance, Afrique du Sud | -34.3583 | 18.4758 | 2/24/Playa_Dias%2C_Cape_Point%2C_Sud%C3%A1frica%2C_2018-07-23%2C_DD_92.jpg/1280px-Playa_Dias%2C_Cape_Point%2C_Sud%C3%A1frica%2C_2018-07-23%2C_DD_92.jpg
Allée des baobabs, Madagascar | -20.2508 | 44.4183 | e/e4/Baobab_Avenue_Morondava_Madagascar_-_panoramio.jpg/1280px-Baobab_Avenue_Morondava_Madagascar_-_panoramio.jpg
Tsingy de Bemaraha, Madagascar | -18.4441 | 44.7240 | a/ac/Tsingy_2008.jpg/1280px-Tsingy_2008.jpg
Morne Brabant, Maurice | -20.4528 | 57.3261 | 1/18/Le_Morne_Peninsula_in_Mauritius_%2853697779236%29.jpg/1280px-Le_Morne_Peninsula_in_Mauritius_%2853697779236%29.jpg
Piton de la Fournaise, La Réunion | -21.2431 | 55.7072 | 6/65/Piton_de_La_Fournaise_-_Paysage_de_l%27%C3%AEle_de_La_R%C3%A9union.jpg/1280px-Piton_de_La_Fournaise_-_Paysage_de_l%27%C3%AEle_de_La_R%C3%A9union.jpg
La Digue, Seychelles | -4.3667 | 55.8333 | 9/9f/Remote_view_of_La_Digue_asv2024-09.jpg/1280px-Remote_view_of_La_Digue_asv2024-09.jpg
Structure de Richat, Mauritanie | 21.1240 | -11.4020 | 5/53/ISS-42_Richat_Structure.jpg/1280px-ISS-42_Richat_Structure.jpg
Dallol, Éthiopie | 14.2400 | 40.3000 | d/d4/ET_Afar_asv2018-01_img48_Dallol.jpg/1280px-ET_Afar_asv2018-01_img48_Dallol.jpg
Erg Chebbi, Maroc | 31.1700 | -3.9830 | 2/2d/Erg_Chebbi_pano.jpg/1280px-Erg_Chebbi_pano.jpg
Mont Erebus, Antarctique | -77.5300 | 167.1550 | 6/6e/Mount_erebus_hg.jpg/1280px-Mount_erebus_hg.jpg
Ilulissat, Groenland | 69.2167 | -51.1000 | d/da/Greenland_1%2C_Harbour_of_Ilulissat.jpg/1280px-Greenland_1%2C_Harbour_of_Ilulissat.jpg
Fjord glacé d'Ilulissat, Groenland | 69.1330 | -49.5000 | e/e6/Greenland_Ilulissat-36.jpg
Horseshoe Bend, Arizona | 36.8794 | -111.5139 | a/a5/Grand_Canyon_Horseshoe_Bend.jpg/1280px-Grand_Canyon_Horseshoe_Bend.jpg
Lac Louise, Canada | 51.4117 | -116.2281 | 6/6c/1_lake_louise_pano_2019.jpg/1280px-1_lake_louise_pano_2019.jpg
Pain de Sucre, Rio de Janeiro | -22.9494 | -43.1567 | 8/8d/P%C3%A3o_de_A%C3%A7ucar_-_Sugarloaf_Mountain_-_Zuckerhut_-_2022.jpg/1280px-P%C3%A3o_de_A%C3%A7ucar_-_Sugarloaf_Mountain_-_Zuckerhut_-_2022.jpg
Blue Lagoon, Islande | 63.8799 | -22.4481 | https://thumb.wikimedia.org/wikipedia/en/thumb/0/00/Blue_Lagoon_Main_Building.JPG/1280px-Blue_Lagoon_Main_Building.JPG
Plage de Reynisfjara, Islande | 63.4035 | -19.0474 | 7/74/Reynisfjara_Beach_Looking_West_Towards_Dyrh%C3%B3laey.jpg/1280px-Reynisfjara_Beach_Looking_West_Towards_Dyrh%C3%B3laey.jpg
La Porte de l'Enfer, Turkménistan | 40.2525 | 58.4396 | 8/8a/Darvasa_gas_crater_panorama.jpg/1280px-Darvasa_gas_crater_panorama.jpg
Annapurna, Népal | 28.5961 | 83.8203 | f/f2/South_Face_of_Annapurna_I_%28Main%29.jpg/1280px-South_Face_of_Annapurna_I_%28Main%29.jpg
Montagnes Jaunes, Chine | 30.1250 | 118.1667 | 1/1d/Huangshan_pic_4.jpg/1280px-Huangshan_pic_4.jpg
Vallée de Jiuzhaigou, Chine | 33.2000 | 103.9000 | 2/28/1_jiuzhaigou_valley_wu_hua_hai_2011b.jpg/1280px-1_jiuzhaigou_valley_wu_hua_hai_2011b.jpg
Grotte de Hang Son Doong, Viêt Nam | 17.4569 | 106.2875 | 5/51/Son_Doong_Cave_5.jpg/1280px-Son_Doong_Cave_5.jpg
Îles Phi Phi, Thaïlande | 7.7333 | 98.7667 | e/e7/KohPhiPhi.JPG/1280px-KohPhiPhi.JPG
Ko Tapu, le rocher de James Bond, Thaïlande | 8.2744 | 98.5008 | e/e3/Isla_Tapu%2C_Phuket%2C_Tailandia%2C_2013-08-20%2C_DD_36.JPG/1280px-Isla_Tapu%2C_Phuket%2C_Tailandia%2C_2013-08-20%2C_DD_36.JPG
Île de Komodo, Indonésie | -8.5500 | 119.4500 | e/e3/Komodo_Island_north_aerial.jpg
Cratère du Ngorongoro, Tanzanie | -3.2100 | 35.4600 | 7/76/Ngorongoro-1001-2.jpg/1280px-Ngorongoro-1001-2.jpg
Désert Blanc, Égypte | 27.2773 | 28.2004 | 4/4a/Al_Farafrah%2C_New_Valley_Governorate%2C_Egypt_-_panoramio_%2821%29.jpg/1280px-Al_Farafrah%2C_New_Valley_Governorate%2C_Egypt_-_panoramio_%2821%29.jpg
Montagnes arc-en-ciel de Zhangye, Chine | 38.9156 | 100.1332 | 7/74/Zhangye_National_Geopark_5.jpg/1280px-Zhangye_National_Geopark_5.jpg
`,
  },
  {
    map: "monde",
    theme: "mondeville",
    list: `
New York, États-Unis | 40.7128 | -74.0061 | 2/2b/NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD_%28cropped%29.jpg/1280px-NYC_Downtown_Manhattan_Skyline_seen_from_Paulus_Hook_2019-12-20_IMG_7347_FRD_%28cropped%29.jpg
Chicago, États-Unis | 41.8819 | -87.6278 | 0/0f/2010-02-19_3000x2000_chicago_skyline.jpg/1280px-2010-02-19_3000x2000_chicago_skyline.jpg
Miami, États-Unis | 25.7742 | -80.1936 | e/e8/Downtown_Miami_aerial_2008.jpg/1280px-Downtown_Miami_aerial_2008.jpg
La Nouvelle-Orléans, États-Unis | 29.9761 | -90.0783 | d/d6/New_Orleans_skyline-02.jpg/1280px-New_Orleans_skyline-02.jpg
Seattle, États-Unis | 47.6050 | -122.3300 | 2/2f/Space_Needle002.jpg
Honolulu, Hawaï | 21.3047 | -157.8572 | e/e8/2022_Views_from_Diamond_Head_02.jpg/1280px-2022_Views_from_Diamond_Head_02.jpg
Vancouver, Canada | 49.2608 | -123.1139 | 3/33/Skyline_of_Vancouver%2C_Canada.jpg/1280px-Skyline_of_Vancouver%2C_Canada.jpg
Mexico, Mexique | 19.4325 | -99.1316 | e/e7/Sobrevuelos_CDMX_HJ2A5091_%2840386338731%29.jpg/1280px-Sobrevuelos_CDMX_HJ2A5091_%2840386338731%29.jpg
Guanajuato, Mexique | 21.0059 | -101.1512 | 0/0b/Guanajuato%2C_Mexico.jpg/1280px-Guanajuato%2C_Mexico.jpg
La Havane, Cuba | 23.1388 | -82.3573 | 3/3b/Cuba_libre_%286941395159%29.jpg
Carthagène des Indes, Colombie | 10.4114 | -75.5350 | c/ca/View_of_Cartagena_from_Convento_de_Santa_Cruz_de_la_Popa_01.jpg/1280px-View_of_Cartagena_from_Convento_de_Santa_Cruz_de_la_Popa_01.jpg
Medellín, Colombie | 6.2333 | -75.5667 | 0/0b/Panor%C3%A1mica_de_Medell%C3%ADn_desde_el_Cerro_El_Picacho.jpg/1280px-Panor%C3%A1mica_de_Medell%C3%ADn_desde_el_Cerro_El_Picacho.jpg
Quito, Équateur | -0.2384 | -78.5171 | 5/5b/FACHADA_ASAMBLEA_NACIONAL._QUITO%2C_20_DE_FEBRERO_2020._01.jpg/1280px-FACHADA_ASAMBLEA_NACIONAL._QUITO%2C_20_DE_FEBRERO_2020._01.jpg
Cuzco, Pérou | -13.5169 | -71.9786 | 5/53/Cusco%2C_Sacsayhuam%C3%A1n_-_panoramio.jpg/1280px-Cusco%2C_Sacsayhuam%C3%A1n_-_panoramio.jpg
La Paz, Bolivie | -16.5000 | -68.1490 | 8/86/La_Paz-center.jpg
Valparaíso, Chili | -33.0463 | -71.6198 | 1/13/Valpara%C3%ADso_9451.jpg/1280px-Valpara%C3%ADso_9451.jpg
Santiago, Chili | -33.4379 | -70.6505 | 3/3f/Santiago_de_Chile%2C_Desde_Cerro_San_Crist%C3%B3bal_%28cropped%29.jpg/1280px-Santiago_de_Chile%2C_Desde_Cerro_San_Crist%C3%B3bal_%28cropped%29.jpg
Ushuaïa, Argentine | -54.8097 | -68.3139 | a/a4/Ushuaia_aerial_panorama.jpg/1280px-Ushuaia_aerial_panorama.jpg
Rio de Janeiro, Brésil | -22.9098 | -43.1763 | 9/98/Cidade_Maravilhosa.jpg/1280px-Cidade_Maravilhosa.jpg
São Paulo, Brésil | -23.5477 | -46.6364 | b/b1/Vista_a%C3%A9rea_de_la_Avenida_Paulista_de_S%C3%A3o_Paulo_02.jpg/1280px-Vista_a%C3%A9rea_de_la_Avenida_Paulista_de_S%C3%A3o_Paulo_02.jpg
Salvador, Brésil | -12.9737 | -38.5114 | 1/14/SalvadorDaBahiaPalacioRioBranco.jpg
Montevideo, Uruguay | -34.8833 | -56.1667 | c/ca/The_City_%28198895997%29.jpeg/1280px-The_City_%28198895997%29.jpeg
Londres, Royaume-Uni | 51.5072 | -0.1275 | 6/67/London_Skyline_%28125508655%29.jpeg/1280px-London_Skyline_%28125508655%29.jpeg
Liverpool, Royaume-Uni | 53.4091 | -2.9857 | 3/34/Royal_Liver_Building_above_Dale_Street_-_Liverpool_-_2005-06-27.jpg/1280px-Royal_Liver_Building_above_Dale_Street_-_Liverpool_-_2005-06-27.jpg
Dublin, Irlande | 53.3434 | -6.2676 | 9/92/Dublin_-_aerial_-_2025-07-07_01.jpg/1280px-Dublin_-_aerial_-_2025-07-07_01.jpg
Bruges, Belgique | 51.2000 | 3.2170 | c/ca/Brugge-CanalRozenhoedkaai.JPG/1280px-Brugge-CanalRozenhoedkaai.JPG
Francfort-sur-le-Main, Allemagne | 50.1170 | 8.6830 | b/b7/Blick_vom_Kaiserdom_%C3%BCber_Frankfurt_zur_Skyline.jpg/1280px-Blick_vom_Kaiserdom_%C3%BCber_Frankfurt_zur_Skyline.jpg
Heidelberg, Allemagne | 49.4108 | 8.7019 | b/b4/Heidelberg_corr.jpg/1280px-Heidelberg_corr.jpg
Hambourg, Allemagne | 53.5500 | 10.0000 | 0/01/Hamburg_view_St._Nikolai.jpg/1280px-Hamburg_view_St._Nikolai.jpg
Salzbourg, Autriche | 47.8025 | 13.0458 | 5/5f/Salzburg_Altstadt_vom_M%C3%B6nchsberg.jpg/1280px-Salzburg_Altstadt_vom_M%C3%B6nchsberg.jpg
Zurich, Suisse | 47.3779 | 8.5412 | 3/3c/Zuerich_Fraumuenster_St_Peter.jpg/1280px-Zuerich_Fraumuenster_St_Peter.jpg
Berne, Suisse | 46.9491 | 7.4474 | d/d3/Bern_Panorama_von_Rosengarten_20211007.jpg/1280px-Bern_Panorama_von_Rosengarten_20211007.jpg
Naples, Italie | 40.8333 | 14.2500 | 6/6f/Naples_from_the_Castello_Sant_Elmo_with_Abbazia_San_Martino_the_port_and_the_Vesuv.jpg/1280px-Naples_from_the_Castello_Sant_Elmo_with_Abbazia_San_Martino_the_port_and_the_Vesuv.jpg
Positano, Italie | 40.6333 | 14.4833 | 9/9b/Positano_Sunset.JPG/1280px-Positano_Sunset.JPG
Porto, Portugal | 41.1495 | -8.6108 | 5/55/O_Porto_%28visto_da_Ponte_Dom_Luis_I%29.jpg/1280px-O_Porto_%28visto_da_Ponte_Dom_Luis_I%29.jpg
Tolède, Espagne | 39.8669 | -4.0294 | 6/65/Toledo_%2837737041515%29.jpg/1280px-Toledo_%2837737041515%29.jpg
Benidorm, Espagne | 38.5342 | -0.1314 | e/ec/Vista_de_Benidorm%2C_Espa%C3%B1a%2C_2014-07-02%2C_DD_67.JPG/1280px-Vista_de_Benidorm%2C_Espa%C3%B1a%2C_2014-07-02%2C_DD_67.JPG
Ibiza, Espagne | 38.9800 | 1.4300 | e/e4/Ibiza_rock_volcano_%28747230830%29.jpg/1280px-Ibiza_rock_volcano_%28747230830%29.jpg
Monaco | 43.7306 | 7.4253 | d/da/Panorama_von_Monaco-La_Turbie.jpg/1280px-Panorama_von_Monaco-La_Turbie.jpg
Prague, Tchéquie | 50.0878 | 14.4205 | 1/1f/Pet%C5%99%C3%ADn_Tower_View_IMG_3020.JPG/1280px-Pet%C5%99%C3%ADn_Tower_View_IMG_3020.JPG
Český Krumlov, Tchéquie | 48.8107 | 14.3150 | c/c5/%C4%8Cesk%C3%BD_Krumlov%2C_historick%C3%A9_j%C3%A1dro.jpg/1280px-%C4%8Cesk%C3%BD_Krumlov%2C_historick%C3%A9_j%C3%A1dro.jpg
Budapest, Hongrie | 47.4983 | 19.0408 | 9/9d/Budapest%2C_Hungary_%28explored%29_%2814995308504%29.jpg/1280px-Budapest%2C_Hungary_%28explored%29_%2814995308504%29.jpg
Varsovie, Pologne | 52.2323 | 21.0084 | 7/7a/Castle_Square_%2822346p%29.jpg/1280px-Castle_Square_%2822346p%29.jpg
Cracovie, Pologne | 50.0670 | 19.9500 | 8/89/Zamek_Kr%C3%B3lewski_na_Wawelu_%281%29.jpg/1280px-Zamek_Kr%C3%B3lewski_na_Wawelu_%281%29.jpg
Stockholm, Suède | 59.3294 | 18.0686 | 0/09/Dramaten_September_2012.jpg/1280px-Dramaten_September_2012.jpg
Copenhague, Danemark | 55.6900 | 12.5860 | f/fd/Copenhagen_-_view_from_Christiansborg_castle.jpg/1280px-Copenhagen_-_view_from_Christiansborg_castle.jpg
Helsinki, Finlande | 60.1708 | 24.9375 | 9/9b/Helsinki_Lutheran_Cathedral_%28panoraaman%C3%A4k%C3%B6ala%29-2_%28s%C3%A4%C3%A4t%C3%B6%29.jpg/1280px-Helsinki_Lutheran_Cathedral_%28panoraaman%C3%A4k%C3%B6ala%29-2_%28s%C3%A4%C3%A4t%C3%B6%29.jpg
Reykjavik, Islande | 64.1475 | -21.9350 | c/cd/Reykjav%C3%ADk_5545_%28cropped%29.JPG/1280px-Reykjav%C3%ADk_5545_%28cropped%29.JPG
Tbilissi, Géorgie | 41.7170 | 44.7830 | 4/45/View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg/1280px-View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg
Bakou, Azerbaïdjan | 40.3953 | 49.8822 | e/e4/Baku_004_1953c.jpg/1280px-Baku_004_1953c.jpg
Doha, Qatar | 25.2819 | 51.5175 | 8/86/Doha_skyline_in_the_morning_%2812544910974%29.jpg/1280px-Doha_skyline_in_the_morning_%2812544910974%29.jpg
Sanaa, Yémen | 15.3531 | 44.2149 | 5/5c/San%27a03_flickr.jpg
Chibam, Yémen | 15.9269 | 48.6267 | 1/15/%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg/1280px-%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg
Le Caire, Égypte | 30.0446 | 31.2456 | c/ca/Cairo_Skyline_%282020%29.jpg
Fès, Maroc | 34.0500 | -4.9830 | 7/71/Medina_of_Fes%2C_Marocco.jpg/1280px-Medina_of_Fes%2C_Marocco.jpg
Le Cap, Afrique du Sud | -33.9253 | 18.4239 | f/f9/Ciudad_del_Cabo_desde_Cabeza_de_Le%C3%B3n%2C_Sud%C3%A1frica%2C_2018-07-22%2C_DD_34.jpg/1280px-Ciudad_del_Cabo_desde_Cabeza_de_Le%C3%B3n%2C_Sud%C3%A1frica%2C_2018-07-22%2C_DD_34.jpg
Johannesbourg, Afrique du Sud | -26.2044 | 28.0456 | 4/46/Johannesburg_CBD.jpg/1280px-Johannesburg_CBD.jpg
Nairobi, Kenya | -1.2833 | 36.8167 | 0/08/Nairobi%2C_view_from_KICC.JPG/1280px-Nairobi%2C_view_from_KICC.JPG
Jodhpur, Inde | 26.2800 | 73.0200 | a/a7/Jodhpur%27s_bird_eye_view.JPG/1280px-Jodhpur%27s_bird_eye_view.JPG
Jaisalmer, Inde | 26.9167 | 70.9167 | 0/08/Jaisalmer%2C_India%2C_Palace%2C_Haveli.jpg/1280px-Jaisalmer%2C_India%2C_Palace%2C_Haveli.jpg
Bénarès, Inde | 25.3097 | 82.9886 | 3/3a/Varanasi_Munshi_Ghat3.jpg/1280px-Varanasi_Munshi_Ghat3.jpg
Bombay, Inde | 19.0758 | 72.8775 | 5/58/Panoramic_view_of_Taj_Palace_Hotel_and_Taj_Tower_with_the_iconic_Gateway_of_India_in_the_background_%28cropped%29.jpg/1280px-Panoramic_view_of_Taj_Palace_Hotel_and_Taj_Tower_with_the_iconic_Gateway_of_India_in_the_background_%28cropped%29.jpg
Malé, Maldives | 4.1748 | 73.5098 | b/b4/Male-total.jpg/1280px-Male-total.jpg
Hong Kong, Chine | 22.2783 | 114.1586 | b/b3/Hong_Kong_from_Victoria_Peak1.jpg/1280px-Hong_Kong_from_Victoria_Peak1.jpg
Macao, Chine | 22.1900 | 113.5381 | 0/02/Panorama_of_Macau_Peninsula2021.jpg/1280px-Panorama_of_Macau_Peninsula2021.jpg
Tokyo, Japon | 35.6897 | 139.6922 | d/dc/Skyscrapers_of_Shinjuku_2009_January_%28revised%29.jpg/1280px-Skyscrapers_of_Shinjuku_2009_January_%28revised%29.jpg
Pusan, Corée du Sud | 35.1000 | 129.0330 | d/d2/Korea-Busan-Busan_Tower-01.jpg/1280px-Korea-Busan-Busan_Tower-01.jpg
Singapour | 1.2830 | 103.8300 | 1/11/Raffles_Place.jpg/1280px-Raffles_Place.jpg
Bangkok, Thaïlande | 13.7522 | 100.4939 | 2/20/Temple_of_the_Emerald_of_buddha_or_Wat_Phra_Kaew_%28cropped%29.jpg/1280px-Temple_of_the_Emerald_of_buddha_or_Wat_Phra_Kaew_%28cropped%29.jpg
Hanoï, Viêt Nam | 21.0330 | 105.8500 | 1/10/Hanoi_Skyline_-_NKS.jpg/1280px-Hanoi_Skyline_-_NKS.jpg
Luang Prabang, Laos | 19.8889 | 102.1333 | f/fc/Luang_Prabang%2C_Laos._III.jpg/1280px-Luang_Prabang%2C_Laos._III.jpg
Jakarta, Indonésie | -6.1753 | 106.8269 | 9/98/Jakarta.jpg
Sydney, Australie | -33.8561 | 151.1925 | 6/65/00_3178_Sydney%2C_Australia.jpg/1280px-00_3178_Sydney%2C_Australia.jpg
Melbourne, Australie | -37.8142 | 144.9683 | 3/33/Melbourne_CBD_and_Ceremonial_Avenue_%28in_2024%29_as_seen_from_the_rooftop_of_Shrine_of_Remembrance.jpg/1280px-Melbourne_CBD_and_Ceremonial_Avenue_%28in_2024%29_as_seen_from_the_rooftop_of_Shrine_of_Remembrance.jpg
Perth, Australie | -31.9500 | 115.8600 | d/d9/Elizabeth_Quay_February_2016_%28cropped%29.jpg/1280px-Elizabeth_Quay_February_2016_%28cropped%29.jpg
Coober Pedy, Australie | -29.0111 | 134.7556 | e/e8/Coober_Pedy_-_panoramio_%281%29.jpg/1280px-Coober_Pedy_-_panoramio_%281%29.jpg
Queenstown, Nouvelle-Zélande | -45.0311 | 168.6625 | e/e2/Queenstown_from_Bob%27s_Peak.jpg/1280px-Queenstown_from_Bob%27s_Peak.jpg
Wellington, Nouvelle-Zélande | -41.2987 | 174.7812 | 0/02/Parlamento_da_Nova_Zel%C3%A2ndia.jpg
Astana, Kazakhstan | 51.1667 | 71.4333 | e/ee/Trip_to_Astana_%282015-10-24%29_01.jpg/1280px-Trip_to_Astana_%282015-10-24%29_01.jpg
Oulan-Bator, Mongolie | 47.9167 | 106.9167 | c/c2/UB_downtown.jpg/1280px-UB_downtown.jpg
Dubaï, Émirats arabes unis | 25.2047 | 55.2708 | 4/46/Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg/1280px-Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg
Ronda, Espagne | 36.7372 | -5.1647 | 0/00/Ronda_aerial.jpg/1280px-Ronda_aerial.jpg
`,
  },
  {
    map: "france",
    theme: "francemonument",
    list: `
Tour Eiffel, Paris | 48.8583 | 2.2945 | a/a8/Tour_Eiffel_Wikimedia_Commons.jpg/1280px-Tour_Eiffel_Wikimedia_Commons.jpg
Château de Versailles | 48.8048 | 2.1204 | 0/04/Vue_a%C3%A9rienne_du_domaine_de_Versailles_par_ToucanWings_-_Creative_Commons_By_Sa_3.0_-_083.jpg/1280px-Vue_a%C3%A9rienne_du_domaine_de_Versailles_par_ToucanWings_-_Creative_Commons_By_Sa_3.0_-_083.jpg
Mont-Saint-Michel, Normandie | 48.6360 | -1.5114 | e/ef/Mont_St_Michel_in_the_afternoon.jpg/1280px-Mont_St_Michel_in_the_afternoon.jpg
Cathédrale Notre-Dame de Strasbourg | 48.5817 | 7.7506 | 7/7e/Strasbourg_Cathedral_Exterior_-_Diliff.jpg/1280px-Strasbourg_Cathedral_Exterior_-_Diliff.jpg
Cathédrale Notre-Dame de Reims | 49.2536 | 4.0339 | 7/70/Exterior_view_of_the_west_facade_of_Notre-Dame_Cathedral_in_Reims.jpg/1280px-Exterior_view_of_the_west_facade_of_Notre-Dame_Cathedral_in_Reims.jpg
Cathédrale Notre-Dame de Chartres | 48.4472 | 1.4874 | 9/95/Cath%C3%A9drale_Notre_Dame_-_Chartres_%28FR28%29_-_2021-03-14_-_4.jpg/1280px-Cath%C3%A9drale_Notre_Dame_-_Chartres_%28FR28%29_-_2021-03-14_-_4.jpg
Cathédrale Notre-Dame d'Amiens | 49.8944 | 2.3019 | 1/1c/Fa%C3%A7ade_Ouest_Cath%C3%A9drale_Notre_Dame_-_Amiens_%28FR80%29_-_2021-05-30_-_14.jpg/1280px-Fa%C3%A7ade_Ouest_Cath%C3%A9drale_Notre_Dame_-_Amiens_%28FR80%29_-_2021-05-30_-_14.jpg
Cathédrale Notre-Dame de Rouen | 49.4403 | 1.0947 | 1/1a/Rouen_Cathedral_as_seen_from_Gros_Horloge_140215_4.jpg/1280px-Rouen_Cathedral_as_seen_from_Gros_Horloge_140215_4.jpg
Château de Chambord, Loir-et-Cher | 47.6161 | 1.5172 | 4/47/Chambord_Castle_Northwest_facade.jpg/1280px-Chambord_Castle_Northwest_facade.jpg
Château de Chenonceau, Indre-et-Loire | 47.3249 | 1.0703 | 3/30/Chenonceau-20050320.jpg/1280px-Chenonceau-20050320.jpg
Château de Cheverny, Loir-et-Cher | 47.5003 | 1.4580 | 4/46/Le_ch%C3%A2teau_de_Cheverny_%281%29.jpg/1280px-Le_ch%C3%A2teau_de_Cheverny_%281%29.jpg
Château d'Amboise | 47.4137 | 0.9860 | 3/30/Ch%C3%A2teau_et_tour_des_Minimes_%28Amboise%29.jpg/1280px-Ch%C3%A2teau_et_tour_des_Minimes_%28Amboise%29.jpg
Château d'Azay-le-Rideau, Indre-et-Loire | 47.2592 | 0.4661 | 2/21/Ch%C3%A2teau_d%27Azay-le-Rideau_001.jpg/1280px-Ch%C3%A2teau_d%27Azay-le-Rideau_001.jpg
Château de Villandry, Indre-et-Loire | 47.3407 | 0.5144 | a/a7/Chateau-Villandry-VueGenerale-Jardins.jpg/1280px-Chateau-Villandry-VueGenerale-Jardins.jpg
Château d'Angers | 47.4701 | -0.5599 | 7/7f/Ch%C3%A2teau_d%27Angers%2C_South_view_20170611_1.jpg/1280px-Ch%C3%A2teau_d%27Angers%2C_South_view_20170611_1.jpg
Château de Fontainebleau, Seine-et-Marne | 48.4019 | 2.6981 | 0/0f/Ch%C3%A2teau_de_Fontainebleau_%28Fontainebleau%29_edited_%282%29.jpg/1280px-Ch%C3%A2teau_de_Fontainebleau_%28Fontainebleau%29_edited_%282%29.jpg
Château de Vaux-le-Vicomte, Seine-et-Marne | 48.5659 | 2.7141 | 0/0b/0_Maincy_-_Ch%C3%A2teau_de_Vaux-le-Vicomte_%282%29.JPG/1280px-0_Maincy_-_Ch%C3%A2teau_de_Vaux-le-Vicomte_%282%29.JPG
Château de Chantilly, Oise | 49.1939 | 2.4858 | 7/76/Ch%C3%A2teau_de_Chantilly_2.jpg/1280px-Ch%C3%A2teau_de_Chantilly_2.jpg
Château de Pierrefonds, Oise | 49.3469 | 2.9803 | 0/09/Ch%C3%A2teau_de_Pierrefonds_exterior_Oise.jpg/1280px-Ch%C3%A2teau_de_Pierrefonds_exterior_Oise.jpg
Château des ducs de Bretagne, Nantes | 47.2156 | -1.5497 | c/c8/Nantes_a%C3%A9rien_ch%C3%A2teau3.jpg
Château d'If, Marseille | 43.2797 | 5.3253 | e/e0/Chateau_d%27If_view.jpg
Château du Haut-Koenigsbourg, Alsace | 48.2495 | 7.3444 | 8/8c/Vue_du_ch%C3%A2teau_sur_la_plaine_d%27Alsace_%28au_fond%2C_la_For%C3%AAt-Noire%29.jpg/1280px-Vue_du_ch%C3%A2teau_sur_la_plaine_d%27Alsace_%28au_fond%2C_la_For%C3%AAt-Noire%29.jpg
Château de Peyrepertuse, Aude | 42.8708 | 2.5554 | a/ae/ChateauPeyrepertuse.JPG/1280px-ChateauPeyrepertuse.JPG
Château de Montségur, Ariège | 42.8756 | 1.8325 | 6/6d/Ch%C3%A2teau_de_Monts%C3%A9gur_-_vue_a%C3%A9rienne.jpg/1280px-Ch%C3%A2teau_de_Monts%C3%A9gur_-_vue_a%C3%A9rienne.jpg
Château de Foix | 42.9656 | 1.6050 | 9/91/Castle_of_Foix_05.jpg/1280px-Castle_of_Foix_05.jpg
Château de Beynac, Dordogne | 44.8403 | 1.1453 | 3/3b/Castle_of_Beynac_27.jpg/1280px-Castle_of_Beynac_27.jpg
Château de Castelnaud, Dordogne | 44.8158 | 1.1489 | 6/64/Vue_d%27ensemble_Ch%C3%A2teau_de_Castelnaud.jpg/1280px-Vue_d%27ensemble_Ch%C3%A2teau_de_Castelnaud.jpg
Château de Josselin, Morbihan | 47.9522 | -2.5472 | b/b3/W0205-Josselin_Chateau_4713.JPG/1280px-W0205-Josselin_Chateau_4713.JPG
Château de Suscinio, Morbihan | 47.5128 | -2.7294 | f/f8/Ch%C3%A2teau_Suscinio.jpg/1280px-Ch%C3%A2teau_Suscinio.jpg
Fort la Latte, Côtes-d'Armor | 48.6683 | -2.2847 | 2/2a/Fort-LaLatte-byRundvald.jpg/1280px-Fort-LaLatte-byRundvald.jpg
Guédelon, Yonne | 47.5836 | 3.1555 | c/c4/Aspect_du_chantier_le_02_juin_2017.jpg/1280px-Aspect_du_chantier_le_02_juin_2017.jpg
Château de Saumur | 47.2570 | -0.0724 | 6/6d/Saumur_%2849%29_Ch%C3%A2teau_-_Ext%C3%A9rieur_-_01.jpg/1280px-Saumur_%2849%29_Ch%C3%A2teau_-_Ext%C3%A9rieur_-_01.jpg
Château de Lunéville | 48.5947 | 6.4917 | 6/65/Lun%C3%A9ville_Ch%C3%A2teau_Lun%C3%A9ville_11.jpg/1280px-Lun%C3%A9ville_Ch%C3%A2teau_Lun%C3%A9ville_11.jpg
Château de Grignan, Drôme | 44.4187 | 4.9092 | a/a9/Ch%C3%A2teau_de_Grignan%2Cext%C3%A9rieur_%284%29.JPG/1280px-Ch%C3%A2teau_de_Grignan%2Cext%C3%A9rieur_%284%29.JPG
Château de Tarascon | 43.8066 | 4.6550 | 6/6c/Tarascon_Le_Chateau.jpg/1280px-Tarascon_Le_Chateau.jpg
Cité de Carcassonne | 43.2067 | 2.3636 | 2/25/1_carcassonne_aerial_2016.jpg/1280px-1_carcassonne_aerial_2016.jpg
Remparts d'Avignon | 43.9533 | 4.8064 | 6/6d/Remparts_%C3%A0_Avignon.JPG/1280px-Remparts_%C3%A0_Avignon.JPG
Palais des papes d'Avignon | 43.9508 | 4.8075 | c/c3/MK53831-32_Palais_des_Papes_d%27Avignon.jpg/1280px-MK53831-32_Palais_des_Papes_d%27Avignon.jpg
Pont Saint-Bénézet, Avignon | 43.9539 | 4.8050 | 2/20/Le_pont_d%27Avignon_depuis_l%27%C3%AEle_de_la_Barthelasse.jpg
Pont du Gard | 43.9472 | 4.5356 | 4/42/Pont_du_Gard_BLS.jpg/1280px-Pont_du_Gard_BLS.jpg
Arènes de Nîmes | 43.8349 | 4.3596 | 6/67/Arenes_de_Nimes_panorama.jpg/1280px-Arenes_de_Nimes_panorama.jpg
Maison carrée, Nîmes | 43.8382 | 4.3561 | 2/2e/Maison_carr%C3%A9e_01.jpg/1280px-Maison_carr%C3%A9e_01.jpg
Arènes d'Arles | 43.6777 | 4.6312 | 0/02/Ar%C3%A8nes_d%27Arles_1.jpg/1280px-Ar%C3%A8nes_d%27Arles_1.jpg
Théâtre antique d'Orange | 44.1358 | 4.8088 | c/c2/Roman_Theatre_in_Orange_2008.jpg/1280px-Roman_Theatre_in_Orange_2008.jpg
Viaduc de Millau | 44.0872 | 3.0208 | https://thumb.wikimedia.org/wikipedia/fr/thumb/a/a6/ViaducdeMillau.jpg/1280px-ViaducdeMillau.jpg
Viaduc de Garabit, Cantal | 44.9754 | 3.1772 | 8/81/Garabit_Viadukt_%2815%29.jpg/1280px-Garabit_Viadukt_%2815%29.jpg
Pont de Saint-Nazaire | 47.2767 | -2.1647 | 0/0a/St-Nazaire-pont1.jpg/1280px-St-Nazaire-pont1.jpg
Pont de l'île de Ré, La Rochelle | 46.1717 | -1.2392 | 3/31/Pont_de_l%27ile_de_R%C3%A9.JPG/1280px-Pont_de_l%27ile_de_R%C3%A9.JPG
Pont Valentré, Cahors | 44.4451 | 1.4317 | 9/9e/Cahors_-_Pont_Valentr%C3%A9_-_11.jpg/1280px-Cahors_-_Pont_Valentr%C3%A9_-_11.jpg
Pont Jacques-Chaban-Delmas, Bordeaux | 44.8585 | -0.5516 | a/a3/Pont_Jacques-Chaban-Delmas_lev%C3%A9_03.JPG/1280px-Pont_Jacques-Chaban-Delmas_lev%C3%A9_03.JPG
Phare de Cordouan, Gironde | 45.5864 | -1.1733 | 0/0a/Phare_de_Cordouan_32.jpg/1280px-Phare_de_Cordouan_32.jpg
Phare de la Vieille, Finistère | 48.0406 | -4.7564 | f/f8/Phare_de_la_vieille.jpg/1280px-Phare_de_la_vieille.jpg
Phare du Petit Minou, Finistère | 48.3367 | -4.6142 | 0/0c/Phare_du_Petit_Minou_Plouzan%C3%A9.jpg/1280px-Phare_du_Petit_Minou_Plouzan%C3%A9.jpg
Phare d'Eckmühl, Finistère | 47.7983 | -4.3728 | f/f4/Phare_Eckm%C3%BChl_et_port_de_Saint_Pierre.jpg/1280px-Phare_Eckm%C3%BChl_et_port_de_Saint_Pierre.jpg
Phare des Baleines, Île de Ré | 46.2442 | -1.5611 | 6/6b/IleDeRe-PhareDesBaleines.jpg/1280px-IleDeRe-PhareDesBaleines.jpg
Phare de Ploumanac'h, Perros-Guirec | 48.8375 | -3.4833 | f/f4/Phare_de_Ploumanac%27h_02.jpg/1280px-Phare_de_Ploumanac%27h_02.jpg
Phare de Gatteville, Manche | 49.6964 | -1.2658 | 8/8f/Lighthouse_of_Gatteville-7873.jpg/1280px-Lighthouse_of_Gatteville-7873.jpg
Alignements de Carnac | 47.5933 | -3.0797 | 6/6a/France-Carnac-Alignement_de_Kermario.jpg/1280px-France-Carnac-Alignement_de_Kermario.jpg
Abbaye de Cluny, Saône-et-Loire | 46.4343 | 4.6591 | 6/68/Cluny_-_B%C3%A2timents_abbatiaux_-_08.jpg/1280px-Cluny_-_B%C3%A2timents_abbatiaux_-_08.jpg
Abbaye de Jumièges, Seine-Maritime | 49.4321 | 0.8191 | f/f0/Abbaye_de_Jumi%C3%A8ges.jpg/1280px-Abbaye_de_Jumi%C3%A8ges.jpg
Abbatiale Sainte-Foy de Conques, Aveyron | 44.5992 | 2.3981 | 0/01/Conques_eglise_face_ter.jpg/1280px-Conques_eglise_face_ter.jpg
Basilique Sainte-Marie-Madeleine de Vézelay | 47.4664 | 3.7483 | a/aa/V%C3%A9zelay_-_Basilique_Sainte-Marie-Madeleine_-_Ext%C3%A9rieur_-_10.jpg/1280px-V%C3%A9zelay_-_Basilique_Sainte-Marie-Madeleine_-_Ext%C3%A9rieur_-_10.jpg
Basilique Notre-Dame de Fourvière, Lyon | 45.7624 | 4.8224 | e/ee/Church_of_Notre_Dame_de_Fourviere_-_Lyon%2C_France_-_panoramio.jpg
Basilique Notre-Dame-de-la-Garde, Marseille | 43.2839 | 5.3712 | 1/13/1027_Basilique_Notre-Dame-de-la-Garde_in_Marseille_at_sunset_Photo_by_Giles_Laurent.jpg/1280px-1027_Basilique_Notre-Dame-de-la-Garde_in_Marseille_at_sunset_Photo_by_Giles_Laurent.jpg
Basilique Sainte-Thérèse de Lisieux | 49.1396 | 0.2364 | 4/45/Basilique_Sainte-Th%C3%A9r%C3%A8se_de_Lisieux-2876.jpg/1280px-Basilique_Sainte-Th%C3%A9r%C3%A8se_de_Lisieux-2876.jpg
Cathédrale Sainte-Cécile d'Albi | 43.9285 | 2.1429 | 6/6e/Saint_Cecilia_Cathedral_of_Albi_05.jpg/1280px-Saint_Cecilia_Cathedral_of_Albi_05.jpg
Cathédrale Saint-Étienne de Bourges | 47.0822 | 2.3992 | 4/42/Bourges_-_Cath%C3%A9drale_Saint-%C3%89tienne_-_Ext%C3%A9rieur_-_05.jpg/1280px-Bourges_-_Cath%C3%A9drale_Saint-%C3%89tienne_-_Ext%C3%A9rieur_-_05.jpg
Cathédrale Saint-Étienne de Metz | 49.1203 | 6.1756 | 3/31/Metz_%28Moselle%29_-_Cath%C3%A9drale_Saint-%C3%89tienne_%2832283913217%29.jpg/1280px-Metz_%28Moselle%29_-_Cath%C3%A9drale_Saint-%C3%89tienne_%2832283913217%29.jpg
Cathédrale Notre-Dame du Puy-en-Velay, Le Puy-en-Velay | 45.0456 | 3.8847 | 6/66/Fa%C3%A7ade_LPEV.jpg/1280px-Fa%C3%A7ade_LPEV.jpg
Chapelle Notre-Dame du Haut, Ronchamp | 47.7039 | 6.6211 | https://thumb.wikimedia.org/wikipedia/fr/thumb/e/ef/2012-Chapelle_Notre-Dame-du-Haut.jpeg/1280px-2012-Chapelle_Notre-Dame-du-Haut.jpeg
Palais idéal, Drôme | 45.2563 | 5.0285 | 1/14/Palais_Id%C3%A9al_%28East_facade%29_May_2014.jpg/1280px-Palais_Id%C3%A9al_%28East_facade%29_May_2014.jpg
Saline royale d'Arc-et-Senans, Doubs | 47.0331 | 5.7811 | d/df/Saline_royale_d%27Arc-et-Senans_nord.jpg/1280px-Saline_royale_d%27Arc-et-Senans_nord.jpg
Hospices de Beaune | 47.0219 | 4.8367 | c/c2/Beaune_-_H%C3%B4tel-Dieu_-_Cour_-_05.jpg/1280px-Beaune_-_H%C3%B4tel-Dieu_-_Cour_-_05.jpg
Citadelle de Besançon | 47.2314 | 6.0325 | a/ab/Aerial_image_of_the_Citadel_of_Besan%C3%A7on_%28view_from_the_southwest%29.jpg/1280px-Aerial_image_of_the_Citadel_of_Besan%C3%A7on_%28view_from_the_southwest%29.jpg
Lion de Belfort | 47.6367 | 6.8647 | 0/04/2014-09-15_16-14-55_lion-belfort.jpg/1280px-2014-09-15_16-14-55_lion-belfort.jpg
Place Stanislas, Nancy | 48.6936 | 6.1833 | c/cd/Nancy_Place_Stanislas_BW_2015-07-18_14-00-16.jpg/1280px-Nancy_Place_Stanislas_BW_2015-07-18_14-00-16.jpg
Louvre-Lens | 50.4307 | 2.8033 | 5/53/Louvre-Lens.jpg/1280px-Louvre-Lens.jpg
Mémorial de Vimy, Pas-de-Calais | 50.3794 | 2.7736 | f/f1/0_Vimy_-_M%C3%A9morial_national_du_Canada_%282%29.JPG/1280px-0_Vimy_-_M%C3%A9morial_national_du_Canada_%282%29.JPG
Beffroi de l'hôtel de ville de Lille | 50.6305 | 3.0698 | 5/54/Lille_beffroi_mairie.jpg/1280px-Lille_beffroi_mairie.jpg
Place de la Bourse, Bordeaux | 44.8415 | -0.5700 | 6/6b/Bordeaux%2C_France_December_17%2C_2016_%2849556985143%29.jpg/1280px-Bordeaux%2C_France_December_17%2C_2016_%2849556985143%29.jpg
Capitole de Toulouse | 43.6044 | 1.4440 | 4/4e/Toulouse_Capitole_Night_Wikimedia_Commons.jpg/1280px-Toulouse_Capitole_Night_Wikimedia_Commons.jpg
Futuroscope, Poitiers | 46.6692 | 0.3690 | d/db/Le_parc_du_futuroscope.JPG/1280px-Le_parc_du_futuroscope.JPG
Puy du Fou, Vendée | 46.8933 | -0.9321 | 8/82/Le_signe_du_triomphe.jpg/1280px-Le_signe_du_triomphe.jpg
Parc Astérix, Oise | 49.1349 | 2.5714 | b/bb/Goudurix.JPG/1280px-Goudurix.JPG
Disneyland Paris, Marne-la-Vallée | 48.8706 | 2.7801 | https://upload.wikimedia.org/wikipedia/fr/6/6b/6270571962_8d7ed4725d_b_%281%29.jpg
Cité du Vin, Bordeaux | 44.8623 | -0.5503 | f/f3/%C2%A9ANAKA-2024-HD-citeExt2.jpg/1280px-%C2%A9ANAKA-2024-HD-citeExt2.jpg
Musée des Confluences, Lyon | 45.7329 | 4.8183 | 2/22/Lyon_-_Mus%C3%A9e_des_Confluences_%2849525806051%29.jpg/1280px-Lyon_-_Mus%C3%A9e_des_Confluences_%2849525806051%29.jpg
Mucem, Marseille | 43.2967 | 5.3600 | https://thumb.wikimedia.org/wikipedia/fr/thumb/0/01/Mucem%2C_Marseille.jpeg/1280px-Mucem%2C_Marseille.jpeg
Les Machines de l'île, Nantes | 47.2061 | -1.5644 | 8/85/Les_Machines_de_l%27Ile_%40_Nantes_%287929839186%29.jpg/1280px-Les_Machines_de_l%27Ile_%40_Nantes_%287929839186%29.jpg
Citadelle de Bonifacio, Corse | 41.3878 | 9.1595 | 8/8e/Corsica_Lucciana_Bonifacio_citadelle_port_de_plaisance.jpg/1280px-Corsica_Lucciana_Bonifacio_citadelle_port_de_plaisance.jpg
Villa Ephrussi de Rothschild, Saint-Jean-Cap-Ferrat | 43.6967 | 7.3286 | a/af/Villa_Ephrussi_de_Rothschild_BW_2011-06-10_11-24-41.JPG/1280px-Villa_Ephrussi_de_Rothschild_BW_2011-06-10_11-24-41.JPG
Trophée des Alpes, La Turbie | 43.7448 | 7.4018 | 0/06/Troph%C3%A9e_d%27Auguste_-_La_Turbie_06.jpg/1280px-Troph%C3%A9e_d%27Auguste_-_La_Turbie_06.jpg
Millau, Aveyron | 44.0986 | 3.0783 | 0/0a/Panorama_de_la_vall%C3%A9e_de_Millau.jpg/1280px-Panorama_de_la_vall%C3%A9e_de_Millau.jpg
Arc de triomphe de l'Étoile, Paris | 48.8738 | 2.2950 | 1/1a/Arc_de_Triomphe_-_Ao%C3%BBt_2026.jpg/1280px-Arc_de_Triomphe_-_Ao%C3%BBt_2026.jpg
Basilique du Sacré-Cœur de Montmartre, Paris | 48.8869 | 2.3431 | d/d1/Sacr%C3%A9_Coeur_Fa%C3%A7ade_1.jpg/1280px-Sacr%C3%A9_Coeur_Fa%C3%A7ade_1.jpg
Pyramide du Louvre, Paris | 48.8609 | 2.3359 | 8/82/Louvre_museum_01.jpg/1280px-Louvre_museum_01.jpg
Stade de France, Saint-Denis | 48.9244 | 2.3600 | 5/53/StadeFranceNationsLeague2018.jpg/1280px-StadeFranceNationsLeague2018.jpg
Stade Vélodrome, Marseille | 43.2698 | 5.3959 | f/fe/Marseille_Basilique_Notre-Dame-de-la-Garde_Vue_sur_le_V%C3%A9lodrome_2.jpg/1280px-Marseille_Basilique_Notre-Dame-de-la-Garde_Vue_sur_le_V%C3%A9lodrome_2.jpg
Centrale nucléaire de Cattenom, Moselle | 49.4158 | 6.2181 | 4/4e/Nuclear_Power_Plant_Cattenom.jpg/1280px-Nuclear_Power_Plant_Cattenom.jpg
Abbaye de Sénanque, Vaucluse | 43.9283 | 5.1869 | 7/76/Abbaye_Notre-Dame_de_S%C3%A9nanque%2C_2022.jpg/1280px-Abbaye_Notre-Dame_de_S%C3%A9nanque%2C_2022.jpg
Abbaye du Thoronet, Var | 43.4603 | 6.2639 | 3/30/Cloister%2C_Abbaye_du_Thoronet%2C_Le_Thoronet.JPG/1280px-Cloister%2C_Abbaye_du_Thoronet%2C_Le_Thoronet.JPG
Abbaye de Fontenay, Côte-d'Or | 47.6394 | 4.3891 | f/fe/Abbaye_de_Fontenay_R01.jpg/1280px-Abbaye_de_Fontenay_R01.jpg
Sanctuaire de Lourdes | 43.0975 | -0.0583 | 2/2a/Lourdes_basilique_vue_depuis_ch%C3%A2teau_%283%29.JPG/1280px-Lourdes_basilique_vue_depuis_ch%C3%A2teau_%283%29.JPG
`,
  },
  {
    map: "france",
    theme: "francenature",
    list: `
Mont Blanc, Haute-Savoie | 45.8326 | 6.8647 | 4/4b/Mont_Blanc_depuis_Valmorel_2.jpg/1280px-Mont_Blanc_depuis_Valmorel_2.jpg
Aiguille du Midi, Chamonix | 45.8786 | 6.8872 | 3/3e/Aiguille-du-Midi-summer.jpg/1280px-Aiguille-du-Midi-summer.jpg
Mer de Glace, Chamonix | 45.9028 | 6.9444 | a/a1/Mer_de_Glace_Glacier_in_France_-_2009-08-06.jpg/1280px-Mer_de_Glace_Glacier_in_France_-_2009-08-06.jpg
Dune du Pilat, Gironde | 44.5899 | -1.2136 | d/d4/DunePyla.JPG/1280px-DunePyla.JPG
Gorges du Verdon, Provence | 43.7590 | 6.3100 | f/f9/Verdon_Gorge_1.jpg/1280px-Verdon_Gorge_1.jpg
Lac de Sainte-Croix, Provence | 43.7636 | 6.1839 | 7/7f/Aerial_image_of_Lake_of_Sainte-Croix_%28view_from_the_west%29.jpg/1280px-Aerial_image_of_Lake_of_Sainte-Croix_%28view_from_the_west%29.jpg
Calanque d'En-Vau, Cassis | 43.2005 | 5.5022 | d/d7/En-Vau_calanque_1.jpg/1280px-En-Vau_calanque_1.jpg
Pont d'Arc, Ardèche | 44.3819 | 4.4167 | d/d2/Pont_d%27Arc_005.jpg/1280px-Pont_d%27Arc_005.jpg
Cap Blanc-Nez, Pas-de-Calais | 50.9251 | 1.7075 | a/a2/Cap_Blanc-Nez.jpg/1280px-Cap_Blanc-Nez.jpg
Cap Gris-Nez, Pas-de-Calais | 50.8712 | 1.5840 | e/e9/Aerial_image_of_Cap_Gris-Nez_%28view_from_the_west%29.jpg/1280px-Aerial_image_of_Cap_Gris-Nez_%28view_from_the_west%29.jpg
Baie de Somme | 50.2111 | 1.6054 | 6/6a/Baie_de_Somme_-_Le_Crotoy_%28_Les_molli%C3%A8res%29.jpg/1280px-Baie_de_Somme_-_Le_Crotoy_%28_Les_molli%C3%A8res%29.jpg
Pointe du Raz, Finistère | 48.0403 | -4.7411 | 4/4c/0_La_Pointe_du_Raz_%C3%A0_Plogoff_%281%29.JPG/1280px-0_La_Pointe_du_Raz_%C3%A0_Plogoff_%281%29.JPG
Pointe du Hoc, Calvados | 49.3979 | -0.9894 | c/cc/01_Pointe_du_Hoc.jpg/1280px-01_Pointe_du_Hoc.jpg
Cap Fréhel, Côtes-d'Armor | 48.6833 | -2.3167 | d/d4/Cap_Frehel_Cliff.jpg/1280px-Cap_Frehel_Cliff.jpg
Côte de granit rose, Côtes-d'Armor | 48.8230 | -3.5340 | a/ae/France_Cotes_d_Armor_Cote_de_granit_rose_04.jpg/1280px-France_Cotes_d_Armor_Cote_de_granit_rose_04.jpg
Castel Meur, Plougrescant | 48.8674 | -3.2347 | 6/62/Castel_Meur_%2827073244892%29.jpg/1280px-Castel_Meur_%2827073244892%29.jpg
Belle-Île-en-Mer, Morbihan | 47.3331 | -3.1870 | 6/69/ArGerveur.jpg/1280px-ArGerveur.jpg
Aiguilles de Port-Coton, Belle-Île | 47.3056 | -3.2403 | 6/66/Les_aiguilles_de_Port_Coton.JPG/1280px-Les_aiguilles_de_Port_Coton.JPG
Marais poitevin, Poitou | 46.3333 | -0.6667 | d/d4/MaraisPoitevin.jpg/1280px-MaraisPoitevin.jpg
Puy de Dôme, Auvergne | 45.7725 | 2.9641 | 3/30/Aerial_image_of_Puy_de_D%C3%B4me_%28view_from_the_west%29.jpg/1280px-Aerial_image_of_Puy_de_D%C3%B4me_%28view_from_the_west%29.jpg
Puy de Sancy, Auvergne | 45.5283 | 2.8142 | 5/58/Vue_du_puy_de_Sancy.JPG/1280px-Vue_du_puy_de_Sancy.JPG
Puy Mary, Cantal | 45.1094 | 2.6761 | 8/8b/PuyMary-1.JPG/1280px-PuyMary-1.JPG
Mont Gerbier-de-Jonc, Ardèche | 44.8444 | 4.2200 | 0/0b/Gerbierdejonc.JPG/1280px-Gerbierdejonc.JPG
Gorges du Tarn, Lozère | 44.3287 | 3.3640 | b/bd/Saint_Chely_Tarn.jpg/1280px-Saint_Chely_Tarn.jpg
Cirque de Navacelles, Gard et Hérault | 43.8930 | 3.5101 | 2/27/243_Gorges_de_la_Vis_M%C3%A9andre_recoup%C3%A9_de_Navacelles_2.JPG/1280px-243_Gorges_de_la_Vis_M%C3%A9andre_recoup%C3%A9_de_Navacelles_2.JPG
Gouffre de Padirac, Lot | 44.8582 | 1.7504 | 2/27/Gouffre-v-hdr.jpg/1280px-Gouffre-v-hdr.jpg
Cirque de Gavarnie, Hautes-Pyrénées | 42.6969 | -0.0081 | 9/9d/Gavarnie_recti_small_Wikimedia_Commons.jpg/1280px-Gavarnie_recti_small_Wikimedia_Commons.jpg
Pic du Midi de Bigorre, Hautes-Pyrénées | 42.9364 | 0.1428 | b/b3/Pic_du_Midi_2.jpg/1280px-Pic_du_Midi_2.jpg
Pic du Midi d'Ossau, Pyrénées-Atlantiques | 42.8431 | -0.4381 | 1/17/Pic_Ossau_Gentau.jpg/1280px-Pic_Ossau_Gentau.jpg
Lac d'Oô, Haute-Garonne | 42.7400 | 0.4920 | d/d5/LACDOO.JPG/1280px-LACDOO.JPG
Lac de Gaube, Hautes-Pyrénées | 42.8311 | -0.1397 | 2/20/Lago_de_Gaube.JPG/1280px-Lago_de_Gaube.JPG
La Rhune, Pays basque | 43.3092 | -1.6356 | 2/27/La_Rhune_Neige.jpg/1280px-La_Rhune_Neige.jpg
Pic du Canigou, Pyrénées-Orientales | 42.5189 | 2.4567 | 8/82/Canigou_enneig%C3%A9_depuis_Mas_Rouby.jpg/1280px-Canigou_enneig%C3%A9_depuis_Mas_Rouby.jpg
Mont Ventoux, Vaucluse | 44.1740 | 5.2783 | 8/86/Mont_ventoux_from_mirabel.jpg/1280px-Mont_ventoux_from_mirabel.jpg
Camargue, Bouches-du-Rhône | 43.5333 | 4.5000 | d/dc/Portrait_de_flamant_rose_dans_la_r%C3%A9serve_nationale_de_Camargue.jpg/1280px-Portrait_de_flamant_rose_dans_la_r%C3%A9serve_nationale_de_Camargue.jpg
Île de Porquerolles, Var | 43.0006 | 6.2272 | 7/79/Courtade_-_01.JPG/1280px-Courtade_-_01.JPG
Lac d'Annecy, Haute-Savoie | 45.8961 | 6.1444 | 3/38/Aerial_image_of_Lake_Annecy_%28view_from_the_south%29.jpg/1280px-Aerial_image_of_Lake_Annecy_%28view_from_the_south%29.jpg
Lac du Bourget, Savoie | 45.7319 | 5.8683 | e/e9/Lac_du_Bourget_%28Ao%C3%BBt_2025%29_-_Vue_depuis_Bourdeau.jpg/1280px-Lac_du_Bourget_%28Ao%C3%BBt_2025%29_-_Vue_depuis_Bourdeau.jpg
Lac de Serre-Ponçon, Hautes-Alpes | 44.5167 | 6.3500 | 7/7d/Aerial_image_of_Lac_de_Serre-Pon%C3%A7on_%28view_from_the_west%29.jpg/1280px-Aerial_image_of_Lac_de_Serre-Pon%C3%A7on_%28view_from_the_west%29.jpg
Mont Aiguille, Isère | 44.8419 | 5.5531 | d/de/Mont_Aiguille_vu_du_Pas_de_l%27Aiguille.JPG/1280px-Mont_Aiguille_vu_du_Pas_de_l%27Aiguille.JPG
La Meije, Hautes-Alpes | 45.0047 | 6.3086 | d/d9/Pic_de_la_Meije.jpg/1280px-Pic_de_la_Meije.jpg
Barre des Écrins, Hautes-Alpes | 44.9219 | 6.3594 | d/d7/Barre_et_Dome_des_Ecrins.jpg/1280px-Barre_et_Dome_des_Ecrins.jpg
Col du Galibier, Savoie et Hautes-Alpes | 45.0642 | 6.4078 | c/c9/Galibier.jpg/1280px-Galibier.jpg
Roche de Solutré, Saône-et-Loire | 46.2986 | 4.7181 | b/b4/Roche_de_Solutr%C3%A9_05.24.jpg/1280px-Roche_de_Solutr%C3%A9_05.24.jpg
Ballon d'Alsace, Vosges | 47.8222 | 6.8453 | f/f0/Ballon_d%27Alsace_%40_Sud_01.jpg/1280px-Ballon_d%27Alsace_%40_Sud_01.jpg
Grand Ballon, Haut-Rhin | 47.9008 | 7.0981 | 2/2a/Grand_Ballon_de_l%27ouest.jpg/1280px-Grand_Ballon_de_l%27ouest.jpg
Lac de Gérardmer, Vosges | 48.0694 | 6.8528 | 9/90/Vue_depuis_la_Tour_de_M%C3%A9relle.jpg/1280px-Vue_depuis_la_Tour_de_M%C3%A9relle.jpg
Aiguilles de Bavella, Corse | 41.8153 | 9.2175 | 7/76/Bavella-Massiv_Korsika.jpg
Calanques de Piana, Corse | 42.2400 | 8.6369 | 3/3b/04_Calanche_Piana.jpg/1280px-04_Calanche_Piana.jpg
Îles Lavezzi, Corse | 41.3409 | 9.2541 | c/c8/Bonifacio_-_Isola_di_Lavezzi_%2802%29.JPG/1280px-Bonifacio_-_Isola_di_Lavezzi_%2802%29.JPG
Réserve naturelle de Scandola, Corse | 42.3589 | 8.5600 | c/c1/0_Scandola_Osani_JPG01.jpg/1280px-0_Scandola_Osani_JPG01.jpg
Monte Cinto, Corse | 42.3797 | 8.9456 | a/a6/Verda48a.jpg
Lac de Melo, Corse | 42.2131 | 9.0225 | 5/55/Lac_de_Melo.jpg
Archipel des Sanguinaires, Corse | 41.8833 | 8.6000 | b/be/Ajaccio-Archipel_des_sanguinaires.JPG/1280px-Ajaccio-Archipel_des_sanguinaires.JPG
Île de Bréhat, Côtes-d'Armor | 48.8475 | -3.0000 | 0/0b/Aerial_image_of_%C3%8Ele-de-Br%C3%A9hat_%28view_from_the_south%29.jpg/1280px-Aerial_image_of_%C3%8Ele-de-Br%C3%A9hat_%28view_from_the_south%29.jpg
Alpe d'Huez, Isère | 45.0603 | 6.0714 | 9/9b/Alpe-dhuez-arrivee-tour.jpg
Parc du Mercantour, Alpes-Maritimes | 44.1428 | 7.1275 | 8/8d/Baisse_des_Cinq_Lacs%2C_Mercantour.jpg/1280px-Baisse_des_Cinq_Lacs%2C_Mercantour.jpg
`,
  },
  {
    map: "france",
    theme: "franceville",
    list: `
Lyon, Rhône | 45.7578 | 4.8322 | 6/6c/01._Panorama_de_Lyon_pris_depuis_le_toit_de_la_Basilique_de_Fourvi%C3%A8re.jpg/1280px-01._Panorama_de_Lyon_pris_depuis_le_toit_de_la_Basilique_de_Fourvi%C3%A8re.jpg
Marseille, Bouches-du-Rhône | 43.2963 | 5.3699 | 8/83/View_of_Marseille_from_Notre-Dame_de_la_Garde_4.jpg/1280px-View_of_Marseille_from_Notre-Dame_de_la_Garde_4.jpg
Nantes, Loire-Atlantique | 47.2181 | -1.5528 | a/a3/Marit%C3%A9.jpg/1280px-Marit%C3%A9.jpg
Nice, Alpes-Maritimes | 43.6959 | 7.2714 | e/e7/Port_Of_Nice%2C_C%C3%B4te_d%27Azur.jpg/1280px-Port_Of_Nice%2C_C%C3%B4te_d%27Azur.jpg
Cannes, Alpes-Maritimes | 43.5513 | 7.0128 | 7/76/Hamnen_Cannes_Mipim_20140312_%2813120667594%29.jpg/1280px-Hamnen_Cannes_Mipim_20140312_%2813120667594%29.jpg
Menton, Alpes-Maritimes | 43.7758 | 7.5027 | a/a3/Altstadt_von_Menton.jpg/1280px-Altstadt_von_Menton.jpg
Èze, Alpes-Maritimes | 43.7286 | 7.3617 | 9/9b/Le_village_d%27Eze.jpg/1280px-Le_village_d%27Eze.jpg
Saint-Tropez, Var | 43.2733 | 6.6396 | d/da/Bell_tower_of_the_church_Our_Lady_of_the_Assumption_in_Saint-Tropez%2C_France_%2852723273607%29.jpg/1280px-Bell_tower_of_the_church_Our_Lady_of_the_Assumption_in_Saint-Tropez%2C_France_%2852723273607%29.jpg
Cassis, Bouches-du-Rhône | 43.2167 | 5.5389 | b/bd/Cassis-Port.jpg/1280px-Cassis-Port.jpg
Gordes, Vaucluse | 43.9119 | 5.2008 | b/b5/0_Gordes_sur_son_piton_rocheux.jpg/1280px-0_Gordes_sur_son_piton_rocheux.jpg
Roussillon, Vaucluse | 43.9031 | 5.2936 | c/c7/Roussillon_%28Vaucluse%29.JPG/1280px-Roussillon_%28Vaucluse%29.JPG
Les Baux-de-Provence, Bouches-du-Rhône | 43.7439 | 4.7953 | 2/2b/Les_Baux-de-Provence.jpg/1280px-Les_Baux-de-Provence.jpg
Moustiers-Sainte-Marie, Alpes-de-Haute-Provence | 43.8483 | 6.2219 | c/c1/Aerial_view_of_Moustiers-Sainte-Marie%2C_France_%2851695233528%29.jpg/1280px-Aerial_view_of_Moustiers-Sainte-Marie%2C_France_%2851695233528%29.jpg
Annecy, Haute-Savoie | 45.9160 | 6.1330 | 5/5a/Annecy-palais2.jpg/1280px-Annecy-palais2.jpg
Grenoble, Isère | 45.1878 | 5.7269 | d/d0/Grenoble_01.JPG/1280px-Grenoble_01.JPG
Chamonix-Mont-Blanc, Haute-Savoie | 45.9231 | 6.8697 | 7/77/Chamonix_-_Arve_river.jpg/1280px-Chamonix_-_Arve_river.jpg
Briançon, Hautes-Alpes | 44.8964 | 6.6356 | 0/02/Vielle_Ville_de_Brian%C3%A7on.jpg/1280px-Vielle_Ville_de_Brian%C3%A7on.jpg
Colmar, Haut-Rhin | 48.0817 | 7.3556 | 8/85/View_of_%C3%89glise_Saint-Martin_%2843833049001%29.jpg/1280px-View_of_%C3%89glise_Saint-Martin_%2843833049001%29.jpg
Riquewihr, Haut-Rhin | 48.1672 | 7.2978 | e/ed/0_Riquewihr_%282%29.jpg/1280px-0_Riquewihr_%282%29.jpg
Eguisheim, Haut-Rhin | 48.0436 | 7.3067 | 0/03/Eguisheim_-_Mairie.jpg/1280px-Eguisheim_-_Mairie.jpg
Strasbourg, Bas-Rhin | 48.5734 | 7.7521 | a/a3/Strasburg.jpg/1280px-Strasburg.jpg
Metz, Moselle | 49.1203 | 6.1778 | 9/9c/Metz_centre_ville.jpg/1280px-Metz_centre_ville.jpg
Dijon, Côte-d'Or | 47.3217 | 5.0414 | 0/0f/Vue_panoramique_de_Dijon_05.jpg/1280px-Vue_panoramique_de_Dijon_05.jpg
Troyes, Aube | 48.2974 | 4.0743 | d/d7/Troyes_centre_ville1.JPG/1280px-Troyes_centre_ville1.JPG
Lille, Nord | 50.6372 | 3.0633 | f/f8/Lille_vue_gd_place.JPG/1280px-Lille_vue_gd_place.JPG
Arras, Pas-de-Calais | 50.2897 | 2.7808 | 5/5e/Beffroi_d%27Arras_%2802%29.jpg/1280px-Beffroi_d%27Arras_%2802%29.jpg
Le Touquet-Paris-Plage, Pas-de-Calais | 50.5186 | 1.5950 | a/ad/Le_Touquet-Paris-Plage_-_Dunes_au_nord_de_la_plage_%282%29.JPG/1280px-Le_Touquet-Paris-Plage_-_Dunes_au_nord_de_la_plage_%282%29.JPG
Honfleur, Calvados | 49.4189 | 0.2331 | 8/82/France_Calvados_Honfleur_port2.jpg/1280px-France_Calvados_Honfleur_port2.jpg
Deauville, Calvados | 49.3592 | 0.0744 | c/ce/Deauville_2008_PD_32.JPG/1280px-Deauville_2008_PD_32.JPG
Étretat, Seine-Maritime | 49.7072 | 0.2075 | d/db/Vue_d%27%C3%89tretat.jpg/1280px-Vue_d%27%C3%89tretat.jpg
Le Havre, Seine-Maritime | 49.4900 | 0.1000 | 5/5b/Le_Havre.jpg
Saint-Malo, Ille-et-Vilaine | 48.6472 | -2.0089 | 1/16/Aerial_image_of_Saint-Malo_%28view_from_the_south%29.jpg/1280px-Aerial_image_of_Saint-Malo_%28view_from_the_south%29.jpg
Dinan, Côtes-d'Armor | 48.4564 | -2.0489 | 1/1a/Dinan_Saint-Sauveur_vue_des_remparts.jpg/1280px-Dinan_Saint-Sauveur_vue_des_remparts.jpg
Cancale, Ille-et-Vilaine | 48.6767 | -1.8519 | 4/4e/Cancale.jpg/1280px-Cancale.jpg
Rennes, Ille-et-Vilaine | 48.1147 | -1.6794 | 4/49/Vue_sud-ouest_de_la_place_du_parlement_de_Bretagne%2C_Rennes%2C_France.jpg/1280px-Vue_sud-ouest_de_la_place_du_parlement_de_Bretagne%2C_Rennes%2C_France.jpg
Vannes, Morbihan | 47.6559 | -2.7603 | 5/53/Port_de_Vannes_quai_Eric_Tabarly.jpg/1280px-Port_de_Vannes_quai_Eric_Tabarly.jpg
Concarneau, Finistère | 47.8761 | -3.9178 | 8/80/Concarneau_overfly.jpg/1280px-Concarneau_overfly.jpg
Quimper, Finistère | 47.9967 | -4.0964 | 9/9e/Odet_in_Quimper.jpg/1280px-Odet_in_Quimper.jpg
Locronan, Finistère | 48.0985 | -4.2060 | d/d8/Bretagne_Finistere_Locronan1_tango7174.jpg/1280px-Bretagne_Finistere_Locronan1_tango7174.jpg
Rochefort-en-Terre, Morbihan | 47.7003 | -2.3353 | a/a0/Rochefort-en-Terre_centre.jpg
La Rochelle, Charente-Maritime | 46.1591 | -1.1517 | 3/30/La_Rochelle_Vieux-Port.JPG/1280px-La_Rochelle_Vieux-Port.JPG
Biarritz, Pyrénées-Atlantiques | 43.4817 | -1.5561 | a/a9/Biarritz-Plage.JPG/1280px-Biarritz-Plage.JPG
Bayonne, Pyrénées-Atlantiques | 43.4936 | -1.4750 | 3/39/Bayonne-Centre_historique-20130811.jpg/1280px-Bayonne-Centre_historique-20130811.jpg
Saint-Jean-de-Luz, Pyrénées-Atlantiques | 43.3911 | -1.6586 | 7/79/Saint_Jean_de_Luz_Port_Eglise.jpg/1280px-Saint_Jean_de_Luz_Port_Eglise.jpg
Espelette, Pyrénées-Atlantiques | 43.3414 | -1.4464 | e/e1/Espelette_Eglise.jpg/1280px-Espelette_Eglise.jpg
Arcachon, Gironde | 44.6528 | -1.1692 | 4/4d/Moulleau.JPG/1280px-Moulleau.JPG
Saint-Émilion, Gironde | 44.8943 | -0.1557 | 7/7a/Panorama_de_Saint_Emilion_De_la_tour_du_roi_2_-_Gironde.jpg/1280px-Panorama_de_Saint_Emilion_De_la_tour_du_roi_2_-_Gironde.jpg
Sarlat-la-Canéda, Dordogne | 44.8928 | 1.2153 | 6/6c/Sarlat-la-Can%C3%A9da-Place.jpg/1280px-Sarlat-la-Can%C3%A9da-Place.jpg
La Roque-Gageac, Dordogne | 44.8255 | 1.1843 | 7/74/Gageac01.jpg/1280px-Gageac01.jpg
Rocamadour, Lot | 44.8003 | 1.6186 | a/a2/Rocamadour%2C_Lot%2C_Midi-Pyr%C3%A9n%C3%A9es%2C_france.jpg/1280px-Rocamadour%2C_Lot%2C_Midi-Pyr%C3%A9n%C3%A9es%2C_france.jpg
Saint-Cirq-Lapopie, Lot | 44.4653 | 1.6706 | d/de/Rue_de_la_Pelissaria.jpg/1280px-Rue_de_la_Pelissaria.jpg
Conques, Aveyron | 44.6003 | 2.3972 | 4/4a/Conques%2C_Aveyron%2C_France_-_Flickr_-_pom%27..jpg/1280px-Conques%2C_Aveyron%2C_France_-_Flickr_-_pom%27..jpg
Albi, Tarn | 43.9289 | 2.1464 | 6/63/%28Albi%29_La_chauss%C3%A9e_des_moulins_%C3%A0_Albi.jpg/1280px-%28Albi%29_La_chauss%C3%A9e_des_moulins_%C3%A0_Albi.jpg
Cordes-sur-Ciel, Tarn | 44.0644 | 1.9536 | 9/93/Aerial_image_of_Cordes-sur-Ciel_%28view_from_the_southwest%29.jpg/1280px-Aerial_image_of_Cordes-sur-Ciel_%28view_from_the_southwest%29.jpg
Toulouse, Haute-Garonne | 43.6045 | 1.4440 | 7/7f/Toulouse_-_View_on_Saint_Sernin.jpg
Collioure, Pyrénées-Orientales | 42.5267 | 3.0814 | 1/14/Collioure_002.jpg
Perpignan, Pyrénées-Orientales | 42.6986 | 2.8956 | 7/7c/Cour_du_Campo_Santo.jpg/1280px-Cour_du_Campo_Santo.jpg
Sète, Hérault | 43.4053 | 3.6975 | 8/8d/La_Grace_%28ship%2C_2010%29%2C_S%C3%A8te%2C_H%C3%A9rault_01.jpg/1280px-La_Grace_%28ship%2C_2010%29%2C_S%C3%A8te%2C_H%C3%A9rault_01.jpg
Béziers, Hérault | 43.3476 | 3.2190 | 0/03/CathedraleEtVieuxPontBeziers.jpg/1280px-CathedraleEtVieuxPontBeziers.jpg
Aigues-Mortes, Gard | 43.5675 | 4.1933 | 1/15/Aigues-Mortes%2C_France_2022.jpg/1280px-Aigues-Mortes%2C_France_2022.jpg
La Grande-Motte, Hérault | 43.5614 | 4.0858 | b/bc/Aerial_view_of_La_Grande-Motte_01.jpg/1280px-Aerial_view_of_La_Grande-Motte_01.jpg
Le Puy-en-Velay, Haute-Loire | 45.0442 | 3.8858 | f/ff/00_0590_Le_Puy-en-Velay_-_D%C3%A9partement_Haute-Loire.jpg/1280px-00_0590_Le_Puy-en-Velay_-_D%C3%A9partement_Haute-Loire.jpg
Clermont-Ferrand, Puy-de-Dôme | 45.7759 | 3.0823 | c/c3/Grande_roue_-_Clermont-Ferrand.jpg/1280px-Grande_roue_-_Clermont-Ferrand.jpg
Vézelay, Yonne | 47.4664 | 3.7483 | 7/78/Village_de_V%C3%A9zelay.jpg/1280px-Village_de_V%C3%A9zelay.jpg
Semur-en-Auxois, Côte-d'Or | 47.4914 | 4.3336 | 1/1c/Semur-en-Auxois_-_Vue_depuis_le_viaduc_ferroviaire_-_1.jpg/1280px-Semur-en-Auxois_-_Vue_depuis_le_viaduc_ferroviaire_-_1.jpg
Bonifacio, Corse-du-Sud | 41.3900 | 9.1500 | 1/11/Aerial_image_of_Bonifacio_%28view_from_the_southwest%29.jpg/1280px-Aerial_image_of_Bonifacio_%28view_from_the_southwest%29.jpg
Porto-Vecchio, Corse-du-Sud | 41.5917 | 9.2803 | 7/7f/Porto-Vechio_Port1a.jpg/1280px-Porto-Vechio_Port1a.jpg
Ajaccio, Corse-du-Sud | 41.9267 | 8.7369 | 8/84/Aiacciu.jpg/1280px-Aiacciu.jpg
Bastia, Haute-Corse | 42.7008 | 9.4503 | 2/23/Port_of_Bastia%2C_Corsica%2C_France_%2852723300062%29.jpg/1280px-Port_of_Bastia%2C_Corsica%2C_France_%2852723300062%29.jpg
Corte, Haute-Corse | 42.3064 | 9.1514 | c/c8/Aerial_view_of_Corte%2C_Corsica%2C_France_%2852723814411%29.jpg/1280px-Aerial_view_of_Corte%2C_Corsica%2C_France_%2852723814411%29.jpg
Pérouges, Ain | 45.9030 | 5.1800 | 2/27/Vue_drone_de_la_cit%C3%A9_m%C3%A9di%C3%A9vale_de_P%C3%A9rouges_%28avril_2021%29_au_premier_plan_Porte-d%27en-Bas.JPG/1280px-Vue_drone_de_la_cit%C3%A9_m%C3%A9di%C3%A9vale_de_P%C3%A9rouges_%28avril_2021%29_au_premier_plan_Porte-d%27en-Bas.JPG
Nancy, Meurthe-et-Moselle | 48.6936 | 6.1846 | 3/3b/Nancy%2C_Place_Stanislas%2C_E.H%C3%A9r%C3%A9%2C_1752-60.jpg/1280px-Nancy%2C_Place_Stanislas%2C_E.H%C3%A9r%C3%A9%2C_1752-60.jpg
Besançon, Doubs | 47.2431 | 6.0219 | f/f0/Besan%C3%A7on%2C_la_vieille_ville_vue_depuis_les_Glacis.jpg/1280px-Besan%C3%A7on%2C_la_vieille_ville_vue_depuis_les_Glacis.jpg
Provins, Seine-et-Marne | 48.5604 | 3.2990 | 8/80/0_Provins_-_Le_centre_historique_de_la_ville_basse.JPG/1280px-0_Provins_-_Le_centre_historique_de_la_ville_basse.JPG
Calvi, Haute-Corse | 42.5686 | 8.7569 | a/ad/Northwest_side_of_the_Citadel_of_Calvi%2C_Corsica%2C_France_%2852723823056%29.jpg/1280px-Northwest_side_of_the_Citadel_of_Calvi%2C_Corsica%2C_France_%2852723823056%29.jpg
Salers, Cantal | 45.1389 | 2.4950 | 3/3d/Salers_Beffroi.JPG/1280px-Salers_Beffroi.JPG
`,
  },
];

/** Ces adresses-là sont des photos réduites. */
const COMMONS = "https://upload.wikimedia.org/wikipedia/commons/";
const THUMBS = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
export const photoUrl = (path: string): string =>
  `${path.split("/").length > 3 ? THUMBS : COMMONS}${path}`;

/** La latitude et la longitude des bords de chaque carte. */
const EDGES: Readonly<
  Partial<Record<MapId, readonly [number, number, number, number]>>
> = {
  monde: [90, 180, -90, -180],
  france: [51.5, 10, 41, -5.8],
};

/** Ces deux cartes ont des degrés réguliers : une règle de trois suffit. */
export function pointOn(
  map: MapId,
  latitude: number,
  longitude: number,
): [number, number] {
  const [top, right, bottom, left] = EDGES[map] ?? [1, 1, 0, 0];
  const round = (share: number): number => Number(share.toFixed(4));
  return [
    round((longitude - left) / (right - left)),
    round((top - latitude) / (top - bottom)),
  ];
}
