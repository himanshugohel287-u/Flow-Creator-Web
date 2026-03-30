import { AppLayout } from "@/components/AppLayout";
import { PageTransition } from "@/components/PageTransition";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { CalendarDays, BookOpen, Award, UserCheck, LogOut, Briefcase } from "lucide-react";

const TEACHER_MENU = [
  { path: "/teacher/timetable", icon: CalendarDays, label: "Timetable", color: "from-teal-400 to-teal-600" },
  { path: "/teacher/homework", icon: BookOpen, label: "Homework", color: "from-orange-400 to-orange-600" },
  { path: "/teacher/results", icon: Award, label: "Results", color: "from-pink-400 to-pink-600" },
  { path: "/teacher/attendance", icon: UserCheck, label: "Attendance", color: "from-green-400 to-green-600" },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } };

export default function TeacherDashboard() {
  const { appUser, logout } = useAuth();

  return (
    <AppLayout>
      <PageTransition>
        <div className="bg-gradient-to-br from-orange-500 to-pink-600 px-6 pt-12 pb-8 rounded-b-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/10 -mr-16 -mt-16" />
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-white/70 text-sm font-medium uppercase tracking-wider">Teacher Panel</span>
                <h1 className="text-white font-display font-bold text-2xl mt-1">{appUser?.name}</h1>
                {appUser?.assignedClass && (
                  <span className="inline-block mt-1.5 px-3 py-1 bg-white/20 rounded-full text-white/90 text-xs font-medium">
                    Class: {appUser.assignedClass}
                  </span>
                )}
              </div>
              <button onClick={logout} className="p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 transition-colors active:scale-95">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 mt-6">
          <h2 className="font-display font-semibold text-foreground text-lg mb-4">Manage Your Class</h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 gap-4"
          >
            {TEACHER_MENU.map((menu, i) => (
              <motion.div key={i} variants={item}>
                <Link href={menu.path} className="flex flex-col items-center group bg-white rounded-2xl p-5 shadow-sm border border-border/60 hover:shadow-md transition-shadow">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${menu.color} text-white flex items-center justify-center shadow-lg transform transition-transform duration-200 group-hover:scale-105 group-active:scale-95`}>
                    <menu.icon className="w-7 h-7 opacity-90" />
                  </div>
                  <span className="mt-3 font-semibold text-foreground text-center">{menu.label}</span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mx-4 mt-6 mb-6 p-4 rounded-2xl bg-white shadow-sm border border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-foreground">Teacher Access</h3>
              <p className="text-xs text-muted-foreground">
                {appUser?.subjects?.length ? `Subjects: ${appUser.subjects.join(", ")}` : "Upload timetable, homework & results"}
              </p>
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
