"use client";

import CustomForm from "@/components/CustomFormComponents/CustomForm";
import CustomInput from "@/components/CustomFormComponents/CustomInput";
import CustomSelect from "@/components/CustomFormComponents/CustomSelect";
import CustomTextarea from "@/components/CustomFormComponents/CustomTextarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  useCreateJobMutation,
  useUpdateJobMutation,
} from "@/redux/api/features/job/jobApi";
import { useGetAllJobCategoriesQuery } from "@/redux/api/features/jobCategory/jobCategoryApi";
import { Job } from "@/types/job";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface JobFormData {
  code: string;
  title: string;
  experience: string;
  location: string;
  postedDate: string;
  jobType: "Full Time" | "Part Time" | "Worker" | "Staff";
  industry: string;
  contractLength: string;
  vacancy: number;
  basicSalary: string;
  currency?: string;
  description?: string;
  knowledgeQualification?: string[];
  rolesResponsibilities?: string[];
}

interface JobFormProps {
  job?: Job | null;
  isEdit?: boolean;
}

export default function JobForm({ job, isEdit = false }: JobFormProps) {
  const router = useRouter();
  const [knowledgeItems, setKnowledgeItems] = useState<string[]>(
    job?.knowledgeQualification || [""]
  );
  const [rolesItems, setRolesItems] = useState<string[]>(
    job?.rolesResponsibilities || [""]
  );

  const { data: categoriesData } = useGetAllJobCategoriesQuery();
  const categories = Array.isArray(categoriesData?.data)
    ? categoriesData.data
    : [];

  const [createJob, { isLoading: isCreating }] = useCreateJobMutation();
  const [updateJob, { isLoading: isUpdating }] = useUpdateJobMutation();

  const isLoading = isCreating || isUpdating;

  // Format date for input
  const formatDateForInput = (date: string | Date | undefined): string => {
    if (!date) return "";
    try {
      const dateObj = typeof date === "string" ? new Date(date) : date;
      return dateObj.toISOString().split("T")[0] || "";
    } catch {
      return "";
    }
  };

  const defaultValues: JobFormData = {
    code: job?.code || "",
    title: job?.title || "",
    experience: job?.experience || "",
    location: job?.location || "",
    postedDate: formatDateForInput(job?.postedDate) || "",
    jobType: job?.jobType || "Full Time",
    industry: job?.industry || "",
    contractLength: job?.contractLength || "",
    vacancy: job?.vacancy || 1,
    basicSalary: job?.basicSalary || "",
    currency: job?.currency || "",
    description: job?.description || "",
    knowledgeQualification: job?.knowledgeQualification || [],
    rolesResponsibilities: job?.rolesResponsibilities || [],
  };

  const handleAddKnowledgeItem = () => {
    setKnowledgeItems([...knowledgeItems, ""]);
  };

  const handleRemoveKnowledgeItem = (index: number) => {
    if (knowledgeItems.length > 1) {
      setKnowledgeItems(knowledgeItems.filter((_, i) => i !== index));
    }
  };

  const handleKnowledgeChange = (index: number, value: string) => {
    const updated = [...knowledgeItems];
    updated[index] = value;
    setKnowledgeItems(updated);
  };

  const handleAddRolesItem = () => {
    setRolesItems([...rolesItems, ""]);
  };

  const handleRemoveRolesItem = (index: number) => {
    if (rolesItems.length > 1) {
      setRolesItems(rolesItems.filter((_, i) => i !== index));
    }
  };

  const handleRolesChange = (index: number, value: string) => {
    const updated = [...rolesItems];
    updated[index] = value;
    setRolesItems(updated);
  };

  const handleSubmit = async (data: JobFormData): Promise<void> => {
    // Filter out empty items
    const filteredKnowledge = knowledgeItems.filter((item) => item.trim() !== "");
    const filteredRoles = rolesItems.filter((item) => item.trim() !== "");

    const payload: any = {
      ...data,
    };
    
    if (data.postedDate) {
      payload.postedDate = new Date(data.postedDate).toISOString();
    }
    if (filteredKnowledge.length > 0) {
      payload.knowledgeQualification = filteredKnowledge;
    }
    if (filteredRoles.length > 0) {
      payload.rolesResponsibilities = filteredRoles;
    }

    try {
      if (isEdit && job?._id) {
        await updateJob({
          id: job._id,
          data: payload,
        }).unwrap();
        toast.success("Job updated successfully");
      } else {
        await createJob(payload).unwrap();
        toast.success("Job created successfully");
      }
      router.push("/dashboard/admin/jobs");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to save job");
    }
  };

  return (
    <CustomForm<JobFormData>
      onSubmit={handleSubmit}
      defaultValues={defaultValues}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CustomInput<JobFormData>
              name="code"
              label="Job Code"
              type="text"
              required
              placeholder="e.g., JOB-001"
            />

            <CustomInput<JobFormData>
              name="title"
              label="Job Title"
              type="text"
              required
              placeholder="e.g., Senior Software Engineer"
            />

            <CustomInput<JobFormData>
              name="experience"
              label="Experience Required"
              type="text"
              required
              placeholder="e.g., 5-10 Years"
            />

            <CustomInput<JobFormData>
              name="location"
              label="Location"
              type="text"
              required
              placeholder="e.g., Dubai, UAE"
            />

            <CustomInput<JobFormData>
              name="postedDate"
              label="Posted Date"
              type="date"
              required
            />
          </CardContent>
        </Card>

        {/* Job Details */}
        <Card>
          <CardHeader>
            <CardTitle>Job Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <CustomSelect<JobFormData>
              name="jobType"
              label="Job Type"
              required
              options={[
                { label: "Full Time", value: "Full Time" },
                { label: "Part Time", value: "Part Time" },
                { label: "Worker", value: "Worker" },
                { label: "Staff", value: "Staff" },
              ]}
            />

            <CustomSelect<JobFormData>
              name="industry"
              label="Industry"
              required
              options={categories.map((cat) => ({
                label: cat.name,
                value: cat.name,
              }))}
            />

            <CustomInput<JobFormData>
              name="contractLength"
              label="Contract Length"
              type="text"
              required
              placeholder="e.g., 12 months"
            />

            <CustomInput<JobFormData>
              name="vacancy"
              label="Vacancy"
              type="number"
              required
              placeholder="Number of positions"
            />
          </CardContent>
        </Card>
      </div>

      {/* Salary Information */}
      <Card>
        <CardHeader>
          <CardTitle>Salary Information</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CustomInput<JobFormData>
            name="basicSalary"
            label="Basic Salary"
            type="text"
            required
            placeholder="e.g., 5000"
          />

          <CustomInput<JobFormData>
            name="currency"
            label="Currency"
            type="text"
            placeholder="e.g., USD, AED"
          />
        </CardContent>
      </Card>

      {/* Description */}
      <Card>
        <CardHeader>
          <CardTitle>Description</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomTextarea<JobFormData>
            name="description"
            label="Job Description"
            placeholder="Enter detailed job description..."
            className="min-h-[150px]"
          />
        </CardContent>
      </Card>

      {/* Knowledge & Qualifications */}
      <Card>
        <CardHeader>
          <CardTitle>Knowledge & Qualifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {knowledgeItems.map((item, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={item}
                onChange={(e) => handleKnowledgeChange(index, e.target.value)}
                placeholder="Enter qualification requirement..."
                className="flex-1"
              />
              {knowledgeItems.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => handleRemoveKnowledgeItem(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={handleAddKnowledgeItem}
            className="w-full"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Qualification
          </Button>
        </CardContent>
      </Card>

      {/* Roles & Responsibilities */}
      <Card>
        <CardHeader>
          <CardTitle>Roles & Responsibilities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {rolesItems.map((item, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={item}
                onChange={(e) => handleRolesChange(index, e.target.value)}
                placeholder="Enter role/responsibility..."
                className="flex-1"
              />
              {rolesItems.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => handleRemoveRolesItem(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            onClick={handleAddRolesItem}
            className="w-full"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Role/Responsibility
          </Button>
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/dashboard/admin/jobs")}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading
            ? isEdit
              ? "Updating..."
              : "Creating..."
            : isEdit
              ? "Update Job"
              : "Create Job"}
        </Button>
      </div>
    </CustomForm>
  );
}


