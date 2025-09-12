// src/pages/Tours.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import toursBg from '../images/2147683139.jpg';

const imageData = [
    { id: 1, title: "Mountain View", url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb", desc: "Beautiful mountain landscape with clear sky" },
    { id: 2, title: "Ocean Sunset", url: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a", desc: "Stunning sunset over the ocean horizon" },
    { id: 3, title: "Forest Path", url: "https://images.unsplash.com/photo-1448375240586-882707db888b", desc: "Serene path through a dense green forest" },
    { id: 4, title: "City Lights", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df", desc: "City skyline at night with sparkling lights" },
    { id: 5, title: "Desert Landscape", url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35", desc: "Vast desert with sand dunes and clear sky" },
    { id: 6, title: "Winter Wonderland", url: "https://images.unsplash.com/photo-1418985991508-e47386d96a71", desc: "Snow-covered trees in a peaceful forest" },
    { id: 7, title: "Tropical Beach", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", desc: "White sandy beach with turquoise water" },
    { id: 8, title: "Northern Lights", url: "https://images.unsplash.com/photo-1519817650390-64a93db51149", desc: "Aurora borealis dancing in the night sky" }
];

function GridGallery() {
    return (
        <div className="grid-gallery">
            {imageData.map(item => (
                <div key={item.id} className="grid-item">
                    <img src={item.url} alt={item.title} className="grid-image" />
                    <div className="grid-title">{item.title}</div>
                </div>
            ))}
        </div>
    );
}

function Tours() {
    return (
        <div className="Tours-page">
            <main className="main-content">
                <Hero
                    title="TOURS"
                    subtitle="Experience the pearl of the Indian Ocean with the Naturalist"
                    backgroundImage={toursBg}
                />

                <GridGallery />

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