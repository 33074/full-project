import React from "react";
import { format } from "date-fns";
import { Utensils, Sun, Moon, Coffee } from "lucide-react";

const mealIcons = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon
};

export default function WeeklyCalendar({ mealPlan, onMealClick }) {
  if (!mealPlan?.meals) return null;

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="grid grid-cols-8 border-b border-slate-100">
        <div className="p-4 bg-slate-50 font-medium text-slate-600"></div>
        {days.map((day, i) => (
          <div key={day} className="p-4 bg-slate-50 text-center">
            <p className="font-semibold text-slate-900">{day}</p>
            {mealPlan.meals[i]?.date && (
              <p className="text-xs text-slate-500">{format(new Date(mealPlan.meals[i].date), 'MMM d')}</p>
            )}
          </div>
        ))}
      </div>

      {["breakfast", "lunch", "dinner"].map(mealType => {
        const Icon = mealIcons[mealType];
        return (
          <div key={mealType} className="grid grid-cols-8 border-b border-slate-50 last:border-b-0">
            <div className="p-4 bg-slate-50/50 flex items-center gap-2">
              <Icon className="h-5 w-5 text-emerald-600" />
              <span className="font-medium text-slate-700 capitalize">{mealType}</span>
            </div>
            {days.map((_, i) => {
              const meal = mealPlan.meals[i]?.[mealType];
              return (
                <div
                  key={i}
                  className="p-3 hover:bg-emerald-50/50 transition-colors cursor-pointer border-l border-slate-50"
                  onClick={() => onMealClick && onMealClick(i, mealType)}
                >
                  {meal?.recipe_name ? (
                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-lg p-2 border border-emerald-100">
                      <p className="text-sm font-medium text-slate-800 line-clamp-2">{meal.recipe_name}</p>
                    </div>
                  ) : (
                    <div className="h-full min-h-[60px] border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center">
                      <Utensils className="h-4 w-4 text-slate-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
