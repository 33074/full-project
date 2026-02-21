import React, { useState, useEffect } from 'react';
import { Plus, Search, Loader2, AlertTriangle } from "lucide-react";
import api from "../api/axios";
import IngredientTable from "../components/inventory/IngredientTable";
import IngredientForm from "../components/inventory/IngredientForm";

export default function Inventory() {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [search, setSearch] = useState("");

  const fetchIngredients = async () => {
    try {
      const res = await api.get('/inventory');
      setIngredients(res.data);
    } catch (err) { console.error("Fetch failed", err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchIngredients(); }, []);

  const handleSave = async (formData) => {
    try {
      if (editingItem) {
        await api.put(`/inventory/${editingItem.id}`, formData);
      } else {
        await api.post('/inventory', formData);
      }
      fetchIngredients();
      setShowForm(false);
    } catch (err) { alert("Error saving ingredient"); }
  };

  const lowStockCount = ingredients.filter(i => (i.current_stock || 0) <= (i.minimum_stock || 0)).length;

  return (
    <div className="p-8 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Inventory</h1>
          <p className="text-slate-400 font-medium">Manage kitchen supplies and stock</p>
        </div>
        <div className="flex gap-4">
          {lowStockCount > 0 && (
            <div className="bg-rose-50 text-rose-500 px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-sm">
              <AlertTriangle size={18} /> {lowStockCount} Low Stock
            </div>
          )}
          <button 
            onClick={() => { setEditingItem(null); setShowForm(true); }}
            className="bg-[#10b981] text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} /> Add Ingredient
          </button>
        </div>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
        <input
          placeholder="Search ingredients..."
          className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl outline-none"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex justify-center p-20"><Loader2 className="animate-spin text-emerald-500" size={48} /></div>
      ) : (
        <IngredientTable 
          ingredients={ingredients.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))}
          onEdit={(i) => { setEditingItem(i); setShowForm(true); }}
          onDelete={async (i) => {
            if(confirm("Delete?")) {
              await api.delete(`/inventory/${i.id}`);
              fetchIngredients();
            }
          }}
        />
      )}

      {showForm && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
           <div className="bg-white rounded-[40px] p-10 w-full max-w-xl">
             <IngredientForm 
               ingredient={editingItem} 
               onCancel={() => setShowForm(false)} 
               onSave={handleSave} 
             />
           </div>
        </div>
      )}
    </div>
  );
}
