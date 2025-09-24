// src/pages/Vision.js

import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import visionBg from '../images/whyNaturalist.png';

function Vision() {
    return (
        <div className="Vision-page">
            <main className="main-content">
                <Hero
                    title="VISION"
                    subtitle=" "
                    backgroundImage={visionBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <h2>අරමුණ</h2>
                            <p>
                                පාරිසරික සංචාරක ව්‍යාපාරය ​ (ecotourism)​  ඇසුරෙන් ශ්‍රී ලංකා සංචාරක සංවර්ධන අධිකාරියේ සංචාරක සේවාවන් සහ නිෂ්පාදන දියුණු කිරීම සඳහා වූ පරමාර්ථයට දායක වීම මඟින්  ශ්‍රී ලංකාවේ තිරසාර සංවර්ධනයට දායක වීම
                            </p>
                        </div>
                    </div>
                    <div className="content-section">
                        <div className="text-content">
                            <h2>පසුබිම</h2>
                            <p>
                                ලෝකයේ මෑතකාලීනව  ප්‍රචලිත වන වඩාත්ම තිරසාර (sustainable) සංචාරක ව්‍යාපාර ක්‍රමය වන පාරිසරික සංචාරක ව්‍යාපාරය (ecotourism)​ ට අනුකූලව දේශීය සහ විදේශීයව පිලිගත් පාරිසරික සංචාරක විධික්‍රම සහ තත්ව යටතේ දේශීය තිරසාර සංවර්ධනය (ආර්ථික සංවර්ධනය, සමාජීය සංවර්ධනය සහ පරිසර සංරක්ශණය ) උදෙසා කැපවීම මේ ව්‍යාපාරයේ ඉලක්කයයි.
                            </p>
                        </div>
                    </div>
                    <h2>තිරසාර සංවර්ධන ඉලක්ක​ ​ (sustainable development objectives)</h2>
                    <div className="content-section">
                        <div className="text-content">
                            <h3>පරිසර සංරක්ෂණය ​ (Environment conservation):​</h3>
                            <ol>
                                <li>පාරිසරික සංචාරක ව්‍යාපාර ​ (ecotourism)​ ක්‍රමවේද භාවිතාකිරීම.</li>
                                <li>සූර්යශක්තිය පාවිච්චිය උපරිම කිරීම සහ විදුලි බලය පාවිච්චි නොකිරීම.</li>
                                <li>​ව්‍යාපාරික ස්ථානය පොලිතීන් රහිත කලාපයක් බවට පත් කිරීම.</li>
                                <li>ව්‍යාපාරික ස්ථානය රසායනික ද්‍රව්‍ය සහ උපද්‍රව සහිත ද්‍රව්‍ය තහනම් කිරීම.</li>
                                <li>ක්‍රමාණුකූල දේශීය අපද්‍රව්‍යකළමණාකරන ක්‍රම භාවිතය  (ශාක වර්ග යොදාගෙන අපවිත්‍ර ජලය පිරිපහදු කිරීම).</li>
                                <li>කාබනික ආහාරපාන සහ කාබනික ගොවිතැන ගැමියන් අතර ප්‍රචලිත කිරීම දිරානොයන ද්‍රව‍ය ප්‍රතිචක්‍රිකරණය</li>
                                <li>ව්‍යාපාරික ස්ථානය ​ තුල  ​වන සතුන් (සමණලුන්, බත්කූරන්, පක්ශීන් වැනි ) ගැවසෙන සහ බෝවෙන ස්ථාන (feeding and breeding habitats)​  ආරක්ෂා කිරීම.</li>
                            </ol>
                        </div>
                    </div>
                    <div className="content-section">
                        <div className="text-content">
                            <h3>ආර්ථික සංවර්ධන ඉලක්ක: ​ (Economic development objectives)​</h3>
                            <ol>
                                <li>මනා ව්‍යාපාරික කළමණාකරණය තුලින් දෙස් විදෙස් සංචාරකයන් ආකර්ශණය  කරගැනීම.</li>
                                <li>හරිත ආර්ථික ක්‍රමවේද පාවිච්චිකිරීම.</li>
                                <li>සියලු අවශ්‍යතා සඳහා ප්‍රාදේශීය සහ ග්‍රාමීය ව්‍යාපාර භාවිතය</li>
                                <li>ව්‍යාපාරය ආසන්නයේ පිහිටි වනෝද්‍යාන සහ අනෙකුත් සංචාරක කටයුතු අපගේ සේවා දාකයන් අතර ජනප්‍රියකිරීම.</li>
                            </ol>
                        </div>
                    </div>
                    <div className="content-section">
                        <div className="text-content">
                            <h3>සමාජීය සංවර්ධන ඉලක්ක සහ සදාචාරය ​ (Social development objectives and ethics)​</h3>
                            <ol>
                                <li>ව්‍යාපාරික ස්ථානය ආශ්‍රිතව ග්‍රාමීය සමාජය ඉලක්ක කර රැකියා අවස්ථා උත්පාදනය</li>
                                <li>ආශ්‍රිත ප්‍රදේශයේ තරුණ පරපුර සඳහා ප්‍රමුඛස්ථානය ලබාදීම.</li>
                                <li>සංචාරක ක්ෂේත්‍රයේ රැකියා සඳහා අවට ජනතාව පුහුණු කිරීම
                                    ව්‍යාපාරය ආරම්භයේ සිටම ප්‍රාදේශීය  මානව, සේවා සහ ස්වාභාවික සම්පත් ලබාගැනීම.</li>
                                <li>සංස්කෘතික සංචාරක ක්‍රමවේදය භාවිතාකිරීම ​: හේන් ගොවිතැන, මැටි කර්මාන්තය, සහ ගැමිදිවිය ආශ්‍රිත ක්‍රියාකාරකම්​</li>
                                <li>දේශීයත්වය සහ ශ්‍රී ලාංකික සංස්කෘතියට සුරැකෙන පරිදි ව්‍යාපාර කටයුතු සිදු කිරීම.</li>
                            </ol>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default Vision;