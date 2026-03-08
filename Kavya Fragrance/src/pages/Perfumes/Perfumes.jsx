import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Perfumes.css';
import perfumeBanner from '../../assets/banner2.jpg';
import { Helmet } from "react-helmet-async";

import perfume7 from '../../assets/7.jpg'; 
import ZArmy from '../../assets/2-1.png';
import MISOUL from '../../assets/8.jpg';
import LadyLondon from '../../assets/lady-london.png';
import Mirage from '../../assets/mirage.png';
import King from '../../assets/king.png';
import Twist from '../../assets/twist.png';

function Perfumes() {
    const perfumes = [
        { id: 'p1', name: 'Yes Or No', size: '100ml', img: perfume7 },
        { id: 'p2', name: 'Z Army', size: '100ml', img: ZArmy }, // Replace with specific bottle images
        { id: 'p3', name: 'MI-SOUL THROUGH THE RHYTHM', size: '60ml', img: MISOUL },
        { id: 'p4', name: 'Lady London', size: '100ml', img: LadyLondon },
        { id: 'p5', name: 'Mirage', size: '100ml', img: Mirage },
        { id: 'p6', name: 'King', size: '60ml', img: King },
        { id: 'p7', name: 'Twist', size: '60ml', img: Twist }
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const filteredPerfumes = perfumes.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="perfumes-page">
            <Helmet>
                <title>Luxury Perfumes | Kavya Fragrances</title>
                <meta 
                    name="description" 
                    content="Explore Kavya’s signature luxury apparel perfumes crafted for long-lasting elegance and commanding presence." 
                />
                <link rel="canonical" href="https://yourdomain.com/perfumes" />
                <meta property="og:title" content="Luxury Perfumes | Kavya Fragrances" />
                <meta property="og:description" content="Signature fragrances engineered for elegance, projection and longevity." />
                <meta property="og:type" content="website" />
                <script type="application/ld+json">
                    {JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "CollectionPage",
                    "name": "Luxury Perfumes - Kavya Fragrances",
                    "description": "Signature luxury apparel perfumes with long-lasting projection and elegance.",
                    "url": "https://yourdomain.com/perfumes"
                    })}
                </script>
            </Helmet>
            {/* HERO SECTION */}
            <section className="perfume-hero">
                <div className="perfume-hero-wrapper">
                    <img 
                        src={perfumeBanner} 
                        alt="Kavya Luxury Perfumes" 
                        className="perfume-hero-bg" 
                    />
                    <div className="perfume-hero-overlay">
                        <div className="perfume-hero-content">
                            <span className="perfume-pre-title fade-in">Elite Fragrance House</span>
                            <h1 className="perfume-main-title slide-up">
                                Luxury Fragrance <br />
                                For <span className="gold-text">Every Moment</span>
                            </h1>
                            <div className="perfume-hero-divider expand"></div>
                            <p className="perfume-hero-subtitle fade-in">
                                Discover our curated collection of fine apparel perfumes, 
                                crafted for those who command presence and elegance.
                            </p>
                            <div className="perfume-hero-btns fade-in">
                                <a href="#collection" className="perfume-btn-primary">View Boutique</a>
                                <Link to="/contact" className="perfume-btn-outline">Bulk Inquiry</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SIGNATURE BOUTIQUE MARQUEE */}
            <section className="perfume-collection-marquee" id="collection">
                <div className="marquee-header">
                    <span className="gold-subtitle">The Boutique Collection</span>
                    <h2>Signature <span className="gold-text">Fragrances</span></h2>
                </div>

                <div className="marquee-wrapper">
                    <div className="marquee-track">
                        {/* We map the perfumes array twice for a seamless loop */}
                        {[...perfumes, ...perfumes].map((item, index) => (
                            <div className="product-card" key={`${item.id}-${index}`}>
                                <div className="product-img-box">
                                    <img src={item.img} alt={`${item.name} Luxury Perfume`} loading="lazy" />
                                    <div className="product-card-overlay">
                                        <Link to="/contact" className="inquiry-link">Inquiry</Link>
                                    </div>
                                </div>
                                <h4>{item.name}</h4>
                                <span className="product-cat">{item.size} - Apparel Perfume</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* LUXURY EXPLORER SECTION */}
            <section className="perfume-explorer" id="explore">
                <div className="explorer-container">
                    <div className="explorer-top">
                        <div className="explorer-title-box">
                            <span className="gold-subtitle">Our Full Range</span>
                            <h2>The <span className="gold-text">Boutique</span></h2>
                        </div>
                        
                        <div className="search-interface">
                            <input 
                                type="text" 
                                placeholder="Search by name..." 
                                className="premium-search-input"
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <div className="search-focus-border"></div>
                        </div>
                    </div>

                    <div className="perfume-grid">
                        {filteredPerfumes.map((item) => (
                            <div className="luxury-grid-card fade-in-up" key={item.id}>
                                <div className="grid-img-wrapper">
                                    <img src={item.img} alt={item.name} />
                                    <div className="grid-card-hover">
                                        <Link to="/contact" className="grid-inquiry-btn">Bulk Inquiry</Link>
                                    </div>
                                </div>
                                <div className="grid-details">
                                    <span className="item-size">{item.size} — Apparel Perfume</span>
                                    <h3>{item.name}</h3>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredPerfumes.length === 0 && (
                        <div className="no-results-msg">
                            <p>No matches found for your search.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* --- ADDED: THE LUXURY CRAFT SECTION --- */}
            <section className="luxury-craft-section">
                <div className="craft-container">
                    <div className="craft-content-grid">
                        
                        {/* Left Side: Visual Storytelling */}
                        <div className="craft-visual">
                            <div className="main-image-wrapper reveal">
                                <img src={perfume7} alt="Luxury Craftsmanship" className="parallax-img" />
                                <div className="experience-badge">
                                    <span className="years">Est.</span>
                                    <span className="text">2024</span>
                                </div>
                            </div>
                            <div className="secondary-image-wrapper">
                                <img src={MISOUL} alt="Natural Essence" />
                            </div>
                        </div>

                        {/* Right Side: Informative Elegance */}
                        <div className="craft-text-content">
                            <span className="gold-subtitle">Olfactory Mastery</span>
                            <h2 className="section-title">The Art of <br /> <span className="gold-text">Scent Composition</span></h2>
                            <div className="luxury-divider"></div>
                            
                            <p className="craft-description">
                                At Kavya, we don't just create perfumes; we bottle emotions. Our master blenders 
                                source the rarest botanicals from Grasse to the Himalayas, ensuring every 
                                spritz tells a story of elegance and power.
                            </p>

                            <div className="notes-feature-grid">
                                <div className="note-item">
                                    <span className="note-icon">✦</span>
                                    <div className="note-text">
                                        <h4>Top Notes</h4>
                                        <p>Immediate freshness with citrus & rare spices.</p>
                                    </div>
                                </div>
                                <div className="note-item">
                                    <span className="note-icon">✦</span>
                                    <div className="note-text">
                                        <h4>The Heart</h4>
                                        <p>Exotic florals and deep woods that linger.</p>
                                    </div>
                                </div>
                                <div className="note-item">
                                    <span className="note-icon">✦</span>
                                    <div className="note-text">
                                        <h4>Base Layer</h4>
                                        <p>Premium musk and amber for a 24-hour trail.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="signature-footer">
                                <p className="signature-text">Kavya Signature Series</p>
                                <Link to="/contact" className="perfume-btn-primary">Request a Sample</Link>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* --- ADDED: THE LUXURY ATTRIBUTES SECTION --- */}
            <section className="luxury-attributes">
                <div className="attributes-container">
                    <div className="attributes-header">
                        <span className="gold-subtitle">The Kavya Standard</span>
                        <h2>Why Our <span className="gold-text">Essence Matters</span></h2>
                        <p className="attributes-intro">A symphony of science and nature, designed to linger in the memory of those you encounter.</p>
                    </div>

                    <div className="attributes-grid">
                        {/* Attribute 1 */}
                        <div className="attribute-card">
                            <div className="attr-number">01</div>
                            <div className="attr-content">
                                <h3>Unrivaled Longevity</h3>
                                <p>Our apparel perfumes are engineered with high oil concentrations (25%+) ensuring the scent stays vibrant on fabric for over 24 hours.</p>
                                <div className="attr-line"></div>
                            </div>
                        </div>
 
                        {/* Attribute 2 */}
                        <div className="attribute-card">
                            <div className="attr-number">02</div>
                            <div className="attr-content">
                                <h3>Magnetic Sillage</h3>
                                <p>Experience a projection that commands the room without overstaying its welcome—perfectly balanced for professional and evening wear.</p>
                                <div className="attr-line"></div>
                            </div>
                        </div>

                        {/* Attribute 3 */}
                        <div className="attribute-card">
                            <div className="attr-number">03</div>
                            <div className="attr-content">
                                <h3>Pure Composition</h3>
                                <p>Free from harsh synthetic fixatives. We use organic ethanol and premium grade essential oils that are gentle on even the finest silks.</p>
                                <div className="attr-line"></div>
                            </div>
                        </div>
                    </div>

                    {/* --- AI CONCIERGE SECTION --- */}
                    <section className="ai-concierge-section">
                        <div className="ai-concierge-container">
                            <div className="ai-glass-card">
                                <div className="ai-content-left">
                                    <div className="ai-tag">
                                        <span className="sparkle">✦</span>
                                        <span>AI-Powered Personalization</span>
                                    </div>
                                    <h2>Not sure which <br /> <span className="gold-text">Scent defines you?</span></h2>
                                    <p>
                                        Our <strong>Generative Scent Expert</strong> analyzes your style, 
                                        the Mumbai climate, and the occasion to curate your perfect Kavya match.
                                    </p>
                                </div>
                                
                                <div className="ai-action-right">
                                    <div className="ai-benefits">
                                        <div className="b-item"><span>✓</span> 24h Humidity Analysis</div>
                                        <div className="b-item"><span>✓</span> Occasion-Based Curation</div>
                                        <div className="b-item"><span>✓</span> Personalized Sillage Guide</div>
                                    </div>
                                    
                                    {/* Link with State to pass context to the Contact Page */}
                                    <Link 
                                        to="/contact" 
                                        state={{ context: 'perfumes', autoFocusAI: true }} 
                                        className="ai-expert-btn"
                                    >
                                        <span className="btn-text">Consult Our AI Expert</span>
                                        <span className="btn-arrow">→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section><br /><br />

                    {/* Call to Action Banner */}
                    <div className="curation-banner fade-in">
                        <div className="banner-text">
                            <h3>Curate Your Own <span className="gold-text">Scent Wardrobe</span></h3>
                            <p>Not sure which one fits your personality? Let our fragrance experts guide you through a personalized consultation.</p>
                        </div>
                        <Link to="/contact" className="perfume-btn-outline">Talk to an Expert</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Perfumes;