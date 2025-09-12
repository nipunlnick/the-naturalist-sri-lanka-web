// src/pages/BirdWatching.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

// import birdWatchingBg from '../images/2147683139.jpg';

function BirdWatching() {
    return (
        <div className="BirdWatching-page">
            <main className="main-content">
                <Hero
                    title="BIRD WATCHING"
                // subtitle="Discover the incredible diversity of Sri Lanka's avifauna"
                // backgroundImage={birdWatchingBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                An incredible opportunity to visit two national parks and cover
                                40% of Sri Lanka’s avifauna examining bird’s inspiring
                                behaviors.
                            </p>
                        </div>

                    </div>

                    <div className="content-section">
                        <div className="cta-section">
                            <a href="/birds-checklist" className="cta-button">Bird Watching Checklist</a>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default BirdWatching;