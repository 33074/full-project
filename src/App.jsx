import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Residents from './pages/Residents';
import Recipes from './pages/Recipes';
import Inventory from './pages/Inventory';
import MealPlans from './pages/MealPlans';
import MealPlanGenerator from './pages/MealPlanGenerator';
import ShoppingList from './pages/ShoppingList';
import Reports from './pages/Reports';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

const queryClient = new QueryClient();

function App() {
  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
          <Route path="/signup" element={!isAuthenticated ? <Signup /> : <Navigate to="/" />} />
          
          <Route path="/" element={isAuthenticated ? <Layout><Dashboard /></Layout> : <Navigate to="/login" />} />
          <Route path="/residents" element={isAuthenticated ? <Layout><Residents /></Layout> : <Navigate to="/login" />} />
          <Route path="/recipes" element={isAuthenticated ? <Layout><Recipes /></Layout> : <Navigate to="/login" />} />
          <Route path="/inventory" element={isAuthenticated ? <Layout><Inventory /></Layout> : <Navigate to="/login" />} />
          <Route path="/meal-plans" element={isAuthenticated ? <Layout><MealPlans /></Layout> : <Navigate to="/login" />} />
          <Route path="/meal-plan-generator" element={isAuthenticated ? <Layout><MealPlanGenerator /></Layout> : <Navigate to="/login" />} />
          <Route path="/shopping-lists" element={isAuthenticated ? <Layout><ShoppingList /></Layout> : <Navigate to="/login" />} />
          <Route path="/reports" element={isAuthenticated ? <Layout><Reports /></Layout> : <Navigate to="/login" />} />
          
          <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/login"} />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
