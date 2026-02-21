import React, { useState, useEffect } from "react";
import { Save, Loader2, Plus, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";

export default function ResidentForm({ resident, onSave, onCancel, isLoading }) {

  const [formData, setFormData] = useState({
    full_name: "",
    room_number: "",
    texture_requirements: "Regular",
    calorie_target: "2000",
    notes: ""
  });

  const [allergies, setAllergies] = useState([]);
  const [dietary, setDietary] = useState([]);
  const [foodPreferences, setFoodPreferences] = useState([]);
  const [foodDislikes, setFoodDislikes] = useState([]);

  const [prefInput, setPrefInput] = useState("");
  const [dislikeInput, setDislikeInput] = useState("");

  const ALLERGIES_LIST = [
    "Peanuts","Tree Nuts","Milk","Eggs","Wheat",
    "Soy","Fish","Shellfish","Sesame","Gluten"
  ];

  const DIETARY_LIST = [
    "Diabetic","Low Sodium","Low Fat","Vegetarian",
    "Vegan","Kosher","Halal","Renal","Heart Healthy"
  ];

  const parse = (v) => {
    if (!v) return [];
    if (Array.isArray(v)) return v;
    try { return JSON.parse(v); } catch { return []; }
  };

  useEffect(() => {
    if (!resident) return;

    setFormData({
      full_name: resident.full_name || resident.name || "",
      room_number: resident.room_number || resident.room || "",
      texture_requirements: resident.texture_requirements || "Regular",
      calorie_target: resident.calorie_target || "2000",
      notes: resident.notes || ""
    });

    setAllergies(parse(resident.allergies));
    setDietary(parse(resident.dietary_restrictions || resident.medical_conditions));
    setFoodPreferences(parse(resident.food_preferences));
    setFoodDislikes(parse(resident.food_dislikes));

  }, [resident]);

  const toggleItem = (item, list, setList) => {
    setList(prev =>
      prev.includes(item)
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const addItem = (input, setList, setInput) => {
    const val = input.trim();
    if (!val) return;
    setList(prev => [...prev, val]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...formData,
      calorie_target: Number(formData.calorie_target),

      // arrays → backend stringifies
      allergies,
      dietary_restrictions: dietary,
      food_preferences: foodPreferences,
      food_dislikes: foodDislikes
    });
  };

  return (
<form onSubmit={handleSubmit} className="space-y-8 bg-white">

{/* NAME + ROOM */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
    <Label className="font-bold">Full Name *</Label>
    <Input required
      value={formData.full_name}
      onChange={e => setFormData({...formData, full_name: e.target.value})}
      className="rounded-xl h-12 bg-slate-50 border-none px-4"
    />
  </div>

  <div>
    <Label className="font-bold">Room Number *</Label>
    <Input required
      value={formData.room_number}
      onChange={e => setFormData({...formData, room_number: e.target.value})}
      className="rounded-xl h-12 bg-slate-50 border-none px-4"
    />
  </div>
</div>

{/* ALLERGIES */}
<div>
  <Label className="font-bold">Allergies</Label>
  <div className="flex flex-wrap gap-2">
    {ALLERGIES_LIST.map(a => (
      <Badge key={a}
        onClick={() => toggleItem(a, allergies, setAllergies)}
        className={`cursor-pointer px-4 py-2 rounded-xl font-bold border-none
        ${allergies.includes(a)
          ? 'bg-rose-500 text-white'
          : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
      >
        {a}
      </Badge>
    ))}
  </div>
</div>

{/* DIETARY */}
<div>
  <Label className="font-bold">Dietary Restrictions</Label>
  <div className="flex flex-wrap gap-2">
    {DIETARY_LIST.map(d => (
      <Badge key={d}
        onClick={() => toggleItem(d, dietary, setDietary)}
        className={`cursor-pointer px-4 py-2 rounded-xl font-bold border-none
        ${dietary.includes(d)
          ? 'bg-blue-500 text-white'
          : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}
      >
        {d}
      </Badge>
    ))}
  </div>
</div>

{/* TEXTURE + CALORIES */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
    <Label className="font-bold">Texture Requirements</Label>
    <select
      value={formData.texture_requirements}
      onChange={e => setFormData({...formData, texture_requirements: e.target.value})}
      className="w-full h-12 rounded-xl bg-slate-50 px-4 border-none"
    >
      <option>Regular</option>
      <option>Soft</option>
      <option>Minced</option>
      <option>Pureed</option>
      <option>Liquid</option>
    </select>
  </div>

  <div>
    <Label className="font-bold">Daily Calorie Target</Label>
    <Input type="number"
      value={formData.calorie_target}
      onChange={e => setFormData({...formData, calorie_target: e.target.value})}
      className="rounded-xl h-12 bg-slate-50 border-none px-4"
    />
  </div>
</div>

{/* FOOD PREFERENCES */}
<div>
  <Label className="font-bold">Food Preferences</Label>
  <div className="flex gap-2">
    <Input
      value={prefInput}
      onChange={e => setPrefInput(e.target.value)}
      placeholder="Add preference..."
      className="bg-slate-50 border-none h-12 rounded-xl"
    />
    <Button type="button"
      onClick={() => addItem(prefInput, setFoodPreferences, setPrefInput)}
      className="bg-[#10b981] text-white h-12 w-12 rounded-xl"
    >
      <Plus/>
    </Button>
  </div>

  <div className="flex flex-wrap gap-2 mt-2">
    {foodPreferences.map(p => (
      <Badge key={p} className="bg-emerald-50 text-emerald-600">
        {p}
        <X size={14}
          className="ml-1 cursor-pointer"
          onClick={() =>
            setFoodPreferences(prev => prev.filter(i => i !== p))
          }
        />
      </Badge>
    ))}
  </div>
</div>

{/* FOOD DISLIKES */}
<div>
  <Label className="font-bold">Food Dislikes</Label>
  <div className="flex gap-2">
    <Input
      value={dislikeInput}
      onChange={e => setDislikeInput(e.target.value)}
      placeholder="Add dislike..."
      className="bg-slate-50 border-none h-12 rounded-xl"
    />
    <Button type="button"
      onClick={() => addItem(dislikeInput, setFoodDislikes, setDislikeInput)}
      className="bg-slate-100 h-12 w-12 rounded-xl"
    >
      <Plus/>
    </Button>
  </div>

  <div className="flex flex-wrap gap-2 mt-2">
    {foodDislikes.map(d => (
      <Badge key={d} className="bg-slate-100 text-slate-600">
        {d}
        <X size={14}
          className="ml-1 cursor-pointer"
          onClick={() =>
            setFoodDislikes(prev => prev.filter(i => i !== d))
          }
        />
      </Badge>
    ))}
  </div>
</div>

{/* NOTES */}
<div>
  <Label className="font-bold">Additional Notes</Label>
  <Textarea
    value={formData.notes}
    onChange={e => setFormData({...formData, notes: e.target.value})}
    className="rounded-2xl min-h-[100px] bg-slate-50 border-none px-4 py-3"
  />
</div>

{/* BUTTONS */}
<div className="flex gap-4 pt-6">
  <Button type="button" variant="ghost" onClick={onCancel} className="flex-1 h-14">
    Cancel
  </Button>

  <Button type="submit"
    className="flex-1 h-14 bg-[#10b981] text-white font-black"
  >
    {isLoading ? <Loader2 className="animate-spin"/> :
      <><Save size={20}/> Save Profile</>}
  </Button>
</div>

</form>
);
}
