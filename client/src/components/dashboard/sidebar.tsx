"use client"

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const MENU = [
  {
    label: "Tổng quan", href: "/dashboard", icon: (props: any) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}><path d="M3 13h8V3H3v10zM3 21h8v-6H3v6zM13 21h8V11h-8v10zM13 3v6h8V3h-8z" /></svg>
    )
  },
  {
    label: "Danh sách bài tập", href: "/dashboard/exercises", icon: (props: any) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}><path d="M3 3h18v2H3V3zm0 6h18v2H3V9zm0 6h18v2H3v-2z" /></svg>
    )
  },
  {
    label: "Tạo nhóm bài tập", href: "/dashboard/group", icon: (props: any) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}><path d="M3 3h18v2H3V3zm0 6h18v2H3V9zm0 6h18v2H3v-2z" /></svg>
    )
  },
  {
    label: "Thêm bài tập", href: "/dashboard/add", icon: (props: any) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}><path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2h6z" /></svg>
    )
  },
  {
    label: "Quản lý người dùng", href: "/dashboard/users", icon: (props: any) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}><path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" /></svg>
    )
  },
  {
    label: "Báo cáo", href: "/dashboard/reports", icon: (props: any) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" {...props}><path d="M3 3v18h18V3H3zm16 16H5V5h14v14zM7 7h2v10H7V7zm4 3h2v7h-2v-7zm4-4h2v11h-2V6z" /></svg>
    )
  },
];

export default function Sidebar() {
  const pathname = usePathname() || "/";

  return (
    <div>
      {/* Fixed sidebar on large screens */}
      <div className="hidden lg:block">
        <aside className="fixed left-6 top-6 w-64 h-[calc(100vh-48px)]">
          <div className="flex flex-col h-full gap-4">
            <Card>
              <div className="p-4">
                <h2 className="font-semibold text-lg">Admin</h2>
                <p className="text-sm text-muted-foreground mt-1">Quản trị hệ thống</p>
              </div>
            </Card>

            <Card className="flex-1 overflow-auto">
              <div className="p-3">
                <nav className="flex flex-col gap-1">
                  {MENU.map((m) => {
                    // Active: exact match OR prefix match for nested routes (but keep root exact)
                    const active = pathname === m.href || (m.href !== "/dashboard" && pathname.startsWith(m.href));
                    return (
                      <Link
                        key={m.href}
                        href={m.href}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm ${active
                          ? 'bg-linear-to-b from-emerald-50 to-sky-50 border border-border shadow-sm font-medium'
                          : 'hover:bg-muted/10'
                          }`}
                      >
                        <span className="text-muted-foreground">{m.icon({})}</span>
                        <span>{m.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </Card>

            <Card>
              <div className="p-3 flex flex-col gap-2">
                <Button className="bg-pink-700 text-primary-foreground">Tạo bài tập mới</Button>
                <Button variant="outline">Import</Button>
              </div>
            </Card>
          </div>
        </aside>
      </div>

      {/* Top stacked menu for small screens */}
      <div className="lg:hidden">
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Admin</h2>
              <p className="text-sm text-muted-foreground">Quản trị hệ thống</p>
            </div>
            <div>
              <Button variant="ghost">Menu</Button>
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {MENU.map((m) => {
              const active = pathname === m.href || (m.href !== "/dashboard" && pathname.startsWith(m.href));
              return (
                <Link
                  key={m.href}
                  href={m.href}
                  className={`text-sm px-3 py-2 rounded-md ${active ? 'bg-linear-to-b from-emerald-50 to-sky-50 border border-border shadow-sm font-medium' : 'bg-card'
                    }`}
                >
                  {m.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
