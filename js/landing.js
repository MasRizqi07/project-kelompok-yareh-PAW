/* ==========================================================================
   Warkop Ya'reh Landing Page Controller
   ========================================================================== */

(function () {
  const DATA = window.YAREH_DATA;
  const UI = window.YarehUI;
  if (!DATA || !UI) return;

  const state = {
    branch: localStorage.getItem(UI.STORAGE_KEYS.branch) || "wonokromo",
    lang: localStorage.getItem(UI.STORAGE_KEYS.lang) === "en" ? "en" : "id",
    orderMode: "dinein",
    category: "all",
    tag: "all",
    search: "",
    cart: [],
    selectedMenuForModal: null,
    modalOptions: { temp: "Es", sweet: "Normal 100%", qty: 1 },
    fulfillment: "dinein",
    paymentMethod: "cash",
    cashGiven: 50000
  };

  try {
    const savedCart = localStorage.getItem(UI.STORAGE_KEYS.cart);
    if (savedCart) state.cart = JSON.parse(savedCart);
  } catch {
    state.cart = [];
  }

  function saveCart() {
    localStorage.setItem(UI.STORAGE_KEYS.cart, JSON.stringify(state.cart));
  }

  /* ----------------------------------------------------------------------
     1. Navbar, Dropdowns, Mobile Drawer, Theme & Language
     ---------------------------------------------------------------------- */
  function initHeaderAndControls() {
    const navbar = document.querySelector(".navbar");
    const dropdowns = document.querySelectorAll(".tool-dropdown");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileClose = document.getElementById("mobile-drawer-close");

    function closeDropdowns(except) {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        const menu = dd.querySelector(".dropdown-menu");
        const trigger = dd.querySelector(".dropdown-trigger");
        if (menu) menu.hidden = true;
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
    }

    dropdowns.forEach((dd) => {
      const trigger = dd.querySelector(".dropdown-trigger");
      const menu = dd.querySelector(".dropdown-menu");
      if (!trigger || !menu) return;

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = menu.hidden;
        closeDropdowns(dd);
        menu.hidden = !willOpen;
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".tool-dropdown")) closeDropdowns();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDropdowns();
        if (mobileDrawer && !mobileDrawer.hidden) mobileDrawer.hidden = true;
        closeAllModals();
      }
    });

    function onScroll() {
      if (!navbar) return;
      navbar.classList.toggle("is-compact", window.scrollY > 36);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        mobileDrawer.hidden = false;
      });
      mobileClose?.addEventListener("click", () => {
        mobileDrawer.hidden = true;
      });
      mobileDrawer.addEventListener("click", (e) => {
        if (e.target === mobileDrawer || e.target.closest("a")) {
          mobileDrawer.hidden = true;
        }
      });
    }

    // Active nav highlight & ScrollSpy
    const navLinks = document.querySelectorAll(".main-nav a[href^='#']");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((item) => {
          item.classList.remove("is-active");
          item.removeAttribute("aria-current");
        });
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      });
    });

    // Theme toggle (Day Warmth <-> Night 24H)
    UI.applyTheme(UI.getSavedTheme());
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "night" ? "day" : "night";
        const applied = UI.applyTheme(next);
        UI.showToast({
          title: applied === "night" ? "Mode Malam 24 Jam Aktif" : "Mode Siang Hangat Aktif",
          message:
            applied === "night"
              ? "Nuansa neon malam Warkop Ya'reh diaktifkan."
              : "Nuansa hangat klasik khas seduhan pagi diaktifkan.",
          type: "info",
          duration: 2400
        });
      });
    });

    // Language toggle
    document.querySelectorAll("[data-language]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.dataset.language);
        closeDropdowns();
      });
    });
    setLanguage(state.lang, true);

    // Branch selection in dropdown
    document.querySelectorAll("[data-outlet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectBranch(btn.dataset.outlet, false);
        closeDropdowns();
      });
    });
    selectBranch(state.branch, true);

    // Sync session status in navbar
    const session = UI.getSession();
    const portalLabel = document.getElementById("nav-portal-label");
    if (session && portalLabel) {
      portalLabel.textContent = `Portal: ${session.role.toUpperCase()}`;
    }
  }

  function setLanguage(lang, silent = false) {
    state.lang = lang === "en" ? "en" : "id";
    localStorage.setItem(UI.STORAGE_KEYS.lang, state.lang);
    document.documentElement.lang = state.lang;

    const label = document.getElementById("language-label");
    if (label) label.textContent = state.lang === "en" ? "English" : "Bahasa ID";

    document.querySelectorAll("[data-language]").forEach((opt) => {
      opt.classList.toggle("selected", opt.dataset.language === state.lang);
    });

    const dict = DATA.translations[state.lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    if (!silent) {
      UI.showToast({
        title: state.lang === "en" ? "Language Switched to English" : "Bahasa Diubah ke Indonesia",
        message:
          state.lang === "en"
            ? "All primary sections updated."
            : "Seluruh tampilan utama telah diperbarui.",
        type: "info",
        duration: 2200
      });
    }
  }

  function selectBranch(branchId, silent = false) {
    if (!DATA.branches[branchId]) return;
    state.branch = branchId;
    localStorage.setItem(UI.STORAGE_KEYS.branch, branchId);
    const branch = DATA.branches[branchId];

    const navLabel = document.getElementById("location-label");
    if (navLabel) navLabel.textContent = branch.shortName;

    const activeBranchBadge = document.getElementById("menu-active-branch");
    if (activeBranchBadge) activeBranchBadge.textContent = branch.shortName;

    document.querySelectorAll("[data-outlet]").forEach((btn) => {
      const isSelected = btn.dataset.outlet === branchId;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.closest(".outlet-card")?.classList.toggle("selected", isSelected);
    });

    document.querySelectorAll("[data-branch-card]").forEach((card) => {
      card.classList.toggle("is-selected", card.dataset.branchCard === branchId);
    });

    const bookingBranchSelect = document.getElementById("booking-branch");
    if (bookingBranchSelect) bookingBranchSelect.value = branchId;

    const aspirasiBranchSelect = document.getElementById("aspirasi-branch");
    if (aspirasiBranchSelect) aspirasiBranchSelect.value = branch.shortName;

    if (!silent) {
      UI.showToast({
        title: `${branch.shortName} Dipilih`,
        message: `${branch.address} (${branch.hours})`,
        type: "success",
        duration: 2800
      });
    }
  }

  /* ----------------------------------------------------------------------
     2. Hero Rotating Typewriter
     ---------------------------------------------------------------------- */
  function initTypewriter() {
    const el = document.getElementById("hero-rotating-word");
    if (!el) return;
    const words = ["Ngopi", "Nongkrong", "Nugas", "Kumpul", "Santai"];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let wordIdx = 0;
    let charIdx = words[0].length;
    let deleting = true;

    function tick() {
      const current = words[wordIdx];
      if (deleting) {
        charIdx -= 1;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          window.setTimeout(tick, 280);
          return;
        }
        window.setTimeout(tick, 60);
        return;
      }

      charIdx += 1;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        window.setTimeout(tick, 1500);
        return;
      }
      window.setTimeout(tick, 95);
    }

    window.setTimeout(tick, 1600);
  }

  /* ----------------------------------------------------------------------
     3. Omnichannel Mode Strip
     ---------------------------------------------------------------------- */
  function initOrderModes() {
    const modeBtns = document.querySelectorAll("[data-order-mode]");
    const bannerTitle = document.getElementById("mode-banner-title");
    const bannerDesc = document.getElementById("mode-banner-desc");
    const bannerCta = document.getElementById("mode-banner-cta");

    function updateMode(modeId, notify = false) {
      const info = DATA.orderModes[modeId] || DATA.orderModes.dinein;
      state.orderMode = info.id;

      modeBtns.forEach((btn) => {
        const active = btn.dataset.orderMode === info.id;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (bannerTitle) bannerTitle.textContent = info.title;
      if (bannerDesc) bannerDesc.textContent = info.desc;
      if (bannerCta) {
        bannerCta.textContent = info.ctaText;
        bannerCta.setAttribute("href", info.id === "cowork" ? "#outlet" : "#menu");
      }

      if (info.id === "tenant") {
        filterCategory("tenant");
      }

      if (notify) {
        UI.showToast({
          title: `Mode: ${info.title}`,
          message: info.desc,
          type: "info",
          duration: 2400
        });
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => updateMode(btn.dataset.orderMode, true));
    });
    updateMode("dinein", false);
  }

  /* ----------------------------------------------------------------------
     4. Digital Menu Catalog, Search, Filters & Customizer Modal
     ---------------------------------------------------------------------- */
  function filterCategory(cat) {
    state.category = cat;
    document.querySelectorAll("[data-menu-category]").forEach((chip) => {
      const active = chip.dataset.menuCategory === cat;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    renderMenuGrid();
  }

  function initMenuCatalog() {
    const searchInput = document.getElementById("menu-search");
    searchInput?.addEventListener("input", (e) => {
      state.search = e.target.value.trim().toLowerCase();
      renderMenuGrid();
    });

    document.querySelectorAll("[data-menu-category]").forEach((chip) => {
      chip.addEventListener("click", () => filterCategory(chip.dataset.menuCategory));
    });

    document.querySelectorAll("[data-menu-tag]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const clicked = chip.dataset.menuTag;
        state.tag = state.tag === clicked ? "all" : clicked;
        document.querySelectorAll("[data-menu-tag]").forEach((c) => {
          const active = c.dataset.menuTag === state.tag;
          c.classList.toggle("is-active", active);
          c.setAttribute("aria-pressed", String(active));
        });
        renderMenuGrid();
      });
    });

    renderMenuGrid();
  }

  function renderMenuGrid() {
    const grid = document.getElementById("menu-grid");
    const emptyState = document.getElementById("menu-empty");
    if (!grid) return;

    const filtered = DATA.menu.filter((item) => {
      const matchCat = state.category === "all" || item.category === state.category;
      const matchTag = state.tag === "all" || item.tags.includes(state.tag);
      const matchSearch =
        !state.search ||
        item.name.toLowerCase().includes(state.search) ||
        item.description.toLowerCase().includes(state.search);
      return matchCat && matchTag && matchSearch;
    });

    grid.innerHTML = "";
    if (emptyState) emptyState.hidden = filtered.length > 0;

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-card";

      const thumb = document.createElement("div");
      thumb.className = "menu-thumb";
      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        img.loading = "lazy";
        img.decoding = "async";
        thumb.appendChild(img);
      } else {
        const art = document.createElement("div");
        art.className = "menu-thumb-art";
        const icon = document.createElement("span");
        icon.textContent = item.emoji || "☕";
        art.appendChild(icon);
        thumb.appendChild(art);
      }

      const badge = document.createElement("span");
      badge.className = "menu-badge";
      badge.textContent = item.badge;
      thumb.appendChild(badge);

      const prep = document.createElement("span");
      prep.className = "menu-prep-time";
      prep.textContent = item.prepTime;
      thumb.appendChild(prep);

      const body = document.createElement("div");
      body.className = "menu-body";

      const title = document.createElement("h3");
      title.className = "menu-title";
      title.textContent = item.name;

      const desc = document.createElement("p");
      desc.className = "menu-desc";
      desc.textContent = item.description;

      const foot = document.createElement("div");
      foot.className = "menu-foot";

      const price = document.createElement("span");
      price.className = "menu-price";
      price.textContent = UI.formatIDR(item.price);

      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "card-action-btn";
      actionBtn.textContent = "Pesan / Kustom";
      actionBtn.addEventListener("click", () => openCustomizer(item, actionBtn));

      foot.append(price, actionBtn);
      body.append(title, desc, foot);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  function openCustomizer(item, triggerBtn) {
    state.selectedMenuForModal = item;
    state.modalOptions = { temp: "Es", sweet: "Normal 100%", qty: 1 };

    const modal = document.getElementById("customizer-modal");
    if (!modal) return;

    document.getElementById("custom-title").textContent = item.name;
    document.getElementById("custom-desc").textContent = item.description;
    document.getElementById("custom-qty").textContent = "1";
    document.getElementById("custom-note").value = "";
    document.getElementById("custom-total-price").textContent = UI.formatIDR(item.price);

    modal.querySelectorAll("[data-opt-temp]").forEach((b) => {
      const active = b.dataset.optTemp === "Es";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    modal.querySelectorAll("[data-opt-sweet]").forEach((b) => {
      const active = b.dataset.optSweet === "Normal 100%";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    modal.hidden = false;
    state.lastTriggerBtn = triggerBtn;
  }

  function initCustomizerAndCart() {
    const modal = document.getElementById("customizer-modal");
    const cartDrawer = document.getElementById("cart-drawer");
    const openCartBtns = document.querySelectorAll("[data-open-cart]");
    const closeCartBtn = document.getElementById("cart-close");

    modal?.querySelectorAll("[data-opt-temp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalOptions.temp = btn.dataset.optTemp;
        modal.querySelectorAll("[data-opt-temp]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
      });
    });

    modal?.querySelectorAll("[data-opt-sweet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalOptions.sweet = btn.dataset.optSweet;
        modal.querySelectorAll("[data-opt-sweet]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
      });
    });

    document.getElementById("custom-qty-minus")?.addEventListener("click", () => {
      if (state.modalOptions.qty > 1) {
        state.modalOptions.qty -= 1;
        updateModalPrice();
      }
    });

    document.getElementById("custom-qty-plus")?.addEventListener("click", () => {
      state.modalOptions.qty += 1;
      updateModalPrice();
    });

    function updateModalPrice() {
      if (!state.selectedMenuForModal) return;
      document.getElementById("custom-qty").textContent = String(state.modalOptions.qty);
      document.getElementById("custom-total-price").textContent = UI.formatIDR(
        state.selectedMenuForModal.price * state.modalOptions.qty
      );
    }

    document.getElementById("custom-add-btn")?.addEventListener("click", (e) => {
      const item = state.selectedMenuForModal;
      if (!item) return;
      const btn = e.currentTarget;
      UI.setButtonLoading(btn, true, "Menambahkan...");

      window.setTimeout(() => {
        const note = document.getElementById("custom-note").value.trim();
        const variant = `${state.modalOptions.temp} • ${state.modalOptions.sweet}${note ? " • " + note : ""}`;
        const existing = state.cart.find((c) => c.id === item.id && c.variant === variant);
        if (existing) {
          existing.qty += state.modalOptions.qty;
        } else {
          state.cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: state.modalOptions.qty,
            variant
          });
        }
        saveCart();
        renderCart();
        UI.setButtonLoading(btn, false);
        modal.hidden = true;

        if (state.lastTriggerBtn) {
          state.lastTriggerBtn.classList.add("is-added");
          state.lastTriggerBtn.textContent = "Ditambahkan ✓";
        }

        UI.showToast({
          title: "Masuk Keranjang Pesanan",
          message: `${state.modalOptions.qty}x ${item.name} (${DATA.branches[state.branch].shortName})`,
          type: "success",
          duration: 3000
        });
      }, 320);
    });

    openCartBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (cartDrawer) cartDrawer.hidden = false;
        renderCart();
      });
    });

    closeCartBtn?.addEventListener("click", () => {
      if (cartDrawer) cartDrawer.hidden = true;
    });

    cartDrawer?.addEventListener("click", (e) => {
      if (e.target === cartDrawer) cartDrawer.hidden = true;
    });

    document.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeAllModals);
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    // Cash quick denominations + automatic change calculation
    const cashInput = document.getElementById("cart-cash-given");
    cashInput?.addEventListener("input", () => {
      state.cashGiven = Math.max(0, Number(cashInput.value) || 0);
      updateCartTotals();
    });

    document.querySelectorAll("[data-cash-quick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
        const val = btn.dataset.cashQuick === "exact" ? subtotal : Number(btn.dataset.cashQuick);
        state.cashGiven = val;
        if (cashInput) cashInput.value = String(val);
        updateCartTotals();
      });
    });

    document.querySelectorAll("[data-cart-pay]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.paymentMethod = btn.dataset.cartPay;
        document.querySelectorAll("[data-cart-pay]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        const cashBox = document.getElementById("cart-cash-box");
        if (cashBox) cashBox.hidden = state.paymentMethod !== "cash";
        updateCartTotals();
      });
    });

    document.getElementById("cart-checkout-btn")?.addEventListener("click", (e) => {
      if (state.cart.length === 0) {
        UI.showToast({
          title: "Keranjang Masih Kosong",
          message: "Pilih menu kopi, mie nyemek, atau paket tenant terlebih dahulu.",
          type: "warning",
          duration: 2800
        });
        return;
      }

      const btn = e.currentTarget;
      const loadingToast = UI.showToast({
        title: "Membuat Slip Pesanan...",
        message: "Menghitung total dan kembalian untuk kasir cabang.",
        type: "loading"
      });
      UI.setButtonLoading(btn, true, "Memproses...");

      window.setTimeout(() => {
        const branch = DATA.branches[state.branch];
        const tableNo = document.getElementById("cart-table-no")?.value.trim() || "Takeaway";
        const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
        const change = Math.max(0, state.cashGiven - subtotal);
        const orderCode = `#YR-${String(Date.now()).slice(-4)}`;

        const summaryLines = state.cart
          .map((i) => `- ${i.qty}x ${i.name} (${i.variant}) = ${UI.formatIDR(i.price * i.qty)}`)
          .join("\n");

        const slip = [
          `ORDER ${orderCode} • ${branch.shortName}`,
          `Meja / Mode: ${tableNo}`,
          `Metode Bayar: ${state.paymentMethod === "cash" ? `Tunai (Uang ${UI.formatIDR(state.cashGiven)}, Kembalian ${UI.formatIDR(change)})` : "QRIS"}`,
          "",
          summaryLines,
          "",
          `TOTAL: ${UI.formatIDR(subtotal)}`
        ].join("\n");

        const receiptPre = document.getElementById("receipt-slip-text");
        if (receiptPre) receiptPre.textContent = slip;
        const waBtn = document.getElementById("receipt-wa-link");
        if (waBtn) {
          waBtn.href = `https://wa.me/${branch.whatsapp}?text=${encodeURIComponent(slip)}`;
        }

        state.cart = [];
        saveCart();
        renderCart();
        UI.setButtonLoading(btn, false);
        if (cartDrawer) cartDrawer.hidden = true;
        document.getElementById("receipt-modal").hidden = false;

        loadingToast.update({
          title: `Slip ${orderCode} Siap!`,
          message: "Kembalian terhitung otomatis. Silakan kirim ke kasir atau WhatsApp.",
          type: "success",
          duration: 3800
        });
      }, 650);
    });

    renderCart();
  }

  function renderCart() {
    const list = document.getElementById("cart-items-list");
    const badges = document.querySelectorAll(".cart-badge");
    const count = state.cart.reduce((sum, i) => sum + i.qty, 0);

    badges.forEach((b) => {
      b.textContent = String(count);
    });

    if (!list) return;
    list.innerHTML = "";

    if (state.cart.length === 0) {
      const empty = document.createElement("p");
      empty.style.color = "var(--text-muted)";
      empty.style.fontSize = "13px";
      empty.textContent = "Belum ada pesanan. Pilih menu kopi, mie nyemek, atau paket Bebek Kak Toan di katalog.";
      list.appendChild(empty);
      updateCartTotals();
      return;
    }

    state.cart.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "cart-item-row";

      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.style.fontSize = "14px";
      title.textContent = item.name;

      const meta = document.createElement("div");
      meta.style.fontSize = "12px";
      meta.style.color = "var(--text-muted)";
      meta.textContent = `${item.variant} • ${UI.formatIDR(item.price)}`;

      info.append(title, meta);

      const controls = document.createElement("div");
      controls.className = "qty-control";

      const minus = document.createElement("button");
      minus.type = "button";
      minus.className = "qty-btn";
      minus.textContent = "-";
      minus.addEventListener("click", () => {
        if (item.qty > 1) item.qty -= 1;
        else state.cart.splice(index, 1);
        saveCart();
        renderCart();
      });

      const qtyVal = document.createElement("span");
      qtyVal.style.fontFamily = "var(--font-mono)";
      qtyVal.style.fontWeight = "700";
      qtyVal.textContent = String(item.qty);

      const plus = document.createElement("button");
      plus.type = "button";
      plus.className = "qty-btn";
      plus.textContent = "+";
      plus.addEventListener("click", () => {
        item.qty += 1;
        saveCart();
        renderCart();
      });

      controls.append(minus, qtyVal, plus);
      row.append(info, controls);
      list.appendChild(row);
    });

    updateCartTotals();
  }

  function updateCartTotals() {
    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const totalEl = document.getElementById("cart-subtotal");
    const changeEl = document.getElementById("cart-change-output");
    if (totalEl) totalEl.textContent = UI.formatIDR(subtotal);

    if (changeEl) {
      if (state.paymentMethod !== "cash") {
        changeEl.textContent = "Bayar Pas via QRIS";
      } else if (state.cashGiven < subtotal) {
        changeEl.textContent = `Kurang ${UI.formatIDR(subtotal - state.cashGiven)}`;
      } else {
        changeEl.textContent = `Kembalian: ${UI.formatIDR(state.cashGiven - subtotal)}`;
      }
    }
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      m.hidden = true;
    });
  }

  /* ----------------------------------------------------------------------
     5. Branch Busy-Hour Charts & Workspace Booking Modal
     ---------------------------------------------------------------------- */
  function initBranchesAndBooking() {
    Object.values(DATA.branches).forEach((branch) => {
      const chartContainer = document.getElementById(`crowd-bars-${branch.id}`);
      if (!chartContainer) return;
      chartContainer.innerHTML = "";
      branch.busyHours.forEach((slot) => {
        const col = document.createElement("div");
        col.className = "crowd-bar-col";
        const bar = document.createElement("div");
        bar.className = "crowd-bar-fill";
        bar.style.height = `${slot.value}%`;
        bar.title = `Jam ${slot.label}:00 • Tingkat keramaian ${slot.value}%`;
        const lbl = document.createElement("span");
        lbl.textContent = slot.label;
        col.append(bar, lbl);
        chartContainer.appendChild(col);
      });
    });

    document.querySelectorAll("[data-select-branch-card]").forEach((btn) => {
      btn.addEventListener("click", () => selectBranch(btn.dataset.selectBranchCard, false));
    });

    const bookingModal = document.getElementById("booking-modal");
    document.querySelectorAll("[data-open-booking]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = btn.dataset.openBooking;
        if (b) selectBranch(b, true);
        if (bookingModal) bookingModal.hidden = false;
      });
    });

    document.getElementById("booking-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const submitBtn = e.target.querySelector("button[type='submit']");
      const name = document.getElementById("booking-name").value.trim() || "Pengunjung";
      const branchId = document.getElementById("booking-branch").value;
      const zone = document.getElementById("booking-zone").value;
      const time = document.getElementById("booking-time").value;

      UI.setButtonLoading(submitBtn, true, "Mengunci Meja...");
      const toast = UI.showToast({
        title: "Mengirim Permintaan Meja...",
        message: `${DATA.branches[branchId].shortName} • ${zone}`,
        type: "loading"
      });

      window.setTimeout(() => {
        UI.setButtonLoading(submitBtn, false);
        if (bookingModal) bookingModal.hidden = true;
        toast.update({
          title: "Reservasi Tercatat!",
          message: `${name}, kursi ${zone} pukul ${time} di ${DATA.branches[branchId].shortName} siap diproses.`,
          type: "success",
          duration: 4200
        });
      }, 650);
    });
  }

  /* ----------------------------------------------------------------------
     6. Community Events RSVP & 3D Loyalty Simulator
     ---------------------------------------------------------------------- */
  function initCommunityAndLoyalty() {
    document.querySelectorAll("[data-rsvp-event]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const eventId = btn.dataset.rsvpEvent;
        const ev = DATA.events.find((x) => x.id === eventId);
        if (!ev) return;

        if (btn.classList.contains("is-added")) {
          UI.showToast({
            title: "Sudah Terdaftar",
            message: `Kursi kamu untuk "${ev.title}" sudah tercatat.`,
            type: "info",
            duration: 2400
          });
          return;
        }

        UI.setButtonLoading(btn, true, "Mendaftar...");
        window.setTimeout(() => {
          UI.setButtonLoading(btn, false);
          btn.classList.add("is-added");
          btn.textContent = "Terdaftar ✓";
          const slotEl = document.getElementById(`event-slots-${eventId}`);
          if (slotEl) {
            const current = Math.max(1, Number(slotEl.dataset.slots || ev.slotsLeft) - 1);
            slotEl.dataset.slots = String(current);
            slotEl.textContent = `Sisa ${current} kursi`;
          }
          UI.showToast({
            title: "RSVP Komunitas Berhasil!",
            message: `Sampai jumpa di ${ev.branch} (${ev.date}).`,
            type: "success",
            duration: 3400
          });
        }, 480);
      });
    });

    // 3D Tilt Loyalty Card + Tier Simulator
    const card3d = document.getElementById("loyalty-3d-card");
    const spendSlider = document.getElementById("loyalty-spend-slider");
    const spendLabel = document.getElementById("loyalty-spend-val");
    const pointsLabel = document.getElementById("loyalty-points-val");
    const tierNameEl = document.getElementById("loyalty-tier-name");
    const tierBadgeEl = document.getElementById("loyalty-tier-badge");
    const tierPerksEl = document.getElementById("loyalty-tier-perks");

    function updateLoyaltyTier(spend) {
      let tierKey = "bronze";
      if (spend >= 700000) tierKey = "platinum";
      else if (spend >= 350000) tierKey = "gold";
      else if (spend >= 150000) tierKey = "silver";

      const tier = DATA.loyaltyTiers[tierKey];
      const pts = Math.floor(spend / 5000);

      if (card3d) card3d.dataset.tier = tierKey;
      if (spendLabel) spendLabel.textContent = UI.formatIDR(spend);
      if (pointsLabel) pointsLabel.textContent = `${pts} Poin`;
      if (tierNameEl) tierNameEl.textContent = tier.name;
      if (tierBadgeEl) tierBadgeEl.textContent = tier.badge;
      if (tierPerksEl) tierPerksEl.textContent = tier.perks;

      document.querySelectorAll("[data-tier-btn]").forEach((btn) => {
        const on = btn.dataset.tierBtn === tierKey;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
      });
    }

    spendSlider?.addEventListener("input", (e) => {
      updateLoyaltyTier(Number(e.target.value));
    });

    document.querySelectorAll("[data-tier-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.tierBtn;
        const minSpend = Math.max(50000, DATA.loyaltyTiers[key].minSpend || 50000);
        if (spendSlider) spendSlider.value = String(minSpend);
        updateLoyaltyTier(minSpend);
      });
    });

    if (card3d && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      card3d.addEventListener("mousemove", (e) => {
        const rect = card3d.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card3d.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
      });
      card3d.addEventListener("mouseleave", () => {
        card3d.style.transform = "perspective(700px) rotateY(0deg) rotateX(0deg)";
      });
    }

    updateLoyaltyTier(180000);
  }

  /* ----------------------------------------------------------------------
     7. Layanan Masyarakat: Aspirasi & Feedback Langsung ke Owner
     ---------------------------------------------------------------------- */
  function initAspirasiForm() {
    const form = document.getElementById("aspirasi-form");
    const listEl = document.getElementById("aspirasi-recent-list");
    let currentRating = 5;

    document.querySelectorAll("[data-rating-star]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentRating = Number(btn.dataset.ratingStar);
        document.querySelectorAll("[data-rating-star]").forEach((b) => {
          const val = Number(b.dataset.ratingStar);
          const active = val <= currentRating;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
      });
    });

    function renderAspirasiList() {
      if (!listEl) return;
      const items = UI.getAspirasi().slice(0, 4);
      listEl.innerHTML = "";
      items.forEach((item) => {
        const card = document.createElement("div");
        card.className = "aspirasi-item";

        const top = document.createElement("div");
        top.style.display = "flex";
        top.style.justifyContent = "space-between";
        top.style.gap = "8px";
        top.style.fontSize = "12px";

        const badge = document.createElement("strong");
        badge.textContent = `${item.branch} • ${item.category}`;

        const status = document.createElement("span");
        status.style.fontFamily = "var(--font-mono)";
        status.style.color = "var(--brand-emerald)";
        status.textContent = item.status;

        const msg = document.createElement("p");
        msg.style.fontSize = "13px";
        msg.textContent = `"${item.message}"`;

        const meta = document.createElement("small");
        meta.style.color = "var(--text-muted)";
        meta.textContent = `★ ${item.rating}/5 • ${item.sender} • ${item.createdAt}`;

        top.append(badge, status);
        card.append(top, msg, meta);
        listEl.appendChild(card);
      });
    }

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const message = document.getElementById("aspirasi-message").value.trim();
      const errorEl = document.getElementById("aspirasi-error");
      if (message.length < 8) {
        if (errorEl) errorEl.textContent = "Tuliskan saran atau masukan minimal 8 karakter.";
        return;
      }
      if (errorEl) errorEl.textContent = "";

      const submitBtn = form.querySelector("button[type='submit']");
      UI.setButtonLoading(submitBtn, true, "Mengirim ke Owner...");
      const toast = UI.showToast({
        title: "Mengirim Aspirasi Masyarakat...",
        message: "Menyinkronkan laporan ke Portal Owner & Admin Cabang.",
        type: "loading"
      });

      window.setTimeout(() => {
        const entry = {
          id: `ASP-${Math.floor(200 + Math.random() * 799)}`,
          branch: document.getElementById("aspirasi-branch").value,
          category: document.getElementById("aspirasi-category").value,
          rating: currentRating,
          message,
          sender: document.getElementById("aspirasi-sender").value.trim() || "Warga Pengunjung",
          status: "Masuk Portal Owner",
          createdAt: new Date().toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
          })
        };

        UI.addAspirasi(entry);
        form.reset();
        renderAspirasiList();
        UI.setButtonLoading(submitBtn, false);
        toast.update({
          title: "Aspirasi Diterima!",
          message: "Masuk ke inbox Portal Owner (cek di halaman Login sebagai Owner).",
          type: "success",
          duration: 4200
        });
      }, 650);
    });

    renderAspirasiList();
  }

  /* ----------------------------------------------------------------------
     8. Scroll Reveal Observer
     ---------------------------------------------------------------------- */
  function initRevealObserver() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* Boot Landing Page */
  document.addEventListener("DOMContentLoaded", () => {
    UI.initPreloader([
      "Menyeduh ruang kopi 24 jam...",
      "Memuat Cabang Wonokromo & Prapen...",
      "Mengaktifkan tombol & katalog interaktif..."
    ]);
    UI.initButtonInteractions();
    initHeaderAndControls();
    initTypewriter();
    initOrderModes();
    initMenuCatalog();
    initCustomizerAndCart();
    initBranchesAndBooking();
    initCommunityAndLoyalty();
    initAspirasiForm();
    initRevealObserver();
  });
})();
