import React, { useState, useEffect } from 'react';
import { Plus, Search, Loader2 } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import api from '../api/axios';
import ResidentCard from '../components/residents/ResidentCard';
import ResidentForm from '../components/residents/ResidentForm';
import { Dialog, DialogContent } from "../components/ui/dialog";
import { Input } from "../components/ui/input";

export default function Residents() {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingResident, setEditingResident] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchResidents();
  }, []);

  const fetchResidents = async () => {
    try {
      setLoading(true);
      const res = await api.get('/residents');

      if (!Array.isArray(res.data)) {
        console.error("Invalid residents response:", res.data);
        setResidents([]);
        return;
      }

      // 🔥 Normalize backend data properly
      const normalized = res.data.map(r => ({
        ...r,
        allergies: typeof r.allergies === "string"
          ? JSON.parse(r.allergies || "[]")
          : (r.allergies || []),
        medical_conditions: typeof r.medical_conditions === "string"
          ? JSON.parse(r.medical_conditions || "[]")
          : (r.medical_conditions || [])
      }));

      setResidents(normalized);

    } catch (err) {
      console.error("FETCH ERROR:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data) => {
    try {
      if (editingResident) {
        if (!editingResident.id) {
          throw new Error("Resident ID missing");
        }

        await api.put(`/residents/${editingResident.id}`, data);

      } else {
        await api.post('/residents', data);
      }

      await fetchResidents();
      setShowForm(false);
      setEditingResident(null);

    } catch (err) {
      console.error("SAVE FAILED:", err.response?.data || err.message);
    }
  };

  // Search using correct DB fields
  const filtered = residents.filter(r =>
    r.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    String(r.room || "").includes(searchQuery)
  );

  return (
    <div className="p-8 bg-slate-50/30 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900">Residents</h1>
          <p className="text-slate-400 font-medium mt-1">
            Manage resident profiles
          </p>
        </div>

        <button
          onClick={() => {
            setEditingResident(null);
            setShowForm(true);
          }}
          className="bg-[#10b981] text-white px-8 py-4 rounded-[20px] font-bold flex items-center gap-2 shadow-lg hover:bg-emerald-600"
        >
          <Plus size={20} strokeWidth={3} />
          Add Resident
        </button>
      </div>

      {/* Search */}
      <div className="flex gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
          <Input
            placeholder="Search by name or room..."
            className="pl-12 h-14 rounded-2xl border-none bg-white shadow-sm"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 text-slate-300">
          <Loader2 className="animate-spin mb-4" size={40} />
          <p className="font-bold">Loading residents...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map(r => (
            <ResidentCard
              key={r.id}
              resident={r}
              onEdit={(res) => {
                setEditingResident(res);
                setShowForm(true);
              }}
              onPlan={(res) => navigate(`/meal-plan/${res.id}`)}
            />
          ))}
        </div>
      )}

      {/* Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl w-full bg-white rounded-[40px] p-0 border-none shadow-2xl overflow-hidden">
          <div className="p-10">
            <h2 className="text-3xl font-black mb-8">
              {editingResident ? 'Edit Resident' : 'Add New Resident'}
            </h2>

            <div className="max-h-[75vh] overflow-y-auto pr-2">
              <ResidentForm
                resident={editingResident}
                onSave={handleSave}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}