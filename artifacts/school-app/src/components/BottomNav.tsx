import { Link, useRoute } from "wouter";
import { Home, ArrowLeft, Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [isHome] = useRoute("/");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
          
          <button 
            onClick={() => window.history.back()}
            disabled={isHome}
            className={cn(
              "p-2 rounded-full transition-all duration-200",
              isHome 
                ? "opacity-30 cursor-not-allowed text-muted-foreground" 
                : "text-foreground hover:bg-secondary active:scale-95"
            )}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          <Link href="/" className="group relative">
            <div className={cn(
              "p-3 rounded-full transition-all duration-300 transform group-active:scale-95 shadow-lg",
              isHome 
                ? "bg-gradient-to-r from-primary to-primary text-white shadow-primary/30 -translate-y-2" 
                : "bg-white text-primary hover:bg-secondary shadow-black/5"
            )}>
              <Home className={cn("w-6 h-6", isHome && "fill-current")} />
            </div>
            {isHome && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary rounded-full" />
            )}
          </Link>

          <button className="p-2 rounded-full text-foreground hover:bg-secondary transition-all duration-200 active:scale-95">
            <Menu className="w-6 h-6" />
          </button>

        </div>
      </div>
    </div>
  );
}
