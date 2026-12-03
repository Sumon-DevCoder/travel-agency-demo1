"use client";

import JobCategoryForm from "@/DashboardComponents/Dashboard/JobCategories/JobCategoryForm";
import {
  useGetJobCategoryByIdQuery,
  useUpdateJobCategoryWithImageMutation,
} from "@/redux/api/features/jobCategory/jobCategoryApi";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function EditJobCategoryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.["id"] as string;

  const { data, isLoading: isLoadingData } = useGetJobCategoryByIdQuery(id);
  const [updateJobCategory, { isLoading }] = useUpdateJobCategoryWithImageMutation();

  const handleSubmit = async (formData: FormData) => {
    try {
      await updateJobCategory({ id, data: formData }).unwrap();
      toast.success("Job category updated successfully");
      router.push("/dashboard/admin/job-categories");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update job category");
    }
  };

  if (isLoadingData) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading category...</p>
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-red-500">Category not found</p>
      </div>
    );
  }

  return (
    <JobCategoryForm
      onSubmit={handleSubmit}
      isLoading={isLoading}
      initialData={data.data}
      isEdit={true}
    />
  );
}

