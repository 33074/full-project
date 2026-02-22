import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import api from '../../api/axios';
import { Leaf, Lock, Mail } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await api.post('/auth/google', { token: tokenResponse.access_token });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('userEmail', res.data.user.email);
        window.location.href = '/'; 
      } catch (err) { alert("Google Access Denied: Check port 5174 in Cloud Console"); }
    },
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userEmail', email);
      window.location.href = '/';
    } catch (err) { alert("Invalid email or password"); }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 w-full max-w-md text-center">
        <div className="bg-[#10b981] w-12 h-12 rounded-2xl text-white flex items-center justify-center mx-auto mb-4">
          <Leaf size={28} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome Back</h1>
        <p className="text-slate-400 text-sm mb-8">Sign in to MT MediMorph</p>
        
        <button onClick={() => googleLogin()} className="w-full flex items-center justify-center gap-3 border border-slate-200 py-3.5 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-700 mb-6">
          <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" width="20" alt="Google" />
          Continue with Google
        </button>

        <div className="relative mb-6 flex items-center"><div className="flex-grow border-t border-slate-100"></div><span className="px-3 text-[10px] font-black text-slate-300 uppercase">OR</span><div className="flex-grow border-t border-slate-100"></div></div>

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Email Address</label>
            <input type="email" required className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#10b981]" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase ml-2">Password</label>
            <input type="password" required className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#10b981]" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className="text-right"><Link to="/forgot-password" size="sm" className="text-xs font-bold text-[#10b981]">Forgot password?</Link></div>
          <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all">Sign in</button>
        </form>
        <p className="mt-8 text-sm text-slate-400">Need an account? <Link to="/signup" className="text-slate-900 font-bold hover:underline">Sign up</Link></p>
      </div>
    </div>
  );
};
export default Login;
