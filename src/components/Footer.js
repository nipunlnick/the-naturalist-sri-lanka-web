// src/components/Footer.js

import booking from '../images/booking-com-seeklogo.png';
import agoda from '../images/agoda-seeklogo.png';
import tripadvisor from '../images/TripAdvisor Logo SVG.svg';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>SEE LANKA THROUGH THE EYES OF HISTORICAL TRAVELERS</h3>
                        <p>Experience the rich history and natural beauty of Sri Lanka.</p>
                    </div>
                    {/* <div className="footer-section">
                        <h3>FOLLOW US</h3>
                        <div className="social-icons">
                            <span className="social-icon">F</span>
                            <span className="social-icon">T</span>
                            <span className="social-icon">I</span>
                        </div>
                    </div> */}
                    <div className="footer-section">
                        <h3>BOOK ONLINE</h3>
                        <div className="booking-partners">
                            <div className="booking-row">
                                <a href="https://www.booking.com" target="_blank" rel="noopener noreferrer">
                                    <img src={booking} alt="Booking.com" className="booking-logo" />
                                </a>
                                <a href="https://www.agoda.com" target="_blank" rel="noopener noreferrer">
                                    <img src={agoda} alt="Agoda" className="booking-logo" />
                                </a>
                                <a href="https://www.tripadvisor.com" target="_blank" rel="noopener noreferrer">
                                    <img src={tripadvisor} alt="TripAdvisor" className="booking-logo" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2025 The Naturalist Sri Lanka. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;