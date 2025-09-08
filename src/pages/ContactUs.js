// src/pages/ContactUs.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import contactBg from '../images/45.jpg';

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
                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default ContactUs;