import React, { useState } from 'react';
import { WishlistItem } from '../types';
import { Upload, PlusCircle } from 'lucide-react';

interface InsertProps {
  setWishlist: React.Dispatch<React.SetStateAction<WishlistItem[]>>;
}

const Insert: React.FC<InsertProps> = ({ setWishlist }) => {
  const [formData, setFormData] = useState({
    name: '',
    link: '',
    price: '',
    monthlyIncome: '',
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [msg, setMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    const price = Number(formData.price);
    const income = Number(formData.monthlyIncome);

    if (!formData.name || price <= 0 || income <= 0) {
      setMsg({ type: 'error', text: 'Pastikan data nama, harga, dan income valid.' });
      return;
    }

    const saveItem = (imageData: string | null) => {
      const newItem: WishlistItem = {
        id: Date.now(),
        name: formData.name,
        link: formData.link,
        price: price,
        monthlyIncome: income,
        createdAt: new Date().toISOString(),
        purchased: false,
        imageData: imageData
      };

      setWishlist(prev => [...prev, newItem]);
      setMsg({ type: 'success', text: 'Wishlist berhasil disimpan!' });
      
      // Reset form
      setFormData({ name: '', link: '', price: '', monthlyIncome: '' });
      setImageFile(null);
    };

    if (imageFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        saveItem(reader.result as string);
      };
      reader.readAsDataURL(imageFile);
    } else {
      saveItem(null);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-3xl p-8 border border-white/20 dark:border-white/10 shadow-lg">
        <h2 className="text-2xl font-bold mb-2">Insert Your Money</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6 text-sm">
          Tambahkan produk wishlist dan nominal pemasukan bulananmu untuk memulai tracking.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Nama Produk</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Contoh: Headset Gaming"
              className="w-full px-4 py-3 rounded-full bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 placeholder-slate-500/50"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Link Barang</label>
            <input
              type="url"
              name="link"
              value={formData.link}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full px-4 py-3 rounded-full bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 placeholder-slate-500/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium ml-1">Harga (Rp)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="500000"
                min="0"
                className="w-full px-4 py-3 rounded-full bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 placeholder-slate-500/50"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium ml-1">Income/bln (Rp)</label>
              <input
                type="number"
                name="monthlyIncome"
                value={formData.monthlyIncome}
                onChange={handleChange}
                placeholder="1000000"
                min="0"
                className="w-full px-4 py-3 rounded-full bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-slate-400 placeholder-slate-500/50"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium ml-1">Gambar Produk</label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="w-full px-4 py-3 rounded-2xl bg-white/30 dark:bg-black/30 border border-dashed border-white/40 dark:border-white/20 flex items-center justify-center gap-2 text-slate-500 hover:bg-white/40 transition-colors">
                <Upload size={18} />
                <span className="text-sm">{imageFile ? imageFile.name : "Klik untuk upload gambar"}</span>
              </div>
            </div>
          </div>

          {msg && (
            <div className={`text-sm px-4 py-2 rounded-full border ${msg.type === 'success' ? 'bg-green-500/20 border-green-500/50 text-green-700 dark:text-green-300' : 'bg-red-500/20 border-red-500/50 text-red-700 dark:text-red-300'}`}>
              {msg.text}
            </div>
          )}

          <button 
            type="submit" 
            className="mt-2 w-full py-3 rounded-full bg-gradient-to-r from-slate-800 to-slate-900 dark:from-slate-200 dark:to-slate-300 text-white dark:text-slate-900 font-bold shadow-lg hover:transform hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle size={20} /> Simpan ke Wishlist
          </button>
        </form>
      </div>
    </div>
  );
};

export default Insert;