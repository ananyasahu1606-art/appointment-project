import './Contact.css';
import { EnvelopeSimple, Phone, MapPin } from '@phosphor-icons/react';

const Contact = () => {
  return (
    <div className="contact-page section">
      <div className="container contact-container">
        
        {/* Left Side: Text and Info */}
        <div className="contact-left">
          <h1 className="contact-heading">
            Get in <span className="text-green">Touch.</span>
          </h1>
          <p className="contact-subheading">
            Ready to upgrade your hydration supply? Our experts are here to help you design the perfect bulk solution.
          </p>

          <div className="contact-info-list">
            <div className="info-item">
              <div className="info-icon">
                <EnvelopeSimple size={24} weight="regular" />
              </div>
              <div className="info-text">
                <h4>Email Us</h4>
                <p>info@truenorthgroup.example.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <Phone size={24} weight="regular" />
              </div>
              <div className="info-text">
                <h4>Call Us</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">
                <MapPin size={24} weight="regular" />
              </div>
              <div className="info-text">
                <h4>Global Headquarters</h4>
                <p>Plot No. 45, Phase II, Industrial Area, New Delhi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="contact-right">
          <div className="contact-form-card">
            <form className="contact-form" onSubmit={e => e.preventDefault()}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="form-group">
                <label>Inquiry Type</label>
                <input type="text" placeholder="Bulk Water Bottles" />
              </div>
              
              <div className="form-group">
                <label>Inquiry Details</label>
                <textarea rows={4} placeholder="How can we help power your future?"></textarea>
              </div>

              <button type="submit" className="submit-btn">Submit Inquiry</button>
            </form>

          </div>
        </div>

      </div>

      {/* Map Section */}
      <div className="container" style={{ marginTop: '80px' }}>
        <iframe 
          title="TrueNorth Group Location"
          width="100%" 
          height="450" 
          frameBorder="0"
          src="https://www.openstreetmap.org/export/embed.html?bbox=76.84204101562501%2C28.362956795493215%2C77.40234375000001%2C28.873499119565578&amp;layer=mapnik&amp;marker=28.6183%2C77.2222" 
          style={{ border: 0, borderRadius: '24px', boxShadow: '0 4px 40px rgba(0, 0, 0, 0.03)' }}
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
