// src/pages/HistoricalTravelers.js
import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import historicalTravelersBg from '../images/HistoricalTravelers.png';

function HistoricalTravelers() {
    const navigate = useNavigate();

    return (
        <div className="HistoricalTravelers-page">
            <main className="main-content">
                <Hero
                    title="Historical Travelers"
                    subtitle=" "
                    backgroundImage={historicalTravelersBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Explore our blog for insightful articles written by historic travellers from all over
                                the world!
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <button
                            className="back-button"
                            onClick={() => navigate('/blog')}
                        >
                            Blog
                        </button>
                    </div>

                    <CommentForm />
                </div>
            </main >
        </div >
    );
}

export default HistoricalTravelers;