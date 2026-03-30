import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { useGetHomework } from "@workspace/api-client-react";
import { BookOpen, ChevronRight, Calendar } from "lucide-react";
import { format, parseISO } from "date-fns";

export default function Homework() {
  const { data, isLoading } = useGetHomework();

  // Group by date
  const grouped = data?.entries.reduce((acc, curr) => {
    const date = curr.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(curr);
    return acc;
  }, {} as Record<string, typeof data.entries>) || {};

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Homework" icon={<BookOpen className="w-6 h-6" />} colorClass="from-primary to-teal-600" />
        <StudentInfoCard />

        <div className="px-4 mt-6 space-y-6">
          {isLoading ? (
            Array.from({length: 3}).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-border h-32 animate-pulse" />
            ))
          ) : Object.keys(grouped).length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-border border-dashed">
              <BookOpen className="w-12 h-12 text-muted mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">No homework assigned</p>
            </div>
          ) : (
            Object.entries(grouped).map(([dateStr, entries]) => (
              <div key={dateStr} className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
                <div className="bg-primary/10 px-4 py-3 border-b border-primary/20 flex justify-between items-center">
                  <div className="flex items-center text-primary font-display font-bold">
                    <Calendar className="w-4 h-4 mr-2" />
                    {format(parseISO(dateStr), 'dd MMM yyyy')}
                  </div>
                  <ChevronRight className="w-4 h-4 text-primary" />
                </div>
                <div className="p-4 space-y-4">
                  {entries.map((entry, idx) => (
                    <div key={entry.id} className={idx !== entries.length - 1 ? "border-b border-border/50 pb-4" : ""}>
                      <h4 className="font-semibold text-foreground mb-1">{entry.subject}</h4>
                      {entry.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {entry.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
