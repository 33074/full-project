import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Loader2, Sparkles, AlertTriangle, CheckCircle2, Circle } from 'lucide-react';
import api from '../api/axios';

const ShoppingList = () => {
  const [ingredients, setIngredients] = useState([]);
  const [shoppingLists, setShoppingLists] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const [ingRes, listRes] = await Promise.all([
        api.get('/inventory'),
        api.get('/shopping-lists')
      ]);
      setIngredients(ingRes.data);
      setShoppingLists(listRes.data);
    } catch (err) {
      console.error("Error fetching data", err);
    } finally {
      setIsLoading(false);
    }
  };

  const generateShoppingList = async () => {
    setIsGenerating(true);
    // Logic from base44: Filter items where stock is low
    const lowStockItems = ingredients.filter(i => (i.current_stock || 0) <= (i.minimum_stock || 0));

    if (lowStockItems.length === 0) {
      alert("All items are well-stocked!");
      setIsGenerating(false);
      return;
    }

    const items = lowStockItems.map(ing => ({
      ingredient_id: ing.id,
      name: ing.name,
      quantity_to_order: (ing.minimum_stock * 1.5) - (ing.current_stock || 0),
      unit: ing.unit,
      estimated_cost: ((ing.minimum_stock * 1.5) - (ing.current_stock || 0)) * (ing.price || 0),
      is_purchased: false
    }));

    const totalCost = items.reduce((sum, item) => sum + item.estimated_cost, 0);

    const newList = {
      name: `Restock List - ${new Date().toLocaleDateString()}`,
      items: JSON.stringify(items),
      total_cost: totalCost,
      status: 'pending'
    };

    try {
      await api.post('/shopping-lists', newList);
      fetchInitialData();
    } catch (err) {
      alert("Failed to create list");
    } finally {
      setIsGenerating(false);
    }
  };

  const togglePurchased = async (list, itemIndex) => {
    const items = typeof list.items === 'string' ? JSON.parse(list.items) : list.items;
    items[itemIndex].is_purchased = !items[itemIndex].is_purchased;
    
    try {
      await api.put(`/shopping-lists/${list.id}`, { ...list, items: JSON.stringify(items) });
      fetchInitialData();
    } catch (err) {
      console.error(err);
    }
  };

  const lowStockCount = ingredients.filter(i => (i.current_stock || 0) <= (i.minimum_stock || 0)).length;

  return (
    <div className="p-8 font-sans bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Shopping Lists</h1>
          <p className="text-slate-500 font-medium">Auto-generated from low inventory</p>
        </div>
        <div className="flex gap-4">
          {lowStockCount > 0 && (
            <div className="bg-red-50 text-red-600 px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-sm border border-red-100">
              <AlertTriangle size={18} /> {lowStockCount} items low
            </div>
          )}
          <button 
            onClick={generateShoppingList}
            disabled={isGenerating || lowStockCount === 0}
            className="bg-[#10b981] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-emerald-100 hover:scale-105 transition-all disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
            Generate List
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-20"><Loader2 className="animate-spin text-emerald-500" size={48} /></div>
      ) : shoppingLists.length > 0 ? (
        <div className="space-y-6">
          {shoppingLists.map(list => (
            <div key={list.id} className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-slate-800">{list.name}</h3>
                <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  Total: ${Number(list.total_cost).toFixed(2)}
                </span>
              </div>
              <div className="space-y-3">
                {(typeof list.items === 'string' ? JSON.parse(list.items) : list.items).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                    <div className="flex items-center gap-4">
                      <button onClick={() => togglePurchased(list, idx)}>
                        {item.is_purchased ? <CheckCircle2 className="text-emerald-500" /> : <Circle className="text-slate-300" />}
                      </button>
                      <span className={`font-bold ${item.is_purchased ? 'line-through text-slate-300' : 'text-slate-700'}`}>
                        {item.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-slate-400 uppercase tracking-tighter">
                        Order: {Number(item.quantity_to_order).toFixed(1)} {item.unit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-[48px] border border-dashed border-slate-200 p-20 text-center">
          <ShoppingCart size={64} className="mx-auto text-slate-200 mb-4" />
          <h2 className="text-xl font-bold text-slate-400">No shopping lists generated</h2>
        </div>
      )}
    </div>
  );
};
export default ShoppingList;
