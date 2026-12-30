import { StudioGate } from "@/components/studio/StudioGate";
import { StudioNav } from "@/components/studio/StudioNav";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <StudioGate>
      <div className="shell">
        <p className="kicker">内容管理</p>
        <StudioNav />
        {children}
      </div>
    </StudioGate>
  );
}
