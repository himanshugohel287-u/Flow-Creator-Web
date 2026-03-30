import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { useGetAttendance } from "@workspace/api-client-react";
import { UserCheck, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { format, subMonths, addMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

export default function Attendance() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const { data, isLoading } = useGetAttendance({ 
    month: currentDate.getMonth() + 1, 
    year: currentDate.getFullYear() 
  });

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = monthStart; // For simplicity, just starting on the 1st
  const endDate = monthEnd;
  const daysInMonth = eachDayOfInterval({ start: startDate, end: endDate });

  const getDayStatus = (date: Date) => {
    if (!data?.records) return null;
    return data.records.find(r => isSameDay(parseISO(r.date), date))?.status;
  };

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Hajri Patrak" icon={<UserCheck className="w-6 h-6" />} colorClass="from-green-400 to-green-600" />
        <StudentInfoCard />

        <div className="px-4 mt-4">
          <div className="bg-white rounded-3xl shadow-lg border border-border p-5">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <button 
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                className="p-2 rounded-full hover:bg-secondary text-foreground"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="font-display font-bold text-lg">
                {format(currentDate, 'MMMM yyyy')}
              </h3>
              <button 
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                className="p-2 rounded-full hover:bg-secondary text-foreground"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {weekdays.map(day => (
                <div key={day} className="text-center text-xs font-semibold text-muted-foreground pb-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Padding for first day of month */}
              {Array.from({ length: startDate.getDay() }).map((_, i) => (
                <div key={`empty-${i}`} className="h-10" />
              ))}
              
              {daysInMonth.map(day => {
                const status = getDayStatus(day);
                return (
                  <div key={day.toString()} className="flex flex-col items-center justify-center h-12">
                    <span className="text-sm font-medium mb-1">{format(day, 'd')}</span>
                    {status === 'present' && (
                      <span className="w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs flex items-center justify-center font-bold">P</span>
                    )}
                    {status === 'absent' && (
                      <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 text-xs flex items-center justify-center font-bold">A</span>
                    )}
                    {status === 'holiday' && (
                      <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-700 text-xs flex items-center justify-center font-bold">H</span>
                    )}
                    {!status && <span className="w-6 h-6" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats Summary */}
          {data && (
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-green-50 rounded-2xl p-4 text-center border border-green-100">
                <p className="text-xs font-semibold text-green-800 uppercase tracking-wider mb-1">Present</p>
                <p className="font-display text-2xl font-bold text-green-600">{data.totalPresent}</p>
              </div>
              <div className="bg-red-50 rounded-2xl p-4 text-center border border-red-100">
                <p className="text-xs font-semibold text-red-800 uppercase tracking-wider mb-1">Absent</p>
                <p className="font-display text-2xl font-bold text-red-600">{data.totalAbsent}</p>
              </div>
              <div className="bg-blue-50 rounded-2xl p-4 text-center border border-blue-100">
                <p className="text-xs font-semibold text-blue-800 uppercase tracking-wider mb-1">Total</p>
                <p className="font-display text-2xl font-bold text-blue-600">{data.totalDays}</p>
              </div>
            </div>
          )}

          <button className="w-full mt-6 py-4 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-lg shadow-green-500/25 flex items-center justify-center hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0">
            <Download className="w-5 h-5 mr-2" />
            Download Report
          </button>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
