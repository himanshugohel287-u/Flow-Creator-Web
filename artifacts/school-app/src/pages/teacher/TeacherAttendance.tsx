import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { UserCheck, Plus, X, Check, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, query, orderBy, where, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

interface AttRecord {
  id: string;
  studentName: string;
  date: string;
  status: string;
}

export default function TeacherAttendance() {
  const [records, setRecords] = useState<AttRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ studentName: "", date: new Date().toISOString().split("T")[0], status: "present" });
  const [saving, setSaving] = useState(false);

  async function fetchRecords() {
    const q = query(collection(db, "attendance"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setRecords(snap.docs.map(d => ({ id: d.id, ...d.data() } as AttRecord)));
    setLoading(false);
  }

  useEffect(() => { fetchRecords(); }, []);

  async function handleSave() {
    if (!form.studentName || !form.date) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "attendance"), { ...form, createdAt: serverTimestamp() });
      setShowForm(false);
      setForm({ studentName: "", date: new Date().toISOString().split("T")[0], status: "present" });
      fetchRecords();
    } finally { setSaving(false); }
  }

  const statusColor: Record<string, string> = {
    present: "bg-green-100 text-green-700",
    absent: "bg-red-100 text-red-600",
    holiday: "bg-yellow-100 text-yellow-700",
  };

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Attendance" icon={<UserCheck className="w-6 h-6" />} colorClass="from-green-400 to-green-600" />

        <div className="px-4 mt-5">
          <button onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
            <Plus className="w-5 h-5" />
            Mark Attendance
          </button>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="mx-4 mt-4 bg-white rounded-2xl shadow-md border border-border p-4 space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold">Mark Attendance</h3>
                <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              <input placeholder="Student Name" value={form.studentName} onChange={e => setForm(f => ({ ...f, studentName: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-green-400/40" />
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-green-400/40" />
              <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-green-400/40">
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="holiday">Holiday</option>
              </select>
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 rounded-xl bg-green-500 text-white font-medium flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Save
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 space-y-2 pb-8">
          {loading ? Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-14 bg-white rounded-2xl animate-pulse" />) :
            records.length === 0 ? <div className="text-center py-12 text-muted-foreground">No records yet</div> :
            records.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl shadow-sm border border-border/60 px-4 py-3 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-sm text-foreground">{r.studentName}</h4>
                  <p className="text-xs text-muted-foreground">{r.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusColor[r.status] || "bg-secondary text-foreground"}`}>
                  {r.status}
                </span>
              </div>
            ))
          }
        </div>
      </PageTransition>
    </AppLayout>
  );
}
