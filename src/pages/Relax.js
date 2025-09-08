// src/pages/Relax.js

import '../App.css';
import CommentForm from '../components/CommentForm';

function Relax() {
    return (
        <div className="Relax-page">
            <main className="main-content">
                <div className="container">
                    <div className="hero-section">
                        <h1>RELAXING & READING BOOKS</h1>
                        <p className="subtitle">
                            Grab a book while you enjoy tasty local herbal drinks/pitch/porridge:
                            Yala Sefari – Block II (Relaxing & Reading Books)
                        </p>
                    </div>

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