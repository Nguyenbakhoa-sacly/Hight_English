"use client"

import React from "react";
import { DashboardProvider } from "./context";
import Sidebar from "@/components/dashboard/sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardProvider>
      <div className="min-h-screen bg-linear-to-b from-neutral-50 to-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="lg:flex lg:items-start">
            <Sidebar />

            <div className="w-full lg:ml-72">{/* reserve space for the fixed sidebar (w-64 + left margin) */}
              <main className="space-y-6">{children}</main>
            </div>
          </div>
        </div>
      </div>
    </DashboardProvider>
  );
}
