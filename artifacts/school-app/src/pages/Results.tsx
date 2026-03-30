import { useState } from "react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { useGetResults } from "@workspace/api-client-react";
import { Award, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type ResultTab = 'test' | 'term1' | 'term2';

export default function Results() {
  const [activeTab, setActiveTab] = useState<ResultTab>('test');
  const { data, isLoading } = useGetResults({ type: activeTab });

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Parinaam" icon={<Award className="w-6 h-6" />} colorClass="from-purple-400 to-purple-600" />
        <StudentInfoCard />

        <div className="px-4 mt-6">
          <div className="flex bg-white rounded-xl p-1 shadow-sm border border-border">
            {(['test', 'term1', 'term2'] as ResultTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex-1 py-2.5 text-sm font-medium rounded-lg transition-all capitalize",
                  activeTab === tab 
                    ? "bg-purple-500 text-white shadow-md" 
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                {tab === 'test' ? 'Test' : tab === 'term1' ? 'Term-1' : 'Term-2'}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {isLoading ? (
               <div className="bg-white rounded-2xl p-4 shadow-sm border border-border h-64 animate-pulse" />
            ) : !data || data.results.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-border border-dashed">
                <Award className="w-12 h-12 text-muted mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">No results published yet</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase font-semibold">
                    <tr>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Subject</th>
                      <th className="px-4 py-3 text-right">Marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.results.map((result, idx) => {
                      const percentage = (result.marksObtained / result.totalMarks) * 100;
                      const isGood = percentage >= 35;
                      
                      return (
                        <tr key={result.id} className="border-b border-border/50 last:border-0 hover:bg-secondary/20">
                          <td className="px-4 py-4 whitespace-nowrap text-muted-foreground">
                            {result.date}
                          </td>
                          <td className="px-4 py-4 font-medium text-foreground">
                            {result.subjectName}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <span className={cn(
                                "font-bold",
                                isGood ? "text-green-600" : "text-red-500"
                              )}>
                                {result.marksObtained}
                              </span>
                              <span className="text-muted-foreground text-xs">/ {result.totalMarks}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          
          {!isLoading && data && data.results.length > 0 && (
             <div className="mt-6 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-5 text-white shadow-lg shadow-purple-500/20 flex items-center justify-between">
               <div>
                 <p className="text-purple-100 text-sm font-medium mb-1">Overall Performance</p>
                 <h3 className="font-display text-2xl font-bold">Excellent</h3>
               </div>
               <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                 <TrendingUp className="w-6 h-6 text-white" />
               </div>
             </div>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
