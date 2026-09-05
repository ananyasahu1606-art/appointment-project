import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { List, X } from '@phosphor-icons/react';
import Logo from './Logo';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Logo variant="dark" />
        </Link>
        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <div className="navbar-links">
            <NavLink to="/" onClick={closeMenu} className={({ isActive }) => isActive ? "active-link" : ""}>Home</NavLink>
            <NavLink to="/products" onClick={closeMenu} className={({ isActive }) => isActive ? "active-link" : ""}>Products</NavLink>
            <NavLink to="/bulk-orders" onClick={closeMenu} className={({ isActive }) => isActive ? "active-link" : ""}>Bulk Orders</NavLink>
            <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => isActive ? "active-link" : ""}>About Us</NavLink>
            <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => isActive ? "active-link" : ""}>Contact</NavLink>
          </div>
          <div className="navbar-cta">
            <Link to="/contact" onClick={closeMenu} className="btn btn-primary">Get a Quote</Link>
          </div>
        </div>
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <List size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
