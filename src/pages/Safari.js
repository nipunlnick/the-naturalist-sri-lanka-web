// src/pages/Safari.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';
import { FaLeaf, FaBinoculars, FaCampground, FaLandmark, FaMoon, FaCamera, FaGlobeAsia } from 'react-icons/fa';

import safariBg from '../images/42937.jpg';

function Safari() {
    const safariActivities = [
        {
            title: "Agro Tourism",
            description: "Experience traditional farming and local gastronomy",
            icon: <FaLeaf />,
            path: "/agro-tourism"
        },
        {
            title: "Bird Watching",
            description: "Discover 40% of Sri Lanka's avifauna",
            icon: <FaBinoculars />,
            path: "/bird-watching"
        },
        {
            title: "Luxury Eco Tent",
            description: "Exclusive accommodation in nature",
            icon: <FaCampground />,
            path: "/luxury-eco-tent"
        },
        {
            title: "Local Culture Tours",
            description: "Immerse in authentic Sri Lankan traditions",
            icon: <FaLandmark />,
            path: "/local-culture-tours"
        },
        {
            title: "Night Safari",
            description: "Nocturnal wildlife experiences",
            icon: <FaMoon />,
            path: "/night-safari"
        },
        {
            title: "Photo Tours",
            description: "Professional photography experiences",
            icon: <FaCamera />,
            path: "/photo-tours"
        },
        {
            title: "Wild Sri Lanka Tour",
            description: "7-day comprehensive wildlife journey",
            icon: <FaGlobeAsia />,
            path: "/wild-sri-lanka-tour"
        }
    ];

    const handleCardClick = (path) => {
        window.location.href = path;
    };

    return (
        <div className="Safari-page">
            <main className="main-content">
                <Hero
                    title="SAFARI"
                    subtitle="Experience the wild beauty of Sri Lanka through our curated safari adventures"
                    backgroundImage={safariBg}
                />

                <div className="container">
                    <div className="content-section">
                        <div className="text-content">
                            <h3>Explore Our Safari Experiences</h3>
                            <p>
                                Discover a wide range of specialized safari activities and tours designed to
                                provide unique wildlife and cultural experiences in Sri Lanka's wilderness.
                            </p>
                        </div>
                    </div>

                    <div className="safari-activities-grid">
                        {safariActivities.map((activity, index) => (
                            <div
                                key={index}
                                className="safari-activity-card"
                                onClick={() => handleCardClick(activity.path)}
                            >
                                <div className="activity-icon">
                                    {activity.icon}
                                </div>
                                <h4>{activity.title}</h4>
                                <p>{activity.description}</p>
                                <div className="learn-more">Learn More →</div>
                            </div>
                        ))}
                    </div>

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