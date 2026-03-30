import { useGetStudentProfile } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { User } from "lucide-react";

export function StudentInfoCard() {
  const { data: profile, isLoading } = useGetStudentProfile();

  if (isLoading) {
    return (
      <div className="mx-4 my-4 p-4 rounded-2xl bg-white shadow-sm border border-border/50 flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="mx-4 my-4 p-4 rounded-2xl bg-white shadow-md shadow-primary/5 border border-primary/10 flex items-center space-x-4">
      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent p-0.5 shadow-inner">
        <div className="h-full w-full rounded-full bg-white flex items-center justify-center overflow-hidden">
          <img 
            src={`${import.meta.env.BASE_URL}images/avatar-placeholder.png`} 
            alt="Student Avatar"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
              // fallback icon
            }}
          />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-semibold text-base text-foreground truncate">
          {profile.name}
        </h3>
        <p className="text-sm text-muted-foreground truncate">
          Std: <span className="font-medium text-primary">{profile.standard}</span> | Sec: {profile.section}
        </p>
      </div>
    </div>
  );
}
