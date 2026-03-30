import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { Video, PlayCircle } from "lucide-react";

export default function LiveClass() {
  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Live Class" icon={<Video className="w-6 h-6" />} colorClass="from-red-400 to-red-600" />
        <StudentInfoCard />

        <div className="px-4 mt-6">
          <div className="bg-black rounded-3xl overflow-hidden shadow-xl shadow-red-900/10 relative aspect-video flex items-center justify-center group cursor-pointer border border-border">
            <img 
              src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80" 
              alt="Classroom placeholder"
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-40 transition-opacity"
            />
            <div className="relative z-10 w-16 h-16 rounded-full bg-red-500/90 text-white flex items-center justify-center backdrop-blur-md transform transition-transform group-hover:scale-110">
              <PlayCircle className="w-8 h-8 ml-1" />
            </div>
            <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse mr-1.5" />
              LIVE
            </div>
          </div>

          <div className="mt-6 bg-white p-5 rounded-2xl border border-border shadow-sm">
            <h3 className="font-display font-bold text-lg mb-2">Mathematics - Algebra</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Today's session covers Chapter 4 linear equations. Make sure you have your notebook ready.
            </p>
            <div className="flex items-center text-sm font-medium text-foreground bg-secondary px-3 py-2 rounded-lg w-fit">
              <span className="text-muted-foreground mr-2">Teacher:</span>
              Mr. Sharma
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
