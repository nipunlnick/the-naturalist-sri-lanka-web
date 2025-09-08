// src/pages/Foodstuff.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import foodstuffBg from '../images/45.jpg';

function Foodstuff() {
    return (
        <div className="Foodstuff-page">
            <main className="main-content">
                <Hero
                    title="FOODSTUFF"
                    subtitle="Experience authentic local cuisine and unique dining experiences"
                    backgroundImage={foodstuffBg}
                />

                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Local Culinary Experience of Sri Lanka</h3>
                            <p>
                                Experience local, appetizing activities; taste of local cuisine made in the Naturalist camps
                                by traditional chefs. Locally sourced seasoned food is pure, fresh, nutrient-rich, and nutritionally
                                balanced. Local foods promote food diversity, conserve energy and protect the environment.
                            </p>
                            <p>
                                Local foods support local communities in the area with many social, psychological and other
                                benefits for human development. Our local chefs and kitchen staff use fresh food and local
                                products to prepare meals for you every day.
                            </p>
                            <p>
                                We have custom menus made according to traditional local food and seasonality to provide a
                                unique cultural experience. However, we also offer some Western options for guests who
                                prefer familiar meals.
                            </p>

                            <div className="important-note">
                                <p>
                                    <strong>Please let us know what type of food experience you are expecting, so we could provide you a greater service.</strong>
                                    Also, please let us know if you/your party has any dietary restrictions or allergies.
                                    As a green company, we do not provide printed menu cards!
                                </p>
                            </div>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Local Cuisine</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Buying Local: We support local business and conserve environment</h3>
                            <p>
                                We are committed to supporting local communities and sustainable practices through
                                our food sourcing and preparation methods.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Float and Dine Experience</h3>
                            <p>
                                The ancient monsoon lake system in the area is an integral part of ecosystem. This being dry zone,
                                the number of water reserves is limited. Wild animals frequently visit at night in search of water.
                            </p>
                            <p>
                                A cave used by lake fishermen, converted into a dining space lets you have an unforgettable
                                experience of a grand dinner amidst candle light. As you arrive under the dark of a starlit sky,
                                the nightscape will surround throughout your dinner. We will accompany you to the dining area
                                on board a scenic route.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Cave Dining Experience</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Executive Tree Top Dining</h3>
                            <p>
                                The free-spirited nature of childhood was our inspiration for the Tree Top dining. That dream to
                                climb high up into a leafy canopy and find shelter amidst a simple wooden construction where
                                imagination soared and dreams were born.
                            </p>
                            <p>
                                Our Tree Top dining brings you to take fine dining to new heights in comfort. We gently lift you
                                high up into the tropical foliage of the forest canopy, offering panoramic views across the forest
                                landscape of Yala National Park and cultivation by local farmers as you enjoy gourmet delights
                                and your chosen dinner, delivered by your personal server.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Tree Top Dining</span>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Foodstuff;