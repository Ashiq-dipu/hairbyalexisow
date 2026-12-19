import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ active = "" }) {
  return (
    <header className="site-header">
      <div className="container nav-container">
        <Link to="/" className="brand-logo">
          <span className="brand-title">Hair by Alexis</span>
          <span className="brand-subtitle">Charlotte, NC</span>
        </Link>

        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/" className={`nav-link${active === "home" ? " active" : ""}`}>
                Home
              </Link>
            </li>
            <li className="nav-item-dropdown">
              <Link to="/about" className={`nav-link nav-dropdown-toggle${active === "about" ? " active" : ""}`}>
                <span>About</span>
                <svg className="nav-dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.5 4.5L6 8L9.5 4.5" />
                </svg>
              </Link>
              <ul className="nav-dropdown-menu">
                <li><Link to="/about" className="nav-dropdown-link">About Alexis <span>⟶</span></Link></li>
                <li><Link to="/pricing" className="nav-dropdown-link">Services Overview <span>⟶</span></Link></li>
                <li><Link to="/reviews" className="nav-dropdown-link">Client Reviews <span>⟶</span></Link></li>
                <li><Link to="/videos" className="nav-dropdown-link">Videos &amp; Reels <span>⟶</span></Link></li>
              </ul>
            </li>
            <li><Link to="/services" className={`nav-link${active === "services" ? " active" : ""}`}>Services</Link></li>
            <li><Link to="/portfolio" className={`nav-link${active === "portfolio" ? " active" : ""}`}>Gallery</Link></li>
            <li><Link to="/policies" className={`nav-link${active === "policies" ? " active" : ""}`}>Policies</Link></li>
            <li><Link to="/contact" className={`nav-link${active === "contact" ? " active" : ""}`}>Contact</Link></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/book" className="btn-pill btn-primary">
            <span>Book Now</span>
            <span className="btn-arrow-circle">↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
