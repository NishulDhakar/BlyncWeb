"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Form from "next/form";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Gamepad2,
  FileQuestion,
  LineChart,
  Medal,
  Settings,
  Search,
  Menu,
  LogOut,
  Crown,
  PanelLeftOpen,
  PanelLeft,
  Trophy,
  Mic,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navbarConfig } from "@/data/Header";
import { useUser } from "@/context/UserContext";
import { signOut } from "@/features/auth/actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import NotificationBar from "@/components/common/NotificationBar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ThemeToggle from "@/components/common/ThemeToggle";
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Games", href: "/dashboard/games", icon: Gamepad2 },
  { label: "Companies", href: "/dashboard/companies", icon: Building2 },
  { label: "Progress", href: "/dashboard/profile", icon: LineChart },
  { label: "Achievements", href: "/dashboard/achievements", icon: Medal },
] as const;

const MORE_ITEMS = [
  { label: "Communication", href: "/dashboard/communication", icon: Mic },
  { label: "Mock Tests", href: "/dashboard/mock-tests", icon: FileQuestion },
  { label: "Leaderboard", href: "/dashboard/leaderboard", icon: Trophy },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  item,
  pathname,
  isCollapsed = false,
  onClick,
}: {
  item: { label: string; href: string; icon: React.ComponentType<{ className?: string }> };
  pathname: string;
  isCollapsed?: boolean;
  onClick?: () => void;
}) {
  const active = isActive(pathname, item.href);
  const Icon = item.icon;

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Link
            href={item.href}
            onClick={onClick}
            className={cn(
              "flex size-11 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "bg-primary/8 text-primary font-semibold"
                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            )}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
          >
            <Icon className="h-4 w-4 shrink-0" />
          </Link>
        </TooltipTrigger>
        <TooltipContent side="right" sideOffset={12}>
          <span>{item.label}</span>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-primary/8 text-primary font-semibold"
          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{item.label}</span>
    </Link>
  );
}

