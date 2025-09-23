// src/pages/PhotoTours.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import photoTourBg from '../images/photoTour.png';

function PhotoTours() {
    return (
        <div className="PhotoTours-page">
            <main className="main-content">
                <Hero
                    title="PHOTO TOURS"
                    subtitle="Welcome you to the world of photography."
                    backgroundImage={photoTourBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                For our novice photographers to professional photographers, we offer photo tours. Fulfill your lifelong travel
                                adventure adding some of the nature’s wonderful creations into your album. A professional photographer
                                could be provided upon request.
                            </p>
                            <p>
                                Yala is in the South East of Sri Lanka, the history of which dates back to some 184,000+ years. The
                                community in the area is engaged in traditional industries such as pottery, herding cattle, fresh water and
                                sea water fishing. Most of the villagers practice ancient agricultural methods. Many areas in Yala are covered
                                with tropical dry zone scrub forest patch. Being a historical site of Buddhist origin, many archeological sites
                                and ruins are scattered around.
                            </p>
                            <p>
                                Yala is one of the best in the world to spot the leopard, sloth bear and it has given home for splendid wildlife.
                                Bundala National Park which is the habitat for 10,000 individual birds including over 200 migratory species is
                                in close proximity to Yala.
                            </p>
                            <p>
                                This great location provides you with an ideal opportunity for photography. Photographers have been
                                enchanted and attracted by its natural and cultural beauty.
                            </p>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default PhotoTours;