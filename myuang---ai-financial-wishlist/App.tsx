
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History as HistoryIcon, LogOut, Sun, Moon, Menu, X, Coins } from 'lucide-react';
import { WishlistItem, User, Theme } from './types';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Insert from './pages/Insert';
import History from './pages/History';
import { getCurrentSession, getUserData, logoutUser, saveUserData } from './services/storage';

const App: React.FC = () => {
  // --- State ---
  const [user, setUser] = useState<User | null>(null);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [theme, setTheme] = useState<Theme>('light');
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // --- Initialization ---
  useEffect(() => {
    const session = getCurrentSession();
    if (session) {
      loadUserData(session.username);
    } else {
      setIsInitialized(true);
    }
  }, []);

  const loadUserData = (username: string) => {
    const data = getUserData(username);
    setUser({ username });
    setWishlist(data.wishlist);
    setTheme(data.theme);
    setIsInitialized(true);
  };

  // --- Persistence Effects ---
  
  // Save Wishlist whenever it changes (only if user logged in)
  useEffect(() => {
    if (user && isInitialized) {
      saveUserData(user.username, { wishlist });
    }
  }, [wishlist, user, isInitialized]);

  // Save Theme whenever it changes
  useEffect(() => {
    if (user && isInitialized) {
      saveUserData(user.username, { theme });
    }
    
    // Apply theme to DOM
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
  }, [theme, user, isInitialized]);


  // --- Handlers ---
  const handleLoginSuccess = (username: string) => {
    loadUserData(username);
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setWishlist([]);
    setTheme('light'); // Reset to default on logout
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Avoid rendering until we check session
  if (!isInitialized) return null;

  // --- Render Login if not auth ---
  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <Router>
      <div className="flex min-h-screen relative overflow-hidden font-sans text-slate-800 dark:text-slate-100">
        
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed md:relative z-30 w-64 h-full md:h-auto min-h-screen
          bg-white/40 dark:bg-black/40 backdrop-blur-xl border-r border-white/20 dark:border-white/5
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          flex flex-col p-6 shadow-2xl md:shadow-none
        `}>
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-700 to-slate-900 dark:from-white dark:to-slate-300 flex items-center justify-center text-white dark:text-slate-900 shadow-lg">
              <Coins size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">MyUang</h1>
            <button className="md:hidden ml-auto" onClick={() => setSidebarOpen(false)}>
              <X />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            <NavLink 
              to="/" 
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200
                ${isActive 
                  ? 'bg-gradient-to-r from-slate-800 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 shadow-lg transform scale-105' 
                  : 'hover:bg-white/20 dark:hover:bg-white/10'}
              `}
            >
              <LayoutDashboard size={20} />
              <span className="font-medium">Dashboard</span>
            </NavLink>
            <NavLink 
              to="/insert" 
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200
                ${isActive 
                   ? 'bg-gradient-to-r from-slate-800 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 shadow-lg transform scale-105' 
                   : 'hover:bg-white/20 dark:hover:bg-white/10'}
              `}
            >
              <PlusCircle size={20} />
              <span className="font-medium">Insert Money</span>
            </NavLink>
            <NavLink 
              to="/history" 
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200
                ${isActive 
                   ? 'bg-gradient-to-r from-slate-800 to-slate-700 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 shadow-lg transform scale-105' 
                   : 'hover:bg-white/20 dark:hover:bg-white/10'}
              `}
            >
              <HistoryIcon size={20} />
              <span className="font-medium">History</span>
            </NavLink>
          </nav>

          <div className="pt-6 border-t border-white/20 dark:border-white/10 space-y-3">
            <button 
              onClick={toggleTheme}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/20 dark:hover:bg-white/10 transition-colors text-sm font-medium"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 transition-colors text-sm font-medium"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 h-screen overflow-y-auto relative">
          {/* Header */}
          <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/5 dark:bg-black/5 backdrop-blur-md">
             <button 
               className="md:hidden p-2 rounded-lg bg-white/20 dark:bg-black/20"
               onClick={() => setSidebarOpen(true)}
             >
               <Menu size={24} />
             </button>
             <div className="ml-auto flex items-center gap-3">
               <span className="text-xs text-slate-500 dark:text-slate-400 font-medium tracking-wide uppercase">Hi,</span>
               <div className="px-4 py-1.5 rounded-full bg-slate-200/50 dark:bg-white/10 border border-white/20 shadow-sm font-bold text-sm">
                 {user.username}
               </div>
             </div>
          </header>

          <div className="p-4 md:p-8 max-w-5xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard wishlist={wishlist} setWishlist={setWishlist} />} />
              <Route path="/insert" element={<Insert setWishlist={setWishlist} />} />
              <Route path="/history" element={<History wishlist={wishlist} />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
