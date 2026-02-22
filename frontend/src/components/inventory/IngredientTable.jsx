import React from 'react';
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Edit, Trash2, AlertTriangle, Package } from "lucide-react";

const categoryColors = {
  produce: "bg-green-100 text-green-700",
  dairy: "bg-blue-100 text-blue-700",
  meat: "bg-red-100 text-red-700",
  grains: "bg-amber-100 text-amber-700",
  bakery: "bg-slate-100 text-slate-700",
  protein: "bg-indigo-100 text-indigo-700",
  other: "bg-gray-100 text-gray-700"
};

export default function IngredientTable({ ingredients, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/50">
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6">Ingredient</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6">Category</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6">Stock</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6">Min Level</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6">Cost/Unit</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6">Status</TableHead>
            <TableHead className="font-black text-[10px] uppercase tracking-widest p-6 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ingredients.map(ingredient => {
            const isLow = (ingredient.current_stock || 0) <= (ingredient.minimum_stock || 0);
            return (
              <TableRow key={ingredient.id} className="hover:bg-slate-50/30 transition-colors border-b border-slate-50">
                <TableCell className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300">
                       <Package size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{ingredient.name}</p>
                      {ingredient.is_allergen && (
                        <Badge variant="outline" className="text-[10px] bg-rose-50 text-rose-500 border-rose-100 font-black uppercase mt-1">
                          <AlertTriangle className="h-3 w-3 mr-1" /> {ingredient.allergen_type}
                        </Badge>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="p-6">
                  <Badge className={`${categoryColors[ingredient.category] || 'bg-slate-100'} rounded-full px-4 py-1.5 text-[10px] font-black uppercase tracking-widest border-none`}>
                    {ingredient.category}
                  </Badge>
                </TableCell>
                <TableCell className="p-6 font-black text-slate-700">
                  <span className={isLow ? "text-rose-500" : ""}>
                    {ingredient.current_stock || 0} {ingredient.unit}
                  </span>
                </TableCell>
                <TableCell className="p-6 font-bold text-slate-400">{ingredient.minimum_stock || 0} {ingredient.unit}</TableCell>
                <TableCell className="p-6 font-black text-slate-800">${(ingredient.cost_per_unit || 0).toFixed(2)}</TableCell>
                <TableCell className="p-6">
                  {isLow ? (
                    <Badge className="bg-rose-50 text-rose-500 rounded-full font-black text-[10px] uppercase border-none">Low Stock</Badge>
                  ) : (
                    <Badge className="bg-emerald-50 text-emerald-500 rounded-full font-black text-[10px] uppercase border-none">In Stock</Badge>
                  )}
                </TableCell>
                <TableCell className="p-6 text-right">
                  <div className="flex gap-2 justify-end">
                    <Button variant="ghost" size="sm" onClick={() => onEdit(ingredient)} className="hover:bg-slate-100 rounded-xl">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => onDelete(ingredient)} className="text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
