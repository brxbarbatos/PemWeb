// =====================
// DATABASE MULTI USER
// =====================

const DB_USERS = "myuang-users";            // semua user disimpan di sini
const DB_CURRENT = "myuang-current-user";   // user aktif sekarang

// Ambil database semua user
function dbLoadUsers() {
  const raw = localStorage.getItem(DB_USERS);
  return raw ? JSON.parse(raw) : {};
}

// Simpan database semua user
function dbSaveUsers(data) {
  localStorage.setItem(DB_USERS, JSON.stringify(data));
}

// Set user yang sedang login
function dbSetCurrentUser(username) {
  localStorage.setItem(DB_CURRENT, username);
}

// Ambil user yang sedang login
function dbGetCurrentUser() {
  return localStorage.getItem(DB_CURRENT);
}

// Hapus data login
function dbClearCurrentUser() {
  localStorage.removeItem(DB_CURRENT);
}

// Pastikan user memiliki struktur data default
function dbEnsureUser(username) {
  const all = dbLoadUsers();

  if (!all[username]) {
    all[username] = {
      wishlist: [],
      theme: "light",
      totalIncome: 0,
    };
    dbSaveUsers(all);
  }
}

// Ambil data user aktif
function dbGetUserData() {
  const username = dbGetCurrentUser();
  if (!username) return null;

  const all = dbLoadUsers();
  return all[username] || null;
}

// Simpan data user aktif
function dbSaveUserData(newData) {
  const username = dbGetCurrentUser();
  if (!username) return;

  const all = dbLoadUsers();
  all[username] = newData;
  dbSaveUsers(all);
}
