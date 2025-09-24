// src/pages/About.js

import '../App.css';
import Hero from '../components/Hero';

import aboutBg from '../images/CampingInYala.png';

function About() {
    return (
        <div className="About-page">
            <main className="main-content">
                <Hero
                    title="ABOUT US"
                    subtitle="Learn more about our mission and the experiences we offer."
                    backgroundImage={aboutBg}
                />

                <div className="container">

                </div>
            </main>
        </div>
    );
}

export default About;