function SidebarInner({
  pathname,
  isCollapsed = false,
  onToggleCollapse,
  onNavigate,
}: {
  pathname: string;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
}) {
  const user = useUser();

  return (
    <div className="flex min-h-full flex-col justify-between gap-6">
      <div>
        {/* Logo / Header */}
        {isCollapsed ? (
          <div className="flex flex-col items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="/"
                  className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted cursor-pointer"
                  onClick={onNavigate}
                >
                  <div className="relative h-7 w-7 shrink-0">
                    <Image
                      src={navbarConfig.logo.src}
                      alt="Blync"
                      fill
                      className="object-contain"
                    />
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right" sideOffset={12}>
                <span>Blync</span>
              </TooltipContent>
            </Tooltip>

            {onToggleCollapse && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={onToggleCollapse}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
                    aria-label="Expand sidebar (⌘B)"
                  >
                    <PanelLeftOpen className="h-4 w-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={12}>
                  <span>Expand sidebar (⌘B)</span>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-between px-1 py-1">
            <Link
              href="/"
              className="flex items-center gap-2.5 min-w-0 cursor-pointer"
              onClick={onNavigate}
            >
              <div className="relative h-8 w-8 shrink-0">
                <Image
                  src={navbarConfig.logo.src}
                  alt="Blync"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="text-sm font-bold tracking-tight text-foreground truncate block leading-tight">
                  Blync
                </span>
                <span className="text-[10px] text-muted-foreground truncate block">
                  Placement Prep
                </span>
              </div>
            </Link>


          </div>
        )}

        {/* Navigation */}
        <nav
          className={cn(
            "mt-6 flex flex-col gap-0.5",
            isCollapsed && "items-center"
          )}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              item={item}
              pathname={pathname}
              isCollapsed={isCollapsed}
              onClick={onNavigate}
            />
          ))}
        </nav>

        {/* Secondary navigation */}
        <div className="mt-6 border-t border-border/60 pt-4">
          {!isCollapsed && (
            <span className="px-3 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block mb-1">
              More
            </span>
          )}
          <div
            className={cn(
              "flex flex-col gap-0.5",
              isCollapsed && "items-center"
            )}
          >
            {MORE_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                item={item}
                pathname={pathname}
                isCollapsed={isCollapsed}
                onClick={onNavigate}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <Link
          href={user?.isPro ? "/dashboard/settings" : "/pricing"}
          aria-label={user?.isPro ? "Manage your Pro membership" : "Explore Blync Pro"}
          title={isCollapsed ? (user?.isPro ? "Pro membership active" : "Explore Blync Pro") : undefined}
          onClick={onNavigate}
          className={cn(
            "flex min-h-11 items-center rounded-xl bg-muted/40 text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isCollapsed ? "size-11 justify-center" : "gap-3 p-3"
          )}
        >
          <Crown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          {!isCollapsed && (
            <div>
              <p className="text-sm font-medium">{user?.isPro ? "Pro membership active" : "Explore Blync Pro"}</p>
              <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{user?.isPro ? "Manage your subscription" : "Unlock timed practice"}</p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const user = useUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("blync_sidebar_collapsed");
      if (saved !== null) {
        setIsCollapsed(saved === "true");
      }
    } catch {
      // localStorage fallback
    }
  }, []);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("blync_sidebar_collapsed", String(next));
      } catch {
        // localStorage fallback
      }
      return next;
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        toggleCollapse();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : user?.email?.[0]?.toUpperCase() ?? "U";

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/";
  };

  return (
    <TooltipProvider delayDuration={150}>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
      <div className="flex min-h-screen bg-muted/20">
        <a href="#dashboard-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground">Skip to content</a>
        {/* Desktop sidebar */}
        <aside
          className={cn(
            "sticky top-0 hidden h-dvh shrink-0 overflow-y-auto border-r border-border bg-card transition-[width] duration-200 ease-in-out motion-reduce:transition-none lg:flex flex-col",
            isCollapsed ? "w-16 px-2.5 py-4" : "w-60 px-3.5 py-4"
          )}
        >
          <SidebarInner
            pathname={pathname}
            isCollapsed={isCollapsed}
            onToggleCollapse={toggleCollapse}
          />
        </aside>

          <SheetContent side="left" className="w-72 overflow-y-auto p-5 lg:hidden">
            <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
            <SheetDescription className="sr-only">Choose a practice area or manage your account.</SheetDescription>
            <SidebarInner pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </SheetContent>

        <div className="flex min-h-screen flex-1 min-w-0 flex-col">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-card/95 px-4 backdrop-blur-md sm:px-6">
            <div className="flex items-center gap-2">
              <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground lg:hidden cursor-pointer"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              </SheetTrigger>

              {/* Desktop sidebar collapse toggle */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={toggleCollapse}
                    className="hidden lg:flex size-11 items-center justify-center rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={isCollapsed ? "Expand sidebar (⌘B)" : "Collapse sidebar (⌘B)"}
                  >
                    {isCollapsed ? (
                      <PanelLeftOpen className="h-4 w-4" />
                    ) : (
                      <PanelLeft className="h-4 w-4" />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" sideOffset={8}>
                  <span>{isCollapsed ? "Expand sidebar (⌘B)" : "Collapse sidebar (⌘B)"}</span>
                </TooltipContent>
              </Tooltip>

              <Form action="/dashboard/games" role="search" className="relative hidden w-60 items-center sm:flex md:w-72">
                <label htmlFor="dashboard-search" className="sr-only">Search practice games</label>
                <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  ref={searchInputRef}
                  id="dashboard-search"
                  name="q"
                  type="search"
                  placeholder="Search practice games…"
                  className="h-10 w-full rounded-xl border border-border bg-muted/30 py-2 pl-9 pr-12 text-sm text-foreground placeholder:text-muted-foreground focus:bg-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-4 select-none items-center gap-0.5 rounded border border-border/70 bg-muted/60 px-1 font-mono text-[9px] font-medium text-muted-foreground">
                  ⌘K
                </kbd>
              </Form>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />

             <NotificationBar />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button aria-label="Open account menu" className="flex min-h-11 items-center gap-2 rounded-xl py-1 pl-1 pr-2 hover:bg-muted/60 transition-colors border border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Avatar className="h-7 w-7 border border-border/70">
                      <AvatarImage src={user?.image || undefined} alt={user?.email ?? "User"} />
                      <AvatarFallback className="bg-muted text-[10px] font-bold text-foreground">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden text-xs font-semibold text-foreground sm:inline">
                      {user?.name?.split(" ")[0] ?? "Student"}
                    </span>
                    <span className="hidden sm:inline-flex items-center rounded-md border border-border/70 bg-muted/60 px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground uppercase tracking-wide">
                      {user?.isPro ? "PRO" : "FREE"}
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild className="cursor-pointer text-xs">
                    <Link href="/dashboard/profile">Profile & Statistics</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer text-xs">
                    <Link href="/dashboard/settings">Settings</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onSelect={handleSignOut}
                    className="cursor-pointer text-xs text-rose-500 focus:text-rose-500"
                  >
                    <LogOut className="mr-2 h-3.5 w-3.5" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <main id="dashboard-content" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">{children}</main>
        </div>
      </div>
      </Sheet>
    </TooltipProvider>
  );
}
