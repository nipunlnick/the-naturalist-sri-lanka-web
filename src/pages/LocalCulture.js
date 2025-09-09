// src/pages/LocalCulture.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import localCultureBg from '../images/2147683139.jpg';

function LocalCulture() {
    return (
        <div className="LocalCulture-page">
            <main className="main-content">
                <Hero
                    title="LOCAL CULTURE TOURS"
                    subtitle="Immerse yourself in the rich cultural heritage of Sri Lanka"
                    backgroundImage={localCultureBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Customized culture tours by the Naturalist, leading specialists in cultural holidays,
                                will create a thoroughly enjoyable and memorable travel program designed specifically for your group.
                            </p>
                            <p>
                                Experience Sri Lanka through the eyes of historical travelers as we take you on a journey
                                through ancient kingdoms, traditional villages, and living cultural traditions that have
                                been preserved for centuries.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Cultural Experience</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Our Cultural Tour Experiences</h3>
                            <div className="experience-grid">
                                <div className="experience-item">
                                    <h4>Traditional Village Visits</h4>
                                    <p>
                                        Experience authentic rural life by visiting local villages, interacting with
                                        communities, and participating in daily activities and traditions.
                                    </p>
                                </div>
                                <div className="experience-item">
                                    <h4>Ancient Temple Tours</h4>
                                    <p>
                                        Explore sacred Buddhist and Hindu temples, some dating back over 2000 years,
                                        with expert guides explaining their historical and spiritual significance.
                                    </p>
                                </div>
                                <div className="experience-item">
                                    <h4>Traditional Craft Workshops</h4>
                                    <p>
                                        Learn from master artisans in pottery, wood carving, mask making, and handloom
                                        weaving - crafts that have been passed down through generations.
                                    </p>
                                </div>
                                <div className="experience-item">
                                    <h4>Cultural Performances</h4>
                                    <p>
                                        Witness traditional Kandyan dancing, drumming ceremonies, and folk performances
                                        that showcase Sri Lanka's rich artistic heritage.
                                    </p>
                                </div>
                                <div className="experience-item">
                                    <h4>Local Cuisine Experiences</h4>
                                    <p>
                                        Participate in cooking classes, visit local markets, and enjoy traditional meals
                                        with local families for an authentic taste of Sri Lankan culture.
                                    </p>
                                </div>
                                <div className="experience-item">
                                    <h4>Historical Site Exploration</h4>
                                    <p>
                                        Visit UNESCO World Heritage sites including ancient cities, royal palaces, and
                                        archaeological wonders that tell the story of Sri Lanka's glorious past.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Customized Itineraries</h3>
                            <p>
                                We understand that every group has different interests and preferences. Our cultural
                                specialists will work with you to create a personalized itinerary that matches your:
                            </p>
                            <ul>
                                <li>Specific cultural interests (history, arts, religion, etc.)</li>
                                <li>Preferred pace and activity level</li>
                                <li>Duration of stay</li>
                                <li>Budget considerations</li>
                                <li>Special requirements or accessibility needs</li>
                            </ul>
                        </div>

                        <div className="text-content">
                            <h3>Why Choose Our Cultural Tours</h3>
                            <ul>
                                <li>Expert local guides with deep cultural knowledge</li>
                                <li>Authentic experiences that support local communities</li>
                                <li>Small group sizes for personalized attention</li>
                                <li>Ethical tourism practices that respect local traditions</li>
                                <li>Flexible itineraries that can be adjusted during your tour</li>
                            </ul>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Book Your Cultural Journey</h3>
                            <p>
                                Ready to explore the rich cultural tapestry of Sri Lanka? Contact us to start planning
                                your customized cultural tour experience.
                            </p>
                            <div className="cta-section">
                                <a href="/contact" className="cta-button">Plan My Cultural Tour</a>
                            </div>
                            <p className="recommendation-note">
                                Recommended on <strong>TripAdvisor</strong> - The Naturalist Safari Camping Yala
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default LocalCulture;