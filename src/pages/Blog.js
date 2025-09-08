// src/pages/Blog.js
import '../App.css';
import CommentForm from '../components/CommentForm';

function Blog() {
    return (
        <div className="Blog-page">
            <main className="main-content">
                <div className="container">
                    <div className="hero-section">
                        <h1>TNSL BLOG</h1>
                        <p className="subtitle">
                            Stories and insights from the Pearl of the Indian Ocean
                        </p>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Featured Articles</h3>
                            <p>
                                Explore our collection of stories and experiences from across Sri Lanka,
                                sharing the beauty, culture, and wildlife that make this island so special.
                            </p>
                        </div>
                    </div>

                    <div className="blog-grid">
                        <div className="blog-card">
                            <div className="blog-image">
                                <div className="image-placeholder">
                                    <div className="image-content">
                                        <span>Coastal Beauty</span>
                                    </div>
                                </div>
                            </div>
                            <div className="blog-content">
                                <h4>THE PEARL OF THE INDIAN OCEAN</h4>
                                <p>
                                    Discover why Sri Lanka has earned this beautiful nickname through its
                                    stunning beaches, rich marine life, and coastal culture that has captivated
                                    travelers for centuries.
                                </p>
                                <a href="#read-more" className="read-more">Read More →</a>
                            </div>
                        </div>

                        <div className="blog-card">
                            <div className="blog-image">
                                <div className="image-placeholder">
                                    <div className="image-content">
                                        <span>Hill Country</span>
                                    </div>
                                </div>
                            </div>
                            <div className="blog-content">
                                <h4>KINGDOM AMONG THE HILLS</h4>
                                <p>
                                    Journey through the misty highlands of Sri Lanka, exploring ancient kingdoms,
                                    tea plantations, and the unique culture that thrives in the island's elevated heart.
                                </p>
                                <a href="#read-more" className="read-more">Read More →</a>
                            </div>
                        </div>

                        <div className="blog-card">
                            <div className="blog-image">
                                <div className="image-placeholder">
                                    <div className="image-content">
                                        <span>Sacred Sites</span>
                                    </div>
                                </div>
                            </div>
                            <div className="blog-content">
                                <h4>THE SACRED SUMMIT</h4>
                                <p>
                                    Explore Sri Lanka's spiritual heritage through its sacred mountains and
                                    pilgrimage sites that have drawn devotees and seekers for thousands of years.
                                </p>
                                <a href="#read-more" className="read-more">Read More →</a>
                            </div>
                        </div>

                        <div className="blog-card">
                            <div className="blog-image">
                                <div className="image-placeholder">
                                    <div className="image-content">
                                        <span>Horton Plains</span>
                                    </div>
                                </div>
                            </div>
                            <div className="blog-content">
                                <h4>LORD HORTON</h4>
                                <p>
                                    Venture into the unique ecosystem of Horton Plains National Park, home to
                                    World's End cliff and diverse flora and fauna found nowhere else on earth.
                                </p>
                                <a href="#read-more" className="read-more">Read More →</a>
                            </div>
                        </div>

                        <div className="blog-card">
                            <div className="blog-image">
                                <div className="image-placeholder">
                                    <div className="image-content">
                                        <span>Wildlife</span>
                                    </div>
                                </div>
                            </div>
                            <div className="blog-content">
                                <h4>THE LEOPARD AT TOPAWEWA</h4>
                                <p>
                                    Witness the majestic Sri Lankan leopard in its natural habitat and learn about
                                    conservation efforts to protect this magnificent predator and its ecosystem.
                                </p>
                                <a href="#read-more" className="read-more">Read More →</a>
                            </div>
                        </div>

                        <div className="blog-card">
                            <div className="blog-image">
                                <div className="image-placeholder">
                                    <div className="image-content">
                                        <span>Natural Wonders</span>
                                    </div>
                                </div>
                            </div>
                            <div className="blog-content">
                                <h4>DUSKY ARCH OF HEAVEN</h4>
                                <p>
                                    Experience the breathtaking sunsets and night skies of Sri Lanka, where the
                                    tropical atmosphere creates spectacular displays of color and light.
                                </p>
                                <a href="#read-more" className="read-more">Read More →</a>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Subscribe to Our Blog</h3>
                            <p>
                                Stay updated with our latest stories and insights from Sri Lanka.
                                Join our community of travelers and nature enthusiasts.
                            </p>
                            <div className="subscribe-form">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="email-input"
                                />
                                <button className="submit-btn">Subscribe</button>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Blog;