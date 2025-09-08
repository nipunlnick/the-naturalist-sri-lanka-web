// src/pages/Camping.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import campingBg from '../images/45.jpg';

function Camping() {
    return (
        <div className="Camping-page">
            <main className="main-content">
                <Hero
                    title="CAMPING"
                    subtitle="Experience the wilderness in comfort at our specially designed campsite"
                    backgroundImage={campingBg}
                />

                <div className="container">
                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                For our guests, we have two splendid canvas tents complete with en-suite bathrooms,
                                and a superb view of Sri Lankan dry semi-deciduous thickets.
                            </p>
                            <p>
                                The campsite is especially designed to maximize guest comfort. Your comfort is our top priority. We
                                incorporate time-tested local comforts to make you feel at home and at peace. The campsite is set on an
                                idyllic site which is home to friendly forest birds, pretty butterflies with scattered Sri Lankan wild flowers
                                paving paths to many wonders.
                            </p>
                            <p>
                                To maintain its rustic and natural environment, the camp is non-electrified.
                                However, it does have limited solar and battery power with a back-up generator. To deter wild animals, there
                                is a partial electrified fence along the boundary of the Naturalist Camp Site.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Camping Site View</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Accommodation Facilities</h3>
                            <ul>
                                <li>Well designed canvas tent</li>
                                <li>Private bath attached to tent</li>
                                <li>Comfy king size beds</li>
                                <li>Natural Granite floor</li>
                                <li>Dreamy Mosquito nets</li>
                                <li>Floor fan</li>
                                <li>12v current socket</li>
                                <li>En-suite bathroom with flush toilets and shower</li>
                                <li>Personal sanitary needs</li>
                            </ul>
                        </div>

                        <div className="text-content">
                            <h3>Living</h3>
                            <ul>
                                <li>Laundry / Dry Cleaning</li>
                                <li>Daily Housekeeping</li>
                                <li>Postal Facility</li>
                                <li>Library</li>
                                <li>High-speed Internet USB mobile broadband stick</li>
                            </ul>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Safety</h3>
                            <ul>
                                <li>Doctor on call</li>
                                <li>First aid</li>
                                <li>Lockable wooden cabinet</li>
                            </ul>
                        </div>
                        <div className="text-content">
                            <h3>Dining Experience</h3>
                            <ul>
                                <li>Under the star bonfire restaurant & bar for dinner</li>
                                <li>Outdoor bar</li>
                                <li>24 hrs coffee table</li>
                                <li>Room service</li>
                            </ul>
                        </div>

                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Transport & Payment Facility</h3>
                            <ul>
                                <li>Car rental facility</li>
                                <li>Luxury and super luxury 4WD Jeeps</li>
                            </ul>
                            <p className="note">
                                <strong>Note:</strong> No Wi-Fi - USB mobile broadband stick can be provided upon request for internet access.
                                Please consider that our tents can be different than the luxury tents in African continent.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Location</h3>
                            <p>
                                Our campsite is strategically located near Yala National Park, providing easy access to
                                wildlife safaris and natural attractions while offering a peaceful retreat in the wilderness.
                            </p>
                            <p className="contact-info">
                                Please ask your travel agent for more information:<br />
                                E: manager@tnsl.org<br />
                                T: +94 773 410 410
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Location Map</span>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Camping;