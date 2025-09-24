// src/pages/LocalCulture.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import localCultureBg from '../images/CultureHistoryHospitality.png';

function LocalCulture() {
    return (
        <div className="LocalCulture-page">
            <main className="main-content">
                <Hero
                    title="LOCAL CULTURE TOURS"
                    subtitle=" "
                    backgroundImage={localCultureBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Customized culture tours by the Naturalist, leading specialists in
                                cultural holidays, will create a thoroughly enjoyable and
                                memorable travel program designed specifically for your group.
                            </p>
                        </div>

                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default LocalCulture;