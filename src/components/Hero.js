// src/components/Hero.js

import React from 'react';
import '../App.css';

function Hero({ title, subtitle, backgroundImage }) {
    const heroStyle = backgroundImage
        ? { backgroundImage: `url(${backgroundImage})` }
        : {};

    return (
        <section className="hero" style={heroStyle}>
            <div className="hero-overlay">
                <div className="hero-container">
                    <h1>{title}</h1>
                    {subtitle && <p className="subtitle">{subtitle}</p>}
                </div>
            </div>
        </section>
    );
}

export default Hero;