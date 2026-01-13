import React from 'react';
import { WishlistItem } from '../types';
import { Trash2, CheckCircle, ExternalLink, Circle, Sparkles, Image as ImageIcon } from 'lucide-react';

interface ProductCardProps {
  item: WishlistItem;
  onTogglePurchased?: (id: number, status: boolean) => void;
  onDelete?: (id: number) => void;
  onAddRecommendation?: (item: WishlistItem) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  item, 
  onTogglePurchased, 
  onDelete, 
  onAddRecommendation 
}) => {
  
  const monthsToSave = Math.ceil(item.price / (item.monthlyIncome || 1));
  const now = new Date();
  const finishDate = new Date(now.getFullYear(), now.getMonth() + monthsToSave, now.getDate());
  const finishStr = finishDate.toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if(item.link) window.open(item.link, '_blank');
  };

  const isAi = item.isAiRecommendation;

  return (
    <article 
      className={`
        relative flex flex-col gap-3 p-3 rounded-2xl border min-w-[240px] max-w-[240px] snap-start
        transition-all duration-300 backdrop-blur-md shadow-xl group
        ${item.purchased 
          ? 'bg-green-500/10 border-green-500/30 opacity-80' 
          : isAi 
            ? 'bg-purple-500/10 border-purple-500/30 hover:bg-purple-500/20' 
            : 'bg-white/10 dark:bg-black/20 border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-black/30'
        }
      `}
    >
      {/* Top Actions */}
      <div className="flex justify-between items-start z-10">
        {!isAi && onDelete && (
          <button 
            onClick={() => onDelete(item.id)}
            className="p-1.5 rounded-full bg-red-500/80 text-white hover:bg-red-600 transition-colors shadow-sm"
            title="Hapus item"
          >
            <Trash2 size={12} />
          </button>
        )}
        
        {isAi && (
          <div className="px-2 py-0.5 rounded-full bg-purple-500 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm ml-auto">
            <Sparkles size={10} /> AI Pick
          </div>
        )}
        
        {!isAi && (
           <div className={`
             flex items-center justify-center w-6 h-6 rounded-full border shadow-sm ml-auto
             ${item.purchased ? 'bg-green-500 text-white border-green-400' : 'bg-white/20 text-gray-500 border-white/30'}
           `}>
             {item.purchased ? <CheckCircle size={14} /> : <Circle size={14} />}
           </div>
        )}
      </div>

      {/* Image Area */}
      <div 
        onClick={handleLinkClick}
        className="relative w-full h-36 rounded-xl overflow-hidden cursor-pointer group-hover:scale-[1.02] transition-transform bg-gradient-to-br from-slate-200/20 to-slate-500/20 flex items-center justify-center text-slate-500"
      >
        {item.imageData ? (
          <img src={item.imageData} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-xs opacity-70">
            <ImageIcon size={24} />
            <span>{isAi ? "Rekomendasi AI" : "No Image"}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1">
        <h3 
          className="font-bold text-sm truncate px-3 py-1.5 rounded-full bg-white/40 dark:bg-black/40 text-center shadow-sm cursor-pointer hover:underline"
          onClick={handleLinkClick}
        >
          {item.name}
        </h3>
        
        <div className="text-xs space-y-1 mt-1 text-slate-600 dark:text-slate-300">
           <div className="flex justify-between">
             <span>Harga:</span>
             <span className="font-semibold">Rp {item.price.toLocaleString('id-ID')}</span>
           </div>
           {!isAi && (
             <>
                <div className="flex justify-between">
                    <span>Income/bln:</span>
                    <span>Rp {item.monthlyIncome.toLocaleString('id-ID')}</span>
                </div>
                <div className="pt-2 border-t border-dashed border-white/20 mt-1">
                    <p className="opacity-80">Estimasi: {monthsToSave} bulan</p>
                    <p className="opacity-80">Selesai: {finishStr}</p>
                </div>
             </>
           )}
           {isAi && item.description && (
             <p className="italic opacity-80 mt-1 line-clamp-2 leading-tight">"{item.description}"</p>
           )}
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-auto pt-2">
        {isAi ? (
           <button 
             onClick={() => onAddRecommendation && onAddRecommendation(item)}
             className="w-full py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white text-xs font-bold shadow-lg hover:shadow-purple-500/40 transition-all flex items-center justify-center gap-2"
           >
             <Sparkles size={14} /> Add to Wishlist
           </button>
        ) : (
          <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 dark:text-slate-400 select-none bg-white/10 dark:bg-black/10 p-2 rounded-lg hover:bg-white/20 transition-colors">
            <input 
              type="checkbox" 
              checked={item.purchased} 
              onChange={(e) => onTogglePurchased && onTogglePurchased(item.id, e.target.checked)}
              className="w-4 h-4 rounded text-green-600 focus:ring-green-500"
            />
            <span>Sudah terbeli</span>
          </label>
        )}
      </div>
    </article>
  );
};

export default ProductCard;