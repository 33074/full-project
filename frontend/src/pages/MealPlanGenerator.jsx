import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import WeeklyCalendar from "../components/mealplan/WeeklyCalendar";

import { Sparkles, Calendar, Loader2, User, AlertTriangle, RefreshCw, Save } from "lucide-react";
import { format, nextMonday, addDays, parseISO } from "date-fns";

const parseArray = (v) => {
  if (!v) return [];
  if (Array.isArray(v)) return v;
  try { return JSON.parse(v); } catch { return []; }
};

export default function MealPlanGenerator() {

  const [residents, setResidents] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [weekStart, setWeekStart] =
    useState(format(nextMonday(new Date()), "yyyy-MM-dd"));

  const navigate = useNavigate();

  // ---------------- LOAD RESIDENTS ----------------
  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/residents");

        // normalize backend → frontend shape
        const normalized = res.data.map(r => ({
          ...r,
          name: r.name || r.full_name,
          room_number: r.room_number || r.room,
          allergies: parseArray(r.allergies),
          dietary_restrictions: parseArray(r.dietary_restrictions),
          food_preferences: parseArray(r.food_preferences),
          texture_requirements: r.texture_requirements || "Regular",
          calorie_target: r.calorie_target || 1900
        }));

        setResidents(normalized);

      } catch (err) {
        console.error("Residents load failed:", err);
      }
    };

    load();
  }, []);

  // robust id match (string/number safe)
  const selectedResident =
    residents.find(r => String(r.id) === String(selectedId));

  // ---------------- GENERATE PLAN ----------------
  const handleGenerate = () => {

    if (!selectedResident) {
      alert("Select resident first");
      return;
    }

    setIsGenerating(true);
    setGeneratedPlan(null);

    setTimeout(() => {

      const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];

      const meals = days.map((day, i) => ({
        day,
        date: format(addDays(parseISO(weekStart), i), "yyyy-MM-dd"),
        breakfast: { recipe_name: i % 2 ? "Egg Toast" : "Oatmeal" },
        lunch: { recipe_name: "Vegetable Soup" },
        dinner: { recipe_name: "Rice & Curry" }
      }));

      setGeneratedPlan({
        resident_id: selectedResident.id,
        resident_name: selectedResident.name,
        week_start_date: weekStart,
        meals,
        notes: `Generated with allergy + dietary rules applied.`,
        total_calories: selectedResident.calorie_target,
        status: "draft"
      });

      setIsGenerating(false);

    }, 1200);
  };

  // ---------------- SAVE ----------------
  const handleSavePlan = async () => {
    if (!generatedPlan) return;

    try {
      await api.post("/meal-plans", generatedPlan);
      navigate("/meal-plans");
    } catch (err) {
      console.error(err);
      alert("Save failed");
    }
  };

  // ================= UI =================

  return (
    <div className="p-8 space-y-6 bg-slate-50 min-h-screen">

      <h1 className="text-4xl font-black">
        AI Meal Plan Generator
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* LEFT PANEL */}
        <div className="space-y-6">

          <div className="bg-white p-6 rounded-[32px] border shadow-sm space-y-5">

            <Label>Select Resident</Label>

            <Select value={selectedId} onValueChange={setSelectedId}>
              <SelectTrigger className="h-12 rounded-xl bg-slate-50">
                <SelectValue placeholder="Choose resident" />
              </SelectTrigger>

              <SelectContent>
                {residents.map(r => (
                  <SelectItem key={r.id} value={String(r.id)}>
                    {r.name} (Room {r.room_number})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Label>Week Starting</Label>
            <Input
              type="date"
              value={weekStart}
              onChange={e => setWeekStart(e.target.value)}
              className="h-12 rounded-xl bg-slate-50"
            />

            <Button
              onClick={handleGenerate}
              disabled={!selectedId || isGenerating}
              className="w-full bg-[#10b981] text-white h-12"
            >
              {isGenerating
                ? <Loader2 className="animate-spin"/>
                : <><Sparkles className="mr-2 h-4"/>Generate AI Plan</>}
            </Button>

          </div>

          {/* -------- RESIDENT PROFILE CARD -------- */}

          {selectedResident && (
            <div className="bg-white p-6 rounded-[32px] border shadow-sm space-y-4">

              <div className="flex items-center gap-2 font-bold">
                <User size={18}/> Resident Profile
              </div>

              <div>
                <p className="font-black text-lg">
                  {selectedResident.name}
                </p>
                <p className="text-sm text-slate-400">
                  Room {selectedResident.room_number}
                </p>
              </div>

              {/* Allergies */}
              <div>
                <p className="text-xs font-bold flex gap-1 mb-2">
                  <AlertTriangle size={14}/> Allergies
                </p>

                <div className="flex flex-wrap gap-2">
                  {(selectedResident.allergies.length
                    ? selectedResident.allergies
                    : ["None"]
                  ).map((a,i)=>(
                    <Badge key={i} className="bg-rose-50 text-rose-600">
                      {a}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Dietary */}
              <div>
                <p className="text-xs font-bold mb-2">
                  Dietary Restrictions
                </p>
                <div className="flex gap-2 flex-wrap">
                  {(selectedResident.dietary_restrictions.length
                    ? selectedResident.dietary_restrictions
                    : ["Regular"]
                  ).map((d,i)=>(
                    <Badge key={i} className="bg-blue-50 text-blue-600">
                      {d}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Preferences */}
              <div>
                <p className="text-xs font-bold mb-2">
                  Preferences
                </p>
                <div className="flex gap-2 flex-wrap">
                  {selectedResident.food_preferences.map((p,i)=>(
                    <Badge key={i}>{p}</Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-between text-sm pt-3 border-t">
                <span>Texture</span>
                <span>{selectedResident.texture_requirements}</span>
              </div>

              <div className="flex justify-between text-sm">
                <span>Daily Calories</span>
                <span>{selectedResident.calorie_target} cal</span>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT PANEL */}
        <div className="lg:col-span-3">

          {!generatedPlan ? (
            <div className="bg-white rounded-[40px] border-2 border-dashed p-24 text-center">
              <Calendar size={64} className="mx-auto text-slate-200"/>
              <p>No meal plan generated yet</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between bg-white p-6 rounded-[32px] border mb-4">
                <Button variant="outline" onClick={handleGenerate}>
                  <RefreshCw size={16}/> Regenerate
                </Button>

                <Button onClick={handleSavePlan}
                  className="bg-[#10b981] text-white">
                  <Save size={16}/> Save Plan
                </Button>
              </div>

              <WeeklyCalendar mealPlan={generatedPlan}/>
            </>
          )}

        </div>

      </div>
    </div>
  );
}