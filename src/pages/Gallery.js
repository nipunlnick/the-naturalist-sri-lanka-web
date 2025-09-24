// src/pages/Gallery.js

import '../App.css';

import agroTourismBg from '../images/agroTourism.png';
import ThePearlOfTheIndianOceanImg from '../images/ThePearlOfTheIndianOcean.png';
import KingdomAmongTheHillsImg from '../images/KingdomAmongTheHills.png';
import TheSacredSummitImg from '../images/TheSacredSummit.png';
import LordHortonImg from '../images/LordHorton.png';
import TheLeopardAtTopawewaImg from '../images/TheLeopardAtTopawewa.png';
import DuskyArchOfHeavenImg from '../images/DuskyArchOfHeaven.png';
import campingInYalaImg from '../images/CampingInYala.png';
import islandWideSafariImg from '../images/IslandWideSafari.png';
import naturalistToursImg from '../images/NaturalistTours.png';
import foodCultureExperienceImg from '../images/FoodCultureExperience.png';
import cultureHistoryHospitalityImg from '../images/CultureHistoryHospitality.png';
import villageLifeAgricultureImg from '../images/VillageLifeAgriculture.png';
import historicalTravelersImg from '../images/HistoricalTravelers.png';
import nightJar from '../images/nightJar.png';

function Gallery() {
    // Array of gallery images with titles
    const galleryImages = [
        { src: ThePearlOfTheIndianOceanImg, title: "The Pearl of the Indian Ocean" },
        { src: KingdomAmongTheHillsImg, title: "Kingdom Among The Hills" },
        { src: TheSacredSummitImg, title: "The Sacred Summit" },
        { src: LordHortonImg, title: "Lord Horton" },
        { src: TheLeopardAtTopawewaImg, title: "The Leopard at Topawewa" },
        { src: DuskyArchOfHeavenImg, title: "Dusky Arch of Heaven" },
        { src: agroTourismBg, title: "Agro Tourism" },
        { src: campingInYalaImg, title: "Camping in Yala" },
        { src: islandWideSafariImg, title: "Island Wide Safari" },
        { src: naturalistToursImg, title: "Naturalist Tours" },
        { src: foodCultureExperienceImg, title: "Food Culture Experience" },
        { src: cultureHistoryHospitalityImg, title: "Culture History Hospitality" },
        { src: villageLifeAgricultureImg, title: "Village Life Agriculture" },
        { src: historicalTravelersImg, title: "Historical Travelers" },
        { src: nightJar, title: "Night Jar" }
    ];

    return (
        <div className="Gallery-page">
            <main className="main-content">
                <div className="container">
                    <div className="gallery-grid">
                        {galleryImages.map((image, index) => (
                            <div key={index} className="gallery-item">
                                <img
                                    src={image.src}
                                    alt={image.title}
                                    className="gallery-image"
                                />
                                <div className="image-title">{image.title}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Gallery;