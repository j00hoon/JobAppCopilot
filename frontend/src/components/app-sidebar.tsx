"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const navSections: NavSection[] = [
  {
    title: "Jobs",
    items: [
      { href: "/jobs", label: "All Jobs" },
      { href: "/jobs/add", label: "Add Job" },
      { href: "/jobs/import-export", label: "Import & Export" },
    ],
  },
  {
    title: "Documents",
    items: [
      { href: "/documents/resumes", label: "Resumes" },
      { href: "/documents/cover-letters", label: "Cover Letters" },
    ],
  },
  {
    title: "Analytics",
    items: [{ href: "/analytics", label: "Analytics" }],
  },
];

function isItemActive(pathname: string, href: string) {
  return pathname === href;
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden min-h-screen w-[320px] shrink-0 flex-col border-r border-slate-200/80 bg-white/80 px-6 py-8 backdrop-blur xl:flex">
      <Link href="/" className="rounded-2xl border border-slate-200 bg-slate-950 p-5 text-slate-50">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-300">
          Phase 1
        </p>
        <h1 className="mt-3 text-2xl font-semibold leading-tight">
          Job Application Assistant
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Local-first workspace for jobs, documents, and lightweight analytics.
        </p>
      </Link>

      <Separator className="my-6" />

      <nav className="space-y-8">
        {navSections.map((section) => (
          <div key={section.title} className="space-y-3">
            <p className="px-3 text-xs font-semibold uppercase tracking-[0.26em] text-slate-400">
              {section.title}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = isItemActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center rounded-2xl px-3 py-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-slate-950 text-white shadow-[0_18px_50px_-32px_rgba(15,23,42,0.85)]"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                    )}
                  >
                    <span
                      className={cn(
                        "mr-3 h-2.5 w-2.5 rounded-full",
                        active ? "bg-emerald-400" : "bg-slate-300",
                      )}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}

