import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { Users, Plus, Pencil, Trash2, X, Check, Loader2 } from "lucide-react";
import { db, auth } from "@/lib/firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";

interface TeacherData {
  id: string;
  name: string;
  email: string;
  assignedClass?: string;
  subjects?: string[];
}

interface TeacherForm {
  name: string;
  username: string;
  password: string;
  assignedClass: string;
  subjects: string;
}

const EMPTY: TeacherForm = { name: "", username: "", password: "", assignedClass: "", subjects: "" };

export default function ManageTeachers() {
  const [teachers, setTeachers] = useState<TeacherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<TeacherForm>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  async function fetchTeachers() {
    const q = query(collection(db, "users"), where("role", "==", "teacher"));
    const snap = await getDocs(q);
    setTeachers(snap.docs.map(d => ({ id: d.id, ...d.data() } as TeacherData)));
    setLoading(false);
  }

  useEffect(() => { fetchTeachers(); }, []);

  async function handleSave() {
    if (!form.name) { setError("Name is required"); return; }
    setSaving(true); setError("");
    try {
      if (editId) {
        await updateDoc(doc(db, "users", editId), {
          name: form.name,
          assignedClass: form.assignedClass,
          subjects: form.subjects.split(",").map(s => s.trim()).filter(Boolean),
        });
      } else {
        if (!form.username || !form.password) { setError("Username and password required"); setSaving(false); return; }
        const email = `${form.username}@amarnath.school`;
        const cred = await createUserWithEmailAndPassword(auth, email, form.password);
        await addDoc(collection(db, "users"), {
          uid: cred.user.uid,
          name: form.name,
          role: "teacher",
          email,
          assignedClass: form.assignedClass,
          subjects: form.subjects.split(",").map(s => s.trim()).filter(Boolean),
        });
      }
      setShowForm(false); setForm(EMPTY); setEditId(null);
      fetchTeachers();
    } catch (err: any) {
      setError(err.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this teacher?")) return;
    await deleteDoc(doc(db, "users", id));
    fetchTeachers();
  }

  function openEdit(t: TeacherData) {
    setForm({ name: t.name, username: "", password: "", assignedClass: t.assignedClass || "", subjects: (t.subjects || []).join(", ") });
    setEditId(t.id); setShowForm(true);
  }

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Teachers" icon={<Users className="w-6 h-6" />} colorClass="from-purple-400 to-purple-600" />

        <div className="px-4 mt-5">
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY); }}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <Plus className="w-5 h-5" />
            Add Teacher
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
                <h3 className="font-semibold">{editId ? "Edit Teacher" : "New Teacher"}</h3>
                <button onClick={() => { setShowForm(false); setError(""); }}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              {["name", ...(!editId ? ["username", "password"] : []), "assignedClass", "subjects"].map((field) => (
                <input
                  key={field}
                  type={field === "password" ? "password" : "text"}
                  placeholder={field === "subjects" ? "Subjects (comma separated)" : field.charAt(0).toUpperCase() + field.slice(1)}
                  value={(form as any)[field]}
                  onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400/40"
                />
              ))}
              {error && <p className="text-xs text-destructive">{error}</p>}
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 rounded-xl bg-purple-500 text-white font-medium flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {editId ? "Update" : "Save"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 space-y-3 pb-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-20 bg-white rounded-2xl animate-pulse" />)
          ) : teachers.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No teachers added yet</div>
          ) : (
            teachers.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl shadow-sm border border-border/60 p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-foreground">{t.name}</h4>
                  <p className="text-sm text-muted-foreground">Class: {t.assignedClass || "—"}</p>
                  {t.subjects && t.subjects.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-0.5">{t.subjects.join(", ")}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(t)} className="p-2 rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(t.id)} className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
