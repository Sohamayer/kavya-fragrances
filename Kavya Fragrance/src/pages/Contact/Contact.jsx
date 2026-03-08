import React, { useState } from "react";
import "./Contact.css";
import contactBanner from "../../assets/banner2.jpg";
import { Helmet } from "react-helmet-async";

function Contact() {
  const [ formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "",
    message: ""
  }); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("Message sent successfully!");

        // Reset form properly
        setFormData({
          name: "",
          email: "",
          inquiryType: "",
          message: ""
        });
      } 
      else {
        alert("Something went wrong.");
      }
    } 
    catch (error) {
      console.error(error);
    }
  };

  // --- AI SCENT EXPERT STATE ---
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiConsultation = async (e) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    setIsAiLoading(true);
    setAiResponse("");

    try {
      const response = await fetch("http://localhost:5000/api/ai-consultation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userQuery: aiQuery }),
      });

      const data = await response.json();

      if (data.success) {
        setAiResponse(data.recommendation);
      } else {
        setAiResponse("We are unable to generate a recommendation at this time.");
      }
    } catch (error) {
      console.error(error);
      setAiResponse("Server error. Please try again later.");
    }

    setIsAiLoading(false);
  };

  return (
    <div className="contact-page-container">
      <Helmet>
        <title>Contact Kavya Fragrances | Perfumes in Mumbai</title>
        <meta 
          name="description" 
          content="Contact Kavya Fragrances in Mumbai for bulk perfume orders, corporate gifting, and premium air fresheners."
        />
        <link 
          rel="canonical" 
          href="https://www.kavyafragrances.com/contact"
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "How long do Kavya apparel perfumes last?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Our premium apparel perfumes typically last 8-12 hours depending on the specific scent profile and skin type."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Are your air fresheners IFRA-certified?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, all Kavya air fresheners meet the highest global safety standards and are IFRA-certified for indoor use."
                  }
                }
              ]
            }
          `}
          </script>
      </Helmet>
      {/* SECTION 1: HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-wrapper">
          <img 
            src={contactBanner} 
            alt="Kavya Fragrances Contact" 
            className="contact-hero-bg" 
          />
          
          <div className="contact-hero-overlay">
            <div className="contact-hero-content">
              <span className="contact-pre-title slide-right">Get In Touch</span>
              <h1 className="contact-main-title slide-right">We’d Love to <br /> <span className="gold-text">Hear From You</span></h1>
              <div className="contact-hero-divider expand"></div>
              <p className="contact-hero-subtitle fade-in">
                Have a question about our scents or interested in bulk orders? 
                Reach out to us and experience the essence of Kavya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CONTACT DETAILS & FORM */}
      <section className="contact-details-section">
        <div className="contact-details-container">
          
          <div className="contact-info-grid">
            {/* Left Column: Direct Contact Info */}
            <div className="info-column slide-left">
              <div className="info-header">
                <span className="gold-subtitle">Connect With Us</span>
                <h2>Let’s Start a <br/><span className="gold-text">Conversation</span></h2>
              </div>
              
              <div className="info-cards-stack">
                <div className="info-card">
                  <div className="info-icon">01</div>
                  <div className="info-text">
                    <h4>Visit Our Store</h4>
                    <p>Mumbai, Maharashtra, India</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">02</div>
                  <div className="info-text">
                    <h4>Direct Line</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">03</div>
                  <div className="info-text">
                    <h4>Email Inquiry</h4>
                    <p>info@kavyafragrances.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Premium Form */}
            <div className="form-column slide-right">
              <form className="premium-contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="input-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="John Doe" name="name" value={formData.name} onChange={handleChange} />
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="john@example.com" name="email" value={formData.email} onChange={handleChange} />
                  </div>
                </div>
                
                <div className="input-group">
                  <label>Inquiry Type</label>
                  <select name="inquiryType" value={formData.inquiryType} onChange={handleChange}>
                    <option>Bulk Order Inquiry</option>
                    <option>Product Feedback</option>
                    <option>General Question</option>
                  </select>
                </div> 

                <div className="input-group">
                  <label>Your Message</label>
                  <textarea rows="5" placeholder="How can we help you?" name="message" value={formData.message} onChange={handleChange}></textarea>
                </div>

                <button type="submit" className="submit-gold-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </section>

      {/* SECTION 2.5: AI SCENT EXPERT CONSULTATION */}
      <section className="ai-expert-section">
        <div className="ai-expert-container">
          <div className="ai-expert-glass-panel slide-up">
            
            <div className="ai-expert-header">
              <span className="gold-subtitle fade-in">Personalized Guidance</span>
              <h2 className="ai-main-title slide-right">
                Consult Our <span className="gold-text">Scent Expert</span>
              </h2>
              <p className="ai-description fade-in">
                Describe an occasion, your preferred notes (floral, woody, citrus), 
                or the atmosphere of your space. Our AI-driven sommelier will 
                curate the perfect aromatic profile for you.
              </p>
            </div>

            <div className="ai-interactive-wrapper">
              <form className="ai-query-form" onSubmit={handleAiConsultation}>
                <div className="ai-input-wrapper slide-left">
                  <textarea 
                    placeholder="e.g. I'm looking for a sophisticated woody perfume for a summer wedding in Mumbai..."
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    className="ai-textarea"
                  ></textarea>
                  
                  <button 
                    type="submit" 
                    className={`ai-submit-btn ${isAiLoading ? 'loading' : ''}`}
                    disabled={isAiLoading}
                  >
                    {isAiLoading ? (
                      <span className="ai-loader">Analyzing Fragrance Notes...</span>
                    ) : (
                      "Receive Recommendation"
                    )}
                  </button>
                </div>

                {/* AI RESPONSE DISPLAY */}
                {aiResponse && (
                  <div className="ai-response-container fade-in">
                    <div className="ai-response-header">
                      <span className="ai-sparkle">✨</span>
                      <h5>Expert Curation</h5>
                    </div>
                    <p className="ai-response-text">{aiResponse}</p>
                    <div className="ai-response-footer">
                      <p>Would you like to explore these collections?</p>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Decorative Background Elements */}
            <div className="ai-ambient-glow"></div>
          </div>
        </div>
      </section>
      
      {/* SECTION 3: FREQUENTLY ASKED QUESTIONS */}
      <section className="contact-faq-section">
        <div className="faq-container">
          <div className="faq-header fade-in">
            <span className="gold-subtitle">Common Inquiries</span>
            <h2 className="faq-main-title">Expertly Answered</h2>
            <div className="faq-line"></div>
          </div>

          <div className="faq-grid">
            <div className="faq-item slide-up">
              <details>
                <summary>How long do your apparel perfumes last?</summary>
                <div className="faq-answer">
                  <p>Our premium apparel perfumes are masterfully crafted for longevity, typically lasting 8-12 hours depending on the specific scent profile and skin type.</p>
                </div>
              </details>
            </div>

            <div className="faq-item slide-up">
              <details>
                <summary>Are your air fresheners safe for indoor use?</summary>
                <div className="faq-answer">
                  <p>Absolutely. All Kavya air fresheners are IFRA-certified, ensuring they meet the highest global safety standards for indoor air quality and skin contact.</p>
                </div>
              </details>
            </div>

            <div className="faq-item slide-up">
              <details>
                <summary>Do you offer bulk or corporate gifting?</summary>
                <div className="faq-answer">
                  <p>Yes, we specialize in bespoke aromatic gifting for weddings, corporate events, and luxury hospitality. Please use the form above for bulk inquiries.</p>
                </div>
              </details>
            </div>

            <div className="faq-item slide-up">
              <details>
                <summary>Where is Kavya Fragrances based?</summary>
                <div className="faq-answer">
                  <p>Our creative studio and flagship operations are located in the heart of Mumbai, Maharashtra, serving customers across India.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ARCHITECTURAL LOCATION MAP */}
      <section className="contact-map-section">
        <div className="map-container">
          <div className="map-header fade-in">
            <span className="gold-subtitle">Our Presence</span>
            <h2>Locate Our <span className="gold-text">Studio</span></h2>
            <div className="map-line"></div>
          </div>
          
          <div className="map-wrapper slide-up">
            {/* Dark Overlay for that Premium Look */}
            <div className="map-overlay-tint"></div>
            
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.741097!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }}  
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Kavya Fragrances Location"
            ></iframe> 

            {/* Floating Location Badge */}
            <div className="map-floating-label">
              <span className="location-dot"></span>
              <p>Mumbai, MH</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;