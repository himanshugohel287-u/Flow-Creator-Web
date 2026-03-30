import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Users, GraduationCap, BookOpen, CalendarDays, Award, Bell,
  UserCheck, LogOut, Settings, BarChart2
} from "lucide-react";

const ADMIN_MENU = [
  { path: "/admin/students", icon: GraduationCap, label: "Students", color: "from-blue-400 to-blue-600", count: null },
  { path: "/admin/teachers", icon: Users, label: "Teachers", color: "from-purple-400 to-purple-600", count: null },
  { path: "/admin/timetable", icon: CalendarDays, label: "Timetable", color: "from-teal-400 to-teal-600", count: null },
  { path: "/admin/homework", icon: BookOpen, label: "Homework", color: "from-orange-400 to-orange-600", count: null },
  { path: "/admin/results", icon: Award, label: "Results", color: "from-pink-400 to-pink-600", count: null },
  { path: "/admin/attendance", icon: UserCheck, label: "Attendance", color: "from-green-400 to-green-600", count: null },
  { path: "/admin/notifications", icon: Bell, label: "Notifications", color: "from-yellow-400 to-yellow-600", count: null },
  { path: "/admin/fees", icon: BarChart2, label: "Fees", color: "from-indigo-400 to-indigo-600", count: null },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } }
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function AdminDashboard() {
  const { appUser, logout } = useAuth();

  return (
    <AppLayout>
      <PageTransition>
        {/* Header */}
        <div className="bg-gradient-to-br from-primary to-teal-700 px-6 pt-12 pb-8 rounded-b-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 -ml-12 mb-4" />
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-white/70 text-sm font-medium uppercase tracking-wider">Admin Panel</span>
                <h1 className="text-white font-display font-bold text-2xl mt-1">{appUser?.name}</h1>
                <span className="inline-block mt-1.5 px-3 py-1 bg-white/20 rounded-full text-white/90 text-xs font-medium">
                  Administrator
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 transition-colors active:scale-95"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="px-4 mt-6">
          <h2 className="font-display font-semibold text-foreground text-lg mb-4">Manage</h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-3 gap-4"
          >
            {ADMIN_MENU.map((menu, i) => (
              <motion.div key={i} variants={item}>
                <Link href={menu.path} className="flex flex-col items-center group">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${menu.color} text-white flex items-center justify-center shadow-lg transform transition-transform duration-200 group-hover:scale-105 group-hover:-translate-y-1 group-active:scale-95`}>
                    <menu.icon className="w-8 h-8 opacity-90" />
                  </div>
                  <span className="mt-2.5 text-sm font-medium text-foreground text-center">{menu.label}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Info */}
        <div className="mx-4 mt-6 mb-6 p-4 rounded-2xl bg-white shadow-sm border border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Settings className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground">Full Admin Access</h3>
              <p className="text-xs text-muted-foreground">Manage all school data and users</p>
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
