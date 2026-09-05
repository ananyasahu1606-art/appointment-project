import { Link } from 'react-router-dom';
import './Footer.css';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <div className="footer-logo" style={{ transform: 'scale(0.8)', transformOrigin: 'left center', marginBottom: '16px' }}>
            <Logo variant="light" />
          </div>
          <p>Premium Water Bottle Manufacturer & Bulk Supplier in India.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/bulk-orders">Bulk Orders</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: sales@truenorthgroup.example.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TrueNorth Group Manufacturing. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
