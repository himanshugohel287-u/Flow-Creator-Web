import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background pb-28 max-w-md mx-auto relative shadow-2xl overflow-hidden sm:border-x sm:border-border/50">
      {children}
      <BottomNav />
    </div>
  );
}
