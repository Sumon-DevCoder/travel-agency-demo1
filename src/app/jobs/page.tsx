"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import FilterSidebar from "@/components/jobs/FilterSidebar";
import JobCard from "@/components/jobs/JobCard";
import { JobFilters, FilterOption } from "@/types/job";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, X } from "lucide-react";
import {
  useGetAllJobsQuery,
  useGetUniqueLocationsQuery,
  useGetUniqueJobTypesQuery,
  useGetUniqueIndustriesQuery,
  useGetUniqueContractLengthsQuery,
  useGetUniqueExperiencesQuery,
} from "@/redux/api/features/job/jobApi";
import DataState from "@/components/shared/DataState";
import PageHero from "@/components/shared/PageHero";
import Pagination from "@/components/shared/Pagination";

// Industry, contract length, and experience options will be fetched from API

export default function JobsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [filters, setFilters] = useState<JobFilters>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const jobsPerPage = 10;

  // Initialize filters from URL params
  useEffect(() => {
    const industry = searchParams.get("industry");
    const location = searchParams.get("location");
    const jobType = searchParams.get("jobType");
    const contractLength = searchParams.get("contractLength");
    const experience = searchParams.get("experience");
    const search = searchParams.get("search");
    const page = searchParams.get("page");

    const initialFilters: JobFilters = {};
    if (industry) initialFilters.industry = [industry];
    if (location) initialFilters.location = [location];
    // Handle comma-separated job types
    if (jobType)
      initialFilters.jobType = jobType.split(",").map((v) => v.trim());
    if (contractLength) initialFilters.contractLength = [contractLength];
    if (experience) initialFilters.experience = [experience];
    if (search) {
      setSearchQuery(search);
      initialFilters.search = search;
    }
    if (page) {
      setCurrentPage(parseInt(page));
    }

    setFilters(initialFilters);
  }, [searchParams]);

  // Build API query params
  const apiParams = useMemo(() => {
    const params: Record<string, string> = {
      page: currentPage.toString(),
      limit: jobsPerPage.toString(),
    };

    if (searchQuery) {
      params["search"] = searchQuery;
    }

    if (filters.industry && filters.industry.length > 0) {
      // Use actual industry name from database (single selection)
      params["industry"] = filters.industry[0]!;
    }

    if (filters.location && filters.location.length > 0) {
      params["location"] = filters.location[0]!;
    }

    if (filters.jobType && filters.jobType.length > 0) {
      // Pass multiple job types as comma-separated string
      params["jobType"] = filters.jobType.join(",");
    }

    if (filters.contractLength && filters.contractLength.length > 0) {
      params["contractLength"] = filters.contractLength[0]!;
    }

    if (filters.experience && filters.experience.length > 0) {
      params["experience"] = filters.experience[0]!;
    }

    return params;
  }, [currentPage, searchQuery, filters, jobsPerPage]);

  // Fetch jobs from API (for display with pagination)
  const {
    data: jobsResponse,
    isLoading,
    error,
  } = useGetAllJobsQuery(apiParams);

  // Fetch unique locations from API
  const {
    data: locationsResponse,
    isLoading: isLoadingLocations,
    error: locationsError,
  } = useGetUniqueLocationsQuery();

  // Fetch unique job types from API
  const {
    data: jobTypesResponse,
    isLoading: isLoadingJobTypes,
    error: jobTypesError,
  } = useGetUniqueJobTypesQuery();

  // Fetch unique industries from API
  const {
    data: industriesResponse,
    isLoading: isLoadingIndustries,
    error: industriesError,
  } = useGetUniqueIndustriesQuery();

  // Fetch unique contract lengths from API
  const {
    data: contractLengthsResponse,
    isLoading: isLoadingContractLengths,
    error: contractLengthsError,
  } = useGetUniqueContractLengthsQuery();

  // Fetch unique experiences from API
  const {
    data: experiencesResponse,
    isLoading: isLoadingExperiences,
    error: experiencesError,
  } = useGetUniqueExperiencesQuery();

  const jobs = jobsResponse?.data || [];
  const totalJobs = jobsResponse?.pagination?.total || 0;
  const totalPagesFromApi = jobsResponse?.pagination?.pages || 1;

  // Jobs are already filtered and paginated from API, so we use them directly
  const paginatedJobs = jobs;

  // Map locations from API to FilterOption format
  const locationOptions: FilterOption[] = useMemo(() => {
    // If still loading, return empty array
    if (isLoadingLocations) {
      return [];
    }

    // If error, log and return empty array
    if (locationsError) {
      console.error("Error fetching locations:", locationsError);
      return [];
    }

    // Check if response has data
    if (!locationsResponse?.data) {
      return [];
    }

    // Check if data is an array
    if (!Array.isArray(locationsResponse.data)) {
      return [];
    }

    const locations = locationsResponse.data;
    if (locations.length === 0) {
      return [];
    }

    return locations.map((item) => ({
      label: item.location,
      value: item.location, // Use actual location name for backend filtering
      count: item.count || 0,
    }));
  }, [locationsResponse, isLoadingLocations, locationsError]);

  // Map job types from API to FilterOption format
  const jobTypeOptions: FilterOption[] = useMemo(() => {
    // Debug: Log API response
    if (jobTypesResponse) {
      console.log("Job Types API Response:", jobTypesResponse);
    }

    // If still loading, return empty array
    if (isLoadingJobTypes) {
      console.log("Loading job types...");
      return [];
    }

    // If error, log and return empty array
    if (jobTypesError) {
      console.error("Error fetching job types:", jobTypesError);
      return [];
    }

    // Check if response has data
    if (!jobTypesResponse?.data) {
      console.log("No job types data in response:", jobTypesResponse);
      return [];
    }

    // Check if data is an array
    if (!Array.isArray(jobTypesResponse.data)) {
      console.error("Job types data is not an array:", jobTypesResponse.data);
      return [];
    }

    const jobTypes = jobTypesResponse.data;
    if (jobTypes.length === 0) {
      console.log("Job types array is empty");
      return [];
    }

    const mapped = jobTypes.map((item: { jobType: string; count: number }) => ({
      label: item.jobType,
      value: item.jobType, // Use actual job type name for backend filtering
      count: item.count || 0,
    }));

    console.log("Mapped job type options:", mapped);
    return mapped;
  }, [jobTypesResponse, isLoadingJobTypes, jobTypesError]);

  // Map industries from API to FilterOption format
  const industryOptions: FilterOption[] = useMemo(() => {
    // Debug: Log API response
    if (industriesResponse) {
      console.log("Industries API Response:", industriesResponse);
    }

    // If still loading, return empty array
    if (isLoadingIndustries) {
      console.log("Loading industries...");
      return [];
    }

    // If error, log and return empty array
    if (industriesError) {
      console.error("Error fetching industries:", industriesError);
      return [];
    }

    // Check if response has data
    if (!industriesResponse?.data) {
      console.log("No industries data in response:", industriesResponse);
      return [];
    }

    // Check if data is an array
    if (!Array.isArray(industriesResponse.data)) {
      console.error(
        "Industries data is not an array:",
        industriesResponse.data
      );
      return [];
    }

    const industries = industriesResponse.data;
    if (industries.length === 0) {
      console.log("Industries array is empty");
      return [];
    }

    const mapped = industries.map(
      (item: { industry: string; count: number }) => ({
        label: item.industry,
        value: item.industry, // Use actual industry name for backend filtering
        count: item.count || 0,
      })
    );

    console.log("Mapped industry options:", mapped);
    return mapped;
  }, [industriesResponse, isLoadingIndustries, industriesError]);

  // Map contract lengths from API to FilterOption format
  const contractLengthOptions: FilterOption[] = useMemo(() => {
    // Debug: Log API response
    if (contractLengthsResponse) {
      console.log("Contract Lengths API Response:", contractLengthsResponse);
    }

    // If still loading, return empty array
    if (isLoadingContractLengths) {
      console.log("Loading contract lengths...");
      return [];
    }

    // If error, log and return empty array
    if (contractLengthsError) {
      console.error("Error fetching contract lengths:", contractLengthsError);
      return [];
    }

    // Check if response has data
    if (!contractLengthsResponse?.data) {
      console.log(
        "No contract lengths data in response:",
        contractLengthsResponse
      );
      return [];
    }

    // Check if data is an array
    if (!Array.isArray(contractLengthsResponse.data)) {
      console.error(
        "Contract lengths data is not an array:",
        contractLengthsResponse.data
      );
      return [];
    }

    const contractLengths = contractLengthsResponse.data;
    if (contractLengths.length === 0) {
      console.log("Contract lengths array is empty");
      return [];
    }

    const mapped = contractLengths.map(
      (item: { contractLength: string; count: number }) => ({
        label: item.contractLength,
        value: item.contractLength, // Use actual contract length for backend filtering
        count: item.count || 0,
      })
    );

    console.log("Mapped contract length options:", mapped);
    return mapped;
  }, [contractLengthsResponse, isLoadingContractLengths, contractLengthsError]);

  // Map experiences from API to FilterOption format
  const experienceOptions: FilterOption[] = useMemo(() => {
    // Debug: Log API response
    if (experiencesResponse) {
      console.log("Experiences API Response:", experiencesResponse);
    }

    // If still loading, return empty array
    if (isLoadingExperiences) {
      console.log("Loading experiences...");
      return [];
    }

    // If error, log and return empty array
    if (experiencesError) {
      console.error("Error fetching experiences:", experiencesError);
      return [];
    }

    // Check if response has data
    if (!experiencesResponse?.data) {
      console.log("No experiences data in response:", experiencesResponse);
      return [];
    }

    // Check if data is an array
    if (!Array.isArray(experiencesResponse.data)) {
      console.error(
        "Experiences data is not an array:",
        experiencesResponse.data
      );
      return [];
    }

    const experiences = experiencesResponse.data;
    if (experiences.length === 0) {
      console.log("Experiences array is empty");
      return [];
    }

    const mapped = experiences.map(
      (item: { experience: string; count: number }) => ({
        label: item.experience,
        value: item.experience, // Use actual experience for backend filtering
        count: item.count || 0,
      })
    );

    console.log("Mapped experience options:", mapped);
    return mapped;
  }, [experiencesResponse, isLoadingExperiences, experiencesError]);

  const handleFilterChange = (newFilters: JobFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    // Close sidebar on mobile after applying filters
    setIsSidebarOpen(false);
    // Update URL params
    const params = new URLSearchParams();
    if (newFilters.industry && newFilters.industry.length > 0) {
      params.set("industry", newFilters.industry[0]!);
    }
    if (newFilters.location && newFilters.location.length > 0) {
      params.set("location", newFilters.location[0]!);
    }
    if (newFilters.jobType && newFilters.jobType.length > 0) {
      // Support multiple job types (comma-separated)
      params.set("jobType", newFilters.jobType.join(","));
    }
    if (newFilters.contractLength && newFilters.contractLength.length > 0) {
      params.set("contractLength", newFilters.contractLength[0]!);
    }
    if (newFilters.experience && newFilters.experience.length > 0) {
      params.set("experience", newFilters.experience[0]!);
    }
    router.push(`/jobs?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    // Update URL params
    const params = new URLSearchParams();
    if (searchQuery) {
      params.set("search", searchQuery);
    }
    // Keep existing filters
    if (filters.industry && filters.industry.length > 0) {
      params.set("industry", filters.industry[0]!);
    }
    if (filters.location && filters.location.length > 0) {
      params.set("location", filters.location[0]!);
    }
    if (filters.jobType && filters.jobType.length > 0) {
      params.set("jobType", filters.jobType.join(","));
    }
    if (filters.contractLength && filters.contractLength.length > 0) {
      params.set("contractLength", filters.contractLength[0]!);
    }
    if (filters.experience && filters.experience.length > 0) {
      params.set("experience", filters.experience[0]!);
    }
    router.push(`/jobs?${params.toString()}`);
  };

  const handleApply = (jobId: string) => {
    // Navigate to application page or open modal
    console.log("Apply for job:", jobId);
    // router.push(`/jobs/${jobId}/apply`);
  };

  const handleCopy = (jobCode: string) => {
    // Show toast notification
    console.log("Copied job code:", jobCode);
  };

  const handleSubmitResume = () => {
    // Navigate to resume submission page
    console.log("Submit resume");
    // router.push("/submit-resume");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .sidebar-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          .sidebar-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 10px;
          }
          .sidebar-scrollbar::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 10px;
          }
          .sidebar-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }
        `,
        }}
      />
      {/* Breadcrumb and Hero Section */}
      <PageHero
        title="Overseas Job Opportunities"
        subtitle="Discover legitimate employment opportunities abroad. We help Bangladeshi job seekers find work in Middle East, Europe, Malaysia, and beyond through legal work permits and proper visa processing."
        backgroundImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
        showBreadcrumb={true}
        breadcrumbItems={[{ label: "Home", href: "/" }, { label: "Jobs" }]}
      />

      {/* Header Search Bar */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearch}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Input
                type="text"
                placeholder="Search for overseas job opportunities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-4 pl-10"
              />
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </div>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
              Search
            </Button>
            {/* Location and Experience dropdowns can be added here */}
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Filter Toggle Button - Only visible on small devices */}
          <div className="lg:hidden">
            <Button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="w-full bg-red-600 hover:bg-red-700"
            >
              <Filter className="mr-2 h-4 w-4" />
              {isSidebarOpen ? "Hide Filters" : "Show Filters"}
            </Button>
          </div>

          {/* Overlay for mobile sidebar */}
          {isSidebarOpen && (
            <div
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}

          {/* Filter Sidebar */}
          <aside className="lg:w-96">
            <div
              className={`sidebar-scrollbar fixed top-0 left-0 z-50 h-full w-80 transform overflow-y-auto bg-white p-6 shadow-xl transition-transform duration-300 ease-in-out lg:sticky lg:top-20 lg:z-auto lg:h-auto lg:max-h-[calc(100vh-5rem)] lg:w-full lg:translate-x-0 lg:transform-none lg:shadow-none ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#cbd5e1 #f1f5f9",
              }}
            >
              {/* Close button for mobile */}
              <div className="mb-4 flex items-center justify-between lg:hidden">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSidebarOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                locationOptions={locationOptions}
                jobTypeOptions={jobTypeOptions}
                industryOptions={industryOptions}
                contractLengthOptions={contractLengthOptions}
                experienceOptions={experienceOptions}
                onSubmitResume={handleSubmitResume}
              />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="mb-6">
              <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
                {isLoading
                  ? "Loading jobs..."
                  : `Showing ${paginatedJobs.length} Jobs${totalJobs > 0 ? ` of ${totalJobs} Vacancies` : ""}`}
              </h1>
            </div>

            {/* Job Listings */}
            <DataState
              isLoading={isLoading}
              error={error}
              isEmpty={!isLoading && paginatedJobs.length === 0}
              loadingText="Loading jobs..."
              errorTitle="Failed to load jobs"
              errorMessage="Please try again later"
              emptyTitle="No jobs found"
              emptyMessage="No jobs found matching your criteria. Try adjusting your filters."
            >
              {paginatedJobs.length > 0 ? (
                <div className="space-y-4">
                  {paginatedJobs.map((job) => (
                    <JobCard
                      key={job._id}
                      job={job}
                      onApply={handleApply}
                      onCopy={handleCopy}
                    />
                  ))}
                </div>
              ) : null}
            </DataState>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPagesFromApi}
              onPageChange={setCurrentPage}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
