import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { useGetFees } from "@workspace/api-client-react";
import { IndianRupee, Receipt, CheckCircle2 } from "lucide-react";

export default function Fees() {
  const { data, isLoading } = useGetFees();

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Fees Details" icon={<IndianRupee className="w-6 h-6" />} colorClass="from-orange-400 to-orange-600" />
        <StudentInfoCard />

        <div className="px-4 mt-6 space-y-6">
          {isLoading ? (
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-border h-64 animate-pulse" />
          ) : !data ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-border border-dashed">
              <IndianRupee className="w-12 h-12 text-muted mx-auto mb-3" />
              <p className="text-muted-foreground font-medium">No fees data available</p>
            </div>
          ) : (
            <>
              {/* Fees List */}
              <div className="bg-white rounded-2xl shadow-sm border border-border/60 overflow-hidden">
                <div className="bg-orange-50 px-4 py-3 border-b border-orange-100 flex items-center">
                  <Receipt className="w-5 h-5 text-orange-500 mr-2" />
                  <h3 className="font-display font-bold text-orange-800">Transaction History</h3>
                </div>
                <div className="divide-y divide-border/50">
                  {data.fees.map((fee) => (
                    <div key={fee.id} className="p-4 flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">{fee.feeType}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{fee.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground">₹{fee.amount.toLocaleString()}</p>
                        {fee.discount > 0 && (
                          <p className="text-xs text-green-600">Discount: ₹{fee.discount}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fees Summary */}
              <div className="bg-white rounded-2xl shadow-sm border border-border/60 p-5">
                <h3 className="font-display font-bold text-lg mb-4">Fees Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Compulsory Fees</span>
                    <span className="font-medium">₹{data.report.compulsory.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Optional Fees</span>
                    <span className="font-medium">₹{data.report.optional.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-border/50 text-green-600">
                    <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-1.5"/> Total Paid</span>
                    <span className="font-bold">₹{data.report.paid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 bg-secondary/30 -mx-5 px-5 mt-2 rounded-b-2xl">
                    <span className="font-bold text-foreground">Balance Due</span>
                    <span className="font-display font-bold text-xl text-red-500">₹{data.report.balance.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <button className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25 flex items-center justify-center hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0">
                Pay Online Now
              </button>
            </>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
