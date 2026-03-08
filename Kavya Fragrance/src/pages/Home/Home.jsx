import React from 'react';
import './Home.css';
import bannerImg from '../../assets/Banner-Image.jpg';
import airFreshenerImg from '../../assets/4.jpg'; 
import perfumeImg from '../../assets/7.jpg';
import featuredperfumes from '../../assets/8.jpg';
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <Helmet>
        <title>
          Kavya Fragrances | Premium Perfume & Air Freshener Store Mumbai and Palghar
        </title>
        {/* Added Open Graph for Social Media SEO */}
        <meta property="og:title" content="Kavya Fragrances | Luxury Perfume Store in Mumbai & Palghar" />
        <meta property="og:description" content="Discover long-lasting perfumes and premium air fresheners in Mumbai and Palghar. 15+ years of craft excellence." />
        <meta property="og:image" content={bannerImg} />
        <meta
          name="description"
          content="Kavya Fragrances is a premium perfume store in Mumbai and Palghar offering luxury perfumes, air fresheners and signature fragrances crafted for long-lasting elegance."
        />

        <meta
          name="keywords"
          content="fragrances, perfumes, perfume store near me, Kavya Fragrances, perfume store in Mumbai, perfume store in Palghar"
        />

        <meta name="author" content="Kavya Fragrances" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "PerfumeStore",
              "name": "Kavya Fragrances",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Your Street Address",
                "addressLocality": "Palghar",
                "addressRegion": "Maharashtra",
                "postalCode": "401404",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 19.6936,
                "longitude": 72.7655
              },
              "url": "https://kavyafragrances.com",
              "telephone": "+91XXXXXXXXXX"
            }
          `}
        </script>
        <link
          rel="canonical"
          href="https://www.kavyafragrances.com/"
        />
      </Helmet>
      {/* SECTION 1: HERO */}
      <section className="hero-section">
        <div className="hero-banner-wrapper">
          <img src={bannerImg} alt="Premium Perfume Collection and Air Fresheners - Kavya Fragrances Mumbai and Palghar" className="hero-bg-image" />
          
          <div className="hero-content-overlay">
            <div className="hero-text-box">
              <h1 className="hero-title slide-right">Kavya Fragrances</h1>
              <div className="hero-divider expand"></div>
              <h2 className="hero-tagline slide-up">
                Premium Perfume Store in Mumbai & Palghar
              </h2>
              <div className="fade-in">
                <Link to="/products" className="hero-button">Explore Collection</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* SECTION 2: THE ART OF ALCHEMY (BRAND STORY) */}
      <section className="alchemy-section">
        <div className="alchemy-container">
          <div className="alchemy-content">
            
            <div className="alchemy-text-box slide-right">
              <span className="gold-subtitle">Established Excellence</span>
              <h2 className="alchemy-title">The Art of <span className="gold-text">Scent Alchemy</span></h2>
              <div className="luxury-divider"></div>
              <p className="alchemy-description">
                At Kavya Fragrances, we believe a scent is more than just a fragrance—it's a silent language. For over 15 years, we have mastered the delicate balance of traditional extraction and modern refinement.
              </p>
              <p className="alchemy-description">
                Every bottle tells a story of hand-picked botanicals, rare essential oils, and a relentless pursuit of the perfect olfactory note.
              </p>
              <p className="alchemy-description">
                Proudly serving customers across Mumbai and Palghar, Kavya Fragrances has become a trusted perfume store for those seeking long-lasting and premium fragrances near them.
              </p>
              <p className='alchemy-description'>
                If you are searching for a perfume store near you in Mumbai or Palghar,
                Kavya Fragrances offers a wide range of premium perfumes and air
                fresheners designed for long-lasting freshness and elegance.
              </p>
              <p className='alchemy-description'>
                Visit our store in Palghar or connect with us for wholesale and retail
                fragrance solutions across Mumbai.
              </p>
              <div className="alchemy-stats">
                <div className="stat-item">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Years of Craft</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Unique Blends</span>
                </div>
              </div>
              <Link to="/about" className="minimal-btn">Our Heritage</Link>
            </div>

            <div className="alchemy-visual-box slide-up">
              <div className="experience-frame">
                {/* Use a scenic or process-related image here */}
                <img src={featuredperfumes} alt="Fragrance Craftsmanship" className="alchemy-img" />
                <div className="frame-border"></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED CATEGORIES */}
      <section className="featured-categories">
        <div className="categories-header">
          <h2 className="section-title">Our Signature Collections</h2>
          <p className="section-subtitle">Exquisite aromatic experiences for your home and lifestyle</p>
        </div>

        <div className="categories-grid">
          {/* Category 1: Air Fresheners */}
          <div className="category-card">
            <div className="category-img-container">
              <img src={airFreshenerImg} alt="Luxury Air Fresheners for Home and Office in Mumbai" className="prod-img" />
              <div className="category-hover-overlay">
                <Link to="/products/air-fresheners" className="view-btn">View All</Link>
              </div>
            </div>
            <div className="category-details">
              <h3>Air Fresheners</h3>
              <p>Natural Sandalwood and floral blends to refresh your space instantly.</p>
            </div>
          </div>

          {/* Category 2: Perfumes */}
          <div className="category-card">
            <div className="category-img-container">
              <img src={perfumeImg} alt="Apparel Perfumes" className="prod-img" />
              <div className="category-hover-overlay">
                <Link to="/products/perfumes" className="view-btn">View All</Link>
              </div>
            </div>
            <div className="category-details">
              <h3>Premium Perfumes</h3>
              <p>Bold, sophisticated apparel perfumes designed for a lasting impression.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE KAVYA ADVANTAGE */}
      <section className="advantage-section">
        <div className="advantage-container">
          
          <div className="advantage-header">
            <h2 className="benefit-main-title slide-right">The Kavya Advantage</h2>
            <p className="benefit-sub-text slide-up">Elevating your lifestyle through the science of scent</p>
            <div className="benefit-accent-line"></div>
          </div>

          <div className="advantage-grid">
            {/* Feature 1 */}
            <div className="advantage-card slide-up">
              <div className="advantage-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </div>
              <h3 className="card-heading">Premium Sourcing</h3>
              <p className="card-description">We extract the purest essences from hand-picked botanicals to create a luxury experience.</p>
            </div>

            {/* Feature 2 */}
            <div className="advantage-card slide-up">
              <div className="advantage-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="card-heading">Enduring Scent</h3>
              <p className="card-description">Our fragrances are engineered for longevity, ensuring your surroundings stay fresh all day.</p>
            </div>

            {/* Feature 3 */}
            <div className="advantage-card slide-up">
              <div className="advantage-icon-box">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 className="card-heading">Certified Safety</h3>
              <p className="card-description">Non-toxic and skin-friendly formulations that meet the highest international safety standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: CUSTOMER VOICES (TESTIMONIALS) */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <div className="testimonials-header">
            <h2 className="reviews-title slide-right">What Our Clients Say</h2>
            <div className="title-underline expand"></div>
          </div>

          <div className="testimonials-grid">
            {/* Review 1 */}
            <div className="testimonial-card slide-up">
              <div className="quote-icon">“</div>
              <p className="testimonial-text">
                "The Sandalwood air freshener is unlike anything I've bought before. It doesn't just mask odors; it creates an atmosphere of pure luxury in my living room."
              </p>
              <div className="reviewer-info">
                <div className="reviewer-line"></div>
                <span className="reviewer-name">Ananya Sharma</span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="testimonial-card slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="quote-icon">“</div>
              <p className="testimonial-text">
                "Kavya's premium perfumes have incredible longevity. I get compliments all day at work. It has truly become my signature scent."
              </p>
              <div className="reviewer-info">
                <div className="reviewer-line"></div>
                <span className="reviewer-name">Vikram Malhotra</span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="testimonial-card slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="quote-icon">“</div>
              <p className="testimonial-text">
                "I appreciate the focus on safety. Knowing these are non-toxic makes me feel much better about using them daily around my kids and pets."
              </p>
              <div className="reviewer-info">
                <div className="reviewer-line"></div>
                <span className="reviewer-name">Priya Patel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: THE LUXURY EXPERIENCE (HIGHLIGHT) */}
      <section className="highlight-section">
        <div className="highlight-container">
          <div className="highlight-content">
            <div className="highlight-text-side slide-right">
              <span className="accent-tag">New Arrival</span>
              <h2 className="highlight-title">Midnight Oud <br /><span className="gold-text">Signature Series</span></h2>
              <p className="highlight-description">
                Experience our most complex creation yet. A deep, woody base notes 
                intertwined with rare Bulgarian Rose and a hint of smoked vanilla. 
                Designed for those who lead with elegance.
              </p>
              <div className="highlight-features">
                <div className="h-feat"><span>✓</span> 24-Hour Wear</div>
                <div className="h-feat"><span>✓</span> Natural Oils</div>
              </div>
              <Link to="/perfumes" className="gold-outline-btn">Discover More</Link>
            </div>
            
            <div className="highlight-image-side slide-up">
              <div className="image-stack-wrapper">
                 {/* This uses your perfume image again or a specific product shot */}
                <img src={featuredperfumes} alt="Midnight Oud" className="main-highlight-img" />
                <div className="image-backdrop"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PERSONALIZED CONSULTATION */}
      <section className="consultation-section">
        <div className="consultation-container">
          <div className="consultation-wrapper">
            
            {/* Left: Interactive Image Collage */}
            <div className="consultation-image-box slide-right">
              <img src={featuredperfumes} alt="Fragrance Collection" className="consult-img-main" />
              <div className="consult-img-accent">
                <img src={airFreshenerImg} alt="Scent Detail" />
              </div>
            </div>

            {/* Right: Focused Text Content */}
            <div className="consultation-text-box slide-up">
              <span className="gold-subtitle">Bespoke Experience</span>
              <h2 className="consult-title">Need Help Choosing Your <span className="gold-text">Signature?</span></h2>
              <p className="consult-description">
                Finding the right fragrance is a personal journey. Whether you are gifting a loved one or refreshing your own space, our experts are here to guide you through our aromatic library.
              </p>
              
              <div className="consult-cta-area">
                <Link to="/contact" className="consult-primary-btn">
                  Get in Touch
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
                <p className="consult-note">Available for wholesale and retail inquiries.</p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Next sections will follow... */}
    </div>
  );
};

export default Home;