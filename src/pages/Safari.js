// src/pages/Safari.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';
import { FaLeaf, FaBinoculars, FaCampground, FaLandmark, FaMoon, FaCamera, FaGlobeAsia } from 'react-icons/fa';

import safariBg from '../images/NaturalistTours.png';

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
                            <h3>Major Activities</h3>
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
                            <h3>Other Activities</h3>
                            <h4>Canoeing for Wild Flowers & Situlpawwa Religious Tour</h4>
                            <p>
                                The water reserves in the neighbourhood of the camp are
                                venues for colourful aquatic flowers. Plucking these flowers
                                onboard a canoe and selling them in front of ancient Buddhist
                                Temples is a means of living of these villagers. You can
                                accompany them onboard a canoe on their journey in the water
                                reserves and take part in plucking flowers.
                                The flowers thus
                                plucked would be brought to Sithulpawwa Temple for offering.
                                Sithulpawwa rock temple with a history of over 2200 years is
                                one of the significant Buddhist site inside the Yala National Park
                                built in the 2nd century BC. When you are on top of the rock you
                                could see the entire national park and the Indian ocean.
                            </p>
                        </div>

                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>For Kids</h3>
                            <h4>Pottery Making and Painting:</h4>
                            <p>
                                Pottery is a traditional industry of the local community that they
                                have been engaged in for centuries. This is an art which some
                                people do as a leisure time activity. These pots are made in to
                                different shapes and painted colorfully.
                                These villagers are generous and take pride in teaching you their industry. Children
                                would love to join in shaping and painting the pots.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>On Request</h3>
                            <p>
                                1. Scuba Diving
                            </p>
                            <p>
                                2. Wading at Bundala NP
                            </p>
                            <p>
                                3. Whales & Dolphin Watching - Mirissa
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