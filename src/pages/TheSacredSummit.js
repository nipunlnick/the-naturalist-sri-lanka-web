// src/pages/TheSacredSummit.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import summitBg from '../images/TheSacredSummit.png';
import TheHistoryOfCeylon from '../images/TheHistoryOfCeylon.png';

function TheSacredSummit() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <main className="main-content">
                <Hero
                    title="The Sacred Summit"
                    subtitle="JANUARY 20, 2016"
                    backgroundImage={summitBg}
                />
                <div className="container">
                    <article className="blog-article">

                        <div className="page-section">
                            <p>
                                One of the most sacred places in the opinion of the Singalese is the mountain called
                                Adam’s Peak, which is situated in the centre of the broadest part of the island, and,
                                according to Valentyn, at the distance of about fourteen German miles from
                                Colombo. He says that it may be seen from sea at the distance of ten or twelve
                                German miles ; but at a greater, according to other calculations.
                            </p>
                            <p>
                                A beautiful pagoda formerly stood on the top of this hill, respecting which many
                                traditions are circulated and many stories told. They say that it was the abode of
                                Boodh, who was a disciple of the apostle Thomas. They add, that he stood with one
                                foot upon this hill, and another upon a hill upon the coast of Madura, when such a
                                flood of water burst forth as to separate the Island of Ceylon from the mainland.
                            </p>
                            <p>
                                Pilgrims and travellers climb to the sacred summit of Adam’s Peak by means of an
                                iron chain which is fastened to the rock; and the links of which serve as the
                                footsteps of a ladder to facilitate the ascent. On the top, according to Valentyn, there
                                is an area of 150 paces in length, and 110 in breadth. In the centre of this plain there
                                is a large stone, rising about three feet above the ground, and seven or eight feet in
                                length, where the glowing imagination of the devotees discovers the sacred footstep
                                of Adam or of Boodh. But some, who have seen this consecrated relic, affirm that
                                they discovered nothing more than an excavation, smeared with the oil of the lamps
                                which the pilgrims burn in that spot. When the pilgrims descend from the mount,
                                they always carry with them a little of the earth, which they regard as very holy.
                            </p>
                        </div>

                        <div className="content-section">
                            <div className="text-content">
                                <h3>The History Of Ceylon</h3>
                                <h4>BY A.M PHILALETHES , Subjoined with ROBERT KNOX’S</h4>
                                <p>
                                    <b>Robert Knox</b> (8 February 1641 – 19 June 1720) was an English sea captain in the
                                    service of the <a href="https://en.wikipedia.org/wiki/British_East_India_Company" target="_blank" rel="noopener noreferrer">British East India Company</a>. He was the son of another sea captain,
                                    also named Robert Knox.Born at <a href="https://en.wikipedia.org/wiki/Tower_Hill" target="_blank" rel="noopener noreferrer">Tower Hill in London</a>, the young Knox spent
                                    most of his childhood in <a href="https://en.wikipedia.org/wiki/Surrey" target="_blank" rel="noopener noreferrer">Surrey</a> and was taught by <a href="https://en.wikipedia.org/wiki/James_Fleetwood" target="_blank" rel="noopener noreferrer">James Fleetwood</a>, later
                                    the <a href='https://en.wikipedia.org/wiki/Bishop_of_Winchester' target="_blank" rel="noopener noreferrer">Bishop of Winchester</a>. He joined his father’s crew on the ship Anne for his first
                                    voyage to <a href='https://en.wikipedia.org/wiki/India' target="_blank" rel="noopener noreferrer">India</a> in 1655, at the age of 14, before returning to England in 1657. That
                                    year, <a href='https://en.wikipedia.org/wiki/Oliver_Cromwell' target="_blank" rel="noopener noreferrer">Oliver Cromwell</a> issued a charter granting the East India Company a
                                    monopoly of the Eastern trade, requiring the elder Knox and his crew to join the service of
                                    the Company.The two Knoxes sailed for <a href='https://en.wikipedia.org/wiki/Persia' target="_blank" rel="noopener noreferrer">Persia</a> in January 1658. They suffered the loss of the
                                    ship’s mast in a storm on 19 November 1659, forcing them to put ashore on <a href='https://en.wikipedia.org/wiki/Ceylon' target="_blank" rel="noopener noreferrer">Ceylon</a>, now <a href='https://en.wikipedia.org/wiki/Sri_Lanka' target="_blank" rel="noopener noreferrer">Sri Lanka</a>.
                                </p>
                            </div>

                            <div className="image-content-wrapper">
                                <img
                                    src={TheHistoryOfCeylon}
                                    alt="The History of Ceylon"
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

export default TheSacredSummit;