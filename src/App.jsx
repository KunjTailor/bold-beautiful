import React from 'react';

function App() {
  return (
    <>
      {/* Navigation */}
      <nav className="navbar container">
        <div className="logo">Bold & Beautiful</div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#consultations">Consultations</a>
          <a href="#wellness">Wellness</a>
        </div>
        <span className="btn btn-primary btn-sm header-btn btn-disabled">Book Appointment</span>
      </nav>

      {/* 1. Hero Section */}
      <section className="hero container">
        <div className="hero-inner">
          <div className="hero-content">
            <span className="hero-eyebrow">Healthy Hair Starts Here</span>
            <h1 className="hero-title">Salon Care, Hair & Scalp Support, and Wellness Guidance — All&nbsp;in&nbsp;One&nbsp;Place</h1>
            <p className="hero-subtitle">
              Whether you're booking a styling appointment, exploring scalp and hair support, or learning about the Total You Wellness Program — your journey starts here.
            </p>
            <div className="hero-actions">
              <span className="btn btn-primary btn-disabled">
                Book Appointment
              </span>
              <span className="btn btn-secondary btn-disabled">
                Free Discovery Call
              </span>
            </div>
            <div>
              <a href="#wellness" className="hero-link">
                Explore the Wellness Program <span className="hero-link-arrow">→</span>
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <img
                src="/founder.png"
                alt="Shameika Bolden Phillips — Licensed Cosmetologist and Functional Trichologist"
              />
              <div className="hero-floating-badge">
                <div className="badge-icon">✦</div>
                <div className="badge-text">
                  20+ Years<span>of Expert Hair Care</span>
                </div>
              </div>
            </div>
            <div className="hero-accent-box" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. Three Clear Path Cards */}
      <section className="paths-section container">
        <div className="paths-section-header">
          <span className="section-label">Your Path</span>
          <h2>Three Ways to Get Started</h2>
          <p>Choose the experience that fits where you are in your hair journey.</p>
        </div>
        <div className="paths-grid">
          {/* Card 1 */}
          <div className="path-card">
            <div className="path-card-icon">✂️</div>
            <h3 className="path-card-title">Salon Services</h3>
            <p className="path-card-text">
              Haircuts, color, silk press, locs, extensions, and styling in a warm Downingtown studio.
            </p>
            <div className="path-card-detail">
              Silk Press $85+ · Hair Cut $45+ · Full Color $185+
            </div>
            <span className="btn btn-secondary btn-block btn-sm btn-disabled">Book Salon Services</span>
          </div>

          {/* Card 2 */}
          <div className="path-card path-card-featured">
            <div className="path-card-icon">🌿</div>
            <h3 className="path-card-title">Hair & Scalp Support</h3>
            <p className="path-card-text">
              Consultation-based support for scalp concerns, hair loss questions, and personalized next steps.
            </p>
            <div className="path-card-detail">
              Scalp Analysis $50+ · Hair Loss Consultation $400
            </div>
            <a href="#consultations" className="btn btn-primary btn-block btn-sm">View Consultations</a>
          </div>

          {/* Card 3 */}
          <div className="path-card" id="wellness">
            <div className="path-card-icon">🧘</div>
            <h3 className="path-card-title">Total You Wellness</h3>
            <p className="path-card-text">
              A wellness-centered path supporting hair, scalp, and overall health through a holistic approach.
            </p>
            <div className="path-card-detail">
              A transformative 120-day journey towards holistic healing
            </div>
            <a href="#wellness" className="btn btn-secondary btn-block btn-sm">Learn About Wellness</a>
          </div>
        </div>
      </section>

      {/* 3. Trust Strip */}
      <section className="trust-strip">
        <div className="container trust-content">
          <div className="trust-item">
            <span className="trust-icon">✦</span> 20+ Years Experience
          </div>
          <div className="trust-item">
            <span className="trust-icon">◎</span> Online Booking
          </div>
          <div className="trust-item">
            <span className="trust-icon">◇</span> Downingtown, PA
          </div>
          <div className="trust-item">
            <span className="trust-icon">♡</span> Real Client Reviews
          </div>
        </div>
      </section>

      {/* 4. Founder Section */}
      <section id="about" className="section founder-section">
        <div className="container">
          <div className="founder">
            <div className="founder-image-wrapper">
              <div className="founder-image-frame">
                <img
                  src="/founder.png"
                  alt="Shameika Bolden Phillips — Licensed Cosmetologist, Functional Trichologist"
                  className="founder-image"
                />
              </div>
              <div className="founder-accent" aria-hidden="true" />
            </div>
            <div className="founder-content">
              <span className="founder-label">Meet the Founder</span>
              <h2 className="founder-title">Shameika Bolden Phillips</h2>
              <p className="founder-bio">
                With over 20 years of experience, Shameika brings together salon expertise, scalp and hair support, and a more holistic view of care — creating a studio experience that feels personal, supportive, and clear.
              </p>
              <ul className="founder-credentials">
                <li>Licensed Cosmetologist with over 20 years of experience</li>
                <li>Functional Trichologist — American Academy of Hair and Scalp Diseases (AAHSD)</li>
                <li>Certified Holistic Practitioner — American Association of Drugless Practitioners (AADP)</li>
                <li>Warm, welcoming, personalized care for every client</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Services Grid */}
      <section id="services" className="section section-bg">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Menu</span>
            <h2>Salon Services</h2>
            <p>A curated look at what we offer. Visit our booking page for the full menu and current pricing.</p>
          </div>
          <div className="services-grid">
            <div className="service-category">
              <h4>Styling</h4>
              <div className="service-item">
                <span>Silk Press</span>
                <span className="service-price">$85+</span>
              </div>
              <div className="service-item">
                <span>Formal Styling</span>
                <span className="service-price">$120+</span>
              </div>
            </div>

            <div className="service-category">
              <h4>Hair Cutting</h4>
              <div className="service-item">
                <span>Hair Cut</span>
                <span className="service-price">$45+</span>
              </div>
              <div className="service-item">
                <span>Hair Cut & Styling</span>
                <span className="service-price">$125+</span>
              </div>
            </div>

            <div className="service-category">
              <h4>Color</h4>
              <div className="service-item">
                <span>Full Color</span>
                <span className="service-price">$185+</span>
              </div>
              <div className="service-item">
                <span>Partial Highlight</span>
                <span className="service-price">$175+</span>
              </div>
            </div>

            <div className="service-category">
              <h4>Locs & Natural Styling</h4>
              <div className="service-item">
                <span>Starter Locs</span>
                <span className="service-price">$150+</span>
              </div>
              <div className="service-item">
                <span>Loc Maintenance</span>
                <span className="service-price">$120+</span>
              </div>
            </div>

            <div className="service-category">
              <h4>Hair Treatments</h4>
              <div className="service-item">
                <span>Aroma Therapy Protein Treatment</span>
                <span className="service-price">$50</span>
              </div>
              <div className="service-item">
                <span>Aromatherapy Steam Treatment</span>
                <span className="service-price">$50</span>
              </div>
            </div>

            <div className="service-category">
              <h4>Consultations</h4>
              <div className="service-item">
                <span>Scalp Analysis</span>
                <span className="service-price">$50+</span>
              </div>
              <div className="service-item">
                <span>Hair Loss Consultation</span>
                <span className="service-price">$400</span>
              </div>
            </div>
          </div>
          <div className="services-cta">
            <span className="btn btn-secondary btn-disabled">View Full Service Menu</span>
          </div>
        </div>
      </section>

      {/* 6. Consultation / Support Section */}
      <section id="consultations" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Support</span>
            <h2>Consultations & Scalp Support</h2>
            <p>Supportive, premium guidance for your unique hair journey.</p>
          </div>
          <div className="consultation-cards">

            <div className="consult-card">
              <h4>Free Discovery Call</h4>
              <div className="consult-price">Free</div>
              <p>Not sure where to start? A quick 15-minute phone call to find the best path or service for you.</p>
              <span className="btn btn-secondary btn-block btn-sm btn-disabled" style={{marginTop: '1.5rem'}}>Schedule Call</span>
            </div>

            <div className="consult-card consult-card-highlight">
              <h4>Scalp Analysis Consultation</h4>
              <div className="consult-price">$50+</div>
              <p>An initial look to understand your current scalp health and plan the right next steps.</p>
              <span className="btn btn-primary btn-block btn-sm btn-disabled" style={{marginTop: '1.5rem'}}>Book Analysis</span>
            </div>

            <div className="consult-card">
              <h4>Hair Loss Consultation</h4>
              <div className="consult-price">$400</div>
              <p>A comprehensive 120-minute session — a deeper dive into your hair history and health.</p>
              <ul className="consult-list">
                <li>Scalp analysis</li>
                <li>Zyto Scan</li>
                <li>Post-consultation report</li>
                <li>History & lifestyle survey</li>
                <li>Lab work recommendations</li>
              </ul>
              <span className="btn btn-secondary btn-block btn-sm btn-disabled" style={{marginTop: '1.5rem'}}>Book Consultation</span>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Testimonial Preview */}
      <section id="gallery" className="section section-bg">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Testimonials</span>
            <h2>What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">Quick service and such a welcoming experience. I felt completely comfortable from the moment I walked in.</p>
              <div className="testimonial-author">Recent Client</div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">Gave me so much confidence after my cut. My hair has truly never looked this good or felt this healthy.</p>
              <div className="testimonial-author">Salon Guest</div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">Their healthy-hair focus is exactly what I was looking for. I trust Shameika and the team long-term.</p>
              <div className="testimonial-author">Long-Term Client</div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Contact / CTA Band */}
      <section id="contact" className="cta-band">
        <div className="container">
          <div className="section-divider" />
          <h2>Healthy Hair Starts Here</h2>
          <p>Choose the path that fits you best — salon appointment, consultation, or wellness support.</p>
          <div className="hero-actions">
            <span className="btn btn-primary btn-disabled">Book Appointment</span>
            <span className="btn btn-secondary btn-disabled">Schedule Discovery Call</span>
          </div>
          <div className="contact-info-band">
            <div className="contact-info-item">
              <a href="tel:610-679-5023">610-679-5023</a>
            </div>
            <div className="contact-info-item">
              <a href="mailto:boldandbeautifulsalon@gmail.com">boldandbeautifulsalon@gmail.com</a>
            </div>
            <div className="contact-info-item">
              44 Quarry Road Suite 205B, Downingtown PA
            </div>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h4>Bold & Beautiful Hair Salon</h4>
              <p>
                Salon care, hair & scalp support, and wellness guidance — all in one welcoming place.
              </p>
            </div>
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h5>Connect With Us</h5>
              <ul>
                <li className="footer-contact-item">610-679-5023</li>
                <li className="footer-contact-item">boldandbeautifulsalon@gmail.com</li>
                <li className="footer-contact-item" style={{lineHeight: '1.5', marginTop: 'var(--sp-2)'}}>
                  44 Quarry Road Suite 205B<br/>
                  Brandywine Square Shopping Center<br/>
                  Downingtown PA (Wegmans/DSW)
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Bold & Beautiful Hair Salon. All Rights Reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
