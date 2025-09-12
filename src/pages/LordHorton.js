// src/pages/LordHorton.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import hortonBg from '../images/LordHorton.png';
import AvisittoCeylon from '../images/AvisittoCeylon.png';

function LordHorton() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <main className="main-content">
                <Hero
                    title="Lord Horton"
                    subtitle="JANUARY 9, 2016"
                    backgroundImage={hortonBg}
                />
                <div className="container">
                    <article className="blog-article">

                        <div className="page-section">
                            <p>
                                The extensive and uninhabited plain while stretches south of Newera Ellia to the
                                very rim of the great central plateau of the island, and of which the isolated station
                                at Hackgalla marks the northern limit, is called Horton’s Plain, in honour of its
                                discoverer, Lord Horton. The larger part of it is still covered with primeval forest,
                                alternating with dry or marshy meadows known as Patenas. Leopards, bears, and
                                wild elephants are the sovereigns of this domain. The undulating surface of the
                                plateau is intersected by numerous streams, between which the ground forms low
                                hills, with here and there a loftier peak rising to seven or eight thousand feet above
                                the sea. The southern edge ends almost everywhere in a steep cliff, and the wildest
                                portion of the precipice is known by the characteristic name of The World’s End.
                                The rocky wall here falls abruptly—looking quite perpendicular—for about five
                                thousand feet; and from the top the view is grand, over the rich forests of the
                                southern lowlands, which spread for miles at its foot. This wonderful place is said to
                                be the wildest part of the island, and is rarely visited by Europeans.
                            </p>
                        </div>

                        <div className="content-section">
                            <div className="text-content">
                                <h3>A visit to Ceylon</h3>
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

export default LordHorton;