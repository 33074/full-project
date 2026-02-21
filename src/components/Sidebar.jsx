import React from 'react';
import { LayoutDashboard, Users, UtensilsCrossed, Calendar, Box, ShoppingCart, BarChart3, Leaf, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const userEmail = localStorage.getItem('userEmail') || 'Admin';

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear(); // Clear session storage too for safety
    window.location.replace('/login'); // Forces a clean state and replaces history
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Residents', path: '/residents' },
    { icon: UtensilsCrossed, label: 'Recipes', path: '/recipes' },
    { icon: Calendar, label: 'Meal Plans', path: '/meal-plans' },
    { icon: Box, label: 'Inventory', path: '/inventory' },
    { icon: ShoppingCart, label: 'Shopping Lists', path: '/shopping-lists' },
    { icon: BarChart3, label: 'Reports', path: '/reports' },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r flex flex-col p-4 fixed left-0 top-0 z-40">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="bg-[#10b981] p-1.5 rounded-lg text-white"><Leaf size={24} /></div>
        <div className="font-bold text-slate-800">MT MediMorph</div>
      </div>
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${location.pathname === item.path ? 'bg-[#10b981] text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
            <item.icon size={20} />
            <span className="font-medium text-sm">{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto border-t pt-4">
        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all font-bold">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
};
export default Sidebar;
