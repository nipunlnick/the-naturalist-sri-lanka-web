// src/pages/Foodstuff.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import foodstuffBg from '../images/FoodCultureExperience.png';

function Foodstuff() {
    return (
        <div className="Foodstuff-page">
            <main className="main-content">
                <Hero
                    title="FOODSTUFF"
                    subtitle=" "
                    backgroundImage={foodstuffBg}
                />

                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <h3>18+ Local spicy taste of Sri Lanka</h3>
                            <p>
                                Experience local, appetizing authentic taste of local cuisine made in the Naturalist camps by traditional
                                chefs. Locally grown seasonal food is pure, fresh, tastes better, and is nutritionally rich. Local foods promote
                                food safety, conserve energy and protect the environment.
                                Local foods support local communities in the
                                area with many other social, psychological and many other benefits for human development. Our local
                                chefs and kitchen staff use local food and farm products to prepare fresh meals for you every day. We have
                                custom menus made according to available local food and seasonality to provide a unique cultural
                                experience. However, we have some mediocre Western food as some guests demand such type of meals as
                                they reluctant to enjoy local food.
                            </p>
                            <p>
                                We have custom menus made according to available local food and seasonality to provide a unique cultural
                                experience. However, we have some mediocre Western food as some guests demand such type of meals as
                                they reluctant to enjoy local food.
                            </p>
                            <p>
                                Please let us know what type of food experience you are expecting, so we could provide you a
                                greater service. Also, please let us know if you/your party has any dietary restrictions or
                                allergies. As a green company, we do not provide printed menu cards!
                            </p>

                            <div className="important-note">
                                <p>
                                    <strong>Please let us know what type of food experience you are expecting, so we could provide you a greater service. </strong>
                                    Also, please let us know if you/your party has any dietary restrictions or allergies.
                                    As a green company, we do not provide printed menu cards!
                                </p>
                            </div>
                        </div>

                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Buying Local: We support local business and conserve environment</h3>
                            <p>
                                Coming Soon!
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Float and Dine Experience</h3>
                            <p>
                                The ancient man-made lake system in the area is an integral part of ecosystem. This being dry zone, the
                                number of water reserves is limited. Wild animals frequent lakes in the night in search of water. A canoe used
                                by lake fishermen, converted into a dining space lets you have an unforgettable experience of a grand dinner
                                amidst candle light.
                            </p>
                            <p>
                                As you dine under the stars of a cloudless sky, the nightjars will sing throughout your dinner. We will
                                accompany you to the dining area on board a canoe.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Executive Tree Top Dining</h3>
                            <p>
                                The free-spirited nature of childhood was our inspiration for the Treetop. That desire to climb high up into a
                                leafy canopy and find shelter amidst a simple wooden construction where imagination soared and dreams
                                were born.
                            </p>
                            <p>
                                Our Treetop Dining experience invites you to take fine dining to new heights in comfort. We gently hoist you
                                high up into the tropical foliage of Dry Evergreen forest canopy. Gaze out across the forest bordering the Yala
                                National Park and cultivations by local farmers as you savor gourmet delights and your chosen wines,
                                delivered by your personal waiter.
                            </p>
                        </div>

                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Foodstuff;