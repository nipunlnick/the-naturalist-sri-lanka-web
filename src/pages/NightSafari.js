// src/pages/NightSafari.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import nightSafariBg from '../images/nightSafari.png';
import nightJar from '../images/nightJar.png';

function NightSafari() {
    const handleDownload = (filename) => {
        // Create a temporary link element
        const link = document.createElement('a');
        link.href = `/${filename}`; // This would point to your actual MP3 files
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="NightSafari-page">
            <main className="main-content">
                <Hero
                    title="NIGHT SAFARI"
                    subtitle="DExiting night life in Yala buffer zone:"
                    backgroundImage={nightSafariBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                This game drive starting from the hotel and drive close to Nimalawa Sanctuary (which is bordered to Yala
                                National Park) where route down trough Dry forest patch and edge of some rainy filled water holes. These
                                water holes extremely support to the dry zone eco system and most of terrestrial mammals are using this for
                                watering during the night. Elephants, Black Nape Hare and some Civet Cats are not rare to find nearby this
                                water holes. The chances are there to spot Leopard occasionally on this drive way.
                            </p>
                            <p>
                                Atulla Lagoon is one of the largest aquatic habitats close to Yala National Park and it is best place to spot the
                                crocodiles during the night. It is easy to spot small mammals who come up for water in the open flatland
                                around the lagoon. Spotted dears, Sambar Deer, Wild Boar, are common and it is good spotting place for
                                Indian Nightjar and the Jordon’s Nightjar.
                            </p>
                            <p>
                                The bat tracking is another activity to enhance the guest experience in night safari. The Bat Detector is giving
                                a pathway to identify the bat species around us by using their sonar contacts. Stargazing over the Attulla
                                Lagoon with nocturnal calls filling the evening is quite an experience.
                            </p>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="Highlights-content">
                            <h3>Highlights</h3>
                            <ol>
                                <li>Nightjar</li>
                                <li>Collard scops-owl and other owls</li>
                                <li>Spotted Deer</li>
                                <li>Wild Boar</li>
                                <li>Black-Napes Hare</li>
                                <li>Civet cat</li>
                                <li>Elephants</li>
                                <li>Bats</li>
                                <li>10+ amphibian species</li>
                                <li>Rarely live snakes searching prey</li>
                            </ol>
                        </div>

                        <div className="image-content">
                            <img
                                src={nightJar}
                                alt="Jordon’s Nightjar"
                                className="page-image"
                            />
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Nocturnal Bird Calls</h3>
                            <p>Download these authentic recordings of nocturnal birds you might encounter during the night safari:</p>

                            <div className="audio-downloads">
                                <div className="audio-item">
                                    <h4>Nightjar Call</h4>
                                    <p>Listen to the distinctive churring sound of the Nightjar</p>
                                    <button
                                        className="download-btn"
                                        onClick={() => handleDownload('nightjar-call.mp3')}
                                    >
                                        Download MP3
                                    </button>
                                </div>

                                <div className="audio-item">
                                    <h4>Brown Fish Owl Call</h4>
                                    <p>Hear the deep, resonant call of the Brown Fish Owl</p>
                                    <button
                                        className="download-btn"
                                        onClick={() => handleDownload('brown-fish-owl-call.mp3')}
                                    >
                                        Download MP3
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main >
        </div >
    );
}

export default NightSafari;