import type { ReactNode } from "react";

export function Sidebar({ children }: { children: ReactNode }) {
  return (
    <aside className="sidebar" aria-label="Your security system">
      {children}
    </aside>
  );
}
