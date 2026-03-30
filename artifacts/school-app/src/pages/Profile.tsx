import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { useGetStudentProfile } from "@workspace/api-client-react";
import { User, MapPin, Phone, Mail, CreditCard, Calendar, LogOut } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/AuthContext";

export default function Profile() {
  const { data: profile, isLoading } = useGetStudentProfile();
  const { logout } = useAuth();

  return (
    <AppLayout>
      <PageTransition>
        <PageHeader title="Profile" icon={<User className="w-6 h-6" />} colorClass="from-indigo-400 to-indigo-600" />

        <div className="px-4 mt-6 pb-8">
          {isLoading ? (
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-border h-96 animate-pulse" />
          ) : !profile ? (
            <div className="text-center py-12">Failed to load profile</div>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl shadow-black/5 border border-border/60 overflow-hidden">
              
              <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-purple-500">
                <div className="absolute -bottom-12 left-6">
                  <div className="w-24 h-24 rounded-2xl bg-white p-1.5 shadow-lg rotate-3 transform transition-transform hover:rotate-0">
                    <div className="w-full h-full rounded-xl bg-secondary overflow-hidden">
                      <img 
                        src={`${import.meta.env.BASE_URL}images/avatar-placeholder.png`} 
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-16 pb-6 px-6">
                <h2 className="font-display font-bold text-2xl text-foreground mb-1">{profile.name}</h2>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold border border-indigo-100">
                    Class {profile.standard}
                  </span>
                  <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold border border-purple-100">
                    Section {profile.section}
                  </span>
                </div>

                <div className="space-y-4">
                  <InfoRow icon={Calendar} label="Date of Birth" value={profile.birthDate} />
                  <InfoRow icon={Phone} label="Contact No." value={profile.contactNo} />
                  <InfoRow icon={Mail} label="Email Address" value={profile.email} />
                  <InfoRow icon={MapPin} label="Address" value={profile.address} />
                  <div className="h-px w-full bg-border/60 my-2" />
                  <InfoRow icon={CreditCard} label="Aadhar No." value={profile.aadharNo} />
                  <InfoRow icon={CreditCard} label="Aadhar Dise No." value={profile.aadharDiseNo} />
                </div>
              </div>
              
              <div className="px-6 py-4 bg-secondary/30 border-t border-border/50 text-center">
                <button onClick={logout} className="flex items-center justify-center gap-2 mx-auto text-destructive font-medium text-sm hover:underline">
                  <LogOut className="w-4 h-4" />
                  Logout Account
                </button>
              </div>
            </div>
          )}
        </div>
      </PageTransition>
    </AppLayout>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: any, label: string, value?: string }) {
  if (!value) return null;
  return (
    <div className="flex items-start">
      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center mr-3 mt-0.5 shrink-0">
        <Icon className="w-4 h-4 text-muted-foreground" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground font-medium mb-0.5">{label}</p>
        <p className="text-sm font-medium text-foreground">{value}</p>
      </div>
    </div>
  );
}
