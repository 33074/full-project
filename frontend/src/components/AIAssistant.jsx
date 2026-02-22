import React, { useState } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles } from 'lucide-react';
import api from '../api/axios';

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'ai', text: 'Hello! I am your MediMorph Assistant. How can I help today?' }]);
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    try {
      const res = await api.post('/ai/ask', { question: input });
      setMessages(prev => [...prev, { role: 'ai', text: res.data.answer }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: "Error connecting to AI service." }]);
    } finally {
      setInput('');
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {isOpen ? (
        <div className="bg-white w-80 h-[450px] rounded-3xl shadow-2xl border-2 border-[#10b981]/20 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-slate-900 p-4 text-white flex justify-between items-center text-sm font-bold">
            <span className="flex items-center gap-2"><Bot size={18}/> MediMorph AI</span>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded-full"><X size={18} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 text-[11px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-2 px-3 rounded-2xl shadow-sm ${m.role === 'user' ? 'bg-[#10b981] text-white' : 'bg-white border text-slate-700'}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendMessage} className="p-3 border-t bg-white flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything..." className="flex-1 bg-slate-100 rounded-xl px-4 py-2 text-xs outline-none focus:ring-1 focus:ring-[#10b981]" />
            <button type="submit" className="bg-[#10b981] text-white p-2 rounded-xl"><Send size={16} /></button>
          </form>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="bg-[#10b981] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform border-4 border-white">
          <MessageSquare size={28} />
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
