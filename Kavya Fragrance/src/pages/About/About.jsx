import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import aboutBanner from '../../assets/banner2.jpg';
import homeAboutImg from '../../assets/home about.jpg';
import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <div className="about-container">
      <Helmet>
        <title>
          About Kavya Fragrances | Luxury Perfume Store in Mumbai & Palghar
        </title>

        <meta
          name="description"
          content="Learn about Kavya Fragrances – a premium perfume and air freshener brand serving Mumbai and Palghar for over 15 years. Discover our heritage, quality standards, and vision."
        />

        <link
          rel="canonical"
          href="https://www.kavyafragrances.com/about"
        />

        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Kavya Fragrances",
              "url": "https://www.kavyafragrances.com",
              "logo": "https://www.kavyafragrances.com/logo.png",
              "description": "Premium perfume and air freshener brand serving Mumbai and Palghar.",
              "areaServed": ["Mumbai", "Palghar"],
              "foundingDate": "2010"
            }
          `}
          </script>
      </Helmet>
      {/* SECTION 1: HERO - SEO Optimized for Mumbai & Palghar */}
      <section className="about-hero-section">
        <div className="about-hero-banner-wrapper">
          <img 
            src={aboutBanner} 
            alt="Kavya Fragrances - Premium Perfumes and Air Fresheners in Mumbai" 
            className="about-hero-bg-image" 
          />
          
          <div className="about-hero-content-overlay">
            <div className="about-hero-text-box">
              <h1 className="about-hero-title slide-right">About Kavya Fragrances</h1>
              <div className="about-hero-divider expand"></div>
              
              <h2 className="about-hero-tagline slide-up">
                Defining Luxury Fragrances in <br />
                <span className="gold-text">Mumbai & Palghar</span>
              </h2>
              
              <p className="about-hero-description fade-in">
                With over 15 years of expertise, we bring the finest aromatic 
                craftsmanship to the heart of Maharashtra. Our scents are 
                designed for those who appreciate the finer things in life.
              </p>

              <div className="fade-in">
                <Link to="/products" className="about-hero-button">View Collections</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR STORY / JOURNEY */}
      <section className="about-story-section">
        <div className="about-story-container">
          <div className="about-story-content">
            
            {/* Left Side: Text Content */}
            <div className="about-story-text slide-right">
              <span className="gold-subtitle">15+ Years of Excellence</span>
              <h2 className="story-title">Crafting the Essence of <span className="gold-text">Maharashtra</span></h2>
              <div className="small-divider"></div>
              <p className="story-para">
                Established in the heart of the region, Kavya Fragrances, a leading perfume store in Mumbai and Palghar, began with a simple vision: to bring world-class luxury scents to every home in <strong>Mumbai and Palghar</strong>.
              </p>
              <p className="story-para">
                We specialize in premium apparel perfumes and home air fresheners that transform environments. Every bottle is a testament to our commitment to quality.
              </p>
              
              <div className="story-stats">
                <div className="stat-item">
                  <h4>100%</h4>
                  <p>Pure Essence</p>
                </div>
                <div className="stat-item">
                  <h4>50+</h4>
                  <p>Scent Profiles</p>
                </div>
              </div>
            </div>

            {/* Right Side: Featured Image (Fixed the error here) */}
            <div className="about-story-image-box slide-up">
              <div className="image-frame">
                <img 
                  src={homeAboutImg} 
                  alt="Premium perfume and air freshener collection by Kavya Fragrances in Mumbai" 
                  className="story-featured-img" 
                />
                <div className="frame-accent"></div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* SECTION 3: PREMIUM QUALITY PILLARS */}
      <section className="about-pillars-section">
        <div className="pillars-container">
          <div className="pillars-header fade-in">
            <h2 className="pillars-main-title">The <span className="gold-text">Kavya</span> Standard</h2>
            <p className="pillars-sub-title">Excellence delivered across the Mumbai Metropolitan Region</p>
          </div>

          <div className="pillars-grid">
            {/* Pillar 1 */}
            <div className="pillar-card slide-up-delay-1">
              <div className="pillar-visual">
                <div className="circle-border"></div>
                <span className="pillar-number">01</span>
              </div>
              <h3>Master Blending</h3>
              <p>Our fragrances are curated by expert perfumers using top-tier ingredients sourced for their longevity and depth.</p>
            </div>

            {/* Pillar 2 */}
            <div className="pillar-card slide-up-delay-2">
              <div className="pillar-visual">
                <div className="circle-border"></div>
                <span className="pillar-number">02</span>
              </div>
              <h3>Local Expertise</h3>
              <p>Deeply rooted in Palghar, we understand the regional climate to create scents that stay fresh even in humidity.</p>
            </div>

            {/* Pillar 3 */}
            <div className="pillar-card slide-up-delay-3">
              <div className="pillar-visual">
                <div className="circle-border"></div>
                <span className="pillar-number">03</span>
              </div>
              <h3>Sustainable Luxury</h3>
              <p>Premium doesn't have to mean harmful. We use non-toxic, IFRA-compliant formulations for your safety.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: MISSION & REGIONAL IMPACT */}
      <section className="about-mission-section">
        <div className="mission-container">
          <div className="mission-content-grid">
            
            {/* Left: Mission Statement with Reveal Animation */}
            <div className="mission-statement-box fade-in">
              <span className="gold-subtitle">Our Vision</span>
              <h2 className="mission-title">Scenting Every <br/> <span className="gold-text">Corner of Maharashtra</span></h2>
              <p className="mission-desc">
                Our mission is simple: To redefine luxury by making world-class fragrances accessible. We blend traditional Indian aromatic wisdom with modern science to create products that resonate with the spirit of Mumbai.
              </p>
              
              {/* Interactive Milestone List */}
              <div className="milestone-list">
                <div className="milestone-item slide-right">
                  <div className="milestone-dot"></div>
                  <span>Pioneering Long-Lasting Formulations</span>
                </div>
                <div className="milestone-item slide-right" style={{animationDelay: '0.2s'}}>
                  <div className="milestone-dot"></div>
                  <span>Serving 10,000+ Happy Households</span>
                </div>
                <div className="milestone-item slide-right" style={{animationDelay: '0.4s'}}>
                  <div className="milestone-dot"></div>
                  <span>IFRA Standard Quality Assurance</span>
                </div>
              </div>
            </div>

            {/* Right: Regional Reach Cards (Interactive) */}
            <div className="region-grid">
              <div className="region-card slide-up">
                <h3>Mumbai</h3>
                <p>Strategic distribution centers ensuring same-day luxury.</p>
                <div className="card-bg-icon">MMR</div>
              </div>
              <div className="region-card slide-up" style={{animationDelay: '0.3s'}}>
                <h3>Palghar</h3>
                <p>Our roots and manufacturing excellence hub.</p>
                <div className="card-bg-icon">PHR</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: CALL TO ACTION (CTA) */}
      <section className="about-cta-section fade-in">
        <div className="cta-overlay"></div>
        <div className="cta-content">
          <h2>Experience the <span className="gold-text">Kavya</span> Essence</h2>
          <p>Join thousands of satisfied customers in Mumbai & Palghar.</p>
          <Link to="/contact" className="about-hero-button">Get In Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default About;