import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SitePage from "./pages/SitePage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SitePage pageKey="home" />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<SitePage pageKey="about" />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="/services" element={<SitePage pageKey="services" />} />
        <Route path="/services.html" element={<Navigate to="/services" replace />} />
        <Route path="/pricing" element={<SitePage pageKey="pricing" />} />
        <Route path="/pricing.html" element={<Navigate to="/pricing" replace />} />
        <Route path="/services-old" element={<Navigate to="/pricing" replace />} />
        <Route path="/portfolio" element={<SitePage pageKey="portfolio" />} />
        <Route path="/portfolio.html" element={<Navigate to="/portfolio" replace />} />
        <Route path="/before-and-afters" element={<SitePage pageKey="before-and-afters" />} />
        <Route path="/before-and-afters.html" element={<Navigate to="/before-and-afters" replace />} />
        <Route path="/reviews" element={<SitePage pageKey="reviews" />} />
        <Route path="/reviews.html" element={<Navigate to="/reviews" replace />} />
        <Route path="/videos" element={<SitePage pageKey="videos" />} />
        <Route path="/videos.html" element={<Navigate to="/videos" replace />} />
        <Route path="/policies" element={<SitePage pageKey="policies" />} />
        <Route path="/policies.html" element={<Navigate to="/policies" replace />} />
        <Route path="/faqs" element={<SitePage pageKey="faqs" />} />
        <Route path="/faqs.html" element={<Navigate to="/faqs" replace />} />
        <Route path="/contact" element={<SitePage pageKey="contact" />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />

        <Route path="/book" element={<BookingPage />} />
        <Route path="/book.html" element={<BookingPage />} />
        <Route path="/book/calendar" element={<BookingPage />} />

        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin.html" element={<AdminPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
