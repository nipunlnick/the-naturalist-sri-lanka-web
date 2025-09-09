// src/pages/BirdsChecklist.js
import '../App.css';
import Hero from '../components/Hero';
import CommentForm from '../components/CommentForm';

import birdsChecklistBg from '../images/2147683139.jpg';

function BirdsChecklist() {
    return (
        <div className="BirdsChecklist-page">
            <main className="main-content">
                <Hero
                    title="CHECKLIST OF BIRDS AROUND THE CAMP"
                    subtitle="Discover the diverse avian species that inhabit the areas surrounding our camp"
                    backgroundImage={birdsChecklistBg}
                />
                <div className="container">

                    <div className="content-section">
                        <div className="text-content">
                            <p>
                                Our location in the Yala region provides exceptional birdwatching opportunities with
                                a diverse range of resident, migratory, and endemic species. This comprehensive checklist
                                will help you identify and track the birds you encounter during your stay.
                            </p>
                            <div className="legend">
                                <h4>Legend:</h4>
                                <ul>
                                    <li><strong>R</strong> - Resident (present year-round)</li>
                                    <li><strong>M</strong> - Migrant (seasonal visitor)</li>
                                    <li><strong>E</strong> - Endemic (found only in Sri Lanka)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Bird Species Checklist</h3>

                            <div className="bird-category">
                                <h4>HERONS AND EGRETS (ARDEIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">1.</span> Little Egret <em>Egretta garzetta</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">2.</span> Large Egret <em>Egretta alba</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">3.</span> Median Egret <em>Egretta intermedia</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">4.</span> Cattle Egret <em>Bubulcus coromandus</em> <span className="status">R/M</span></div>
                                    <div className="bird-item"><span className="bird-number">5.</span> Indian Pond Heron <em>Ardeola grayii</em> <span className="status">R/M</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>GEESE AND DUCKS (ANATIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">6.</span> Lesser Whistling Teal <em>Dendrocygna javanica</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>HAWKS, KITES, EAGLES AND VULTURES (ACCIPITRIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">7.</span> Crested Honey Buzzard <em>Pernis ptilorhynchus</em> <span className="status">R/M</span></div>
                                    <div className="bird-item"><span className="bird-number">8.</span> Brahminy Kite <em>Haliaster Indus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">9.</span> Crested Serpent Eagle <em>Spilornis cheela</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">10.</span> Shikra <em>Accipiter badius</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">11.</span> Crested Hawk-Eagle <em>Spizaetus cirrhatus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PARTRIDGES, QUAILS AND PHEASANTS (PHASIANIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">12.</span> Ceylon Junglefowl <em>Gallus lafayetii</em> <span className="status endemic">E</span></div>
                                    <div className="bird-item"><span className="bird-number">13.</span> Indian Peafowl <em>Pavo cristatus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>BUTTON QUAILS (TURNICIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">14.</span> Bustard-Quail <em>Turnix suscitator</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>RAILS, CRAKES, GALLINULES AND COOTS (RALLIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">15.</span> White-breasted Waterhen <em>Amaurornis phoenicurus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>PLOVERS (CHARADRIIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">16.</span> Yellow-wattled Lapwing <em>Vanellus malabaricus</em> <span className="status">R</span></div>
                                    <div className="bird-item"><span className="bird-number">17.</span> Red-wattled Lapwing <em>Vanellus indicus</em> <span className="status">R</span></div>
                                </div>
                            </div>

                            <div className="bird-category">
                                <h4>SANDPIPERS AND ALLIES (SCOLOPACIDAE)</h4>
                                <div className="bird-list">
                                    <div className="bird-item"><span className="bird-number">18.</span> Common Redshank <em>Tringa tetanus</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">19.</span> Common Greenshank <em>Tringa nebularia</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">20.</span> Marsh Sandpiper <em>Tringa stagnatilis</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">21.</span> Green Sandpiper <em>Tringa ochropus</em> <span className="status">M</span></div>
                                    <div className="bird-item"><span className="bird-number">22.</span> Wood Sandpiper <em>Tringa glareola</em> <span className="status">M</span></div>
                                </div>
                            </div>

                            <div className="download-section">
                                <h4>Complete Checklist Available</h4>
                                <p>
                                    This is just a sample of the 95+ bird species documented around our camp.
                                    Download the complete checklist for your birdwatching activities.
                                </p>
                                <a href="#download" className="download-btn">Download Full Checklist (PDF)</a>
                            </div>

                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Birdwatching Tips</h3>
                            <div className="tips-grid">
                                <div className="tip-item">
                                    <h4>Best Times</h4>
                                    <p>Early morning (6-9 AM) and late afternoon (4-6 PM) for optimal bird activity</p>
                                </div>
                                <div className="tip-item">
                                    <h4>Seasons</h4>
                                    <p>Migratory species are most abundant from November to April</p>
                                </div>
                                <div className="tip-item">
                                    <h4>Equipment</h4>
                                    <p>Binoculars and field guides available for rent at camp</p>
                                </div>
                                <div className="tip-item">
                                    <h4>Guided Tours</h4>
                                    <p>Expert-led birdwatching tours available daily</p>
                                </div>
                            </div>
                        </div>

                        <div className="image-placeholder">
                            <div className="image-content">
                                <span>Birdwatching at Camp</span>
                            </div>
                        </div>
                    </div>

                    <div className="content-section">
                        <div className="text-content">
                            <h3>Record Your Sightings</h3>
                            <p>
                                We encourage guests to record their bird sightings during their stay. Share your
                                observations with our naturalists and contribute to our ongoing wildlife monitoring efforts.
                            </p>
                            <div className="cta-section">
                                <a href="/bird-watching" className="cta-button">Book a Guided Bird Tour</a>
                            </div>
                        </div>
                    </div>

                    <CommentForm />
                </div>
            </main>
        </div>
    );
}

export default BirdsChecklist;