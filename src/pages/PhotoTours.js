// src/pages/PhotoTours.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import photoTourBg from '../images/2147683139.jpg';

function PhotoTours() {
    return (
        <div className="PhotoTours-page">
            <main className="main-content">
                <Hero
                    title="PHOTO TOURS"
                    subtitle="Welcome to the world of photography in Sri Lanka's most picturesque landscapes"
                    backgroundImage={photoTourBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                For our novice photographers to professional photographers, we offer specialized photo tours.
                                Fulfill your lifelong travel adventure by capturing nature's wonderful creations for your album.
                                A professional photography guide can be provided upon request to enhance your experience.
                            </p>
                            <p>
                                Yala is in the South East of Sri Lanka, with a history dating back over 184,000 years.
                                The local community engages in traditional industries such as pottery, cattle herding,
                                freshwater and seawater fishing. Most villagers practice ancient agricultural methods,
                                providing unique cultural photography opportunities.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Photography in Yala</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Why Yala for Photography?</h3>
                            <p>
                                Many areas in Yala are covered with tropical dry zone scrub forest, creating diverse
                                landscapes for photography. As a historical site of Buddhist origin, numerous archaeological
                                sites and ruins are scattered throughout the region, offering both natural and cultural subjects.
                            </p>
                            <p>
                                Yala is one of the best places in the world to spot leopards and sloth bears, and it provides
                                habitat for splendid wildlife. Bundala National Park, which is home to 10,000 individual birds
                                including over 200 migratory species, is in close proximity to Yala, making this an ideal location
                                for wildlife and bird photography.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Wildlife Photography</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Photo Tour Packages</h3>
                            <div className="tour-packages">
                                <div className="package-item">
                                    <h4>Wildlife Photography</h4>
                                    <ul>
                                        <li>Leopard and sloth bear spotting sessions</li>
                                        <li>Bird photography in Bundala National Park</li>
                                        <li>Golden hour and blue hour photography</li>
                                        <li>Expert guides knowledgeable about animal behavior</li>
                                        <li>Vehicle positioning for optimal lighting</li>
                                    </ul>
                                </div>
                                <div className="package-item">
                                    <h4>Cultural Photography</h4>
                                    <ul>
                                        <li>Traditional village life documentation</li>
                                        <li>Ancient agricultural practices</li>
                                        <li>Pottery and craft workshops</li>
                                        <li>Local fishing communities</li>
                                        <li>Buddhist archaeological sites</li>
                                    </ul>
                                </div>
                                <div className="package-item">
                                    <h4>Landscape Photography</h4>
                                    <ul>
                                        <li>Tropical dry zone forest scenes</li>
                                        <li>Coastal and beach photography</li>
                                        <li>Sunrise and sunset locations</li>
                                        <li>Ancient ruins and historical sites</li>
                                        <li>Panoramic vista points</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>What's Included</h3>
                            <div className="included-features">
                                <div className="feature-item">
                                    <h4>Expert Guidance</h4>
                                    <p>Professional photographers or naturalist guides</p>
                                </div>
                                <div className="feature-item">
                                    <h4>Optimal Timing</h4>
                                    <p>Tours scheduled for best lighting conditions</p>
                                </div>
                                <div className="feature-item">
                                    <h4>Special Access</h4>
                                    <p>Access to prime photography locations</p>
                                </div>
                                <div className="feature-item">
                                    <h4>Equipment Advice</h4>
                                    <p>Recommendations for lenses and settings</p>
                                </div>
                                <div className="feature-item">
                                    <h4>Transportation</h4>
                                    <p>Photo-friendly vehicles with open sides</p>
                                </div>
                                <div className="feature-item">
                                    <h4>Permits & Fees</h4>
                                    <p>All necessary park entries and permissions</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Skill Levels</h3>
                            <p>
                                Our photo tours cater to all skill levels:
                            </p>
                            <ul>
                                <li><strong>Beginners:</strong> Basic photography instruction and easy-to-use equipment</li>
                                <li><strong>Enthusiasts:</strong> Guidance on composition and advanced techniques</li>
                                <li><strong>Professionals:</strong> Access to exclusive locations and expert local knowledge</li>
                            </ul>

                            <div className="cta-section">
                                <a href="/booking" className="cta-button">Book Your Photo Tour</a>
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

export default PhotoTours;