// src/components/Header.js
import { Link } from "react-router-dom";
import { useState } from "react";
import '../App.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="container">
                {/* <div className="header-brand">
                    <Link to="/" onClick={closeMenu}>Naturalist</Link>
                </div> */}

                <button
                    className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <nav className={isMenuOpen ? 'active' : ''}>
                    <ul>
                        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                        <li><Link to="/relax" onClick={closeMenu}>Relaxing & Reading Books</Link></li>
                        <li><Link to="/camping" onClick={closeMenu}>Camping</Link></li>
                        <li><Link to="/safari" onClick={closeMenu}>Safari</Link></li>
                        <li><Link to="/tours" onClick={closeMenu}>Tours</Link></li>
                        <li><Link to="/foodstuff" onClick={closeMenu}>Foodstuff</Link></li>
                        <li><Link to="/why-naturalist" onClick={closeMenu}>Why Naturalist</Link></li>
                        <li><Link to="/gallery" onClick={closeMenu}>Gallery</Link></li>
                        <li><Link to="/blog" onClick={closeMenu}>Blog</Link></li>
                        <li><Link to="/Rates" onClick={closeMenu}>Rates</Link></li>
                        <li><Link to="/contact" onClick={closeMenu}>Contact Us</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;