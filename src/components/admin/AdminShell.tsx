"use client";

import React, { useState } from "react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import { AdminSidebar } from "./AdminSidebar";
import { AdminTopbar } from "./AdminTopbar";
import type { AdminRole } from "@/features/admin/auth";

export interface AdminShellProps {
  admin: {
    id: string;
    email: string;
    name: string;
    image?: string | null;
    role: AdminRole;
  };
  children: React.ReactNode;
}

export function AdminShell({ admin, children }: AdminShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground antialiased font-sans">
      <div className="hidden md:flex"><AdminSidebar admin={admin} /></div>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <button type="button" aria-label="Open admin navigation" className="fixed left-3 top-2 z-40 flex size-11 items-center justify-center rounded-lg border border-border bg-card md:hidden"><Menu className="size-5" /></button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 gap-0 p-0">
          <SheetTitle className="sr-only">Admin navigation</SheetTitle>
          <SheetDescription className="sr-only">Choose an area of the admin console.</SheetDescription>
          <div className="flex h-full [&>aside]:w-full" onClick={(event) => {
            const link = (event.target as HTMLElement).closest("a");
            if (link) setMobileOpen(false);
          }}>
            <AdminSidebar key={pathname} admin={admin} />
          </div>
        </SheetContent>
      </Sheet>
      <div className="flex flex-1 flex-col min-w-0">
        <AdminTopbar adminEmail={admin.email} />
        <main id="admin-content" tabIndex={-1} className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
