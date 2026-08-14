import type { Metadata } from "next";
import "./globals.css";
import { AppSidebar } from "@/components/app-sidebar";

export const metadata: Metadata = {
  title: "Job Application Assistant",
  description: "Local-first job application assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.04),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#eef2f7_100%)]">
          <div className="mx-auto flex min-h-screen w-full max-w-[1600px]">
            <AppSidebar />
            <div className="flex min-h-screen flex-1 flex-col">
              <main className="flex-1 p-8">{children}</main>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
