/**
 * « Est-ce réel ? » : les images viennent de Wikimedia Commons. Une image IA n'est prise que
 * si sa fiche dit qu'une IA l'a faite, et une photo que si elle y était avant 2021.
 */
import { AI_CHOICES, type LogoTwist } from "../backend/src/contract.ts";

export const COMMONS = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";

/** Une image par ligne : ce qu'on voit | d'où ça vient | chemin. */
export const shots: readonly {
  answer: (typeof AI_CHOICES)[number];
  list: string;
}[] = [
  {
    answer: "Image IA",
    list: `
L'Arc de Triomphe à Noël | Faite avec Midjourney | f/f5/Christmas_at_Arc_de_Triomphe_2023.png/960px-Christmas_at_Arc_de_Triomphe_2023.png
Une vieille voiture sur la route | Faite avec Midjourney | 3/33/Midjourney_-_Oldtimer.png/960px-Midjourney_-_Oldtimer.png
Un ovni sur une comète | Faite avec Stable Diffusion | c/c0/Comet_colonized_by_extraterrestrials_134_million_years_ago%3B_long-term_underground_system_still_intact_%28AI_art%29.jpg/960px-Comet_colonized_by_extraterrestrials_134_million_years_ago%3B_long-term_underground_system_still_intact_%28AI_art%29.jpg
Un lac en Inde | Faite avec Gemini | c/cb/%E0%B0%9A%E0%B1%86%E0%B0%B0%E0%B1%81%E0%B0%B5%E0%B1%81%E0%B0%95%E0%B0%9F%E0%B1%8D%E0%B0%9F.png/960px-%E0%B0%9A%E0%B1%86%E0%B0%B0%E0%B1%81%E0%B0%B5%E0%B1%81%E0%B0%95%E0%B0%9F%E0%B1%8D%E0%B0%9F.png
Une crête au soleil | Faite avec Adobe Firefly | a/ab/Adobe_Firefly_generated_landscape_photography.jpg/960px-Adobe_Firefly_generated_landscape_photography.jpg
Des montagnes sous la neige | Faite avec Meta AI | 6/60/Cold_mountains_of_middle_east.jpg/960px-Cold_mountains_of_middle_east.jpg
Une caravane dans le désert | Faite avec ChatGPT | 3/31/Dunes_de_Merzouga%2C_l%27erg_chebbi_%28Sahara_marocain%29.png/960px-Dunes_de_Merzouga%2C_l%27erg_chebbi_%28Sahara_marocain%29.png
Des tulipes devant une maison japonaise | Faite avec Leonardo AI | a/ad/Japanese_buildings_and_Turkish_tulips.jpg/960px-Japanese_buildings_and_Turkish_tulips.jpg
Une vallée sous les nuages | Faite avec Stable Diffusion | 7/79/Late_Afternoon_Cloudy_Valley_%28SD3.5%29.webp/960px-Late_Afternoon_Cloudy_Valley_%28SD3.5%29.webp
Un village entre les falaises | Faite avec Gemini | 1/1e/Human_Settlement_Surrounded_by_Cliffs_Gemini_Generated.png/960px-Human_Settlement_Surrounded_by_Cliffs_Gemini_Generated.png
Une ville au Congo | Faite avec une IA | 9/99/Mbuji-Mayi_Skyline.png/960px-Mbuji-Mayi_Skyline.png
Un salon avec vue | Faite avec Midjourney | e/ee/Room_with_an_urealistic_view_on_a_forest_landscape_by_AI%3B_%27The_Television%27s_in_Another_Room%27.jpg/960px-Room_with_an_urealistic_view_on_a_forest_landscape_by_AI%3B_%27The_Television%27s_in_Another_Room%27.jpg
Une rivière dans la vallée | Faite avec Ideogram | 4/44/Scenic_Valley_in_the_Afternoon_%28Ideogram_2.0%29.webp/960px-Scenic_Valley_in_the_Afternoon_%28Ideogram_2.0%29.webp
Une vallée au couchant | Faite avec Flux | c/cb/Sunset_Valley_%28FLUX_1.1_Pro_Raw%29.webp/960px-Sunset_Valley_%28FLUX_1.1_Pro_Raw%29.webp
Un village vu du ciel | Faite avec une IA | b/bf/Raspberry_Creek_Shoalwater_Flyover_2024.png/960px-Raspberry_Creek_Shoalwater_Flyover_2024.png
Un village dans les collines | Faite avec ChatGPT | e/e0/%D9%82%D8%B1%D9%8A%D8%AA_%D8%A7%D9%84%D8%A3%D8%B3%D8%A8%D8%A7%D8%B7.png/960px-%D9%82%D8%B1%D9%8A%D8%AA_%D8%A7%D9%84%D8%A3%D8%B3%D8%A8%D8%A7%D8%B7.png
Un chaton et des canetons | Faite avec DALL-E | 3/3c/Ducklings_and_kittens_play_super_cute_high_resulotion.png/960px-Ducklings_and_kittens_play_super_cute_high_resulotion.png
Un étalon qui se cabre | Faite avec DALL-E | 6/68/Stallion_rearing.png/960px-Stallion_rearing.png
Une biche dans la neige | Faite avec DALL-E | 3/30/DALL.E2_-_Looking_at_a_Rudolph_deer_thru_the_peepholes_-_variant_2.jpg/960px-DALL.E2_-_Looking_at_a_Rudolph_deer_thru_the_peepholes_-_variant_2.jpg
Un âne entre deux sacs | Faite avec DALL-E | 4/45/Ane_de_Buridan_%28illustration_ChatGPT4_-_Dall-e3%29.jpg/960px-Ane_de_Buridan_%28illustration_ChatGPT4_-_Dall-e3%29.jpg
Un canard et son milkshake | Faite avec DALL-E | 8/8d/Milkshake_duck_DALLE2.png/960px-Milkshake_duck_DALLE2.png
Un rouge-gorge sur des livres | Faite avec DALL-E | d/d4/DALL%C2%B7E_2022-11-07_19.47.06_-_A_robin_keeps_watch_over_encyclopedia.png/960px-DALL%C2%B7E_2022-11-07_19.47.06_-_A_robin_keeps_watch_over_encyclopedia.png
Un gorille au zoo | Faite avec DALL-E | f/fb/Gare_au_Gorille_%28chatGPT_4.0_et_Dall-E_3.0%29.jpg/960px-Gare_au_Gorille_%28chatGPT_4.0_et_Dall-E_3.0%29.jpg
Un cochon d'Inde au micro | Faite avec DALL-E | b/bb/Meerschweinchen_erh%C3%A4lt_Literaturpreis.png/960px-Meerschweinchen_erh%C3%A4lt_Literaturpreis.png
Un ours dans les fleurs | Faite avec Midjourney | 7/71/An_Asian_black_bear_amidst_mahua_flowers_%2852842957476%29.png/960px-An_Asian_black_bear_amidst_mahua_flowers_%2852842957476%29.png
Un cavalier en forêt | Faite avec Stable Diffusion | 5/5f/Centaur_Failed_Generation_in_Stable_Diffusion.png/960px-Centaur_Failed_Generation_in_Stable_Diffusion.png
Des lapins dans un champ | Faite avec Stable Diffusion | 1/1f/SD_-_Three_Rabbits.png/960px-SD_-_Three_Rabbits.png
Une femme et son chien | Faite avec Adobe Firefly | 3/33/Adobe_Firefly_generated_realistic_portrait.jpg/960px-Adobe_Firefly_generated_realistic_portrait.jpg
Une raie manta rose | Faite avec une IA | 6/6c/Inspector_Clouseau_pink_reef_manta_ray_underwater_illustration_AI.png/960px-Inspector_Clouseau_pink_reef_manta_ray_underwater_illustration_AI.png
Un plat au resto | Faite avec Midjourney | 8/83/Generative_AI_can_be_used_to_create_realistic_images_of_food_dishes.jpg/960px-Generative_AI_can_be_used_to_create_realistic_images_of_food_dishes.jpg
Une pomme verte | Faite avec Midjourney | a/a9/Green_apple_gen.png/960px-Green_apple_gen.png
Une dosa, la crêpe indienne | Faite avec une IA | f/f5/Dosa_IMAGE.png/960px-Dosa_IMAGE.png
Un gigot | Faite avec une IA | 3/32/Gigot.png/960px-Gigot.png
Un chameau couché | Faite avec une IA | d/df/%D0%92%D0%B5%D1%80%D0%B1%D0%BB%D1%8E%D0%B4%D0%B8%D0%BA.webp/960px-%D0%92%D0%B5%D1%80%D0%B1%D0%BB%D1%8E%D0%B4%D0%B8%D0%BA.webp
Un séchoir à charcuterie | Faite avec Gemini | 6/6f/Gemini_Generated_Image_97ct5d97ct5d97ct.jpg/960px-Gemini_Generated_Image_97ct5d97ct5d97ct.jpg
Un poireau | Faite avec Craiyon | c/c7/Leek_on_a_white_background.png/960px-Leek_on_a_white_background.png
Un ragoût de mouton | Faite avec une IA | d/dd/Khasir_Rejala_Bangladesh.jpg/960px-Khasir_Rejala_Bangladesh.jpg
Un curry de poisson | Faite avec une IA | e/ee/Koi_fish_curry_Bangladesh.png/960px-Koi_fish_curry_Bangladesh.png
De la glace à la lavande | Faite avec une IA | f/fc/Levendul%C3%A1s_fagylalt.png/960px-Levendul%C3%A1s_fagylalt.png
Des dango et un thé vert | Faite avec une IA | a/a4/Hanami_dango_and_green_tea.jpg/960px-Hanami_dango_and_green_tea.jpg
Un café yin et yang | Faite avec Midjourney | 7/79/Yin_%26_Yang_Coffee_Cup_-_Midjourney%2BFirefly%2BPhotoshop.jpg/960px-Yin_%26_Yang_Coffee_Cup_-_Midjourney%2BFirefly%2BPhotoshop.jpg
Une boîte de soupe Wikipédia | Faite avec une IA | a/a5/Wikipedia_Alphabet_Soup_-_avoid_unnecessary_jargon%21.png/960px-Wikipedia_Alphabet_Soup_-_avoid_unnecessary_jargon%21.png
Un verre de cidre | Faite avec une IA | 4/4d/Cidre-pays-d-auge-aop.png/960px-Cidre-pays-d-auge-aop.png
Une boule de Noël | Faite avec DALL-E | 3/39/Christmas_image_by_DALL-E_3_2023_002.jpg/960px-Christmas_image_by_DALL-E_3_2023_002.jpg
Un champ sous l'orage | Faite avec Grok | 9/9e/Boghveden_Andersen_AI_Grok_2025_Gryka.jpg/960px-Boghveden_Andersen_AI_Grok_2025_Gryka.jpg
Une villa au bord de l'eau | Faite avec DALL-E | 2/2b/DALL-E_3_example_AI_generated_image.png/960px-DALL-E_3_example_AI_generated_image.png
Une ville du futur, très verte | Faite avec Stable Diffusion | 8/8c/Solarpunk%2C_a_positive_possible_near-future.jpg/960px-Solarpunk%2C_a_positive_possible_near-future.jpg
Un homme dans un couloir | Faite avec Stable Diffusion | 1/11/New_customer_for_the_%22Beloved_Brethren_Moratorium%22%2C_subsidiary_of_theoLife_Industries_%28Ubik%29_04.jpg/960px-New_customer_for_the_%22Beloved_Brethren_Moratorium%22%2C_subsidiary_of_theoLife_Industries_%28Ubik%29_04.jpg
Un plafond en béton | Faite avec DALL-E | 4/4c/Sostre_de_ciment_%28feminisme%29_-_DALL-E_%281%29.png/960px-Sostre_de_ciment_%28feminisme%29_-_DALL-E_%281%29.png
Une ruelle en Espagne | Faite avec Stable Diffusion | 4/48/Stable_Diffusion_-_In_Spain_-_1.png/960px-Stable_Diffusion_-_In_Spain_-_1.png
Une ville envahie par les plantes | Faite avec Stable Diffusion | 7/71/Green_sustainable_city_with_lots_of_public_transport_and_green_spaces.jpg/960px-Green_sustainable_city_with_lots_of_public_transport_and_green_spaces.jpg
Un monastère espagnol | Faite avec ChatGPT | 6/6a/Valent%C3%ADn_Carderera_y_Solano_%281820-59%29_Monasterio_de_San_Diego_en_Alcal%C3%A1_de_Henares%2C_recreaci%C3%B3n.png/960px-Valent%C3%ADn_Carderera_y_Solano_%281820-59%29_Monasterio_de_San_Diego_en_Alcal%C3%A1_de_Henares%2C_recreaci%C3%B3n.png
Une maison moderne | Faite avec Gemini | d/d6/Bangunan_Dunia_Langit.png/960px-Bangunan_Dunia_Langit.png
Un château et son allée | Faite avec une IA | 7/7c/Ch%C3%A2teau_de_Bettancourt02_sepia.png/960px-Ch%C3%A2teau_de_Bettancourt02_sepia.png
Une petite chapelle | Faite avec Gemini | c/c3/AI_generated_Image_Marienkapelle_Zeil_am_Main_1727.jpg/960px-AI_generated_Image_Marienkapelle_Zeil_am_Main_1727.jpg
Une tour en ruine | Faite avec une IA | 5/58/Corbaistouriareconstitution.png/960px-Corbaistouriareconstitution.png
Un château au bout des arbres | Faite avec Gemini | f/f4/Saint-Brieuc_-_Ch%C3%A2teau_Bily_-_AD22_-_16FI4814_%28g%C3%A9n%C3%A9r%C3%A9_par_IA_G%C3%A9mini%29.png/960px-Saint-Brieuc_-_Ch%C3%A2teau_Bily_-_AD22_-_16FI4814_%28g%C3%A9n%C3%A9r%C3%A9_par_IA_G%C3%A9mini%29.png
Un sanctuaire romain vu du ciel | Faite avec Gemini | c/c8/Sanctuary_of_Ercole_Vincitore_Tivoli_Render_Model_Gemini-generated.png/960px-Sanctuary_of_Ercole_Vincitore_Tivoli_Render_Model_Gemini-generated.png
Un sanctuaire romain plein de monde | Faite avec Gemini | c/cd/Sanctuary_of_Ercole_Vincitore_Tivoli_Render_Model_Inside_Gemini-generated.png/960px-Sanctuary_of_Ercole_Vincitore_Tivoli_Render_Model_Inside_Gemini-generated.png
Une synagogue disparue | Faite avec une IA | 5/57/Synagoge-alsfeld-rekonstruktion.png/960px-Synagoge-alsfeld-rekonstruktion.png
`,
  },
  {
    answer: "Vraie photo",
    list: `
Coucher de soleil au Venezuela | Photo de 2014 | 3/3f/Juan_Griego_Sunset.jpg/960px-Juan_Griego_Sunset.jpg
Aurore boréale en Norvège | Photo de 2012 | 9/9b/Aurora_borealis_above_Lyngenfjorden%2C_2012_March.jpg/960px-Aurora_borealis_above_Lyngenfjorden%2C_2012_March.jpg
Aurore boréale en Suède | Photo de 2018 | a/a6/Aurora_in_Abisko_near_Tornetr%C3%A4sk.jpg/960px-Aurora_in_Abisko_near_Tornetr%C3%A4sk.jpg
Bryce Canyon, aux États-Unis | Photo de 2006 | c/c9/Bryce_Canyon_Hoodoos.jpg/960px-Bryce_Canyon_Hoodoos.jpg
Le Grand Canyon | Photo de 2013 | 7/7b/Grand_Canyon_Hopi_Point_with_rainbow_2013.jpg/960px-Grand_Canyon_Hopi_Point_with_rainbow_2013.jpg
Un donut | Photo de 2011 | 4/4f/Entenmann-Cake-Donut.jpg/960px-Entenmann-Cake-Donut.jpg
Une babka | Photo de 2013 | 2/2c/Babka%2C_M%C3%BAnich%2C_Alemania%2C_2013-04-01%2C_DD_01.JPG/960px-Babka%2C_M%C3%BAnich%2C_Alemania%2C_2013-04-01%2C_DD_01.JPG
Une tarte en cire, dans une vitrine au Japon | Photo de 2009 | 7/79/Wax-_cake_model_Japan1550.jpg/960px-Wax-_cake_model_Japan1550.jpg
Un burger de McDonald's | Photo de 2011 | c/ce/McDonald%27s_Quarter_Pounder_with_Cheese%2C_United_States.jpg/960px-McDonald%27s_Quarter_Pounder_with_Cheese%2C_United_States.jpg
L'île de Ko Tapu, en Thaïlande | Photo de 2013 | e/e3/Isla_Tapu%2C_Phuket%2C_Tailandia%2C_2013-08-20%2C_DD_36.JPG/960px-Isla_Tapu%2C_Phuket%2C_Tailandia%2C_2013-08-20%2C_DD_36.JPG
Un palétuvier aux îles Andaman | Photo de 2009 | 5/51/Havelock_Island%2C_Mangrove_tree_on_the_beach%2C_Andaman_Islands.jpg/960px-Havelock_Island%2C_Mangrove_tree_on_the_beach%2C_Andaman_Islands.jpg
Une amanite tue-mouches | Photo de 2009 | 0/03/Fly_Agaric_mushroom_04.jpg/960px-Fly_Agaric_mushroom_04.jpg
Des pholiotes | Photo de 2013 | 6/65/Sparrige_Sch%C3%BCppling_%28Pholiota_squarrosa%29.jpg/960px-Sparrige_Sch%C3%BCppling_%28Pholiota_squarrosa%29.jpg
Des macarons | Photo de 2011 | 6/65/Macarons_Marcolini_02.jpg/960px-Macarons_Marcolini_02.jpg
Tokyo, la nuit | Photo de 2019 | d/dc/Colorful_neon_street_signs_in_Kabukich%C5%8D%2C_Shinjuku%2C_Tokyo.jpg/960px-Colorful_neon_street_signs_in_Kabukich%C5%8D%2C_Shinjuku%2C_Tokyo.jpg
La forêt de kimonos, à Kyoto | Photo de 2019 | 5/54/Kimono_Forest_at_night%2C_Arashiyama_Station%2C_Arashiyama%2C_Kyoto%2C_Japan.jpg/960px-Kimono_Forest_at_night%2C_Arashiyama_Station%2C_Arashiyama%2C_Kyoto%2C_Japan.jpg
Une montgolfière à Louxor | Photo de 2009 | 4/41/Balloon_over_Luxor_-_Egypt_denoised.jpg/960px-Balloon_over_Luxor_-_Egypt_denoised.jpg
Une montgolfière en Cappadoce | Photo de 2014 | a/a4/Hot_air_balloon_in_Cappadocia_02.jpg/960px-Hot_air_balloon_in_Cappadocia_02.jpg
Une locomotive à vapeur allemande | Photo de 2013 | 3/32/Lok_99_222_im_Bahnhof_Wernigerode.jpg/960px-Lok_99_222_im_Bahnhof_Wernigerode.jpg
Un chat dans la neige | Photo de 2010 | b/b6/Felis_catus-cat_on_snow.jpg/960px-Felis_catus-cat_on_snow.jpg
Un chat et un lézard | Photo de 2018 | 7/72/Cat_playing_with_a_lizard.jpg/960px-Cat_playing_with_a_lizard.jpg
Un chat | Photo de 2018 | 5/5e/Domestic_Cat_Face_Shot.jpg/960px-Domestic_Cat_Face_Shot.jpg
Un berger allemand | Photo de 2011 | 6/61/20110425_German_Shepherd_Dog_8505.jpg/960px-20110425_German_Shepherd_Dog_8505.jpg
Un chien qui s'ébroue | Photo de 2010 | a/a0/German-Shepherd-dog-rainbow-shake.jpg/960px-German-Shepherd-dog-rainbow-shake.jpg
Une chienne et ses petits | Photo de 2019 | 9/9d/White_dog_sleeping_on_the_floor_with_puppies_after_nursing_in_Don_Det_Laos.jpg/960px-White_dog_sleeping_on_the_floor_with_puppies_after_nursing_in_Don_Det_Laos.jpg
Un tigre de Sibérie | Photo de 2006 | 2/27/Siberischer_tiger_de.jpg/960px-Siberischer_tiger_de.jpg
Un tigre blanc | Photo de 2014 | 6/6b/White_Tiger_in_Touroparc.jpg/960px-White_Tiger_in_Touroparc.jpg
Un poisson-ballon à Hawaï | Photo de 2008 | 8/8d/Arothron_hispidus_is_kissing_my_camera_at_Big_Island_of_Hawaii.jpg/960px-Arothron_hispidus_is_kissing_my_camera_at_Big_Island_of_Hawaii.jpg
Des poissons-clowns | Photo de 2013 | a/ad/Amphiprion_ocellaris_%28Clown_anemonefish%29_by_Nick_Hobgood.jpg/960px-Amphiprion_ocellaris_%28Clown_anemonefish%29_by_Nick_Hobgood.jpg
Un éléphant dans une rivière du Laos | Photo de 2019 | c/c3/Asian_elephant_walking_in_Tad_Lo_river_at_golden_hour%2C_Bolaven_Plateau%2C_Laos.jpg/960px-Asian_elephant_walking_in_Tad_Lo_river_at_golden_hour%2C_Bolaven_Plateau%2C_Laos.jpg
Un bébé hamster | Photo de 2020 | 0/0f/Baby_Hamster_-_2_Weeks_Old.jpg/960px-Baby_Hamster_-_2_Weeks_Old.jpg
Un bison à Yellowstone | Photo de 2016 | d/d1/American_bison_in_Yellowstone_National_Park.jpg/960px-American_bison_in_Yellowstone_National_Park.jpg
Un léopard de l'Amour | Photo de 2007 | 0/09/Amur_Leopard_Pittsburgh_Zoo.jpg/960px-Amur_Leopard_Pittsburgh_Zoo.jpg
Un ours kodiak | Photo de 2010 | 7/71/2010-kodiak-bear-1.jpg/960px-2010-kodiak-bear-1.jpg
Un renard d'Alaska | Photo de 2015 | 8/8e/Alaska_Red_Fox_%28Vulpes_vulpes%29.jpg/960px-Alaska_Red_Fox_%28Vulpes_vulpes%29.jpg
Un panda roux | Photo de 2019 | e/e0/Ailurus_fulgens_-_Karlsruhe_Zoo_01.jpg/960px-Ailurus_fulgens_-_Karlsruhe_Zoo_01.jpg
Un macaque qui bâille | Photo de 2016 | 5/5e/Bonnet_Macaque_DSC_1125.jpg/960px-Bonnet_Macaque_DSC_1125.jpg
Un loris | Photo de 2017 | 4/4d/Coucang.jpg/960px-Coucang.jpg
Un alligator albinos | Photo de 2008 | 4/4f/Albino_Alligator_2008.jpg/960px-Albino_Alligator_2008.jpg
Une couleuvre | Photo de 2009 | 3/37/AD2009Aug07_Natrix_helvetica_01.jpg/960px-AD2009Aug07_Natrix_helvetica_01.jpg
Un agame du Sinaï | Photo de 2010 | 7/7e/AgamaSinaita01_ST_10.jpg/960px-AgamaSinaita01_ST_10.jpg
Des pêches | Photo de 2013 | 9/9e/Autumn_Red_peaches.jpg/960px-Autumn_Red_peaches.jpg
Un labre de Californie, au marché | Photo de 2007 | 8/83/California_Sheephead_%28Semicossyphus_pulcher%29_at_Ensenada%27s_fishmarket.jpg/960px-California_Sheephead_%28Semicossyphus_pulcher%29_at_Ensenada%27s_fishmarket.jpg
Du bleu de Gex | Photo de 2010 | a/a8/Bleu_de_Gex.jpg/960px-Bleu_de_Gex.jpg
Un bolet au bord d'un lac | Photo de 2009 | 5/59/Boletus_in_Finnish_forest.jpg/960px-Boletus_in_Finnish_forest.jpg
Des champignons bleus | Photo de 2011 | 8/8a/Chlorociboria-aeruginascens.jpg/960px-Chlorociboria-aeruginascens.jpg
Des ronds dans l'eau | Photo de 2006 | 4/43/2006-01-14_Surface_waves.jpg/960px-2006-01-14_Surface_waves.jpg
Une goutte qui rebondit | Photo de 2006 | a/ab/2006-01-28_Drop-impact.jpg/960px-2006-01-28_Drop-impact.jpg
Un arc de brouillard | Photo de 2009 | a/ac/360_degrees_fogbow.jpg/960px-360_degrees_fogbow.jpg
Une tempête en Bretagne | Photo de 2008 | 8/88/A_storm_at_Pors-Loubous.jpg/960px-A_storm_at_Pors-Loubous.jpg
Un orage à Belfort | Photo de 2013 | 4/4b/2013-08-07_04-23-26-foudre-belfort.jpg/960px-2013-08-07_04-23-26-foudre-belfort.jpg
Un bombardier B-2 | Photo de 2007 | 4/47/B-2_Spirit_original.jpg/960px-B-2_Spirit_original.jpg
Une Ford A de 1928 | Photo de 2005 | 0/0c/1928_Model_A_Ford.jpg/960px-1928_Model_A_Ford.jpg
Une voiture décorée à San Francisco | Photo de 2013 | 0/0f/Artcarfest_in_San_Francisco_1.jpg/960px-Artcarfest_in_San_Francisco_1.jpg
Le train de la Bernina, en Suisse | Photo de 2010 | e/e7/Berninabahn_zwischen_Lagalb_und_Ospizio_Bernina_im_Winter.jpg/960px-Berninabahn_zwischen_Lagalb_und_Ospizio_Bernina_im_Winter.jpg
L'aqueduc de Ségovie | Photo de 2005 | 6/63/AcueductoSegovia04.JPG/960px-AcueductoSegovia04.JPG
Le pont d'Alcántara | Photo de 2006 | d/d5/Bridge_Alcantara.JPG/960px-Bridge_Alcantara.JPG
La vieille ville de Kharanaq, en Iran | Photo de 2011 | 6/63/20110102_Kharanaq_old_city_Iran.jpg/960px-20110102_Kharanaq_old_city_Iran.jpg
Un feu d'artifice à Singapour | Photo de 2011 | a/ae/1_singapore_national_day_parade_2011_fireworks.jpg/960px-1_singapore_national_day_parade_2011_fireworks.jpg
Des immeubles à Londres | Photo de 2013 | 3/39/7_More_London_Riverside_at_dusk%2C_London%2C_UK_-_Diliff.jpg/960px-7_More_London_Riverside_at_dusk%2C_London%2C_UK_-_Diliff.jpg
Un temple grec en Sicile | Photo de 2012 | d/d9/Agrigent_BW_2012-10-07_12-24-45.JPG/960px-Agrigent_BW_2012-10-07_12-24-45.JPG
La Broadway Tower, en Angleterre | Photo de 2012 | 5/5d/Broadway_Tower_2012.jpg/960px-Broadway_Tower_2012.jpg
Un phare à Bonifacio | Photo de 2013 | 6/68/Bonifacio_phare_Madonetta.jpg/960px-Bonifacio_phare_Madonetta.jpg
La cathédrale d'Albi | Photo de 2008 | b/ba/Albi_cathedral_-_choir_and_choir_screen.jpg/960px-Albi_cathedral_-_choir_and_choir_screen.jpg
L'Alpamayo, au Pérou | Photo de 2005 | 2/2f/Alpamayo.jpg/960px-Alpamayo.jpg
Une plage des Seychelles | Photo de 2008 | f/f6/Anse_Source_d%27Argent_2-La_Digue.jpg/960px-Anse_Source_d%27Argent_2-La_Digue.jpg
Le Machu Picchu | Photo de 2009 | 6/62/80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg/960px-80_-_Machu_Picchu_-_Juin_2009_-_edit.jpg
La côte de Tasmanie | Photo de 2009 | 3/37/Bicheno_Seascape_1.jpg/960px-Bicheno_Seascape_1.jpg
Une cascade en Australie | Photo de 2010 | 2/2d/Dangar_Falls_Dorrigo-retouched-by-karstn.jpg/960px-Dangar_Falls_Dorrigo-retouched-by-karstn.jpg
Un lac en Autriche | Photo de 2018 | 7/7d/Almsee_Nordbucht-4224.jpg/960px-Almsee_Nordbucht-4224.jpg
Castle Mountain, au Canada | Photo de 2019 | c/c0/Castle_Mountain.jpg/960px-Castle_Mountain.jpg
Le lac Louise, au Canada | Photo de 2019 | 6/6c/1_lake_louise_pano_2019.jpg/960px-1_lake_louise_pano_2019.jpg
Un désert au Chili | Photo de 2016 | d/d3/Catedrales_de_Tara%2C_Chile%2C_2016-02-07%2C_DD_62.JPG/960px-Catedrales_de_Tara%2C_Chile%2C_2016-02-07%2C_DD_62.JPG
`,
  },
];

