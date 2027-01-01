# Palo Alto in Autumn

An independent interpretation of central Palo Alto in late autumn. The walk
combines survey years. A shopfront, sign, garden or lighting choice can
differ from what is there today. The people and traffic are simulated.
The school and residential scenes are for virtual exploration.

## Stanford

Contains data from the Stanford Open Campus Map and © OpenStreetMap contributors, ODbL 1.0.
https://www.openstreetmap.org/copyright

* [Stanford Open Campus Map 1.0](https://huggingface.co/datasets/Alexanderyue/stanford-open-campus-map/tree/436aedfdac84ad1a3b6ef06c12fac89e17221985) is an independent model. The campus data in `campus.bin` has been
  reprojected, divided into streaming cells, matched to the street elevations
  and adapted for autumn lighting. The modified data is available under
  [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) with individual
  model contents under [DbCL 1.0](https://opendatacommons.org/licenses/dbcl/1-0/).
  The source notices, licence, attribution and source table accompany it
  in `Contents/Resources` with the prefix `Stanford-`. The source files and
  steps in `work/geo/stanford` reproduce the changes.
* The Memorial Church mosaic uses [LC-DIG-highsm-25336](https://www.loc.gov/item/2013634782/),
  photographed by Carol M. Highsmith. The Jon B. Lovelace Collection of
  California Photographs in Carol M. Highsmith's America Project, Library
  of Congress, Prints and Photographs Division. The [3,840-pixel version](https://commons.wikimedia.org/wiki/File:Memorial_Church_on_the_Stanford_University_campus_in_Palo_Alto,_California_LCCN2013634782.tif)
  supplies the color image registered to the modeled stonework.
* The yellow sculpture in front of the Cantor Arts Center depicts
  [Deborah Kass, *OY/YO*, 2019](https://museum.stanford.edu/exhibitions/deborah-kass-oyyo).
  The game uses a new mesh based on the dimensions of the Stanford installation.
* The six casts of Auguste Rodin’s *The Burghers of Calais* in Memorial Court
  (`Calais.glb` and those meshes in the game) adapt
  [*The Burghers of Calais in Calais, France*](https://doi.org/10.5281/zenodo.21692951)
  by Scan the World (MyMiniFactory), via 3DBigDataSpace. The original scan
  and these adapted meshes are licensed under
  [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
  Reuse of these sculptures is noncommercial and share-alike. Changes include
  separating the group, reconstructing faces, hands, keys and drapery,
  remeshing, adding individual bases and patina and fitting the arrangement
  to Stanford’s court.
* These models of Auguste Rodin's sculptures at Stanford use
  photographs by [Emw](https://commons.wikimedia.org/wiki/User:Emw).
  Those images and the resulting meshes and textures are licensed under
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
  The models in [assets/stanford](assets/stanford) derive shape, color
  and surface detail from the images. The meshes include hand-modeled
  areas and reconstructed depth. The same terms apply to their copies
  in the packaged game.
  * *The Gates of Hell* (`Gates.glb`) uses the
    [installation](https://commons.wikimedia.org/wiki/File:Gates_of_Hell_sculpture_by_Rodin_surrounded_by_Adam_and_Eve.JPG),
    [front](https://commons.wikimedia.org/wiki/File:Gates_of_Hell_sculpture_by_Rodin.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Gates_of_Hell_sculpture_by_Rodin%3B_angled_view_from_left.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Gates_of_Hell_sculpture_by_Rodin%3B_angled_view_from_right.JPG)
    views.
  * *Eve* (`Eve.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Eve_sculpture_by_Rodin%3B_front_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Eve_sculpture_by_Rodin%3B_back_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Eve_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Eve_sculpture_by_Rodin%3B_right_side.JPG)
    views for the proportions, silhouettes and surface relief.
  * *The Three Shades* (`Shades.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:The_Three_Shades_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:The_Three_Shades_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:The_Three_Shades_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:The_Three_Shades_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Meditation with Arms* (`Meditation.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Meditation_with_Arms_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Meditation_with_Arms_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Meditation_with_Arms_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Meditation_with_Arms_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Meditation without Arms* (`Muse.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Meditation_without_Arms_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Meditation_without_Arms_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Meditation_without_Arms_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Meditation_without_Arms_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *The Martyr* (`Martyr.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Martyr_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Martyr_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Martyr_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Martyr_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *The Prayer* (`Prayer.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Prayer_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Prayer_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Prayer_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Prayer_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Seated Woman (Cybele)* (`Cybele.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Seated_Woman_(Cybele)_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Seated_Woman_(Cybele)_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Seated_Woman_(Cybele)_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Seated_Woman_(Cybele)_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Fallen Caryatid Carrying Her Stone* (`Stone.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Stone%3B_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Stone%3B_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Stone%3B_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Stone%3B_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Fallen Caryatid Carrying an Urn* (`Urn.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Urn%3B_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Urn%3B_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Urn%3B_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Fallen_Caryatid_with_Urn%3B_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Orpheus* (`Orpheus.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Orpheus_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Orpheus_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Orpheus_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Orpheus_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Monument to Claude Lorrain* (`Claude.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Claude_Lorrain_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Claude_Lorrain_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Claude_Lorrain_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Claude_Lorrain_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Jules Bastien-Lepage* (`Jules.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Jules_Bastien-Lepage_sculpture_by_Rodin%3B_front_side.JPG),
    [front and left](https://commons.wikimedia.org/wiki/File:Jules_Bastien-Lepage_sculpture_by_Rodin%3B_front_and_left_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Jules_Bastien-Lepage_sculpture_by_Rodin%3B_left_side.JPG)
    views for the outlines and modeled surface.
  * *Monumental Head of Jean d'Aire* (`JeanHead.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Head_of_Jean_D'Aire%2C_Burgher_of_Calais%3B_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Head_of_Jean_D'Aire%2C_Burgher_of_Calais%3B_sculpture_by_Rodin%3B_left_side.JPG)
    views for the outlines and modeled surface.
  * *Monumental Head of Pierre de Wissant* (`PierreHead.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Head_of_Pierre_De_Wissant%2C_Burgher_of_Calais%3B_sculpture_by_Rodin%3B_front_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Head_of_Pierre_de_Wissant%2C_Burgher_of_Calais%3B_sculpture_by_Rodin%3B_right_side.JPG)
    views for the outlines and modeled surface.
  * *Study for Jean d’Aire* (`Jean.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Jean_D'Aire%2C_Burgher_of_Calais%3B_nude_study_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Jean_D'Aire%2C_Burgher_of_Calais%3B_nude_study_sculpture_by_Rodin%3B_left_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Jean_D'Aire%2C_Burgher_of_Calais%3B_nude_study_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
  * *Spirit of Eternal Repose* (`Spirit.glb`) uses
    [front](https://commons.wikimedia.org/wiki/File:Spirit_of_Eternal_Repose_sculpture_by_Rodin%3B_front_side.JPG),
    [left](https://commons.wikimedia.org/wiki/File:Spirit_of_Eternal_Repose_sculpture_by_Rodin%3B_left_side.JPG),
    [right](https://commons.wikimedia.org/wiki/File:Spirit_of_Eternal_Repose_sculpture_by_Rodin%3B_right_side.JPG),
    [back](https://commons.wikimedia.org/wiki/File:Spirit_of_Eternal_Repose_sculpture_by_Rodin%3B_back_side.JPG)
    views for the outlines and modeled surface.
* Two additional Rodin models use Stanford photographs by David Monniaux.
  [*The Walking Man*](https://commons.wikimedia.org/wiki/File:Rodin_p1070095.jpg)
  (`Walking.glb`) and
  [*Monumental Male Torso*](https://commons.wikimedia.org/wiki/File:Rodin_torso_p1070096.jpg)
  (`Torso.glb`) have separately sculpted forms, reconstructed sides
  and a new bronze finish. The photographs and the two models, including
  their copies in the game, are licensed under
  [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
* *Adam* by Auguste Rodin (`Adam.glb`) is adapted from
  [ArtNerd3D's scan of the Paris bronze](https://commons.wikimedia.org/wiki/File:Adam_(Auguste_Rodin).stl),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  The mesh was simplified, rescaled and reoriented. The normals and bronze
  finish are new. Stanford's casting and mounting may differ.
* The Cantor mosaics were made by Salviati to designs by Antonio Paoletti.
  The wall textures use these Wikimedia Commons photographs, mapped to
  the individual recesses and lit in the game. The image files and any
  adaptations of the photographs are available under the licenses below.
  * [Rome](https://commons.wikimedia.org/wiki/File:Rome_mosaic_Cantor_Art_Center_Stanford.jpg),
    [Sculpture](https://commons.wikimedia.org/wiki/File:Sculpture_mosaic_Cantor_Art_Center_Stanford.jpg)
    and [Archeology](https://commons.wikimedia.org/wiki/File:Archeology_Mosaic_Cantor_Art_Center_Stanford.jpg)
    by Stevensaylor, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  * The Painting panel uses [Stanford University, Cantor Arts Center, May 28, 2023 – 80](https://commons.wikimedia.org/wiki/File:Stanford_University,_Cantor_Arts_Center,_May_28,_2023_-_80.jpg)
    by 94rain, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  * The panels over the three doors use [Iris & B. Gerald Cantor Center for Visual Arts, Stanford, California – 20060728](https://commons.wikimedia.org/wiki/File:Iris_%26_B._Gerald_Cantor_Center_for_Visual_Arts,_Stanford,_California_-_20060728.jpg)
    by David Monniaux, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

* The Memorial Church interior follows the University’s [plan](https://orsl.stanford.edu/memorial-church-layout)
  and [self-guided tour](https://orsl.stanford.edu/sites/g/files/sbiybj15891/files/media/file/memchuself-guidedtourfy23.docx.pdf).
  Inscriptions and the placement of the glass follow Willis L. Hall’s
  [Stanford Memorial Church, the mosaics, the windows, the inscriptions](https://commons.wikimedia.org/wiki/File:Stanford_memorial_church,_the_mosaics,_the_windows,_the_inscriptions_(IA_stanfordmemorial00hall).pdf)
  (Times Publishing Company, Palo Alto, 1921, pp. 51–57). Full-page scans of the
  public domain edition supply lettering for the stone tablets and three
  of the scenes in the windows. The small figures above the galleries
  are original interpretations of the people listed by Hall.
  Ron Henggeler’s [2017](https://ronhenggeler.com/Newsletters/2017/5.3/Newsletter.html)
  and [2024](https://www.ronhenggeler.com/Newsletters/2024/2.6/Newsletter.html)
  photographs informed the galleries, arches and lights. References for the
  instruments and their placement include the [Pasi organ](https://www.pasiorgans.com/instruments/opus8b.html),
  [the nave in 2025](https://commons.wikimedia.org/wiki/File:Interior_of_Stanford_Memorial_Church,_Stanford,_California_03.jpg)
  and the [Tudor-style organ](https://commons.wikimedia.org/wiki/File:Five_rank_Tudor-style_organ,_by_Hupalo_%26_Rapasky_Pipe_Organs,_LLC_-_as_seen_in_the_Stanford_Memorial_Church.jpg).
  The [gallery organs](https://orsl.stanford.edu/memorial-church-organs), carved stonework,
  proportions and light are reconstructed. The windows by Frederick
  S. Lamb and the Salviati mosaics use the following photographs on Wikimedia
  Commons. The game maps portions of the photographs onto individual surfaces
  and changes their illumination. The original files and adaptations of each
  photograph are available under the respective licenses below.
  * [Stanford Memorial Church May 2011 HDR 5](https://commons.wikimedia.org/wiki/File:Stanford_Memorial_Church_May_2011_HDR_5.jpg)
    and [Stanford Memorial Church May 2011 HDR 2](https://commons.wikimedia.org/wiki/File:Stanford_Memorial_Church_May_2011_HDR_2.jpg)
    and [Stanford Memorial Church October 2019 HDR](https://commons.wikimedia.org/wiki/File:Stanford_Memorial_Church_October_2019_HDR.jpg)
    by King of Hearts and [Interior of Stanford Memorial Church 02](https://commons.wikimedia.org/wiki/File:Interior_of_Stanford_Memorial_Church%2C_Stanford%2C_California_02.jpg)
    and [Interior of Stanford Memorial Church 04](https://commons.wikimedia.org/wiki/File:Interior_of_Stanford_Memorial_Church%2C_Stanford%2C_California_04.jpg)
    by GualdimG, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
  * [Memchu mosaics](https://commons.wikimedia.org/wiki/File:Memchu_mosaics.jpg) by Ed Bierman,
    [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
  * [East aisle](https://commons.wikimedia.org/wiki/File:Stanford_University_-_Memorial_Church%2C_Palo_Alto_CA_USA_-_panoramio_%283%29.jpg), [west aisle](https://commons.wikimedia.org/wiki/File:Stanford_University_-_Memorial_Church%2C_Palo_Alto_CA_USA_-_panoramio_%284%29.jpg),
    [the door to the side chapel](https://commons.wikimedia.org/wiki/File:Stanford_University_-_Memorial_Church%2C_Palo_Alto_CA_USA_-_panoramio_%285%29.jpg),
    and [the dome](https://commons.wikimedia.org/wiki/File:Stanford_University_-_Memorial_Church%2C_Palo_Alto_CA_USA_-_panoramio_%288%29.jpg) from the Stanford University
    Memorial Church series by MARELBU,
    [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
  * [Stanfordchurch-ascension](https://commons.wikimedia.org/wiki/File:Stanfordchurch-ascension.jpg) by Tariqabjotu at the English-language
    Wikipedia, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
  * The public domain series by EugeneZelenko with contributions from
    CSvBibra includes [The Home at Nazareth](https://commons.wikimedia.org/wiki/File:USA-Palo_Alto-Stanford_Memorial_Church-Glass_Window-1.jpg), [The Annunciation](https://commons.wikimedia.org/wiki/File:USA-Palo_Alto-Stanford_Memorial_Church-Glass_Window-2.jpg),
    [The Sermon on the Mount](https://commons.wikimedia.org/wiki/File:USA-Palo_Alto-Stanford_Memorial_Church-Glass_Window-3.jpg), [Christ in Gethsemane](https://commons.wikimedia.org/wiki/File:USA-Palo_Alto-Stanford_Memorial_Church-Glass_Window-4.jpg)
    and [The Raising of Jairus’ Daughter](https://commons.wikimedia.org/wiki/File:USA-Palo_Alto-Stanford_Memorial_Church-Glass_Window-5.jpg).
    The interpretation of *The Dream of Pilate’s Wife* uses a detail of
    [Alphonse François’ engraving after Gustave Doré](https://commons.wikimedia.org/wiki/File:The_dream_of_Pilate's_wife_by_Alphonse_Fran%C3%A7ois.jpg),
    in the public domain. The small colored panes and the leadwork are original.
  * The transept windows include interpretations based on the art recorded by Hall,
    with original lead, tracery and color. These include
    [William Holman Hunt’s Finding of the Saviour in the Temple](https://commons.wikimedia.org/wiki/File:William_Holman_Hunt_-_The_Finding_of_the_Saviour_in_the_Temple.jpg),
    [Gustave Doré’s Baptism](https://commons.wikimedia.org/wiki/File:Gustave_Dore_-_John_the_Baptist_baptizes_Jesus.jpg),
    [Heinrich Hofmann’s Mary, Martha and Christ](https://commons.wikimedia.org/wiki/File:Hofmann_MaryMarthaChrist.jpg),
    Sybil Parker’s [Door of the Fold](https://commons.wikimedia.org/wiki/File:Catalogue_of_select_publications_of_the_Berlin_Photographic_Company_(IA_catalogueofselec00phot).pdf#page=145)
    (plate 2524, 1895), and Anton Dietrich’s [Jesus Stills the Tempest](https://documents.adventistarchives.org/books/br1947.pdf#page=157)
    (Dietrich, 1833–1904). Hall’s plate on p. 48 gives the leadwork of *Christ and Mary Magdalene*.
    The window of the loaves and fishes draws on a detail of
    [Murillo’s painting in Seville](https://commons.wikimedia.org/wiki/File:El_milagro_de_los_panes_y_los_peces%2C_Bartolom%C3%A9_Esteban_Murillo.jpg), photographed by Jl FilpoC,
    [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## City and landscape

* The [City of Palo Alto Open GIS](https://opengis.cityofpaloalto.org/OpenGisData/)
  supplied street and building geometry, street tree records and parcel context.
* [USGS 3D Elevation Program](https://www.usgs.gov/3d-elevation-program)
  lidar for Santa Clara County, California, 2020, informed roof planes,
  the canopy and heights. The [USGS one arc-second elevation grids](https://data.usgs.gov/datacatalog/data/USGS%3A35f9c4d4-b113-4c8d-8691-47c428c29a5b)
  supply the distant ridges across the Peninsula and East Bay.
* Stanford's public [Hoover Tower survey](https://architectplanning.stanford.edu/hoover-tower)
  and [stadium entry photograph](https://maps.stanford.edu/ada/building-ada.cfm?FACIL_ID=09-505)
  helped identify features visible across El Camino.
* Streets, paths and features include © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
  The game database is included as `world.json` in the app’s
  `Contents/Resources` folder and shared under the
  [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
* Shuttle stops use Stanford Transportation’s [Marguerite transit data](https://transportation-forms.stanford.edu/google/google_transit.zip).
  The model simulates shortened versions of the X and P routes.
* The research notes in `work/references` in the source tree credit specific
  public sources for the blocks, including the Palo Alto Stanford Heritage
  inventory, city planning records and individual Mapillary photographs.
  Street imagery was used for visual reference. The game builds its own meshes.
  The optional external street viewer opens in your browser.

## Dining room art

* Amandalynn painted the floral mural at ROOH in Palo Alto.
  The game uses a new botanical portrait generated with OpenAI ImageGen.
  The prompt and a production note are in `work/assets/orchids.txt`.

## Materials

The following textures are dedicated to the public domain under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).

* [white stucco 02](https://polyhaven.com/a/white_stucco_02) by Dimitrios Savva on Poly Haven
* [asphalt 02](https://polyhaven.com/a/asphalt_02) by Rob Tuytel on Poly Haven
* [brushed concrete 03](https://polyhaven.com/a/brushed_concrete_03) by Amal Kumar on Poly Haven
* [leafy grass](https://polyhaven.com/a/leafy_grass) by Charlotte Baglioni on Poly Haven
* [bark brown 02](https://polyhaven.com/a/bark_brown_02) by Rob Tuytel on Poly Haven
* [bark platanus](https://polyhaven.com/a/bark_platanus) by Dimitrios Savva on Poly Haven
* [grass ground](https://polyhaven.com/a/grass_ground) by Charlotte Baglioni on Poly Haven
* [fine grained wood](https://polyhaven.com/a/fine_grained_wood) by Rob Tuytel on Poly Haven
* [wood chips](https://polyhaven.com/a/wood_chips) by eye-candy.xyz on Poly Haven
* [concrete floor 02](https://polyhaven.com/a/concrete_floor_02) by Rob Tuytel on Poly Haven
* [ambientCG](https://ambientcg.com/) leaf scans from [LeafSet007](https://ambientcg.com/view?id=LeafSet007), [LeafSet010](https://ambientcg.com/view?id=LeafSet010), [LeafSet015](https://ambientcg.com/view?id=LeafSet015), [LeafSet016](https://ambientcg.com/view?id=LeafSet016), [LeafSet021](https://ambientcg.com/view?id=LeafSet021), [LeafSet023](https://ambientcg.com/view?id=LeafSet023), [LeafSet027](https://ambientcg.com/view?id=LeafSet027), [LeafSet028](https://ambientcg.com/view?id=LeafSet028).

The remaining botanical maps, ground patterns, architectural details, signs
and models use geometry and painting code in the source. The outdoor ambience
in `trees.mp3`, the dining room loop in `restaurant.aif` and the [trailer’s original score](https://moppywhip.github.io/palo-alto-in-autumn/) were made with Sound. The trailer mixes the score with that outdoor recording and the footsteps, ceramic clink, railway and bicycle effects in `mac/Audio.hh`. The tower bell in the game and trailer is synthesized in `mac/BronzeStrike.hh`. Business names and marks identify the
places depicted. This project has no affiliation with those businesses,
the City, Stanford, the school or the school district.

## Prints in Hoover Tower

The two 1917 posters in the Herbert Hoover Room are Library of Congress Prints and Photographs Division scans from the [U.S. Food Administration campaign](https://www.loc.gov/pictures/item/2002722585/), including [Charles E. Chambers’ illustration](https://www.loc.gov/pictures/item/2002720171/). The mounts conceal the colour chart and scan borders. The three views of Stanford's arches, south arcade and gates are [Historic American Buildings Survey CA-2172](https://www.loc.gov/item/ca1002/), photographs 1, 20 and 22 from the same division. In-game display materials, captions and arrangement are interpretations. See [the campus references](references/stanford.md) for the room photographs.

The seven black and white prints on the freestanding and wall banners also come from the Library of Congress. Its catalog lists no known restrictions on publication. The original JPGs in `assets/stanford/print` use the catalog numbers as filenames.

* American National Red Cross Collection, [soup kitchen in Italy](https://www.loc.gov/pictures/item/2017668081/), [a meal in Paris](https://www.loc.gov/pictures/item/2017673910/) and [shoes for refugees in Rimini](https://www.loc.gov/pictures/item/2002699980/).
* National Photo Company Collection, [Herbert Hoover’s inauguration](https://www.loc.gov/pictures/item/2016843245/). Harris & Ewing Collection, [signing the Farm Relief Bill](https://www.loc.gov/pictures/item/2016889328/).
* Bain News Service, [wireless broadcast](https://www.loc.gov/pictures/item/2014710992/), and [a radio listener](https://www.loc.gov/pictures/item/2012649424/).

The Lou Henry Hoover Room displays four front pages preserved by the Hoji Shinbun Digital Collection. The issues are *Shin Nippon* (18 November 1887), *Ai Koku* (9 September 1892), *The Liberty* (12 December 1890) and *The Nineteenth Century* (28 December 1888). See the [section on censorship in Japan](https://histories.hoover.org/choosing-freedom/main/). That catalog also provides the four July 1942 photographs from Manzanar by Dorothea Lange for the War Relocation Authority. The filenames use National Archives identifiers [538162](https://catalog.archives.gov/id/538162), [538128](https://catalog.archives.gov/id/538128), [528167](https://catalog.archives.gov/id/528167) and [538174](https://catalog.archives.gov/id/538174).

## Vehicles

Individual meshes in `assets/cars` are adaptations of the following
Sketchfab models, retrieved as glTF from the [Objaverse archive](https://huggingface.co/datasets/allenai/objaverse).
The source license listed for each model also applies to its corresponding
`.car` file. The conversions change scale, orientation, pose, materials,
colours, vehicle parts, surface shading and wheel articulation and include
three simplified meshes for different viewing distances.

* `00.car` · [Tesla M3 model](https://sketchfab.com/3d-models/tesla-m3-model-3a602469d7874d1397efa67182198705) by [wintrez](https://sketchfab.com/wintrez) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `01.car` · [Golf R32](https://sketchfab.com/3d-models/golf-r32-8171332b39be45e896a7fdf3c3e66354) by [Nick Broad](https://sketchfab.com/nickbroad) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `02.car` · [Tesla Model Y 2021](https://sketchfab.com/3d-models/tesla-model-y-2021-c0a86cac582d4b33aba0fb1b1912d970) by [763468712](https://sketchfab.com/763468712) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `03.car` · [Mercedes E Class W212](https://sketchfab.com/3d-models/mercedes-e-class-w212-119c5e10733142b197aa53b86f6aeb04) by [Peter_D](https://sketchfab.com/better_peter) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `04.car` · [Land Rover Defender 110](https://sketchfab.com/3d-models/land-rover-defender-110-5773ec04488b46148816b5f7a9f3f44f) by [meeww](https://sketchfab.com/meeww) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `05.car` · [(FREE) Porsche 911 Carrera 4S](https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf) by [Karol Miklas](https://sketchfab.com/karolmiklas) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
* `06.car` · [Honda civic](https://sketchfab.com/3d-models/honda-civic-ff844e296f214e709c0d0691d031c68b) by [Aldios](https://sketchfab.com/Aldios) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `07.car` · [Ford ranger raptor](https://sketchfab.com/3d-models/ford-ranger-raptor-fffd6f07668a467095718c5e062348e2) by [haraldina](https://sketchfab.com/haraldina) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `08.car` · [Tesla Model X](https://sketchfab.com/3d-models/tesla-model-x-6a5469a1b776431cb1e1e17a72a2c4f5) by [Abdul.Hannan](https://sketchfab.com/Abdul.Hannan) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `09.car` · [2015 Audi Q7](https://sketchfab.com/3d-models/2015-audi-q7-65917c52e0b24f1289126128600ed7aa) by [razor24](https://sketchfab.com/razor24) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `10.car` · [BMW 320i E90 Low Polly](https://sketchfab.com/3d-models/bmw-320i-e90-low-polly-28f0bc2f0083417a8e521150529034d6) by [rifdanzz](https://sketchfab.com/rifdanzz) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
* `11.car` · [Mini Cooper S](https://sketchfab.com/3d-models/mini-cooper-s-b262744901a04cda823f17289d1a4847) by [cenobyte](https://sketchfab.com/cenobyte) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Software and type

Apple's Metal, AppKit, JavaScriptCore and AVFoundation are provided by macOS.
The scene compiler uses Three.js Core for geometry and triangulation.
Fraunces, DM Sans, Oswald,
Yellowtail and UnifrakturMaguntia are used in the artwork. The distribution
includes their licenses.
