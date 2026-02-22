import React, { useState, useEffect } from 'react';
import { Plus, Edit3, Trash2, Clock, Users, Flame, Utensils } from 'lucide-react';
import api from '../api/axios';
import AddRecipeModal from '../components/recipes/AddRecipeModal';
import RecipeDetails from '../components/recipes/RecipeDetails';

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeToEdit, setRecipeToEdit] = useState(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => { fetchRecipes(); }, []);

  const fetchRecipes = async () => {
    try { 
      const res = await api.get('/recipes');
      const formattedData = res.data.map(recipe => ({
        ...recipe,
        dietary_tags: typeof recipe.dietary_tags === 'string' ? JSON.parse(recipe.dietary_tags || '[]') : (recipe.dietary_tags || []),
        allergens: typeof recipe.allergens === 'string' ? JSON.parse(recipe.allergens || '[]') : (recipe.allergens || []),
        ingredients: typeof recipe.ingredients === 'string' ? JSON.parse(recipe.ingredients || '[]') : (recipe.ingredients || []),
        textures: typeof recipe.textures === 'string' ? JSON.parse(recipe.textures || '[]') : (recipe.textures || [])
      }));
      setRecipes(formattedData); 
    } catch (err) { 
      console.error("Fetch Error:", err); 
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if(window.confirm("Delete this recipe?")) {
      try {
        await api.delete(`/recipes/${id}`);
        fetchRecipes();
      } catch (err) {
        alert("Failed to delete recipe");
      }
    }
  };

 const handleEdit = (e, recipe) => {
  e.stopPropagation();
  
  // Create a sanitized object where every possible null is an empty string
  const sanitizedRecipe = {
    ...recipe,
    name: recipe.name || "",
    cuisine: recipe.cuisine || "",
    description: recipe.description || "",
    instructions: recipe.instructions || "",
    image_url: recipe.image_url || "",
    texture: recipe.texture || "Regular",
    servings: recipe.servings || 10,
    calories: recipe.calories || 0,
    sodium: recipe.sodium || 0,
    prep_time: recipe.prep_time || 15,
    cook_time: recipe.cook_time || 30
  };
  
  setRecipeToEdit(sanitizedRecipe);
  setShowAddModal(true);
};
  const filteredRecipes = filter === 'All' 
    ? recipes 
    : recipes.filter(r => r.meal_type === filter);

  return (
    <div className="p-8 font-sans bg-slate-50/30 min-h-screen">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Recipes</h1>
          <p className="text-slate-400 font-medium mt-1">Manage your recipe database</p>
        </div>
        <button 
          onClick={() => { setRecipeToEdit(null); setShowAddModal(true); }} 
          className="bg-[#10b981] text-white px-8 py-4 rounded-[20px] font-bold flex items-center gap-2 shadow-lg shadow-emerald-100/50 hover:bg-emerald-600 transition-all"
        >
          <Plus size={20} strokeWidth={3} /> Add Recipe
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        {['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${filter === f ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRecipes.map(r => (
          <div 
            key={r.id} 
            onClick={() => setSelectedRecipe(r)}
            className="group cursor-pointer bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500"
          >
            <div className="h-64 bg-slate-50 flex items-center justify-center relative overflow-hidden">
              {r.image_url ? (
                <img src={r.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={r.name} />
              ) : (
                <Utensils size={56} className="text-slate-200" />
              )}
              <span className="absolute top-6 right-6 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black px-4 py-2 rounded-full uppercase tracking-widest shadow-sm">
                {r.meal_type}
              </span>
            </div>
            
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="font-black text-slate-800 text-2xl mb-2 group-hover:text-emerald-500 transition-colors">{r.name}</h3>
              <p className="text-slate-400 text-sm mb-6 line-clamp-2 leading-relaxed font-medium">
                {r.description || 'Nutritious chef-prepared meal.'}
              </p>
              
              <div className="flex items-center justify-between mb-8 border-t border-slate-50 pt-6">
                <div className="flex flex-col items-center gap-1">
                  <Clock size={16} className="text-slate-300" />
                  <span className="text-slate-400 font-bold text-[10px] uppercase">{r.cook_time} MIN</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Users size={16} className="text-slate-300" />
                  <span className="text-slate-400 font-bold text-[10px] uppercase">{r.servings} SERV</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Flame size={16} className="text-slate-300" />
                  <span className="text-slate-400 font-bold text-[10px] uppercase">{r.calories} CAL</span>
                </div>
              </div>

              <div className="flex gap-3 mt-auto">
                <button 
                  onClick={(e) => handleEdit(e, r)}
                  className="flex-1 flex justify-center items-center gap-2 bg-slate-50 py-4 rounded-2xl text-slate-700 font-bold text-sm hover:bg-slate-100 transition-all"
                >
                  <Edit3 size={18} /> Edit
                </button>
                <button 
                  onClick={(e) => handleDelete(e, r.id)}
                  className="w-16 flex justify-center items-center bg-rose-50 py-4 rounded-2xl text-rose-500 hover:bg-rose-100 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AddRecipeModal 
        isOpen={showAddModal} 
        onClose={() => { setShowAddModal(false); setRecipeToEdit(null); }} 
        onAdd={fetchRecipes}
        initialData={recipeToEdit} 
      />

      {selectedRecipe && (
        <RecipeDetails 
          recipe={selectedRecipe} 
          onClose={() => setSelectedRecipe(null)} 
        />
      )}
    </div>
  );
};

export default Recipes;
