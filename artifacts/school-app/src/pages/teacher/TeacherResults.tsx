import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { Award, Plus, Trash2, X, Check, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, deleteDoc, doc, orderBy, query, serverTimestamp, where } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

interface ResultData {
  id: string;
  studentName: string;
  date: string;
  subjectName: string;
  marksObtained: number;
  totalMarks: number;
  type: string;
}

const TYPES = ["test", "term1", "term2"];

export default function TeacherResults() {
  const [items, setItems] = useState<ResultData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState("test");
  const [form, setForm] = useState({ studentName: "", date: "", subjectName: "", marksObtained: "", totalMarks: "25", type: "test" });
  const [saving, setSaving] = useState(false);

  async function fetchItems() {
    const q = query(collection(db, "results"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setItems(snap.docs.map(d => ({ id: d.id, ...d.data() } as ResultData)));
    setLoading(false);
  }

  useEffect(() => { fetchItems(); }, []);

  async function handleSave() {
    if (!form.studentName || !form.subjectName || !form.marksObtained) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "results"), {
        ...form,
        marksObtained: parseFloat(form.marksObtained),
        totalMarks: parseFloat(form.totalMarks),
        createdAt: serverTimestamp(),
      });
      setShowForm(false);
      setForm({ studentName: "", date: "", subjectName: "", marksObtained: "", totalMarks: "25", type: "test" });
      fetchItems();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this result?")) return;
    await deleteDoc(doc(db, "results", id));
    fetchItems();
  }

  const filtered = items.filter(r => r.type === activeTab);

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Results" icon={<Award className="w-6 h-6" />} colorClass="from-pink-400 to-pink-600" />

        <div className="px-4 mt-5 flex gap-2">
          {TYPES.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${activeTab === t ? "bg-pink-500 text-white shadow-sm" : "bg-secondary text-muted-foreground"}`}>
              {t === "term1" ? "Term 1" : t === "term2" ? "Term 2" : "Test"}
            </button>
          ))}
        </div>

        <div className="px-4 mt-3">
          <button onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
            <Plus className="w-5 h-5" />
            Add Result
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="mx-4 mt-4 bg-white rounded-2xl shadow-md border border-border p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Add Result</h3>
                <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              {[
                { key: "studentName", placeholder: "Student Name" },
                { key: "date", placeholder: "Date (e.g. 31-01-2026)" },
                { key: "subjectName", placeholder: "Subject Name" },
                { key: "marksObtained", placeholder: "Marks Obtained" },
                { key: "totalMarks", placeholder: "Total Marks" },
              ].map(({ key, placeholder }) => (
                <input key={key} placeholder={placeholder} value={(form as any)[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400/40" />
              ))}
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400/40">
                <option value="test">Test</option>
                <option value="term1">Term 1</option>
                <option value="term2">Term 2</option>
              </select>
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 rounded-xl bg-pink-500 text-white font-medium flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 pb-8">
          {loading ? Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-16 bg-white rounded-2xl animate-pulse mb-2" />) :
            filtered.length === 0 ? <div className="text-center py-12 text-muted-foreground">No results yet</div> : (
              <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-semibold text-foreground/70 text-xs">Student</th>
                      <th className="text-left p-3 font-semibold text-foreground/70 text-xs">Subject</th>
                      <th className="text-center p-3 font-semibold text-foreground/70 text-xs">Marks</th>
                      <th className="p-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((r, i) => (
                      <tr key={r.id} className={i % 2 === 0 ? "bg-white" : "bg-secondary/20"}>
                        <td className="p-3 font-medium text-foreground text-xs">{r.studentName}</td>
                        <td className="p-3 text-muted-foreground text-xs">{r.subjectName}</td>
                        <td className="p-3 text-center font-semibold text-primary text-xs">{r.marksObtained}/{r.totalMarks}</td>
                        <td className="p-3">
                          <button onClick={() => handleDelete(r.id)} className="text-red-400 hover:text-red-600">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }
        </div>
      </PageTransition>
    </AppLayout>
  );
}
