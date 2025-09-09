// src/pages/NightSafari.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import nightSafariBg from '../images/2147683139.jpg';

function NightSafari() {
    return (
        <div className="NightSafari-page">
            <main className="main-content">
                <Hero
                    title="NIGHT SAFARI"
                    subtitle="Discover the mysterious world of nocturnal wildlife in Yala National Park"
                    backgroundImage={nightSafariBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Experience the thrill of exploring Yala National Park after dark, when the wilderness
                                comes alive with nocturnal creatures and the atmosphere transforms into a completely
                                different world. Our guided night safaris offer a unique opportunity to witness
                                wildlife behaviors rarely seen during daylight hours.
                            </p>
                            <p>
                                With specialized equipment and expert guides, you'll discover the hidden activities
                                of leopards, elephants, and countless other species that become active as the sun sets.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Night Safari Adventure</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>What Makes Night Safari Special</h3>
                            <ul>
                                <li>Exclusive access to Yala National Park during nocturnal hours</li>
                                <li>Opportunity to spot elusive predators like leopards on the hunt</li>
                                <li>Witness unique behaviors of nocturnal species</li>
                                <li>Experience the jungle sounds and atmosphere under starlight</li>
                                <li>Professional guides with specialized night vision equipment</li>
                                <li>Small group sizes for intimate wildlife encounters</li>
                            </ul>
                        </div>

                        <div className="text-content">
                            <h3>Featured Wildlife Sightings</h3>
                            <div className="wildlife-grid">
                                <div className="wildlife-item">
                                    <h4>Leopards</h4>
                                    <p>Most active during dawn and dusk, with increased hunting activity at night</p>
                                </div>
                                <div className="wildlife-item">
                                    <h4>Sloth Bears</h4>
                                    <p>Nocturnal foraging behavior makes night safaris ideal for sightings</p>
                                </div>
                                <div className="wildlife-item">
                                    <h4>Civets & Mongoose</h4>
                                    <p>Small carnivores that are primarily active after dark</p>
                                </div>
                                <div className="wildlife-item">
                                    <h4>Owls & Nightjars</h4>
                                    <p>Nocturnal birds that become active as darkness falls</p>
                                </div>
                                <div className="wildlife-item">
                                    <h4>Elephants</h4>
                                    <p>Often more active during cooler night hours</p>
                                </div>
                                <div className="wildlife-item">
                                    <h4>Reptiles & Amphibians</h4>
                                    <p>Many species emerge only at night to hunt and mate</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Safari Details</h3>
                            <div className="safari-info">
                                <div className="info-item">
                                    <h4>Duration</h4>
                                    <p>3-4 hours (typically 6:00 PM - 10:00 PM)</p>
                                </div>
                                <div className="info-item">
                                    <h4>Group Size</h4>
                                    <p>Maximum 6 guests per vehicle for optimal viewing</p>
                                </div>
                                <div className="info-item">
                                    <h4>Equipment</h4>
                                    <p>Specialized spotlights and night vision equipment provided</p>
                                </div>
                                <div className="info-item">
                                    <h4>Guides</h4>
                                    <p>Expert naturalists with extensive night safari experience</p>
                                </div>
                                <div className="info-item">
                                    <h4>Safety</h4>
                                    <p>Comprehensive safety briefing and protocols in place</p>
                                </div>
                                <div className="info-item">
                                    <h4>Booking</h4>
                                    <p>Advanced reservation required due to limited permits</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>What to Bring</h3>
                            <ul>
                                <li>Warm clothing (temperatures can drop significantly at night)</li>
                                <li>Binoculars (though some will be provided)</li>
                                <li>Camera with night photography capabilities</li>
                                <li>Insect repellent</li>
                                <li>Water bottle</li>
                            </ul>
                        </div>

                        <div className="text-content">
                            <h3>Pricing & Packages</h3>
                            <p>
                                Night safari experiences start at $85 per person, including park fees,
                                expert guide, equipment, and refreshments. Private safari options available.
                            </p>
                            <div className="cta-section">
                                <a href="/booking" className="cta-button">Book Night Safari Experience</a>
                                <p className="booking-note">
                                    Also available through our partners: <strong>Booking.com</strong>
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

export default NightSafari;