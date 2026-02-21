import React, { useEffect, useState } from 'react';
import { Users, Utensils, Box, TrendingDown, Sparkles, Calendar, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/dashboard/summary').then(res => setStats(res.data)).catch(console.error);
  }, []);

  return (
    <div className="p-8 pb-24">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Facility Overview</h1>
          <p className="text-slate-400 text-sm">Welcome back! Here's your care facility status.</p>
        </div>
        {/* Always visible Generate button as per Pic 6.13.26 PM */}
        <button 
          onClick={() => navigate('/meal-plans')}
          className="bg-[#10b981] text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-emerald-600 shadow-lg shadow-emerald-50 transition-all"
        >
          <Sparkles size={18} />
          Generate AI Meal Plans
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Active Residents', val: '5', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Total Recipes', val: '6', icon: Utensils, color: 'text-teal-500', bg: 'bg-teal-50' },
          { label: 'Low Stock', val: '3', icon: Box, color: 'text-orange-500', bg: 'bg-orange-50' },
          { label: 'Food Waste', val: '0%', icon: TrendingDown, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        ].map((c, i) => (
          <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{c.label}</p>
              <h2 className="text-3xl font-bold text-slate-800 mt-1">{c.val}</h2>
            </div>
            <div className={`${c.bg} ${c.color} p-3 rounded-2xl`}><c.icon size={24} /></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 p-12 flex flex-col items-center justify-center text-center">
           <Calendar size={64} className="text-slate-100 mb-4" />
           <h3 className="font-bold text-slate-800 text-lg">Recent Meal Plans</h3>
           <p className="text-slate-400 text-sm mt-1">No meal plans created yet</p>
           <button onClick={() => navigate('/meal-plans')} className="text-[#10b981] font-bold mt-4">Create your first plan</button>
        </div>
        <div className="bg-white rounded-[40px] border border-slate-100 p-8">
           <h3 className="font-bold text-slate-800 mb-6">Dietary Distribution</h3>
           <div className="flex justify-center mb-6">
              <div className="w-44 h-44 rounded-full border-[18px] border-slate-50 border-t-emerald-400 border-r-blue-400 flex items-center justify-center text-3xl font-bold text-slate-800">5</div>
           </div>
           <div className="space-y-3 text-xs">
              <div className="flex justify-between"><span>Low Fat</span><span className="font-bold">2</span></div>
              <div className="flex justify-between"><span>Diabetic</span><span className="font-bold">2</span></div>
              <div className="flex justify-between"><span>Vegetarian</span><span className="font-bold">1</span></div>
           </div>
        </div>
      </div>

      <div className="mt-8 bg-red-50 border border-red-100 rounded-3xl p-5 flex items-center gap-4">
        <AlertTriangle className="text-red-500" />
        <div className="flex-1 text-sm font-bold text-slate-800">Low Stock Alert: <span className="text-slate-500 font-medium">3 items need reordering</span></div>
        <div className="flex gap-2">
           {['Salmon Fillet', 'Berries', 'Carrots'].map(i => <span key={i} className="bg-white px-3 py-1 rounded-xl text-[10px] font-bold text-red-600 border border-red-100">{i}</span>)}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
