import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import WeeklyCalendar from "../components/mealplan/WeeklyCalendar";
import { Plus, Search, Calendar, Loader2, Eye, Trash2 } from "lucide-react";
import { format } from "date-fns";

export default function MealPlans() {
  const navigate = useNavigate();
  const [mealPlans, setMealPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewingPlan, setViewingPlan] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await api.get('/meal-plans');
        setMealPlans(res.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchPlans();
  }, []);

  return (
    <div className="p-8 space-y-6 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Meal Plans</h1>
          <p className="text-slate-400 font-medium text-lg">View and manage resident meal plans</p>
        </div>
        {/* Navigation to Generator Page */}
        <Button 
          onClick={() => navigate('/meal-plan-generator')}
          className="bg-[#10b981] text-white font-bold rounded-2xl px-8 h-12 shadow-lg hover:scale-105 transition-transform"
        >
          <Plus className="mr-2 h-5 w-5" /> Generate New Plan
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center mb-8">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
          <Input
            placeholder="Search by resident name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-16 h-14 bg-slate-50 border-none rounded-2xl font-medium shadow-sm"
          />
        </div>
        <div className="w-full sm:w-56">
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="h-14 bg-slate-50 border-none rounded-2xl font-bold text-slate-500 px-6 shadow-sm">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="active">Active</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64"><Loader2 className="h-12 w-12 animate-spin text-emerald-500" /></div>
      ) : (
        <div className="bg-white rounded-[48px] border-2 border-dashed border-slate-100 flex flex-col items-center justify-center p-24 text-center">
          <div className="h-28 w-28 rounded-full bg-slate-50 flex items-center justify-center text-slate-200 mb-8">
            <Calendar size={56} strokeWidth={1} />
          </div>
          <h3 className="text-3xl font-black text-slate-800 mb-3">No meal plans found</h3>
          <p className="text-slate-400 font-bold text-lg max-w-sm mb-8">Start generating personalized plans for your residents</p>
          <Button 
            onClick={() => navigate('/meal-plan-generator')}
            className="bg-[#10b981] text-white font-bold rounded-2xl px-10 h-14 shadow-lg"
          >
             <Plus className="mr-2 h-6 w-6" /> Generate First Plan
          </Button>
        </div>
      )}
    </div>
  );
}
