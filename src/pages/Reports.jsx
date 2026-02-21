import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, CartesianGrid
} from 'recharts';
import { 
  Users, TrendingDown, DollarSign, Download, Loader2, 
  Star, Package, AlertCircle
} from 'lucide-react';
import api from '../api/axios';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

const Reports = () => {
  const [data, setData] = useState({
    residents: [], recipes: [], ingredients: [], shoppingLists: []
  });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Dietary Analysis');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res, rec, ing, shop] = await Promise.all([
          api.get('/residents'), api.get('/recipes'), 
          api.get('/inventory'), api.get('/shopping-lists')
        ]);
        setData({ 
          residents: res.data, recipes: rec.data, 
          ingredients: ing.data, shoppingLists: shop.data
        });
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  // --- Export Logic ---
  const handleExport = () => {
    // Prepare CSV content
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Category,Metric,Value\n";
    csvContent += `Operations,Active Residents,${data.residents.length}\n`;
    csvContent += `Operations,Avg. Satisfaction,4.3/5\n`;
    csvContent += `Operations,Avg. Food Waste,18%\n`;
    
    const inventoryVal = data.ingredients.reduce((sum, i) => 
      sum + (Number(i.current_stock || 0) * Number(i.price || 0)), 0
    );
    csvContent += `Financials,Total Inventory Value,$${inventoryVal.toFixed(2)}\n\n`;
    
    csvContent += "Resident Name,Room,Allergies,Conditions\n";
    data.residents.forEach(r => {
      csvContent += `${r.name},${r.room},"${r.allergens || ''}","${r.medical_conditions || ''}"\n`;
    });

    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `MediMorph_Report_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Data Processors ---
  const dietaryData = [
    { name: 'Low Fat', value: 2 }, { name: 'Vegetarian', value: 2 }, 
    { name: 'Heart Healthy', value: 1 }, { name: 'Low Sodium', value: 2 }
  ];

  const satisfactionData = [
    { name: 'Lakshmi P.', rating: 4.8 }, { name: 'Dorothy C.', rating: 4.2 },
    { name: 'Robert W.', rating: 3.9 }, { name: 'Alice M.', rating: 4.5 }
  ];

  const wasteData = [
    { name: 'Breakfast', waste: 12 }, { name: 'Lunch', waste: 24 }, { name: 'Dinner', waste: 18 }
  ];

  const inventoryCategoryData = (() => {
    const categories = {};
    data.ingredients.forEach(i => {
      categories[i.category || 'Other'] = (categories[i.category || 'Other'] || 0) + 1;
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  })();

  const totalInventoryValue = data.ingredients.reduce((sum, i) => 
    sum + (Number(i.current_stock || 0) * Number(i.price || 0)), 0
  );

  if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-emerald-500" size={48} /></div>;

  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Reports & Analytics</h1>
          <p className="text-slate-400 font-medium">Operational insights and performance metrics</p>
        </div>
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-all active:scale-95"
        >
          <Download size={18} /> Export Reports
        </button>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard label="Active Residents" val={data.residents.length} icon={<Users />} color="bg-emerald-100 text-emerald-600" />
        <StatCard label="Avg. Satisfaction" val="4.3/5" icon={<Star className="fill-current" />} color="bg-blue-100 text-blue-600" />
        <StatCard label="Avg. Food Waste" val="18%" icon={<TrendingDown />} color="bg-amber-100 text-amber-600" />
        <StatCard label="Inventory Value" val={`$${totalInventoryValue.toFixed(0)}`} icon={<DollarSign />} color="bg-purple-100 text-purple-600" />
      </div>

      {/* Tabs Menu */}
      <div className="flex gap-4 mb-8 bg-white/80 backdrop-blur-sm p-2 rounded-2xl border border-slate-100 w-fit shadow-sm">
        {['Dietary Analysis', 'Satisfaction', 'Food Waste', 'Inventory'].map(tab => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === tab ? 'bg-white shadow-md text-slate-900 ring-1 ring-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Charts Section */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'Dietary Analysis' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ChartCard title="Dietary Restrictions Distribution">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dietaryData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none'}} />
                  <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Common Allergens">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[{name:'Eggs',v:1},{name:'Wheat',v:1},{name:'Soy',v:1},{name:'Milk',v:1},{name:'Fish',v:1},{name:'Peanuts',v:1},{name:'Shellfish',v:1}]} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontWeight: 'bold'}} width={80} />
                  <Tooltip />
                  <Bar dataKey="v" fill="#f43f5e" radius={[0, 8, 8, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        )}

        {activeTab === 'Satisfaction' && (
          <ChartCard title="Individual Resident Satisfaction (Rating 1-5)">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={satisfactionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis domain={[0, 5]} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip />
                <Bar dataKey="rating" fill="#3b82f6" radius={[10, 10, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {activeTab === 'Food Waste' && (
          <ChartCard title="Waste Percentage (%) per Meal Type">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={wasteData}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="waste" fill="#f59e0b" radius={[10, 10, 0, 0]} barSize={80} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {activeTab === 'Inventory' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ChartCard title="Inventory by Category">
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie data={inventoryCategoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {inventoryCategoryData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>
            <ChartCard title="Stock Status Summary">
              <div className="space-y-6 mt-4">
                <StatusItem label="Healthy Stock" count={data.ingredients.length - (data.ingredients.filter(i => Number(i.current_stock) <= Number(i.minimum_stock)).length)} color="text-emerald-500" icon={<Package />} />
                <StatusItem label="Low Stock Items" count={data.ingredients.filter(i => Number(i.current_stock) <= Number(i.minimum_stock)).length} color="text-red-500" icon={<AlertCircle size={20}/>} />
              </div>
            </ChartCard>
          </div>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ label, val, icon, color }) => (
  <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-black text-slate-900">{val}</p>
    </div>
    <div className={`h-14 w-14 rounded-2xl ${color} flex items-center justify-center text-2xl`}>{icon}</div>
  </div>
);

const ChartCard = ({ title, children }) => (
  <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
    <h3 className="text-lg font-bold text-slate-800 mb-8">{title}</h3>
    {children}
  </div>
);

const StatusItem = ({ label, count, color, icon }) => (
  <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[24px]">
    <div className="flex items-center gap-3">
      <div className={color}>{icon}</div>
      <span className="font-bold text-slate-600">{label}</span>
    </div>
    <span className={`text-2xl font-black ${color}`}>{count}</span>
  </div>
);

export default Reports;
