"use server";

import { db } from "@/lib/db";
import { payments } from "@/lib/schema";
import { requireAdmin } from "./auth";
import { gte, sql } from "drizzle-orm";

export interface MonthlyEarningRow {
  month: string;
  shortMonth: string;
  yearMonth: string;
  earnings: number; // in Rupees
  cumulative: number; // in Rupees
  percentageShare: number; // e.g. 34.4%
  momGrowth: number | null; // e.g. +91.2%
  status: "historical" | "live";
}

export interface EarningsData {
  rows: MonthlyEarningRow[];
  totalEarnings: number;
  averageMonthly: number;
  peakMonth: { month: string; earnings: number };
  lowestMonth: { month: string; earnings: number };
  totalMonths: number;
  activeMonth: string;
  latestMoMGrowth: number | null;
  liveDbSummary?: {
    totalGrossPaise: number;
    totalRefundedPaise: number;
    netPaise: number;
    transactionCount: number;
  };
}

// Verified historical months entered before payment records were connected.
// September 2026 onward is sourced from the payment ledger.
const VERIFIED_MONTHLY_EARNINGS_RAW = [
  { month: "March 2026", shortMonth: "Mar '26", yearMonth: "2026-03", earnings: 98 },
  { month: "April 2026", shortMonth: "Apr '26", yearMonth: "2026-04", earnings: 147 },
  { month: "May 2026", shortMonth: "May '26", yearMonth: "2026-05", earnings: 245 },
  { month: "June 2026", shortMonth: "Jun '26", yearMonth: "2026-06", earnings: 1410 },
  { month: "July 2026", shortMonth: "Jul '26", yearMonth: "2026-07", earnings: 2249 },
  { month: "August 2026", shortMonth: "Aug '26", yearMonth: "2026-08", earnings: 1568 },
];

export async function getMonthlyEarningsData(): Promise<EarningsData> {
  await requireAdmin("support");

  const now = new Date();
  const istOffsetMs = 330 * 60_000;
  const nowInIndia = new Date(now.getTime() + istOffsetMs);
  const lastHistoricalMonthKey = VERIFIED_MONTHLY_EARNINGS_RAW[VERIFIED_MONTHLY_EARNINGS_RAW.length - 1].yearMonth;
  const [lastHistoricalYear, lastHistoricalMonth] = lastHistoricalMonthKey.split("-").map(Number);
  const firstLiveMonth = new Date(Date.UTC(lastHistoricalYear, lastHistoricalMonth, 1));
  const liveStart = new Date(firstLiveMonth.getTime() - istOffsetMs);
  const currentMonth = new Date(Date.UTC(nowInIndia.getUTCFullYear(), nowInIndia.getUTCMonth(), 1));
  // createdAt stores UTC without a time zone; attach UTC before converting to IST.
  const paymentMonth = sql`date_trunc('month', ${payments.createdAt} at time zone 'UTC' at time zone 'Asia/Kolkata')`;
  const [monthlyPayments, [dbAgg]] = await Promise.all([
    db
      .select({
        yearMonth: sql<string>`to_char(${paymentMonth}, 'YYYY-MM')`,
        grossPaise: sql<number>`coalesce(sum(case when status in ('succeeded', 'refunded') then amount else 0 end), 0)::int`,
        refundedPaise: sql<number>`coalesce(sum("refundedAmount"), 0)::int`,
      })
      .from(payments)
      .where(gte(payments.createdAt, liveStart))
      .groupBy(paymentMonth)
      .orderBy(paymentMonth),
    db
      .select({
        totalGross: sql<number>`coalesce(sum(case when status in ('succeeded', 'refunded') then amount else 0 end), 0)::int`,
        totalRefunded: sql<number>`coalesce(sum("refundedAmount"), 0)::int`,
        txCount: sql<number>`count(*)::int`,
      })
      .from(payments),
  ]);

  const liveByMonth = new Map(monthlyPayments.map((row) => [
    row.yearMonth,
    Math.max(0, row.grossPaise - row.refundedPaise) / 100,
  ]));
  const rawRows: Array<{
    month: string;
    shortMonth: string;
    yearMonth: string;
    earnings: number;
    status: "historical" | "live";
  }> = VERIFIED_MONTHLY_EARNINGS_RAW.map((row) => ({ ...row, status: "historical" as const }));
  for (let month = firstLiveMonth; month <= currentMonth; month = new Date(Date.UTC(month.getUTCFullYear(), month.getUTCMonth() + 1, 1))) {
    const yearMonth = month.toISOString().slice(0, 7);
    const monthName = new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" }).format(month);
    const shortName = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(month);
    rawRows.push({
      month: `${monthName} ${month.getUTCFullYear()}`,
      shortMonth: `${shortName} '${String(month.getUTCFullYear()).slice(-2)}`,
      yearMonth,
      earnings: liveByMonth.get(yearMonth) ?? 0,
      status: "live",
    });
  }

  const totalEarnings = rawRows.reduce((acc, item) => acc + item.earnings, 0);

  let runningTotal = 0;
  const rows: MonthlyEarningRow[] = rawRows.map(
    (item, index, arr) => {
      runningTotal += item.earnings;
      const prevEarnings = index > 0 ? arr[index - 1].earnings : null;
      const momGrowth =
        prevEarnings !== null && prevEarnings > 0
          ? Number((((item.earnings - prevEarnings) / prevEarnings) * 100).toFixed(1))
          : null;
      const percentageShare =
        totalEarnings > 0
          ? Number(((item.earnings / totalEarnings) * 100).toFixed(1))
          : 0;

      return {
        month: item.month,
        shortMonth: item.shortMonth,
        yearMonth: item.yearMonth,
        earnings: item.earnings,
        cumulative: runningTotal,
        percentageShare,
        momGrowth,
        status: item.status,
      };
    }
  );

  const averageMonthly = Math.round(totalEarnings / Math.max(1, rows.length));

  // Find peak and lowest months
  let peak = rows[0];
  let lowest = rows[0];
  for (const r of rows) {
    if (r.earnings > peak.earnings) peak = r;
    if (r.earnings < lowest.earnings) lowest = r;
  }

  const latestMoMGrowth = rows[rows.length - 1]?.momGrowth ?? null;
  const activeMonth = rows[rows.length - 1]?.month ?? "—";
  const liveDbSummary = dbAgg ? {
    totalGrossPaise: dbAgg.totalGross,
    totalRefundedPaise: dbAgg.totalRefunded,
    netPaise: Math.max(0, dbAgg.totalGross - dbAgg.totalRefunded),
    transactionCount: dbAgg.txCount,
  } : undefined;

  return {
    rows,
    totalEarnings,
    averageMonthly,
    peakMonth: { month: peak.month, earnings: peak.earnings },
    lowestMonth: { month: lowest.month, earnings: lowest.earnings },
    totalMonths: rows.length,
    activeMonth,
    latestMoMGrowth,
    liveDbSummary,
  };
}
