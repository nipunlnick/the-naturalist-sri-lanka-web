// src/pages/CultureHistoryHospitality.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import cultureHistoryHospitalityImg from '../images/CultureHistoryHospitality.png';

function CultureHistoryHospitality() {
    return (
        <div className="CultureHistoryHospitality-page">
            <main className="main-content">
                <Hero
                    title="CultureHistoryHospitality"
                    subtitle=" "
                    backgroundImage={cultureHistoryHospitalityImg}
                />
                <div className="container">

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default CultureHistoryHospitality;