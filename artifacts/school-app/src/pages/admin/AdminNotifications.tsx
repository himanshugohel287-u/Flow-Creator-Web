import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { PageHeader } from "@/components/PageHeader";
import { Bell, Plus, Trash2, X, Check, Loader2 } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, deleteDoc, doc, orderBy, query, serverTimestamp } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

interface NotifData {
  id: string;
  title: string;
  message: string;
  date: string;
  time: string;
}

export default function AdminNotifications() {
  const [notifs, setNotifs] = useState<NotifData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", message: "" });
  const [saving, setSaving] = useState(false);

  async function fetchNotifs() {
    const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setNotifs(snap.docs.map(d => ({ id: d.id, ...d.data() } as NotifData)));
    setLoading(false);
  }

  useEffect(() => { fetchNotifs(); }, []);

  async function handleSave() {
    if (!form.title || !form.message) return;
    setSaving(true);
    try {
      const now = new Date();
      await addDoc(collection(db, "notifications"), {
        title: form.title,
        message: form.message,
        date: now.toLocaleDateString("en-GB").replace(/\//g, "-"),
        time: now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
        createdAt: serverTimestamp(),
      });
      setShowForm(false);
      setForm({ title: "", message: "" });
      fetchNotifs();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this notification?")) return;
    await deleteDoc(doc(db, "notifications", id));
    fetchNotifs();
  }

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Notifications" icon={<Bell className="w-6 h-6" />} colorClass="from-yellow-400 to-yellow-600" />

        <div className="px-4 mt-5">
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-semibold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
          >
            <Plus className="w-5 h-5" />
            Send Notification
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
                <h3 className="font-semibold">New Notification</h3>
                <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-muted-foreground" /></button>
              </div>
              <input
                placeholder="Title"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40"
              />
              <textarea
                placeholder="Message"
                rows={3}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-xl border border-border bg-secondary/40 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400/40 resize-none"
              />
              <button onClick={handleSave} disabled={saving} className="w-full py-2.5 rounded-xl bg-yellow-500 text-white font-medium flex items-center justify-center gap-2">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                Send
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="px-4 mt-4 space-y-3 pb-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-24 bg-white rounded-2xl animate-pulse" />)
          ) : notifs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">No notifications sent yet</div>
          ) : (
            notifs.map((n) => (
              <div key={n.id} className="bg-white rounded-2xl shadow-sm border border-border/60 p-4">
                <div className="flex justify-between items-start">
                  <div className="flex-1 mr-2">
                    <h4 className="font-semibold text-foreground text-sm">{n.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.date} · {n.time}</p>
                    <p className="text-sm text-foreground mt-2 leading-relaxed">{n.message}</p>
                  </div>
                  <button onClick={() => handleDelete(n.id)} className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 shrink-0">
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
