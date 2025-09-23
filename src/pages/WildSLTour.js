// src/pages/WildSLTour.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import wildTourBg from '../images/WildSLTour.png';

function WildSLTour() {
    return (
        <div className="WildSLTour-page">
            <main className="main-content">
                <Hero
                    title="WILD SRI LANKA TOUR"
                    subtitle=" "
                    backgroundImage={wildTourBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Recommended to passionate nature lovers, our seven-days Wild Sri Lanka tour which covers Sri Lanka’s
                                ecosystems and most of fauna and flora accompanied with a highly experienced naturalist.
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default WildSLTour;