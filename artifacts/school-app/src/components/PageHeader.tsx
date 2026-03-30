import { ReactNode } from "react";
import { Bell } from "lucide-react";
import { Link } from "wouter";

interface PageHeaderProps {
  title?: string;
  icon?: ReactNode;
  colorClass?: string;
  showSchoolInfo?: boolean;
}

export function PageHeader({ title, icon, colorClass = "from-primary to-primary", showSchoolInfo = false }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden bg-white shadow-sm rounded-b-[2rem] border-b border-border/50">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl" />
      
      <div className="px-6 pt-12 pb-6 relative z-10">
        <div className="flex justify-between items-start mb-2">
          {showSchoolInfo ? (
            <div>
              <h1 className="font-display font-bold text-xl text-primary leading-tight">
                Amarnath Education <br/> Network
              </h1>
              <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                Ramnagar Society, Nava Thorala, Rajkot - 360003
              </p>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              {icon && (
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${colorClass} text-white shadow-lg`}>
                  {icon}
                </div>
              )}
              <h1 className="font-display font-bold text-2xl text-foreground">
                {title}
              </h1>
            </div>
          )}
          
          <Link href="/notifications" className="relative p-2 rounded-full bg-secondary text-primary hover:bg-primary/10 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-white" />
          </Link>
        </div>
      </div>
    </div>
  );
}
