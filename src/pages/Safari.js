// src/pages/Safari.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import safariBg from '../images/42937.jpg';

function Safari() {
    return (
        <div className="Safari-page">
            <main className="main-content">
                <Hero
                    title="SAFARIS"
                    subtitle="Experience the wild beauty of Sri Lanka through our curated safari adventures"
                    backgroundImage={safariBg}
                />

                <div className="container">
                    <div className="content-section">
                        <div className="text-content">
                            <h3>Major Activities</h3>
                            <p>
                                Explore the diverse wildlife and natural wonders of Sri Lanka's national parks
                                through our expertly guided safari experiences.
                            </p>
                            <div className="image-placeholder">
                                <div className="image-content">
                                    <span>Safari Adventure</span>
                                </div>
                            </div>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Wildlife Photography</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Other Activities</h3>
                            <h4>Canoeing for Wild Flowers & Situlpawwa Religious Tour</h4>
                            <p>
                                The water reserves in the neighbourhood of the camp are venues for colourful aquatic flowers.
                                Plucking these flowers onboard a canoe and selling them in front of ancient Buddhist Temples
                                is a means of living for these villagers.
                            </p>
                            <p>
                                You can accompany them onboard a canoe on their journey in the water reserves and take part
                                in plucking flowers. The flowers thus plucked would be brought to Situlpawwa Temple for offering.
                                Situlpawwa rock temple with a history of over 2200 years is one of the significant Buddhist sites
                                inside the Yala National Park built in the 2nd century BC. When you are on top of the rock you
                                could see the entire national park and the Indian Ocean.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Canoeing Experience</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>For Kids</h3>
                            <h4>Pottery Making and Painting</h4>
                            <p>
                                Pottery is a traditional industry of the local community that they have been engaged in for centuries.
                                This is an art which some people do as a leisure time activity. These pots are made into different
                                shapes and painted colourfully.
                            </p>
                            <p>
                                These villagers are generous and take pride in teaching you their industry. Children would love
                                to join in shaping and painting the pots.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Pottery Workshop</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Booking Information</h3>
                            <p>
                                Book your safari adventure through our trusted partners:
                            </p>
                            <div className="booking-partners">
                                <span>Booking.com</span>
                                <span>agoda.com</span>
                            </div>
                            <p>
                                For special requests or custom packages, please contact us directly.
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Safari;