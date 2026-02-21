import React, { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Save, Loader2, X } from "lucide-react";

export default function IngredientForm({ ingredient, onSave, onCancel, isLoading }) {
  const [formData, setFormData] = useState(ingredient || {
    name: "", category: "Produce", unit: "lbs", current_stock: 0,
    minimum_stock: 5, cost_per_unit: 0, supplier: "",
    is_allergen: false, allergen_type: "", storage_location: ""
  });

  return (
    <div className="animate-in zoom-in-95 duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900">Add New Ingredient</h2>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSave(formData); }} className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-sm font-bold text-slate-700">Ingredient Name *</Label>
          <Input placeholder="e.g., Chicken Breast" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-bold text-slate-700">Category *</Label>
            <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Produce">Produce</SelectItem>
                <SelectItem value="Dairy">Dairy</SelectItem>
                <SelectItem value="Meat">Meat</SelectItem>
                <SelectItem value="Bakery">Bakery</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-bold text-slate-700">Unit</Label>
            <Select value={formData.unit} onValueChange={(v) => setFormData({ ...formData, unit: v })}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="lbs">lbs</SelectItem>
                <SelectItem value="kg">kg</SelectItem>
                <SelectItem value="liters">liters</SelectItem>
                <SelectItem value="pieces">pieces</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-bold text-slate-700">Current Stock</Label>
            <Input type="number" value={formData.current_stock} onChange={(e) => setFormData({ ...formData, current_stock: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-bold text-slate-700">Minimum Stock Level</Label>
            <Input type="number" value={formData.minimum_stock} onChange={(e) => setFormData({ ...formData, minimum_stock: e.target.value })} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label className="text-sm font-bold text-slate-700">Cost per Unit ($)</Label>
            <Input type="number" value={formData.cost_per_unit} onChange={(e) => setFormData({ ...formData, cost_per_unit: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label className="text-sm font-bold text-slate-700">Supplier</Label>
            <Input placeholder="Supplier name" value={formData.supplier} onChange={(e) => setFormData({ ...formData, supplier: e.target.value })} />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm font-bold text-slate-700">Storage Location</Label>
          <Input placeholder="e.g., Walk-in Cooler, Dry Storage" value={formData.storage_location} onChange={(e) => setFormData({ ...formData, storage_location: e.target.value })} />
        </div>

        <div className="flex items-center space-x-2 py-2">
          <Checkbox id="is_allergen" checked={formData.is_allergen} onCheckedChange={(v) => setFormData({ ...formData, is_allergen: v })} />
          <Label htmlFor="is_allergen" className="text-sm font-bold text-slate-700">This is an allergen</Label>
        </div>

        <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
          <Button type="button" variant="outline" onClick={onCancel} className="px-6">Cancel</Button>
          <Button type="submit" className="bg-[#10b981] hover:bg-emerald-600 text-white font-bold px-6 flex items-center gap-2" disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Add Ingredient
          </Button>
        </div>
      </form>
    </div>
  );
}
