/**
 * Shared Booking & Schedule Store (localStorage-backed)
 * Connects book.html (client booking) and admin.html (admin dashboard).
 */
(function (global) {
  "use strict";

  const KEYS = {
    BOOKINGS: "alexis_bookings_v2",
    SCHEDULE: "alexis_schedule_v2",
    OVERRIDES: "alexis_date_overrides_v2",
    PAYMENT: "alexis_payment_config_v1",
    SERVICES: "alexis_services_v1",
    ADMIN_PASS: "alexis_admin_pass_v1"
  };

  const SESSION_AUTH_KEY = "alexis_admin_authed_v1";
  const DEFAULT_ADMIN_PASSWORD = "alexis2026";

  const DEFAULT_PAYMENT_CONFIG = {
    paypalEnabled: true,
    paypalClientId: "",
    paypalSecret: "",
    paypalEnv: "sandbox", // "sandbox" | "live"
    currency: "USD",
    cardEnabled: true,
    salonPayEnabled: true,
    backendApiUrl: "",
    ghlWebhookUrl: ""
  };

  const SERVICES = {
    haircut: {
      minutes: 90,
      name: "Haircut",
      displayDuration: "90 min",
      price: "$95",
      deposit: "$25",
      category: "Haircuts & Styling"
    },
    "pixie-cut": {
      minutes: 90,
      name: "Pixie Cut",
      displayDuration: "90 min",
      price: "$75",
      deposit: "None",
      category: "Haircuts & Styling"
    },
    "curl-cut": {
      minutes: 180,
      name: "Curl Cut",
      displayDuration: "180 min",
      price: "$250",
      deposit: "$25",
      category: "Haircuts & Styling"
    },
    blowdry: {
      minutes: 60,
      name: "Blowdry",
      displayDuration: "60 min",
      price: "$50",
      deposit: "None",
      category: "Haircuts & Styling"
    },
    "silk-press": {
      minutes: 120,
      name: "Silk Press",
      displayDuration: "120 min",
      price: "$125",
      deposit: "$25",
      category: "Haircuts & Styling"
    },
    "single-process-color": {
      minutes: 100,
      name: "Single Process Color",
      displayDuration: "100 min",
      price: "$150",
      deposit: "$25",
      category: "Color & Highlights"
    },
    "hair-gloss-treatment": {
      minutes: 45,
      name: "Hair Gloss Treatment",
      displayDuration: "30–45 minutes",
      price: "$80",
      deposit: "$25",
      category: "Color & Highlights"
    },
    "face-frame-foil": {
      minutes: 90,
      name: "Face Frame Foil",
      displayDuration: "90 min",
      price: "$150",
      deposit: "None",
      category: "Color & Highlights"
    },
    "half-head-highlights": {
      minutes: 150,
      name: "Half Head Highlights",
      displayDuration: "150 min",
      price: "$200",
      deposit: "$25",
      category: "Color & Highlights"
    },
    "full-highlight": {
      minutes: 180,
      name: "Full Highlight",
      displayDuration: "3 hours and up",
      price: "$275",
      deposit: "$25",
      category: "Color & Highlights"
    },
    "moisturizing-treatment": {
      minutes: 20,
      name: "Moisturizing Treatment",
      displayDuration: "20 min",
      price: "$30",
      deposit: "None",
      category: "Treatments"
    },
    "cezanne-smoothing": {
      minutes: 180,
      name: "Cezanne Smoothing Treatment",
      displayDuration: "3 hours and up",
      price: "$300",
      deposit: "$50",
      category: "Treatments"
    },
    "ktip-removal": {
      minutes: 180,
      name: "K-Tip Removal",
      displayDuration: "180 min",
      price: "$250",
      deposit: "$50",
      category: "Extensions & Removals"
    },
    "sew-in-removal": {
      minutes: 40,
      name: "Sew In Removal",
      displayDuration: "40 min",
      price: "$55",
      deposit: "None",
      category: "Extensions & Removals"
    }
  };

  const HAIRCUT_ADDONS = {
    "single-process-color": { minutes: 130, price: "$200", displayDuration: "130 min" },
    "face-frame-foil": { minutes: 120, price: "$200", displayDuration: "120 min" },
    "hair-gloss-treatment": { minutes: 75, price: "$130", displayDuration: "75 min" },
    "half-head-highlights": { minutes: 180, price: "$250", displayDuration: "180 min" },
    "full-highlight": { minutes: 210, price: "$325", displayDuration: "3.5 hours and up" },
    "cezanne-smoothing": { minutes: 210, price: "$350", displayDuration: "3.5 hours and up" }
  };

  const SLUG_ALIASES = {
    "signature-haircut": "haircut",
    "signature-curl-cut": "curl-cut",
    "signature-silk-press": "silk-press",
    "full-highlights": "full-highlight",
    "partial-highlights": "half-head-highlights",
    "k-tip-removal": "ktip-removal"
  };

  const SERVICE_GROUPS = [
    {
      title: "Haircuts & Styling",
      slugs: ["pixie-cut", "haircut", "curl-cut", "blowdry", "silk-press"]
    },
    {
      title: "Color & Highlights",
      slugs: [
        "single-process-color",
        "hair-gloss-treatment",
        "face-frame-foil",
        "half-head-highlights",
        "full-highlight"
      ]
    },
    {
      title: "Treatments",
      slugs: ["moisturizing-treatment", "cezanne-smoothing"]
    },
    {
      title: "Extensions & Removals",
      slugs: ["ktip-removal", "sew-in-removal"]
    }
  ];

  const DEFAULT_SCHEDULE = {
    openDays: [2, 3, 4, 5, 6], // Tue - Sat
    openMin: 9 * 60, // 9:00 AM
    closeMin: 18 * 60, // 6:00 PM
    stepMin: 30
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage errors
    }
  }

  function parsePriceNumber(priceStr) {
    const num = Number(String(priceStr || "0").replace(/[^0-9.]/g, ""));
    return Number.isFinite(num) ? num : 0;
  }

  function toISODate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function parseISODate(iso) {
    const [y, m, d] = String(iso).split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDisplayDate(iso) {
    return parseISODate(iso).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  function formatTime(minutes) {
    const h24 = Math.floor(minutes / 60);
    const m = minutes % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(m).padStart(2, "0")} ${period}`;
  }

  function timeInputToMinutes(hhmm) {
    if (!hhmm || !hhmm.includes(":")) return null;
    const [h, m] = hhmm.split(":").map(Number);
    if (!Number.isFinite(h) || !Number.isFinite(m)) return null;
    return h * 60 + m;
  }

  function minutesToTimeInput(minutes) {
    const h = String(Math.floor(minutes / 60)).padStart(2, "0");
    const m = String(minutes % 60).padStart(2, "0");
    return `${h}:${m}`;
  }

  function getScheduleConfig() {
    const saved = readJSON(KEYS.SCHEDULE, null);
    if (!saved) return { ...DEFAULT_SCHEDULE, openDays: [...DEFAULT_SCHEDULE.openDays] };
    return {
      openDays: Array.isArray(saved.openDays) ? saved.openDays : [...DEFAULT_SCHEDULE.openDays],
      openMin: Number.isFinite(saved.openMin) ? saved.openMin : DEFAULT_SCHEDULE.openMin,
      closeMin: Number.isFinite(saved.closeMin) ? saved.closeMin : DEFAULT_SCHEDULE.closeMin,
      stepMin: Number.isFinite(saved.stepMin) ? saved.stepMin : DEFAULT_SCHEDULE.stepMin
    };
  }

  function saveScheduleConfig(config) {
    writeJSON(KEYS.SCHEDULE, config);
  }

  function getAllOverrides() {
    return readJSON(KEYS.OVERRIDES, {});
  }

  function getDateOverride(dateISO) {
    const all = getAllOverrides();
    const entry = all[dateISO] || {};
    return {
      closed: entry.closed === true ? true : entry.closed === false ? false : null,
      addedSlots: Array.isArray(entry.addedSlots) ? [...entry.addedSlots] : [],
      blockedSlots: Array.isArray(entry.blockedSlots) ? [...entry.blockedSlots] : []
    };
  }

  function saveDateOverride(dateISO, override) {
    const all = getAllOverrides();
    all[dateISO] = override;
    writeJSON(KEYS.OVERRIDES, all);
  }

  function isDateOpen(dateISO) {
    const override = getDateOverride(dateISO);
    if (override.closed === true) return false;
    if (override.closed === false) return true;
    const schedule = getScheduleConfig();
    const day = parseISODate(dateISO).getDay();
    return schedule.openDays.includes(day) || override.addedSlots.length > 0;
  }

  function getNextOpenDates(count) {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 1; i <= 45 && dates.length < count; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const iso = toISODate(d);
      if (isDateOpen(iso)) dates.push(iso);
    }
    while (dates.length < count) dates.push(toISODate(today));
    return dates;
  }

  function buildDemoBookings() {
    const [d1, d2, d3] = getNextOpenDates(3);
    const nowIso = new Date().toISOString();
    return [
      {
        id: "bk_demo_1",
        refCode: "ALX-482910",
        status: "pending",
        createdAt: nowIso,
        serviceSlug: "curl-cut",
        serviceName: "Curl Cut",
        addon: false,
        dateISO: d1,
        timeMin: 10 * 60, // 10:00 AM
        minutes: 180,
        displayDuration: "180 min",
        price: "$250",
        deposit: "$25",
        clientName: "Maya Lin",
        phone: "(704) 555-0192",
        email: "maya.lin@example.com",
        texture: "Type 3: Curly / Corkscrew (3A, 3B, 3C)",
        notes: "First-time curl cut! Wearing hair down and clean as requested.",
        paymentStatus: "deposit_paid",
        paymentMethod: "PayPal",
        amountPaid: 25,
        paypalOrderId: "5O190127TN364715T"
      },
      {
        id: "bk_demo_2",
        refCode: "ALX-519304",
        status: "pending",
        createdAt: nowIso,
        serviceSlug: "single-process-color",
        serviceName: "Single Process Color + Haircut",
        addon: true,
        dateISO: d2,
        timeMin: 13 * 60 + 30, // 1:30 PM
        minutes: 130,
        displayDuration: "130 min",
        price: "$200",
        deposit: "$25",
        clientName: "Jasmine Carter",
        phone: "(704) 555-0148",
        email: "jasmine.carter@example.com",
        texture: "Type 4: Coily / Kinky (4A, 4B, 4C)",
        notes: "Looking for warm espresso gloss + trim.",
        paymentStatus: "unpaid",
        paymentMethod: "Pay at Salon",
        amountPaid: 0,
        paypalOrderId: ""
      },
      {
        id: "bk_demo_3",
        refCode: "ALX-603821",
        status: "approved",
        createdAt: nowIso,
        serviceSlug: "silk-press",
        serviceName: "Silk Press",
        addon: false,
        dateISO: d2,
        timeMin: 10 * 60, // 10:00 AM
        minutes: 120,
        displayDuration: "120 min",
        price: "$125",
        deposit: "$25",
        clientName: "Brianna Brooks",
        phone: "(980) 555-0177",
        email: "brianna.brooks@example.com",
        texture: "Type 4: Coily / Kinky (4A, 4B, 4C)",
        notes: "Prefers light bounce and minimal heat.",
        paymentStatus: "paid_in_full",
        paymentMethod: "PayPal",
        amountPaid: 125,
        paypalOrderId: "8XY29104AB881203K"
      },
      {
        id: "bk_demo_4",
        refCode: "ALX-774120",
        status: "disapproved",
        createdAt: nowIso,
        serviceSlug: "blowdry",
        serviceName: "Blowdry",
        addon: false,
        dateISO: d3,
        timeMin: 15 * 60, // 3:00 PM
        minutes: 60,
        displayDuration: "60 min",
        price: "$50",
        deposit: "None",
        clientName: "Taylor Morgan",
        phone: "(704) 555-0115",
        email: "taylor.morgan@example.com",
        texture: "Type 2: Wavy (2A, 2B, 2C)",
        notes: "Requested same-day slot outside availability.",
        paymentStatus: "unpaid",
        paymentMethod: "Pay at Salon",
        amountPaid: 0,
        paypalOrderId: ""
      }
    ];
  }

  function getBookings() {
    try {
      const raw = localStorage.getItem(KEYS.BOOKINGS);
      if (raw === null) {
        const demos = buildDemoBookings();
        writeJSON(KEYS.BOOKINGS, demos);
        return demos;
      }
      return JSON.parse(raw) || [];
    } catch {
      return [];
    }
  }

  function seedDemoBookings() {
    const existing = getBookings();
    const demos = buildDemoBookings();
    const existingIds = new Set(existing.map((b) => b.id));
    const merged = [...demos.filter((d) => !existingIds.has(d.id)), ...existing];
    saveBookings(merged);
    return merged;
  }

  function saveBookings(list) {
    writeJSON(KEYS.BOOKINGS, list);
  }

  function getBookingReviewUrl(id) {
    try {
      return `${window.location.origin}/admin?booking=${encodeURIComponent(id)}`;
    } catch {
      return `/admin?booking=${encodeURIComponent(id)}`;
    }
  }

  function triggerGhlWebhook(eventType, booking) {
    const cfg = getPaymentConfig();
    const url = (cfg.ghlWebhookUrl || "").trim();
    if (!url || !booking) return;
    const payload = {
      event: eventType,
      bookingId: booking.id,
      refCode: booking.refCode,
      status: booking.status,
      clientName: booking.clientName,
      phone: booking.phone,
      email: booking.email,
      serviceName: booking.serviceName,
      dateISO: booking.dateISO,
      time: formatTime(booking.timeMin),
      displayDuration: booking.displayDuration,
      price: booking.price,
      paymentStatus: booking.paymentStatus,
      paymentMethod: booking.paymentMethod,
      amountPaid: booking.amountPaid,
      reviewUrl: getBookingReviewUrl(booking.id)
    };
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).catch(() => {});
  }

  function addBooking(bookingData) {
    const list = getBookings();
    const refCode = "ALX-" + Math.floor(100000 + Math.random() * 900000);
    const record = {
      id: "bk_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      refCode,
      status: "pending",
      createdAt: new Date().toISOString(),
      ...bookingData
    };
    list.unshift(record);
    saveBookings(list);
    triggerGhlWebhook("booking.created", record);
    return record;
  }

  function updateBookingStatus(id, status) {
    const list = getBookings();
    const idx = list.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    list[idx].status = status;
    list[idx].updatedAt = new Date().toISOString();
    saveBookings(list);
    const evt =
      status === "approved"
        ? "booking.approved"
        : status === "disapproved"
        ? "booking.denied"
        : "booking.updated";
    triggerGhlWebhook(evt, list[idx]);
    return list[idx];
  }

  function rescheduleBooking(id, dateISO, timeMin) {
    const list = getBookings();
    const idx = list.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    list[idx].dateISO = dateISO;
    list[idx].timeMin = timeMin;
    list[idx].updatedAt = new Date().toISOString();
    saveBookings(list);
    return list[idx];
  }

  function deleteBooking(id) {
    const list = getBookings().filter((b) => b.id !== id);
    saveBookings(list);
  }

  function isSlotBooked(dateISO, startMin, durationMin) {
    const active = getBookings().filter(
      (b) => b.dateISO === dateISO && b.status !== "disapproved"
    );
    const endMin = startMin + durationMin;
    return active.some((b) => {
      const bStart = Number(b.timeMin);
      const bEnd = bStart + Number(b.minutes || 60);
      return startMin < bEnd && endMin > bStart;
    });
  }

  /**
   * Returns all raw slots for a given date (used by Admin Schedule Manager).
   */
  function getRawSlotsForDate(dateISO) {
    const schedule = getScheduleConfig();
    const override = getDateOverride(dateISO);
    const day = parseISODate(dateISO).getDay();
    const baseOpen = override.closed === false || (override.closed !== true && schedule.openDays.includes(day));

    const slotSet = new Set();
    if (baseOpen) {
      for (let m = schedule.openMin; m < schedule.closeMin; m += schedule.stepMin) {
        slotSet.add(m);
      }
    }
    override.addedSlots.forEach((m) => slotSet.add(Number(m)));

    const blockedSet = new Set(override.blockedSlots.map(Number));
    const addedSet = new Set(override.addedSlots.map(Number));

    return Array.from(slotSet)
      .sort((a, b) => a - b)
      .map((m) => ({
        minutes: m,
        label: formatTime(m),
        isCustom: addedSet.has(m),
        isBlocked: blockedSet.has(m),
        isBooked: isSlotBooked(dateISO, m, schedule.stepMin)
      }));
  }

  /**
   * Returns client-bookable slots for a given date and service duration.
   */
  function getAvailableSlotsForService(dateISO, durationMin) {
    if (!isDateOpen(dateISO)) return [];

    const schedule = getScheduleConfig();
    const override = getDateOverride(dateISO);
    const rawSlots = getRawSlotsForDate(dateISO);
    const now = new Date();
    const todayISO = toISODate(now);
    const currentMin = now.getHours() * 60 + now.getMinutes();

    return rawSlots
      .filter((slot) => {
        if (slot.isBlocked) return false;
        if (!slot.isCustom && slot.minutes + durationMin > schedule.closeMin) return false;
        if (dateISO === todayISO && slot.minutes <= currentMin + 60) return false;
        return true;
      })
      .map((slot) => ({
        minutes: slot.minutes,
        label: slot.label,
        booked: isSlotBooked(dateISO, slot.minutes, durationMin)
      }));
  }

  function addCustomSlot(dateISO, timeMin) {
    const override = getDateOverride(dateISO);
    if (!override.addedSlots.includes(timeMin)) {
      override.addedSlots.push(timeMin);
    }
    override.blockedSlots = override.blockedSlots.filter((m) => m !== timeMin);
    if (override.closed === true) override.closed = false;
    saveDateOverride(dateISO, override);
  }

  function editSlotTime(dateISO, oldMin, newMin) {
    const override = getDateOverride(dateISO);
    if (override.addedSlots.includes(oldMin)) {
      override.addedSlots = override.addedSlots.filter((m) => m !== oldMin);
    } else {
      if (!override.blockedSlots.includes(oldMin)) {
        override.blockedSlots.push(oldMin);
      }
    }
    if (!override.addedSlots.includes(newMin)) {
      override.addedSlots.push(newMin);
    }
    override.blockedSlots = override.blockedSlots.filter((m) => m !== newMin);
    saveDateOverride(dateISO, override);
  }

  function toggleSlotBlocked(dateISO, timeMin) {
    const override = getDateOverride(dateISO);
    if (override.blockedSlots.includes(timeMin)) {
      override.blockedSlots = override.blockedSlots.filter((m) => m !== timeMin);
    } else {
      override.blockedSlots.push(timeMin);
    }
    saveDateOverride(dateISO, override);
  }

  function removeSlot(dateISO, timeMin) {
    const override = getDateOverride(dateISO);
    if (override.addedSlots.includes(timeMin)) {
      override.addedSlots = override.addedSlots.filter((m) => m !== timeMin);
    } else if (!override.blockedSlots.includes(timeMin)) {
      override.blockedSlots.push(timeMin);
    }
    saveDateOverride(dateISO, override);
  }

  function toggleDateClosed(dateISO) {
    const override = getDateOverride(dateISO);
    const currentlyOpen = isDateOpen(dateISO);
    override.closed = currentlyOpen ? true : false;
    saveDateOverride(dateISO, override);
  }

  function getPaymentConfig() {
    const saved = readJSON(KEYS.PAYMENT, null);
    return { ...DEFAULT_PAYMENT_CONFIG, ...(saved || {}) };
  }

  function savePaymentConfig(config) {
    writeJSON(KEYS.PAYMENT, { ...DEFAULT_PAYMENT_CONFIG, ...(config || {}) });
  }

  function buildDefaultServicesMap() {
    const map = {};
    Object.entries(SERVICES).forEach(([slug, svc]) => {
      map[slug] = {
        slug,
        ...svc,
        haircutAddon: Boolean(HAIRCUT_ADDONS[slug])
      };
    });
    return map;
  }

  function getServices() {
    const saved = readJSON(KEYS.SERVICES, null);
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      return buildDefaultServicesMap();
    }
    return saved;
  }

  function saveServices(map) {
    writeJSON(KEYS.SERVICES, map);
  }

  function getServiceGroups() {
    const map = getServices();
    const defaultOrder = SERVICE_GROUPS.map((g) => g.title);
    const grouped = new Map();
    defaultOrder.forEach((title) => grouped.set(title, []));

    Object.entries(map).forEach(([slug, svc]) => {
      const cat = (svc.category || "Other Services").trim();
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(slug);
    });

    const result = [];
    grouped.forEach((slugs, title) => {
      if (slugs.length > 0) result.push({ title, slugs });
    });
    return result;
  }

  function slugifyServiceName(name) {
    return String(name || "service")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "service";
  }

  function formatPriceInput(raw) {
    const str = String(raw || "").trim();
    if (!str) return "$0";
    return str.startsWith("$") ? str : `$${str}`;
  }

  function addService(data) {
    const map = getServices();
    const baseSlug = slugifyServiceName(data.name);
    let slug = baseSlug;
    let counter = 2;
    while (map[slug]) {
      slug = `${baseSlug}-${counter++}`;
    }
    const minutes = Math.max(15, Number(data.minutes) || 60);
    const displayDuration = (data.displayDuration || "").trim() || `${minutes} min`;
    const deposit = (data.deposit || "").trim() || "None";

    map[slug] = {
      slug,
      name: String(data.name || "").trim(),
      category: String(data.category || "Haircuts & Styling").trim(),
      minutes,
      displayDuration,
      price: formatPriceInput(data.price),
      deposit: deposit.toLowerCase() === "none" ? "None" : formatPriceInput(deposit),
      haircutAddon: Boolean(data.haircutAddon)
    };
    saveServices(map);
    return map[slug];
  }

  function updateService(slug, updates) {
    const map = getServices();
    if (!map[slug]) return null;
    const minutes = Math.max(15, Number(updates.minutes) || map[slug].minutes);
    const displayDuration =
      (updates.displayDuration || "").trim() || `${minutes} min`;
    const rawDeposit = (updates.deposit || "").trim() || "None";

    map[slug] = {
      ...map[slug],
      name: String(updates.name ?? map[slug].name).trim(),
      category: String(updates.category ?? map[slug].category).trim(),
      minutes,
      displayDuration,
      price: formatPriceInput(updates.price ?? map[slug].price),
      deposit:
        rawDeposit.toLowerCase() === "none" ? "None" : formatPriceInput(rawDeposit),
      haircutAddon:
        typeof updates.haircutAddon === "boolean"
          ? updates.haircutAddon
          : Boolean(map[slug].haircutAddon)
    };
    saveServices(map);
    return map[slug];
  }

  function deleteService(slug) {
    const map = getServices();
    if (!map[slug]) return;
    delete map[slug];
    saveServices(map);
  }

  function resetDefaultServices() {
    const defaults = buildDefaultServicesMap();
    saveServices(defaults);
    return defaults;
  }

  function hashString(str) {
    let h = 2166136261;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "h_" + (h >>> 0).toString(16);
  }

  function getStoredPasswordHash() {
    try {
      const saved = localStorage.getItem(KEYS.ADMIN_PASS);
      return saved || hashString(DEFAULT_ADMIN_PASSWORD);
    } catch {
      return hashString(DEFAULT_ADMIN_PASSWORD);
    }
  }

  function verifyAdminPassword(input) {
    const ok = hashString(input) === getStoredPasswordHash();
    if (ok) {
      try {
        sessionStorage.setItem(SESSION_AUTH_KEY, "true");
      } catch {
        // Ignore storage errors
      }
    }
    return ok;
  }

  function setAdminPassword(newPassword) {
    try {
      localStorage.setItem(KEYS.ADMIN_PASS, hashString(newPassword));
    } catch {
      // Ignore storage errors
    }
  }

  function isAdminAuthenticated() {
    try {
      return sessionStorage.getItem(SESSION_AUTH_KEY) === "true";
    } catch {
      return false;
    }
  }

  function logoutAdmin() {
    try {
      sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  global.AlexisBookingStore = {
    SERVICES,
    HAIRCUT_ADDONS,
    SLUG_ALIASES,
    SERVICE_GROUPS,
    parsePriceNumber,
    toISODate,
    parseISODate,
    formatDisplayDate,
    formatTime,
    timeInputToMinutes,
    minutesToTimeInput,
    getScheduleConfig,
    saveScheduleConfig,
    getPaymentConfig,
    savePaymentConfig,
    getServices,
    getServiceGroups,
    addService,
    updateService,
    deleteService,
    resetDefaultServices,
    getDateOverride,
    isDateOpen,
    getBookings,
    seedDemoBookings,
    getBookingReviewUrl,
    addBooking,
    updateBookingStatus,
    rescheduleBooking,
    deleteBooking,
    getRawSlotsForDate,
    getAvailableSlotsForService,
    addCustomSlot,
    editSlotTime,
    toggleSlotBlocked,
    removeSlot,
    toggleDateClosed,
    verifyAdminPassword,
    setAdminPassword,
    isAdminAuthenticated,
    logoutAdmin
  };
})(window);

export default window.AlexisBookingStore;
export const AlexisBookingStore = window.AlexisBookingStore;
