// src/pages/AgroTourism.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import agroTourismBg from '../images/2147683139.jpg';

function AgroTourism() {
    return (
        <div className="AgroTourism-page">
            <main className="main-content">
                <Hero
                    title="AGRO TOURISM"
                    subtitle="Experience authentic Sri Lankan farming, local gastronomy, and island customs"
                    backgroundImage={agroTourismBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Don't miss the opportunity to experience traditional farming, local gastronomy,
                                and the customs peculiar to the island. Agriculture on Sri Lankan land dates back
                                more than 28,000 years. The famous King Mahasammatha Manu (28,000 years BC) was
                                a farmer, and the agricultural practices stemming from that time remain fascinating
                                to this day.
                            </p>
                            <p>
                                You will encounter indigenous varieties of tropical seeds and plants endemic to
                                the country, providing a unique glimpse into Sri Lanka's rich agricultural heritage.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Traditional Farming</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Agricultural Experiences</h3>
                            <p>
                                Engaging with year-long traditional farming activities is both educational and
                                enjoyable. Imagine spending the night in the open air, under starry skies on a
                                working farm, surrounded by the sounds and scents of the countryside.
                            </p>

                            <div className="experience-grid">
                                <div className="experience-item">
                                    <h4>Traditional Farming</h4>
                                    <ul>
                                        <li>Participate in ancient farming techniques</li>
                                        <li>Learn about indigenous crop varieties</li>
                                        <li>Help with planting and harvesting</li>
                                        <li>Understand organic farming practices</li>
                                    </ul>
                                </div>
                                <div className="experience-item">
                                    <h4>Local Gastronomy</h4>
                                    <ul>
                                        <li>Cooking classes with fresh farm ingredients</li>
                                        <li>Traditional food preparation methods</li>
                                        <li>Local spice and herb identification</li>
                                        <li>Farm-to-table dining experiences</li>
                                    </ul>
                                </div>
                                <div className="experience-item">
                                    <h4>Cultural Customs</h4>
                                    <ul>
                                        <li>Village lifestyle immersion</li>
                                        <li>Traditional ceremonies and rituals</li>
                                        <li>Local craft demonstrations</li>
                                        <li>Seasonal agricultural festivals</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Unique Agro-Tourism Activities</h3>
                            <div className="activities-grid">
                                <div className="activity-item">
                                    <h4>Farm Stays</h4>
                                    <p>Spend nights in traditional farm accommodations, experiencing rural life firsthand</p>
                                </div>
                                <div className="activity-item">
                                    <h4>Seasonal Harvesting</h4>
                                    <p>Participate in rice harvesting, fruit picking, or spice collection depending on the season</p>
                                </div>
                                <div className="activity-item">
                                    <h4>Traditional Tools</h4>
                                    <p>Learn to use age-old farming equipment and techniques passed through generations</p>
                                </div>
                                <div className="activity-item">
                                    <h4>Organic Gardening</h4>
                                    <p>Discover natural pest control and fertilization methods used for centuries</p>
                                </div>
                                <div className="activity-item">
                                    <h4>Village Markets</h4>
                                    <p>Visit local markets where farmers sell their produce and learn about regional specialties</p>
                                </div>
                                <div className="activity-item">
                                    <h4>Starry Night Camping</h4>
                                    <p>Experience overnight camping in farm fields under spectacular starry skies</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Indigenous Plant Varieties</h3>
                            <p>
                                Sri Lanka is home to numerous indigenous plant varieties that you'll encounter during
                                your agro-tourism experience:
                            </p>
                            <ul>
                                <li>Heirloom rice varieties with unique flavors and textures</li>
                                <li>Rare tropical fruits found only in specific regions</li>
                                <li>Indigenous spices and medicinal plants</li>
                                <li>Traditional vegetable varieties adapted to local conditions</li>
                                <li>Ancient grain types cultivated for millennia</li>
                            </ul>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Indigenous Crops</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Seasonal Experiences</h3>
                            <p>
                                Our agro-tourism activities vary by season, offering different experiences throughout the year:
                            </p>
                            <div className="seasons-grid">
                                <div className="season-item">
                                    <h4>Spring (March-May)</h4>
                                    <p>New planting season, festival preparations</p>
                                </div>
                                <div className="season-item">
                                    <h4>Summer (June-August)</h4>
                                    <p>Main cultivation period, irrigation activities</p>
                                </div>
                                <div className="season-item">
                                    <h4>Autumn (September-November)</h4>
                                    <p>Harvesting season, threshing and storage</p>
                                </div>
                                <div className="season-item">
                                    <h4>Winter (December-February)</h4>
                                    <p>Preparation for new cycle, soil maintenance</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Book Your Agro Experience</h3>
                            <p>
                                Whether you're interested in a day visit or an immersive multi-day farm stay, we can
                                create the perfect agro-tourism experience tailored to your interests.
                            </p>
                            <div className="cta-section">
                                <a href="/booking" className="cta-button">Plan Your Agro Tour</a>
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

export default AgroTourism;