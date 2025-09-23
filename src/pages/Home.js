// src/pages/About.js

import '../App.css';
import { useNavigate } from 'react-router-dom';

import campingInYalaImg from '../images/CampingInYala.png';
import islandWideSafariImg from '../images/IslandWideSafari.png';
import naturalistToursImg from '../images/NaturalistTours.png';
import foodCultureExperienceImg from '../images/FoodCultureExperience.png';
import cultureHistoryHospitalityImg from '../images/CultureHistoryHospitality.png';
import villageLifeAgricultureImg from '../images/VillageLifeAgriculture.png';
import historicalTravelersImg from '../images/HistoricalTravelers.png';

const imageData = [
    { id: 1, title: 'CAMPING IN YALA', subtitle: 'FEBRUARY 1, 2015', src: campingInYalaImg, link: '/camping' },
    { id: 2, title: 'ISLAND WIDE SAFARI', subtitle: 'FEBRUARY 1, 2015', src: islandWideSafariImg, link: '/classic-yala-safari' },
    { id: 3, title: 'NATURALIST TOURS', subtitle: 'FEBRUARY 1, 2015', src: naturalistToursImg, link: '/naturalist-tours' },
    { id: 4, title: 'FOOD CULTURE & EXPERIENCE', subtitle: 'FEBRUARY 1, 2015', src: foodCultureExperienceImg, link: '/foodstuff' },
    { id: 5, title: 'CULTURE, HISTORY & HOSPITALITY', subtitle: 'FEBRUARY 1, 2015', src: cultureHistoryHospitalityImg, link: '/culture-history-hospitality' },
    { id: 6, title: 'VILLAGE LIFE & AGRICULTURE', subtitle: 'FEBRUARY 1, 2015', src: villageLifeAgricultureImg, link: '/village-life-agriculture' },
    { id: 7, title: 'HISTORICAL TRAVELERS', subtitle: 'JANUARY 11, 2015', src: historicalTravelersImg, link: '/historical-travelers' },
]

function Home() {
    const navigate = useNavigate();

    const handleImageClick = (link) => {
        navigate(link);
    };

    return (
        <div className="Home-page">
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

export default Home;