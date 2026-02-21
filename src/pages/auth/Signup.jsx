import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { Leaf } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    if(formData.password !== formData.confirm) return alert("Passwords do not match");
    try {
      await api.post('/auth/signup', formData);
      alert("Account created! Please login.");
      navigate('/login');
    } catch (err) { alert("Registration failed"); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 w-full max-w-md">
        <div className="bg-[#10b981] w-12 h-12 rounded-2xl text-white flex items-center justify-center mx-auto mb-4"><Leaf size={28} /></div>
        <h1 className="text-2xl font-bold text-slate-900 text-center">Create Account</h1>
        <p className="text-slate-400 text-sm mb-8 text-center">Join MT MediMorph today</p>
        <form onSubmit={handleSignup} className="space-y-4">
          <input required placeholder="Full Name" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none" onChange={e => setFormData({...formData, name: e.target.value})} />
          <input required type="email" placeholder="Email" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none" onChange={e => setFormData({...formData, email: e.target.value})} />
          <input required type="password" placeholder="Password" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none" onChange={e => setFormData({...formData, password: e.target.value})} />
          <input required type="password" placeholder="Confirm Password" className="w-full p-4 bg-slate-50 border rounded-2xl outline-none" onChange={e => setFormData({...formData, confirm: e.target.value})} />
          <button type="submit" className="w-full bg-[#10b981] text-white py-4 rounded-2xl font-bold shadow-lg shadow-emerald-50">Sign Up</button>
        </form>
        <p className="mt-8 text-sm text-slate-400 text-center">Already have an account? <Link to="/login" className="text-slate-900 font-bold hover:underline">Login</Link></p>
      </div>
    </div>
  );
};
export default Signup;
