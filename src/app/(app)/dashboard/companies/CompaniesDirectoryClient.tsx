"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Search } from "lucide-react";
import { CompanyLogo } from "@/components/dashboard/CompanyLogo";
import type { CompanyEntry } from "@/data/companies";

type DirectoryCompany = { company: CompanyEntry; live: boolean };

export default function CompaniesDirectoryClient({ companies }: { companies: DirectoryCompany[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "live">("all");
  const liveCount = companies.filter(({ live }) => live).length;
  const filteredCompanies = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return companies.filter(({ company, live }) => {
      if (filter === "live" && !live) return false;
      return !normalizedQuery || `${company.name} ${company.assessmentLabel} ${company.region}`.toLocaleLowerCase().includes(normalizedQuery);
    });
  }, [companies, filter, query]);

  return (
    <div className="space-y-7">
      <header className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Company preparation</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Find your company</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Browse assessment practice by employer. “Available” companies have playable practice in Blync today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building2 className="h-4 w-4" />
          <span><strong className="text-foreground">{liveCount}</strong> available · {companies.length} listed</span>
        </div>
      </header>

      <section aria-label="Filter companies" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block w-full sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Search companies</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search companies or assessment type"
            className="h-11 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>
        <div className="flex gap-2" aria-label="Availability filter">
          {([['all', `All companies (${companies.length})`], ['live', `Available (${liveCount})`]] as const).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={`min-h-10 rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${filter === value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      <p className="text-sm text-muted-foreground" aria-live="polite">Showing {filteredCompanies.length} {filteredCompanies.length === 1 ? "company" : "companies"}</p>

      {filteredCompanies.length ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredCompanies.map(({ company, live }) => (
            <Link
              key={company.slug}
              href={`/dashboard/companies/${company.slug}`}
              className="group flex min-h-28 items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <CompanyLogo company={company} size="md" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-foreground">{company.name}</span>
                <span className="mt-1 block line-clamp-2 text-xs leading-5 text-muted-foreground">{company.assessmentLabel}</span>
                <span className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium ${live ? "text-emerald-700 dark:text-emerald-400" : "text-muted-foreground"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-emerald-600 dark:bg-emerald-400" : "bg-muted-foreground/50"}`} />
                  {live ? "Available to practice" : "Coming soon"}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
          <p className="font-semibold text-foreground">No companies match that search</p>
          <p className="mt-1 text-sm text-muted-foreground">Try a shorter name or switch back to all companies.</p>
          <button type="button" onClick={() => { setQuery(""); setFilter("all"); }} className="mt-4 min-h-10 rounded-lg border border-border px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Clear filters</button>
        </div>
      )}

      <Link href="/dashboard" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" /> Back to dashboard
      </Link>
    </div>
  );
}
