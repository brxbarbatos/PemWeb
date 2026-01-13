// app.js

const DEMO_PASSWORD = "123456";

let historyChartInstance = null;

// ===== THEME =====
function applySavedTheme() {
  const saved = dbGetTheme();
  if (saved === "dark") {
    document.body.classList.add("theme-dark");
  }
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  btn.addEventListener("click", () => {
    document.body.classList.toggle("theme-dark");
    const mode = document.body.classList.contains("theme-dark")
      ? "dark"
      : "light";
    dbSetTheme(mode);
    // refresh chart color
    renderHistory();
  });
}

// ===== LOGIN =====
function showLogin() {
  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("appShell").classList.add("hidden");
}

function showApp(username) {
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  document.getElementById("usernameDisplay").textContent = username || "User";
}

function setupLogin() {
  const form = document.getElementById("loginForm");
  const errBox = document.getElementById("loginError");

  const savedUser = dbGetCurrentUser();
  if (savedUser) {
    showApp(savedUser);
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
    dbSetCurrentUser(username);
    showApp(username);
    renderDashboard();
    renderHistory();
  });

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    dbClearCurrentUser();
    showLogin();
  });
}

// ===== NAVIGASI HALAMAN =====
function setupNavigation() {
  const buttons = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.page;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      pages.forEach((p) => {
        p.id === target ? p.classList.add("active") : p.classList.remove("active");
      });
    });
  });
}

// ===== SIDEBAR BURGER / COLLAPSE =====
function setupSidebarToggle() {
  const menuBtn = document.querySelector(".menu-icon");
  const appShell = document.getElementById("appShell");
  if (!menuBtn || !appShell) return;

  menuBtn.addEventListener("click", () => {
    appShell.classList.toggle("sidebar-collapsed");
  });
}

// ===== UTIL ESTIMASI TABUNGAN =====
function getSavingDetail(item) {
  const months = Math.ceil(item.price / item.monthlyIncome);
  const now = new Date();
  const finish = new Date(
    now.getFullYear(),
    now.getMonth() + months,
    now.getDate()
  );
  const finishStr = finish.toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
  return { months, finishStr };
}

// ===== HAPUS ITEM & TOGGLE PURCHASED =====
function toggleItemPurchased(id, purchased) {
  const wishlist = dbLoadWishlist();
  const idx = wishlist.findIndex((w) => w.id === id);
  if (idx === -1) return;
  wishlist[idx].purchased = purchased;
  dbSaveWishlist(wishlist);
  renderDashboard();
  renderHistory();
}

function deleteItem(id) {
  const wishlist = dbLoadWishlist();
  const filtered = wishlist.filter((w) => w.id !== id);
  dbSaveWishlist(filtered);
  renderDashboard();
  renderHistory();
}

// ===== KARTU PRODUK =====
function createProductCard(item, isWishlist) {
  const card = document.createElement("article");
  card.className = "product-card glass-soft" + (isWishlist ? " wishlist" : "");
  if (item.purchased) {
    card.classList.add("purchased");
  }

  // Tombol hapus (pojok kiri atas)
  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "product-delete";
  deleteBtn.textContent = "✕";
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const ok = confirm(`Hapus "${item.name}" dari wishlist?`);
    if (ok) deleteItem(item.id);
  });

  const media = document.createElement("div");
  media.className = "product-media";

  if (item.imageData) {
    const img = document.createElement("img");
    img.src = item.imageData;
    img.alt = item.name;
    img.className = "product-image";
    media.innerHTML = "";
    media.appendChild(img);
  } else {
    media.innerHTML = "<span>ubah gambarnya disini</span>";
  }

  const name = document.createElement("div");
  name.className = "product-name";
  name.textContent = item.name;

  const meta = document.createElement("div");
  meta.className = "product-meta";
  const { months, finishStr } = getSavingDetail(item);
  meta.innerHTML = `
    <span>Harga: Rp ${item.price.toLocaleString("id-ID")}</span>
    <span>Pemasukan/bln: Rp ${item.monthlyIncome.toLocaleString("id-ID")}</span>
    <span>Estimasi: ${months} bulan menabung</span>
    <span>Perkiraan selesai: ${finishStr}</span>
  `;

  const check = document.createElement("div");
  check.className = "product-check";
  check.textContent = isWishlist ? "✔" : "•";

  const statusLabel = document.createElement("label");
  statusLabel.className = "product-status";
  statusLabel.innerHTML = `
    <input type="checkbox" ${item.purchased ? "checked" : ""}>
    <span>Sudah terbeli</span>
  `;
  const checkbox = statusLabel.querySelector("input");

  // Klik checkbox → ubah status terbeli
  checkbox.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleItemPurchased(item.id, checkbox.checked);
  });

  // Klik gambar / nama → buka link
  const openLink = () => {
    if (item.link) window.open(item.link, "_blank");
  };
  media.addEventListener("click", openLink);
  name.addEventListener("click", (e) => {
    e.stopPropagation();
    openLink();
  });

  card.appendChild(deleteBtn);
  card.appendChild(media);
  card.appendChild(name);
  card.appendChild(meta);
  card.appendChild(statusLabel);
  card.appendChild(check);

  return card;
}

