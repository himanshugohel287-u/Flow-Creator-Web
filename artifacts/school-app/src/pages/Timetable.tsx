import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { useGetTimetable } from "@workspace/api-client-react";
import { CalendarDays, Clock, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

type TabType = 'daily' | 'test' | 'exam';

export default function Timetable() {
  const [activeTab, setActiveTab] = useState<TabType>('daily');
  const { data, isLoading } = useGetTimetable({ type: activeTab });

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Time-Table" icon={<CalendarDays className="w-6 h-6" />} colorClass="from-blue-400 to-blue-600" />
        <StudentInfoCard />

        <div className="px-4 mt-6">
          <div className="flex bg-white rounded-xl p-1 shadow-sm border border-border">
            {(['daily', 'test', 'exam'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 py-2.5 text-sm font-medium rounded-lg transition-all capitalize",
                  activeTab === tab 
                    ? "bg-primary text-white shadow-md" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {isLoading ? (
              Array.from({length: 4}).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-border h-24 animate-pulse" />
              ))
            ) : data?.entries.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-border border-dashed">
                <CalendarDays className="w-12 h-12 text-muted mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">No schedule found</p>
              </div>
            ) : (
              data?.entries.map((entry) => (
                <div key={entry.id} className="bg-white rounded-2xl p-4 shadow-sm border border-border/60 hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500 rounded-l-2xl" />
                  
                  <div className="flex justify-between items-start pl-2">
                    <div>
                      <h4 className="font-display font-bold text-lg text-foreground mb-1">
                        {entry.day}
                      </h4>
                      <div className="flex items-center text-sm text-muted-foreground space-x-4">
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1.5 text-blue-500" />
                          {entry.time}
                        </span>
                        <span className="flex items-center font-medium text-foreground">
                          <BookOpen className="w-4 h-4 mr-1.5 text-blue-500" />
                          {entry.subject}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
