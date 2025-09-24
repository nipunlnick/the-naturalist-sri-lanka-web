// src/pages/VillageLifeAgriculture.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import villageLifeAgricultureBg from '../images/VillageLifeAgriculture.png';

function VillageLifeAgriculture() {
    return (
        <div className="VillageLifeAgriculture-page">
            <main className="main-content">
                <Hero
                    title="VILLAGE LIFE AGRICULTURE"
                    subtitle=" "
                    backgroundImage={villageLifeAgricultureBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p><i>
                                Thrilling Evening in a Local Fishing Village & Overnight Fishing
                            </i></p>
                            <h3>Indian Ocean Fishing:</h3>
                            <p>
                                “Wadiya” a shed made of woven dry coconut leaves that shelters
                                local fishermen is on the beach in the vicinity of the camp. It is a
                                shed and a caffe for fisherman who sail in the evening and come
                                back early in the morning. If you are someone interested in
                                adventures, you could experience our “Overnight Fishing Tour “.
                                We will take you to the “Wadiya” where you will have an early
                                dinner and join the experience fishermen on their journey to
                                sea.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Lake Fishing:</h3>
                            <p>
                                The surrounding area comprises of a number of man-made lake
                                ecosystems, the history of which dates back to some 3000+
                                years. They boast the great ancient irrigation system of Sinhale
                                (today Sri Lanka). A fishing tour in one of these lakes of your
                                choice will be a thrilling experience while you are on holiday. We
                                would provide you with equipment used by local fishermen and
                                got on a canoe over a period of two hours either in the morning
                                or afternoon. The “catch “you will bring to the camp would be
                                prepared at your choice or the local way with spices and of
                                course you will join us in preparing your own “catch”.
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default VillageLifeAgriculture;