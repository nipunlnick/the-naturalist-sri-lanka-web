// src/pages/TheLeopardAtTopawewa.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import leopardBg from '../images/TheLeopardAtTopawewa.png';
import HuntingandShootingiNCeylon from '../images/HuntingandShootingiNCeylon.png';

function TheLeopardAtTopawewa() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <main className="main-content">
                <Hero
                    title="The Leopard at Topawewa"
                    subtitle="JANUARY 9, 2016"
                    backgroundImage={leopardBg}
                />
                <div className="container">
                    <article className="blog-article">

                        <div className="page-section">
                            <p>
                                As seems to be the custom in Ceylon, we find, in the case of the leopard, a
                                misnomer in general use, it being almost always spoken of as the ‘cheetah,’ though it
                                is or ought to be, a well-known fact there are no cheetahs in this island.
                            </p>
                            <p>
                                Our largest feline is the true leopard, felis pardus, in no way different from the
                                ordinary leopard found throughout the East. A full-grown animal will measure as
                                much as 7 feet from nose to tip of the tail, and stand 22 to 28 inches high at the
                                shoulder. Females are, as a rule, somewhat smaller than the males.
                            </p>
                            <p>
                                The law-country leopard is generally considered to be larger than the hill leopard.
                            </p>
                            <p>
                                The ground colour of the body is a yellowish brown, and the whole skin is thickly
                                studded with black ‘rosettes’ with pale centres. As in most other species of animals,
                                cases of colour variation occur, and leopards are occasionally seen exceptionally
                                light in colour, or so dark as to almost merit the name of ‘black leopard.’ The Ceylon
                                animal is usually fairly heavily built and very powerful.
                            </p>
                            <p>
                                As far as distribution is concerned they are found literally everywhere in Ceylon, at
                                all elevations from sea-level to Nuwara Eliya district, 6000 to 7000 feet above the
                                sea.
                            </p>
                            <p>
                                They are not strictly nocturnal, and may be heard or seen on the prowl in the low
                                country up to late in the morning and again very early in the evening. They are not
                                at all particular as to their food, and do not turn up their noses at carrion in a pretty
                                ‘high’ condition; whilst they will tackle any young or weak animal from an elk to a
                                hare. Dogs are an almost irresistible attraction, for some reason or other, and cases
                                have been known of dogs having been pounced upon and carried off when
                                following at master’s heel. Mudaliyar G. Jayawardene, the revenue officer of
                                Tamankaduwa, told me that once when his wife, who had been away, was returning
                                to Topawewa along the road from Habarane in a travelling cart, a leopard actually
                                pounced on a favourite dog, which was trotting along just behind the cart, and
                                carried it away.
                            </p>
                        </div>

                        <div className="content-section">
                            <div className="text-content">
                                <h3>Hunting and Shooting in Ceylon</h3>
                                <h4>By Harry Storey</h4>
                            </div>

                            <div className="image-content-wrapper">
                                <img
                                    src={HuntingandShootingiNCeylon}
                                    alt="Hunting and Shooting in Ceylon"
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

export default TheLeopardAtTopawewa;