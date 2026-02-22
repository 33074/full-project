import React from 'react';
import { Badge } from "../ui/badge";
import { User, Edit3, Calendar } from "lucide-react";

const statusColors = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  inactive: "bg-slate-100 text-slate-600 border-slate-200",
  hospitalized: "bg-amber-100 text-amber-700 border-amber-200"
};

export default function ResidentCard({ resident, onEdit, onPlan }) {

  // Safe parsing (never trust DB shape blindly)
  const allergies = Array.isArray(resident.allergies)
    ? resident.allergies
    : safeParse(resident.allergies);

  const conditions = Array.isArray(resident.medical_conditions)
    ? resident.medical_conditions
    : safeParse(resident.medical_conditions);

  function safeParse(v) {
    try {
      return JSON.parse(v || "[]");
    } catch {
      return [];
    }
  }

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500">
      <div className="flex flex-col items-center text-center">

        {/* Avatar */}
        <div className="relative mb-4">
          <div className="h-24 w-24 rounded-3xl bg-slate-50 flex items-center justify-center border-4 border-white shadow-inner">
            <User size={40} className="text-slate-200" />
          </div>

          <span className={`absolute -bottom-1 -right-1 px-3 py-1 rounded-full text-[10px] font-black uppercase border-2 border-white shadow-sm ${statusColors[resident.status || 'active']}`}>
            {resident.status || 'active'}
          </span>
        </div>

        {/* ✅ Correct fields */}
        <h3 className="font-black text-slate-800 text-xl mb-1">
          {resident.name || "Unnamed"}
        </h3>

        <p className="text-slate-400 font-bold text-xs uppercase mb-4">
          Room {resident.room || "-"}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-1.5 mb-6 min-h-[60px]">

          {allergies.map((a, i) => (
            <Badge key={"a"+i} className="bg-rose-50 text-rose-500 border-rose-100 text-[10px] font-bold rounded-lg px-2 py-1">
              {a}
            </Badge>
          ))}

          {conditions.map((c, i) => (
            <Badge key={"c"+i} className="bg-amber-50 text-amber-600 border-amber-100 text-[10px] font-bold rounded-lg px-2 py-1">
              {c}
            </Badge>
          ))}

        </div>

        {/* Buttons */}
        <div className="flex gap-2 w-full mt-auto">

          <button
            onClick={() => onEdit(resident)}
            className="flex-1 flex items-center justify-center h-12 rounded-2xl bg-slate-50 text-slate-600 font-bold text-xs hover:bg-slate-100"
          >
            <Edit3 size={16} className="mr-2" /> Edit
          </button>

          <button
            onClick={() => onPlan(resident)}
            className="flex-1 flex items-center justify-center h-12 rounded-2xl bg-[#10b981] text-white font-bold text-xs hover:bg-emerald-600 shadow-lg shadow-emerald-100"
          >
            <Calendar size={16} className="mr-2" /> Plan Meals
          </button>

        </div>
      </div>
    </div>
  );
}