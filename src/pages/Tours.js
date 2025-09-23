// src/pages/Tours.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import toursBg from '../images/2147683139.jpg';
import toursOne from '../images/tour1.png'
import toursTwo from '../images/tour2.png'
import toursThree from '../images/tour3.png'
import toursFour from '../images/tour4.png'
import toursSix from '../images/tour6.png'


function Tours() {
    return (
        <div className="Tours-page">
            <main className="main-content">
                <Hero
                    title="TOURS"
                    subtitle=" "
                    backgroundImage={toursBg}
                />

                <div className="gap-2  ">

                    <div className="image-content">
                        <img
                            src={toursOne}
                            alt='toursOne'
                            className="page-image"
                        />
                    </div>
                    <div className="image-content">
                        <img
                            src={toursTwo}
                            alt='toursTwo'
                            className="page-image"
                        />
                    </div>
                    <div className="image-content">
                        <img
                            src={toursThree}
                            alt='toursThree'
                            className="page-image"
                        />
                    </div>
                    <div className="image-content">
                        <img
                            src={toursFour}
                            alt='toursFour'
                            className="page-image"
                        />
                    </div>
                    <div className="image-content">
                        <img
                            src={toursSix}
                            alt='toursSix'
                            className="page-image"
                        />
                    </div>
                    <div className="image-content">
                        <img
                            src={toursOne}
                            className="page-image"
                        />
                    </div>
                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Tours;