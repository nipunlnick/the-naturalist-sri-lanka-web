// src/pages/Tours.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import toursBg from '../images/2147683139.jpg';

function Tours() {
    return (
        <div className="Tours-page">
            <main className="main-content">
                <Hero
                    title="TOURS"
                    subtitle="Experience the pearl of the Indian Ocean with the Naturalist"
                    backgroundImage={toursBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Custom Tour Options</h3>
                            <p>
                                We offer customized tours tailored to your interests. Whether you're looking for adventure,
                                relaxation, cultural immersion, or wildlife experiences, we can create the perfect itinerary for you.
                            </p>
                            <p className="contact-info">
                                For tour bookings and inquiries:<br />
                                E: manager@tnsl.org<br />
                                T: +94 773 410 410
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Tours;