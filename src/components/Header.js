// src/components/Header.js

import { Link } from "react-router-dom";
import '../App.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container">
                <h1>TNSL</h1>
                <nav>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/relax">Relaxing & Reading Books</Link></li>
                        <li><Link to="/camping">Camping</Link></li>
                        <li><Link to="/safari">Safari</Link></li>
                        <li><Link to="/tours">Tours</Link></li>
                        <li><Link to="/foodstuff">Foodstuff</Link></li>
                        <li><Link to="/why">Why Naturalist</Link></li>
                        <li><Link to="/gallery">Gallery</Link></li>
                        <li><Link to="/Rates">Rates</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;