// src/pages/Tours.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import toursBg from '../images/2147683139.jpg';

function Tours() {
    return (
        <div className="Tours-page">
            <main className="main-content">
                <Hero
                    title="TOURS"
                    subtitle="Experience the pearl of the Indian Ocean with the Naturalist"
                    backgroundImage={toursBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                How would you like to spend an idyllic holiday in paradise? Come face to face with a Horned-lizard,
                                a Loris or a nesting Sea Turtle, explore virgin rainforests, relax in beautiful surroundings,
                                and immerse yourself in the rich culture of Sri Lanka.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Kandy Sacred City Tour</h3>
                            <ul>
                                <li>Explore the country by rail or road</li>
                                <li>Visit Pinnawala Elephant Orphanage</li>
                                <li>Experience an elephant shower</li>
                                <li>Discover Kandyan arts and culture</li>
                                <li>Watch traditional Kandy dancing</li>
                                <li>Visit traditional industries</li>
                                <li>Explore tea plantations and mountains</li>
                                <li>Enjoy mountain biking</li>
                                <li>Visit the Temple of the Sacred Tooth Relic</li>
                                <li>Experience Kandyan conventions</li>
                                <li>Hike in misty mountain forests</li>
                                <li>Explore Royal Botanical Gardens with local & exotic plants</li>
                                <li>Witness The Grand Festival Esala Perahara</li>
                                <li>Enjoy dinner with a local family</li>
                                <li>Lunch in a traditional Kandyan home garden</li>
                                <li>Spice walk and exploration</li>
                            </ul>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Kandy Sacred City</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Nature & Adventure Tours</h3>
                            <ul>
                                <li>Visit The World's End in Horton Plains</li>
                                <li>Explore stunning waterfalls</li>
                                <li>Wildlife spotting and nature walks</li>
                                <li>Bird watching expeditions</li>
                                <li>Rainforest exploration</li>
                                <li>Beach and coastal tours</li>
                                <li>Sea turtle nesting experiences</li>
                            </ul>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Horton Plains</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Custom Tour Options</h3>
                            <p>
                                We offer customized tours tailored to your interests. Whether you're looking for adventure,
                                relaxation, cultural immersion, or wildlife experiences, we can create the perfect itinerary for you.
                            </p>
                            <p className="contact-info">
                                For tour bookings and inquiries:<br />
                                E: manager@tnsl.org<br />
                                T: +94 773 410 410
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Tours;