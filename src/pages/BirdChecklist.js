// src/pages/BirdsChecklist.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import birdsChecklistBg from '../images/2147683139.jpg';

function BirdsChecklist() {
    return (
        <div className="BirdsChecklist-page">
            <main className="main-content">
                <Hero
                    title="CHECKLIST OF BIRDS AROUND THE CAMP"
                    subtitle="Discover the diverse avian species that inhabit the areas surrounding our camp"
                    backgroundImage={birdsChecklistBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <div className="legend">
                                <h4>Legend:</h4>
                                <ul>
                                    <li><strong>R</strong> - Resident (present year-round)</li>
                                    <li><strong>M</strong> - Migrant (seasonal visitor)</li>
                                    <li><strong>E</strong> - Endemic (found only in Sri Lanka)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">

                            <div className="bird-category">
                                <h4>HERONS AND EGRETS (ARDEIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">1.</span> Little Egret <em>Egretta garzetta</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">2.</span> Large Egret <em>Egretta alba</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">3.</span> Median Egret <em>Egretta intermedia</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">4.</span> Cattle Egret <em>Bubulcus coromandus</em> <span className="status">R/M</span></div>
                                    <div className="bird-item"><span className="bird-number">5.</span> Indian Pond Heron <em>Ardeola grayii</em> <span className="status">R/M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>GEESE AND DUCKS (ANATIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">6.</span> Lesser Whistling Teal <em>Dendrocygna javanica</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>HAWKS, KITES, EAGLES AND VULTURES (ACCIPITRIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">7.</span> Crested Honey Buzzard <em>Pernis ptilorhynchus</em> <span className="status">R/M</span></div>
                                    <div className="bird-item"><span className="bird-number">8.</span> Brahminy Kite <em>Haliaster Indus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">9.</span> Crested Serpent Eagle <em>Spilornis cheela</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">10.</span> Shikra <em>Accipiter badius</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">11.</span> Crested Hawk-Eagle <em>Spizaetus cirrhatus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PARTRIDGES, QUAILS AND PHEASANTS (PHASIANIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">12.</span> Ceylon Junglefowl <em>Gallus lafayetii</em> <span className="status endemic">E</span></div>
                                    <div className="bird-item"><span className="bird-number">13.</span> Indian Peafowl <em>Pavo cristatus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>BUTTON QUAILS (TURNICIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">14.</span> Bustard-Quail <em>Turnix suscitator</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>RAILS, CRAKES, GALLINULES AND COOTS (RALLIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">15.</span> White-breasted Waterhen <em>Amaurornis phoenicurus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PLOVERS (CHARADRIIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">16.</span> Yellow-wattled Lapwing <em>Vanellus malabaricus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">17.</span> Red-wattled Lapwing <em>Vanellus indicus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>SANDPIPERS AND ALLIES (SCOLOPACIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">18.</span> Common Redshank <em>Tringa tetanus</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">19.</span> Common Greenshank <em>Tringa nebularia</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">20.</span> Marsh Sandpiper <em>Tringa stagnatilis</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">21.</span> Green Sandpiper <em>Tringa ochropus</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">22.</span> Wood Sandpiper <em>Tringa glareola</em> <span className="status">M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>STILTS AND AVOCETS (RECURVIROSTRIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">23.</span> Black-winged Stilt <em>Himantopus himantopus</em> <span className="status">R/M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>STONE CURLEWS AND STONE PLOVERS (BURHINIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">24.</span> Great Stone Plover <em>Esacus recurvirostris</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>TERNS (STERNIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">25.</span> Gull-billed Tern <em>Gelochelidon nilotica</em> <span className="status">R/M</span></div>
                                    <div className="bird-item"><span className="bird-number">26.</span> Little Tern <em>Sterna albifrons</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PIGEONS AND DOVES (COLUMBIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">27.</span> Spotted Dove <em>Streptopelia chinensis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">28.</span> Orange-breasted Green Pigeon <em>Treron bicincta</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">29.</span> Green Imperial Pigeon <em>Ducula aenea</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PARROTS (PSITTACIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">30.</span> Rose-ringed Parakeet <em>Psittacula krameri</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>CUCKOOS (CUCULIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">31.</span> Common Coucal <em>Centropus [sinensis] parroti</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">32.</span> Sirkeer <em>Taccocua leschenaultia</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">33.</span> Pied Crested Cuckoo <em>Clamator jacobinus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">34.</span> Indian Koel <em>Eudynamys scolopaceus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">35.</span> Gray-bellied Cuckoo <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>OWLS (STRIGIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">36.</span> Collared Scops Owl <em>Otus bakkamoena</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>NIGHTJARS (CAPRIMULGIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">37.</span> Long-tailed Nightjar <em>Caprimulgus atripennis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">38.</span> Indian Nightjar <em>Caprimulgus asiaticus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>SWIFTS (APODIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">39.</span> Palm Swift <em>Cypsiurus balasiensis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">40.</span> House Swift <em>Apus affinis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>TREE SWIFTS (HEMPROCNIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">41.</span> Crested Tree Swift <em>Hemiprocne coronate</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>KINGFISHERS (ALCEDINIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">42.</span> Common Kingfisher <em>Alcedo atthis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">43.</span> White-breasted Kingfisher <em>Halcyon smyrnensis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>BEE-EATERS (MEROPIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">44.</span> Little Green Bee-eater <em>Merops orientalis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">45.</span> Blue-tailed Bee-eater <em>Merops philippinus</em> <span className="status">R/M</span></div>
                                    <div className="bird-item"><span className="bird-number">46.</span> Chestnut-headed Bee-eater <em>Merops leschenaultia</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>ROLLERS (CORCIIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">47.</span> Indian Roller <em>Coracias benghalensis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>HOOPOES (UPUPIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">48.</span> Hoopoe <em>Upupa epops</em> <span className="status">R/M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>HORNBILLS (BUCEROTIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">49.</span> Malabar Pied Hornbill <em>Anthracoceros coronatus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>BARBETS (CAPITONIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">50.</span> Brown-headed Barbet <em>Megalaima zeylanica</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">51.</span> Crimson-breasted Barbet <em>Megalaima haemacephala</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>WOODPECKERS (PICIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">52.</span> Pygmy Woodpecker <em>Dendrocopos nanus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">53.</span> Yellow-fronted Pied Woodpecker <em>Dendrocopos mahrattensis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">54.</span> Red-backed Woodpecker <em>Dinopium benghalense psarodes</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PITTAS (PITTIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">55.</span> Indian Pitta <em>Pitta brachyuran</em> <span className="status">M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>LARKS (ALAUDIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">56.</span> Ashy-crowned Finch-Lark <em>Eremopterix griseus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">57.</span> Indian Skylark <em>Alauda gulgula</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>SWALLOWS AND MARTINS (HIRUNDINIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">58.</span> Common Swallow <em>Hirundo rustica</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">59.</span> Red-rumped Swallow <em>Hirundo daurica</em> <span className="status">M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PIPITS AND WAGTAILS (MOTACILLIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">60.</span> Richard's Pipit <em>Anthus richardi</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">61.</span> Indian Pipit <em>Anthus rufulus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>CUCKOO-SHRIKES AND MINIVETS (CAMPEPHAGIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">62.</span> Small Minivet <em>Pericrocotus cinnamomeus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">63.</span> Orange Minivet <em>Pericrocotus flammeus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">64.</span> Ceylon Wood Shrike <em>Tephrodornis affinis</em> <span className="status endemic">E</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>MONARCHS (MONARCHIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">65.</span> Indian Paradise Flycatcher <em>Terpsiphone paradisi paradise</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">66.</span> Ceylon Paradise Flycatcher <em>Terpsiphone paradisi ceylonensis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>FANTAILS (RHIPIDURIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">67.</span> White-browed Fantail <em>Rhipidura aureola</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>BULBULS (PYCNONOTIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">68.</span> Red-vented Bulbul <em>Pycnonotus cafer</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">69.</span> White-browed Bulbul <em>Pycnonotus luteolus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>IORAS (AEGITHINIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">70.</span> Common Iora <em>Aegithina tiphia</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>LEAFBIRDS (CHLOROPSEIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">71.</span> Gold-fronted Chloropsis <em>Chloropsis aurifrons</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">72.</span> Jerdon's Chloropsis <em>Chloropsis jerdoni</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>SHRIKES (LANIIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">73.</span> Brown Shrike <em>Lanius cristatus cristatus</em> <span className="status">M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>OLD-WORLD FLYCATCHERS AND CHATS (MUSCICAPIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">74.</span> Magpie-Robin <em>Copsychus saularis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">75.</span> Black Robin <em>Saxicoloides fulicatus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>BABBLERS (TIMALIIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">76.</span> White-throated Babbler <em>Dumetia hyperythra</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">77.</span> Black-fronted Babbler <em>Rhopocichla atriceps</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">78.</span> Yellow-eyed Babbler <em>Chrysomma sinense</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">79.</span> Southern Common Babbler <em>Turdoides affinis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>CISTICOLAS, PRINIAS AND TAILORBIRDS (CISTICOLIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">80.</span> Ashy Prinia <em>Prinia socialis</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">81.</span> Large Prinia <em>Prinia sylvatica</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">82.</span> Common Tailorbird <em>Orthotomus sutorius</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>SUNBIRDS (NECTARINIIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">83.</span> Purple-rumped Sunbird <em>Leptocoma zeylonica</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">84.</span> Loten's Sunbird <em>Cynnyris lotenius</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>WHITE-EYES (ZOSTEROPIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">85.</span> Small White-eye <em>Zosterops palpebrosus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>WAXBILLS (ESTRILDIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">86.</span> White-rumped Munia <em>Lonchura striata</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">87.</span> Spotted Munia <em>Lonchura punctulata</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>OLD-WORLD SPARROWS (PASSERIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">88.</span> House Sparrow <em>Passer domesticus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>WEAVERS (PLOCEIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">89.</span> Striated Weaver <em>Ploceus manyar</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">90.</span> Baya Weaver <em>Ploceus philippinus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>STARLINGS AND MYNAS (STURNIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">91.</span> Brahminy Myna <em>Temenuchus pagodarum</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">92.</span> Common Myna <em>Acridotheres tristis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>ORIOLES (ORIOLIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">93.</span> Black-headed Oriole <em>Oriolus xanthornus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>DRONGOS (DICRURIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">94.</span> White-bellied Drongo <em>Dicrurus caerulescens insularis</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>CROWS AND MAGPIES (CORVIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">95.</span> House Crow <em>Corvus splendens</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">96.</span> Jungle Crow <em>Corvus [macrorhyncos] culminates</em> <span className="status">R</span></div>
                                </div>
                            </div>

                        </div>
                    </div>


                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default BirdsChecklist;