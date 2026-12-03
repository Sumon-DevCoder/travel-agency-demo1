"use client";

import PageHeader from "@/components/admin/PageHeader";
import JobForm from "@/DashboardComponents/Dashboard/Jobs/JobForm";
import { useGetJobByIdQuery } from "@/redux/api/features/job/jobApi";
import { Job } from "@/types/job";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditJobPage() {
  const params = useParams();
  const id = params['id'] as string;
  const [jobData, setJobData] = useState<Job | null>(null);

  // Try to get job from localStorage first (if navigated from list)
  useEffect(() => {
    const storedJob = localStorage.getItem("editingJob");
    if (storedJob) {
      try {
        setJobData(JSON.parse(storedJob));
        localStorage.removeItem("editingJob");
      } catch {
        // If parsing fails, fetch from API
      }
    }
  }, []);

  // Fetch from API if not in localStorage or if localStorage data is invalid
  const { data: jobResponse, isLoading } = useGetJobByIdQuery(id, {
    skip: !!jobData || !id,
  });

  useEffect(() => {
    if (jobResponse?.data) {
      setJobData(jobResponse.data);
    }
  }, [jobResponse]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
          <p className="text-muted-foreground">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!jobData && !isLoading) {
    return (
      <div className="py-12 text-center">
        <p className="text-red-500">Job not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Job"
        description="Update job posting information"
      />
      <JobForm job={jobData} isEdit={true} />
    </div>
  );
}


