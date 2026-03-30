import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { BookOpen, Plus, Trash2, X, Check, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, deleteDoc, doc, orderBy, query, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";

interface HWData {
  id: string;
  date: string;
  subject: string;
  description: string;
  teacherName?: string;
}

export default function TeacherHomework() {
  const { appUser } = useAuth();
  const [items, setItems] = useState<HWData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: "", subject: "", description: "" });
  const [saving, setSaving] = useState(false);

  async function fetchItems() {
    const q = query(collection(db, "homework"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setItems(snap.docs.map(d => ({ id: d.id, ...d.data() } as HWData)));
    setLoading(false);
  }

  useEffect(() => { fetchItems(); }, []);

  async function handleSave() {
    if (!form.date || !form.subject) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "homework"), {
        ...form,
        teacherName: appUser?.name,
        createdAt: serverTimestamp(),
      });
      setShowForm(false);
      setForm({ date: "", subject: "", description: "" });
      fetchItems();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this homework?")) return;
    await deleteDoc(doc(db, "homework", id));
    fetchItems();
  }

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Homework" icon={<BookOpen className="w-6 h-6" />} colorClass="from-orange-400 to-orange-600" />

        <div className="px-4 mt-5">
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <Plus className="w-5 h-5" />
            Add Homework
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-4 mt-4 bg-white rounded-2xl shadow-md border border-border p-4 space-y-3"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">New Homework</h3>
                <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/40" />
              <input placeholder="Subject" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/40" />
              <textarea placeholder="Description" rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400/40 resize-none" />
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-medium flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 space-y-3 pb-8">
          {loading ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />) :
            items.length === 0 ? <div className="text-center py-12 text-muted-foreground">No homework added yet</div> :
            items.map((hw) => (
              <div key={hw.id} className="bg-white rounded-2xl shadow-sm border border-border/60 p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1 mr-2">
                    <h4 className="font-semibold text-foreground">{hw.subject}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{hw.date}</p>
                    {hw.description && <p className="text-sm text-foreground/80 mt-1.5 leading-relaxed">{hw.description}</p>}
                  </div>
                  <button onClick={() => handleDelete(hw.id)} className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          }
        </div>
      </PageTransition>
    </AppLayout>
  );
}
