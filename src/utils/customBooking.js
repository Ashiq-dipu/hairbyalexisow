import Store from "../services/bookingStore.js";
/**
 * 100% Custom-Coded Booking Flow (No Third-Party Embeds)
 * Connected to AlexisBookingStore for live admin slot control, approval status, and early payment.
 */
(function () {
  "use strict";

  
  if (!Store) {
    console.error("AlexisBookingStore is required before custom-booking.js");
    return;
  }

  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const state = {
    viewYear: new Date().getFullYear(),
    viewMonth: new Date().getMonth(),
    selectedDateISO: null,
    selectedTimeMin: null,
    step: "calendar", // "calendar" | "details" | "confirmed"
    paymentChoice: "salon", // "salon" | "deposit" | "full"
    earlyMethod: "paypal", // "paypal" | "card"
    draft: { name: "", phone: "", email: "", texture: "Type 4: Coily / Kinky (4A, 4B, 4C)", notes: "", policy: false },
    confirmation: null
  };

  let loadedPayPalKey = "";

  function normalizeSlug(slug) {
    if (!slug) return "";
    const cleaned = String(slug).trim().toLowerCase();
    return Store.SLUG_ALIASES[cleaned] || cleaned;
  }

  function hasHaircutAddon(slug) {
    const services = Store.getServices();
    return Boolean(services[normalizeSlug(slug)]?.haircutAddon);
  }

  function resolveService(slug, haircutParam) {
    const normalized = normalizeSlug(slug);
    if (!normalized) return { valid: false };
    const services = Store.getServices();
    const base = services[normalized];
    if (!base) return { valid: false, slug: normalized };

    const wantsAddon =
      String(haircutParam ?? "").trim().toLowerCase() === "yes" || haircutParam === true;

    if (wantsAddon && base.haircutAddon) {
      const preset = Store.HAIRCUT_ADDONS[normalized];
      const baseMinutes = Number(base.minutes) || 60;
      const basePriceNum = Store.parsePriceNumber(base.price);
      const addonMinutes =
        preset && baseMinutes === Store.SERVICES[normalized]?.minutes
          ? preset.minutes
          : baseMinutes + 30;
      const addonPrice =
        preset && basePriceNum === Store.parsePriceNumber(Store.SERVICES[normalized]?.price)
          ? preset.price
          : `$${basePriceNum + 50}`;
      const addonDisplayDuration =
        preset && baseMinutes === Store.SERVICES[normalized]?.minutes
          ? preset.displayDuration
          : `${addonMinutes} min`;

      return {
        valid: true,
        slug: normalized,
        name: base.name,
        addon: true,
        minutes: addonMinutes,
        price: addonPrice,
        displayDuration: addonDisplayDuration,
        deposit: base.deposit
      };
    }

    return {
      valid: true,
      slug: normalized,
      name: base.name,
      addon: false,
      minutes: Number(base.minutes) || 60,
      price: base.price,
      displayDuration: base.displayDuration,
      deposit: base.deposit
    };
  }

  function getQueryParams() {
    const params = new URLSearchParams(window.location.search);
    return {
      service: (params.get("service") || "").trim(),
      haircut: (params.get("haircut") || "").trim()
    };
  }

  function buildBookingUrl(serviceSlug, withHaircut) {
    const url = new URL(window.location.href);
    url.search = "";
    if (serviceSlug) {
      url.searchParams.set("service", serviceSlug);
      if (withHaircut) url.searchParams.set("haircut", "yes");
    }
    return url.pathname + url.search;
  }

  function navigateBooking(serviceSlug, withHaircut) {
    window.history.pushState({}, "", buildBookingUrl(serviceSlug, withHaircut));
    state.step = "calendar";
    state.selectedTimeMin = null;
    state.paymentChoice = "salon";
    state.confirmation = null;
    renderBookingView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function findFirstAvailableDateISO() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 60; i++) {
      const candidate = new Date(today);
      candidate.setDate(today.getDate() + i);
      const iso = Store.toISODate(candidate);
      if (Store.isDateOpen(iso)) {
        return iso;
      }
    }
    return Store.toISODate(today);
  }

  function ensureValidSelectedDate() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (state.selectedDateISO) {
      const current = Store.parseISODate(state.selectedDateISO);
      if (current >= today && Store.isDateOpen(state.selectedDateISO)) {
        return;
      }
    }
    const firstISO = findFirstAvailableDateISO();
    const firstDate = Store.parseISODate(firstISO);
    state.selectedDateISO = firstISO;
    state.viewYear = firstDate.getFullYear();
    state.viewMonth = firstDate.getMonth();
  }

  function renderSelectorHTML() {
    const services = Store.getServices();
    const groups = Store.getServiceGroups();
    const groupsHTML = groups.map((group) => {
      const itemsHTML = group.slugs
        .map((slug) => {
          const item = services[slug];
          if (!item) return "";
          const addonHint = item.haircutAddon
            ? `<span class="fostio-selector-addon-hint">Add a Haircut — $50 available</span>`
            : "";
          return `
            <li class="fostio-selector-item" data-service-slug="${slug}">
              <div class="fostio-selector-item-info">
                <span class="fostio-selector-name">${escapeHTML(item.name)}</span>
                <span class="fostio-selector-meta">${escapeHTML(item.displayDuration)} • ${escapeHTML(item.price)}</span>
                ${addonHint}
              </div>
              <a class="fostio-selector-choose-btn" href="${buildBookingUrl(slug, false)}" data-custom-choose="${slug}">Choose</a>
            </li>
          `;
        })
        .join("");

      return `
        <div class="fostio-selector-group">
          <h3 class="fostio-selector-group-title">${group.title}</h3>
          <ul class="fostio-selector-list">${itemsHTML}</ul>
        </div>
      `;
    }).join("");

    return `
      <div class="fostio-selector-wrap">
        <div class="fostio-selector-intro">
          <h1 class="heading-lg">Choose Your Service</h1>
          <p class="text-sub">Select a service to view live availability and reserve your appointment with Hair by Alexis.</p>
        </div>
        <div class="fostio-selector-grid">${groupsHTML}</div>
      </div>
    `;
  }

  function renderSummaryHTML(selection) {
    const addonButton = hasHaircutAddon(selection.slug)
      ? `
        <button type="button" class="fostio-summary-haircut-toggle" data-haircut-active="${selection.addon ? "true" : "false"}" aria-pressed="${selection.addon ? "true" : "false"}">
          <span class="fostio-summary-haircut-box" aria-hidden="true">${selection.addon ? "✓" : ""}</span>
          <span class="fostio-summary-haircut-label">${selection.addon ? "Haircut add-on included — Unselect" : "Add a Haircut — $50"}</span>
        </button>
      `
      : "";

    return `
      <div class="fostio-summary" data-service-slug="${selection.slug}">
        <div class="fostio-summary-main">
          <div class="fostio-summary-service">
            <span class="fostio-summary-label">Selected service</span>
            <span class="fostio-summary-name">${selection.name}${selection.addon ? " + Haircut" : ""}</span>
          </div>
          <div class="fostio-summary-stats">
            <div class="fostio-summary-stat">
              <span class="fostio-summary-label">Total</span>
              <span class="fostio-summary-value">${selection.price}</span>
            </div>
            <div class="fostio-summary-stat">
              <span class="fostio-summary-label">Reserved time</span>
              <span class="fostio-summary-value">${selection.displayDuration}</span>
            </div>
          </div>
        </div>
        <div class="fostio-summary-actions">
          <a class="fostio-summary-change" href="${buildBookingUrl("", false)}" data-custom-change>Change service</a>
          ${addonButton}
        </div>
      </div>
    `;
  }

  function renderCalendarStepHTML(selection) {
    ensureValidSelectedDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = Store.toISODate(today);
    const schedule = Store.getScheduleConfig();

    const firstOfMonth = new Date(state.viewYear, state.viewMonth, 1);
    const startWeekday = firstOfMonth.getDay();
    const daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();

    const isCurrentMonth =
      state.viewYear === today.getFullYear() && state.viewMonth === today.getMonth();

    let daysHTML = "";
    for (let i = 0; i < startWeekday; i++) {
      daysHTML += `<span class="custom-cal-day empty" aria-hidden="true"></span>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(state.viewYear, state.viewMonth, day);
      const iso = Store.toISODate(date);
      const isPast = date < today;
      const isOpen = Store.isDateOpen(iso);
      const disabled = isPast || !isOpen;
      const isSelected = iso === state.selectedDateISO;
      const isToday = iso === todayISO;

      daysHTML += `
        <button
          type="button"
          class="custom-cal-day${isSelected ? " selected" : ""}${isToday ? " today" : ""}"
          data-cal-date="${iso}"
          ${disabled ? "disabled" : ""}
          aria-label="${Store.formatDisplayDate(iso)}"
          aria-pressed="${isSelected ? "true" : "false"}"
        >${day}</button>
      `;
    }

    const slots = Store.getAvailableSlotsForService(state.selectedDateISO, selection.minutes);
    const slotsHTML = slots.length
      ? slots
          .map((slot) => {
            const selected = state.selectedTimeMin === slot.minutes;
            return `
              <button
                type="button"
                class="custom-slot-btn${selected ? " selected" : ""}"
                data-cal-slot="${slot.minutes}"
                ${slot.booked ? "disabled" : ""}
                aria-pressed="${selected ? "true" : "false"}"
              >${slot.label}</button>
            `;
          })
          .join("")
      : `<div class="custom-slots-empty">No remaining slots on this date for a ${selection.displayDuration} service. Please pick another day.</div>`;

    return `
      <div class="custom-cal-card">
        <div class="custom-cal-grid">
          <div class="custom-cal-left">
            <div class="custom-cal-header">
              <div class="custom-cal-month">${MONTHS[state.viewMonth]} ${state.viewYear}</div>
              <div class="custom-cal-nav">
                <button type="button" class="custom-cal-nav-btn" data-cal-prev ${isCurrentMonth ? "disabled" : ""} aria-label="Previous month">‹</button>
                <button type="button" class="custom-cal-nav-btn" data-cal-next aria-label="Next month">›</button>
              </div>
            </div>
            <div class="custom-cal-weekdays">
              ${WEEKDAYS.map((w) => `<span class="custom-cal-weekday">${w}</span>`).join("")}
            </div>
            <div class="custom-cal-days">${daysHTML}</div>
            <div class="custom-cal-hours-note">
              <span>Hours: ${Store.formatTime(schedule.openMin)} – ${Store.formatTime(schedule.closeMin)}</span>
              <span>Admin-managed availability</span>
            </div>
          </div>

          <div class="custom-cal-right">
            <div>
              <div class="custom-slots-header">
                <div class="custom-slots-date">${Store.formatDisplayDate(state.selectedDateISO)}</div>
                <div class="custom-slots-tz">Eastern Time (Charlotte, NC) • ${selection.displayDuration}</div>
              </div>
              <div class="custom-slots-list">${slotsHTML}</div>
            </div>

            <div class="custom-cal-actions">
              <button type="button" class="btn-pill btn-primary" data-cal-continue ${state.selectedTimeMin === null ? "disabled" : ""}>
                <span>Continue to Your Details</span>
                <span class="btn-arrow-circle">⟶</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function captureDraftInputs() {
    const nameEl = document.getElementById("cb-name");
    if (!nameEl) return;
    state.draft = {
      name: nameEl.value || "",
      phone: document.getElementById("cb-phone")?.value || "",
      email: document.getElementById("cb-email")?.value || "",
      texture: document.getElementById("cb-texture")?.value || state.draft.texture,
      notes: document.getElementById("cb-notes")?.value || "",
      policy: Boolean(document.getElementById("cb-policy")?.checked)
    };
  }

  function renderDetailsStepHTML(selection) {
    const cfg = Store.getPaymentConfig();
    const fullName = `${selection.name}${selection.addon ? " + Haircut" : ""}`;
    const hasDeposit = selection.deposit && selection.deposit !== "None";
    const depositAmount = Store.parsePriceNumber(selection.deposit);
    const totalAmount = Store.parsePriceNumber(selection.price);
    const earlyAvailable = cfg.paypalEnabled || cfg.cardEnabled;

    if (!cfg.salonPayEnabled && state.paymentChoice === "salon" && earlyAvailable) {
      state.paymentChoice = hasDeposit ? "deposit" : "full";
    }
    if (state.earlyMethod === "paypal" && !cfg.paypalEnabled && cfg.cardEnabled) {
      state.earlyMethod = "card";
    } else if (state.earlyMethod === "card" && !cfg.cardEnabled && cfg.paypalEnabled) {
      state.earlyMethod = "paypal";
    }

    const isEarly = (state.paymentChoice === "deposit" || state.paymentChoice === "full") && earlyAvailable;
    const dueNum =
      state.paymentChoice === "full"
        ? totalAmount
        : state.paymentChoice === "deposit" && hasDeposit
        ? depositAmount
        : 0;
    const dueNow = `$${dueNum}`;
    const showPayPal = isEarly && state.earlyMethod === "paypal" && cfg.paypalEnabled;
    const showCardForm = isEarly && state.earlyMethod === "card" && cfg.cardEnabled;
    const hasPayPalClientId = Boolean(cfg.paypalClientId && cfg.paypalClientId.trim());

    return `
      <div class="custom-cal-card custom-form-card">
        <div class="custom-form-header">
          <div>
            <h2 class="heading-md" style="margin-bottom: 0.25rem;">Your Details & Payment</h2>
            <p style="font-size: 0.9rem; color: var(--text-muted);">Complete your information and optionally pay your deposit or full total early.</p>
          </div>
          <div class="custom-form-pill">
            <strong>${fullName}</strong> (${selection.price})<br>
            <span>${Store.formatDisplayDate(state.selectedDateISO)} at ${Store.formatTime(state.selectedTimeMin)}</span>
          </div>
        </div>

        <form id="custom-booking-form" novalidate>
          <div class="custom-form-grid">
            <div class="form-group">
              <label class="form-label" for="cb-name">Full Name *</label>
              <input type="text" id="cb-name" class="form-input" placeholder="e.g. Maya Lin" value="${escapeHTML(state.draft.name)}" required>
            </div>

            <div class="form-group">
              <label class="form-label" for="cb-phone">Phone Number *</label>
              <input type="tel" id="cb-phone" class="form-input" placeholder="(704) 555-0199" value="${escapeHTML(state.draft.phone)}" required>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="cb-email">Email Address *</label>
              <input type="email" id="cb-email" class="form-input" placeholder="maya@example.com" value="${escapeHTML(state.draft.email)}" required>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="cb-texture">Natural Hair Texture / Pattern</label>
              <select id="cb-texture" class="form-select">
                ${[
                  "Type 4: Coily / Kinky (4A, 4B, 4C)",
                  "Type 3: Curly / Corkscrew (3A, 3B, 3C)",
                  "Type 2: Wavy (2A, 2B, 2C)",
                  "Type 1: Straight",
                  "Locs / Interlocked"
                ]
                  .map(
                    (opt) =>
                      `<option value="${opt}" ${state.draft.texture === opt ? "selected" : ""}>${opt}</option>`
                  )
                  .join("")}
              </select>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="cb-notes">Hair History, Allergies, or Notes (Optional)</label>
              <textarea id="cb-notes" class="form-textarea" rows="3" placeholder="Tell Alexis about any color history, scalp sensitivities, or goals...">${escapeHTML(state.draft.notes)}</textarea>
            </div>

            <!-- Payment Amount Choice -->
            <div class="form-group custom-form-full">
              <label class="form-label">Payment Option</label>
              <div class="custom-pay-options">
                ${
                  cfg.salonPayEnabled
                    ? `<label class="custom-pay-option${state.paymentChoice === "salon" ? " active" : ""}">
                        <input type="radio" name="cb-pay-choice" value="salon" ${state.paymentChoice === "salon" ? "checked" : ""}>
                        <div>
                          <strong>Pay at Salon</strong>
                          <span>$0 due now — pay at checkout</span>
                        </div>
                      </label>`
                    : ""
                }
                ${
                  hasDeposit && earlyAvailable
                    ? `<label class="custom-pay-option${state.paymentChoice === "deposit" ? " active" : ""}">
                        <input type="radio" name="cb-pay-choice" value="deposit" ${state.paymentChoice === "deposit" ? "checked" : ""}>
                        <div>
                          <strong>Pay Deposit Early</strong>
                          <span>${selection.deposit} due today</span>
                        </div>
                      </label>`
                    : ""
                }
                ${
                  earlyAvailable
                    ? `<label class="custom-pay-option${state.paymentChoice === "full" ? " active" : ""}">
                        <input type="radio" name="cb-pay-choice" value="full" ${state.paymentChoice === "full" ? "checked" : ""}>
                        <div>
                          <strong>Pay Full Amount Early</strong>
                          <span>${selection.price} due today</span>
                        </div>
                      </label>`
                    : ""
                }
              </div>
            </div>

            ${
              isEarly
                ? `
              <div class="custom-form-full custom-card-box">
                <div class="custom-card-box-head">
                  <strong>Choose Early Payment Method</strong>
                  <span class="custom-card-due">Due Now: ${dueNow} (${cfg.currency || "USD"})</span>
                </div>

                <div class="custom-pay-options" style="margin-top: 0.9rem;">
                  ${
                    cfg.paypalEnabled
                      ? `<label class="custom-pay-option${state.earlyMethod === "paypal" ? " active" : ""}">
                          <input type="radio" name="cb-early-method" value="paypal" ${state.earlyMethod === "paypal" ? "checked" : ""}>
                          <div>
                            <strong>PayPal</strong>
                            <span>Pay securely with PayPal</span>
                          </div>
                        </label>`
                      : ""
                  }
                  ${
                    cfg.cardEnabled
                      ? `<label class="custom-pay-option${state.earlyMethod === "card" ? " active" : ""}">
                          <input type="radio" name="cb-early-method" value="card" ${state.earlyMethod === "card" ? "checked" : ""}>
                          <div>
                            <strong>Credit / Debit Card</strong>
                            <span>Enter card details below</span>
                          </div>
                        </label>`
                      : ""
                  }
                </div>

                ${
                  showPayPal
                    ? `
                  <div style="margin-top: 1rem;">
                    ${
                      hasPayPalClientId
                        ? `<div id="paypal-button-container"></div>
                           <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 0.5rem;">Fill in your details and check the policy box above, then click PayPal to complete payment.</p>`
                        : `<div style="padding: 0.9rem 1rem; border-radius: 10px; background: #fff4e5; border: 1px solid #f0c36d; color: #7a4b00; font-size: 0.86rem;">
                            PayPal Client ID is not configured yet. Go to <a href="admin.html" style="text-decoration: underline; font-weight: 600;">Admin Dashboard → Payment &amp; API Settings</a> to enter your PayPal API Client ID.
                          </div>`
                    }
                  </div>
                  `
                    : ""
                }

                ${
                  showCardForm
                    ? `
                  <div class="custom-form-grid" style="margin-top: 0.9rem;">
                    <div class="form-group custom-form-full">
                      <label class="form-label" for="cb-card-name">Name on Card *</label>
                      <input type="text" id="cb-card-name" class="form-input" placeholder="Maya Lin">
                    </div>
                    <div class="form-group custom-form-full">
                      <label class="form-label" for="cb-card-num">Card Number *</label>
                      <input type="text" id="cb-card-num" class="form-input" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456">
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="cb-card-exp">Expiry (MM/YY) *</label>
                      <input type="text" id="cb-card-exp" class="form-input" maxlength="5" placeholder="08/28">
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="cb-card-cvc">CVC *</label>
                      <input type="text" id="cb-card-cvc" class="form-input" inputmode="numeric" maxlength="4" placeholder="123">
                    </div>
                  </div>
                  `
                    : ""
                }
              </div>
              `
                : ""
            }

            <div class="custom-form-full">
              <label class="custom-policy-check">
                <input type="checkbox" id="cb-policy" ${state.draft.policy ? "checked" : ""} required>
                <span>I understand that my appointment is <strong>pending salon approval</strong> and cancellations require <strong>48 hours notice</strong>.</span>
              </label>
            </div>
          </div>

          <div id="cb-error" class="custom-form-error" style="display: none;"></div>

          <div class="custom-form-footer">
            <button type="button" class="btn-pill btn-secondary" data-cal-back>← Change Date & Time</button>
            ${
              showPayPal
                ? `<span style="font-size: 0.84rem; color: var(--text-muted);">Complete payment using the PayPal button above.</span>`
                : `<button type="submit" class="btn-pill btn-primary">
                    <span>${isEarly ? `Pay ${dueNow} & Request Booking` : "Request Appointment"}</span>
                    <span class="btn-arrow-circle">✓</span>
                  </button>`
            }
          </div>
        </form>
      </div>
    `;
  }

  function renderConfirmationHTML(conf) {
    const paymentLabel =
      conf.paymentStatus === "paid_in_full"
        ? `Paid in Full ($${conf.amountPaid})`
        : conf.paymentStatus === "deposit_paid"
        ? `Deposit Paid ($${conf.amountPaid})`
        : "Pay at Salon ($0 paid online)";

    return `
      <div class="custom-confirm-card">
        <div class="custom-confirm-badge">✓</div>
        <div class="custom-confirm-ref">REFERENCE #${conf.refCode} • PENDING APPROVAL</div>
        <h2 class="heading-lg" style="margin-bottom: 0.5rem;">Booking Request Submitted</h2>
        <p style="font-size: 0.96rem; color: var(--text-muted); margin-bottom: 1.6rem;">
          Thank you, <strong>${escapeHTML(conf.clientName)}</strong>. Your request has been sent to the admin dashboard for approval.
        </p>

        <div class="custom-confirm-details">
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Service</span>
            <strong>${escapeHTML(conf.serviceName)}</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Date</span>
            <strong>${Store.formatDisplayDate(conf.dateISO)}</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Time</span>
            <strong>${Store.formatTime(conf.timeMin)} (${conf.displayDuration})</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Payment</span>
            <strong>${paymentLabel}</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Status</span>
            <strong style="color: var(--accent-rose-dark);">Pending Admin Approval</strong>
          </div>
          <div class="custom-confirm-row">
            <span style="color: var(--text-muted);">Location</span>
            <strong>2205 South Blvd, Suite 104, Charlotte, NC</strong>
          </div>
        </div>

        <div class="custom-confirm-actions">
          <button type="button" class="btn-pill btn-secondary" data-cal-ics>📅 Add to Calendar (.ics)</button>
          <a href="/admin" class="btn-pill btn-secondary">Open Admin Dashboard</a>
          <a href="${buildBookingUrl("", false)}" class="btn-pill btn-primary" data-custom-change>Book Another Service</a>
        </div>
      </div>
    `;
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function downloadICS(conf) {
    const start = Store.parseISODate(conf.dateISO);
    start.setHours(Math.floor(conf.timeMin / 60), conf.timeMin % 60, 0, 0);
    const end = new Date(start.getTime() + conf.minutes * 60000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Hair by Alexis//Booking//EN",
      "BEGIN:VEVENT",
      `UID:${conf.refCode}@hairbyalexis.com`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${conf.serviceName} - Hair by Alexis`,
      "LOCATION:2205 South Blvd, Suite 104, Charlotte, NC 28203",
      `DESCRIPTION:Reference #${conf.refCode}. Total: ${conf.price}.`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hair-by-alexis-${conf.refCode.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function loadPayPalSDK(clientId, currency) {
    const key = `${clientId}_${currency}`;
    if (window.paypal && loadedPayPalKey === key) {
      return Promise.resolve(window.paypal);
    }

    const oldScript = document.querySelector("script[data-paypal-sdk]");
    if (oldScript) oldScript.remove();

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(clientId)}&currency=${encodeURIComponent(currency || "USD")}`;
      script.setAttribute("data-paypal-sdk", "true");
      script.async = true;
      script.onload = () => {
        loadedPayPalKey = key;
        resolve(window.paypal);
      };
      script.onerror = () => reject(new Error("Failed to load PayPal SDK. Check your Client ID."));
      document.body.appendChild(script);
    });
  }

  function validateClientFields() {
    const name = document.getElementById("cb-name")?.value.trim() || "";
    const phone = document.getElementById("cb-phone")?.value.trim() || "";
    const email = document.getElementById("cb-email")?.value.trim() || "";
    const policy = document.getElementById("cb-policy")?.checked || false;
    const errorEl = document.getElementById("cb-error");

    const showError = (msg) => {
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = "block";
      }
    };

    if (!name || !phone || !email || !email.includes("@")) {
      showError("Please enter your full name, phone number, and a valid email address.");
      return null;
    }
    if (!policy) {
      showError("Please acknowledge the 48-hour cancellation policy to continue.");
      return null;
    }
    if (errorEl) errorEl.style.display = "none";

    return {
      name,
      phone,
      email,
      texture: document.getElementById("cb-texture")?.value || "",
      notes: document.getElementById("cb-notes")?.value.trim() || ""
    };
  }

  function finalizeBooking(selection, clientData, paymentInfo) {
    const record = Store.addBooking({
      serviceSlug: selection.slug,
      serviceName: `${selection.name}${selection.addon ? " + Haircut" : ""}`,
      addon: selection.addon,
      dateISO: state.selectedDateISO,
      timeMin: state.selectedTimeMin,
      minutes: selection.minutes,
      displayDuration: selection.displayDuration,
      price: selection.price,
      deposit: selection.deposit,
      clientName: clientData.name,
      phone: clientData.phone,
      email: clientData.email,
      texture: clientData.texture,
      notes: clientData.notes,
      paymentStatus: paymentInfo.paymentStatus,
      paymentMethod: paymentInfo.paymentMethod,
      amountPaid: paymentInfo.amountPaid,
      paypalOrderId: paymentInfo.paypalOrderId || ""
    });

    const cfg = Store.getPaymentConfig();
    if (cfg.backendApiUrl) {
      fetch(cfg.backendApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      }).catch(() => {});
    }

    state.confirmation = record;
    state.step = "confirmed";
    renderBookingView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function mountPayPalButtonsIfNeeded(selection) {
    const container = document.getElementById("paypal-button-container");
    if (!container) return;

    const cfg = Store.getPaymentConfig();
    const clientId = (cfg.paypalClientId || "").trim();
    if (!clientId) return;

    const totalNum = Store.parsePriceNumber(selection.price);
    const depositNum = Store.parsePriceNumber(selection.deposit);
    const paymentStatus = state.paymentChoice === "full" ? "paid_in_full" : "deposit_paid";
    const dueNum = paymentStatus === "paid_in_full" ? totalNum : depositNum;
    const currency = cfg.currency || "USD";

    loadPayPalSDK(clientId, currency)
      .then((paypal) => {
        if (!document.getElementById("paypal-button-container")) return;
        container.innerHTML = "";
        paypal
          .Buttons({
            style: { layout: "vertical", color: "gold", shape: "rect", label: "paypal" },
            onClick: (_data, actions) => {
              const valid = validateClientFields();
              return valid ? actions.resolve() : actions.reject();
            },
            createOrder: (_data, actions) => {
              return actions.order.create({
                purchase_units: [
                  {
                    description: `${selection.name}${selection.addon ? " + Haircut" : ""} (${paymentStatus === "paid_in_full" ? "Full Payment" : "Deposit"})`,
                    amount: { currency_code: currency, value: dueNum.toFixed(2) }
                  }
                ]
              });
            },
            onApprove: (_data, actions) => {
              return actions.order.capture().then((details) => {
                const clientData = validateClientFields() || state.draft;
                finalizeBooking(selection, clientData, {
                  paymentStatus,
                  paymentMethod: "PayPal",
                  amountPaid: dueNum,
                  paypalOrderId: details?.id || ""
                });
              });
            },
            onError: () => {
              const errorEl = document.getElementById("cb-error");
              if (errorEl) {
                errorEl.textContent = "PayPal checkout encountered an error. Please verify your PayPal Client ID in Admin Dashboard.";
                errorEl.style.display = "block";
              }
            }
          })
          .render("#paypal-button-container");
      })
      .catch((err) => {
        container.innerHTML = `<div class="custom-form-error">${escapeHTML(err.message)}</div>`;
      });
  }

  function renderBookingView() {
    const root = document.getElementById("fostio-booking-root");
    if (!root) return;

    const { service, haircut } = getQueryParams();
    const selection = resolveService(service, haircut);

    if (!selection.valid) {
      root.innerHTML = renderSelectorHTML();
      return;
    }

    if (state.step === "confirmed" && state.confirmation) {
      root.innerHTML = renderConfirmationHTML(state.confirmation);
      return;
    }

    const bodyHTML =
      state.step === "details"
        ? renderDetailsStepHTML(selection)
        : renderCalendarStepHTML(selection);

    root.innerHTML = renderSummaryHTML(selection) + bodyHTML;

    if (state.step === "details") {
      mountPayPalButtonsIfNeeded(selection);
    }
  }

  document.addEventListener("change", (event) => {
    if (event.target?.name === "cb-pay-choice") {
      captureDraftInputs();
      state.paymentChoice = event.target.value;
      renderBookingView();
      return;
    }
    if (event.target?.name === "cb-early-method") {
      captureDraftInputs();
      state.earlyMethod = event.target.value;
      renderBookingView();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target?.id === "cb-card-num") {
      const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
      event.target.value = digits.replace(/(.{4})/g, "$1 ").trim();
    }
    if (event.target?.id === "cb-card-exp") {
      const digits = event.target.value.replace(/\D/g, "").slice(0, 4);
      event.target.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    }
  });

  document.addEventListener("click", (event) => {
    const choose = event.target?.closest?.("[data-custom-choose]");
    if (choose) {
      event.preventDefault();
      navigateBooking(choose.getAttribute("data-custom-choose"), false);
      return;
    }

    const change = event.target?.closest?.("[data-custom-change]");
    if (change) {
      event.preventDefault();
      navigateBooking("", false);
      return;
    }

    const addonToggle = event.target?.closest?.(".fostio-summary-haircut-toggle");
    if (addonToggle) {
      const slug = addonToggle
        .closest(".fostio-summary")
        ?.getAttribute("data-service-slug");
      if (!slug) return;
      const isPressed = addonToggle.getAttribute("aria-pressed") === "true";
      window.history.pushState({}, "", buildBookingUrl(slug, !isPressed));
      state.selectedTimeMin = null;
      renderBookingView();
      return;
    }

    if (event.target?.closest?.("[data-cal-prev]")) {
      state.viewMonth -= 1;
      if (state.viewMonth < 0) {
        state.viewMonth = 11;
        state.viewYear -= 1;
      }
      renderBookingView();
      return;
    }

    if (event.target?.closest?.("[data-cal-next]")) {
      state.viewMonth += 1;
      if (state.viewMonth > 11) {
        state.viewMonth = 0;
        state.viewYear += 1;
      }
      renderBookingView();
      return;
    }

    const dateBtn = event.target?.closest?.("[data-cal-date]");
    if (dateBtn && !dateBtn.disabled) {
      state.selectedDateISO = dateBtn.getAttribute("data-cal-date");
      state.selectedTimeMin = null;
      renderBookingView();
      return;
    }

    const slotBtn = event.target?.closest?.("[data-cal-slot]");
    if (slotBtn && !slotBtn.disabled) {
      state.selectedTimeMin = Number(slotBtn.getAttribute("data-cal-slot"));
      renderBookingView();
      return;
    }

    if (event.target?.closest?.("[data-cal-continue]")) {
      if (state.selectedDateISO && state.selectedTimeMin !== null) {
        state.step = "details";
        renderBookingView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (event.target?.closest?.("[data-cal-back]")) {
      state.step = "calendar";
      renderBookingView();
      return;
    }

    if (event.target?.closest?.("[data-cal-ics]") && state.confirmation) {
      downloadICS(state.confirmation);
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target?.id !== "custom-booking-form") return;
    event.preventDefault();

    const clientData = validateClientFields();
    if (!clientData) return;

    const cfg = Store.getPaymentConfig();
    const isEarly =
      (state.paymentChoice === "deposit" || state.paymentChoice === "full") &&
      (cfg.paypalEnabled || cfg.cardEnabled);
    const showCardForm = isEarly && state.earlyMethod === "card" && cfg.cardEnabled;
    const errorEl = document.getElementById("cb-error");

    if (showCardForm) {
      const cardName = document.getElementById("cb-card-name")?.value.trim() || "";
      const cardNum = (document.getElementById("cb-card-num")?.value || "").replace(/\s+/g, "");
      const cardExp = document.getElementById("cb-card-exp")?.value.trim() || "";
      const cardCvc = document.getElementById("cb-card-cvc")?.value.trim() || "";

      if (!cardName || cardNum.length < 13 || !/^\d{2}\/\d{2}$/.test(cardExp) || cardCvc.length < 3) {
        if (errorEl) {
          errorEl.textContent = "Please enter valid early payment card details (name, card number, MM/YY, and CVC).";
          errorEl.style.display = "block";
        }
        return;
      }
    }

    const { service, haircut } = getQueryParams();
    const selection = resolveService(service, haircut);
    if (!selection.valid || !state.selectedDateISO || state.selectedTimeMin === null) return;

    const totalNum = Store.parsePriceNumber(selection.price);
    const depositNum = Store.parsePriceNumber(selection.deposit);
    const paymentStatus =
      state.paymentChoice === "full"
        ? "paid_in_full"
        : state.paymentChoice === "deposit"
        ? "deposit_paid"
        : "unpaid";
    const amountPaid =
      paymentStatus === "paid_in_full"
        ? totalNum
        : paymentStatus === "deposit_paid"
        ? depositNum
        : 0;
    const paymentMethod = showCardForm ? "Card (Early Payment)" : "Pay at Salon";

    finalizeBooking(selection, clientData, {
      paymentStatus,
      paymentMethod,
      amountPaid
    });
  });

  window.addEventListener("popstate", () => {
    state.step = "calendar";
    state.selectedTimeMin = null;
    state.paymentChoice = "salon";
    state.confirmation = null;
    renderBookingView();
  });

  window.addEventListener("storage", () => {
    if (document.getElementById("fostio-booking-root") && state.step === "calendar") {
      renderBookingView();
    }
  });

  window.__alexisRenderBooking = renderBookingView;
  if (document.getElementById("fostio-booking-root")) { renderBookingView(); }
})();

export function initCustomBooking() { if (window.__alexisRenderBooking) window.__alexisRenderBooking(); }
