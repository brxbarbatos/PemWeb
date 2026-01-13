// app.js

const DEMO_PASSWORD = "123456";
let historyChartInstance = null;

// ===== Helper data user (pakai db.js multi-user) =====
function getUser() {
  return dbGetUserData();
}

function updateUser(mutator) {
  const user = getUser();
  if (!user) return;
  const clone = { ...user, wishlist: [...(user.wishlist || [])] };
  const newData = mutator(clone) || clone;
  dbSaveUserData(newData);
}

// ===== THEME PER USER =====
function applyThemeFromUser() {
  const user = getUser();
  const isDark = user && user.theme === "dark";
  document.body.classList.toggle("theme-dark", isDark);
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const user = getUser();
    if (!user) return;

    const nowDark = !document.body.classList.contains("theme-dark");
    document.body.classList.toggle("theme-dark", nowDark);

    user.theme = nowDark ? "dark" : "light";
    dbSaveUserData(user);

    renderHistory();
  });
}

// ===== LOGIN =====
function showLogin() {
  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("appShell").classList.add("hidden");
}

function showApp() {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
}

function setupLogin() {
  const form = document.getElementById("loginForm");
  const errBox = document.getElementById("loginError");

  // Kalau sudah pernah login sebelumnya
  const savedUser = dbGetCurrentUser();
  if (savedUser) {
    dbEnsureUser(savedUser);
    showApp();
    applyThemeFromUser();
    renderDashboard();
    renderHistory();
  } else {
    showLogin();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!username || !password) {
      errBox.hidden = false;
      errBox.textContent = "Username dan password harus diisi.";
      return;
    }

    if (password !== DEMO_PASSWORD) {
      errBox.hidden = false;
      errBox.textContent = "Password salah. Gunakan 123456 untuk demo.";
      return;
    }

    errBox.hidden = true;

    dbEnsureUser(username);        // buat “database” user kalau belum ada
    dbSetCurrentUser(username);   // set user aktif

    showApp();
    applyThemeFromUser();
    renderDashboard();
    renderHistory();
  });

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    dbClearCurrentUser();
    showLogin();
  });
}

// ===== FAB MENU & NAV PAGE =====
function setActivePage(pageId) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((p) => {
    p.id === pageId ? p.classList.add("active") : p.classList.remove("active");
  });
}

function setupFabMenu() {
  const fab = document.getElementById("fabMenu");
  const popup = document.getElementById("fabPopup");
  if (!fab || !popup) return;

  // buka-tutup popup
  fab.addEventListener("click", () => {
    popup.classList.toggle("hidden");
  });

  // klik di luar popup → tutup
  document.addEventListener("click", (e) => {
    if (!popup.classList.contains("hidden")) {
      if (!popup.contains(e.target) && e.target !== fab) {
        popup.classList.add("hidden");
      }
    }
  });

  // navigasi page
  popup.querySelectorAll(".fab-item[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pageId = btn.dataset.page;
      setActivePage(pageId);
      popup.classList.add("hidden");
    });
  });
}

// ===== WISHLIST UTIL =====
function getWishlist() {
  const user = getUser();
  return user && user.wishlist ? user.wishlist : [];
}

function saveWishlist(list) {
  updateUser((u) => {
    u.wishlist = list;
    return u;
  });
}

// ===== ESTIMASI TABUNGAN =====
function getSavingDetail(item) {
  if (!item.monthlyIncome || item.monthlyIncome <= 0) {
    return { months: 0, finishStr: "-" };
  }
  const months = Math.ceil(item.price / item.monthlyIncome);
  const now = new Date();
  const finish = new Date(now.getFullYear(), now.getMonth() + months, now.getDate());
  const finishStr = finish.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
  return { months, finishStr };
}

