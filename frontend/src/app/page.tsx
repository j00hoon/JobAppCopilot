import { PageIntro } from "@/components/page-intro";
import { HealthStatus } from "@/components/health-status";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <PageIntro
        eyebrow="Phase 1 Layout"
        title="Job Application Assistant"
        description="This desktop-first shell sets up the initial navigation and verifies that the frontend can reach the FastAPI backend."
      />
      <section className="max-w-4xl rounded-[28px] border border-slate-200/80 bg-white/90 p-8 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.45)] backdrop-blur">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
          <HealthStatus />
        </div>
      </section>
    </div>
  );
}
