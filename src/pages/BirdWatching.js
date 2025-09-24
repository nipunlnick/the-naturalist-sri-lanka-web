// src/pages/BirdWatching.js
import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import birdWatchingBg from '../images/nightJar.png';

function BirdWatching() {
    const navigate = useNavigate();

    return (
        <div className="BirdWatching-page">
            <main className="main-content">
                <Hero
                    title="BIRD WATCHING"
                    subtitle=" "
                    backgroundImage={birdWatchingBg}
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
                        <button
                            className="back-button"
                            onClick={() => navigate('/birds-checklist')}
                        >
                            Bird Watching Checklist
                        </button>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default BirdWatching;