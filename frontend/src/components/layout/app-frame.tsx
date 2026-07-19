import { ReactNode } from "react";
import { TopNav } from "@/components/layout/top-nav";

export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen pb-20 lg:pb-0">
      <TopNav />
      {children}
    </div>
  );
}
