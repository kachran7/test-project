"use client";

import { ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { Header } from "./header";

interface DashboardLayoutProps {
  children: ReactNode;
}

/**
 * Dashboard Layout Component
 *
 * Provides the standard dashboard layout with sidebar and header.
 * Use this as the parent layout for all dashboard pages.
 *
 * @example
 * ```tsx
 * // In app/(dashboard)/layout.tsx
 * export default function Layout({ children }) {
 *   return <DashboardLayout>{children}</DashboardLayout>
 * }
 * ```
 */
export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content area */}
      <div className="flex flex-1 flex-col lg:pl-64">
        {/* Header */}
        <Header />

        {/* Page content */}
        <main className="flex-1 p-6">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
