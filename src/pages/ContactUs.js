// src/pages/ContactUs.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import contactBg from '../images/CampingInYala.png';
import campLocation from '../images/location.png';

function ContactUs() {
    return (
        <div className="ContactUs-page">
            <main className="main-content">
                <Hero
                    title="Contact Us"
                    subtitle="Experience the wilderness in comfort at our specially designed campsite"
                    backgroundImage={contactBg}
                />

                <div className="container">
                    <div className="content-section">
                        <div className="text-content">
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

                        <div className="image-content">
                            <img
                                src={campLocation}
                                alt="Camp Location"
                                className="page-image"
                            />
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default ContactUs;