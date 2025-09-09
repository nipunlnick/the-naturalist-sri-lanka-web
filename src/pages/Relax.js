// src/pages/Relax.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import relaxBg from '../images/2147683139.jpg';

function Relax() {
    return (
        <div className="Relax-page">
            <main className="main-content">
                <Hero
                    title="RELAXING & READING BOOKS"
                    subtitle="Grab a book while you enjoy tasty local herbal drinks/pitch/porridge:"
                    backgroundImage={relaxBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Yala National Park is the second largest and the most visited National Park in Sri Lanka.
                                It has been divided into five zones. Yala Block I is famous for safari. Yala Block II it is
                                less visited after collapse of the civilization in 1888 and rarely visited place. It is
                                obviously more adventurous and relaxing than Block II. If you love reading, this one of the
                                most rich and quiet places on earth. Under the shade of a widely spread tree by the side of
                                a river is an ideal setting for a reader.
                            </p>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Nature Reading Spot</span>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Relax;