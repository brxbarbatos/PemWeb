// db.js
// Abstraksi kecil untuk "database" berbasis localStorage

const DB_KEYS = {
  WISHLIST: "myuang-wishlist",
  USER: "myuang-current-user",
  THEME: "myuang-theme",
};

// ===== Wishlist =====
function dbLoadWishlist() {
  try {
    const raw = localStorage.getItem(DB_KEYS.WISHLIST);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Gagal membaca wishlist:", err);
    return [];
  }
}

function dbSaveWishlist(items) {
  localStorage.setItem(DB_KEYS.WISHLIST, JSON.stringify(items));
}

// ===== User login (simulasi) =====
function dbGetCurrentUser() {
  return localStorage.getItem(DB_KEYS.USER);
}

function dbSetCurrentUser(username) {
  if (username) {
    localStorage.setItem(DB_KEYS.USER, username);
  }
}

function dbClearCurrentUser() {
  localStorage.removeItem(DB_KEYS.USER);
}

// ===== Theme =====
function dbGetTheme() {
  return localStorage.getItem(DB_KEYS.THEME);
}

function dbSetTheme(theme) {
  localStorage.setItem(DB_KEYS.THEME, theme);
}
