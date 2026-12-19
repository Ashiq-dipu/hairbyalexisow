/**
 * Lightweight DOM interactions for synced Hair by Alexis pages.
 */
export function initPageInteractions() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");
  const closeBtn = document.getElementById("mobile-nav-close");
  if (toggle && drawer && !toggle.dataset.bound) {
    toggle.dataset.bound = "true";
    const open = () => {
      drawer.classList.add("active");
      drawer.style.display = "flex";
    };
    const close = () => {
      drawer.classList.remove("active");
      drawer.style.display = "none";
    };
    toggle.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) close();
    });
  }

  document.querySelectorAll(".video-reel-card").forEach((card) => {
    if (card.dataset.bound) return;
    card.dataset.bound = "true";
    const video = card.querySelector("video");
    if (!video) return;
    let playing = false;

    const play = () => {
      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          playing = true;
          card.classList.add("is-playing");
        }).catch(() => {});
      } else {
        playing = true;
        card.classList.add("is-playing");
      }
    };

    const pause = () => {
      video.pause();
      playing = false;
      card.classList.remove("is-playing");
    };

    card.addEventListener("mouseenter", play);
    card.addEventListener("mouseleave", pause);
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      playing ? pause() : play();
    });
    video.addEventListener("ended", () => {
      playing = false;
      card.classList.remove("is-playing");
    });
  });

  const scroller = document.querySelector(".video-reel-scroller");
  if (scroller && !scroller.dataset.bound && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    scroller.dataset.bound = "true";
    let paused = false;
    let programmatic = false;
    let resumeTimer = null;

    const step = () => {
      if (!document.body.contains(scroller)) return;
      if (!paused) {
        const max = scroller.scrollWidth - scroller.clientWidth;
        if (max > 0) {
          programmatic = true;
          scroller.scrollLeft = scroller.scrollLeft >= max - 1 ? 0 : scroller.scrollLeft + 0.4;
        }
      }
      requestAnimationFrame(step);
    };

    scroller.addEventListener("mouseenter", () => { paused = true; });
    scroller.addEventListener("mouseleave", () => { paused = false; });
    scroller.addEventListener("touchstart", () => { paused = true; }, { passive: true });
    scroller.addEventListener("touchend", () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { paused = false; }, 1800);
    }, { passive: true });
    scroller.addEventListener("scroll", () => {
      if (programmatic) { programmatic = false; return; }
      paused = true;
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { paused = false; }, 2600);
    }, { passive: true });

    requestAnimationFrame(step);
  }

  const grid = document.querySelector(".editorial-reels-reviews-grid");
  if (grid && !grid.querySelector(".editorial-reviews-marquee-track")) {
    const cards = Array.from(grid.querySelectorAll(".editorial-quote-card"));
    if (cards.length > 0) {
      const track = document.createElement("div");
      track.className = "editorial-reviews-marquee-track";
      cards.forEach((c) => track.appendChild(c));
      cards.forEach((c) => track.appendChild(c.cloneNode(true)));
      grid.style.overflow = "hidden";
      grid.style.scrollSnapType = "none";
      grid.appendChild(track);

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        let offset = 0;
        let paused = false;
        const tick = () => {
          if (!document.body.contains(track)) return;
          if (!paused) {
            offset += 1.15;
            const half = (track.scrollWidth || track.offsetWidth) / 2;
            if (half > 0 && offset >= half) offset -= half;
            track.style.transform = `translate3d(${-offset}px, 0, 0)`;
          }
          requestAnimationFrame(tick);
        };
        grid.addEventListener("mouseenter", () => { paused = true; });
        grid.addEventListener("mouseleave", () => { paused = false; });
        requestAnimationFrame(tick);
      }
    }
  }

  document.querySelectorAll(".split-slider-container").forEach((container) => {
    if (container.dataset.bound) return;
    container.dataset.bound = "true";
    const after = container.querySelector(".split-slider-after");
    const line = container.querySelector(".slider-divider-line");
    const handle = container.querySelector(".slider-handle-button");
    if (!after || !line || !handle) return;

    let dragging = false;
    const setPos = (clientX) => {
      const rect = container.getBoundingClientRect();
      const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
      after.style.width = `${pct}%`;
      line.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
    };

    container.addEventListener("mousedown", (e) => { dragging = true; setPos(e.clientX); });
    window.addEventListener("mousemove", (e) => { if (dragging) setPos(e.clientX); });
    window.addEventListener("mouseup", () => { dragging = false; });
    container.addEventListener("touchstart", (e) => {
      dragging = true;
      if (e.touches[0]) setPos(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (dragging && e.touches[0]) setPos(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener("touchend", () => { dragging = false; });
  });

  document.querySelectorAll(".faq-question, [data-faq-toggle]").forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (item) item.classList.toggle("active");
    });
  });

  const buttons = document.querySelectorAll("[data-filter], .filter-btn");
  const items = document.querySelectorAll("[data-category], .portfolio-item");
  if (buttons.length && items.length) {
    buttons.forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "true";
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || btn.textContent.trim().toLowerCase();
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        items.forEach((item) => {
          const cat = (item.getAttribute("data-category") || "").toLowerCase();
          item.style.display = filter === "all" || cat.includes(filter) ? "" : "none";
        });
      });
    });
  }
}
