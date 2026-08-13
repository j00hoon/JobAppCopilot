import { HealthStatus } from "@/components/health-status";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Phase 1 Skeleton
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Job Application Assistant
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          This is the minimum frontend shell. It verifies that the Next.js app
          can reach the FastAPI backend health endpoint.
        </p>
        <div className="mt-6 rounded-xl bg-slate-50 p-4">
          <HealthStatus />
        </div>
      </section>
    </main>
  );
}

