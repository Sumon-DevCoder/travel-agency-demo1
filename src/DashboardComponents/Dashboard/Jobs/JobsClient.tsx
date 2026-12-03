"use client";

import JobsDataTable from "@/components/admin/JobsDataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useDeleteJobMutation,
  useGetAllJobsQuery,
  useGetUniqueIndustriesQuery,
  useGetUniqueJobTypesQuery,
  useGetUniqueLocationsQuery,
} from "@/redux/api/features/job/jobApi";
import { TQueryParam } from "@/types";
import { Job } from "@/types/job";
import { FileText, Filter, MapPin, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import JobDetailDialog from "./JobDetailDialog";

interface JobsClientProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  industryFilter: string;
  setIndustryFilter: (value: string) => void;
  locationFilter: string;
  setLocationFilter: (value: string) => void;
  jobTypeFilter: string;
  setJobTypeFilter: (value: string) => void;
}

// Separate Search and Filters component
export function SearchAndFilters({
  searchTerm,
  setSearchTerm,
  industryFilter,
  setIndustryFilter,
  locationFilter,
  setLocationFilter,
  jobTypeFilter,
  setJobTypeFilter,
}: JobsClientProps) {
  const { data: industriesData } = useGetUniqueIndustriesQuery();
  const { data: locationsData } = useGetUniqueLocationsQuery();
  const { data: jobTypesData } = useGetUniqueJobTypesQuery();

  const industries = Array.isArray(industriesData?.data)
    ? industriesData.data
    : [];
  const locations = Array.isArray(locationsData?.data)
    ? locationsData.data
    : [];
  const jobTypes = Array.isArray(jobTypesData?.data) ? jobTypesData.data : [];

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
        <Input
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="h-10 pl-10"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Select value={industryFilter} onValueChange={setIndustryFilter}>
          <SelectTrigger className="h-10">
            <FileText className="mr-2 h-4 w-4" />
            <SelectValue placeholder="All Industries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Industries</SelectItem>
            {industries.map((industry: any) => (
              <SelectItem key={industry.industry} value={industry.industry}>
                {industry.industry} ({industry.count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="h-10">
            <MapPin className="mr-2 h-4 w-4" />
            <SelectValue placeholder="All Locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((location: any) => (
              <SelectItem key={location.location} value={location.location}>
                {location.location} ({location.count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
          <SelectTrigger className="h-10">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="All Job Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Job Types</SelectItem>
            {jobTypes.map((jobType: any) => (
              <SelectItem key={jobType.jobType} value={jobType.jobType}>
                {jobType.jobType} ({jobType.count})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export default function JobsClient({
  searchTerm,
  setSearchTerm,
  industryFilter,
  setIndustryFilter,
  locationFilter,
  setLocationFilter,
  jobTypeFilter,
  setJobTypeFilter,
}: JobsClientProps): React.ReactElement {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // ✅ API Query Parameters
  const queryParams: TQueryParam[] = [
    { name: "page", value: currentPage.toString() },
    { name: "limit", value: "10" },
    ...(searchTerm ? [{ name: "search", value: searchTerm }] : []),
    ...(industryFilter && industryFilter !== "all"
      ? [{ name: "industry", value: industryFilter }]
      : []),
    ...(locationFilter && locationFilter !== "all"
      ? [{ name: "location", value: locationFilter }]
      : []),
    ...(jobTypeFilter && jobTypeFilter !== "all"
      ? [{ name: "jobType", value: jobTypeFilter }]
      : []),
  ];

  // ✅ API Calls
  const {
    data: jobsData,
    error,
    refetch: refetchJobs,
  } = useGetAllJobsQuery(queryParams as any);
  const [deleteJob, { isLoading: isDeleting }] = useDeleteJobMutation();

  // ✅ Extract data from API response
  const jobs = Array.isArray(jobsData?.data) ? jobsData.data : [];
  const pagination = jobsData?.pagination || { total: 0, pages: 1, page: 1 };

  // ✅ Calculate stats from the jobs data
  const stats = {
    total: (pagination as any).total || jobs.length,
    fullTime: jobs.filter((job: Job) => job.jobType === "Full Time").length,
    partTime: jobs.filter((job: Job) => job.jobType === "Part Time").length,
    worker: jobs.filter((job: Job) => job.jobType === "Worker").length,
    staff: jobs.filter((job: Job) => job.jobType === "Staff").length,
  };

  const totalPages = (pagination as any).pages || 1;

  // ✅ Handle search with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCurrentPage(1); // Reset to first page when searching
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, industryFilter, locationFilter, jobTypeFilter]);

  // Create proper handler for onView
  const handleView = (job: Job): void => {
    setSelectedJob(job);
  };

  // Handle edit action - navigate to update page with job data
  const handleEdit = (job: Job): void => {
    // Store job data in localStorage for the update page to use
    localStorage.setItem("editingJob", JSON.stringify(job));
    router.push(`/dashboard/admin/jobs/edit-job/${job._id}`);
  };

  // Handle delete
  const handleDeleteJob = async (job: Job): Promise<void> => {
    try {
      await deleteJob(job._id).unwrap();
      toast.success("Job deleted successfully");
      refetchJobs();
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete job");
    }
  };

  // ✅ Handle error state
  if (error) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-500">Failed to load jobs. Please try again.</p>
      </div>
    );
  }

  // ✅ Safety check to ensure jobs is an array
  if (!Array.isArray(jobs)) {
    return (
      <div className="py-8 text-center">
        <p className="text-red-500">
          Error: Invalid data format received from API.
        </p>
        <p className="mt-2 text-sm text-gray-500">Check console for details.</p>
      </div>
    );
  }

  return (
    <>
      {/* Stats Section */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Jobs
                </p>
                <p className="mt-2 text-3xl font-bold">{stats.total}</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Full Time
                </p>
                <p className="mt-2 text-3xl font-bold text-green-600">
                  {stats.fullTime}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Part Time
                </p>
                <p className="mt-2 text-3xl font-bold text-yellow-600">
                  {stats.partTime}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                <FileText className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Worker/Staff
                </p>
                <p className="mt-2 text-3xl font-bold text-purple-600">
                  {stats.worker + stats.staff}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100">
                <FileText className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Clear Filters Button */}
      {(searchTerm ||
        industryFilter !== "all" ||
        locationFilter !== "all" ||
        jobTypeFilter !== "all") && (
        <div className="mb-6">
          <button
            onClick={() => {
              setSearchTerm("");
              setIndustryFilter("all");
              setLocationFilter("all");
              setJobTypeFilter("all");
            }}
            className="text-sm text-muted-foreground underline hover:text-foreground"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Jobs Table */}
      <JobsDataTable
        jobs={jobs}
        onEdit={handleEdit}
        onDelete={handleDeleteJob}
        onView={handleView}
        isDeleting={isDeleting}
      />

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {jobs.length} of {pagination.total} jobs
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage <= 1}
            >
              Previous
            </Button>
            <span className="flex items-center px-3 py-1 text-sm">
              Page {(pagination as any).page || currentPage} of{" "}
              {(pagination as any).pages || totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage >= (pagination.pages || totalPages)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Job Detail Dialog */}
      {selectedJob && (
        <JobDetailDialog
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}
    </>
  );
}

// Attach SearchAndFilters as a static property
JobsClient.SearchAndFilters = SearchAndFilters;


