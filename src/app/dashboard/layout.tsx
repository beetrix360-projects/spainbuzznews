"use client";

import { Suspense, useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { AuthProvider } from "@/components/dashboard/AuthProvider";
import { DashboardProvider } from "@/components/dashboard/DashboardStore";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AuthProvider>
      <DashboardProvider>
        <div className="min-h-screen w-full bg-[#060608] text-white flex">
          <Suspense fallback={<aside className="hidden lg:block w-64 shrink-0 h-screen bg-[#0b0b0d] border-r border-[#1f2024]" />}>
            <DashboardSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
          </Suspense>
          <div className="flex-1 flex flex-col min-w-0">
            <Suspense fallback={<header className="h-16 border-b border-[#1f2024] bg-[#0b0b0d]" />}>
              <DashboardHeader onMenuOpen={() => setMobileOpen(true)} />
            </Suspense>
            <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
              <Suspense fallback={<div className="text-sm text-zinc-400">Loading dashboard…</div>}>
                {children}
              </Suspense>
            </main>
          </div>
        </div>
        <Toaster theme="dark" position="bottom-right" richColors />
      </DashboardProvider>
    </AuthProvider>
  );
}
