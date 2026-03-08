import React from "react";
import { Link } from "react-router-dom";
import "./Products.css";
import productsHeroBg from "../../assets/banner.jpg";
import perfumeBottle from "../../assets/2-1.png";
import freshenerCan from "../../assets/6.jpg";
import { Helmet } from "react-helmet-async";

function Products() {
  return (
    <div className="products-page-container">
      <Helmet>
        <title>
          Perfumes & Air Fresheners in Mumbai & Palghar | Kavya Fragrances
        </title>

        <meta
          name="description"
          content="Explore premium perfumes and IFRA-certified air fresheners by Kavya Fragrances in Mumbai and Palghar. Long-lasting luxury scents crafted with excellence."
        />

        <link
          rel="canonical"
          href="https://www.kavyafragrances.com/products"
        />

        <meta name="robots" content="index, follow" />

        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              "name": "Perfumes and Air Fresheners Collection",
              "url": "https://www.kavyafragrances.com/products",
              "description": "Explore premium perfumes and air fresheners in Mumbai and Palghar by Kavya Fragrances.",
              "areaServed": ["Mumbai", "Palghar"]
            }
          `}
        </script>
      </Helmet>
      {/* SECTION 1: HERO SECTION */}
      <section className="products-hero">
        <div className="products-hero-wrapper">
          <img 
            src={productsHeroBg} 
            alt="Kavya Fragrances Product Range" 
            className="products-hero-bg" 
            loading="lazy"
          />
          
          <div className="products-hero-overlay">
            <div className="products-hero-content">
              <h1 className="products-main-title slide-right">Our Signature <br /> <span className="gold-text">Collections</span></h1>
              <div className="products-hero-divider expand"></div>
              <h2 className="products-hero-subtitle fade-in">Premium Perfumes & Air Fresheners in Mumbai & Palghar</h2>
              <p className="products-hero-subtitle fade-in">
                From luxury apparel perfumes to refreshing home scents, <br />
                explore our masterfully crafted aromatic range.
              </p>
              
              {/* Internal links to your separate collection pages */}
              <div className="products-hero-links fade-in">
                <Link to="/perfumes" className="product-nav-link">Perfumes</Link>
                <Link to="/air-fresheners" className="product-nav-link secondary">Air Fresheners</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CATEGORY EXPLORER - LIVE ANIMATED SECTION */}
      <section className="products-category-explorer">
        <div className="category-container">
          
          <div className="category-header fade-in">
            <h2 className="category-title">Explore Our <span className="gold-text">Dual Worlds</span></h2>
            <p className="category-subtitle">Crafted for the skin. Perfected for the home.</p>
          </div>

          <div className="category-split-grid">
            
            {/* PERFUME CARD */}
            <div className="category-card perfume-side slide-left">
              <div className="card-content-wrapper">
                <div className="text-area">
                  <span className="card-label">Apparel Fragrance</span>
                  <h3>Elite Perfumes</h3>
                  <p>Long-lasting, bold scents designed to leave a lasting impression at gatherings across Mumbai and Palghar.</p>
                  <Link to="/perfumes" className="explore-btn">Explore Perfumes</Link>
                </div>
                <div className="visual-area">
                  <img src={perfumeBottle} loading="lazy" alt="Elegant glass perfume bottle with golden cap from Kavya Fragrances collection" className="floating-img" />
                  <div className="image-shadow"></div>
                </div>
              </div>
            </div>

            {/* AIR FRESHENER CARD */}
            <div className="category-card freshener-side slide-right">
              <div className="card-content-wrapper reverse">
                <div className="visual-area">
                  <img src={freshenerCan} loading="lazy" alt="IFRA-certified air freshener spray by Kavya Fragrances" className="floating-img-delayed" />
                  <div className="image-shadow"></div>
                </div>
                <div className="text-area">
                  <span className="card-label">Home Ambience</span>
                  <h3>Premium Sprays</h3>
                  <p>Transform your living space into a sanctuary of freshness with our IFRA-certified fresheners.</p>
                  <Link to="/air-fresheners" className="explore-btn">Explore Sprays</Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: THE SENSORY PROCESS - ANIMATED STACK */}
      <section className="products-process-section">
        <div className="process-container">
          
          <div className="process-header fade-in">
            <span className="gold-subtitle">Our Craft</span>
            <h2 className="process-main-title">How We Create <br /><span className="gold-text">Magic</span></h2>
            <div className="process-line"></div>
          </div>

          <div className="process-steps-stack">
            
            {/* STEP 1 */}
            <div className="process-item slide-left">
              <div className="process-number">01</div>
              <div className="process-info">
                <h3>Sourcing the Finest</h3>
                <p>We travel across continents to source rare oud, hand-picked jasmine, and pure sandalwood oils to ensure every drop is authentic.</p>
              </div>
            </div>

            {/* STEP 2 */}
            <div className="process-item slide-right">
              <div className="process-number">02</div>
              <div className="process-info">
                <h3>Master Blending</h3>
                <p>Our perfumers spend months balancing top, middle, and base notes to create a scent that evolves beautifully on your skin or in your home.</p>
              </div>
            </div>

            {/* STEP 3 */}
            <div className="process-item slide-left">
              <div className="process-number">03</div>
              <div className="process-info">
                <h3>Quality Aging</h3>
                <p>Unlike mass-produced sprays, our premium collections are macerated for weeks to enhance longevity and depth of the fragrance.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: FINAL CTA SECTION */}
      <section className="products-final-cta">
        <div className="cta-overlay"></div>
        <div className="cta-container">
          <div className="cta-content fade-in">
            <span className="cta-pre-title">Experience the Luxury</span>
            <h2 className="cta-title">Ready to Find Your <br /> <span className="gold-text">Signature Scent?</span></h2>
            <p className="cta-description">
              Whether you're looking for personal elegance or premium home fragrances, 
              Kavya Fragrances brings you the finest quality in Mumbai.
            </p>
            <div className="cta-buttons slide-up">
              <Link to="/contact" className="cta-btn-primary">Get in Touch</Link>
              <a href="https://wa.me/yourphonenumber" target="_blank" rel="noopener noreferrer" className="cta-btn-whatsapp">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;