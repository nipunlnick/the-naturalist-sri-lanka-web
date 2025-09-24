// src/pages/ClassicYalaSafari.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import ClassicYalaSafariBg from '../images/IslandWideSafari.png';

function ClassicYalaSafari() {
    return (
        <div className="ClassicYalaSafari-page">
            <main className="main-content">
                <Hero
                    title="CLASSIC YALA SAFARI"
                    subtitle=" "
                    backgroundImage={ClassicYalaSafariBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                <strong><i>In addition to topnotch accommodation, we offer guests once in a lifetime experience: Yala
                                    Safari. Imagine, leopards, elephants right next to the Jeep, crocodiles, a lot of birds and so
                                    much more to see…and touch if you dare!</i></strong>
                            </p>
                            <p>
                                A one day safari with morning and evening visit to Yala National Park. A true experience in Yala National Park
                                starts in early morning when the sun shines from the eastern side of the campsite. The safari in the dawn is
                                the best way to absorb the excellent sights and musical sounds of forests of Sri Lanka.
                            </p>
                            <p>
                                Again, imagine an afternoon relaxing walk under the giant herbal trees near Manik River and enjoying the
                                native taste of country cuisines fulfill your appetite for nature proceeded by an afternoon tracking and
                                encountering the Big Five (leopard, elephant, sloth bear, sambar deer and wild buffalo) in Yala National Park.
                            </p>
                            <p>Our guides and trackers are experts in the country. Drawing up on years of experience and indigenous
                                knowledge, they will offer you wildlife lessons, native insights, local stories and anecdotes. They will explain,
                                inform, educate and then sit back and let you fall in love with the wild in your own way.</p>
                            <p>With acres to explore, you will see diverse wildlife including mammals as well as abundant bird and plant life.</p>
                            <p>Yala National Park is the second largest and the most visited National Park in Sri Lanka. It has been divided
                                into five zones. Most of the safaris are done in Yala Block I.</p>

                            <div className="text-content">
                                <h3>Highlights:</h3>
                                <ol>
                                    <li>Elephants & tuskers</li>
                                    <li>Sri Lankan leopards</li>
                                    <li>Sri Lankan Sloth Bear</li>
                                    <li>Myriad of birds</li>
                                    <li>Riuns of historical civilization</li>
                                    <li>Ancient man-made lakes</li>

                                </ol>
                            </div>

                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default ClassicYalaSafari;