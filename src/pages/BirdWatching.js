// src/pages/BirdWatching.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import birdWatchingBg from '../images/2147683139.jpg';

function BirdWatching() {
    return (
        <div className="BirdWatching-page">
            <main className="main-content">
                <Hero
                    title="BIRD WATCHING"
                    subtitle="Discover the incredible diversity of Sri Lanka's avifauna"
                    backgroundImage={birdWatchingBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Experience an incredible opportunity to visit two national parks and observe
                                40% of Sri Lanka's avifauna while examining birds' inspiring behaviors in their
                                natural habitats.
                            </p>
                            <p>
                                Sri Lanka is a paradise for bird watchers, with over 400 species of birds,
                                including 33 endemic species found nowhere else in the world. Our guided
                                bird watching tours offer unparalleled access to diverse ecosystems and
                                expert knowledge to help you spot and identify these magnificent creatures.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Bird Watching Experience</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>What to Expect</h3>
                            <ul>
                                <li>Guided tours through diverse habitats including forests, wetlands, and national parks</li>
                                <li>Opportunity to spot endemic species like the Sri Lanka Grey Hornbill and Ceylon Junglefowl</li>
                                <li>Expert guides with extensive knowledge of local avifauna</li>
                                <li>Photography opportunities of rare and beautiful bird species</li>
                                <li>Comfortable transportation between birding locations</li>
                                <li>Binoculars and field guides provided</li>
                            </ul>
                        </div>

                        <div className="text-content">
                            <h3>Best Time for Bird Watching</h3>
                            <p>
                                The optimal time for bird watching in Sri Lanka is during the migratory season
                                from November to April, when many northern migratory species join the resident
                                birds. However, bird watching is rewarding year-round, with different species
                                active in various seasons.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Popular Birding Locations</h3>
                            <div className="location-grid">
                                <div className="location-item">
                                    <h4>Yala National Park</h4>
                                    <p>Home to over 200 bird species including raptors, water birds, and forest species</p>
                                </div>
                                <div className="location-item">
                                    <h4>Bundala National Park</h4>
                                    <p>Ramsar wetland site famous for migratory waterfowl and wading birds</p>
                                </div>
                                <div className="location-item">
                                    <h4>Sinharaja Forest Reserve</h4>
                                    <p>UNESCO World Heritage Site with high concentration of endemic species</p>
                                </div>
                                <div className="location-item">
                                    <h4>Horton Plains</h4>
                                    <p>High-altitude grassland habitat with unique montane bird species</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Tour Packages</h3>
                            <p>
                                We offer various bird watching packages ranging from half-day excursions to
                                multi-day expeditions. Whether you're a casual observer or a serious birder,
                                we have experiences tailored to your interest level and schedule.
                            </p>
                            <div className="cta-section">
                                <a href="/contact" className="cta-button">Contact Us for Bird Watching Tours</a>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default BirdWatching;