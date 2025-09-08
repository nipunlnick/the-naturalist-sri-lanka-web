// src/pages/About.js

import '../App.css';
import Hero from '../components/Hero';

import homeBg from '../images/45.jpg';

function Home() {
    return (
        <div className="Home-page">
            <main className="main-content">
                <Hero
                    title="Home"
                    subtitle="Learn more about our mission and the experiences we offer."
                    backgroundImage={homeBg}
                />

                <div className="container">

                </div>
            </main>
        </div>
    );
}

export default Home;