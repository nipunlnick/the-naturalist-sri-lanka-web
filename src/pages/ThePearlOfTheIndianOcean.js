// src/pages/ThePearlOfTheIndianOcean.js

import '../App.css';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import pearlBg from '../images/ThePearlOfTheIndianOcean.png';
import TheRehlaofIban from '../images/TheRehlaofIban.png';

function ThePearlOfTheIndianOcean() {
    const navigate = useNavigate();

    return (
        <div className="page-container">
            <main className="main-content">
                <Hero
                    title="The Pearl Of The Indian Ocean"
                    subtitle="FEBRUARY 14, 2016"
                    backgroundImage={pearlBg}
                />
                <div className="container">
                    <article className="blog-article">

                        <div className="page-section">
                            <p>
                                His name is Ayra Shakarwati, and he is strong at sea. Once when I was in Malabar I
                                saw one hundred of his ships, small as well as big, which had arrived there. And in
                                the harbor there lay at anchor eight ships of the sul (an of Mallabar bound for
                                Yemen (Yaman). The saltan ordered.
                            </p>
                            <p>
                                When I came before this infidel king he rose, made me sit by his side, spoke to me
                                very politely and said, ‘Yout comrades may disembark here safely; they will be my
                                guests until they choose to depart, since friendship suv sists between me and the
                                sulfcan of Malabar.’ Then he ordered that I should be lodged. So I stayed there three
                                days and received great honors which increased every day.
                            </p>
                            <p>
                                He understood Persian, and all that I related to him about kings and countries
                                impressed him. One day I went to him, while there lay about him a large number of
                                pearls which had been brought to him from the pearl-fishery in his dominion. His
                                employees were busy sorting out and classifying the best pearls from the rest.
                            </p>
                            <p>
                                ‘ Have you seen any pearl-fishery in the countries you come from?’ he enquired of
                                me. ‘Yes’, said I, ‘I saw them m the islands of Qais and Kish, which belong to Ibn-
                                iiH-Sawamli.’ ‘I have heard about it’, said he. Then he picked up a few pearls out of
                                the lot and said, ‘Are the pearls in those islands like these ? ‘ ‘The pearls I saw’, I
                                replied, ‘were inferior to these ‘ He was delighted at this and said, ‘These pearls are
                                yours; do not be shy. You can demand of me whatever you desire.’
                            </p>
                            <p>
                                ‘There is nothing desire so much since I have landed here’, said ‘as paying a visit to
                                the sacred foot of Adam. Peace he on him. They call Adam, ‘ Baba’, and Eve they call
                                ‘Mama’ ‘This is easy enough’, said he. ‘We shall send along with you Someone who
                                will take you to the place.’ ‘This is what I want I, said. Then added, ‘ The ship in
                                which I have come shall have safe conduct to Malabar, and on my return would you
                                send me in your own ship ? ‘ ‘Yes’, he said. When I related this to the owner of the
                                ship, he observed, ‘I shall not depart until you return, even if have to wait a year for
                                your sake.’ I reported this to the king. ‘He will be my guest until you return,’ said the
                                king.
                            </p>
                            <p>
                                I reported this to the king. ‘He will be my guest until you return,’ said the king. So
                                he gave me a dola which his men carried on their shoulders. And he sent along with
                                me four jogis, who go as a rule every year on a pilgrimage to the foot— besides
                                three Brahmins and ten from the whole lot of his companions and fifteen porters to
                                carry the provisions. As for the water, it is abundantly found on the way.
                            </p>
                        </div>

                        <div className="content-section">
                            <div className="text-content">
                                <h3>The Rehla of Iban Baṭūṭah 1325</h3>
                                <h4>(India, Maldive Island and Ceylon)</h4>
                                <p>
                                    Ibn Baṭūṭah, or simply Muhammad Ibn Battuta, was a Medieval Muslim traveler
                                    and scholar, who is widely recognized as one of the greatest travelers of all time.
                                    He is known for his extensive travels, accounts of which were published in the
                                    Rihla.
                                </p>
                            </div>

                            <div className="image-content-wrapper">
                                <img
                                    src={TheRehlaofIban}
                                    alt="The Rehla of Iban Baṭūṭah manuscript"
                                    className="content-image"
                                />
                            </div>
                        </div>

                        <div className="article-footer">
                            <button className="back-button" onClick={() => navigate(-1)}>
                                &larr; Back to Blog
                            </button>
                        </div>

                        <CommentForm />

                    </article>
                </div>
            </main>
        </div>
    );
}

export default ThePearlOfTheIndianOcean;