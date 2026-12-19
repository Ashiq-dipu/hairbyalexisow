import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PAGES_HTML } from "../data/pagesHtml.js";
import { initPageInteractions } from "../utils/liveInteractions.js";

export default function SitePage({ pageKey }) {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    initPageInteractions();
  }, [pageKey]);

  const handleClick = (e) => {
    const anchor = e.target.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("#")) {
      return;
    }
    if (href.startsWith("/")) {
      e.preventDefault();
      navigate(href);
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: PAGES_HTML[pageKey] || PAGES_HTML.home }}
    />
  );
}
