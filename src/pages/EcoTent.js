// src/pages/EcoTent.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

// import ecoTentBg from '../images/2147683139.jpg';

function EcoTent() {
    return (
        <div className="EcoTent-page">
            <main className="main-content">
                <Hero
                    title="LUXURY ELITE ECO-TENT"
                // subtitle="Our most exclusive accommodation option, blending luxury with nature"
                // backgroundImage={ecoTentBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Tent details & Prices</h3>
                            <p>
                                With two luxury elite guest camps, the Naturalist is our most exclusive option, providing our guests with
                                exemplary service.
                            </p>
                            <p>
                                The Luxury Elite Eco-Tent features a natural environment with rock boulders inside the tent fitted with a
                                comfy pillow-top queen mattress and a local quilt. Each morning, you will wake to forest dew and fresh
                                breeze. The tents are personalized and embellished in Sri Lankan style and culture.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Tent Details & Features</h3>
                            <ul>
                                <li>Private bath has a spacious stall shower and a large window with a clear view of the Sri Lankan dry zone forest</li>
                                <li>Adjacent to the dining room</li>
                                <li>Raised comfy queen sized bed</li>
                                <li>Accommodates single, double, twin and triple</li>
                                <li>Walk-in shower</li>
                                <li>En-suite bathrooms with flush toilets and showers</li>
                            </ul>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Prices</h3>

                            <div className="rates-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>Single</th>
                                            <th>Double</th>
                                            <th>Triple</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>BB (Bed & Breakfast)</td>
                                            <td>USD 309</td>
                                            <td>USD 396</td>
                                            <td>USD 449</td>
                                        </tr>
                                        <tr>
                                            <td>HB (Half Board)</td>
                                            <td>USD 364</td>
                                            <td>USD 416</td>
                                            <td>USD 473</td>
                                        </tr>
                                        <tr>
                                            <td>FB (Full Board)</td>
                                            <td>USD 381</td>
                                            <td>USD 438</td>
                                            <td>USD 499</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="price-note">
                                <p>
                                    <strong>Note:</strong> Our pricing is based on the experience provided and the service quality.
                                </p>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default EcoTent;