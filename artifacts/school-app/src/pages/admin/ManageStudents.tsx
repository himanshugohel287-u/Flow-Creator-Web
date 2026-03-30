import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { GraduationCap, Plus, Pencil, Trash2, X, Check, Loader2 } from "lucide-react";
import { db, auth } from "@/lib/firebase";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where
} from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { motion, AnimatePresence } from "framer-motion";

interface StudentData {
  id: string;
  name: string;
  role: string;
  standard: string;
  section: string;
  email: string;
  contactNo?: string;
}

interface StudentForm {
  name: string;
  username: string;
  password: string;
  standard: string;
  section: string;
  contactNo: string;
}

const EMPTY_FORM: StudentForm = { name: "", username: "", password: "", standard: "", section: "A", contactNo: "" };

export default function ManageStudents() {
  const [students, setStudents] = useState<StudentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<StudentForm>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  async function fetchStudents() {
    const q = query(collection(db, "users"), where("role", "==", "student"));
    const snap = await getDocs(q);
    setStudents(snap.docs.map(d => ({ id: d.id, ...d.data() } as StudentData)));
    setLoading(false);
  }

  useEffect(() => { fetchStudents(); }, []);

  async function handleSave() {
    if (!form.name || !form.standard) {
      setError("Name and standard are required");
      return;
    }
    setSaving(true);
    setError("");
    try {
      if (editId) {
        await updateDoc(doc(db, "users", editId), {
          name: form.name,
          standard: form.standard,
          section: form.section,
          contactNo: form.contactNo,
        });
      } else {
        if (!form.username || !form.password) {
          setError("Username and password are required for new students");
          setSaving(false);
          return;
        }
        const email = `${form.username}@amarnath.school`;
        const cred = await createUserWithEmailAndPassword(auth, email, form.password);
        await addDoc(collection(db, "users"), {
          uid: cred.user.uid,
          name: form.name,
          role: "student",
          email,
          standard: form.standard,
          section: form.section,
          contactNo: form.contactNo,
        });
      }
      setShowForm(false);
      setForm(EMPTY_FORM);
      setEditId(null);
      fetchStudents();
    } catch (err: any) {
      setError(err.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this student?")) return;
    await deleteDoc(doc(db, "users", id));
    fetchStudents();
  }

  function openEdit(s: StudentData) {
    setForm({ name: s.name, username: "", password: "", standard: s.standard, section: s.section, contactNo: s.contactNo || "" });
    setEditId(s.id);
    setShowForm(true);
  }

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Students" icon={<GraduationCap className="w-6 h-6" />} colorClass="from-blue-400 to-blue-600" />

        <div className="px-4 mt-5">
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(EMPTY_FORM); }}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-transform"
          >
            <Plus className="w-5 h-5" />
            Add Student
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
                <h3 className="font-semibold">{editId ? "Edit Student" : "New Student"}</h3>
                <button onClick={() => { setShowForm(false); setError(""); }} className="text-muted-foreground"><X className="w-5 h-5" /></button>
              </div>
              {["name", ...(!editId ? ["username", "password"] : []), "standard", "section", "contactNo"].map((field) => (
                <input
                  key={field}
                  type={field === "password" ? "password" : "text"}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={(form as any)[field]}
                  onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/40"
                />
              ))}
              {error && <p className="text-xs text-destructive">{error}</p>}
              <button
                onClick={handleSave}
                disabled={saving}
                className="w-full py-2.5 rounded-xl bg-blue-500 text-white font-medium flex items-center justify-center gap-2"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {editId ? "Update" : "Save"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 space-y-3 pb-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 bg-white rounded-2xl animate-pulse" />
            ))
          ) : students.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No students added yet</div>
          ) : (
            students.map((s) => (
              <div key={s.id} className="bg-white rounded-2xl shadow-sm border border-border/60 p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-foreground">{s.name}</h4>
                  <p className="text-sm text-muted-foreground">Std: {s.standard} | Sec: {s.section}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => openEdit(s)} className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(s.id)} className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors">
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
