
import React, { useState } from 'react';
import { ArrowRight, Lock, UserPlus, LogIn, User as UserIcon } from 'lucide-react';
import { loginUser, registerUser } from '../services/storage';

interface LoginProps {
  onLoginSuccess: (username: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const resetForm = () => {
    setError('');
    setSuccessMsg('');
    setPassword('');
    setConfirmPassword('');
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    resetForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!username || !password) {
      setError('Harap isi username dan password');
      return;
    }

    if (isRegister) {
      if (password !== confirmPassword) {
        setError('Konfirmasi password tidak cocok.');
        return;
      }
      
      const result = registerUser({ username, password });
      if (result.success) {
        setSuccessMsg("Akun berhasil dibuat! Silakan login.");
        setIsRegister(false);
        setPassword('');
        setConfirmPassword('');
      } else {
        setError(result.message);
      }
    } else {
      // Login Logic
      const result = loginUser({ username, password });
      if (result.success) {
        onLoginSuccess(username);
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="fixed -top-[20%] -left-[10%] w-[50%] h-[50%] bg-purple-500/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/30 shadow-2xl p-8 md:p-12 relative overflow-hidden transition-all duration-500">
        
        <div className="relative z-10 text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-slate-700 to-slate-900 text-white shadow-lg mb-4">
            <Lock size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">MyUang</h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            {isRegister ? "Buat Akun Baru" : "Safe Your Money & Wishlist Tracker"}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-700 dark:text-red-200 text-xs font-medium text-center animate-pulse">
            {error}
          </div>
        )}
        
        {successMsg && (
          <div className="mb-6 p-3 rounded-xl bg-green-500/20 border border-green-500/30 text-green-700 dark:text-green-200 text-xs font-medium text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
              <UserIcon size={18} />
            </div>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-white/40 dark:bg-black/20 border border-white/30 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all placeholder-slate-500/50 text-sm"
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
              <Lock size={18} />
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-white/40 dark:bg-black/20 border border-white/30 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all placeholder-slate-500/50 text-sm"
            />
          </div>

          {isRegister && (
            <div className="relative animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Konfirmasi Password"
                className="w-full pl-12 pr-5 py-3.5 rounded-2xl bg-white/40 dark:bg-black/20 border border-white/30 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-white/20 transition-all placeholder-slate-500/50 text-sm"
              />
            </div>
          )}

          <button 
            type="submit" 
            className="w-full py-4 mt-4 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
          >
            {isRegister ? 'Daftar Sekarang' : 'Masuk Sekarang'}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center relative z-10">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}
          </p>
          <button 
            onClick={toggleMode}
            className="flex items-center justify-center gap-2 mx-auto px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 hover:bg-white/20 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
          >
            {isRegister ? <LogIn size={14} /> : <UserPlus size={14} />}
            {isRegister ? "Login disini" : "Registrasi akun baru"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
