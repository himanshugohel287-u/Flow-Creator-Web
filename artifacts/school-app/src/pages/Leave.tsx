import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { StudentInfoCard } from "@/components/StudentInfoCard";
import { PageTransition } from "@/components/PageTransition";
import { useGetLeaveApplications, useSubmitLeaveApplication } from "@workspace/api-client-react";
import { FileText, Send, Plus, Clock } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useQueryClient } from "@tanstack/react-query";
import { getGetLeaveApplicationsQueryKey } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const leaveSchema = z.object({
  date: z.string().min(1, "Date is required"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type LeaveFormValues = z.infer<typeof leaveSchema>;

export default function Leave() {
  const [showForm, setShowForm] = useState(false);
  const { data: leaves, isLoading } = useGetLeaveApplications();
  const submitMutation = useSubmitLeaveApplication();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const form = useForm<LeaveFormValues>({
    resolver: zodResolver(leaveSchema),
    defaultValues: { date: "", subject: "", message: "" }
  });

  const onSubmit = (values: LeaveFormValues) => {
    submitMutation.mutate({ data: values }, {
      onSuccess: () => {
        toast({ title: "Application Submitted", description: "Your leave application has been sent successfully." });
        queryClient.invalidateQueries({ queryKey: getGetLeaveApplicationsQueryKey() });
        setShowForm(false);
        form.reset();
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to submit application.", variant: "destructive" });
      }
    });
  };

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Raja-Araji" icon={<FileText className="w-6 h-6" />} colorClass="from-accent to-pink-600" />
        <StudentInfoCard />

        <div className="px-4 mt-6">
          {!showForm ? (
            <>
              <button 
                onClick={() => setShowForm(true)}
                className="w-full mb-6 py-4 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-500 text-white shadow-lg shadow-pink-500/25 flex items-center justify-center hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Plus className="w-5 h-5 mr-2" />
                New Leave Application
              </button>

              <h3 className="font-display font-bold text-lg mb-4 text-foreground">Past Applications</h3>
              
              <div className="space-y-4">
                {isLoading ? (
                   <div className="bg-white rounded-2xl p-4 shadow-sm border border-border h-32 animate-pulse" />
                ) : !leaves?.applications.length ? (
                  <div className="text-center py-10 bg-white rounded-2xl border border-border border-dashed">
                    <Clock className="w-10 h-10 text-muted mx-auto mb-3" />
                    <p className="text-muted-foreground">No past applications</p>
                  </div>
                ) : (
                  leaves.applications.map(leave => (
                    <div key={leave.id} className="bg-white rounded-2xl p-4 shadow-sm border border-border/60">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-foreground">{leave.subject || "Leave Request"}</h4>
                        <span className="text-xs font-medium bg-secondary text-primary px-2 py-1 rounded-md">
                          {leave.date}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {leave.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-border/60 mb-8">
              <h3 className="font-display font-bold text-xl mb-6">Write Application</h3>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Date of Leave</label>
                  <input 
                    type="date" 
                    {...form.register("date")}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/30 border border-border text-foreground focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all"
                  />
                  {form.formState.errors.date && <p className="text-red-500 text-xs mt-1">{form.formState.errors.date.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Subject</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Sick Leave"
                    {...form.register("subject")}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/30 border border-border text-foreground focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all"
                  />
                  {form.formState.errors.subject && <p className="text-red-500 text-xs mt-1">{form.formState.errors.subject.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Briefly describe the reason..."
                    {...form.register("message")}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/30 border border-border text-foreground focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all resize-none"
                  />
                  {form.formState.errors.message && <p className="text-red-500 text-xs mt-1">{form.formState.errors.message.message}</p>}
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 py-3.5 rounded-xl font-semibold bg-secondary text-foreground hover:bg-secondary/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="flex-[2] py-3.5 rounded-xl font-semibold bg-gradient-to-r from-accent to-pink-500 text-white shadow-lg shadow-pink-500/25 flex items-center justify-center disabled:opacity-70"
                  >
                    {submitMutation.isPending ? "Sending..." : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Submit Request
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}
