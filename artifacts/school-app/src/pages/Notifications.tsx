import { useState, useEffect } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { Bell, Clock } from "lucide-react";
import { db } from "@/lib/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

interface NotifItem {
  id: string;
  title: string;
  date: string;
  message: string;
  time: string;
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<NotifItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFromFirestore() {
      try {
        const q = query(collection(db, "notifications"), orderBy("createdAt", "desc"));
        const snap = await getDocs(q);
        if (!snap.empty) {
          setNotifications(snap.docs.map(d => ({ id: d.id, ...d.data() } as NotifItem)));
          setLoading(false);
          return;
        }
      } catch {}
      // Fallback to local API
      try {
        const res = await fetch("/api/notifications");
        const data = await res.json();
        setNotifications(data.notifications || []);
      } catch {}
      setLoading(false);
    }
    fetchFromFirestore();
  }, []);

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Notifications" icon={<Bell className="w-6 h-6" />} colorClass="from-yellow-400 to-yellow-600" />

        <div className="px-4 mt-6 pb-8 space-y-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-border h-28 animate-pulse" />
            ))
          ) : !notifications.length ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-border border-dashed mt-4">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display font-bold text-lg mb-1">All Caught Up!</h3>
              <p className="text-muted-foreground">You have no new notifications.</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div key={notif.id} className="bg-white rounded-2xl p-5 shadow-sm border border-border/60 relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-yellow-400" />
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-foreground pr-4 leading-tight">{notif.title}</h4>
                  <span className="text-[10px] font-medium text-muted-foreground whitespace-nowrap bg-secondary px-2 py-1 rounded-full flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {notif.date}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {notif.message}
                </p>
              </div>
            ))
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
