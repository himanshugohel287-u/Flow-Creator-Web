import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { CalendarDays, Plus, Trash2, X, Check, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, deleteDoc, doc, orderBy, query, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

interface TTEntry {
  id: string;
  day: string;
  time: string;
  subject: string;
  type: string;
}

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const TYPES = ["daily","test","exam"];

export default function TeacherTimetable() {
  const [items, setItems] = useState<TTEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [activeType, setActiveType] = useState("daily");
  const [form, setForm] = useState({ day: "Monday", time: "", subject: "", type: "daily" });
  const [saving, setSaving] = useState(false);

  async function fetchItems() {
    const q = query(collection(db, "timetable"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setItems(snap.docs.map(d => ({ id: d.id, ...d.data() } as TTEntry)));
    setLoading(false);
  }

  useEffect(() => { fetchItems(); }, []);

  async function handleSave() {
    if (!form.time || !form.subject) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "timetable"), { ...form, createdAt: serverTimestamp() });
      setShowForm(false);
      setForm({ day: "Monday", time: "", subject: "", type: "daily" });
      fetchItems();
    } finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this entry?")) return;
    await deleteDoc(doc(db, "timetable", id));
    fetchItems();
  }

  const filtered = items.filter(e => e.type === activeType);
  const grouped = filtered.reduce((acc, e) => {
    if (!acc[e.day]) acc[e.day] = [];
    acc[e.day].push(e);
    return acc;
  }, {} as Record<string, TTEntry[]>);

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Timetable" icon={<CalendarDays className="w-6 h-6" />} colorClass="from-teal-400 to-teal-600" />

        <div className="px-4 mt-5 flex gap-2">
          {TYPES.map(t => (
            <button key={t} onClick={() => setActiveType(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium capitalize transition-colors ${activeType === t ? "bg-teal-500 text-white" : "bg-secondary text-muted-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="px-4 mt-3">
          <button onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
            <Plus className="w-5 h-5" />
            Add Entry
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="mx-4 mt-4 bg-white rounded-2xl shadow-md border border-border p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">New Entry</h3>
                <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              <select value={form.day} onChange={e => setForm(f => ({ ...f, day: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400/40">
                {DAYS.map(d => <option key={d}>{d}</option>)}
              </select>
              <input placeholder="Time (e.g. 08:30)" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400/40" />
              <input placeholder="Subject" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400/40" />
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400/40">
                {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 rounded-xl bg-teal-500 text-white font-medium flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 space-y-4 pb-8">
          {loading ? Array.from({ length: 2 }).map((_, i) => <div key={i} className="h-32 bg-white rounded-2xl animate-pulse" />) :
            Object.keys(grouped).length === 0 ? <div className="text-center py-12 text-muted-foreground">No entries yet</div> :
            DAYS.filter(d => grouped[d]).map(day => (
              <div key={day} className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
                <div className="bg-teal-500/10 px-4 py-2.5 border-b border-teal-500/20">
                  <h3 className="font-display font-bold text-teal-700">{day}</h3>
                </div>
                <table className="w-full text-sm">
                  <thead className="bg-secondary/30"><tr>
                    <th className="text-left p-3 text-xs font-semibold text-foreground/60">Time</th>
                    <th className="text-left p-3 text-xs font-semibold text-foreground/60">Subject</th>
                    <th className="p-3"></th>
                  </tr></thead>
                  <tbody>
                    {grouped[day].map((e) => (
                      <tr key={e.id} className="border-t border-border/40">
                        <td className="p-3 font-medium text-foreground">{e.time}</td>
                        <td className="p-3 text-muted-foreground">{e.subject}</td>
                        <td className="p-3">
                          <button onClick={() => handleDelete(e.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))
          }
        </div>
      </PageTransition>
    </AppLayout>
  );
}
