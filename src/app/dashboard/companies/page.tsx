import type { Metadata } from "next";
import { COMPANIES, isCompanyLive } from "@/data/companies";
import CompaniesDirectoryClient from "./CompaniesDirectoryClient";

export const metadata: Metadata = {
  title: "Companies",
  robots: { index: false },
};

export default function CompaniesPage() {
  const companies = COMPANIES.map((company) => ({ company, live: isCompanyLive(company) }));
  return <CompaniesDirectoryClient companies={companies} />;
}
