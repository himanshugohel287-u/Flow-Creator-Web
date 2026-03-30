import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { Link } from "wouter";
import { CalendarDays, UserCheck, BookOpen, IndianRupee, Award, User, FileText, Video, Bell } from "lucide-react";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { motion } from "framer-motion";

const MENU_ITEMS = [
  { path: "/timetable", icon: CalendarDays, label: "ટાઈમ-ટેબલ", color: "from-blue-400 to-blue-600", shadow: "shadow-blue-500/20" },
  { path: "/attendance", icon: UserCheck, label: "હાજરી", color: "from-green-400 to-green-600", shadow: "shadow-green-500/20" },
  { path: "/homework", icon: BookOpen, label: "હોમવર્ક", color: "from-primary to-teal-600", shadow: "shadow-teal-500/20" },
  { path: "/fees", icon: IndianRupee, label: "ફી", color: "from-orange-400 to-orange-600", shadow: "shadow-orange-500/20" },
  { path: "/results", icon: Award, label: "પરિણામ", color: "from-purple-400 to-purple-600", shadow: "shadow-purple-500/20" },
  { path: "/profile", icon: User, label: "પ્રોફાઈલ", color: "from-indigo-400 to-indigo-600", shadow: "shadow-indigo-500/20" },
  { path: "/leave", icon: FileText, label: "રજા-અરજી", color: "from-accent to-pink-600", shadow: "shadow-pink-500/20" },
  { path: "/live-class", icon: Video, label: "લાઈવ ક્લાસ", color: "from-red-400 to-red-600", shadow: "shadow-red-500/20" },
  { path: "/notifications", icon: Bell, label: "નોટિફિકેશન", color: "from-yellow-400 to-yellow-600", shadow: "shadow-yellow-500/20" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export default function Dashboard() {
  return (
    <AppLayout>
      <PageTransition>
        <PageHeader showSchoolInfo />
        <StudentInfoCard />

        <div className="px-4 mt-6">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-3 gap-4"
          >
            {MENU_ITEMS.map((menu, i) => (
              <motion.div key={i} variants={item}>
                <Link href={menu.path} className="flex flex-col items-center group">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${menu.color} text-white flex items-center justify-center shadow-lg ${menu.shadow} transform transition-transform duration-200 group-hover:scale-105 group-hover:-translate-y-1 group-active:scale-95`}>
                    <menu.icon className="w-8 h-8 opacity-90" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-foreground text-center">
                    {menu.label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-8 px-4 mb-8">
          <div className="rounded-3xl overflow-hidden shadow-lg h-40 relative group">
            <img 
              src={`${import.meta.env.BASE_URL}images/school-building.png`} 
              alt="School Campus"
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <h3 className="text-white font-display font-bold text-lg">Welcome to<br/>Amarnath Network</h3>
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
