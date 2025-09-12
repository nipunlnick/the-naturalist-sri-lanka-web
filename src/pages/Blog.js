// src/pages/About.js

import '../App.css';
import { useNavigate } from 'react-router-dom';

import ThePearlOfTheIndianOceanImg from '../images/ThePearlOfTheIndianOcean.png';
import KingdomAmongTheHillsImg from '../images/KingdomAmongTheHills.png';
import TheSacredSummitImg from '../images/TheSacredSummit.png';
import LordHortonImg from '../images/LordHorton.png';
import TheLeopardAtTopawewaImg from '../images/TheLeopardAtTopawewa.png';
import DuskyArchOfHeavenImg from '../images/DuskyArchOfHeaven.png';

const imageData = [
    { id: 1, title: 'The Pearl of the Indian Ocean', subtitle: 'FEBRUARY 14, 2016', src: ThePearlOfTheIndianOceanImg, link: '/blog/the-pearl-of-the-indian-ocean' },
    { id: 2, title: 'Kingdom Among the Hills', subtitle: 'JANUARY 28, 2016', src: KingdomAmongTheHillsImg, link: '/blog/kingdom-among-the-hills' },
    { id: 3, title: 'The Sacred Summit', subtitle: 'JANUARY 20, 2016', src: TheSacredSummitImg, link: '/blog/the-sacred-summit' },
    { id: 4, title: 'Lord Horton', subtitle: 'JANUARY 9, 2016', src: LordHortonImg, link: '/blog/lord-horton' },
    { id: 5, title: 'The Leopard at Topawewa', subtitle: 'JANUARY 9, 2016', src: TheLeopardAtTopawewaImg, link: '/blog/the-leopard-at-topawewa' },
    { id: 6, title: 'Dusky Arch of Heaven', subtitle: 'JANUARY 6, 2016', src: DuskyArchOfHeavenImg, link: '/blog/dusky-arch-of-heaven' },
]

function Blog() {
    const navigate = useNavigate();

    const handleImageClick = (link) => {
        navigate(link);
    };

    return (
        <div className="Blog-page">
            <main className="main-content">

                <div className="grid-gallery-container">
                    {imageData.map((image) => (
                        <div
                            key={image.id}
                            className="grid-gallery-item"
                            onClick={() => handleImageClick(image.link)}
                        >
                            <img src={image.src} alt={image.title} className="grid-gallery-image" />
                            <div className="grid-gallery-overlay">
                                <p className="grid-gallery-subtitle">{image.subtitle}</p>
                                <h2 className="grid-gallery-title">{image.title}</h2>
                            </div>
                        </div>
                    ))}
                </div>

            </main>
        </div>
    );
}

export default Blog;