import React, { useEffect, useState } from 'react';
import { WishlistItem } from '../types';
import ProductCard from '../components/ProductCard';
import { getRecommendations } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

interface DashboardProps {
  wishlist: WishlistItem[];
  setWishlist: React.Dispatch<React.SetStateAction<WishlistItem[]>>;
}

const Dashboard: React.FC<DashboardProps> = ({ wishlist, setWishlist }) => {
  const [recommendations, setRecommendations] = useState<WishlistItem[]>([]);
  const [loadingAi, setLoadingAi] = useState(false);

  // Toggle purchased status
  const togglePurchased = (id: number, status: boolean) => {
    const updated = wishlist.map(item => 
      item.id === id ? { ...item, purchased: status } : item
    );
    setWishlist(updated);
  };

  // Delete item
  const deleteItem = (id: number) => {
    if (window.confirm("Hapus item ini dari wishlist?")) {
      setWishlist(prev => prev.filter(i => i.id !== id));
    }
  };

  // Move recommendation to wishlist
  const addRecommendation = (item: WishlistItem) => {
    // Remove isAi flag and fix ID
    const newItem = {
      ...item,
      id: Date.now(),
      isAiRecommendation: false,
      monthlyIncome: wishlist.length > 0 ? wishlist[0].monthlyIncome : item.monthlyIncome // Inherit income plan
    };
    setWishlist(prev => [...prev, newItem]);
    // Remove from suggestions
    setRecommendations(prev => prev.filter(r => r.name !== item.name));
  };

  // Fetch AI recommendations
  useEffect(() => {
    const fetchAi = async () => {
      if (wishlist.length > 0 && recommendations.length === 0) {
        setLoadingAi(true);
        const aiItems = await getRecommendations(wishlist.slice(-3)); // Send last 3 items for context
        setRecommendations(aiItems);
        setLoadingAi(false);
      }
    };
    
    // Simple debounce/check to prevent spamming API on every render if wishlist changes rapidly
    const timeout = setTimeout(fetchAi, 1000);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wishlist.length]); // Only re-trigger if count changes substantially

  return (
    <div className="flex flex-col gap-8 pb-10">
      
      {/* Wishlist Section */}
      <section className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-3xl p-6 border border-white/20 dark:border-white/10 shadow-lg">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <span>💖</span> Riwayat Produk Idaman
        </h2>
        
        {wishlist.length === 0 ? (
          <div className="text-center py-10 text-slate-500 dark:text-slate-400 italic">
            Belum ada wishlist. Mulai dengan menu "Insert Your Money".
          </div>
        ) : (
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x scrollbar-thin">
            {wishlist.map(item => (
              <ProductCard 
                key={item.id} 
                item={item} 
                onTogglePurchased={togglePurchased}
                onDelete={deleteItem}
              />
            ))}
          </div>
        )}
      </section>

      {/* AI Recommendation Section */}
      <section className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 backdrop-blur-md rounded-3xl p-6 border border-purple-500/20 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
          <Sparkles size={100} />
        </div>

        <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-700 dark:text-purple-300">
          <Sparkles className="animate-pulse" /> Rekomendasi AI Bulan Ini
        </h2>

        {loadingAi ? (
          <div className="flex flex-col items-center justify-center py-12 text-purple-600 dark:text-purple-300 gap-3">
            <Loader2 className="animate-spin" size={32} />
            <p className="text-sm font-medium animate-pulse">Sedang mencari rekomendasi terbaik...</p>
          </div>
        ) : recommendations.length === 0 ? (
           <div className="text-center py-10 text-slate-500 dark:text-slate-400 italic">
             {wishlist.length === 0 
               ? "Tambahkan wishlist terlebih dahulu agar AI bisa memberikan saran." 
               : "Tidak ada rekomendasi saat ini."}
           </div>
        ) : (
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x scrollbar-thin">
            {recommendations.map(item => (
              <ProductCard 
                key={item.id} 
                item={item} 
                onAddRecommendation={addRecommendation}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;