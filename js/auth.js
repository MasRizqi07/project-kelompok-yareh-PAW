/* ==========================================================================
   Warkop Ya'reh Multi-Role Authentication & Interactive Workspace
   Supports: User (Pelanggan), Client (Tenant), Admin (Kasir/Staff), Owner
   ========================================================================== */

(function () {
  const DATA = window.YAREH_DATA;
  const UI = window.YarehUI;
  if (!DATA || !UI) return;

  const state = {
    role: "user",
    mode: "signin",
    otpTimerId: null,
    otpSeconds: 60
  };

  function setRole(roleId, notify = false) {
    if (!DATA.roles[roleId]) return;
    state.role = roleId;
    document.documentElement.setAttribute("data-role", roleId);
    const roleData = DATA.roles[roleId];

    document.querySelectorAll("[data-role-tab]").forEach((tab) => {
      const active = tab.dataset.roleTab === roleId;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    // Update showcase panel
    document.getElementById("showcase-badge").textContent = roleData.badge;
    document.getElementById("showcase-headline").textContent = roleData.headline;
    document.getElementById("showcase-desc").textContent = roleData.desc;

    const perksList = document.getElementById("showcase-perks");
    if (perksList) {
      perksList.innerHTML = "";
      roleData.perks.forEach((perk) => {
        const li = document.createElement("li");
        li.textContent = `✦ ${perk}`;
        perksList.appendChild(li);
      });
    }

    // Update form labels & contextual fields
    document.getElementById("auth-role-title").textContent = `Portal ${roleData.label}`;
    document.getElementById("auth-identifier-label").textContent = roleData.identifierLabel;
    document.getElementById("auth-identifier").placeholder = roleData.identifierPlaceholder;

    document.getElementById("field-admin-shift").hidden = roleId !== "admin";
    document.getElementById("field-client-tenant").hidden = roleId !== "client";

    clearErrors();

    if (notify) {
      UI.showToast({
        title: `Peran: ${roleData.label}`,
        message: `Antarmuka disesuaikan untuk akses ${roleData.short}.`,
        type: "info",
        duration: 2200
      });
    }
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
      const active = tab.dataset.authTab === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    const isRegister = mode === "register";
    const isOtp = mode === "otp";

    document.getElementById("field-fullname").hidden = !isRegister;
    document.getElementById("field-password").hidden = isOtp;
    document.getElementById("field-otp-block").hidden = !isOtp;

    const submitLabel = document.getElementById("auth-submit-label");
    if (submitLabel) {
      if (isOtp) submitLabel.textContent = "Verifikasi 6-Digit OTP & Masuk";
      else if (isRegister) submitLabel.textContent = "Daftarkan Akun Baru";
      else submitLabel.textContent = "Masuk ke Portal Sekarang";
    }

    clearErrors();
  }

  function clearErrors() {
    document.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
    });
  }

  function initOtpInputs() {
    const boxes = Array.from(document.querySelectorAll(".otp-box"));
    boxes.forEach((box, idx) => {
      box.addEventListener("input", (e) => {
        const clean = e.target.value.replace(/\D/g, "").slice(0, 1);
        e.target.value = clean;
        if (clean && idx < boxes.length - 1) {
          boxes[idx + 1].focus();
        }
      });

      box.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !e.target.value && idx > 0) {
          boxes[idx - 1].focus();
        }
      });
    });

    const resendBtn = document.getElementById("otp-resend-btn");
    const timerText = document.getElementById("otp-timer-text");

    function startCountdown() {
      if (state.otpTimerId) window.clearInterval(state.otpTimerId);
      state.otpSeconds = 60;
      if (resendBtn) resendBtn.disabled = true;

      state.otpTimerId = window.setInterval(() => {
        state.otpSeconds -= 1;
        if (timerText) timerText.textContent = `Kirim ulang dalam ${state.otpSeconds}s`;
        if (state.otpSeconds <= 0) {
          window.clearInterval(state.otpTimerId);
          if (timerText) timerText.textContent = "OTP siap dikirim ulang";
          if (resendBtn) resendBtn.disabled = false;
        }
      }, 1000);
    }

    resendBtn?.addEventListener("click", () => {
      startCountdown();
      UI.showToast({
        title: "Kode OTP Terkirim (Simulasi)",
        message: "Gunakan kode demo: 2 4 0 7 2 6 atau klik Tombol Demo.",
        type: "info",
        duration: 3200
      });
    });

    document.getElementById("otp-autofill-btn")?.addEventListener("click", () => {
      "240726".split("").forEach((digit, i) => {
        if (boxes[i]) boxes[i].value = digit;
      });
      UI.showToast({
        title: "OTP Demo Diisi",
        message: "Kode 240726 siap diverifikasi.",
        type: "success",
        duration: 2000
      });
    });
  }

  function fillDemoAccount(roleId) {
    setRole(roleId, false);
    const demo = DATA.roles[roleId].demoAccount;
    document.getElementById("auth-identifier").value = demo.identifier;
    document.getElementById("auth-password").value = demo.pin;
    document.getElementById("auth-fullname").value = demo.name;

    if (state.mode === "otp") {
      const boxes = document.querySelectorAll(".otp-box");
      "240726".split("").forEach((digit, i) => {
        if (boxes[i]) boxes[i].value = digit;
      });
    }

    UI.showToast({
      title: `Kredensial Demo ${DATA.roles[roleId].short} Diisi`,
      message: `Klik "Masuk ke Portal Sekarang" untuk mencoba dashboard ${DATA.roles[roleId].short}.`,
      type: "info",
      duration: 2800
    });
  }

  function handleLoginSubmit(event) {
    event.preventDefault();
    clearErrors();

    const identifier = document.getElementById("auth-identifier").value.trim();
    const password = document.getElementById("auth-password").value.trim();
    const fullname = document.getElementById("auth-fullname").value.trim();
    const otpValues = Array.from(document.querySelectorAll(".otp-box"))
      .map((b) => b.value.trim())
      .join("");

    let hasError = false;

    if (state.mode === "register" && fullname.length < 3) {
      document.getElementById("err-fullname").textContent = "Nama lengkap minimal 3 karakter.";
      hasError = true;
    }
    if (identifier.length < 4) {
      document.getElementById("err-identifier").textContent = "Masukkan ID / WhatsApp / Email yang valid.";
      hasError = true;
    }
    if (state.mode !== "otp" && password.length < 4) {
      document.getElementById("err-password").textContent = "Password / PIN minimal 4 karakter.";
      hasError = true;
    }
    if (state.mode === "otp" && otpValues.length !== 6) {
      document.getElementById("err-otp").textContent = "Lengkapi 6 digit kode OTP.";
      hasError = true;
    }

    if (hasError) return;

    const submitBtn = document.getElementById("auth-submit-btn");
    UI.setButtonLoading(submitBtn, true, "Memverifikasi Akun...");
    const loadingToast = UI.showToast({
      title: `Autentikasi ${DATA.roles[state.role].short}...`,
      message: "Memvalidasi hak akses & menyiapkan workspace.",
      type: "loading"
    });

    window.setTimeout(() => {
      const roleMeta = DATA.roles[state.role];
      const session = {
        role: state.role,
        name: fullname || roleMeta.demoAccount.name,
        identifier,
        branch: roleMeta.demoAccount.branch,
        shift:
          state.role === "admin"
            ? document.getElementById("admin-shift-select").value
            : undefined,
        tenant:
          state.role === "client"
            ? document.getElementById("client-tenant-select").value
            : undefined,
        loggedInAt: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      };

      UI.setSession(session);
      UI.setButtonLoading(submitBtn, false);
      loadingToast.update({
        title: `Selamat Datang, ${session.name}!`,
        message: `Login berhasil sebagai ${roleMeta.label}.`,
        type: "success",
        duration: 3600
      });
      renderAuthenticatedWorkspace(session);
    }, 750);
  }

  /* ----------------------------------------------------------------------
     Interactive Post-Login Workspace Renderer
     ---------------------------------------------------------------------- */
  function renderAuthenticatedWorkspace(session) {
    const authShell = document.getElementById("auth-shell");
    const wsShell = document.getElementById("workspace-shell");
    if (!authShell || !wsShell) return;

    setRole(session.role, false);
    authShell.hidden = true;
    wsShell.hidden = false;

    document.getElementById("ws-role-badge").textContent = DATA.roles[session.role].badge;
    document.getElementById("ws-welcome-title").textContent = `Halo, ${session.name}`;
    document.getElementById("ws-welcome-meta").textContent = `${session.branch} • Login pukul ${session.loggedInAt} WIB`;

    const grid = document.getElementById("ws-cards-grid");
    grid.innerHTML = "";

    if (session.role === "owner") {
      renderOwnerWorkspace(grid);
    } else if (session.role === "admin") {
      renderAdminWorkspace(grid, session);
    } else if (session.role === "client") {
      renderClientWorkspace(grid, session);
    } else {
      renderUserWorkspace(grid, session);
    }
  }

  function renderOwnerWorkspace(grid) {
    // Card 1: Perbandingan 2 Cabang
    const c1 = createWsCard("Performa 2 Cabang Surabaya", "24 Jam", "Rating Google Maps & Status Profil");
    const list1 = document.createElement("div");
    list1.className = "ws-list";
    Object.values(DATA.branches).forEach((b) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.innerHTML = `<strong>${b.shortName}</strong><span>Rating: ★ ${b.rating} (${b.reviewCount} ulasan) • ${b.priceRange}</span><small style="color:var(--text-muted)">Kontak: ${b.phoneDisplay}</small>`;
      list1.appendChild(item);
    });
    c1.appendChild(list1);

    // Card 2: Inbox Aspirasi Real-Time dari Landing Page
    const aspirasiList = UI.getAspirasi();
    const c2 = createWsCard("Inbox Aspirasi Layanan Masyarakat", `${aspirasiList.length} Laporan`, "Tersinkron langsung dari form landing page");
    const list2 = document.createElement("div");
    list2.className = "ws-list";

    aspirasiList.slice(0, 5).forEach((asp) => {
      const item = document.createElement("div");
      item.className = "ws-item";

      const title = document.createElement("strong");
      title.textContent = `${asp.branch} — ${asp.category}`;
      const body = document.createElement("span");
      body.style.fontSize = "12.5px";
      body.textContent = `"${asp.message}" (★ ${asp.rating}/5)`;
      const senderMeta = document.createElement("small");
      senderMeta.style.color = "var(--text-muted)";
      senderMeta.style.fontSize = "11px";
      senderMeta.textContent = `Dari: ${asp.sender || "Warga Pengunjung"} • ${asp.createdAt || "Baru saja"}`;

      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.justifyContent = "space-between";
      row.style.alignItems = "center";
      row.style.marginTop = "6px";

      const stat = document.createElement("small");
      stat.style.fontFamily = "var(--font-mono)";
      stat.style.color = "var(--role-accent)";
      stat.textContent = asp.status;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm btn-secondary";
      btn.textContent = asp.status === "Selesai Ditangani" ? "Selesai ✓" : "Tandai Selesai";
      btn.addEventListener("click", () => {
        UI.updateAspirasiStatus(asp.id, "Selesai Ditangani");
        stat.textContent = "Selesai Ditangani";
        btn.textContent = "Selesai ✓";
        UI.showToast({
          title: `Laporan ${asp.id} Diperbarui`,
          message: "Status tindak lanjut tersimpan.",
          type: "success",
          duration: 2400
        });
      });

      row.append(stat, btn);
      item.append(title, body, senderMeta, row);
      list2.appendChild(item);
    });
    c2.appendChild(list2);

    // Card 3: Checklist Aksi Owner
    const c3 = createWsCard("Prioritas Pemilik Minggu Ini", "3 Fokus", "Tindak lanjut hasil temuan mahasiswa");
    const list3 = document.createElement("div");
    list3.className = "ws-list";
    [
      "Verifikasi / Klaim Google Business Profile Cabang Wonokromo.",
      "Kontrol volume musik lantai 1 & pembersihan rutin lantai 2.",
      "Konfirmasi nomor WA resmi Cabang Wonokromo ke tim website."
    ].forEach((task) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.textContent = `• ${task}`;
      list3.appendChild(item);
    });
    c3.appendChild(list3);

    grid.append(c1, c2, c3);
  }

  function renderAdminWorkspace(grid, session) {
    // Card 1: Kalkulator Kembalian Anti-Lupa
    const c1 = createWsCard("Kalkulator Uang Kembalian", session.shift || "Shift 24H", "Solusi cepat cegah kembalian tertahan saat ramai");
    const calcBox = document.createElement("div");
    calcBox.className = "ws-list";
    calcBox.innerHTML = `
      <label class="field"><span class="field-label">Total Belanja (Rp)</span><input class="input" id="ws-calc-total" type="number" value="23000" min="0" step="500"></label>
      <label class="field"><span class="field-label">Uang Diterima (Rp)</span><input class="input" id="ws-calc-paid" type="number" value="50000" min="0" step="1000"></label>
      <div class="ws-item"><strong id="ws-calc-result">Kembalian: Rp 27.000</strong><small>Pastikan kembalian langsung diserahkan sebelum lanjut ke antrean berikutnya.</small></div>
    `;
    c1.appendChild(calcBox);
    window.setTimeout(() => {
      const t = document.getElementById("ws-calc-total");
      const p = document.getElementById("ws-calc-paid");
      const r = document.getElementById("ws-calc-result");
      const recalc = () => {
        const diff = (Number(p.value) || 0) - (Number(t.value) || 0);
        r.textContent = diff >= 0 ? `Kembalian: ${UI.formatIDR(diff)}` : `Kurang: ${UI.formatIDR(Math.abs(diff))}`;
      };
      t?.addEventListener("input", recalc);
      p?.addEventListener("input", recalc);
    }, 0);

    // Card 2: Checklist Kebersihan & Volume Shift
    const c2 = createWsCard("Checklist Kebersihan & Kenyamanan", "SOP Shift", "Pantau fasilitas sesuai keluhan ulasan Google");
    const list2 = document.createElement("div");
    list2.className = "ws-list";
    [
      "Bersihkan meja, sofa, & debu kipas angin Lantai 1 & 2",
      "Atur volume musik maksimal 65% agar nyaman untuk nugas",
      "Pastikan stok receh kembalian Rp 1.000–10.000 tersedia",
      "Cek kebersihan toilet & area parkir depan"
    ].forEach((labelText) => {
      const lbl = document.createElement("label");
      lbl.className = "ws-item";
      lbl.style.display = "flex";
      lbl.style.alignItems = "center";
      lbl.style.gap = "10px";
      lbl.style.cursor = "pointer";
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.addEventListener("change", () => {
        if (cb.checked) {
          UI.showToast({ title: "SOP Shift Dicentang", message: labelText, type: "success", duration: 2000 });
        }
      });
      const txt = document.createElement("span");
      txt.style.fontSize = "13px";
      txt.textContent = labelText;
      lbl.append(cb, txt);
      list2.appendChild(lbl);
    });
    c2.appendChild(list2);

    // Card 3: SOP Takaran Menu Dapur
    const c3 = createWsCard("SOP Takaran Dapur & Bar", "Standar Resep", "Menjaga konsistensi rasa antar shift");
    const list3 = document.createElement("div");
    list3.className = "ws-list";
    [
      "Mie Nyemek Ya'reh: Air kuah 180ml (kental nyemek, jangan berkuah sup).",
      "Es Kopi Susu: 15g gula aren, es penuh, atau dipisah jika diminta.",
      "Extra Joss Susu: Aduk larut sebelum ditambah es batu kristal."
    ].forEach((sop) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.textContent = `✓ ${sop}`;
      list3.appendChild(item);
    });
    c3.appendChild(list3);

    grid.append(c1, c2, c3);
  }

  function renderClientWorkspace(grid, session) {
    const c1 = createWsCard("Status Mitra Tenant Aktif", session.tenant || "Bebek Kak Toan", "Kolaborasi kuliner di area Warkop Ya'reh");
    const list1 = document.createElement("div");
    list1.className = "ws-list";
    [
      { order: "#TK-09 • Meja 04 (Wonokromo)", detail: "2x Paket Bebek Goreng + 2x Es Teh Warkop" },
      { order: "#DS-14 • Meja 07 (Prapen)", detail: "1x Paket Kumpul D'Seafood + 2x Es Kopi Susu" }
    ].forEach((row) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.innerHTML = `<strong>${row.order}</strong><span style="font-size:12.5px">${row.detail}</span>`;
      list1.appendChild(item);
    });
    c1.appendChild(list1);

    const c2 = createWsCard("Kontrol Ketersediaan Paket", "2 Menu Kolab", "Sinkron dengan katalog publik Warkop");
    const list2 = document.createElement("div");
    list2.className = "ws-list";
    ["Paket Bebek Goreng Kak Toan", "Paket Kumpul D'Seafood Prapen"].forEach((menuName) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.style.display = "flex";
      item.style.justifyContent = "space-between";
      item.style.alignItems = "center";
      item.innerHTML = `<strong style="font-size:13px">${menuName}</strong>`;
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "btn btn-sm btn-gold";
      toggle.textContent = "Stok Ready";
      toggle.addEventListener("click", () => {
        const isReady = toggle.textContent === "Stok Ready";
        toggle.textContent = isReady ? "Habis Sementara" : "Stok Ready";
        toggle.className = isReady ? "btn btn-sm btn-secondary" : "btn btn-sm btn-gold";
        UI.showToast({ title: menuName, message: `Status diubah ke ${toggle.textContent}`, type: "info", duration: 2200 });
      });
      item.appendChild(toggle);
      list2.appendChild(item);
    });
    c2.appendChild(list2);

    const c3 = createWsCard("Agenda Event Kolaborasi", "3 Agenda", "Bukber, nobar, & pasar murah warga");
    const list3 = document.createElement("div");
    list3.className = "ws-list";
    DATA.events.forEach((ev) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.innerHTML = `<strong>${ev.title}</strong><span style="font-size:12px">${ev.branch} • ${ev.date}</span>`;
      list3.appendChild(item);
    });
    c3.appendChild(list3);

    grid.append(c1, c2, c3);
  }

  function renderUserWorkspace(grid, session) {
    const c1 = createWsCard("Kartu Poin Ya'reh", "185 Poin", "Tier: Sobat Ngopi (Silver)");
    const info1 = document.createElement("div");
    info1.className = "ws-item";
    info1.innerHTML = `<strong>Preferensi Tersimpan</strong><span style="font-size:12.5px">Mie Nyemek Kuah Sedang • Es Kopi Susu Gula Aren 70%</span>`;
    c1.appendChild(info1);

    const c2 = createWsCard("Riwayat Pesanan Terakhir", "2 Transaksi", "Cabang Wonokromo & Prapen");
    const list2 = document.createElement("div");
    list2.className = "ws-list";
    [
      "Es Kopi Susu + Penyetan Telur • Cabang Wonokromo (Rp 20.000)",
      "Extra Joss Susu + Mie Nyemek • Cabang Prapen (Rp 18.000)"
    ].forEach((tx) => {
      const item = document.createElement("div");
      item.className = "ws-item";
      item.style.fontSize = "13px";
      item.textContent = tx;
      list2.appendChild(item);
    });
    c2.appendChild(list2);

    const aspirasiCount = UI.getAspirasi().length;
    const c3 = createWsCard("Status Aspirasi Publik", `${aspirasiCount} Terkirim`, "Laporan yang dikirim lewat layanan masyarakat");
    const btn = document.createElement("a");
    btn.href = "index.html#aspirasi";
    btn.className = "btn btn-primary btn-sm";
    btn.textContent = "Kirim Aspirasi Baru";
    c3.appendChild(btn);

    grid.append(c1, c2, c3);
  }

  function createWsCard(title, kpi, subtitle) {
    const card = document.createElement("article");
    card.className = "ws-card";
    const h = document.createElement("h3");
    h.style.fontSize = "16px";
    h.textContent = title;
    const val = document.createElement("div");
    val.className = "ws-kpi";
    val.textContent = kpi;
    const sub = document.createElement("p");
    sub.style.fontSize = "12.5px";
    sub.style.color = "var(--text-muted)";
    sub.textContent = subtitle;
    card.append(h, val, sub);
    return card;
  }

  /* ----------------------------------------------------------------------
     Boot Auth Page
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    UI.initPreloader([
      "Memuat gerbang autentikasi multi-peran...",
      "Menyiapkan portal User, Client, Admin, & Owner...",
      "Mengaktifkan proteksi & animasi tombol..."
    ]);
    UI.initButtonInteractions();
    UI.applyTheme(UI.getSavedTheme());

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "night" ? "day" : "night";
        UI.applyTheme(next);
      });
    });

    document.querySelectorAll("[data-role-tab]").forEach((tab) => {
      tab.addEventListener("click", () => setRole(tab.dataset.roleTab, true));
    });

    document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
      tab.addEventListener("click", () => setMode(tab.dataset.authTab));
    });

    document.querySelectorAll("[data-demo-role]").forEach((btn) => {
      btn.addEventListener("click", () => fillDemoAccount(btn.dataset.demoRole));
    });

    const togglePwd = document.getElementById("toggle-password-btn");
    const pwdInput = document.getElementById("auth-password");
    togglePwd?.addEventListener("click", () => {
      if (!pwdInput) return;
      const isHidden = pwdInput.type === "password";
      pwdInput.type = isHidden ? "text" : "password";
      togglePwd.textContent = isHidden ? "🙈" : "👁";
    });

    initOtpInputs();
    document.getElementById("auth-form")?.addEventListener("submit", handleLoginSubmit);

    document.getElementById("ws-logout-btn")?.addEventListener("click", () => {
      UI.clearSession();
      document.getElementById("workspace-shell").hidden = true;
      document.getElementById("auth-shell").hidden = false;
      UI.showToast({
        title: "Berhasil Keluar",
        message: "Silakan pilih peran lain atau masuk kembali.",
        type: "info",
        duration: 2400
      });
    });

    // Respect ?role= query param or existing session
    const params = new URLSearchParams(window.location.search);
    const requestedRole = params.get("role");
    const existingSession = UI.getSession();

    if (requestedRole && DATA.roles[requestedRole]) {
      setRole(requestedRole, false);
    } else if (existingSession && DATA.roles[existingSession.role]) {
      renderAuthenticatedWorkspace(existingSession);
    } else {
      setRole("user", false);
    }
    setMode("signin");
  });
})();
