// src/pages/WildSLTour.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import wildTourBg from '../images/2147683139.jpg';

function WildSLTour() {
    return (
        <div className="WildSLTour-page">
            <main className="main-content">
                <Hero
                    title="WILD SRI LANKA TOUR"
                    subtitle="A comprehensive 7-day journey through Sri Lanka's diverse ecosystems and wildlife"
                    backgroundImage={wildTourBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Recommended for passionate nature lovers, our seven-day Wild Sri Lanka tour covers
                                Sri Lanka's most spectacular ecosystems, diverse fauna, and rich flora, all accompanied
                                by a highly experienced naturalist guide.
                            </p>
                            <p>
                                This immersive experience takes you through national parks, rainforests, wetlands,
                                and coastal environments, offering unparalleled opportunities to witness Sri Lanka's
                                incredible biodiversity in its natural habitats.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Wild Sri Lanka Adventure</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Tour Highlights</h3>
                            <div className="highlights-grid">
                                <div className="highlight-item">
                                    <h4>Yala National Park</h4>
                                    <p>Leopard tracking and diverse wildlife sightings in Sri Lanka's most famous park</p>
                                </div>
                                <div className="highlight-item">
                                    <h4>Sinharaja Forest Reserve</h4>
                                    <p>UNESCO World Heritage rainforest with endemic species and pristine ecosystems</p>
                                </div>
                                <div className="highlight-item">
                                    <h4>Bundala National Park</h4>
                                    <p>Ramsar wetland site famous for birdwatching and migratory species</p>
                                </div>
                                <div className="highlight-item">
                                    <h4>Horton Plains</h4>
                                    <p>Montane grasslands and World's End cliff with unique high-altitude species</p>
                                </div>
                                <div className="highlight-item">
                                    <h4>Udawalawe National Park</h4>
                                    <p>Elephant gatherings and open grassland wildlife viewing</p>
                                </div>
                                <div className="highlight-item">
                                    <h4>Coastal Ecosystems</h4>
                                    <p>Marine life, turtle nesting sites, and coastal biodiversity</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>7-Day Itinerary Overview</h3>
                            <div className="itinerary">
                                <div className="day-item">
                                    <h4>Day 1: Arrival & Yala Introduction</h4>
                                    <p>Arrive at camp, orientation, evening wildlife presentation, and welcome dinner</p>
                                </div>
                                <div className="day-item">
                                    <h4>Day 2: Yala National Park</h4>
                                    <p>Morning and afternoon safaris focusing on leopard and sloth bear habitats</p>
                                </div>
                                <div className="day-item">
                                    <h4>Day 3: Bundala Wetlands</h4>
                                    <p>Birdwatching extravaganza with over 200 species, including migrants</p>
                                </div>
                                <div className="day-item">
                                    <h4>Day 4: Sinharaja Rainforest</h4>
                                    <p>Rainforest exploration with endemic birds, amphibians, and lush vegetation</p>
                                </div>
                                <div className="day-item">
                                    <h4>Day 5: Udawalawe Elephants</h4>
                                    <p>Elephant observations and open grassland wildlife safari</p>
                                </div>
                                <div className="day-item">
                                    <h4>Day 6: Horton Plains</h4>
                                    <p>High-altitude trekking to World's End and montane ecosystem exploration</p>
                                </div>
                                <div className="day-item">
                                    <h4>Day 7: Coastal Exploration & Departure</h4>
                                    <p>Coastal wildlife, turtle conservation visit, and farewell lunch</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>What's Included</h3>
                            <div className="included-features">
                                <div className="feature-column">
                                    <h4>Accommodation</h4>
                                    <ul>
                                        <li>6 nights in eco-friendly accommodations</li>
                                        <li>Luxury tented camp stays</li>
                                        <li>All meals during the tour</li>
                                        <li>Comfortable transportation</li>
                                    </ul>
                                </div>
                                <div className="feature-column">
                                    <h4>Experiences</h4>
                                    <ul>
                                        <li>All park entry fees and permits</li>
                                        <li>Expert naturalist guide throughout</li>
                                        <li>Multiple safari drives</li>
                                        <li>Specialized wildlife tracking</li>
                                    </ul>
                                </div>
                                <div className="feature-column">
                                    <h4>Support</h4>
                                    <ul>
                                        <li>24/7 tour coordination</li>
                                        <li>Wildlife reference materials</li>
                                        <li>Photography guidance</li>
                                        <li>Conservation contributions</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Tour Specifications</h3>
                            <div className="specs-grid">
                                <div className="spec-item">
                                    <h4>Duration</h4>
                                    <p>7 days / 6 nights</p>
                                </div>
                                <div className="spec-item">
                                    <h4>Group Size</h4>
                                    <p>Small groups (max 8 participants)</p>
                                </div>
                                <div className="spec-item">
                                    <h4>Difficulty</h4>
                                    <p>Moderate (some walking involved)</p>
                                </div>
                                <div className="spec-item">
                                    <h4>Best Time</h4>
                                    <p>Year-round (varies by season)</p>
                                </div>
                                <div className="spec-item">
                                    <h4>Price From</h4>
                                    <p>$1,850 per person</p>
                                </div>
                                <div className="spec-item">
                                    <h4>Conservation</h4>
                                    <p>10% supports local conservation</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Why Choose This Tour</h3>
                            <p>
                                This comprehensive tour is designed by naturalists for nature enthusiasts. You'll experience:
                            </p>
                            <ul>
                                <li>Expert guidance from professional naturalists</li>
                                <li>Access to restricted areas and optimal viewing times</li>
                                <li>Small group size for personalized attention</li>
                                <li>Focus on ethical wildlife viewing practices</li>
                                <li>Comfortable accommodations in natural settings</li>
                                <li>Contribution to local conservation efforts</li>
                            </ul>

                            <div className="cta-section">
                                <a href="/booking" className="cta-button">Book Wild Sri Lanka Tour</a>
                                <p className="booking-note">
                                    Recommended on <strong>TripAdvisor</strong> - Also available through our partners:
                                    <strong> Booking.com</strong> and <strong>agoda.com</strong>
                                </p>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default WildSLTour;