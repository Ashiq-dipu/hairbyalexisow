import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">Hair by Alexis</div>
            <p style={{ fontSize: "0.92rem", color: "#A99C94", marginBottom: "0.8rem", lineHeight: 1.6, fontStyle: "italic" }}>
              Healthy Hair. Timeless Beauty. Effortless Confidence.
            </p>
            <p style={{ fontSize: "0.88rem", color: "#A99C94", marginBottom: "1.5rem", lineHeight: 1.6 }}>
              For over 20 years, I&apos;ve been helping women embrace their beauty through healthy hair care and personalized styling. I&apos;d love to do the same for you.
            </p>
            <div style={{ fontSize: "0.88rem", color: "#D8CCC5" }}>
              <div>📍 Charlotte, NC • South End</div>
              <div style={{ marginTop: "4px" }}>📞 (704) 891-3420 &nbsp;|&nbsp; 📧 hello@hairbyalexis.com</div>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "white", marginBottom: "1.2rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Explore
            </div>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Me</Link></li>
              <li><Link to="/services">Appointment Menu</Link></li>
              <li><Link to="/pricing">Services Overview</Link></li>
              <li><Link to="/portfolio">Gallery</Link></li>
              <li><Link to="/book">Book Now</Link></li>
              <li><Link to="/admin">Admin Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "white", marginBottom: "1.2rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Client Care
            </div>
            <ul className="footer-nav-list">
              <li><Link to="/policies">Salon Policies</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "white", marginBottom: "1.2rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Connect
            </div>
            <p style={{ fontSize: "0.88rem", color: "#A99C94", marginBottom: "1rem" }}>
              Follow the latest transformations, tutorials, and appointment openings:
            </p>
            <div style={{ display: "flex", gap: "0.8rem", fontSize: "1.2rem", marginBottom: "1.2rem" }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#E2D7D0" }}>
                📸 Instagram
              </a>
            </div>
            <Link to="/book" className="btn-pill btn-primary">
              <span>Book Your Appointment</span>
              <span className="btn-arrow-circle">↗</span>
            </Link>
          </div>
        </div>
        <div className="footer-seo-strip">
          <p style={{ marginBottom: "0.6rem", fontStyle: "italic" }}>
            Beautiful hair, created with love. Hair by Alexis is a licensed cosmetologist proudly serving Charlotte, NC — specializing in healthy hair care, silk presses, curly cuts, color, highlights, and extensions for all hair textures.
          </p>
          <p style={{ fontSize: "0.78rem", opacity: 0.7 }}>
            © Hair by Alexis. All rights reserved.
          </p>
        </div>
      </div>
      <div className="footer-brand-watermark">HAIR BY ALEXIS</div>
    </footer>
  );
}
