import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import '../styles/Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <Heart className="logo-icon" />
          <span>HealthCare Booking</span>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/doctors" className="nav-link">Doctors</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;