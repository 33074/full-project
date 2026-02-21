import React from 'react';
import { Edit, Trash2, AlertTriangle, Package } from "lucide-react";

const categoryColors = {
  produce: "bg-emerald-50 text-emerald-600",
  dairy: "bg-blue-50 text-blue-600",
  meat: "bg-rose-50 text-rose-600",
  seafood: "bg-cyan-50 text-cyan-600",
  grains: "bg-amber-50 text-amber-600",
};

export default function IngredientTable({ ingredients, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50/50 border-b border-slate-50">
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Ingredient</th>
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Stock</th>
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Min Level</th>
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cost/Unit</th>
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
            <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {ingredients.map(i => {
            const isLow = (i.current_stock || 0) <= (i.minimum_stock || 0);
            return (
              <tr key={i.id} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300">
                       <Package size={20} />
                    </div>
                    <span className="font-bold text-slate-700">{i.name}</span>
                  </div>
                </td>
                <td className="p-6">
                  <span className={`${categoryColors[i.category] || 'bg-slate-100'} px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest`}>
                    {i.category}
                  </span>
                </td>
                <td className="p-6">
                  <span className={`font-black ${isLow ? 'text-rose-500' : 'text-slate-700'}`}>
                    {i.current_stock} {i.unit}
                  </span>
                </td>
                <td className="p-6 font-bold text-slate-400">{i.minimum_stock} {i.unit}</td>
                <td className="p-6 font-black text-slate-700">${Number(i.cost_per_unit || 0).toFixed(2)}</td>
                <td className="p-6">
                   {isLow ? (
                     <div className="bg-rose-50 text-rose-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase flex items-center gap-1.5 w-fit">
                       <AlertTriangle size={12} /> Low Stock
                     </div>
                   ) : (
                     <div className="bg-emerald-50 text-emerald-500 px-4 py-1.5 rounded-full text-[10px] font-black uppercase w-fit">In Stock</div>
                   )}
                </td>
                <td className="p-6">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onEdit(i)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"><Edit size={18}/></button>
                    <button className="p-2 hover:bg-rose-50 rounded-xl text-rose-300 transition-colors"><Trash2 size={18}/></button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
