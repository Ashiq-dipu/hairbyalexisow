import React, { useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { initAdminDashboard } from "../utils/adminDashboard.js";

export default function AdminPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    initAdminDashboard();
  }, []);

  return (
    <>
      <Navbar />
      <main id="view-admin-dashboard" className="page-view">
        <div className="container section-spacing-sm">
          <div id="admin-dashboard-root"></div>
        </div>
      </main>
      <Footer />
    </>
  );
}
