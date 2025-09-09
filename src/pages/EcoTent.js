// src/pages/EcoTent.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import ecoTentBg from '../images/2147683139.jpg';

function EcoTent() {
    return (
        <div className="EcoTent-page">
            <main className="main-content">
                <Hero
                    title="LUXURY ELITE ECO-TENT"
                    subtitle="Our most exclusive accommodation option, blending luxury with nature"
                    backgroundImage={ecoTentBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                With two luxury elite guest camps, the Naturalist is our most exclusive option,
                                providing our guests with exemplary service in an unparalleled natural setting.
                            </p>
                            <p>
                                The Luxury Elite Eco-Tent features a natural environment with rock boulders inside
                                the tent fitted with a comfy pillow-top queen mattress and a local quilt. Each morning,
                                you will wake to forest dew and fresh breeze. The tents are personalized and embellished
                                in Sri Lankan style and culture, offering a truly unique accommodation experience.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Luxury Eco-Tent Interior</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Tent Details & Features</h3>
                            <ul>
                                <li>Private bath has a spacious stall shower and a large window with a clear view of the Sri Lankan dry zone forest</li>
                                <li>Adjacent to the dining room for convenient access</li>
                                <li>Raised comfy queen sized bed with premium linens</li>
                                <li>Accommodates single, double, twin and triple configurations</li>
                                <li>Walk-in shower with natural stone finishes</li>
                                <li>En-suite bathrooms with flush toilets and showers</li>
                                <li>Natural rock formations integrated into tent design</li>
                                <li>Traditional Sri Lankan decor and craftsmanship</li>
                                <li>Eco-friendly amenities and sustainable practices</li>
                            </ul>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Tent Bathroom with Forest View</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Pricing</h3>
                            <p>
                                Our pricing is based on the exceptional experience provided and the superior service quality.
                                Rates are quoted per person per night and include accommodation, meals as specified, and VAT at 11%.
                            </p>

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
                                    <strong>Note:</strong> Rates exclude transfers, beverages, items of a personal nature,
                                    and gate entry fees which are subject to change. Special packages and seasonal rates may apply.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>What's Included</h3>
                            <div className="included-grid">
                                <div className="included-item">
                                    <h4>Luxury Accommodation</h4>
                                    <p>Spacious eco-tent with premium amenities and traditional Sri Lankan decor</p>
                                </div>
                                <div className="included-item">
                                    <h4>Gourmet Dining</h4>
                                    <p>Meals prepared with locally sourced ingredients (as per selected meal plan)</p>
                                </div>
                                <div className="included-item">
                                    <h4>Personalized Service</h4>
                                    <p>Dedicated staff attention and customized experiences</p>
                                </div>
                                <div className="included-item">
                                    <h4>Eco-Friendly Experience</h4>
                                    <p>Sustainable luxury with minimal environmental impact</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Booking Information</h3>
                            <p>
                                Experience the ultimate blend of luxury and nature in our exclusive Elite Eco-Tents.
                                Limited availability ensures an intimate and personalized experience for our guests.
                            </p>
                            <div className="cta-section">
                                <a href="/booking" className="cta-button">Book Your Luxury Eco-Tent</a>
                                <p className="booking-note">
                                    Also available through our partners: <strong>Booking.com</strong> and <strong>agoda.com</strong>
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