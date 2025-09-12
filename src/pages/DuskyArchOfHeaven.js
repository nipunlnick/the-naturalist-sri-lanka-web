// src/pages/DuskyArchOfHeaven.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import duskyBg from '../images/DuskyArchOfHeaven.png';
import EightYearsWanderingsinCeylon from '../images/EightYearsWanderingsinCeylon.png';

function DuskyArchOfHeaven() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <main className="main-content">
                <Hero
                    title="Dusky Arch of Heaven"
                    subtitle="JANUARY 9, 2016"
                    backgroundImage={duskyBg}
                />
                <div className="container">
                    <article className="blog-article">

                        <div className="page-section">
                            <p>
                                There is a feeling approaching the sublime when a solitary man thus
                                stands upon the highest point of earth, before the dawn of day, and waits
                                the first rising of the sun. Nothing above him but the dusky arch of
                                heaven. Nothing on his level but empty space, — all beneath, deep
                                beneath his feet. From childhood he has looked to heaven as the dwelling
                                of the Almighty, and he now stands upon that lofty summit in the silence
                                of utter solitude; his hand, as he raises it above his head, the highest mark
                                upon the sea-girt land; his form above all mortals upon this land, the
                                nearest to his God. Words, till now unthought of, tingle in his ears: “He
                                went up into a mountain apart to pray.” He feels the spirit which
                                prompted the choice of such a lonely spot, and he stands instinctively
                                uncovered, as the first ray of light spreads like a thread of fire across the
                                sky. fresh from her sleep; every dewy leaf gilded by the morning sun,
                                every rock glistening with moisture in his bright rays, mountain and
                                valley, wood and plain, alike rejoicing in his beams.
                            </p>
                            <p>
                                And now, the sun being risen, we gaze from our lofty post upon Newera.
                                Ellia, lying at our feet. We trace the river winding its silvery course
                                through the plain, and for many miles the alternate plains and forests
                                joining in succession.
                            </p>
                            <p>
                                How changed are some features of the landscape within the few past
                                years, and how wonderful the alteration made by man on the face of
                                Nature! Comparatively but a few years ago, Newera Ellia was
                                undiscovered — a secluded plain among the mountaintops, tenanted by
                                the elk and boar. The wind swept over it, and the mists hung around the
                                mountains, and the bright summer with its spotless sky succeeded, but
                                still it was unknown and unseen except by the Dative bee-hunter in his
                                rambles for wild honey. How changed! The road encircles the plain, and
                                carts are busy in removing the produce of the land. Here, where wild
                                forests stood, are gardens teeming with English flowers; rosy-faced
                                children and ruddy countrymen are about the cottage doors; equestrians
                                of both sexes are galloping round the plain, and the cry of the hounds is
                                ringing on the mountain-side.
                            </p>
                            <p>
                                How changed! There is an old tree standing upon a hill, whose gnarled
                                trunk has been twisted by the winter’s wind for many an age, and so
                                screwed is its old stem that the axe has spared it, out of pity, when its
                                companions were all swept away and the forest felled. And many a tale
                                that old tree could tell of winter’s blasts and broken boughs, and storms
                                which howled above its head, when all was wilderness around. The eagle
                                has roosted in its top, the monkeys have gamboled in its branches, and the
                                elephants have rubbed their tough flanks against its stem in times gone
                                by; but it now throws a shadow upon a Christian’s grave, and the
                                churchyard lies beneath its shade. The church-bell sounds where the
                                elephant trumpeted of yore. The sunbeam has penetrated where the forest
                                threw its dreary shade, and a ray of light has shone through the moral
                                darkness of the spot.
                            </p>
                        </div>

                        <div className="content-section">
                            <div className="text-content">
                                <h3>Eight Years Wanderings in Ceylon</h3>
                                <h4>By Samuel W. Baker (1821 – 1893)</h4>
                                <p>
                                    Samuel White Baker, KCB, FRS, FRGS (8 June 1821 – 30 December
                                    1893) was a British explorer, officer, naturalist, big game hunter,
                                    engineer, writer and abolitionist. He is mostly remembered as the
                                    discoverer of Lake Albert, as an explorer of the Nile and interior of central
                                    Africa, and for his exploits as a big game hunter in Asia, Africa, Europe and
                                    North America.
                                </p>
                            </div>

                            <div className="image-content-wrapper">
                                <img
                                    src={EightYearsWanderingsinCeylon}
                                    alt="Eight Years Wanderings in Ceylon"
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

export default DuskyArchOfHeaven;