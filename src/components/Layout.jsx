import AIAssistant from './AIAssistant';
import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, Users, UtensilsCrossed, 
  Calendar, Box, ShoppingCart, BarChart3, Leaf, LogOut 
} from 'lucide-react';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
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
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary p-2 rounded-xl text-white">
            <Leaf size={24} />
          </div>
          <div>
            <h1 className="font-bold text-slate-900 leading-none">MT MediMorph</h1>
            <span className="text-[10px] text-slate-400 font-medium">Smart Meal Planning</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-primary text-white shadow-md shadow-emerald-100' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {children}
      <AIAssistant />
      </main>
    </div>
  );
};

export default Layout;
