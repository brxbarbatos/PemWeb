
import { WishlistItem, Theme, User } from "../types";

const KEYS = {
  USERS_DB: 'myuang-users-db', // Stores username:password map
  CURRENT_SESSION: 'myuang-session',
  DATA_PREFIX: 'myuang-data-', // Prefix for user specific data
};

interface UserData {
  wishlist: WishlistItem[];
  theme: Theme;
}

// Helper to get the user DB
const getUsersDB = (): Record<string, string> => {
  try {
    const db = localStorage.getItem(KEYS.USERS_DB);
    return db ? JSON.parse(db) : {};
  } catch {
    return {};
  }
};

// --- AUTHENTICATION ---

export const registerUser = (user: User): { success: boolean; message: string } => {
  const db = getUsersDB();
  if (db[user.username]) {
    return { success: false, message: "Username sudah terdaftar. Silakan login." };
  }
  
  // Save credentials
  db[user.username] = user.password || "";
  localStorage.setItem(KEYS.USERS_DB, JSON.stringify(db));

  // Initialize empty data for new user
  const initialData: UserData = { wishlist: [], theme: 'light' };
  localStorage.setItem(`${KEYS.DATA_PREFIX}${user.username}`, JSON.stringify(initialData));

  return { success: true, message: "Registrasi berhasil!" };
};

export const loginUser = (user: User): { success: boolean; message: string } => {
  const db = getUsersDB();
  const storedPassword = db[user.username];

  if (storedPassword === undefined) {
    return { success: false, message: "Username tidak ditemukan." };
  }

  if (storedPassword !== user.password) {
    return { success: false, message: "Password salah." };
  }

  // Set Session
  localStorage.setItem(KEYS.CURRENT_SESSION, JSON.stringify({ username: user.username }));
  return { success: true, message: "Login berhasil" };
};

export const logoutUser = () => {
  localStorage.removeItem(KEYS.CURRENT_SESSION);
};

export const getCurrentSession = (): User | null => {
  try {
    const session = localStorage.getItem(KEYS.CURRENT_SESSION);
    return session ? JSON.parse(session) : null;
  } catch {
    return null;
  }
};

// --- DATA MANAGEMENT ---

export const getUserData = (username: string): UserData => {
  try {
    const raw = localStorage.getItem(`${KEYS.DATA_PREFIX}${username}`);
    return raw ? JSON.parse(raw) : { wishlist: [], theme: 'light' };
  } catch {
    return { wishlist: [], theme: 'light' };
  }
};

export const saveUserData = (username: string, data: Partial<UserData>) => {
  const current = getUserData(username);
  const updated = { ...current, ...data };
  localStorage.setItem(`${KEYS.DATA_PREFIX}${username}`, JSON.stringify(updated));
};
