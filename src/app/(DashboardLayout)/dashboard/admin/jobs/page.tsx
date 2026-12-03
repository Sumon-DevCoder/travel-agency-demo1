"use client";

import { Button } from "@/components/ui/button";
import JobsClient from "@/DashboardComponents/Dashboard/Jobs/JobsClient";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [industryFilter, setIndustryFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [jobTypeFilter, setJobTypeFilter] = useState<string>("all");

  return (
    <div className="space-y-6">
      {/* Header Section with Title, Description, Search, Filters & Buttons */}
      <div className="flex flex-col gap-6">
        {/* Top Row: Title/Description on left, Search/Filters on right */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          {/* Left: Title & Description */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">Job Management</h1>
            <p className="mt-1 text-muted-foreground">
              Manage job postings, applications, and recruitment
            </p>
          </div>

          {/* Right: Search & Filters */}
          <div className="flex flex-col gap-3 lg:w-[500px]">
            <JobsClient.SearchAndFilters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              industryFilter={industryFilter}
              setIndustryFilter={setIndustryFilter}
              locationFilter={locationFilter}
              setLocationFilter={setLocationFilter}
              jobTypeFilter={jobTypeFilter}
              setJobTypeFilter={setJobTypeFilter}
            />
          </div>
        </div>

        {/* Bottom Row: Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <Link href={"/dashboard/admin/jobs/add-job"}>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Job
            </Button>
          </Link>
        </div>
      </div>

      {/* Client-side logic */}
      <JobsClient
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        industryFilter={industryFilter}
        setIndustryFilter={setIndustryFilter}
        locationFilter={locationFilter}
        setLocationFilter={setLocationFilter}
        jobTypeFilter={jobTypeFilter}
        setJobTypeFilter={setJobTypeFilter}
      />
    </div>
  );
}