// ===== DASHBOARD (SISA SALDO + LIST WISHLIST) =====
function renderDashboard() {
  const wishlist = getWishlist();
  const incomeEl = document.getElementById("summaryIncome");
  const outcomeEl = document.getElementById("summaryOutcome");
  const balanceEl = document.getElementById("summaryBalance");
  const area = document.getElementById("wishlistArea");

  let totalIncome = 0;
  let totalOutcome = 0;

  wishlist.forEach((item) => {
    totalIncome += item.monthlyIncome || 0;
    if (item.purchased) {
      totalOutcome += item.price || 0;
    }
  });

  const balance = totalIncome - totalOutcome;

  incomeEl.textContent = "Total Income: Rp " + totalIncome.toLocaleString("id-ID");
  outcomeEl.textContent = "Total Outcome: Rp " + totalOutcome.toLocaleString("id-ID");
  balanceEl.textContent = "Saldo: Rp " + balance.toLocaleString("id-ID");
  balanceEl.classList.toggle("negative", balance < 0);

  area.innerHTML = "";
  if (wishlist.length === 0) {
    const p = document.createElement("p");
    p.className = "wishlist-empty";
    p.textContent = "Belum ada wishlist. Tambahkan produk di menu Insert Money.";
    area.appendChild(p);
    return;
  }

  const list = document.createElement("div");
  list.className = "wishlist-list";

  wishlist.forEach((item) => {
    const card = document.createElement("div");
    card.className = "w-card";
    if (item.purchased) card.classList.add("purchased");

    const imgWrap = document.createElement("div");
    imgWrap.className = "w-image";
    if (item.imageData) {
      const img = document.createElement("img");
      img.src = item.imageData;
      img.alt = item.name;
      imgWrap.appendChild(img);
    } else {
      imgWrap.textContent = "ubah gambarnya disini";
    }

    const main = document.createElement("div");
    main.className = "w-main";

    const nameEl = document.createElement("div");
    nameEl.className = "w-name";
    nameEl.textContent = item.name;

    const linkEl = document.createElement("a");
    linkEl.className = "w-link";
    linkEl.href = item.link || "#";
    linkEl.target = "_blank";
    linkEl.textContent = "Buka link produk";

    const meta = document.createElement("div");
    meta.className = "w-meta";
    const { months, finishStr } = getSavingDetail(item);
    meta.innerHTML = `
      <span>Harga: Rp ${item.price.toLocaleString("id-ID")}</span>
      <span>Income/bln: Rp ${item.monthlyIncome.toLocaleString("id-ID")}</span>
      <span>Estimasi: ${months} bulan</span>
      <span>Selesai: ${finishStr}</span>
    `;

    const footer = document.createElement("div");
    footer.className = "w-footer";

    const left = document.createElement("div");
    left.className = "w-footer-left";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!item.purchased;
    cb.addEventListener("change", () => {
      const listNow = getWishlist();
      const idx = listNow.findIndex((w) => w.id === item.id);
      if (idx !== -1) {
        listNow[idx].purchased = cb.checked;
        saveWishlist(listNow);
        renderDashboard();
        renderHistory();
      }
    });
    const spanStatus = document.createElement("span");
    spanStatus.textContent = "Sudah terbeli";
    left.appendChild(cb);
    left.appendChild(spanStatus);

    const delBtn = document.createElement("button");
    delBtn.className = "w-delete";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", () => {
      if (confirm(`Hapus "${item.name}" dari wishlist?`)) {
        const listNow = getWishlist().filter((w) => w.id !== item.id);
        saveWishlist(listNow);
        renderDashboard();
        renderHistory();
      }
    });

    footer.appendChild(left);
    footer.appendChild(delBtn);

    main.appendChild(nameEl);
    main.appendChild(linkEl);
    main.appendChild(meta);
    main.appendChild(footer);

    card.appendChild(imgWrap);
    card.appendChild(main);
    list.appendChild(card);
  });

  area.appendChild(list);
}

