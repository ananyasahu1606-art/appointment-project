import { Link } from 'react-router-dom';
import './About.css';
import { Target, Lightbulb, TreeEvergreen, UsersThree, Certificate, Recycle, Globe, Factory } from '@phosphor-icons/react';

const About = () => {
  return (
    <div className="about-page">

      {/* Page Hero */}
      <div className="about-hero-banner">
        <div className="container">

          <h1>Pioneering Sustainable<br /><span className="about-hero-accent">Hydration Solutions</span></h1>
          <p>We are TrueNorth Group India's premier manufacturer of sustainable, premium-quality water bottles trusted by 500+ businesses worldwide.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2 about-story">
            <div className="story-img">
              <img src="/factory.webp" alt="State of the art manufacturing facility" />
            </div>
            <div className="story-content">
              <h2>From a Simple Mission to a Global Operation</h2>
              <p>Founded in 2011, TrueNorth Group began with a single, powerful mission: to replace single-use plastics with beautiful, durable, and highly functional reusable water bottles. What started as a small production unit in New Delhi has grown into one of India's most trusted hydration manufacturers.</p>
              <p style={{ marginTop: 16 }}>Today, our state-of-the-art facility spans over 50,000 sq. ft., employs 300+ skilled professionals, and produces over 50,000 bottles per month. We serve corporate giants, retail chains, gyms, hospitals, and government institutions across 20+ countries.</p>
              <p style={{ marginTop: 16 }}>We combine advanced engineering with meticulous design because we believe a great bottle doesn't just hold water, it represents your brand.</p>

              <div className="stats-row">
                <div className="stat-card">
                  <h3 className="text-secondary">10M+</h3>
                  <p>Bottles Sold</p>
                </div>
                <div className="stat-card">
                  <h3 className="text-secondary">500+</h3>
                  <p>Partners</p>
                </div>
                <div className="stat-card">
                  <h3 className="text-secondary">100%</h3>
                  <p>Eco-Friendly</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Standards */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Certifications & Standards</h2>
            <p>We hold the industry's most respected certifications, ensuring every product we manufacture meets the highest global standards.</p>
          </div>
          <div className="cert-grid">
            <div className="cert-card">
              <Certificate size={48} color="var(--color-secondary)" weight="duotone" />
              <h4>ISO 9001:2015</h4>
              <p>Internationally recognized quality management system certification.</p>
            </div>
            <div className="cert-card">
              <Recycle size={48} color="var(--color-secondary)" weight="duotone" />
              <h4>BPA-Free Certified</h4>
              <p>All plastics used are independently verified to be free from BPA and harmful chemicals.</p>
            </div>
            <div className="cert-card">
              <Factory size={48} color="var(--color-secondary)" weight="duotone" />
              <h4>Food Grade Compliant</h4>
              <p>Materials and processes meet FSSAI and international food-contact safety regulations.</p>
            </div>
            <div className="cert-card">
              <Globe size={48} color="var(--color-secondary)" weight="duotone" />
              <h4>Export Registered</h4>
              <p>Registered exporter with DGFT with a proven track record of international shipments to 20+ countries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase Manufacturing Excellence */}
      <div className="about-img-banner">
        <img src="/manufacturing.webp" alt="TrueNorth Group ISO-certified manufacturing facility" />
        <div className="about-img-overlay">

          <h3>50,000+ sq. ft. State-of-the-Art Manufacturing Plant</h3>
          <p>300+ skilled professionals. 50,000 bottles/month capacity. Zero-defect quality culture.</p>
        </div>
      </div>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Core Values</h2>
            <p>The principles that guide every decision we make from the materials we source to the promises we keep.</p>
          </div>
          <div className="grid grid-cols-4 mt-40">
            <div className="value-card card">
              <Target size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Precision</h3>
              <p>Every bottle is crafted to exact specifications. No compromises on dimensions, finish, or performance.</p>
            </div>
            <div className="value-card card">
              <TreeEvergreen size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Sustainability</h3>
              <p>Committed to zero-waste manufacturing processes and promoting reusable alternatives to single-use plastic.</p>
            </div>
            <div className="value-card card">
              <Lightbulb size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Innovation</h3>
              <p>Constant R&D to improve thermal performance, ergonomics, and sustainable materials for the next generation of bottles.</p>
            </div>
            <div className="value-card card">
              <UsersThree size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Partnership</h3>
              <p>We grow when our clients grow. Every client gets a dedicated team committed to their long-term success.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-wrapper" style={{ padding: '60px 0 100px 0', backgroundColor: 'var(--color-bg-main)' }}>
        <div className="container">
          <div className="about-cta-section">
            <div className="about-cta-inner">
              <div>
                <h2>Ready to Partner With Us?</h2>
                <p>Let's discuss how TrueNorth Group can become your trusted hydration manufacturing partner.</p>
              </div>
              <Link to="/contact" className="btn about-cta-btn">Get a Free Quote</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
