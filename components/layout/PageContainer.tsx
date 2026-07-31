import type { ReactNode } from "react";

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <main className="page-shell">
      <div className="workspace">{children}</div>
    </main>
  );
}