// ===== FORM INSERT =====
function setupInsertForm() {
  const form = document.getElementById("wishlist-form");
  const msg = document.getElementById("insert-message");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const link = document.getElementById("productLink").value.trim();
    const price = Number(document.getElementById("productPrice").value);
    const monthlyIncome = Number(document.getElementById("monthlyIncome").value);
    const imageInput = document.getElementById("productImage");
    const file = imageInput.files[0];

    if (!name || !link || price <= 0 || monthlyIncome <= 0) {
      msg.hidden = false;
      msg.textContent = "Pastikan semua data diisi dengan benar.";
      msg.style.borderColor = "rgba(248,113,113,0.9)";
      msg.style.background = "rgba(248,113,113,0.2)";
      msg.style.color = "#fecaca";
      return;
    }

    const baseItem = {
      id: Date.now(),
      name,
      link,
      price,
      monthlyIncome,
      createdAt: new Date().toISOString(),
      purchased: false,
      imageData: null,
    };

    const finalizeSave = (item) => {
      const list = getWishlist();
      list.push(item);
      saveWishlist(list);

      form.reset();
      msg.hidden = false;
      msg.textContent = "Wishlist berhasil disimpan!";
      msg.style.borderColor = "rgba(52,211,153,0.9)";
      msg.style.background = "rgba(22,163,74,0.2)";
      msg.style.color = "#bbf7d0";

      renderDashboard();
      renderHistory();
    };

    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        baseItem.imageData = reader.result;
        finalizeSave(baseItem);
      };
      reader.readAsDataURL(file);
    } else {
      finalizeSave(baseItem);
    }
  });
}

// ===== HISTORY + CHART =====
function buildMonthlySummary() {
  const wishlist = getWishlist();
  const map = {};

  wishlist.forEach((item) => {
    const d = new Date(item.createdAt);
    if (Number.isNaN(d.getTime())) return;

    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!map[key]) {
      map[key] = { income: 0, expense: 0, items: [] };
    }
    map[key].income += item.monthlyIncome || 0;
    if (item.purchased) {
      map[key].expense += item.price || 0;
    }
    map[key].items.push(item);
  });

  const labels = Object.keys(map).sort();
  const incomes = labels.map((m) => map[m].income);
  const expenses = labels.map((m) => map[m].expense);

  return { labels, incomes, expenses, detail: map };
}

function renderHistory() {
  const canvas = document.getElementById("historyChart");
  const listEl = document.getElementById("historyItems");
  if (!canvas || !listEl || typeof Chart === "undefined") return;

  const { labels, incomes, expenses, detail } = buildMonthlySummary();

  if (historyChartInstance) {
    historyChartInstance.destroy();
    historyChartInstance = null;
  }

  if (labels.length === 0) {
    listEl.innerHTML = "<li>Belum ada data tabungan.</li>";
    return;
  }

  const ctx = canvas.getContext("2d");
  const textColor =
    getComputedStyle(document.body).getPropertyValue("--text-main") || "#E5E7EB";

  historyChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        { label: "Income (Rp)", data: incomes },
        { label: "Outcome (Rp)", data: expenses },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: textColor } },
      },
      scales: {
        x: {
          ticks: { color: textColor },
          grid: { display: false },
        },
        y: {
          ticks: {
            color: textColor,
            callback: (val) => "Rp " + Number(val).toLocaleString("id-ID"),
          },
          grid: { color: "rgba(148,163,184,0.28)" },
        },
      },
    },
  });

  listEl.innerHTML = "";
  labels.forEach((month) => {
    const block = detail[month];
    const names = block.items
      .map((i) => `${i.purchased ? "✅" : "⏳"} ${i.name}`)
      .join(", ");

    const li = document.createElement("li");
    li.textContent =
      `${month} — Income: Rp ${block.income.toLocaleString("id-ID")}` +
      ` | Outcome: Rp ${block.expense.toLocaleString("id-ID")}` +
      ` | Produk: ${names}`;
    listEl.appendChild(li);
  });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  setupLogin();
  setupFabMenu();
  setupInsertForm();
  setupThemeToggle();
});
