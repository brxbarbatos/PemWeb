import React from 'react';
import { WishlistItem } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from 'recharts';

interface HistoryProps {
  wishlist: WishlistItem[];
}

const History: React.FC<HistoryProps> = ({ wishlist }) => {
  
  // Aggregate data by month
  const dataMap: Record<string, { month: string, income: number, expense: number, items: string[] }> = {};

  wishlist.forEach(item => {
    const date = new Date(item.createdAt);
    if(isNaN(date.getTime())) return;
    
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const monthLabel = date.toLocaleDateString("id-ID", { month: 'long', year: 'numeric' });

    if (!dataMap[key]) {
      dataMap[key] = { month: monthLabel, income: 0, expense: 0, items: [] };
    }

    // Income accumulates based on the plan
    dataMap[key].income += item.monthlyIncome;

    // Expense only counts if purchased
    if (item.purchased) {
      dataMap[key].expense += item.price;
    }
    
    dataMap[key].items.push(item.name);
  });

  const chartData = Object.keys(dataMap).sort().map(k => dataMap[k]);

  // Custom tooltip for chart
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur p-3 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xl text-xs">
          <p className="font-bold mb-1">{label}</p>
          <p className="text-emerald-600">Income Plan: Rp {payload[0].value.toLocaleString('id-ID')}</p>
          <p className="text-rose-500">Real Expense: Rp {payload[1].value.toLocaleString('id-ID')}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-3xl p-6 border border-white/20 dark:border-white/10 shadow-lg">
        <h2 className="text-xl font-bold mb-2">Riwayat Tabungan</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
          Grafik di bawah membandingkan total Income yang Anda rencanakan vs Pengeluaran (barang terbeli).
        </p>

        <div className="h-[300px] w-full">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                <XAxis 
                  dataKey="month" 
                  tick={{fill: 'currentColor', fontSize: 10}} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <YAxis 
                  hide={true} 
                  tick={{fill: 'currentColor'}} 
                />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.1)'}} />
                <Legend />
                <Bar dataKey="income" name="Planned Income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                <Bar dataKey="expense" name="Actual Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 italic">
              Belum ada data visual.
            </div>
          )}
        </div>
      </div>

      <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-3xl p-6 border border-white/20 dark:border-white/10 shadow-lg">
        <h3 className="font-bold mb-4">Detail Rekap Bulanan</h3>
        <ul className="space-y-3">
          {chartData.length === 0 && <li className="text-slate-500 text-sm">Belum ada riwayat.</li>}
          {chartData.map((d, idx) => (
            <li key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 text-sm">
              <span className="font-semibold text-slate-700 dark:text-slate-200">{d.month}</span>
              <div className="flex flex-col sm:text-right gap-1 mt-2 sm:mt-0">
                <span className="text-emerald-600 dark:text-emerald-400">In: Rp {d.income.toLocaleString('id-ID')}</span>
                <span className="text-rose-500 dark:text-rose-400">Out: Rp {d.expense.toLocaleString('id-ID')}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default History;