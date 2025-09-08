// src/pages/WhyNaturalist.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import naturalistBg from '../images/45.jpg';

function WhyNaturalist() {
    return (
        <div className="WhyNaturalist-page">
            <main className="main-content">
                <Hero
                    title="WHY NATURALIST"
                    subtitle="Committed to sustainable tourism and authentic Sri Lankan experiences"
                    backgroundImage={naturalistBg}
                />

                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                The Naturalist is a small eco-tourism business operated by local young personnel
                                who are passionate about sharing the authentic beauty of Sri Lanka. We are proud
                                to be part of The Sri Lanka Tourism Development Authority and strive to offer
                                unique tourism services and products that position Sri Lanka as a distinctive
                                destination globally.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Our Food Policy</h3>
                            <p>
                                We purchase locally grown food to support rural communities and farmers. Buying fresh,
                                local products is fundamental to our operational philosophy. Locally sourced food promotes
                                food diversity, conserves energy, and protects the environment by reducing transportation
                                needs and supporting sustainable agricultural practices.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Local Farming Support</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Our Tourism Policy</h3>
                            <p>
                                As a company, we have revolutionarily set sustainable tourism policies to ensure success
                                while prioritizing Sri Lankan sustainable development. We are committed to the effective
                                treatment of our people and encourage our team to cultivate healthy, responsible practices.
                            </p>
                            <p>
                                We have successfully developed numerous responsible tourism practices that go well above
                                the environmental protection requirements. We are registered through a variety of energy
                                conservation, food storage, and water management initiatives that use sustainable methods.
                                Our industry also promotes conservation standards among both tourist areas of the island
                                through a comprehensive conservation education program.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Sustainable Tourism</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Eco-Friendly Practices</h3>
                            <p>
                                We promote sustainable production and fair welfare practices throughout our operations.
                                Our company is built on partnership and performance excellence. We are investing in
                                innovative waste management systems that must be built into our office operations and
                                maintain strong oil-reduction measures.
                            </p>
                            <p>
                                All food values are organized and processed through traditional distribution methods,
                                mostly utilizing local grids to minimize our environmental footprint and support
                                community economies.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Eco-Friendly Initiatives</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Our Vision</h3>
                            <p>
                                "See Sri Lanka Through the Eyes of Natural Travelers" - Our vision is to provide
                                authentic experiences that connect visitors with the true essence of Sri Lanka,
                                its people, and its natural wonders while maintaining the highest standards of
                                environmental responsibility and community support.
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default WhyNaturalist;