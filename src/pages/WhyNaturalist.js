// src/pages/WhyNaturalist.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import naturalistBg from '../images/whyNaturalist.png';
import buyLocalImg from '../images/buyLocal.png';
import carbonImg from '../images/carbon.png';
import sustainImg from '../images/sustain.png';
import tnslLocalImg from '../images/tnslLocal.png';


function WhyNaturalist() {
    const navigate = useNavigate();

    return (
        <div className="WhyNaturalist-page">
            <main className="main-content">
                <Hero
                    title="WHY NATURALIST"
                    subtitle="Committed to sustainable tourism and authentic Sri Lankan experiences"
                    backgroundImage={naturalistBg}
                />

                <div className="container">

                    <div className="content-section">

                        <div className="image-why">
                            <img
                                src={tnslLocalImg}
                                alt="TNSL Locally Owned"
                                className="page-image"
                            />
                        </div>

                        <div className="text-content">
                            <p>
                                The Naturalist is a small local business startup initiated by a local young personnel who
                                loves wildlife and adventure. Our vision is to be part of The Sri Lanka Tourism
                                Development Authority (SLTDA) to achieve its goal to develop diverse, unique and quality
                                tourism services and products that would make Sri Lanka as a unique destination,
                                globally.
                            </p>
                        </div>
                    </div>

                    <h2>Food Policy</h2>
                    <div className="content-section">
                        <div className="image-why">
                            <img
                                src={buyLocalImg}
                                alt="buy Local Iamge"
                                className="page-image"
                            />
                        </div>
                        <div className="text-content">
                            <p>
                                We purchase locally grown food to support the local rural communities and farmers.
                                Buying local food provides a tasty, fresh and nutritious meal to our valued guests.
                                Especially, local foods promote food safety, conserve energy and protect the
                                environment.
                            </p>
                        </div>

                    </div>

                    <h2>Tourism Policy</h2>
                    <div className="content-section">
                        <div className="image-why">
                            <img
                                src={sustainImg}
                                alt="We Practise Sustainable Tourism"
                                className="page-image"
                            />
                        </div>
                        <div className="text-content">
                            <p>
                                As a company, the Naturalist demand the environmentally and socially just sustainable
                                tourism practice to conserve nature, pave the pathway for Sri Lanka’s sustainable
                                development, without sacrificing the ultimate pleasure of the guest. We encourage our
                                guests to be eco-friendly and socially responsible during their stay.The Naturalist has
                                successfully developed a number of responsible tourism practices with standards set well
                                above the environmental protection requirements of local regulations through a variety of
                                energy conservation, food storage and waste management techniques within our
                                campsite. The Naturalist also promotes conservation education among kids in rural areas
                                of the island through a conservation education program.
                            </p>
                        </div>

                    </div>

                    <h2>Eco-Friendly Practices</h2>
                    <div className="content-section">
                        <div className="image-why">
                            <img
                                src={carbonImg}
                                alt="Go Carbon Neutral"
                                className="page-image"
                            />
                        </div>
                        <div className="text-content">
                            <p>
                                We promote eco-tourism and low carbon practices in our campsite. Our campsite is a
                                plastic and polythene-free zone. We are putting our maximum effort be a zero waste
                                company.We plant trees in our land to offset our emissions and we go carbon neutral. All
                                food wastes are composted and waste water passes through a traditional plant-based
                                muddy plot.
                            </p>
                        </div>

                    </div>

                    <div className="content-section">
                        <button
                            className="back-button"
                            onClick={() => navigate('/vision')}
                        >
                            Read our vision in local language
                        </button>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default WhyNaturalist;