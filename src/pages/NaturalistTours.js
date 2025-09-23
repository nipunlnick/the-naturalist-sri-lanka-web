// src/pages/AgroTourism.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import agroTourismBg from '../images/agroTourism.png';

function AgroTourism() {
    return (
        <div className="AgroTourism-page">
            <main className="main-content">
                <Hero
                    title="AGRO TOURISM"
                    subtitle="Don’t miss farming, local gastronomy, and the customs peculiar to the island."
                    backgroundImage={agroTourismBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Don’t miss farming, local gastronomy, and the customs peculiar to the island. Agriculture on Sri Lankan land
                                dates back to more than 28,000 years. The famous King Mahasammatha Manu (28,000 years BC) was a
                                farmer. Stemming from that time agricultural practices in the island is fascinating. Especially you will
                                encounter some indigenous varieties of tropical seeds and plants endemic to the country.
                            </p>
                            <p>
                                Engaging with year-long traditional farming activities is a lot of fun. Ever thought to spend the night in the
                                open air, under the starry nights on a farm?
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default AgroTourism;