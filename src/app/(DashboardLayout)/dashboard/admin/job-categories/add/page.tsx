"use client";

import JobCategoryForm from "@/DashboardComponents/Dashboard/JobCategories/JobCategoryForm";
import { useCreateJobCategoryWithImageMutation } from "@/redux/api/features/jobCategory/jobCategoryApi";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AddJobCategoryPage() {
  const router = useRouter();
  const [createJobCategory, { isLoading }] = useCreateJobCategoryWithImageMutation();

  const handleSubmit = async (formData: FormData) => {
    try {
      await createJobCategory(formData).unwrap();
      toast.success("Job category created successfully");
      router.push("/dashboard/admin/job-categories");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create job category");
    }
  };

  return <JobCategoryForm onSubmit={handleSubmit} isLoading={isLoading} />;
}

