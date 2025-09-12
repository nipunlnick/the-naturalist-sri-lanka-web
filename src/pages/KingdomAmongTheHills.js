// src/pages/KingdomAmongTheHills.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import kingdomBg from '../images/KingdomAmongTheHills.png';
import AvisittoCeylon from '../images/AvisittoCeylon.png';

function KingdomAmongTheHills() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <main className="main-content">
                <Hero
                    title="The Kingdom Among The Hills"
                    subtitle="JANUARY 28, 2016"
                    backgroundImage={kingdomBg}
                />
                <div className="container">
                    <article className="blog-article">

                        <div className="page-section">
                            <p>
                                The first two hours’ ride from Colombo to Peradenia lies across a level country,
                                most of it covered with marshy jungle, varied by rice-fields and water-meadows. In
                                these herds of black buffaloes lie half in the water, while graceful white herons pick
                                the insects off their backs; farther on the line gradually approaches the hills, and
                                after Rambukana station begins to work upwards. For an hour, between this and
                                the next station Kaduganawa, the line is in point of scenery one of the most
                                beautiful I have ever seen. The road winds with many zigzags up the steep northern
                                face of a vast basin or cirque. At first, the eye is fascinated by the changing aspect of
                                the immediate foreground : immense blocks of gneiss stand up amid the luxuriant
                                masses of dense forest which fill the ravines on each side; creepers of the loveliest
                                species fling themselves from one treetop to the next, as they tower above the
                                undergrowth ; enchanting little cascades tumble down the cliffs, and close by the
                                railroad we often come upon the old high-road from Colombo to Kandy, formerly
                                so busy a scene, which was constructed by
                            </p>
                            <p>
                                When I came before this infidel king he rose, made me sit by his side, spoke to me
                                very politely and said, ‘Yout comrades may disembark here safely; they will be my
                                guests until they choose to depart, since friendship suv sists between me and the
                                sulfcan of Malabar.’ Then he ordered that I should be lodged. So I stayed there three
                                days and received great honors which increased every day.
                            </p>
                            <p>
                                Further, on we command wider views, now of the vast park-like valley which
                                grows below us as we mount higher, and now of the lofty blue mountain range
                                which stands up calm and proud beyond its southern wall. Although the forms of
                                the higher hills are monotonous and not particularly picturesque—for the most part
                                low, undulating shoulders of granite and gneiss—still a few more prominent peaks
                                rise conspicuously; as, for instance, the curious table rock known as the ” Bible
                                Rock.” “Sensation Rock,’* as it is called, is one of the most striking and impressive
                                features of the scenery. The railway, after passing through several tunnels, here runs
                                under overhanging rocks along the very edge of a cliff*, with a fall of from twelve to
                                fourteen hundred feet, almost perpendicular, into the verdurous abyss below.
                                Dashing waterfalls come foaming down from the mountain wall on the left, rush
                                under the bridges over which the line is carried, and, throwing themselves with a
                                mighty leap into mid-air, are lost in the mist before they reach the bottom of the
                                gorge, making floating rainbows where the sun falls upon them.
                            </p>
                        </div>

                        <div className="content-section">
                            <div className="text-content">
                                <h3>The Rehla of Iban Baṭūṭah 1325</h3>
                                <h4>By Ernst Haeckel</h4>
                                <p>
                                    Ernst Heinrich Philipp August Haeckel (German; 16 February 1834 – 9 August
                                    1919) was a German biologist, naturalist, philosopher, physician, professor, and
                                    artist who discovered, described and named thousands of new <a href='https://en.wikipedia.org/wiki/Species' target="_blank" rel="noopener noreferrer">species</a>, mapped
                                    a <a href='https://en.wikipedia.org/wiki/Genealogical' target="_blank" rel="noopener noreferrer">genealogical tree</a> relating all life forms, and coined many terms in <a href='https://en.wikipedia.org/wiki/Biology' target="_blank" rel="noopener noreferrer">biology</a>,
                                    including <a href='https://en.wikipedia.org/wiki/Anthropogenic' target="_blank" rel="noopener noreferrer">anthropogenic</a>, <a href='https://en.wikipedia.org/wiki/Ecology' target="_blank" rel="noopener noreferrer">ecology</a>, <a href='https://en.wikipedia.org/wiki/Phylum' target="_blank" rel="noopener noreferrer">phylum</a>, <a href='https://en.wikipedia.org/wiki/Phylogeny' target="_blank" rel="noopener noreferrer">phylogeny</a>, <a href='https://en.wikipedia.org/wiki/Stem_cell' target="_blank" rel="noopener noreferrer">stem cell</a>, and <a href='https://en.wikipedia.org/wiki/Protista' target="_blank" rel="noopener noreferrer">Protista</a>.
                                </p>
                            </div>

                            <div className="image-content-wrapper">
                                <img
                                    src={AvisittoCeylon}
                                    alt="A visit to Ceylon"
                                    className="content-image"
                                />
                            </div>
                        </div>

                        <div className="article-footer">
                            <button className="back-button" onClick={() => navigate(-1)}>
                                &larr; Back to Blog
                            </button>
                        </div>

                        <CommentForm />

                    </article>
                </div>
            </main>
        </div>
    );
}

export default KingdomAmongTheHills;