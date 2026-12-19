import Store from "../services/bookingStore.js";
/**
 * Admin Dashboard:
 * - Approve / Disapprove booking requests
 * - Reschedule / edit booking time slots
 * - Add, edit, block, and remove available time slots per date
 * - Configure weekly salon hours
 */
(function () {
  "use strict";

  
  if (!Store) {
    console.error("AlexisBookingStore is required before admin-dashboard.js");
    return;
  }

  const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const state = {
    tab: "bookings", // "bookings" | "slots" | "services" | "payments"
    filter: "pending", // "all" | "pending" | "approved" | "disapproved"
    search: "",
    selectedDateISO: Store.toISODate(new Date()),
    editingBookingId: null,
    expandedBookingId: null,
    copiedBookingId: null,
    editingSlotMin: null,
    editingServiceSlug: null,
    serviceNotice: "",
    paymentSavedNotice: false,
    authError: "",
    passwordNotice: "",
    passwordError: ""
  };

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderKPIs(bookings) {
    const pending = bookings.filter((b) => b.status === "pending").length;
    const approved = bookings.filter((b) => b.status === "approved").length;
    const collected = bookings
      .filter((b) => b.status !== "disapproved")
      .reduce((sum, b) => sum + Number(b.amountPaid || 0), 0);

    return `
      <div class="admin-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Pending Approval</div>
          <div class="admin-kpi-value" style="color: #a65b00;">${pending}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Approved Bookings</div>
          <div class="admin-kpi-value" style="color: #2e7d32;">${approved}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Early Payments Collected</div>
          <div class="admin-kpi-value">$${collected.toLocaleString()}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">Total Requests</div>
          <div class="admin-kpi-value">${bookings.length}</div>
        </div>
      </div>
    `;
  }

  function renderBookingsTab(bookings) {
    const q = state.search.trim().toLowerCase();
    const filtered = bookings.filter((b) => {
      if (state.filter !== "all" && b.status !== state.filter) return false;
      if (!q) return true;
      return (
        (b.clientName || "").toLowerCase().includes(q) ||
        (b.refCode || "").toLowerCase().includes(q) ||
        (b.serviceName || "").toLowerCase().includes(q) ||
        (b.email || "").toLowerCase().includes(q)
      );
    });

    const cardsHTML = filtered.length
      ? filtered
          .map((b) => {
            const payBadge =
              b.paymentStatus === "paid_in_full"
                ? `<span class="admin-badge paid">Paid in Full ($${b.amountPaid})</span>`
                : b.paymentStatus === "deposit_paid"
                ? `<span class="admin-badge paid">Deposit Paid ($${b.amountPaid})</span>`
                : `<span class="admin-badge unpaid">Pay at Salon</span>`;

            const isEditing = state.editingBookingId === b.id;
            const rescheduleBox = isEditing
              ? `
                <form class="admin-reschedule-form" data-reschedule-id="${b.id}" style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;padding-top:0.6rem;border-top:1px solid var(--border-light);">
                  <input type="date" name="dateISO" class="form-input" style="width:auto;padding:0.4rem 0.7rem;" value="${b.dateISO}" required>
                  <input type="time" name="timeHHMM" class="form-input" style="width:auto;padding:0.4rem 0.7rem;" value="${Store.minutesToTimeInput(b.timeMin)}" required>
                  <button type="submit" class="admin-btn primary">Save New Time</button>
                  <button type="button" class="admin-btn" data-cancel-reschedule>Cancel</button>
                </form>
              `
              : "";

            const isExpanded =
              state.expandedBookingId === b.id || state.editingBookingId === b.id;
            const statusLabel =
              b.status === "approved"
                ? "Booked"
                : b.status === "disapproved"
                ? "Denied"
                : "Pending";
            const reviewUrl = Store.getBookingReviewUrl(b.id);
            const isCopied = state.copiedBookingId === b.id;

            return `
              <div class="admin-booking-card admin-accordion-item${isExpanded ? " is-open" : ""}">
                <div class="admin-accordion-header" data-bk-toggle="${b.id}">
                  <div class="admin-accordion-summary">
                    <div class="admin-accordion-title">
                      <strong>${escapeHTML(b.clientName)}</strong>
                      <span class="admin-accordion-ref">#${escapeHTML(b.refCode)}</span>
                    </div>
                    <div class="admin-accordion-sub">
                      ${escapeHTML(b.serviceName)} • ${Store.formatDisplayDate(b.dateISO)} at ${Store.formatTime(b.timeMin)}
                    </div>
                  </div>
                  <div class="admin-accordion-right">
                    <div class="admin-badges">
                      <span class="admin-badge ${b.status}">${statusLabel}</span>
                      ${payBadge}
                    </div>
                    <div class="admin-accordion-quick" data-stop-toggle>
                      ${
                        b.status !== "approved"
                          ? `<button type="button" class="admin-btn approve" data-bk-approve="${b.id}">✓ Approve</button>`
                          : ""
                      }
                      ${
                        b.status !== "disapproved"
                          ? `<button type="button" class="admin-btn disapprove" data-bk-disapprove="${b.id}">✕ Deny</button>`
                          : ""
                      }
                      <button type="button" class="admin-btn" data-bk-toggle="${b.id}" aria-expanded="${isExpanded ? "true" : "false"}">
                        ${isExpanded ? "Hide ▴" : "Details ▾"}
                      </button>
                    </div>
                  </div>
                </div>

                ${
                  isExpanded
                    ? `
                  <div class="admin-accordion-body">
                    <div class="admin-booking-meta">
                      <div>
                        <span>Client Contact</span>
                        <strong>${escapeHTML(b.phone)}</strong>
                        <span style="font-size:0.82rem;">${escapeHTML(b.email)}</span>
                      </div>
                      <div>
                        <span>Service &amp; Duration</span>
                        <strong>${escapeHTML(b.serviceName)}</strong>
                        <span style="font-size:0.82rem;">${escapeHTML(b.displayDuration)} • ${escapeHTML(b.price)}</span>
                      </div>
                      <div>
                        <span>Payment</span>
                        <strong>${escapeHTML(b.paymentMethod || "Pay at Salon")}</strong>
                        <span style="font-size:0.82rem;">Paid: $${Number(b.amountPaid || 0)}</span>
                      </div>
                      <div>
                        <span>Hair Texture</span>
                        <strong>${escapeHTML(b.texture || "Not specified")}</strong>
                      </div>
                    </div>

                    ${
                      b.paypalOrderId
                        ? `<div style="font-size:0.84rem;color:#1b5e20;"><strong>PayPal Order ID:</strong> ${escapeHTML(b.paypalOrderId)}</div>`
                        : ""
                    }
                    ${
                      b.notes
                        ? `<div style="font-size:0.86rem;color:var(--text-muted);"><strong>Client Notes:</strong> ${escapeHTML(b.notes)}</div>`
                        : ""
                    }

                    <div class="admin-booking-actions">
                      ${
                        b.status !== "approved"
                          ? `<button type="button" class="admin-btn approve" data-bk-approve="${b.id}">✓ Approve &amp; Book</button>`
                          : ""
                      }
                      ${
                        b.status !== "disapproved"
                          ? `<button type="button" class="admin-btn disapprove" data-bk-disapprove="${b.id}">✕ Deny Booking</button>`
                          : ""
                      }
                      <button type="button" class="admin-btn" data-bk-copy-link="${escapeHTML(reviewUrl)}" data-bk-copy-id="${b.id}">
                        ${isCopied ? "✓ Link Copied" : "🔗 Copy Approve Link"}
                      </button>
                      <button type="button" class="admin-btn" data-bk-reschedule="${b.id}">✎ Change Time Slot</button>
                      <button type="button" class="admin-btn" data-bk-delete="${b.id}" style="color:#b3261e;">Delete</button>
                    </div>
                    ${rescheduleBox}
                  </div>
                `
                    : ""
                }
              </div>
            `;
          })
          .join("")
      : `<div class="admin-panel" style="text-align:center;color:var(--text-muted);">No bookings match the current filter.</div>`;

    return `
      <div class="admin-toolbar">
        <div class="admin-filter-chips">
          ${["all", "pending", "approved", "disapproved"]
            .map(
              (f) => `
              <button type="button" class="admin-chip${state.filter === f ? " active" : ""}" data-bk-filter="${f}">
                ${f === "approved" ? "Booked" : f === "disapproved" ? "Denied" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            `
            )
            .join("")}
        </div>
        <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;">
          <input type="search" id="admin-bk-search" class="admin-search-input" placeholder="Search client, service, or ref..." value="${escapeHTML(state.search)}">
          <button type="button" class="admin-btn" data-bk-seed-demo>+ Load Demo Bookings</button>
        </div>
      </div>
      <div class="admin-booking-list">${cardsHTML}</div>
    `;
  }

  function renderSlotsTab() {
    const dateISO = state.selectedDateISO;
    const isOpen = Store.isDateOpen(dateISO);
    const rawSlots = Store.getRawSlotsForDate(dateISO);
    const schedule = Store.getScheduleConfig();

    const slotsHTML = rawSlots.length
      ? rawSlots
          .map((slot) => {
            const isEditing = state.editingSlotMin === slot.minutes;
            return `
              <div class="admin-slot-tile${slot.isBlocked ? " blocked" : ""}">
                <div class="admin-slot-tile-top">
                  <span>${slot.label}</span>
                  <span style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:${
                    slot.isBooked
                      ? "#a65b00"
                      : slot.isBlocked
                      ? "#b3261e"
                      : slot.isCustom
                      ? "#2e7d32"
                      : "var(--text-light)"
                  };">
                    ${slot.isBooked ? "Booked" : slot.isBlocked ? "Blocked" : slot.isCustom ? "Custom" : "Open"}
                  </span>
                </div>
                ${
                  isEditing
                    ? `
                      <form class="admin-slot-edit-form" data-edit-old-min="${slot.minutes}" style="display:flex;gap:0.4rem;align-items:center;">
                        <input type="time" name="newTime" class="form-input" style="padding:0.3rem 0.5rem;font-size:0.82rem;" value="${Store.minutesToTimeInput(slot.minutes)}" required>
                        <button type="submit" class="admin-mini-btn">Save</button>
                        <button type="button" class="admin-mini-btn" data-slot-edit-cancel>Cancel</button>
                      </form>
                    `
                    : `
                      <div class="admin-slot-tile-actions">
                        <button type="button" class="admin-mini-btn" data-slot-edit="${slot.minutes}">Edit Time</button>
                        <button type="button" class="admin-mini-btn" data-slot-toggle="${slot.minutes}">${slot.isBlocked ? "Restore" : "Block"}</button>
                        <button type="button" class="admin-mini-btn danger" data-slot-remove="${slot.minutes}">Remove</button>
                      </div>
                    `
                }
              </div>
            `;
          })
          .join("")
      : `<div style="color:var(--text-muted);font-size:0.9rem;margin-top:1rem;">No time slots on this date. Use "Add Time Slot" above or reopen the date.</div>`;

    return `
      <div class="admin-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
          <div>
            <h3 class="heading-md" style="margin-bottom:0.2rem;">Manage Date Time Slots</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);">${Store.formatDisplayDate(dateISO)} — Status: <strong>${isOpen ? "Open" : "Closed"}</strong></p>
          </div>
          <div style="display:flex;gap:0.6rem;align-items:center;flex-wrap:wrap;">
            <input type="date" id="admin-slot-date" class="form-input" style="width:auto;padding:0.5rem 0.8rem;" value="${dateISO}">
            <button type="button" class="admin-btn ${isOpen ? "disapprove" : "approve"}" data-date-toggle-closed>
              ${isOpen ? "Close This Date" : "Reopen This Date"}
            </button>
          </div>
        </div>

        <form id="admin-add-slot-form" style="display:flex;gap:0.6rem;align-items:center;flex-wrap:wrap;margin-top:1.2rem;padding-top:1rem;border-top:1px solid var(--border-light);">
          <label for="admin-new-slot-time" style="font-size:0.86rem;font-weight:600;color:var(--text-dark);">Add Custom Time Slot:</label>
          <input type="time" id="admin-new-slot-time" class="form-input" style="width:auto;padding:0.45rem 0.8rem;" value="18:30" required>
          <button type="submit" class="admin-btn primary">+ Add Time Slot</button>
        </form>

        <div class="admin-slots-grid">${slotsHTML}</div>
      </div>

      <div class="admin-panel">
        <h3 class="heading-md" style="margin-bottom:0.3rem;">Default Weekly Salon Hours</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);">Changes apply to all future dates unless overridden above.</p>

        <form id="admin-weekly-form">
          <div class="admin-days-row">
            ${DAY_NAMES.map(
              (name, idx) => `
              <label class="admin-day-pill">
                <input type="checkbox" name="openDays" value="${idx}" ${schedule.openDays.includes(idx) ? "checked" : ""}>
                <span>${name}</span>
              </label>
            `
            ).join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-end;">
            <div>
              <label class="form-label" for="admin-open-time">Open Time</label>
              <input type="time" id="admin-open-time" class="form-input" style="width:auto;" value="${Store.minutesToTimeInput(schedule.openMin)}" required>
            </div>
            <div>
              <label class="form-label" for="admin-close-time">Close Time</label>
              <input type="time" id="admin-close-time" class="form-input" style="width:auto;" value="${Store.minutesToTimeInput(schedule.closeMin)}" required>
            </div>
            <div>
              <label class="form-label" for="admin-step-min">Slot Interval</label>
              <select id="admin-step-min" class="form-select" style="width:auto;">
                <option value="15" ${schedule.stepMin === 15 ? "selected" : ""}>15 minutes</option>
                <option value="30" ${schedule.stepMin === 30 ? "selected" : ""}>30 minutes</option>
                <option value="60" ${schedule.stepMin === 60 ? "selected" : ""}>60 minutes</option>
              </select>
            </div>
            <button type="submit" class="admin-btn primary" style="padding:0.65rem 1.3rem;">Save Weekly Hours</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderServicesTab() {
    const services = Store.getServices();
    const groups = Store.getServiceGroups();
    const totalCount = Object.keys(services).length;
    const categoryOptions = [
      "Haircuts & Styling",
      "Color & Highlights",
      "Treatments",
      "Extensions & Removals"
    ];

    const groupsHTML = groups.length
      ? groups
          .map((group) => {
            const rowsHTML = group.slugs
              .map((slug) => {
                const svc = services[slug];
                if (!svc) return "";
                const isEditing = state.editingServiceSlug === slug;

                if (isEditing) {
                  return `
                    <form class="admin-booking-card admin-service-edit-form" data-edit-svc-slug="${escapeHTML(slug)}">
                      <div class="custom-form-grid">
                        <div class="form-group">
                          <label class="form-label">Service Name *</label>
                          <input type="text" name="name" class="form-input" value="${escapeHTML(svc.name)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Category *</label>
                          <input type="text" name="category" list="admin-svc-categories" class="form-input" value="${escapeHTML(svc.category)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Duration (minutes) *</label>
                          <input type="number" name="minutes" min="15" step="5" class="form-input" value="${Number(svc.minutes)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Display Duration</label>
                          <input type="text" name="displayDuration" class="form-input" value="${escapeHTML(svc.displayDuration)}" placeholder="e.g. 90 min">
                        </div>
                        <div class="form-group">
                          <label class="form-label">Price *</label>
                          <input type="text" name="price" class="form-input" value="${escapeHTML(svc.price)}" required>
                        </div>
                        <div class="form-group">
                          <label class="form-label">Deposit</label>
                          <input type="text" name="deposit" class="form-input" value="${escapeHTML(svc.deposit)}" placeholder="$25 or None">
                        </div>
                        <div class="form-group custom-form-full">
                          <label class="admin-day-pill">
                            <input type="checkbox" name="haircutAddon" ${svc.haircutAddon ? "checked" : ""}>
                            <span>Allow "Add a Haircut — $50" add-on</span>
                          </label>
                        </div>
                      </div>
                      <div class="admin-booking-actions">
                        <button type="submit" class="admin-btn primary">Save Changes</button>
                        <button type="button" class="admin-btn" data-svc-edit-cancel>Cancel</button>
                      </div>
                    </form>
                  `;
                }

                return `
                  <div class="admin-booking-card" style="padding:1.1rem 1.35rem;">
                    <div class="admin-booking-top" style="align-items:center;">
                      <div>
                        <div style="font-family:var(--font-serif);font-size:1.25rem;font-weight:600;color:var(--text-dark);">
                          ${escapeHTML(svc.name)}
                        </div>
                        <div style="font-size:0.84rem;color:var(--text-muted);">
                          ${escapeHTML(svc.displayDuration)} (${Number(svc.minutes)} min) • Price: <strong>${escapeHTML(svc.price)}</strong> • Deposit: <strong>${escapeHTML(svc.deposit)}</strong>
                        </div>
                      </div>
                      <div class="admin-booking-actions">
                        ${
                          svc.haircutAddon
                            ? `<span class="admin-badge approved">+ Haircut $50</span>`
                            : ""
                        }
                        <button type="button" class="admin-btn" data-svc-edit="${escapeHTML(slug)}">✎ Edit</button>
                        <button type="button" class="admin-btn" data-svc-delete="${escapeHTML(slug)}" style="color:#b3261e;">Delete</button>
                      </div>
                    </div>
                  </div>
                `;
              })
              .join("");

            return `
              <div style="margin-bottom:1.4rem;">
                <h4 class="fostio-selector-group-title" style="margin-bottom:0.8rem;">${escapeHTML(group.title)}</h4>
                <div class="admin-booking-list">${rowsHTML}</div>
              </div>
            `;
          })
          .join("")
      : `<div class="admin-panel" style="text-align:center;color:var(--text-muted);">No services yet. Add one above or restore defaults.</div>`;

    return `
      <datalist id="admin-svc-categories">
        ${categoryOptions.map((c) => `<option value="${c}"></option>`).join("")}
      </datalist>

      ${
        state.serviceNotice
          ? `<div style="margin-bottom:1rem;padding:0.75rem 1rem;border-radius:10px;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;font-size:0.88rem;font-weight:600;">
              ✓ ${escapeHTML(state.serviceNotice)}
            </div>`
          : ""
      }

      <div class="admin-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1rem;">
          <div>
            <h3 class="heading-md" style="margin-bottom:0.2rem;">Add New Service</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);">Any service added, edited, or deleted here syncs immediately with <code>book.html</code>.</p>
          </div>
          <button type="button" class="admin-btn" data-svc-reset>Reset Default Services</button>
        </div>

        <form id="admin-add-service-form">
          <div class="custom-form-grid">
            <div class="form-group">
              <label class="form-label" for="svc-add-name">Service Name *</label>
              <input type="text" id="svc-add-name" class="form-input" placeholder="e.g. Hydration Steam Mask" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-category">Category *</label>
              <input type="text" id="svc-add-category" list="admin-svc-categories" class="form-input" value="Treatments" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-minutes">Duration (minutes) *</label>
              <input type="number" id="svc-add-minutes" min="15" step="5" class="form-input" value="60" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-display">Display Duration (optional)</label>
              <input type="text" id="svc-add-display" class="form-input" placeholder="e.g. 60 min">
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-price">Price *</label>
              <input type="text" id="svc-add-price" class="form-input" placeholder="e.g. $85" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="svc-add-deposit">Deposit</label>
              <input type="text" id="svc-add-deposit" class="form-input" value="$25" placeholder="$25 or None">
            </div>
            <div class="form-group custom-form-full">
              <label class="admin-day-pill">
                <input type="checkbox" id="svc-add-addon">
                <span>Allow "Add a Haircut — $50" add-on</span>
              </label>
            </div>
          </div>

          <div style="margin-top:1rem;display:flex;justify-content:flex-end;">
            <button type="submit" class="admin-btn primary" style="padding:0.65rem 1.4rem;">+ Add Service</button>
          </div>
        </form>
      </div>

      <div class="admin-panel">
        <h3 class="heading-md" style="margin-bottom:1rem;">All Services (${totalCount})</h3>
        ${groupsHTML}
      </div>
    `;
  }

  function renderPaymentsTab() {
    const cfg = Store.getPaymentConfig();
    const hasClientId = Boolean(cfg.paypalClientId && cfg.paypalClientId.trim());

    return `
      <div class="admin-panel">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:1.2rem;">
          <div>
            <h3 class="heading-md" style="margin-bottom:0.25rem;">PayPal &amp; Payment API Settings</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);">
              Enter your PayPal API credentials below to enable live PayPal checkout on the client booking page.
            </p>
          </div>
          <span class="admin-badge ${hasClientId && cfg.paypalEnabled ? "approved" : "unpaid"}">
            ${hasClientId && cfg.paypalEnabled ? `PayPal Connected (${cfg.paypalEnv})` : "PayPal Client ID Not Set"}
          </span>
        </div>

        ${
          state.paymentSavedNotice
            ? `<div style="margin-bottom:1rem;padding:0.75rem 1rem;border-radius:10px;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;font-size:0.88rem;font-weight:600;">
                ✓ Payment &amp; API settings saved. Client booking page updated immediately.
              </div>`
            : ""
        }

        <form id="admin-payment-form">
          <div class="custom-form-grid">
            <div class="form-group custom-form-full">
              <label class="form-label">Enabled Client Payment Methods</label>
              <div class="admin-days-row" style="margin:0.4rem 0 0;">
                <label class="admin-day-pill">
                  <input type="checkbox" id="pay-paypal-enabled" ${cfg.paypalEnabled ? "checked" : ""}>
                  <span>PayPal Checkout</span>
                </label>
                <label class="admin-day-pill">
                  <input type="checkbox" id="pay-card-enabled" ${cfg.cardEnabled ? "checked" : ""}>
                  <span>Credit / Debit Card</span>
                </label>
                <label class="admin-day-pill">
                  <input type="checkbox" id="pay-salon-enabled" ${cfg.salonPayEnabled ? "checked" : ""}>
                  <span>Pay at Salon</span>
                </label>
              </div>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-paypal-client-id">PayPal Client ID *</label>
              <input type="text" id="pay-paypal-client-id" class="form-input" placeholder="e.g. AZDxjDScFpQtjWTOUtWKbyN_bDt4OgqaF4eYXlewfBP4-8aqX3PiV8e1GWU6liB2CUXlkA59kJXE7M6R" value="${escapeHTML(cfg.paypalClientId)}">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;margin-top:0.35rem;">
                Get this from <strong>developer.paypal.com → Apps &amp; Credentials</strong>. Used by the live PayPal Checkout SDK on <code>book.html</code>.
              </span>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-paypal-secret">PayPal Client Secret (for Backend Server Capture)</label>
              <input type="password" id="pay-paypal-secret" class="form-input" placeholder="Optional — required only if using a custom backend API for server-side capture" value="${escapeHTML(cfg.paypalSecret)}">
            </div>

            <div class="form-group">
              <label class="form-label" for="pay-paypal-env">PayPal Environment</label>
              <select id="pay-paypal-env" class="form-select">
                <option value="sandbox" ${cfg.paypalEnv === "sandbox" ? "selected" : ""}>Sandbox (Testing)</option>
                <option value="live" ${cfg.paypalEnv === "live" ? "selected" : ""}>Live (Production)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="pay-currency">Currency</label>
              <select id="pay-currency" class="form-select">
                <option value="USD" ${cfg.currency === "USD" ? "selected" : ""}>USD ($)</option>
                <option value="CAD" ${cfg.currency === "CAD" ? "selected" : ""}>CAD ($)</option>
                <option value="GBP" ${cfg.currency === "GBP" ? "selected" : ""}>GBP (£)</option>
                <option value="EUR" ${cfg.currency === "EUR" ? "selected" : ""}>EUR (€)</option>
              </select>
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-backend-url">Optional Backend API Endpoint URL</label>
              <input type="url" id="pay-backend-url" class="form-input" placeholder="https://api.yourdomain.com/bookings (leave blank for local mode)" value="${escapeHTML(cfg.backendApiUrl)}">
            </div>

            <div class="form-group custom-form-full">
              <label class="form-label" for="pay-ghl-webhook">GoHighLevel Webhook URL (Automation)</label>
              <input type="url" id="pay-ghl-webhook" class="form-input" placeholder="https://services.leadconnectorhq.com/hooks/..." value="${escapeHTML(cfg.ghlWebhookUrl || "")}">
              <span style="font-size:0.78rem;color:var(--text-muted);display:block;margin-top:0.35rem;">
                Fires automatically on <code>booking.created</code>, <code>booking.approved</code>, and <code>booking.denied</code> with full booking data &amp; review link.
              </span>
            </div>
          </div>

          <div style="margin-top:1.4rem;padding-top:1rem;border-top:1px solid var(--border-light);display:flex;justify-content:flex-end;">
            <button type="submit" class="admin-btn primary" style="padding:0.7rem 1.5rem;">Save Payment &amp; API Settings</button>
          </div>
        </form>
      </div>

      <div class="admin-panel">
        <h3 class="heading-md" style="margin-bottom:0.25rem;">Admin Password &amp; Security</h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:1.2rem;">Update the password used to unlock this Admin Dashboard.</p>
        ${
          state.passwordNotice
            ? `<div style="margin-bottom:1rem;padding:0.75rem 1rem;border-radius:10px;background:#e8f5e9;border:1px solid #a5d6a7;color:#1b5e20;font-size:0.88rem;font-weight:600;">✓ ${escapeHTML(state.passwordNotice)}</div>`
            : ""
        }
        ${
          state.passwordError
            ? `<div class="custom-form-error" style="margin-bottom:1rem;">${escapeHTML(state.passwordError)}</div>`
            : ""
        }
        <form id="admin-change-pass-form">
          <div class="custom-form-grid">
            <div class="form-group">
              <label class="form-label" for="admin-new-pass">New Password (min 6 chars) *</label>
              <input type="password" id="admin-new-pass" class="form-input" minlength="6" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="admin-confirm-pass">Confirm New Password *</label>
              <input type="password" id="admin-confirm-pass" class="form-input" minlength="6" required>
            </div>
          </div>
          <div style="margin-top:1.1rem;display:flex;justify-content:flex-end;">
            <button type="submit" class="admin-btn primary">Update Admin Password</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderLoginScreen() {
    return `
      <div class="custom-cal-card custom-form-card" style="max-width:480px;margin:2rem auto;">
        <h1 class="heading-lg" style="margin-bottom:0.4rem;">Admin Login</h1>
        <p style="font-size:0.92rem;color:var(--text-muted);margin-bottom:1.5rem;">
          Enter your admin password to manage bookings, time slots, services, and payment settings.
        </p>

        ${
          state.authError
            ? `<div class="custom-form-error" style="margin-bottom:1rem;">${escapeHTML(state.authError)}</div>`
            : ""
        }

        <form id="admin-login-form">
          <div class="form-group">
            <label class="form-label" for="admin-login-pass">Password</label>
            <input type="password" id="admin-login-pass" class="form-input" placeholder="Enter admin password" autocomplete="current-password" required autofocus>
          </div>
          <div style="margin-top:1.4rem;display:flex;justify-content:space-between;align-items:center;gap:1rem;">
            <a href="/book" style="font-size:0.86rem;color:var(--accent-rose-dark);text-decoration:underline;">← Back to Booking</a>
            <button type="submit" class="btn-pill btn-primary">
              <span>Unlock Dashboard</span>
              <span class="btn-arrow-circle">→</span>
            </button>
          </div>
        </form>
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("admin-dashboard-root");
    if (!root) return;

    if (!Store.isAdminAuthenticated()) {
      root.innerHTML = renderLoginScreen();
      return;
    }

    const bookings = Store.getBookings();
    root.innerHTML = `
      <div class="admin-shell">
        <div class="admin-header-bar">
          <div>
            <h1 class="heading-lg">Admin Booking Dashboard</h1>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
            <a href="/book" class="btn-pill btn-secondary">Open Client Booking ↗</a>
            <button type="button" class="admin-btn" data-admin-logout>🔒 Lock Admin</button>
          </div>
        </div>

        ${renderKPIs(bookings)}

        <div class="admin-tabs">
          <button type="button" class="admin-tab-btn${state.tab === "bookings" ? " active" : ""}" data-admin-tab="bookings">
            Bookings &amp; Approvals (${bookings.length})
          </button>
          <button type="button" class="admin-tab-btn${state.tab === "slots" ? " active" : ""}" data-admin-tab="slots">
            Time Slots &amp; Schedule
          </button>
          <button type="button" class="admin-tab-btn${state.tab === "services" ? " active" : ""}" data-admin-tab="services">
            Services Menu (${Object.keys(Store.getServices()).length})
          </button>
          <button type="button" class="admin-tab-btn${state.tab === "payments" ? " active" : ""}" data-admin-tab="payments">
            Payment &amp; API Settings
          </button>
        </div>

        ${
          state.tab === "bookings"
            ? renderBookingsTab(bookings)
            : state.tab === "slots"
            ? renderSlotsTab()
            : state.tab === "services"
            ? renderServicesTab()
            : renderPaymentsTab()
        }
      </div>
    `;
  }

  document.addEventListener("click", (event) => {
    if (event.target?.closest?.("[data-admin-logout]")) {
      Store.logoutAdmin();
      state.authError = "";
      render();
      return;
    }

    const tabBtn = event.target?.closest?.("[data-admin-tab]");
    if (tabBtn) {
      state.tab = tabBtn.getAttribute("data-admin-tab");
      state.paymentSavedNotice = false;
      state.serviceNotice = "";
      render();
      return;
    }

    if (event.target?.closest?.("[data-bk-seed-demo]")) {
      Store.seedDemoBookings();
      render();
      return;
    }

    const filterBtn = event.target?.closest?.("[data-bk-filter]");
    if (filterBtn) {
      state.filter = filterBtn.getAttribute("data-bk-filter");
      render();
      return;
    }

    const copyBtn = event.target?.closest?.("[data-bk-copy-link]");
    if (copyBtn) {
      const url = copyBtn.getAttribute("data-bk-copy-link");
      const id = copyBtn.getAttribute("data-bk-copy-id");
      if (url && navigator.clipboard) {
        navigator.clipboard.writeText(url).catch(() => {});
      }
      state.copiedBookingId = id;
      render();
      return;
    }

    if (!event.target?.closest?.("[data-stop-toggle] button:not([data-bk-toggle])")) {
      const toggleEl = event.target?.closest?.("[data-bk-toggle]");
      if (toggleEl) {
        const id = toggleEl.getAttribute("data-bk-toggle");
        state.expandedBookingId = state.expandedBookingId === id ? null : id;
        render();
        return;
      }
    }

    const approveBtn = event.target?.closest?.("[data-bk-approve]");
    if (approveBtn) {
      Store.updateBookingStatus(approveBtn.getAttribute("data-bk-approve"), "approved");
      render();
      return;
    }

    const disapproveBtn = event.target?.closest?.("[data-bk-disapprove]");
    if (disapproveBtn) {
      Store.updateBookingStatus(disapproveBtn.getAttribute("data-bk-disapprove"), "disapproved");
      render();
      return;
    }

    const rescheduleBtn = event.target?.closest?.("[data-bk-reschedule]");
    if (rescheduleBtn) {
      state.editingBookingId = rescheduleBtn.getAttribute("data-bk-reschedule");
      render();
      return;
    }

    if (event.target?.closest?.("[data-cancel-reschedule]")) {
      state.editingBookingId = null;
      render();
      return;
    }

    const deleteBtn = event.target?.closest?.("[data-bk-delete]");
    if (deleteBtn) {
      Store.deleteBooking(deleteBtn.getAttribute("data-bk-delete"));
      render();
      return;
    }

    if (event.target?.closest?.("[data-date-toggle-closed]")) {
      Store.toggleDateClosed(state.selectedDateISO);
      render();
      return;
    }

    const slotEditBtn = event.target?.closest?.("[data-slot-edit]");
    if (slotEditBtn) {
      state.editingSlotMin = Number(slotEditBtn.getAttribute("data-slot-edit"));
      render();
      return;
    }

    if (event.target?.closest?.("[data-slot-edit-cancel]")) {
      state.editingSlotMin = null;
      render();
      return;
    }

    const slotToggleBtn = event.target?.closest?.("[data-slot-toggle]");
    if (slotToggleBtn) {
      Store.toggleSlotBlocked(
        state.selectedDateISO,
        Number(slotToggleBtn.getAttribute("data-slot-toggle"))
      );
      render();
      return;
    }

    const slotRemoveBtn = event.target?.closest?.("[data-slot-remove]");
    if (slotRemoveBtn) {
      Store.removeSlot(
        state.selectedDateISO,
        Number(slotRemoveBtn.getAttribute("data-slot-remove"))
      );
      render();
      return;
    }

    const svcEditBtn = event.target?.closest?.("[data-svc-edit]");
    if (svcEditBtn) {
      state.editingServiceSlug = svcEditBtn.getAttribute("data-svc-edit");
      state.serviceNotice = "";
      render();
      return;
    }

    if (event.target?.closest?.("[data-svc-edit-cancel]")) {
      state.editingServiceSlug = null;
      render();
      return;
    }

    const svcDeleteBtn = event.target?.closest?.("[data-svc-delete]");
    if (svcDeleteBtn) {
      const slug = svcDeleteBtn.getAttribute("data-svc-delete");
      Store.deleteService(slug);
      state.editingServiceSlug = null;
      state.serviceNotice = "Service deleted and synced to booking page.";
      render();
      return;
    }

    if (event.target?.closest?.("[data-svc-reset]")) {
      Store.resetDefaultServices();
      state.editingServiceSlug = null;
      state.serviceNotice = "Restored default 14 services.";
      render();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target?.id === "admin-bk-search") {
      state.search = event.target.value;
      render();
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target?.id === "admin-slot-date" && event.target.value) {
      state.selectedDateISO = event.target.value;
      state.editingSlotMin = null;
      render();
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target;

    if (form?.classList?.contains("admin-reschedule-form")) {
      event.preventDefault();
      const id = form.getAttribute("data-reschedule-id");
      const dateISO = form.querySelector('input[name="dateISO"]')?.value;
      const timeMin = Store.timeInputToMinutes(form.querySelector('input[name="timeHHMM"]')?.value);
      if (id && dateISO && timeMin !== null) {
        Store.rescheduleBooking(id, dateISO, timeMin);
        state.editingBookingId = null;
        render();
      }
      return;
    }

    if (form?.id === "admin-add-slot-form") {
      event.preventDefault();
      const timeMin = Store.timeInputToMinutes(
        document.getElementById("admin-new-slot-time")?.value
      );
      if (timeMin !== null) {
        Store.addCustomSlot(state.selectedDateISO, timeMin);
        render();
      }
      return;
    }

    if (form?.classList?.contains("admin-slot-edit-form")) {
      event.preventDefault();
      const oldMin = Number(form.getAttribute("data-edit-old-min"));
      const newMin = Store.timeInputToMinutes(form.querySelector('input[name="newTime"]')?.value);
      if (newMin !== null) {
        Store.editSlotTime(state.selectedDateISO, oldMin, newMin);
        state.editingSlotMin = null;
        render();
      }
      return;
    }

    if (form?.id === "admin-weekly-form") {
      event.preventDefault();
      const openDays = Array.from(form.querySelectorAll('input[name="openDays"]:checked')).map(
        (el) => Number(el.value)
      );
      const openMin = Store.timeInputToMinutes(document.getElementById("admin-open-time")?.value);
      const closeMin = Store.timeInputToMinutes(document.getElementById("admin-close-time")?.value);
      const stepMin = Number(document.getElementById("admin-step-min")?.value || 30);

      if (openMin !== null && closeMin !== null && closeMin > openMin) {
        Store.saveScheduleConfig({ openDays, openMin, closeMin, stepMin });
        render();
      }
      return;
    }

    if (form?.id === "admin-add-service-form") {
      event.preventDefault();
      const name = document.getElementById("svc-add-name")?.value.trim();
      const category = document.getElementById("svc-add-category")?.value.trim();
      const minutes = Number(document.getElementById("svc-add-minutes")?.value || 60);
      const displayDuration = document.getElementById("svc-add-display")?.value.trim();
      const price = document.getElementById("svc-add-price")?.value.trim();
      const deposit = document.getElementById("svc-add-deposit")?.value.trim();
      const haircutAddon = Boolean(document.getElementById("svc-add-addon")?.checked);

      if (name && price) {
        const added = Store.addService({
          name,
          category,
          minutes,
          displayDuration,
          price,
          deposit,
          haircutAddon
        });
        state.serviceNotice = `Added "${added.name}" and synced to booking page.`;
        render();
      }
      return;
    }

    if (form?.classList?.contains("admin-service-edit-form")) {
      event.preventDefault();
      const slug = form.getAttribute("data-edit-svc-slug");
      const name = form.querySelector('input[name="name"]')?.value.trim();
      const category = form.querySelector('input[name="category"]')?.value.trim();
      const minutes = Number(form.querySelector('input[name="minutes"]')?.value || 60);
      const displayDuration = form.querySelector('input[name="displayDuration"]')?.value.trim();
      const price = form.querySelector('input[name="price"]')?.value.trim();
      const deposit = form.querySelector('input[name="deposit"]')?.value.trim();
      const haircutAddon = Boolean(form.querySelector('input[name="haircutAddon"]')?.checked);

      if (slug && name && price) {
        const updated = Store.updateService(slug, {
          name,
          category,
          minutes,
          displayDuration,
          price,
          deposit,
          haircutAddon
        });
        state.editingServiceSlug = null;
        state.serviceNotice = `Updated "${updated?.name || slug}" and synced to booking page.`;
        render();
      }
      return;
    }

    if (form?.id === "admin-login-form") {
      event.preventDefault();
      const pass = document.getElementById("admin-login-pass")?.value || "";
      if (Store.verifyAdminPassword(pass)) {
        state.authError = "";
        render();
      } else {
        state.authError = "Incorrect password. Please try again.";
        render();
      }
      return;
    }

    if (form?.id === "admin-change-pass-form") {
      event.preventDefault();
      const next = document.getElementById("admin-new-pass")?.value || "";
      const confirm = document.getElementById("admin-confirm-pass")?.value || "";
      state.passwordNotice = "";
      state.passwordError = "";
      if (next.length < 6) {
        state.passwordError = "Password must be at least 6 characters.";
      } else if (next !== confirm) {
        state.passwordError = "Passwords do not match.";
      } else {
        Store.setAdminPassword(next);
        state.passwordNotice = "Admin password updated successfully.";
      }
      render();
      return;
    }

    if (form?.id === "admin-payment-form") {
      event.preventDefault();
      Store.savePaymentConfig({
        paypalEnabled: Boolean(document.getElementById("pay-paypal-enabled")?.checked),
        cardEnabled: Boolean(document.getElementById("pay-card-enabled")?.checked),
        salonPayEnabled: Boolean(document.getElementById("pay-salon-enabled")?.checked),
        paypalClientId: document.getElementById("pay-paypal-client-id")?.value.trim() || "",
        paypalSecret: document.getElementById("pay-paypal-secret")?.value.trim() || "",
        paypalEnv: document.getElementById("pay-paypal-env")?.value || "sandbox",
        currency: document.getElementById("pay-currency")?.value || "USD",
        backendApiUrl: document.getElementById("pay-backend-url")?.value.trim() || "",
        ghlWebhookUrl: document.getElementById("pay-ghl-webhook")?.value.trim() || ""
      });
      state.paymentSavedNotice = true;
      render();
    }
  });

  window.addEventListener("storage", () => {
    render();
  });

  function syncDeepLinkBooking() {
    try {
      const params = new URLSearchParams(window.location.search);
      const bkId = params.get("booking");
      if (bkId) {
        state.tab = "bookings";
        state.filter = "all";
        state.expandedBookingId = bkId;
      }
    } catch {
      // Ignore URL parse errors
    }
  }

  window.__alexisRenderAdmin = () => {
    syncDeepLinkBooking();
    render();
  };
  syncDeepLinkBooking();
  if (document.getElementById("admin-dashboard-root")) { render(); }
})();

export function initAdminDashboard() { if (window.__alexisRenderAdmin) window.__alexisRenderAdmin(); }
