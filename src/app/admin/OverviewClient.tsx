"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { MetricCard } from "@/components/admin/MetricCard";
import {
  Users,
  UserPlus,
  Activity,
  Crown,
  IndianRupee,
  TrendingUp,
  Gamepad2,
  FileCheck2,
  Percent,
  ArrowRight,
  Clock,
  Sparkles,
  RefreshCw,
} from "lucide-react";
import type {
  OverviewMetrics,
  AttentionSummary,
  RevenuePoint,
  UserGrowthPoint,
  ActivityItem,
} from "@/features/admin/overviewActions";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GrantPremiumDialog } from "@/components/admin/GrantPremiumDialog";

export interface OverviewClientProps {
  initialData: {
    metrics: OverviewMetrics;
    attention: AttentionSummary;
    revenuePoints: RevenuePoint[];
    userGrowthPoints: UserGrowthPoint[];
    activity: ActivityItem[];
  };
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function OverviewClient({ initialData }: OverviewClientProps) {
  const { metrics, attention, revenuePoints, userGrowthPoints, activity } = initialData;
  const router = useRouter();
  const [revenueRange, setRevenueRange] = useState<"7d" | "30d" | "90d" | "12m">("12m");
  const [growthRange, setGrowthRange] = useState<"7d" | "30d" | "90d" | "1y">("30d");

  useEffect(() => {
    const interval = window.setInterval(() => router.refresh(), 60_000);
    return () => window.clearInterval(interval);
  }, [router]);

  const formatRupees = (paise: number) => {
    return "₹" + (paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  };

  // 1. Filtered & Aggregated Revenue Points
  const revenueFilterData = useMemo(() => {
    if (revenueRange === "12m") {
      const currentDate = new Date(Date.now() + 330 * 60_000);
      const firstMonth = new Date(Date.UTC(currentDate.getUTCFullYear(), currentDate.getUTCMonth() - 11, 1));
      const firstMonthKey = firstMonth.toISOString().slice(0, 7);
      const monthlyMap = new Map<string, { date: string; gross: number; refunds: number; net: number }>();
      for (let offset = 0; offset < 12; offset += 1) {
        const month = new Date(Date.UTC(firstMonth.getUTCFullYear(), firstMonth.getUTCMonth() + offset, 1));
        const monthKey = month.toISOString().slice(0, 7);
        monthlyMap.set(monthKey, { date: monthKey, gross: 0, refunds: 0, net: 0 });
      }
      for (const point of revenuePoints) {
        const monthKey = point.date.slice(0, 7);
        if (monthKey < firstMonthKey) continue;
        const existing = monthlyMap.get(monthKey);
        if (!existing) continue;
        existing.gross += point.gross;
        existing.refunds += point.refunds;
        existing.net += point.net;
      }
      const points = Array.from(monthlyMap.values());
      const totalGross = points.reduce((acc, point) => acc + point.gross, 0);
      const totalRefunds = points.reduce((acc, point) => acc + point.refunds, 0);
      const totalNet = Math.max(0, totalGross - totalRefunds);
      return { points, totalGross, totalRefunds, totalNet };
    }

    const daysBack =
      revenueRange === "7d"
        ? 7
        : revenueRange === "30d"
        ? 30
        : revenueRange === "90d"
        ? 90
        : 365;

    const cutoffStr = new Date(Date.now() + 330 * 60_000 - daysBack * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);

    const filtered = revenuePoints.filter((p) => p.date >= cutoffStr);

    const totalGross = filtered.reduce((acc, p) => acc + p.gross, 0);
    const totalRefunds = filtered.reduce((acc, p) => acc + p.refunds, 0);
    const totalNet = Math.max(0, totalGross - totalRefunds);
    return { points: filtered, totalGross, totalRefunds, totalNet };
  }, [revenuePoints, revenueRange]);

  // 2. Filtered & Aggregated User Growth Points
  const growthFilterData = useMemo(() => {
    const daysBack =
      growthRange === "7d"
        ? 7
        : growthRange === "30d"
        ? 30
        : growthRange === "90d"
        ? 90
        : 365;

    const cutoffStr = new Date(Date.now() - daysBack * 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);

    const filtered = userGrowthPoints.filter((p) => p.date >= cutoffStr);

    if (growthRange === "1y") {
      const monthlyMap = new Map<string, { date: string; newUsers: number }>();
      for (const p of filtered) {
        const monthKey = p.date.slice(0, 7);
        const existing = monthlyMap.get(monthKey) || { date: monthKey, newUsers: 0 };
        existing.newUsers += p.newUsers;
        monthlyMap.set(monthKey, existing);
      }
      const points = Array.from(monthlyMap.values()).sort((a, b) =>
        a.date.localeCompare(b.date)
      );
      const totalUsers = points.reduce((acc, p) => acc + p.newUsers, 0);
      return { points, totalUsers };
    }

    const totalUsers = filtered.reduce((acc, p) => acc + p.newUsers, 0);
    return { points: filtered, totalUsers };
  }, [userGrowthPoints, growthRange]);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Platform Overview
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Live snapshot of support, captured payments and practice activity. Updates every minute.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => router.refresh()} className="min-h-11 gap-2 text-xs">
            <RefreshCw aria-hidden="true" className="size-3.5" />
            Refresh data
          </Button>
          <GrantPremiumDialog
            trigger={
              <Button
                size="sm"
                className="h-8 text-xs gap-1.5 cursor-pointer bg-amber-500 hover:bg-amber-600 text-black border border-amber-600 font-semibold"
              >
                <Crown className="h-3.5 w-3.5" />
                Grant Premium
              </Button>
            }
          />
          <Button asChild size="sm" variant="outline" className="min-h-11 text-xs">
            <Link href="/admin/users">Manage Users</Link>
          </Button>
          <Button asChild size="sm" className="min-h-11 text-xs gap-1.5">
            <Link href="/admin/broadcast"><Sparkles aria-hidden="true" className="h-3.5 w-3.5" />New Broadcast</Link>
          </Button>
        </div>
      </div>

      <section aria-labelledby="attention-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="mb-5">
          <h2 id="attention-heading" className="text-lg font-semibold">Needs attention</h2>
          <p className="mt-1 text-sm text-muted-foreground">Counts update automatically each minute and link directly to the records that need review.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Unresolved tickets", count: attention.unresolvedTickets, detail: "Open and in progress", href: "/admin/support", action: "Review support" },
            { label: "Priority tickets", count: attention.urgentTickets, detail: "High or urgent; included in unresolved", href: "/admin/support", action: "Review support" },
            { label: "Pending payments", count: attention.pendingPayments, detail: "Awaiting a confirmed outcome", href: "/admin/payments", action: "Review payments" },
            { label: "Failed payments", count: attention.failedPayments7d, detail: "Recorded in the last 7 days", href: "/admin/payments", action: "Review payments" },
          ].map((item) => (
            <Link key={item.label} href={item.href} className="flex flex-col rounded-xl border border-border bg-background p-4 transition-colors hover:bg-accent">
              <span className="text-sm font-medium">{item.label}</span>
              <span className="my-2 text-3xl font-semibold tabular-nums">{item.count.toLocaleString("en-IN")}</span>
              <span className="flex-1 text-xs leading-6 text-muted-foreground">{item.detail}</span>
              <span className="mt-3 flex items-center gap-2 text-xs font-semibold">{item.action}<ArrowRight aria-hidden="true" className="size-3.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* 9 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          label="Total Registered Users"
          value={metrics.totalUsers.toLocaleString("en-IN")}
          icon={Users}
        />
        <MetricCard
          label="New Users (Last 30D)"
          change={metrics.newUsersGrowth}
          changeLabel="vs previous 30 days"
          value={metrics.newUsersMonth.toLocaleString("en-IN")}
          subtext={`${((metrics.newUsersMonth / Math.max(1, metrics.totalUsers)) * 100).toFixed(1)}% of total platform base`}
          icon={UserPlus}
        />
        <MetricCard
          label="Active Users (Last 30D)"
          value={metrics.activeUsers30d.toLocaleString("en-IN")}
          subtext="Played at least 1 cognitive test"
          icon={Activity}
        />
        <MetricCard
          label="Accounts Marked Pro"
          value={metrics.proSubscribers.toLocaleString("en-IN")}
          subtext="Stored account flag; includes granted access"
          icon={Crown}
        />
        <MetricCard
          label="Gross Revenue"
          value={formatRupees(metrics.grossRevenuePaise)}
          subtext={`Net: ${formatRupees(metrics.netRevenuePaise)} (Refunds: ${formatRupees(metrics.refundedRevenuePaise)})`}
          icon={IndianRupee}
        />
        <MetricCard
          label="Estimated Monthly Plan Value"
          value={formatRupees(metrics.mrrPaise)}
          subtext="Active subscription count × configured plan rates"
          icon={TrendingUp}
        />
        <MetricCard
          label="Pro Account Share"
          value={`${metrics.conversionRate}%`}
          subtext="Accounts marked Pro / registered users"
          icon={Percent}
        />
        <MetricCard
          label="Total Games Played"
          value={metrics.gamesPlayed.toLocaleString("en-IN")}
          subtext="Across all cognitive challenge rounds"
          icon={Gamepad2}
        />
        <MetricCard
          label="Mock Tests Completed"
          value={
            metrics.mockTestsCompleted > 0
              ? metrics.mockTestsCompleted.toLocaleString("en-IN")
              : "0"
          }
          subtext="Capgemini, Cognizant, Accenture"
          icon={FileCheck2}
        />
      </div>

      {/* Charts & Analytics Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue & Growth Overview (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Revenue Performance Card */}
          <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Revenue Breakdown
                </h3>
                <p className="text-xs text-muted-foreground">
                  {revenueRange === "7d"
                    ? "Captured transactions over the past 7 days"
                    : revenueRange === "30d"
                    ? "Captured transactions over the past 30 days"
                    : revenueRange === "90d"
                    ? "Captured transactions over the past 90 days"
                    : "Monthly captured transactions over the past 12 months"}
                </p>
              </div>

              <div className="flex items-center rounded-lg border border-border/70 bg-muted/40 p-0.5 text-xs">
                {(["7d", "30d", "90d", "12m"] as const).map((rng) => (
                  <button
                    key={rng}
                    type="button"
                    aria-pressed={revenueRange === rng}
                    onClick={() => setRevenueRange(rng)}
                    className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      revenueRange === rng
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {rng.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Revenue Summary Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-y border-border/60 py-3 mb-4 text-xs font-mono">
              <div>
                <span className="text-muted-foreground block text-[11px] font-sans">
                  Gross ({revenueRange.toUpperCase()})
                </span>
                <span className="text-sm font-semibold text-foreground">
                  ₹{revenueFilterData.totalGross.toLocaleString("en-IN")}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[11px] font-sans">
                  Refunds
                </span>
                <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                  ₹{revenueFilterData.totalRefunds.toLocaleString("en-IN")}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[11px] font-sans">
                  Net Cashflow
                </span>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  ₹{revenueFilterData.totalNet.toLocaleString("en-IN")}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[11px] font-sans">
                  Monthly MRR
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {formatRupees(metrics.mrrPaise)}
                </span>
              </div>
            </div>

            {/* Visual Bars for Selected Interval */}
            <div className="space-y-2">
              <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider block mb-2">
                {revenueRange === "12m" ? "Monthly Breakdown (Past 12 Months)" : `Timeline Trend (${revenueRange.toUpperCase()})`}
              </span>
              {revenueFilterData.points.length === 0 ? (
                <div className="py-8 text-center text-xs text-muted-foreground">
                  No captured payment events in this interval
                </div>
              ) : (
                <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                  {revenueFilterData.points.map((pt) => {
                    const maxGross = Math.max(...revenueFilterData.points.map((p) => p.gross), 1);
                    const pct = Math.min(100, Math.max(10, (pt.gross / maxGross) * 100));
                    return (
                      <div key={pt.date} className="flex items-center gap-3 text-xs">
                        <span className="w-20 shrink-0 font-mono text-muted-foreground text-[11px]">
                          {pt.date}
                        </span>
                        <div className="flex-1 bg-muted/40 h-5 rounded-md overflow-hidden relative flex items-center px-2">
                          <div
                            className="absolute left-0 top-0 bottom-0 bg-primary/20 rounded-md"
                            style={{ width: `${pct}%` }}
                          />
                          <span className="relative z-10 font-mono text-[11px] font-medium text-foreground">
                            ₹{pt.gross.toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/admin/earnings"
                className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
              >
                Open monthly earnings <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/admin/payments"
                className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
              >
                View full payment ledger <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* User Signups Trend */}
          <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  User Acquisition Trend
                </h3>
                <p className="text-xs text-muted-foreground">
                  {growthRange === "1y"
                    ? `Monthly student registrations over the past 1 year (+${growthFilterData.totalUsers.toLocaleString("en-IN")} total)`
                    : `Daily student registrations over the past ${growthRange.toUpperCase()} (+${growthFilterData.totalUsers.toLocaleString("en-IN")} total)`}
                </p>
              </div>
              <div className="flex items-center rounded-lg border border-border/70 bg-muted/40 p-0.5 text-xs">
                {(["7d", "30d", "90d", "1y"] as const).map((rng) => (
                  <button
                    key={rng}
                    type="button"
                    aria-pressed={growthRange === rng}
                    onClick={() => setGrowthRange(rng)}
                    className={`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer ${
                      growthRange === rng
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {rng.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {growthFilterData.points.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No new student registrations in this interval
              </div>
            ) : (
              <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                {growthFilterData.points.map((pt) => {
                  const maxUsers = Math.max(...growthFilterData.points.map((p) => p.newUsers), 1);
                  const pct = Math.min(100, Math.max(12, (pt.newUsers / maxUsers) * 100));
                  return (
                    <div key={pt.date} className="flex items-center gap-3 text-xs">
                      <span className="w-20 shrink-0 font-mono text-muted-foreground text-[11px]">
                        {pt.date}
                      </span>
                      <div className="flex-1 bg-muted/40 h-5 rounded-md overflow-hidden relative flex items-center px-2">
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-emerald-500/20 rounded-md"
                          style={{ width: `${pct}%` }}
                        />
                        <span className="relative z-10 font-mono text-[11px] font-medium text-foreground">
                          +{pt.newUsers} users
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Live Activity Feed (1 Col) */}
        <div className="space-y-6">
          <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Recent Activity
                </h3>
                <p className="text-xs text-muted-foreground">
                  Live operational events from database
                </p>
              </div>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </div>

            <div className="divide-y divide-border/60">
              {activity.length === 0 ? (
                <div className="py-8 text-center text-xs text-muted-foreground">
                  No activity recorded yet
                </div>
              ) : (
                activity.map((act) => (
                  <div key={act.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                    <div className="min-w-0">
                      <div className="font-medium text-foreground truncate">
                        {act.title}
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate font-mono">
                        {act.subtitle}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {act.amount && (
                        <div className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 text-xs">
                          {act.amount}
                        </div>
                      )}
                      <div className="text-[10px] text-muted-foreground whitespace-nowrap">
                        {timeAgo(act.timestamp)}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-border/60">
              <Link
                href="/admin/audit-logs"
                className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
              >
                View system audit logs <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Quick Access Control */}
          <div className="rounded-xl border border-border/80 bg-card p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Direct Controls
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                href="/admin/companies"
                className="flex items-center gap-2 rounded-lg border border-border/60 p-2.5 hover:bg-muted/40 transition-colors"
              >
                <div className="h-2 w-2 rounded-full bg-sky-500" />
                <span className="font-medium">Companies</span>
              </Link>
              <Link
                href="/admin/games"
                className="flex items-center gap-2 rounded-lg border border-border/60 p-2.5 hover:bg-muted/40 transition-colors"
              >
                <div className="h-2 w-2 rounded-full bg-purple-500" />
                <span className="font-medium">Games</span>
              </Link>
              <Link
                href="/admin/mock-tests"
                className="flex items-center gap-2 rounded-lg border border-border/60 p-2.5 hover:bg-muted/40 transition-colors"
              >
                <div className="h-2 w-2 rounded-full bg-blue-500" />
                <span className="font-medium">Mock Tests</span>
              </Link>
              <Link
                href="/admin/support"
                className="flex items-center gap-2 rounded-lg border border-border/60 p-2.5 hover:bg-muted/40 transition-colors"
              >
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <span className="font-medium">Support</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