/** Le vrai logo, et trois façons de le fausser, à remplacer dans le texte du SVG. */
export const logos: readonly {
  brand: string;
  url: string;
  twists: readonly [LogoTwist, LogoTwist, LogoTwist];
}[] = [
  {
    brand: "Google",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Google_2026_logo.svg",
    twists: [
      [
        ['#fc413d"', "~0~"],
        ['#ffbe00"', "~1~"],
        ["~0~", '#ffbe00"'],
        ["~1~", '#fc413d"'],
      ],
      [
        ['#3186ff"', "~0~"],
        ['#fc413d"', "~1~"],
        ["~0~", '#fc413d"'],
        ["~1~", '#3186ff"'],
      ],
      [
        ['#00af57"', "~0~"],
        ['#3186ff"', "~1~"],
        ["~0~", '#3186ff"'],
        ["~1~", '#00af57"'],
      ],
    ],
  },
  {
    brand: "Microsoft",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    twists: [
      [
        ['#F25022"', "~0~"],
        ['#7FBA00"', "~1~"],
        ["~0~", '#7FBA00"'],
        ["~1~", '#F25022"'],
      ],
      [
        ['#00A4EF"', "~0~"],
        ['#FFB900"', "~1~"],
        ["~0~", '#FFB900"'],
        ["~1~", '#00A4EF"'],
      ],
      [
        ['#F25022"', "~0~"],
        ['#00A4EF"', "~1~"],
        ["~0~", '#00A4EF"'],
        ["~1~", '#F25022"'],
      ],
    ],
  },
  {
    brand: "Pepsi",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/68/Pepsi_2023.svg",
    twists: [
      [
        ['#ff1400"', "~0~"],
        ['#0e0e96"', "~1~"],
        ["~0~", '#0e0e96"'],
        ["~1~", '#ff1400"'],
      ],
      [
        [
          '<path fill="#ff1400" d="M105.78 11.04a94',
          '<path transform="matrix(-1 0 0 1 211.56 0)" fill="#ff1400" d="M105.78 11.04a94',
        ],
        [
          '<path fill="#0e0e96" d="M105.83 200.54a9',
          '<path transform="matrix(-1 0 0 1 211.56 0)" fill="#0e0e96" d="M105.83 200.54a9',
        ],
      ],
      [['#0e0e96"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Burger King",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Burger_King_2020.svg",
    twists: [
      [
        ['#FF8732"', "~0~"],
        ['#D62300"', "~1~"],
        ["~0~", '#D62300"'],
        ["~1~", '#FF8732"'],
      ],
      [['#FF8732"', '#ffc400"']],
      [['#D62300"', '#0a4fb3"']],
    ],
  },
  {
    brand: "McDonald's",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/ca/McDonald%27s_with_slogan_2020.svg",
    twists: [
      [
        ["#ffbc0d;", "~0~"],
        ["#db0007;", "~1~"],
        ["~0~", "#db0007;"],
        ["~1~", "#ffbc0d;"],
      ],
      [
        [
          '<path class="cls-1" d="m925.34,294.81c-8',
          '<path transform="matrix(1 0 0 -1 0 1422.548)" class="cls-1" d="m925.34,294.81c-8',
        ],
      ],
      [["#db0007;", "#0a4fb3;"]],
    ],
  },
  {
    brand: "Mastercard",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2019_logo.svg",
    twists: [
      [
        ['#EB001B"', "~0~"],
        ['#F79E1B"', "~1~"],
        ["~0~", '#F79E1B"'],
        ["~1~", '#EB001B"'],
      ],
      [['#EB001B"', '#0a4fb3"']],
      [['#F79E1B"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Visa",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Visa_Inc._logo_%282021%E2%80%93present%29.svg",
    twists: [
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 324.68">',
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40.476 0 1080.952 324.68"><g transform="matrix(1 0 0.249328 1 -40.47591 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#1434cb"', '#e4002b"']],
      [['#1434cb"', '#0b9a4a"']],
    ],
  },
  {
    brand: "IKEA",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg",
    twists: [
      [
        ['#0058AB"', "~0~"],
        ['#FBD914"', "~1~"],
        ['#0058A3"', "~2~"],
        ["~0~", '#FBD914"'],
        ["~1~", '#0058AB"'],
        ["~2~", '#FBD914"'],
      ],
      [
        ['#0058AB"', "~0~"],
        ['#0058A3"', "~1~"],
        ["~0~", '#e4002b"'],
        ["~1~", '#e4002b"'],
      ],
      [
        ['#0058AB"', "~0~"],
        ['#0058A3"', "~1~"],
        ["~0~", '#0b9a4a"'],
        ["~1~", '#0b9a4a"'],
      ],
    ],
  },
  {
    brand: "Lego",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/24/LEGO_logo.svg",
    twists: [
      [
        ['#E3000B"', "~0~"],
        ['#FFED00"', "~1~"],
        ["~0~", '#FFED00"'],
        ["~1~", '#E3000B"'],
      ],
      [['#E3000B"', '#0055BF"']],
      [['#FFED00"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Nike",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
    twists: [
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="356.39" viewBox="135.5 361.38 1000 356.39">',
          '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="356.39" viewBox="135.5 361.38 1000 356.39"><g transform="matrix(-1 0 0 1 1271 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="356.39" viewBox="135.5 361.38 1000 356.39">',
          '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="356.39" viewBox="135.5 361.38 1000 356.39"><g transform="matrix(1 0 0 -1 0 1079.15)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="356.39" viewBox="135.5 361.38 1000 356.39">',
          '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="356.39" viewBox="135.5 361.38 1000 356.39"><g transform="matrix(-1 0 0 -1 1271 1079.15)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
    ],
  },
  {
    brand: "Adidas",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Adidas_2022_logo.svg",
    twists: [
      [
        [
          '<svg version="1.0" viewBox="0 0 1e3 593.2" xmlns="http://www.w3.org/2000/svg">',
          '<svg version="1.0" viewBox="0 0 1e3 593.2" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(-1 0 0 1 1000 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg version="1.0" viewBox="0 0 1e3 593.2" xmlns="http://www.w3.org/2000/svg">',
          '<svg version="1.0" viewBox="0 0 1e3 593.2" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(1 0 0 -1 0 593.2)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg version="1.0" viewBox="0 0 1e3 593.2" xmlns="http://www.w3.org/2000/svg">',
          '<svg version="1.0" viewBox="0 0 1e3 593.2" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(-1 0 0 -1 1000 593.2)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
    ],
  },
  {
    brand: "Puma",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Puma-logo-%28text%29.svg",
    twists: [
      [
        [
          '<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\r\n\t viewBox="0 0 2021 628.6" style="enable-background:new 0 0 2021 628.6;" xml:space="preserve">',
          '<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\r\n\t viewBox="-78.364 0 2177.728 628.6" style="enable-background:new 0 0 2021 628.6;" xml:space="preserve"><g transform="matrix(1 0 -0.249328 1 78.36379 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\r\n\t viewBox="0 0 2021 628.6" style="enable-background:new 0 0 2021 628.6;" xml:space="preserve">',
          '<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\r\n\t viewBox="-78.364 0 2177.728 628.6" style="enable-background:new 0 0 2021 628.6;" xml:space="preserve"><g transform="matrix(1 0 0.249328 1 -78.36379 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\r\n\t viewBox="0 0 2021 628.6" style="enable-background:new 0 0 2021 628.6;" xml:space="preserve">',
          '<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\r\n\t viewBox="0 0 2021 628.6" style="enable-background:new 0 0 2021 628.6;" xml:space="preserve"><g transform="matrix(1 0 0 0.6 0 125.72)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
    ],
  },
  {
    brand: "Audi",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg",
    twists: [
      [
        [
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   width="1000"\n   height="353.07501"\n   viewBox="0 0 264.58333 93.417766"\n   version="1.1"\n   id="svg8"\n   sodipodi:docname="Audi_2016.svg"\n   inkscape:version="0.92.2 (5c3e80d, 2017-08-06)">',
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   width="1000"\n   height="353.07501"\n   viewBox="0 0 264.58333 93.417766"\n   version="1.1"\n   id="svg8"\n   sodipodi:docname="Audi_2016.svg"\n   inkscape:version="0.92.2 (5c3e80d, 2017-08-06)"><g transform="translate(0 -3.3)" fill="none" stroke="#000" stroke-width="9"><circle cx="80" cy="50" r="33"/><circle cx="132" cy="50" r="33"/><circle cx="184" cy="50" r="33"/></g><g display="none">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   width="1000"\n   height="353.07501"\n   viewBox="0 0 264.58333 93.417766"\n   version="1.1"\n   id="svg8"\n   sodipodi:docname="Audi_2016.svg"\n   inkscape:version="0.92.2 (5c3e80d, 2017-08-06)">',
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   width="1000"\n   height="353.07501"\n   viewBox="0 0 264.58333 93.417766"\n   version="1.1"\n   id="svg8"\n   sodipodi:docname="Audi_2016.svg"\n   inkscape:version="0.92.2 (5c3e80d, 2017-08-06)"><g transform="translate(0 -3.3)" fill="none" stroke="#000" stroke-width="9"><circle cx="37" cy="50" r="33"/><circle cx="85" cy="50" r="33"/><circle cx="132" cy="50" r="33"/><circle cx="180" cy="50" r="33"/><circle cx="228" cy="50" r="33"/></g><g display="none">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        [
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   width="1000"\n   height="353.07501"\n   viewBox="0 0 264.58333 93.417766"\n   version="1.1"\n   id="svg8"\n   sodipodi:docname="Audi_2016.svg"\n   inkscape:version="0.92.2 (5c3e80d, 2017-08-06)">',
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   width="1000"\n   height="353.07501"\n   viewBox="0 0 264.58333 93.417766"\n   version="1.1"\n   id="svg8"\n   sodipodi:docname="Audi_2016.svg"\n   inkscape:version="0.92.2 (5c3e80d, 2017-08-06)"><g transform="translate(0 -3.3)" fill="none" stroke="#000" stroke-width="9"><circle cx="33" cy="50" r="33"/><circle cx="99" cy="50" r="33"/><circle cx="165" cy="50" r="33"/><circle cx="231" cy="50" r="33"/></g><g display="none">',
        ],
        ["</svg>", "</g></svg>"],
      ],
    ],
  },
  {
    brand: "Volkswagen",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Volkswagen_logo_2019.svg",
    twists: [
      [
        [
          '<svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">',
          '<svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(1 0 0 -1 0 1024)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [["rgb(0, 30, 80)", "#e4002b"]],
      [["rgb(0, 30, 80)", "#0b9a4a"]],
    ],
  },
  {
    brand: "Citroën",
    url: "https://upload.wikimedia.org/wikipedia/commons/d/dd/Citroen_2022.svg",
    twists: [
      [
        [
          '<path\n   d="m 537.16,84.16 c -139.42,0 -',
          '<path transform="matrix(1 0 0 -1 0 795.93)"\n   d="m 537.16,84.16 c -139.42,0 -',
        ],
      ],
      [
        [
          '<path\n   d="m 537.16,84.16 c -139.42,0 -',
          '<path transform="matrix(6.123234e-17 1 -1 6.123234e-17 935.125 -139.195)"\n   d="m 537.16,84.16 c -139.42,0 -',
        ],
      ],
      [
        [
          '<path\n   d="m 537.16,84.16 c -139.42,0 -',
          '<path transform="matrix(6.123234e-17 -1 1 6.123234e-17 139.195 935.125)"\n   d="m 537.16,84.16 c -139.42,0 -',
        ],
      ],
    ],
  },
  {
    brand: "Mitsubishi",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Mitsubishi_motors_new_logo.svg",
    twists: [
      [
        [
          '<polygon id="polygon36" points="87 70.9 ',
          '<polygon transform="matrix(1 0 0 -1 0 107.0763)" id="polygon36" points="87 70.9 ',
        ],
        [
          '<polygon id="polygon38" points="87 70.9 ',
          '<polygon transform="matrix(1 0 0 -1 0 107.0763)" id="polygon38" points="87 70.9 ',
        ],
        [
          '<polygon id="polygon40" points="87 70.9 ',
          '<polygon transform="matrix(1 0 0 -1 0 107.0763)" id="polygon40" points="87 70.9 ',
        ],
      ],
      [['#e60013"', '#0a4fb3"']],
      [['#e60013"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Hyundai",
    url: "https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_Motor_Company_logo.svg",
    twists: [
      [
        [
          '<path\n       d="m 56.707,29.416 c 0.714,',
          '<path transform="matrix(-1 0 0 1 96.6025 -1.084202e-19)"\n       d="m 56.707,29.416 c 0.714,',
        ],
      ],
      [["#003984;", "#e4002b;"]],
      [["#003984;", "#0b9a4a;"]],
    ],
  },
  {
    brand: "Chevrolet",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/55/Chevrolet_simple_logo.svg",
    twists: [
      [['#141414"', '#e4002b"']],
      [
        [
          '<path d="M97.1822 172.635L133.263 103.02',
          '<path transform="matrix(-1 0 0 1 739.44 0)" d="M97.1822 172.635L133.263 103.02',
        ],
      ],
      [['#141414"', '#0a4fb3"']],
    ],
  },
  {
    brand: "Tesla",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    twists: [
      [
        [
          '<path transform="translate(-33.796,-64.797)" d="m173.132 80.',
          '<path display="none" transform="translate(-33.796,-64.797)" d="m173.132 80.',
        ],
      ],
      [
        [
          'transform="translate(-33.796,-64.797)"',
          'transform="matrix(1 0 0 -1 -33.796 316.1592)"',
        ],
      ],
      [['#e82127"', '#0a4fb3"']],
    ],
  },
  {
    brand: "Spotify",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/bd/2024_Spotify_Logo.svg",
    twists: [
      [
        [
          '<path\n           d="M 78.984445,1.679917',
          '<path transform="matrix(1 -0.00006440323 0 -1 -1.776357e-15 113.6918)"\n           d="M 78.984445,1.679917',
        ],
      ],
      [
        ["#1ED760;", "~0~"],
        ["#1ed760;", "~1~"],
        ["~0~", "#00a3e0;"],
        ["~1~", "#00a3e0;"],
      ],
      [
        [
          '<path\n           d="M 78.984445,1.679917',
          '<path transform="matrix(-0.00003697131 0.8709895 -1.14812 0.00003697131 142.0914 -10.07288)"\n           d="M 78.984445,1.679917',
        ],
      ],
    ],
  },
  {
    brand: "YouTube",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/20/YouTube_2024.svg",
    twists: [
      [
        [
          '<path\n         d="m 133.78487,179.3484 -',
          '<path transform="matrix(-1 0 0 1 236.4219 0)"\n         d="m 133.78487,179.3484 -',
        ],
      ],
      [['#ff0033"', '#0a4fb3"']],
      [
        [
          '<path\n         d="m 133.78487,179.3484 -',
          '<path transform="matrix(6.123234e-17 -1 1 6.123234e-17 -60.96988 297.3918)"\n         d="m 133.78487,179.3484 -',
        ],
      ],
    ],
  },
  {
    brand: "Netflix",
    url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    twists: [
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="276.742" viewBox="0 0 1024 276.742">',
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-34.5 0 1093 276.742"><g transform="matrix(1 0 -0.249328 1 34.49977 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#d81f26"', '#0a4fb3"']],
      [['#d81f26"', '#ff7a00"']],
    ],
  },
  {
    brand: "Facebook",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b9/2023_Facebook_icon.svg",
    twists: [
      [["#0866ff;", "#0b9a4a;"]],
      [["#0866ff;", "#e4002b;"]],
      [["#0866ff;", "#7a1fa2;"]],
    ],
  },
  {
    brand: "WhatsApp",
    url: "https://upload.wikimedia.org/wikipedia/commons/4/4c/WhatsApp_Logo_green.svg",
    twists: [
      [
        [
          '<svg width="360" height="362" viewBox="0 0 360 362" fill="none" xmlns="http://www.w3.org/2000/svg">',
          '<svg width="360" height="362" viewBox="0 0 360 362" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(-1 0 0 1 360 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#25D366"', '#00a3e0"']],
      [
        [
          '<svg width="360" height="362" viewBox="0 0 360 362" fill="none" xmlns="http://www.w3.org/2000/svg">',
          '<svg width="360" height="362" viewBox="0 0 360 362" fill="none" xmlns="http://www.w3.org/2000/svg"><g transform="matrix(-1 0 0 -1 360 362)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
    ],
  },
  {
    brand: "TikTok",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Tiktok_logo_text.svg",
    twists: [
      [['#25F4EE"', '#ffe600"']],
      [
        ['#25F4EE"', "~0~"],
        ['#FE2C55"', "~1~"],
        ["~0~", '#FE2C55"'],
        ["~1~", '#25F4EE"'],
      ],
      [['#FE2C55"', '#7be000"']],
    ],
  },
  {
    brand: "LinkedIn",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/aa/LinkedIn_2021.svg",
    twists: [
      [["#0a66c2;", "#0b9a4a;"]],
      [["#0a66c2;", "#e4002b;"]],
      [["#0a66c2;", "#7a1fa2;"]],
    ],
  },
  {
    brand: "Reddit",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Reddit_wordmark.svg",
    twists: [
      [['#ff4500"', '#0a4fb3"']],
      [['#ff4500"', '#0b9a4a"']],
      [['#ff4500"', '#ffc400"']],
    ],
  },
  {
    brand: "Pinterest",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Pinterest_Logo_3.svg",
    twists: [
      [['#E60023"', '#0a4fb3"']],
      [['#E60023"', '#0b9a4a"']],
      [['#E60023"', '#ff7a00"']],
    ],
  },
  {
    brand: "Airbnb",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",
    twists: [
      [['#FF5A5F"', '#00a3e0"']],
      [['#FF5A5F"', '#0b9a4a"']],
      [['#FF5A5F"', '#ffc400"']],
    ],
  },
  {
    brand: "Intermarché",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Intermarch%C3%A9_logo_2009_classic.svg",
    twists: [
      [["#ed1d24;", "#0b9a4a;"]],
      [["#ed1d24;", "#0a4fb3;"]],
      [["#ed1d24;", "#ff7a00;"]],
    ],
  },
  {
    brand: "Lidl",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/91/Lidl-Logo.svg",
    twists: [
      [
        ['#0050aa"', "~0~"],
        ['#fff000"', "~1~"],
        ["~0~", '#fff000"'],
        ["~1~", '#0050aa"'],
      ],
      [
        ['#0050aa"', "~0~"],
        ['#e60a14"', "~1~"],
        ["~0~", '#e60a14"'],
        ["~1~", '#0050aa"'],
      ],
      [
        ['#e60a14"', "~0~"],
        ['#fff000"', "~1~"],
        ["~0~", '#fff000"'],
        ["~1~", '#e60a14"'],
      ],
    ],
  },
  {
    brand: "Aldi",
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f0/AldiNord-WorldwideLogo.svg",
    twists: [
      [
        ['#c80000"', "~0~"],
        ['#001e78"', "~1~"],
        ["~0~", '#001e78"'],
        ["~1~", '#c80000"'],
      ],
      [
        ['#001e78"', "~0~"],
        ['#00b4dc"', "~1~"],
        ["~0~", '#00b4dc"'],
        ["~1~", '#001e78"'],
      ],
      [['#c80000"', '#ffc400"']],
    ],
  },
  {
    brand: "Decathlon",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Decathlon_-_logo_%28France%2C_2024%29.svg",
    twists: [
      [
        [
          '<path fill="#3642b8" stroke="#3642b8" stroke-width="0.09375" opacity="1.00" d=" M 260.85 5',
          '<path transform="matrix(-1 0 0 1 450.34 0)" fill="#3642b8" stroke="#3642b8" stroke-width="0.09375" opacity="1.00" d=" M 260.85 5',
        ],
      ],
      [['#3642b8"', '#0b9a4a"']],
      [
        [
          '<path fill="#3642b8" stroke="#3642b8" stroke-width="0.09375" opacity="1.00" d=" M 260.85 5',
          '<path transform="matrix(1 0 0 -1 0 387.684)" fill="#3642b8" stroke="#3642b8" stroke-width="0.09375" opacity="1.00" d=" M 260.85 5',
        ],
      ],
    ],
  },
  {
    brand: "Fnac",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Fnac_Logo.svg",
    twists: [
      [['#EBB300"', '#e4002b"']],
      [['#EBB300"', '#0b9a4a"']],
      [['#EBB300"', '#00a3e0"']],
    ],
  },
  {
    brand: "Orange",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Orange_logo.svg",
    twists: [
      [
        [
          '<path fill="#FFFFFF" d="M111.2,256c-4,2.',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M111.2,256c-4,2.',
        ],
        [
          '<path fill="#FFFFFF" d="M129.5,221.1l8.6',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M129.5,221.1l8.6',
        ],
        [
          '<path fill="#FFFFFF" d="M233.7,260.2c-11',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M233.7,260.2c-11',
        ],
        [
          '<path fill="#FFFFFF" d="M34.9,260.6c-10.',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M34.9,260.6c-10.',
        ],
        [
          '<path fill="#FFFFFF" d="M61.5,220h9.9v4.',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M61.5,220h9.9v4.',
        ],
        [
          '<path fill="#FFFFFF" d="M190.3,251c7.9-0',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M190.3,251c7.9-0',
        ],
        [
          '<path fill="#FFFFFF" d="M255.7,206.8h-4.',
          '<path transform="matrix(1 0 0 1 0 -198.45)" fill="#FFFFFF" d="M255.7,206.8h-4.',
        ],
      ],
      [['#FF7900"', '#e4002b"']],
      [['#FF7900"', '#ffc400"']],
    ],
  },
  {
    brand: "SFR",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/97/SFR-2022-logo.svg",
    twists: [
      [["#e2001a;", "#0a4fb3;"]],
      [
        [
          '<path\n     d="M 494.39069,646.93437 V 33',
          '<path transform="matrix(1 0 0 1 -120 0)"\n     d="M 494.39069,646.93437 V 33',
        ],
      ],
      [["#e2001a;", "#0b9a4a;"]],
    ],
  },
  {
    brand: "Bouygues Telecom",
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f8/Bouygues_Telecom_201x_logo.svg",
    twists: [
      [
        [
          '<path\n     d="m 728.767,261.457 c 22.772',
          '<path transform="matrix(1 0 0 -1 0 267.1283)"\n     d="m 728.767,261.457 c 22.772',
        ],
        [
          '<path\n     d="m 671.959,261.457 c -22.77',
          '<path transform="matrix(1 0 0 -1 0 267.1283)"\n     d="m 671.959,261.457 c -22.77',
        ],
        [
          'transform="translate(539.403,-0.06399918)"',
          'transform="matrix(1 0 0 -1 539.403 267.1923)"',
        ],
      ],
      [
        ["#ea5b0f;", "~0~"],
        ["#0055a4;", "~1~"],
        ["~0~", "#0055a4;"],
        ["~1~", "#ea5b0f;"],
      ],
      [
        ["#009dcc;", "~0~"],
        ["#ea5b0f;", "~1~"],
        ["~0~", "#ea5b0f;"],
        ["~1~", "#009dcc;"],
      ],
    ],
  },
  {
    brand: "La Poste",
    url: "https://upload.wikimedia.org/wikipedia/commons/7/79/La_Poste_Logo.svg",
    twists: [
      [
        [
          '<path d="M12.2341 0.655016L23.9979 6.002',
          '<path transform="matrix(-1 0 0 1 54.756 0)" d="M12.2341 0.655016L23.9979 6.002',
        ],
        [
          '<path d="M23.9979 8.29785H53.3473C53.686',
          '<path transform="matrix(-1 0 0 1 54.756 0)" d="M23.9979 8.29785H53.3473C53.686',
        ],
        [
          '<path d="M9.16797 24.0003L28.4352 23.641',
          '<path transform="matrix(-1 0 0 1 54.756 0)" d="M9.16797 24.0003L28.4352 23.641',
        ],
      ],
      [['#003DA5"', '#0b9a4a"']],
      [
        [
          '<path d="M12.2341 0.655016L23.9979 6.002',
          '<path transform="matrix(1 0 0 -1 0 23.814)" d="M12.2341 0.655016L23.9979 6.002',
        ],
        [
          '<path d="M23.9979 8.29785H53.3473C53.686',
          '<path transform="matrix(1 0 0 -1 0 23.814)" d="M23.9979 8.29785H53.3473C53.686',
        ],
        [
          '<path d="M9.16797 24.0003L28.4352 23.641',
          '<path transform="matrix(1 0 0 -1 0 23.814)" d="M9.16797 24.0003L28.4352 23.641',
        ],
      ],
    ],
  },
  {
    brand: "BNP Paribas",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/6a/BNP_Paribas.svg",
    twists: [
      [
        ["#E20613;", "~0~"],
        ["#007744;", "~1~"],
        ['#007744"', "~2~"],
        ['#057B5B"', "~3~"],
        ['#04A47B"', "~4~"],
        ["~0~", "#81e206;"],
        ["~1~", "#080077;"],
        ["~2~", '#080077"'],
        ["~3~", '#20057b"'],
        ["~4~", '#2b04a4"'],
      ],
      [
        ["#E20613;", "~0~"],
        ["#007744;", "~1~"],
        ['#007744"', "~2~"],
        ['#057B5B"', "~3~"],
        ['#04A47B"', "~4~"],
        ["~0~", "#0681e2;"],
        ["~1~", "#770800;"],
        ["~2~", '#770800"'],
        ["~3~", '#7b2005"'],
        ["~4~", '#a42b04"'],
      ],
      [
        ["#E20613;", "~0~"],
        ["#007744;", "~1~"],
        ['#007744"', "~2~"],
        ['#057B5B"', "~3~"],
        ['#04A47B"', "~4~"],
        ["~0~", "#0b06e2;"],
        ["~1~", "#774e00;"],
        ["~2~", '#774e00"'],
        ["~3~", '#7b6505"'],
        ["~4~", '#a48804"'],
      ],
    ],
  },
  {
    brand: "Société générale",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/cd/Logo-SG-Soci%C3%A9t%C3%A9-G%C3%A9n%C3%A9rale.svg",
    twists: [
      [
        [
          '<rect x="52.6744461" y="0.0000336" style',
          '<rect transform="matrix(1 0 0 -1 0 42.0318)" x="52.6744461" y="0.0000336" style',
        ],
        [
          '<rect x="52.6744804" y="23.0999565" widt',
          '<rect transform="matrix(1 0 0 -1 0 42.0318)" x="52.6744804" y="23.0999565" widt',
        ],
        [
          '<rect x="52.6744461" y="18.9000263" styl',
          '<rect transform="matrix(1 0 0 -1 0 42.0318)" x="52.6744461" y="18.9000263" styl',
        ],
      ],
      [
        ["rgb(230, 0, 40)", "~0~"],
        ["#ff2b50;", "~1~"],
        ["~0~", "#0a4fb3"],
        ["~1~", "#0a4fb3;"],
      ],
      [
        [
          '<rect x="52.6744461" y="0.0000336" style',
          '<rect transform="matrix(6.123234e-17 1 -1 6.123234e-17 94.7559 -52.7241)" x="52.6744461" y="0.0000336" style',
        ],
        [
          '<rect x="52.6744804" y="23.0999565" widt',
          '<rect transform="matrix(6.123234e-17 1 -1 6.123234e-17 94.7559 -52.7241)" x="52.6744804" y="23.0999565" widt',
        ],
        [
          '<rect x="52.6744461" y="18.9000263" styl',
          '<rect transform="matrix(6.123234e-17 1 -1 6.123234e-17 94.7559 -52.7241)" x="52.6744461" y="18.9000263" styl',
        ],
      ],
    ],
  },
  {
    brand: "Crédit agricole",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Cr%C3%A9dit_Agricole_2020_logo.svg",
    twists: [
      [
        ['#e20613"', "~0~"],
        ['#008a91"', "~1~"],
        ["~0~", '#008a91"'],
        ["~1~", '#e20613"'],
      ],
      [['#006645"', '#0a4fb3"']],
      [
        ['#006645"', "~0~"],
        ['#e20613"', "~1~"],
        ["~0~", '#e20613"'],
        ["~1~", '#006645"'],
      ],
    ],
  },
  {
    brand: "EDF",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/12/%C3%89lectricit%C3%A9_de_France_logo.svg",
    twists: [
      [
        [
          '<path fill-rule="evenodd" clip-rule="eve',
          '<path transform="matrix(-1 0 0 1 274.8278 0)" fill-rule="evenodd" clip-rule="eve',
        ],
      ],
      [
        ['#FF5E11"', "~0~"],
        ['#07387A"', "~1~"],
        ["~0~", '#07387A"'],
        ["~1~", '#FF5E11"'],
      ],
      [['#FF5E11"', '#0b9a4a"']],
    ],
  },
  {
    brand: "FedEx",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b9/FedEx_Corporation_-_2016_Logo.svg",
    twists: [
      [
        ['#f60"', "~0~"],
        ['#652c8f"', "~1~"],
        ["~0~", '#652c8f"'],
        ["~1~", '#f60"'],
      ],
      [['#652c8f"', '#0a4fb3"']],
      [['#652c8f"', '#0b9a4a"']],
    ],
  },
  {
    brand: "DHL",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/ac/DHL_Logo.svg",
    twists: [
      [
        ['#fecc00"', "~0~"],
        ['#d50029"', "~1~"],
        ["~0~", '#d50029"'],
        ["~1~", '#fecc00"'],
      ],
      [
        [
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   version="1.0"\n   id="Ebene_1"\n   width="175.748"\n   height="38.785999"\n   viewBox="0 0 175.748 38.786"\n   overflow="visible"\n   enable-background="new 0 0 175.748 38.786"\n   xml:space="preserve"\n   sodipodi:docname="DHL_Logo.svg"\n   inkscape:version="1.0.2 (e86c870879, 2021-01-15, custom)">',
          '<svg\n   xmlns:dc="http://purl.org/dc/elements/1.1/"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   version="1.0"\n   id="Ebene_1"\n  \n  \n   viewBox="-10.311 0 196.371 38.786"\n   overflow="visible"\n   enable-background="new 0 0 175.748 38.786"\n   xml:space="preserve"\n   sodipodi:docname="DHL_Logo.svg"\n   inkscape:version="1.0.2 (e86c870879, 2021-01-15, custom)"><g transform="matrix(1 0 0.5317094 1 -10.31144 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#d50029"', '#0a4fb3"']],
    ],
  },
  {
    brand: "UPS",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/6b/United_Parcel_Service_logo_2014.svg",
    twists: [
      [
        ['#301506"', "~0~"],
        ['#fab80a"', "~1~"],
        ["~0~", '#fab80a"'],
        ["~1~", '#301506"'],
      ],
      [['#301506"', '#0a2a66"']],
      [['#fab80a"', '#7ac143"']],
    ],
  },
  {
    brand: "Intel",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/85/Intel_logo_2023.svg",
    twists: [
      [["#04C7FD;", "#ff7a00;"]],
      [["#0068B5;", "#0b9a4a;"]],
      [["#0068B5;", "#e4002b;"]],
    ],
  },
  {
    brand: "Nvidia",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a4/NVIDIA_logo.svg",
    twists: [
      [
        [
          '<path d="M16.889,8.985L16.889,6.28C17.15',
          '<path transform="matrix(-1 0 0 1 45.592 0)" d="M16.889,8.985L16.889,6.28C17.15',
        ],
      ],
      [["rgb(118,185,0)", "#00a3e0"]],
      [
        [
          '<path d="M16.889,8.985L16.889,6.28C17.15',
          '<path transform="matrix(1 0 0 -1 0 29.848)" d="M16.889,8.985L16.889,6.28C17.15',
        ],
      ],
    ],
  },
  {
    brand: "Nintendo",
    url: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Nintendo.svg",
    twists: [
      [["#e60012;", "#0a4fb3;"]],
      [["#e60012;", "#ff7a00;"]],
      [["#e60012;", "#0b9a4a;"]],
    ],
  },
  {
    brand: "Mozilla Firefox",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Firefox_logo%2C_2019.svg",
    twists: [
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">',
          '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><g transform="matrix(-1 0 0 1 512 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [
        ['#ffe226"', "~0~"],
        ['#ff7139"', "~1~"],
        ['#960e18"', "~2~"],
        ['#b11927"', "~3~"],
        ['#db293d"', "~4~"],
        ['#f5334b"', "~5~"],
        ['#ff3750"', "~6~"],
        ['#fff44f"', "~7~"],
        ['#ff980e"', "~8~"],
        ['#3a8ee6"', "~9~"],
        ['#9059ff"', "~10~"],
        ['#c139e6"', "~11~"],
        ['#6e008b"', "~12~"],
        ['#ffbd4f"', "~13~"],
        ['#eb0878"', "~14~"],
        ['#e50080"', "~15~"],
        ['#ff3647"', "~16~"],
        ['#e31587"', "~17~"],
        ["~0~", '#26afff"'],
        ["~1~", '#39ffd4"'],
        ["~2~", '#0e9648"'],
        ["~3~", '#19b157"'],
        ["~4~", '#29db6e"'],
        ["~5~", '#33f57c"'],
        ["~6~", '#37ff82"'],
        ["~7~", '#4fb2ff"'],
        ["~8~", '#0eeeff"'],
        ["~9~", '#e63c3a"'],
        ["~10~", '#ffe359"'],
        ["~11~", '#b4e639"'],
        ["~12~", '#628b00"'],
        ["~13~", '#4fe9ff"'],
        ["~14~", '#08eb09"'],
        ["~15~", '#0ee500"'],
        ["~16~", '#36ff89"'],
        ["~17~", '#20e315"'],
      ],
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">',
          '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><g transform="matrix(1 0 0 -1 0 512)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
    ],
  },
  {
    brand: "Google Chrome",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Google_Chrome_icon_%28February_2022%29.svg",
    twists: [
      [
        ['#ea4335"', "~0~"],
        ['#34a853"', "~1~"],
        ['#d93025"', "~2~"],
        ['#1e8e3e"', "~3~"],
        ["~0~", '#34a853"'],
        ["~1~", '#ea4335"'],
        ["~2~", '#1e8e3e"'],
        ["~3~", '#d93025"'],
      ],
      [
        ['#fcc934"', "~0~"],
        ['#fbbc04"', "~1~"],
        ['#34a853"', "~2~"],
        ['#1e8e3e"', "~3~"],
        ["~0~", '#1e8e3e"'],
        ["~1~", '#34a853"'],
        ["~2~", '#fbbc04"'],
        ["~3~", '#fcc934"'],
      ],
      [['#1a73e8"', '#e4002b"']],
    ],
  },
  {
    brand: "Windows",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Windows_logo_and_wordmark_-_2021.svg",
    twists: [
      [
        [
          '<rect\n       style="fill:#0078d4"\n       id="rect18"\n       height="23.105"\n       width="23.105"\n       y="4.7302245e-07"\n       x="-1.2207031e-06" />',
          '<rect\n       style="fill:#F25022"\n       id="rect18"\n       height="23.105"\n       width="23.105"\n       y="4.7302245e-07"\n       x="-1.2207031e-06" />',
        ],
        [
          '<rect\n       style="fill:#0078d4"\n       id="rect20"\n       height="23.105"\n       width="23.105"\n       y="4.7302245e-07"\n       x="25.639997" />',
          '<rect\n       style="fill:#7FBA00"\n       id="rect20"\n       height="23.105"\n       width="23.105"\n       y="4.7302245e-07"\n       x="25.639997" />',
        ],
        [
          '<rect\n       style="fill:#0078d4"\n       id="rect24"\n       height="23.105"\n       width="23.105"\n       y="25.642"\n       x="25.639997" />',
          '<rect\n       style="fill:#FFB900"\n       id="rect24"\n       height="23.105"\n       width="23.105"\n       y="25.642"\n       x="25.639997" />',
        ],
      ],
      [['#0078d4"', '#0b9a4a"']],
      [['#0078d4"', '#ff7a00"']],
    ],
  },
  {
    brand: "Subway",
    url: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Alternative_subway_logo.svg",
    twists: [
      [
        ["#f7ed19;", "~0~"],
        ["#ffffff;", "~1~"],
        ["~0~", "#ffffff;"],
        ["~1~", "#f7ed19;"],
      ],
      [["#f7ed19;", "#ff7a00;"]],
      [["#f7ed19;", "#00a3e0;"]],
    ],
  },
  {
    brand: "KFC",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5d/KFC_2026_%28wordmark%29.svg",
    twists: [
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="950" height="296.2582" class="w-16 lg:w-32" viewBox="0 0 950 296.2581">',
          '<svg xmlns="http://www.w3.org/2000/svg" class="w-16 lg:w-32" viewBox="-48.13 0 1046.26 296.2581"><g transform="matrix(1 0 0.3249197 1 -48.13005 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [["#f5002b;", "#0a4fb3;"]],
      [["#f5002b;", "#ff7a00;"]],
    ],
  },
  {
    brand: "Domino's Pizza",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/64/Domino%27s_2025.svg",
    twists: [
      [
        [" red;", "~0~"],
        ["#0090e2;", "~1~"],
        ['#0090e2"', "~2~"],
        ['#ff0000"', "~3~"],
        ["~0~", " #0090e2;"],
        ["~1~", "red;"],
        ["~2~", 'red"'],
        ["~3~", '#0090e2"'],
      ],
      [
        [
          '<path\n       style="fill:#ffffff"\n      ',
          '<path transform="matrix(-1 0 0 1 134.7995 0)"\n       style="fill:#ffffff"\n      ',
        ],
        [
          '<path\n       style="fill:#ff0000"\n      ',
          '<path transform="matrix(-1 0 0 1 134.7995 0)"\n       style="fill:#ff0000"\n      ',
        ],
        [
          '<path\n       style="fill:#0090e2"\n       id="path1',
          '<path transform="matrix(-1 0 0 1 134.7995 0)"\n       style="fill:#0090e2"\n       id="path1',
        ],
      ],
      [
        [
          '<path\n       style="fill:#ffffff"\n      ',
          '<path transform="matrix(1 0 0 -1 0 134.7995)"\n       style="fill:#ffffff"\n      ',
        ],
        [
          '<path\n       style="fill:#ff0000"\n      ',
          '<path transform="matrix(1 0 0 -1 0 134.7995)"\n       style="fill:#ff0000"\n      ',
        ],
        [
          '<path\n       style="fill:#0090e2"\n       id="path1',
          '<path transform="matrix(1 0 0 -1 0 134.7995)"\n       style="fill:#0090e2"\n       id="path1',
        ],
      ],
    ],
  },
  {
    brand: "Pizza Hut",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/14/Pizza_Hut_%282019%29.svg",
    twists: [
      [
        [
          '<path d="M337.46493,-17.48228l24.1578,59',
          '<path transform="matrix(1 0 0 -1 0 85.55094)" d="M337.46493,-17.48228l24.1578,59',
        ],
      ],
      [['#ed1c24"', '#0b9a4a"']],
      [['#ed1c24"', '#ffc400"']],
    ],
  },
  {
    brand: "Dunkin'",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/14/Dunkin%27_2022.svg",
    twists: [
      [
        ['#ef6a00"', "~0~"],
        ['#c63663"', "~1~"],
        ["~0~", '#c63663"'],
        ["~1~", '#ef6a00"'],
      ],
      [['#c63663"', '#0a4fb3"']],
      [['#ef6a00"', '#6b3a1e"']],
    ],
  },
  {
    brand: "Kellogg's",
    url: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Kellogg%27s-Logo.svg",
    twists: [
      [['#d31245"', '#0a4fb3"']],
      [['#d31245"', '#0b9a4a"']],
      [['#d31245"', '#ff7a00"']],
    ],
  },
  {
    brand: "Coca-Cola",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg",
    twists: [
      [['#e61d2b"', '#6b3a1e"']],
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 615.08 192.94">',
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-51.294 0 717.668 192.94"><g transform="matrix(1 0 0.5317094 1 -51.29401 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#e61d2b"', '#0a4fb3"']],
    ],
  },
  {
    brand: "Heineken",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/24/Heineken_logo.svg",
    twists: [
      [
        ['#F00"', "~0~"],
        ["#00a650;", "~1~"],
        ["~0~", '#00a650"'],
        ["~1~", "#F00;"],
      ],
      [
        [
          'transform="matrix(0.83824299,0,0,0.83824299,95.573749,71.418308)"',
          'transform="matrix(0.838243 0 0 -0.838243 95.57375 848.6985)"',
        ],
      ],
      [['#F00"', '#ffc400"']],
    ],
  },
  {
    brand: "Leroy Merlin",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Leroy_Merlin_-_logo_%28France%2C_1995-%29.svg",
    twists: [
      [['#7BB51C"', '#ff7a00"']],
      [['#7BB51C"', '#0a4fb3"']],
      [
        [
          '<polygon fill="#7BB51C" points="24.689,1',
          '<polygon transform="matrix(1 0 0 -1 0 151.4731)" fill="#7BB51C" points="24.689,1',
        ],
      ],
    ],
  },
  {
    brand: "Castorama",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/89/Castorama_-_logo_%28France%2C_2014-%29.svg",
    twists: [
      [
        ['#0071B9"', "~0~"],
        ['#FFDD00"', "~1~"],
        ["~0~", '#FFDD00"'],
        ["~1~", '#0071B9"'],
      ],
      [['#FFDD00"', '#e4002b"']],
      [['#0071B9"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Darty",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Darty.svg",
    twists: [
      [
        ["#e30613;", "~0~"],
        ["#1d1d1b;", "~1~"],
        ["~0~", "#1d1d1b;"],
        ["~1~", "#e30613;"],
      ],
      [["#e30613;", "#0a4fb3;"]],
      [["#e30613;", "#0b9a4a;"]],
    ],
  },
  {
    brand: "H&M",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg",
    twists: [
      [
        [
          '<svg xmlns="http://www.w3.org/2000/svg" width="708.662" height="467.493" viewBox="10.63 8.863 708.662 467.493">',
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-83.81 8.863 897.541 467.493"><g transform="matrix(1 0 0.4040262 1 -98.0206 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#CC071E"', '#0a4fb3"']],
      [['#CC071E"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Lacoste",
    url: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Logo_Lacoste_2026.svg",
    twists: [
      [
        [
          '<path d="M412.2 41.21c-.22.9-.43 1.83-.6',
          '<path transform="matrix(-1 0 0 1 810.5143 0)" d="M412.2 41.21c-.22.9-.43 1.83-.6',
        ],
        [
          '<path d="M437.73 46.79c-4.01-1.34-5.73-1',
          '<path transform="matrix(-1 0 0 1 810.5143 0)" d="M437.73 46.79c-4.01-1.34-5.73-1',
        ],
      ],
      [['#06532a"', '#0a4fb3"']],
      [
        ['#06532a"', "~0~"],
        ['#d30018"', "~1~"],
        ["~0~", '#d30018"'],
        ["~1~", '#06532a"'],
      ],
    ],
  },
  {
    brand: "Esso",
    url: "https://upload.wikimedia.org/wikipedia/commons/2/22/Esso_textlogo.svg",
    twists: [
      [
        ["#0E52A5;", "~0~"],
        ["#DA0013;", "~1~"],
        ["~0~", "#DA0013;"],
        ["~1~", "#0E52A5;"],
      ],
      [["#0E52A5;", "#0b9a4a;"]],
      [["#DA0013;", "#ff7a00;"]],
    ],
  },
  {
    brand: "Michelin",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Michelin_Wordmark.svg",
    twists: [
      [
        [
          '<svg\n   width="1000"\n   height="101.40237"\n   viewBox="0 0 264.58333 26.829379"\n   version="1.1"\n   id="svg22556"\n   inkscape:version="1.1.1 (3bf5ae0d25, 2021-09-20)"\n   sodipodi:docname="Michelin_(2017).svg"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:xlink="http://www.w3.org/1999/xlink"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:dc="http://purl.org/dc/elements/1.1/">',
          '<svg\n  \n  \n   viewBox="-3.847 0 272.277 26.829379"\n   version="1.1"\n   id="svg22556"\n   inkscape:version="1.1.1 (3bf5ae0d25, 2021-09-20)"\n   sodipodi:docname="Michelin_(2017).svg"\n   xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"\n   xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"\n   xmlns:xlink="http://www.w3.org/1999/xlink"\n   xmlns="http://www.w3.org/2000/svg"\n   xmlns:svg="http://www.w3.org/2000/svg"\n   xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"\n   xmlns:cc="http://creativecommons.org/ns#"\n   xmlns:dc="http://purl.org/dc/elements/1.1/"><g transform="matrix(1 0 0.2867454 1 -3.8466 0)">',
        ],
        ["</svg>", "</g></svg>"],
      ],
      [['#27509b"', '#e4002b"']],
      [['#27509b"', '#0b9a4a"']],
    ],
  },
  {
    brand: "Philips",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/84/Philips_shield_%282013%29.svg",
    twists: [
      [
        [
          'transform="translate(1800.0714,-281.57582)"',
          'transform="matrix(-1 0 0 1 2800.071 -281.5758)"',
        ],
      ],
      [["#0b5ed8;", "#e4002b;"]],
      [["#0b5ed8;", "#0b9a4a;"]],
    ],
  },
  {
    brand: "Siemens",
    url: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Siemens_AG_logo.svg",
    twists: [
      [["#009999;", "#ff7a00;"]],
      [["#009999;", "#0a4fb3;"]],
      [["#009999;", "#7a1fa2;"]],
    ],
  },
  {
    brand: "Bosch",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/16/Bosch-logo.svg",
    twists: [
      [
        [
          '<path d="M48.2.18a48.2,48.2,0,1,0,48.2,4',
          '<path transform="matrix(6.123234e-17 1 -1 6.123234e-17 96.992 0.433)" d="M48.2.18a48.2,48.2,0,1,0,48.2,4',
        ],
        [
          '<path d="M68.1,18.28H64.8v16.5H31.7V18.2',
          '<path transform="matrix(6.123234e-17 1 -1 6.123234e-17 96.992 0.433)" d="M68.1,18.28H64.8v16.5H31.7V18.2',
        ],
      ],
      [["#ed0007;", "#0a4fb3;"]],
      [["#ed0007;", "#0b9a4a;"]],
    ],
  },
  {
    brand: "Kodak",
    url: "https://upload.wikimedia.org/wikipedia/commons/8/84/Eastman_Kodak_Company_logo_%282016%29.svg",
    twists: [
      [
        ['#fab617"', "~0~"],
        ['#e30613"', "~1~"],
        ["~0~", '#e30613"'],
        ["~1~", '#fab617"'],
      ],
      [['#e30613"', '#0a4fb3"']],
      [['#fab617"', '#8ecae6"']],
    ],
  },
  {
    brand: "Nasa",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e5/NASA_logo.svg",
    twists: [
      [
        ['#0b3d91"', "~0~"],
        ['#fc3d21"', "~1~"],
        ["~0~", '#fc3d21"'],
        ["~1~", '#0b3d91"'],
      ],
      [['#fc3d21"', '#ffc400"']],
      [['#0b3d91"', '#1d1d1b"']],
    ],
  },
  {
    brand: "NBA",
    url: "https://upload.wikimedia.org/wikipedia/commons/3/3c/National_Basketball_Association_logo_2017-present.svg",
    twists: [
      [
        ["#c9082a;", "~0~"],
        ["#17408b;", "~1~"],
        ["~0~", "#17408b;"],
        ["~1~", "#c9082a;"],
      ],
      [["#17408b;", "#0b9a4a;"]],
      [["#c9082a;", "#ff7a00;"]],
    ],
  },
  {
    brand: "Unicef",
    url: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Logo_of_UNICEF.svg",
    twists: [
      [['#009edb"', '#0b9a4a"']],
      [['#009edb"', '#ff7a00"']],
      [['#009edb"', '#7a1fa2"']],
    ],
  },
  {
    brand: "eBay",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/EBay_logo.svg",
    twists: [
      [
        ["#f02d2d;", "~0~"],
        ["#f12c2d;", "~1~"],
        ["#0968f6;", "~2~"],
        ["~0~", "#0968f6;"],
        ["~1~", "#0968f6;"],
        ["~2~", "#f02d2d;"],
      ],
      [
        ["#ffbd14;", "~0~"],
        ["#ffbc13;", "~1~"],
        ["#92c821;", "~2~"],
        ["#93c822;", "~3~"],
        ["~0~", "#92c821;"],
        ["~1~", "#92c821;"],
        ["~2~", "#ffbd14;"],
        ["~3~", "#ffbd14;"],
      ],
      [
        ["#f02d2d;", "~0~"],
        ["#f12c2d;", "~1~"],
        ["#92c821;", "~2~"],
        ["#93c822;", "~3~"],
        ["~0~", "#92c821;"],
        ["~1~", "#92c821;"],
        ["~2~", "#f02d2d;"],
        ["~3~", "#f02d2d;"],
      ],
    ],
  },
  {
    brand: "Amazon",
    url: "https://upload.wikimedia.org/wikipedia/commons/0/06/Amazon_2024.svg",
    twists: [
      [
        [
          '<path id="Path" d="m45.343 78.693c-1.033',
          '<path transform="matrix(-1 0 0 1 313.7061 0)" id="Path" d="m45.343 78.693c-1.033',
        ],
        [
          '<path id="path6" d="m226.54 82.775c-1.14',
          '<path transform="matrix(-1 0 0 1 313.7061 0)" id="path6" d="m226.54 82.775c-1.14',
        ],
      ],
      [['#ff6201"', '#00a3e0"']],
      [
        [
          '<path id="Path" d="m45.343 78.693c-1.033',
          '<path transform="matrix(1 0 0 -1 0 207.2772)" id="Path" d="m45.343 78.693c-1.033',
        ],
        [
          '<path id="path6" d="m226.54 82.775c-1.14',
          '<path transform="matrix(1 0 0 -1 0 207.2772)" id="path6" d="m226.54 82.775c-1.14',
        ],
      ],
    ],
  },
  {
    brand: "Deezer",
    url: "https://upload.wikimedia.org/wikipedia/commons/7/75/Deezer_logo%2C_2023.svg",
    twists: [
      [
        [
          '<path fill-rule="evenodd" clip-rule="evenodd" d="M41.0955 7.',
          '<path transform="matrix(1 0 0 -1 0 48.094)" fill-rule="evenodd" clip-rule="evenodd" d="M41.0955 7.',
        ],
      ],
      [['#A238FF"', '#00c7b1"']],
      [['#A238FF"', '#ff7a00"']],
    ],
  },
  {
    brand: "SoundCloud",
    url: "https://upload.wikimedia.org/wikipedia/commons/7/78/Soundcloud_logo.svg",
    twists: [
      [
        ['#F8A01D"', "~0~"],
        ['#F26E23"', "~1~"],
        ['#EF5826"', "~2~"],
        ["~0~", '#1d99f8"'],
        ["~1~", '#23c9f2"'],
        ["~2~", '#26dfef"'],
      ],
      [
        ['#F8A01D"', "~0~"],
        ['#F26E23"', "~1~"],
        ['#EF5826"', "~2~"],
        ["~0~", '#1df832"'],
        ["~1~", '#3ff223"'],
        ["~2~", '#59ef26"'],
      ],
      [
        ['#F8A01D"', "~0~"],
        ['#F26E23"', "~1~"],
        ['#EF5826"', "~2~"],
        ["~0~", '#e91df8"'],
        ["~1~", '#b323f2"'],
        ["~2~", '#9b26ef"'],
      ],
    ],
  },
  {
    brand: "Disney+",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/64/Disney%2B_2024.svg",
    twists: [
      [
        [
          '<path class="st0" d="M219.2,152.4c2.3,1.',
          '<path transform="matrix(-1 0 0 1 1172.455 0)" class="st0" d="M219.2,152.4c2.3,1.',
        ],
      ],
      [
        [
          '<path class="st0" d="M219.2,152.4c2.3,1.',
          '<path display="none" class="st0" d="M219.2,152.4c2.3,1.',
        ],
      ],
      [
        ["#316777;", "~0~"],
        ["#6CC1D7;", "~1~"],
        ["#204451;", "~2~"],
        ["~0~", "#774131;"],
        ["~1~", "#d7826c;"],
        ["~2~", "#512d20;"],
      ],
    ],
  },
  {
    brand: "CNN",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9d/CNN_Logo_%282014%29.svg",
    twists: [
      [['#CC0000"', '#0a4fb3"']],
      [['#CC0000"', '#0b9a4a"']],
      [['#CC0000"', '#ff7a00"']],
    ],
  },
];
