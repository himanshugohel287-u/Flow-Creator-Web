import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, collection, getDocs, query, where } from "firebase/firestore";
import { GraduationCap, Shield, Check, Loader2 } from "lucide-react";

export default function AdminSetup() {
  const [form, setForm] = useState({ name: "", username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate() {
    if (!form.name || !form.username || !form.password) {
      setError("All fields required");
      return;
    }
    setLoading(true); setError("");
    try {
      const email = `${form.username}@amarnath.school`;
      const cred = await createUserWithEmailAndPassword(auth, email, form.password);
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        name: form.name,
        role: "admin",
        email,
      });
      setDone(true);
    } catch (err: any) {
      if (err.code === "auth/email-already-in-use") setError("Username already taken");
      else setError(err.message || "Failed");
    } finally { setLoading(false); }
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-4">
        <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-sm text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="font-bold text-xl mb-2">Admin Created!</h2>
          <p className="text-muted-foreground text-sm mb-6">You can now log in with your admin credentials.</p>
          <a href="/" className="block w-full py-3 rounded-xl bg-primary text-white font-semibold text-center">Go to Login</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 p-4">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden w-full max-w-sm">
        <div className="bg-gradient-to-br from-primary to-teal-700 p-6 flex flex-col items-center">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-3">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-white font-bold text-xl">Create Admin Account</h1>
          <p className="text-white/70 text-xs mt-1 text-center">First-time setup — create your administrator account</p>
        </div>
        <div className="p-6 space-y-3">
          <input placeholder="Admin Full Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          <input placeholder="Username (e.g. admin)" value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
          {error && <p className="text-xs text-destructive">{error}</p>}
          <button onClick={handleCreate} disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-teal-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg disabled:opacity-60">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Check className="w-5 h-5" />}
            Create Admin
          </button>
          <a href="/" className="block text-center text-xs text-muted-foreground hover:text-primary mt-2">← Back to Login</a>
        </div>
      </div>
    </div>
  );
}
