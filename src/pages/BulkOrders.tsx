import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './BulkOrders.css';
import { ShieldCheck, Truck, PencilLine, PhoneCall, Handshake, ClipboardText, Cube, Package } from '@phosphor-icons/react';

const BulkOrders = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#quote-form') {
      setTimeout(() => {
        const element = document.getElementById('quote-form');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bulk-page">

      {/* Page Hero */}
      <div className="bulk-hero-banner">
        <div className="container">
          <h1>Corporate & Bulk Orders</h1>
          <p>Partner with TrueNorth Group for high-quality, customized hydration solutions at scale. Trusted by 500+ corporate clients across 20+ countries.</p>
          <div className="bulk-hero-stats">
            <div className="bulk-hero-stat"><h3>500+</h3><p>Clients</p></div>
            <div className="bulk-hero-stat"><h3>50k+</h3><p>Bottles/Month Capacity</p></div>
            <div className="bulk-hero-stat"><h3>100%</h3><p>Quality Assured</p></div>
            <div className="bulk-hero-stat"><h3>20+</h3><p>Countries Served</p></div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>How Bulk Ordering Works</h2>
            <p>A simple, transparent process designed to get your order right the first time.</p>
          </div>
          <div className="timeline-wrapper">
            <div className="premium-timeline">
              <svg className="timeline-svg" viewBox="0 0 240 760" width="240" height="760">
                <defs>
                  <linearGradient id="timeline-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2"/>
                    <stop offset="50%" stopColor="#60A5FA" stopOpacity="1"/>
                    <stop offset="100%" stopColor="#2563EB" stopOpacity="0.2"/>
                  </linearGradient>
                  <filter id="glow-line" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                <path 
                  id="curve-path" 
                  d="M 64,64 C 64,164 164,164 164,264 C 164,364 64,364 64,464 C 64,564 164,564 164,664" 
                  fill="none" 
                  stroke="url(#timeline-grad)" 
                  strokeWidth="4" 
                  strokeLinecap="round" 
                  className="base-line"
                />
                
                <circle r="6" fill="#FFFFFF" filter="url(#glow-line)">
                  <animateMotion dur="5s" repeatCount="indefinite">
                    <mpath href="#curve-path" />
                  </animateMotion>
                </circle>
              </svg>

              <div className="step-card step-card-1 reveal-on-scroll">
                <div className="premium-icon"><PhoneCall size={32} weight="fill" /></div>
                <div className="step-content">
                  <span className="step-num">Step 1</span>
                  <h4>Free Consultation</h4>
                  <p>Submit your inquiry and our sales team will contact you within 24 hours to understand your exact requirements and budget.</p>
                </div>
              </div>

              <div className="step-card step-card-2 reveal-on-scroll" style={{ transitionDelay: '0.1s' }}>
                <div className="premium-icon"><ClipboardText size={32} weight="fill" /></div>
                <div className="step-content">
                  <span className="step-num">Step 2</span>
                  <h4>Sampling & Artwork Approval</h4>
                  <p>We produce a physical sample with your branding for approval before committing to mass production. No surprises.</p>
                </div>
              </div>

              <div className="step-card step-card-3 reveal-on-scroll" style={{ transitionDelay: '0.2s' }}>
                <div className="premium-icon"><Cube size={32} weight="fill" /></div>
                <div className="step-content">
                  <span className="step-num">Step 3</span>
                  <h4>Mass Production</h4>
                  <p>Once approved, we begin full production in our ISO 9001-certified facility with regular progress updates sent to you.</p>
                </div>
              </div>

              <div className="step-card step-card-4 reveal-on-scroll" style={{ transitionDelay: '0.3s' }}>
                <div className="premium-icon"><Package size={32} weight="fill" /></div>
                <div className="step-content">
                  <span className="step-num">Step 4</span>
                  <h4>Packaging & Delivery</h4>
                  <p>Your order is carefully packed according to your specifications and shipped with full insurance and tracking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Showcase: Premium Branded Bottles */}
      <div className="bulk-img-banner">
        <img src="/branded_bottles.webp" alt="Premium custom branded water bottles by TrueNorth Group" />
        <div className="bulk-img-overlay">

          <h3>Your Logo. Our Craftsmanship.</h3>
          <p>From laser engraving to UV digital print every bottle tells your brand's story.</p>
        </div>
      </div>

      {/* Main Content: Services + Quote Form */}
      <section className="section" id="quote-form">
        <div className="container">
          <div className="grid grid-cols-2 bulk-content">
            <div className="bulk-info">
              <h2>Our Services</h2>
              <p style={{ color: 'var(--color-text-light)', marginBottom: 32, lineHeight: 1.7 }}>
                We offer a complete end-to-end manufacturing and branding solution. From your first sketch to the final delivery, TrueNorth is your single point of contact.
              </p>
              <div className="service-item">
                <PencilLine size={32} color="var(--color-secondary)" weight="duotone" />
                <div>
                  <h4>Custom Logo & Branding</h4>
                  <p>Laser engraving, silk screen printing, and UV color printing for your brand across all bottle types.</p>
                </div>
              </div>
              <div className="service-item">
                <ShieldCheck size={32} color="var(--color-secondary)" weight="duotone" />
                <div>
                  <h4>OEM & Private Label</h4>
                  <p>Full manufacturing support from mold design to final packaging. Your brand, our factory.</p>
                </div>
              </div>
              <div className="service-item">
                <Truck size={32} color="var(--color-secondary)" weight="duotone" />
                <div>
                  <h4>Reliable Pan-India & Global Logistics</h4>
                  <p>Fast, fully-insured shipping across India and international export to 20+ countries with complete documentation support.</p>
                </div>
              </div>
              <div className="service-item">
                <Handshake size={32} color="var(--color-secondary)" weight="duotone" />
                <div>
                  <h4>Dedicated Account Manager</h4>
                  <p>Every client gets a dedicated account manager as their single point of contact throughout the order lifecycle.</p>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="trust-badges">
                <div className="trust-badge">✅ ISO 9001 Certified</div>
                <div className="trust-badge">✅ BPA-Free Materials</div>
                <div className="trust-badge">✅ Zero Defect Policy</div>
                <div className="trust-badge">✅ On-Time Delivery Guarantee</div>
              </div>
            </div>

            <div className="bulk-form-container card">
              <h2>Request a Bulk Quote</h2>
              <p style={{ color: 'var(--color-text-light)', marginBottom: 24, fontSize: '0.95rem' }}>Fill in your requirements below and we'll respond within 24 hours with a detailed quotation.</p>
              <form className="bulk-form" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2">
                  <div className="input-group">
                    <label className="input-label">First Name</label>
                    <input type="text" className="input-field" placeholder="John" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Last Name</label>
                    <input type="text" className="input-field" placeholder="Doe" />
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Company Name</label>
                  <input type="text" className="input-field" placeholder="Acme Corp" />
                </div>
                <div className="grid grid-cols-2">
                  <div className="input-group">
                    <label className="input-label">Email Address</label>
                    <input type="email" className="input-field" placeholder="john@acme.com" />
                  </div>
                  <div className="input-group">
                    <label className="input-label">Phone Number</label>
                    <input type="tel" className="input-field" placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="input-group">
                  <label className="input-label">Product of Interest</label>
                  <select className="input-field">
                    <option>Stainless Steel Bottles</option>
                    <option>Vacuum Insulated Bottles</option>
                    <option>Sports & Gym Bottles</option>
                    <option>Copper Bottles</option>
                    <option>Corporate Gift Sets</option>
                    <option>Custom OEM Project</option>
                  </select>
                </div>
                <div className="input-group">
                  <label className="input-label">Estimated Quantity</label>
                  <input type="number" className="input-field" placeholder="e.g. 1000" />
                </div>
                <div className="input-group">
                  <label className="input-label">Additional Requirements</label>
                  <textarea className="input-field" rows={4} placeholder="Describe your custom branding needs, packaging preferences, or any specific requests..."></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-full">Submit Request</button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default BulkOrders;