function renderDashboard() {
  const wishlist = dbLoadWishlist();
  const wishlistSlider = document.getElementById("wishlist-slider");
  const recommSlider = document.getElementById("recommendation-slider");
  wishlistSlider.innerHTML = "";
  recommSlider.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistSlider.innerHTML =
      "<p>Belum ada wishlist. Tambahkan di menu <strong>Insert Your Money</strong>.</p>";
    recommSlider.innerHTML =
      "<p>Rekomendasi akan muncul setelah kamu menambah wishlist.</p>";
    return;
  }

  wishlist.forEach((item) => {
    wishlistSlider.appendChild(createProductCard(item, true));
  });

  const sorted = [...wishlist].sort(
    (a, b) => a.price / a.monthlyIncome - b.price / b.monthlyIncome
  );
  sorted.forEach((item) => {
    recommSlider.appendChild(createProductCard(item, false));
  });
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
      msg.style.color = "#fee2e2";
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
      const wishlist = dbLoadWishlist();
      wishlist.push(item);
      dbSaveWishlist(wishlist);

      form.reset();
      msg.hidden = false;
      msg.textContent = "Wishlist berhasil disimpan!";
      msg.style.borderColor = "rgba(34,197,94,0.9)";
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

// ===== RIWAYAT + CHART =====
function buildMonthlySummary() {
  const wishlist = dbLoadWishlist();
  const map = {};

  wishlist.forEach((item) => {
    const d = new Date(item.createdAt);
    if (Number.isNaN(d.getTime())) return;

    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!map[key]) {
      map[key] = { income: 0, expense: 0, items: [] };
    }
    // Income: total pemasukan yg diinput
    map[key].income += item.monthlyIncome;
    // Outcome: hanya barang yg SUDAH DICEK sebagai terbeli
    if (item.purchased) {
      map[key].expense += item.price;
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

  if (historyChartInstance) historyChartInstance.destroy();

  if (labels.length === 0) {
    listEl.innerHTML = "<li>Belum ada data tabungan.</li>";
    return;
  }

  const ctx = canvas.getContext("2d");
  const textColor = getComputedStyle(document.body).getPropertyValue("--text-main");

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
        legend: {
          labels: { color: textColor },
        },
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
          grid: { color: "rgba(148,163,184,0.25)" },
        },
      },
    },
  });

  listEl.innerHTML = "";
  labels.forEach((month) => {
    const block = detail[month];
    const names = block.items
      .map((i) => {
        const status = i.purchased ? "✅" : "⏳";
        return `${status} ${i.name}`;
      })
      .join(", ");

    const li = document.createElement("li");
    li.textContent = `${month} — Income: Rp ${block.income.toLocaleString(
      "id-ID"
    )} | Outcome: Rp ${block.expense.toLocaleString(
      "id-ID"
    )} | Produk: ${names}`;
    listEl.appendChild(li);
  });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  applySavedTheme();
  setupThemeToggle();
  setupNavigation();
  setupSidebarToggle();      // <<=== baru: burger sidebar
  setupInsertForm();
  setupLogin();
  renderDashboard();
  renderHistory();
});
