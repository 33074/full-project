import React, { useState } from 'react';
import { X, Save, Loader2 } from 'lucide-react';

export default function IngredientForm({ ingredient, onSave, onCancel, isLoading }) {
  const [formData, setFormData] = useState(ingredient || {
    name: "", category: "produce", unit: "lbs", current_stock: 0,
    minimum_stock: 5, cost_per_unit: 0, is_allergen: false
  });

  return (
    <div className="bg-white w-full max-w-xl rounded-[40px] shadow-2xl p-10 animate-in zoom-in-95 overflow-y-auto max-h-[90vh]">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-slate-800">{ingredient ? "Edit" : "Add New"} Ingredient</h2>
        <button onClick={onCancel} className="p-2 hover:bg-slate-100 rounded-full"><X /></button>
      </div>

      <form className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Ingredient Name *</label>
          <input className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
            <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
              <option value="produce">Produce</option><option value="dairy">Dairy</option><option value="meat">Meat</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Unit</label>
            <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold" value={formData.unit} onChange={(e) => setFormData({ ...formData, unit: e.target.value })}>
              <option value="lbs">lbs</option><option value="kg">kg</option><option value="dozen">dozen</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Current Stock</label>
            <input type="number" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none" value={formData.current_stock} onChange={(e) => setFormData({ ...formData, current_stock: e.target.value })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Min Stock Level</label>
            <input type="number" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none" value={formData.minimum_stock} onChange={(e) => setFormData({ ...formData, minimum_stock: e.target.value })} />
          </div>
        </div>

        <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
          <input type="checkbox" className="h-5 w-5 rounded border-slate-300 text-emerald-500" checked={formData.is_allergen} onChange={(e) => setFormData({ ...formData, is_allergen: e.target.checked })} />
          <span className="text-sm font-bold text-slate-600">This is an allergen</span>
        </div>

        <div className="flex gap-3 justify-end pt-4">
          <button type="button" onClick={onCancel} className="px-8 py-4 rounded-2xl font-bold text-slate-400 hover:bg-slate-50 transition-all">Cancel</button>
          <button type="button" onClick={() => onSave(formData)} className="bg-[#10b981] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-emerald-100">
            <Save size={20}/> {ingredient ? "Update" : "Add"} Ingredient
          </button>
        </div>
      </form>
    </div>
  );
}
