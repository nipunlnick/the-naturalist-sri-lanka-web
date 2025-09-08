// src/pages/Rates.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import ratesBg from '../images/45.jpg';

function Rates() {
    return (
        <div className="Rates-page">
            <main className="main-content">
                <Hero
                    title="RATES"
                    subtitle="Book our Yala Campsite and plan your Sri Lankan adventure with us"
                    backgroundImage={ratesBg}
                />

                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Book our Yala Campsite</h3>
                            <p>
                                Book Now: Instant Confirmation available through Agoda or use <strong>Booking.com</strong>
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>CAMP SITE RATES</h3>
                            <p>
                                Rates are quoted per person per night and are inclusive of accommodation,
                                three meals, and VAT at 11%. Rates exclude transfers, beverages, items of
                                a personal nature and gate entry fees which are subject to change.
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
                                            <td>BB</td>
                                            <td>USD 209</td>
                                            <td>USD 296</td>
                                            <td>USD 349</td>
                                        </tr>
                                        <tr>
                                            <td>HB</td>
                                            <td>USD 264</td>
                                            <td>USD 316</td>
                                            <td>USD 373</td>
                                        </tr>
                                        <tr>
                                            <td>FB</td>
                                            <td>USD 281</td>
                                            <td>USD 338</td>
                                            <td>USD 399</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div className="child-policy">
                                <h4>Child Policy:</h4>
                                <p>12 years and older considered as adults and are accommodated in their own rooms.</p>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Plan your next visit to Sri Lanka with us</h3>
                            <p>
                                Island wide culture, wildlife and adventures Travel & Tour packages available.
                            </p>
                            <p>
                                To Download the Naturalist 12 day tour brochure, <a href="#download" className="download-link">click here</a>.
                            </p>
                            <p>
                                Contact <a href="mailto:manager@tnsl.org">manager@tnsl.org</a> for custom designed tours and brochures.
                            </p>
                            <p className="tagline">
                                <strong>You design, we advise.</strong>
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Custom Tour Options</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section contact-info">
                        <div className="text-content">
                            <h3>Contact Information</h3>
                            <p>
                                Email: <a href="mailto:manager@tnsl.org">manager@tnsl.org</a><br />
                                Phone: +94 773 410 410
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Rates;