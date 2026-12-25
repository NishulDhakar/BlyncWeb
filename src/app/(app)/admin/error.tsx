"use client";

import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section aria-labelledby="admin-error-heading" className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-6 sm:p-8">
      <AlertCircle aria-hidden="true" className="mb-4 size-7 text-muted-foreground" />
      <h1 id="admin-error-heading" className="text-xl font-semibold">This admin page could not load</h1>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">Try loading the page again. If you were saving a change, check the record’s current status before repeating the action.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={reset} className="min-h-11"><RefreshCw aria-hidden="true" className="size-4" />Reload page</Button>
        <Button asChild variant="outline" className="min-h-11"><Link href="/admin">Go to overview</Link></Button>
      </div>
    </section>
  );
}
