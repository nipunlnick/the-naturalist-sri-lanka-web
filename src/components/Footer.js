// src/components/Footer.js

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
                            <span>Booking.com</span>
                            <span>agoda.com</span>
                            <span>TripAdvisor.com</span>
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