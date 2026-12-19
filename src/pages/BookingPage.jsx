import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { initCustomBooking } from "../utils/customBooking.js";

export default function BookingPage() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    initCustomBooking();
  }, [location.pathname, location.search]);

  return (
    <>
      <Navbar />
      <main id="view-book-calendar" className="page-view">
        <div className="container section-spacing-sm">
          <div id="fostio-booking-root"></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
