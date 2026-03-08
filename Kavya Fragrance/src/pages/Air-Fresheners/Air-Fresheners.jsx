import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Air-Fresheners.css';
import airBanner from '../../assets/banner.jpg';
import chandanBottle from '../../assets/4.jpg';
import attarfulBottle from '../../assets/1.jpg';
import FloralBottle from '../../assets/2.jpg';
import GardenBottle from '../../assets/3.jpg';
import JasminBottle from '../../assets/orange.png';
import LavenderBottle from '../../assets/purple.png';
import SudBottle from '../../assets/yellow.png';
import RoseBottle from '../../assets/red.png';
import LemonBottle from '../../assets/lemon.png';
import ZBottle from '../../assets/z.png';
import blackMuskSpray from '../../assets/6.jpg';
import ChandanSpray from '../../assets/chandan-spray.png';
import ChocolateSpray from '../../assets/chocolate-spray.png';
import FlowerSpray from '../../assets/flower-spray.png';
import LavendarSpray from '../../assets/lavendar-spray.png';
import LemonSpray from '../../assets/lemon-spray.png';
import OudhSpray from '../../assets/oudh-spray.png';
import MorningSpray from '../../assets/purple-spray.png';
import RajiniSpray from '../../assets/rajini-spray.png';
import RoseSpray from '../../assets/rose-spray.png';
import { Helmet } from "react-helmet-async";

