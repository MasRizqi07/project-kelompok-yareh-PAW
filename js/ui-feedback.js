/* ==========================================================================
   Warkop Ya'reh Shared UI Feedback: Preloader, Toast Notifications,
   Cursor-Origin Button Ripples, Theme & LocalStorage Persistence
   ========================================================================== */

(function () {
  const STORAGE_KEYS = {
    theme: "yareh_theme_v1",
    lang: "yareh_lang_v1",
    branch: "yareh_branch_v1",
    session: "yareh_session_v1",
    cart: "yareh_cart_v1",
    aspirasi: "yareh_aspirasi_v1"
  };

  const DEFAULT_ASPIRASI = [
    {
      id: "ASP-101",
      branch: "Cabang Wonokromo",
      category: "Kebersihan & Fasilitas Lantai 2",
      rating: 4,
      message: "Mohon tambah kursi bersandar di lantai 2 dan pembersihan debu kipas secara berkala.",
      sender: "Pengunjung Malam (Data Riset)",
      status: "Dipantau Owner",
      createdAt: "2026-12-06 21:15"
    },
    {
      id: "ASP-102",
      branch: "Cabang Prapen",
      category: "Ketersediaan Colokan & Resep",
      rating: 4,
      message: "Colokan makin bagus, mohon jaga takaran kuah Mie Nyemek biar tetap kental pas.",
      sender: "Mahasiswa Nugas",
      status: "SOP Diperbarui",
      createdAt: "2026-12-07 09:30"
    }
  ];

  /* ----------------------------------------------------------------------
     1. Preloader Rendering Controller
     ---------------------------------------------------------------------- */
  function initPreloader(messages) {
    const preloader = document.getElementById("app-preloader");
    if (!preloader) return;

    const statusEl = preloader.querySelector("#preloader-status");
    const barEl = preloader.querySelector("#preloader-bar-fill");
    const pctEl = preloader.querySelector("#preloader-percent");
    const steps = messages || [
      "Menyiapkan ruang seduh 24 jam...",
      "Memuat data Cabang Wonokromo & Prapen...",
      "Menghubungkan antarmuka interaktif..."
    ];

    let progress = 12;
    let stepIndex = 0;

    if (statusEl) statusEl.textContent = steps[0];
    if (barEl) barEl.style.width = `${progress}%`;
    if (pctEl) pctEl.textContent = `${progress}%`;

    const progressTimer = window.setInterval(() => {
      progress = Math.min(progress + 26, 94);
      stepIndex = Math.min(stepIndex + 1, steps.length - 1);
      if (statusEl) statusEl.textContent = steps[stepIndex];
      if (barEl) barEl.style.width = `${progress}%`;
      if (pctEl) pctEl.textContent = `${progress}%`;
    }, 170);

    function finishPreloader() {
      window.clearInterval(progressTimer);
      if (barEl) barEl.style.width = "100%";
      if (pctEl) pctEl.textContent = "100%";
      if (statusEl) statusEl.textContent = "Siap melayani 24 jam!";

      window.setTimeout(() => {
        preloader.classList.add("is-leaving");
        preloader.setAttribute("aria-hidden", "true");
        window.setTimeout(() => {
          preloader.hidden = true;
        }, 520);
      }, 220);
    }

    if (document.readyState === "complete") {
      window.setTimeout(finishPreloader, 360);
    } else {
      window.addEventListener("load", () => window.setTimeout(finishPreloader, 360), { once: true });
      // Fail-safe so preloader never stalls even on offline fonts/assets
      window.setTimeout(finishPreloader, 1400);
    }
  }

  /* ----------------------------------------------------------------------
     2. Toast Notification Stack (Supports Spinner -> Success Morph)
     ---------------------------------------------------------------------- */
  function ensureToastContainer() {
    let stack = document.getElementById("toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toast-stack";
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      stack.setAttribute("aria-atomic", "false");
      document.body.appendChild(stack);
    }
    return stack;
  }

  function showToast({ title, message = "", type = "info", duration = 3600 } = {}) {
    const stack = ensureToastContainer();
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.dataset.type = type;
    toast.style.setProperty("--toast-duration", `${duration}ms`);

    const iconWrap = document.createElement("div");
    iconWrap.className = "toast-icon";

    const body = document.createElement("div");
    body.className = "toast-body";

    const titleEl = document.createElement("div");
    titleEl.className = "toast-title";
    titleEl.textContent = title || "Notifikasi";

    const msgEl = document.createElement("div");
    msgEl.className = "toast-message";
    msgEl.textContent = message;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "toast-close";
    closeBtn.setAttribute("aria-label", "Tutup notifikasi");
    closeBtn.textContent = "×";

    const progressBar = document.createElement("div");
    progressBar.className = "toast-progress";

    function renderIcon(currentType) {
      iconWrap.innerHTML = "";
      if (currentType === "loading") {
        const spinner = document.createElement("span");
        spinner.className = "toast-spinner";
        spinner.setAttribute("aria-hidden", "true");
        iconWrap.appendChild(spinner);
      } else if (currentType === "success") {
        iconWrap.textContent = "✓";
      } else if (currentType === "warning") {
        iconWrap.textContent = "!";
      } else {
        iconWrap.textContent = "☕";
      }
    }

    renderIcon(type);
    body.append(titleEl, msgEl);
    toast.append(iconWrap, body, closeBtn, progressBar);
    while (stack.children.length >= 3) {
      stack.firstElementChild?.remove();
    }
    stack.appendChild(toast);

    let dismissTimer = null;

    function dismiss() {
      if (dismissTimer) window.clearTimeout(dismissTimer);
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 260);
    }

    function scheduleAutoDismiss(ms) {
      if (dismissTimer) window.clearTimeout(dismissTimer);
      if (ms > 0) {
        progressBar.style.display = "block";
        progressBar.style.animation = "none";
        void progressBar.offsetWidth;
        progressBar.style.setProperty("--toast-duration", `${ms}ms`);
        progressBar.style.animation = "";
        dismissTimer = window.setTimeout(dismiss, ms);
      } else {
        progressBar.style.display = "none";
      }
    }

    closeBtn.addEventListener("click", dismiss);

    if (type !== "loading" && duration > 0) {
      scheduleAutoDismiss(duration);
    } else {
      progressBar.style.display = "none";
    }

    return {
      update({ title: newTitle, message: newMsg, type: newType, duration: newDuration = 3400 }) {
        if (newType) {
          toast.dataset.type = newType;
          renderIcon(newType);
        }
        if (newTitle !== undefined) titleEl.textContent = newTitle;
        if (newMsg !== undefined) msgEl.textContent = newMsg;
        if (newType !== "loading") {
          scheduleAutoDismiss(newDuration);
        }
      },
      dismiss
    };
  }

  /* ----------------------------------------------------------------------
     3. Universal Cursor-Origin Ripple & Click Color Effect
     ---------------------------------------------------------------------- */
  const INTERACTIVE_SELECTOR = [
    ".btn",
    ".nav-pill",
    ".filter-chip",
    ".mode-pill",
    ".role-tab",
    ".auth-tab",
    ".card-action-btn",
    ".qty-btn",
    "[data-interactive]"
  ].join(", ");

  function spawnRipple(target, clientX, clientY) {
    if (!target || target.disabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height, 44);
    const x = typeof clientX === "number" && clientX > 0 ? clientX - rect.left : rect.width / 2;
    const y = typeof clientY === "number" && clientY > 0 ? clientY - rect.top : rect.height / 2;

    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    target.appendChild(ripple);
    target.classList.add("is-click-flashing");

    window.setTimeout(() => {
      target.classList.remove("is-click-flashing");
    }, 220);

    window.setTimeout(() => {
      ripple.remove();
    }, 640);
  }

  function initButtonInteractions() {
    document.addEventListener("pointerdown", (event) => {
      const target = event.target.closest(INTERACTIVE_SELECTOR);
      if (!target) return;
      spawnRipple(target, event.clientX, event.clientY);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const target = document.activeElement?.closest(INTERACTIVE_SELECTOR);
      if (!target) return;
      spawnRipple(target);
    });
  }

  /* ----------------------------------------------------------------------
     4. Helper: Theme, Formatting, & Persistent State
     ---------------------------------------------------------------------- */
  function formatIDR(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  }

  function getSavedTheme() {
    return localStorage.getItem(STORAGE_KEYS.theme) === "night" ? "night" : "day";
  }

  function applyTheme(theme) {
    const resolved = theme === "night" ? "night" : "day";
    document.documentElement.setAttribute("data-theme", resolved);
    localStorage.setItem(STORAGE_KEYS.theme, resolved);
    document.querySelectorAll("[data-theme-label]").forEach((el) => {
      el.textContent = resolved === "night" ? "Malam 24H" : "Siang Hangat";
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(resolved === "night"));
    });
    return resolved;
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.session);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSession(session) {
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
  }

  function clearSession() {
    localStorage.removeItem(STORAGE_KEYS.session);
  }

  function getAspirasi() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.aspirasi);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.aspirasi, JSON.stringify(DEFAULT_ASPIRASI));
        return [...DEFAULT_ASPIRASI];
      }
      return JSON.parse(raw);
    } catch {
      return [...DEFAULT_ASPIRASI];
    }
  }

  function addAspirasi(entry) {
    const list = getAspirasi();
    const updated = [entry, ...list];
    localStorage.setItem(STORAGE_KEYS.aspirasi, JSON.stringify(updated));
    return updated;
  }

  function updateAspirasiStatus(id, status) {
    const list = getAspirasi().map((item) => (item.id === id ? { ...item, status } : item));
    localStorage.setItem(STORAGE_KEYS.aspirasi, JSON.stringify(list));
    return list;
  }

  function setButtonLoading(button, isLoading, loadingText) {
    if (!button) return;
    if (isLoading) {
      if (!button.dataset.originalHtml) {
        button.dataset.originalHtml = button.innerHTML;
      }
      button.classList.add("is-loading");
      button.disabled = true;
      const textSpan = button.querySelector(".btn-label");
      if (textSpan && loadingText) {
        textSpan.dataset.originalLabel = textSpan.textContent;
        textSpan.textContent = loadingText;
      }
    } else {
      button.classList.remove("is-loading");
      button.disabled = false;
      const textSpan = button.querySelector(".btn-label");
      if (textSpan && textSpan.dataset.originalLabel) {
        textSpan.textContent = textSpan.dataset.originalLabel;
      }
    }
  }

  window.YarehUI = {
    STORAGE_KEYS,
    initPreloader,
    showToast,
    initButtonInteractions,
    formatIDR,
    getSavedTheme,
    applyTheme,
    getSession,
    setSession,
    clearSession,
    getAspirasi,
    addAspirasi,
    updateAspirasiStatus,
    setButtonLoading
  };
})();
