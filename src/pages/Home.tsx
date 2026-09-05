import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Factory, Handshake, TrendUp, Star, Package, CheckCircle } from '@phosphor-icons/react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section Clean Split Layout */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">Premium Water Bottles. <br /><span className="hero-title-accent">Built for Your Brand.</span></h1>
            <p className="hero-subtitle">From 500 units to 500,000 TrueNorth Group delivers custom-branded, food-grade water bottles with unmatched quality and on-time delivery across India and globally.</p>
            <ul className="hero-checklist">
              <li><CheckCircle size={20} weight="fill" color="var(--color-secondary)" /> ISO 9001 Certified Manufacturing</li>
              <li><CheckCircle size={20} weight="fill" color="var(--color-secondary)" /> MOQ Starting at 100 Units</li>
              <li><CheckCircle size={20} weight="fill" color="var(--color-secondary)" /> Free Custom Branding on Bulk Orders</li>
            </ul>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-outline">Browse Products</Link>
            </div>
          </div>
          <div className="hero-image">
            <img src="/hero_banner.webp" alt="Premium Branded Water Bottles by TrueNorth Group" />
          </div>
        </div>
      </section>

      {/* Client Marquee */}
      <div className="marquee-wrapper">
        <div className="marquee-content">
          <div className="marquee">
            <span>TRUSTED BY TOP BRANDS WORLDWIDE &nbsp;&nbsp;•&nbsp;&nbsp; OEM PARTNERS IN 20+ COUNTRIES &nbsp;&nbsp;•&nbsp;&nbsp; 50M+ BOTTLES MANUFACTURED &nbsp;&nbsp;•&nbsp;&nbsp; ISO 9001 CERTIFIED &nbsp;&nbsp;•&nbsp;&nbsp; SUSTAINABLE MANUFACTURING &nbsp;&nbsp;•&nbsp;&nbsp; TRUSTED BY TOP BRANDS WORLDWIDE &nbsp;&nbsp;•&nbsp;&nbsp; OEM PARTNERS IN 20+ COUNTRIES &nbsp;&nbsp;•&nbsp;&nbsp; 50M+ BOTTLES MANUFACTURED &nbsp;&nbsp;•&nbsp;&nbsp; ISO 9001 CERTIFIED &nbsp;&nbsp;•&nbsp;&nbsp; </span>
          </div>
          <div className="marquee" aria-hidden="true">
            <span>TRUSTED BY TOP BRANDS WORLDWIDE &nbsp;&nbsp;•&nbsp;&nbsp; OEM PARTNERS IN 20+ COUNTRIES &nbsp;&nbsp;•&nbsp;&nbsp; 50M+ BOTTLES MANUFACTURED &nbsp;&nbsp;•&nbsp;&nbsp; ISO 9001 CERTIFIED &nbsp;&nbsp;•&nbsp;&nbsp; SUSTAINABLE MANUFACTURING &nbsp;&nbsp;•&nbsp;&nbsp; TRUSTED BY TOP BRANDS WORLDWIDE &nbsp;&nbsp;•&nbsp;&nbsp; OEM PARTNERS IN 20+ COUNTRIES &nbsp;&nbsp;•&nbsp;&nbsp; 50M+ BOTTLES MANUFACTURED &nbsp;&nbsp;•&nbsp;&nbsp; ISO 9001 CERTIFIED &nbsp;&nbsp;•&nbsp;&nbsp; </span>
          </div>
        </div>
      </div>

      {/* Featured Categories */}
      <section className="section section-light categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Product Categories</h2>
            <Link to="/products" className="btn btn-outline">See All</Link>
          </div>
          <div className="grid grid-cols-3">
            <div className="category-card card">
              <div className="category-img">
                <img src="/stainless.webp" alt="Stainless Steel" />
              </div>
              <div className="category-info">
                <h3>Stainless Steel</h3>
                <p>Durable, eco-friendly hydration.</p>
              </div>
            </div>
            <div className="category-card card">
              <div className="category-img">
                <img src="/vacuum.webp" alt="Vacuum Insulated" />
              </div>
              <div className="category-info">
                <h3>Vacuum Insulated</h3>
                <p>Keeps drinks hot or cold for 24h.</p>
              </div>
            </div>
            <div className="category-card card">
              <div className="category-img">
                <img src="/sports.webp" alt="Sports & Gym" />
              </div>
              <div className="category-info">
                <h3>Sports & Gym</h3>
                <p>Performance bottles for active living.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="section highlights-section section-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Why Partner With TrueNorth Group?</h2>
            <p>Industry-leading manufacturing capabilities tailored to your business needs.</p>
          </div>
          <div className="grid grid-cols-4 highlights-grid">
            <div className="highlight-card card">
              <Factory size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>OEM & Private Label</h3>
              <p>Full-scale manufacturing with your brand identity and custom specifications.</p>
            </div>
            <div className="highlight-card card">
              <ShieldCheck size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Premium Quality</h3>
              <p>Food-grade stainless steel, copper, and BPA-free plastics built to last.</p>
            </div>
            <div className="highlight-card card">
              <Truck size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Fast Delivery</h3>
              <p>Streamlined logistics ensuring on-time delivery across the country.</p>
            </div>
            <div className="highlight-card card">
              <Handshake size={48} color="var(--color-secondary)" weight="duotone" />
              <h3>Custom Branding</h3>
              <p>Precision logo printing, laser engraving, and custom packaging solutions.</p>
            </div>
          </div>
        </div>
      </section>



      {/* Premium Gifting Image Banner */}
      <div className="home-img-banner">
        <img src="/gifting.webp" alt="Premium corporate gift water bottles by TrueNorth Group" />
        <div className="home-img-overlay">

          <h3>Make Every Gift Unforgettable.</h3>
          <p>Elegant, custom-engraved premium bottles in luxury gift packaging perfect for clients, employees, and events.</p>
        </div>
      </div>

      {/* How You Benefit Section */}
      <section className="section benefits-section">
        <div className="container">
          <div className="section-header text-center">
            <h2>How You Benefit</h2>
            <p>We focus on maximizing your success. Here is what you gain by choosing TrueNorth Group.</p>
          </div>
          <div className="grid grid-cols-3 benefits-grid">
            <div className="benefit-card card">
              <div className="benefit-card-img">
                <img src="/benefit_pricing.webp" alt="Cost-effective bulk pricing" />
              </div>
              <div className="benefit-card-body">
                <div className="icon-wrapper">
                  <TrendUp size={40} color="var(--color-bg-white)" weight="fill" />
                </div>
                <h3>Cost-Effective Bulk Pricing</h3>
                <p>Direct-from-factory pricing ensures you get the best margins possible for retail or corporate budgets without sacrificing quality.</p>
              </div>
            </div>
            <div className="benefit-card card">
              <div className="benefit-card-img">
                <img src="/benefit_brand.webp" alt="Elevate your brand" />
              </div>
              <div className="benefit-card-body">
                <div className="icon-wrapper">
                  <Star size={40} color="var(--color-bg-white)" weight="fill" />
                </div>
                <h3>Elevate Your Brand</h3>
                <p>Premium aesthetics and high-end materials mean your custom-branded bottles reflect excellence to your clients and employees.</p>
              </div>
            </div>
            <div className="benefit-card card">
              <div className="benefit-card-img">
                <img src="/benefit_supply.webp" alt="Hassle-free supply chain" />
              </div>
              <div className="benefit-card-body">
                <div className="icon-wrapper">
                  <Package size={40} color="var(--color-bg-white)" weight="fill" />
                </div>
                <h3>Hassle-Free Supply Chain</h3>
                <p>From design to delivery, we manage the entire manufacturing and logistics process so you don't have to worry about delays.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-wrapper" style={{ padding: '60px 0 100px 0', backgroundColor: 'var(--color-bg-main)' }}>
        <div className="container">
          <div className="cta-section">
            <div className="cta-inner">
              <div>
                <h2>Ready to Start Your Bulk Order?</h2>
                <p>Join 500+ businesses across India who trust TrueNorth Group for their hydration needs.</p>
              </div>
              <Link to="/bulk-orders#quote-form" className="btn btn-secondary cta-btn">Get a Free Quote Today</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
