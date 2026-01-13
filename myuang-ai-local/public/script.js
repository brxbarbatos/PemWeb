// ====== Toggle sidebar (burger) ======
const sidebar = document.getElementById("sidebar");
const burgerBtn = document.getElementById("burger-btn");
const burgerIcon = document.getElementById("burger-icon");

if (burgerBtn && sidebar && burgerIcon) {
  burgerBtn.addEventListener("click", () => {
    const isHidden = sidebar.classList.contains("hidden");
    if (isHidden) {
      sidebar.classList.remove("hidden");
      sidebar.classList.add("fixed", "inset-y-0", "left-0", "z-30");
      burgerIcon.textContent = "✕";
    } else {
      sidebar.classList.add("hidden");
      sidebar.classList.remove("fixed", "inset-y-0", "left-0", "z-30");
      burgerIcon.textContent = "☰";
    }
  });
}

// ====== Navigasi antar "halaman" (Dashboard / Insert / History) ======
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".app-page");

// helper show page
function showPage(name) {
  pages.forEach((section) => {
    if (section.id === `page-${name}`) {
      section.classList.remove("hidden");
    } else {
      section.classList.add("hidden");
    }
  });

  navLinks.forEach((btn) => {
    if (btn.dataset.target === name) {
      btn.classList.add("active-nav");
    } else {
      btn.classList.remove("active-nav");
    }
  });
}

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    if (target) {
      showPage(target);
    }
  });
});

// tombol "Tambah wishlist" di dashboard yang lompat ke halaman insert
document.querySelectorAll("[data-page-trigger]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    if (target) showPage(target);
  });
});

// Default: tampilkan dashboard
showPage("dashboard");

// ====== Toggle tema (light / dark) ======
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const rootHtml = document.documentElement;

function setTheme(mode) {
  if (mode === "dark") {
    rootHtml.classList.add("dark");
    if (themeIcon) themeIcon.textContent = "🌙";
  } else {
    rootHtml.classList.remove("dark");
    if (themeIcon) themeIcon.textContent = "☀️";
  }
}

// bisa disimpan ke localStorage kalau mau
let currentTheme = "dark";
setTheme(currentTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    setTheme(currentTheme);
  });
}

// ====== Dummy interaksi form (hanya untuk preview UI) ======
const form = document.getElementById("wishlist-form");
const wishlistList = document.getElementById("wishlist-list");

if (form && wishlistList) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = data.get("name") || "Wishlist baru";
    const category = data.get("category") || "Lainnya";
    const price = data.get("price") || 0;
    const saved = data.get("saved") || 0;
    const deadline = data.get("deadline") || "-";

    // Bikin kartu dummy baru (front-end only)
    const article = document.createElement("article");
    article.className = "wishlist-card";
    article.innerHTML = `
      <header class="flex items-start justify-between gap-2">
        <div>
          <h4 class="font-semibold">${name}</h4>
          <p class="text-xs text-slate-400">
            Wishlist hasil input dummy (belum nyambung backend).
          </p>
        </div>
        <span class="text-[10px] rounded-full bg-indigo-500/10 border border-indigo-500/40 px-2 py-0.5">
          ${category}
        </span>
      </header>
      <dl class="mt-3 space-y-1 text-xs">
        <div class="flex justify-between">
          <dt class="text-slate-400">Target harga</dt>
          <dd class="font-medium">Rp ${Number(price).toLocaleString("id-ID")}</dd>
        </div>
        <div class="flex justify-between">
          <dt class="text-slate-400">Terkumpul</dt>
          <dd class="font-medium text-emerald-300">Rp ${Number(
            saved
          ).toLocaleString("id-ID")}</dd>
        </div>
        <div class="flex justify-between">
          <dt class="text-slate-400">Deadline</dt>
          <dd>${deadline !== "-" ? deadline : "-"}</dd>
        </div>
      </dl>
      <div class="mt-3 w-full h-1.5 rounded-full bg-slate-800">
        <div class="h-full w-[15%] bg-gradient-to-r from-indigo-500 to-emerald-400"></div>
      </div>
      <footer class="mt-3 flex items-center justify-between text-xs">
        <span class="text-slate-400">Status: menunggu backend 😊</span>
        <button type="button"
          class="rounded-full px-3 py-1 border border-white/10 hover:bg-white/5">
          Tandai selesai
        </button>
      </footer>
    `;
    wishlistList.prepend(article);

    form.reset();
  });
}
