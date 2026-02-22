import React, { useState, useEffect } from "react";
import { X, Upload, Plus, Trash2, Save, Loader2, BookOpen, Clock } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import api from "../../api/axios";

const CLOUD_NAME = "dqtrej6r9";
const UPLOAD_PRESET = "xysyhu7h";

export default function AddRecipeModal({ isOpen, onClose, onAdd, initialData }) {
  const [formData, setFormData] = useState({
    name: "", meal_type: "Lunch", category: "Entrée", cuisine: "", servings: "10",
    description: "", prep_time: "15", cook_time: "30", calories: "0", sodium: "0",
    instructions: "", texture: "Regular", image_url: ""
  });

  const [ingredients, setIngredients] = useState([{ name: "", qty: "", unit: "cups" }]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedAllergens, setSelectedAllergens] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [file, setFile] = useState(null);

  const tags = ["Vegetarian", "Vegan", "Gluten-Free", "Dairy-Free", "Low-Sodium", "Diabetic-Friendly", "Heart-Healthy", "Kosher", "Halal"];
  const allergensList = ["Peanuts", "Tree Nuts", "Milk", "Eggs", "Wheat", "Soy", "Fish", "Shellfish", "Sesame"];
  const textures = ["Regular", "Soft", "Minced", "Pureed", "Liquid"];

  useEffect(() => {
    if (initialData && isOpen) {
      setFormData({
        name: initialData.name || "",
        meal_type: initialData.meal_type || "Lunch",
        category: initialData.category || "Entrée",
        cuisine: initialData.cuisine || "",
        servings: initialData.servings || "10",
        description: initialData.description || "",
        prep_time: initialData.prep_time || "15",
        cook_time: initialData.cook_time || "30",
        calories: initialData.calories || "0",
        sodium: initialData.sodium || "0",
        instructions: initialData.instructions || "",
        texture: initialData.texture || "Regular",
        image_url: initialData.image_url || ""
      });
      setIngredients(initialData.ingredients || [{ name: "", qty: "", unit: "cups" }]);
      setSelectedTags(initialData.dietary_tags || []);
      setSelectedAllergens(initialData.allergens || []);
    } else if (isOpen) {
      setFormData({
        name: "", meal_type: "Lunch", category: "Entrée", cuisine: "", servings: "10",
        description: "", prep_time: "15", cook_time: "30", calories: "0", sodium: "0",
        instructions: "", texture: "Regular", image_url: ""
      });
      setIngredients([{ name: "", qty: "", unit: "cups" }]);
      setSelectedTags([]);
      setSelectedAllergens([]);
      setFile(null);
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);
    let finalImageUrl = formData.image_url;

    if (file) {
      const cloudData = new FormData();
      cloudData.append('file', file);
      cloudData.append('upload_preset', UPLOAD_PRESET);
      try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, { method: 'POST', body: cloudData });
        const data = await res.json();
        finalImageUrl = data.secure_url;
      } catch (err) {
        alert("Image upload failed");
        setIsUploading(false);
        return;
      }
    }

    const payload = {
      ...formData,
      image_url: finalImageUrl,
      ingredients,
      dietary_tags: selectedTags,
      allergens: selectedAllergens
    };

    try {
      if (initialData?.id) {
        await api.put(`/recipes/${initialData.id}`, payload);
      } else {
        await api.post("/recipes", payload);
      }
      onAdd();
      onClose();
    } catch (err) {
      console.error("Save error:", err);
      alert("Error saving recipe");
    } finally {
      setIsUploading(false);
    }
  };

  const toggleItem = (item, list, setList) => {
    setList(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-[32px] w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white z-10 px-8 py-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-black text-slate-900">
            {initialData ? "Edit Recipe" : "Add New Recipe"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 space-y-2">
              <Label className="font-bold text-slate-700">Recipe Name *</Label>
              <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="rounded-xl h-12 bg-slate-50 border-none" />
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-slate-700">Meal Type</Label>
              <select value={formData.meal_type} onChange={e => setFormData({...formData, meal_type: e.target.value})} className="w-full h-12 rounded-xl border-none bg-slate-50 px-4 font-bold text-slate-700">
                <option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>Snack</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-slate-700">Cuisine</Label>
              <Input value={formData.cuisine} onChange={e => setFormData({...formData, cuisine: e.target.value})} placeholder="e.g., Italian" className="rounded-xl h-12 bg-slate-50 border-none" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="font-bold text-slate-700">Description</Label>
            <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="rounded-2xl min-h-[100px] bg-slate-50 border-none text-slate-900" />
          </div>

          <div className="space-y-2">
            <Label className="font-bold text-slate-700">Upload Photo</Label>
            <div className="border-2 border-dashed border-slate-200 rounded-[24px] p-10 text-center hover:border-emerald-400 cursor-pointer relative transition-all group bg-slate-50/50">
              <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={e => setFile(e.target.files[0])} />
              <div className="p-4 bg-white rounded-full shadow-sm w-fit mx-auto mb-3 group-hover:scale-110 transition-transform">
                <Upload className="text-emerald-500" />
              </div>
              <p className="text-xs font-bold text-slate-500 italic">
                {file ? file.name : (formData.image_url ? "Current image saved" : "Choose or drag recipe photo")}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <Label className="font-bold text-slate-700">Ingredients</Label>
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-3">
                <Input value={ing.name} onChange={e => { const newIng = [...ingredients]; newIng[idx].name = e.target.value; setIngredients(newIng); }} placeholder="Ingredient name" className="flex-grow rounded-xl h-12 bg-slate-50 border-none" />
                <Button type="button" variant="ghost" onClick={() => setIngredients(ingredients.filter((_, i) => i !== idx))} className="h-12 w-12 rounded-xl text-rose-500"><Trash2 size={20}/></Button>
              </div>
            ))}
            <Button type="button" variant="outline" className="w-full rounded-xl border-dashed py-6 border-2 border-slate-200" onClick={() => setIngredients([...ingredients, { name: "", qty: "", unit: "cups" }])}>
              <Plus className="mr-2 h-4 w-4" /> Add Ingredient
            </Button>
          </div>

          <div className="space-y-2">
            <Label className="font-bold text-slate-700 flex items-center gap-2"><BookOpen size={18} className="text-emerald-500"/> Cooking Instructions</Label>
            <Textarea value={formData.instructions} onChange={e => setFormData({...formData, instructions: e.target.value})} className="rounded-2xl min-h-[150px] bg-slate-50 border-none text-slate-900" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1"><Clock size={12}/> Prep (min)</Label>
              <Input type="number" value={formData.prep_time} onChange={e => setFormData({...formData, prep_time: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none" />
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-xs uppercase text-slate-400 flex items-center gap-1"><Clock size={12}/> Cook (min)</Label>
              <Input type="number" value={formData.cook_time} onChange={e => setFormData({...formData, cook_time: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none" />
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-xs uppercase text-slate-400">Calories</Label>
              <Input type="number" value={formData.calories} onChange={e => setFormData({...formData, calories: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none" />
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-xs uppercase text-slate-400">Sodium (mg)</Label>
              <Input type="number" value={formData.sodium} onChange={e => setFormData({...formData, sodium: e.target.value})} className="h-12 rounded-xl bg-slate-50 border-none" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <Label className="font-bold text-slate-700">Dietary Tags</Label>
              <div className="flex flex-wrap gap-2">
                {tags.map(t => (
                  <Badge key={t} onClick={() => toggleItem(t, selectedTags, setSelectedTags)} variant={selectedTags.includes(t) ? "default" : "outline"} className={`cursor-pointer px-4 py-2 rounded-xl font-bold transition-all ${selectedTags.includes(t) ? 'bg-emerald-500 text-white border-none' : 'bg-white text-slate-500'}`}>{t}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label className="font-bold text-slate-700">Contains Allergens</Label>
              <div className="flex flex-wrap gap-2">
                {allergensList.map(a => (
                  <Badge key={a} onClick={() => toggleItem(a, selectedAllergens, setSelectedAllergens)} variant={selectedAllergens.includes(a) ? "destructive" : "outline"} className={`cursor-pointer px-4 py-2 rounded-xl font-bold transition-all ${selectedAllergens.includes(a) ? 'bg-rose-500 text-white border-none' : 'bg-white text-slate-400'}`}>{a}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <Label className="font-bold text-slate-700">Suitable Textures</Label>
              <div className="flex flex-wrap gap-2">
                {textures.map(txt => (
                  <Badge key={txt} onClick={() => setFormData({...formData, texture: txt})} variant={formData.texture === txt ? "default" : "outline"} className={`cursor-pointer px-6 py-2 rounded-xl font-bold transition-all ${formData.texture === txt ? 'bg-blue-600 text-white border-none' : 'bg-white text-slate-500'}`}>{txt}</Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t sticky bottom-0 bg-white pb-2">
            <Button type="button" variant="ghost" onClick={onClose} className="flex-1 h-14 rounded-2xl text-slate-400 font-bold">Cancel</Button>
            <Button type="submit" disabled={isUploading} className="flex-1 h-14 rounded-2xl bg-[#10b981] hover:bg-emerald-600 font-black text-lg text-white shadow-lg">
              {isUploading ? <Loader2 className="animate-spin" /> : (initialData ? <><Save className="mr-2"/> Update Recipe</> : <><Plus className="mr-2"/> Add Recipe</>)}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
