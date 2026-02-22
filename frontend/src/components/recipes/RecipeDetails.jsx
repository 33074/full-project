import React from "react";
import { X, Clock, Users, Flame, ShieldAlert, BookOpen } from "lucide-react";
import { Badge } from "../ui/badge";

export default function RecipeDetails({ recipe, onClose }) {
  if (!recipe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="bg-white rounded-[40px] w-full max-w-4xl max-h-[95vh] overflow-y-auto shadow-2xl relative">
        <button onClick={onClose} className="absolute right-8 top-8 p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-all z-20"><X /></button>
        
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-[400px] md:h-auto bg-slate-100 relative">
            {recipe.image_url ? <img src={recipe.image_url} alt={recipe.name} className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-slate-300 font-black text-6xl">RECIPE</div>}
          </div>

          <div className="p-10 space-y-8">
            <div className="space-y-2">
              <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none px-4 py-1 rounded-full uppercase text-[10px] font-black tracking-widest">{recipe.meal_type}</Badge>
              <h2 className="text-4xl font-black text-slate-900">{recipe.name}</h2>
              <p className="text-slate-500 font-medium italic">{recipe.description}</p>
            </div>

            <div className="grid grid-cols-4 gap-4 py-6 border-y border-slate-100">
              <div className="text-center space-y-1">
                <Clock className="mx-auto text-emerald-500 h-5 w-5" /><p className="text-[10px] font-bold text-slate-400 uppercase">Prep</p><p className="font-black text-slate-900">{recipe.prep_time}m</p>
              </div>
              <div className="text-center space-y-1">
                <Users className="mx-auto text-blue-500 h-5 w-5" /><p className="text-[10px] font-bold text-slate-400 uppercase">Serves</p><p className="font-black text-slate-900">{recipe.servings}</p>
              </div>
              <div className="text-center space-y-1">
                <Flame className="mx-auto text-orange-500 h-5 w-5" /><p className="text-[10px] font-bold text-slate-400 uppercase">Cal</p><p className="font-black text-slate-900">{recipe.calories}</p>
              </div>
              <div className="text-center space-y-1">
                <ShieldAlert className="mx-auto text-rose-500 h-5 w-5" /><p className="text-[10px] font-bold text-slate-400 uppercase">Sodium</p><p className="font-black text-slate-900">{recipe.sodium}mg</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-black flex items-center gap-2"><BookOpen className="text-emerald-500"/> Ingredients</h3>
              <ul className="space-y-3">
                {recipe.ingredients?.map((ing, i) => (
                  <li key={i} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                    <span className="font-bold text-slate-700">{ing.name}</span>
                    <span className="text-slate-400 text-sm font-black">{ing.qty} {ing.unit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-black">Cooking Instructions</h3>
              <div className="space-y-4 text-slate-600 leading-relaxed font-medium">
                {recipe.instructions}
              </div>
            </div>

            <div className="pt-8 space-y-6 border-t">
              <div className="space-y-2">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Contains Allergens</p>
                <div className="flex flex-wrap gap-2">
                  {recipe.allergens?.map(a => <Badge key={a} variant="destructive" className="rounded-xl px-4">{a}</Badge>)}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Suitable Textures</p>
                <Badge className="bg-blue-600 px-6 py-2 rounded-xl text-white">{recipe.texture}</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