function AirFresheners() {
    const bottleCollection = [
        { id: 1, name: "Premium Chandan", img: chandanBottle },
        { id: 2, name: "Attar Ful", img: attarfulBottle },
        { id: 3, name: "Floral Bouquet", img: FloralBottle },
        { id: 4, name: "Garden", img: GardenBottle },
        { id: 5, name: "Jasmine", img: JasminBottle },
        { id: 6, name: "Lavender", img: LavenderBottle },
        { id: 7, name: "Sud", img: SudBottle },
        { id: 8, name: "Rose", img: RoseBottle },
        { id: 9, name: "Lemongrass", img: LemonBottle },
        { id: 10, name: "Z", img: ZBottle }
    ];

    const sprayCollection = [
        { id: 11, name: "Black Musk", img: blackMuskSpray },
        { id: 12, name: "Royal Sandal", img: ChandanSpray },
        { id: 13, name: "Chocolate", img: ChocolateSpray },
        { id: 14, name: "Mystic Flora", img: FlowerSpray },
        { id: 15, name: "Lilac Lavender", img: LavendarSpray },
        { id: 16, name: "Fresh Lemon", img: LemonSpray },
        { id: 17, name: "Royal Oudh", img: OudhSpray },
        { id: 18, name: "Fresh Morning", img: MorningSpray },
        { id: 19, name: "Rajini Gandha", img: RajiniSpray },
        { id: 20, name: "Enchanted Rose", img: RoseSpray },
    ];

    const [searchTerm, setSearchTerm] = useState("");

    // Now your existing filter code will work:
    const allProducts = [...bottleCollection, ...sprayCollection];
    const filteredProducts = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="air-fresheners-page">
            <Helmet>
                <title>Premium Air Fresheners | Kavya Fragrances</title>
                <meta 
                    name="description" 
                    content="Explore Kavya’s premium air fresheners including luxury bottles and aerosol sprays crafted with long-lasting fragrance oils." 
                />
                <link rel="canonical" href="https://yourdomain.com/air-fresheners" />
                <meta property="og:title" content="Premium Air Fresheners | Kavya Fragrances" />
                <meta property="og:description" content="Long-lasting luxury fragrances for home and commercial spaces." />
                <meta property="og:type" content="website" />
                <script type="application/ld+json">
                    {`
                        {
                        "@context": "https://schema.org",
                        "@type": "ItemList",
                        "itemListElement": [
                            ${allProducts.map((p, i) => `{
                            "@type": "ListItem",
                            "position": ${i + 1},
                            "name": "${p.name}"
                            }`).join(',')}
                        ]
                        }
                    `}
                </script>
            </Helmet>
            {/* HERO SECTION */}
            <section className="air-hero">
                <div className="air-hero-wrapper">
                    <img 
                        src={airBanner} 
                        alt="Kavya Air Fresheners" 
                        className="air-hero-bg" 
                        loading="lazy"
                    />
                    <div className="air-hero-overlay">
                        <div className="air-hero-content">
                            <span className="air-pre-title fade-in">Pure Home Ambience</span>
                            <h1 className="air-main-title slide-up">
                                Refresh The <span className="gold-text">Moment</span> <br />
                                Set The <span className="gold-text">Mood</span>
                            </h1>
                            <div className="air-hero-divider expand"></div>
                            <p className="air-hero-subtitle fade-in">
                                Experience nature-inspired fragrances designed to transform 
                                your living space into a sanctuary of freshness.
                            </p>
                            <div className="air-hero-btns fade-in">
                                <a href="#collection" className="air-btn-primary">View Collection</a>
                                <Link to="/contact" className="air-btn-outline">Bulk Inquiry</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 

            {/* PREMIUM MARQUEE SECTION */}
            <section className="air-collection-marquee" id="collection">
                <div className="marquee-header fade-in">
                    <span className="gold-subtitle">Our Signature Range</span>
                    <h2>Premium <span className="gold-text">Collections</span></h2>
                </div>

                {/* Track 1: Premium Bottles (Moves Left) */}
                <div className="marquee-wrapper">
                    <div className="marquee-track">
                        {[...bottleCollection, ...bottleCollection].map((item, index) => (
                            <div className="product-card" key={`${item.id}-${index}`}>
                                <div className="product-img-box">
                                    <img src={item.img} alt={`${item.name} Air Freshener by Kavya Fragrances`} loading="lazy" />
                                </div>
                                <h4>{item.name}</h4>
                                <span className="product-cat">Luxury Bottle</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Track 2: Spray Cans (Moves Right) */}
                <div className="marquee-wrapper reverse">
                    <div className="marquee-track">
                        {[...sprayCollection, ...sprayCollection].map((item, index) => (
                            <div className="product-card" key={`${item.id}-${index}`}>
                                <div className="product-img-box">
                                    <img src={item.img} alt={`${item.name} Aerosol Spray by Kavya Fragrances`} loading="lazy" />
                                </div>
                                <h4>{item.name}</h4>
                                <span className="product-cat">Aerosol Spray</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SEARCH & GRID SECTION */}
            <section className="air-search-section" id="explore">
                <div className="container">
                    <div className="search-box-container">
                        <h2 className="section-title">Find Your <span className="gold-text">Fragrance</span></h2>
                        <div className="search-bar-wrapper">
                            <input 
                                type="text" 
                                placeholder="Search by name (e.g. Chandan, Rose...)" 
                                className="air-search-input"
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <i className="search-icon">🔍</i>
                        </div>
                    </div>

                    <div className="air-products-grid">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <div className="product-grid-card" key={product.id}>
                                    <div className="grid-img-container">
                                        <img src={product.img} alt={product.name} loading="lazy" />
                                    </div>
                                    <div className="grid-content">
                                        <h3>{product.name}</h3>
                                        <Link to="/contact" className="grid-inquiry-btn">Enquire Now</Link>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-results">
                                <p>No fragrances found matching "{searchTerm}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
            
            {/* SCIENCE OF SCENT SECTION - INFORMATIVE & PREMIUM */}
            <section className="air-info-section">
                <div className="container">
                    <div className="info-flex-container">
                        <div className="info-content-block">
                            <span className="gold-subtitle">The Art of Perfumery</span>
                            <h2>The Anatomy of <span className="gold-text">Our Fragrances</span></h2>
                            <p className="info-description">
                                Unlike standard aerosols that offer a single flat scent, Kavya Air Fresheners are engineered 
                                with a complex three-tier molecular structure. This ensures the fragrance evolves over time, 
                                maintaining a sophisticated profile from the first spray to the final lingering note.
                            </p>
                            
                            <div className="scent-pyramid">
                                <div className="pyramid-level">
                                    <div className="level-indicator">01</div>
                                    <div className="level-text">
                                        <strong>Top Notes: The First Impression</strong>
                                        <p>Volatile molecules like Citrus and Mint that provide an immediate burst of freshness upon spraying.</p>
                                    </div>
                                </div>
                                <div className="pyramid-level">
                                    <div className="level-indicator">02</div>
                                    <div className="level-text">
                                        <strong>Heart Notes: The Character</strong>
                                        <p>Floral and Spicy elements like Lavender and Rose that form the core identity of the scent for hours.</p>
                                    </div>
                                </div>
                                <div className="pyramid-level">
                                    <div className="level-indicator">03</div>
                                    <div className="level-text">
                                        <strong>Base Notes: The Soul</strong>
                                        <p>Deep, heavy molecules like Sandalwood and Musk that anchor the fragrance and neutralize odors permanently.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="info-image-block">
                            <div className="premium-border-frame">
                                <img src={chandanBottle} alt="Fragrance Engineering" loading="lazy" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TRUST & QUALITY STRIP */}
            <section className="quality-strip">
                <div className="container">
                    <div className="strip-grid">
                        <div className="strip-item">
                            <span className="strip-title">IFRA Certified</span>
                            <span className="strip-desc">International Safety Standards</span>
                        </div>
                        <div className="strip-divider"></div>
                        <div className="strip-item">
                            <span className="strip-title">Eco-Conscious</span>
                            <span className="strip-desc">CFC-Free Propellants</span>
                        </div>
                        <div className="strip-divider"></div>
                        <div className="strip-item">
                            <span className="strip-title">High Concentration</span>
                            <span className="strip-desc">2x More Fragrance Oil</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 03: TECHNICAL SPECS (Grid) */}
            <section className="tech-specs-section">
                <div className="container">
                    <div className="tech-grid">
                        <div className="tech-box">
                            <h4>Zero CFC</h4>
                            <p>Environmentally responsible propellants that protect the ozone layer.</p>
                        </div>
                        <div className="tech-box">
                            <h4>High Oil Conc.</h4>
                            <p>Double the fragrance oil percentage compared to retail competitors.</p>
                        </div>
                        <div className="tech-box">
                            <h4>Fine Mist</h4>
                            <p>Ultra-fine nozzle technology prevents floor spotting and staining.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- AI ATMOSPHERE CONSULTANT SECTION --- */}
            <section className="air-ai-section">
                <div className="air-ai-container">
                    <div className="air-ai-glass-card">
                        <div className="air-ai-content">
                            <div className="air-ai-badge">
                                <span className="badge-dot"></span>
                                <span className="badge-text">Atmospheric Intelligence</span>
                            </div>
                            
                            <h2 className="air-ai-title">
                                Refine Your <span className="gold-text">Ambience</span>
                            </h2>
                            
                            <p className="air-ai-description">
                                Unsure which fragrance complements your space? Our consultant 
                                analyzes room dimensions and airflow to curate a scent profile 
                                that defines your environment.
                            </p>

                            <div className="air-ai-features">
                                <span className="feature-pill">Residential</span>
                                <span className="feature-pill">Corporate</span>
                                <span className="feature-pill">Hospitality</span>
                            </div>

                            <Link 
                                to="/contact" 
                                state={{ context: 'air-fresheners', autoFocusAI: true }} 
                                className="air-ai-btn"
                            >
                                <span className="btn-label">Consult Our Scent Expert</span>
                            </Link>
                        </div>
                        
                        <div className="ambient-glow-1"></div>
                        <div className="ambient-glow-2"></div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AirFresheners;