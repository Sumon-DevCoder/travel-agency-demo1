import { Job } from "@/types/job";
import { baseApi } from "../../baseApi";

export interface JobListResponse {
  success: boolean;
  message: string;
  data: Job[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface SingleJobResponse {
  success: boolean;
  message: string;
  data: Job;
}

export interface LocationResponse {
  success: boolean;
  message: string;
  data: Array<{ location: string; count: number }>;
}

export interface JobTypeResponse {
  success: boolean;
  message: string;
  data: Array<{ jobType: string; count: number }>;
}

export interface IndustryResponse {
  success: boolean;
  message: string;
  data: Array<{ industry: string; count: number }>;
}

export interface ContractLengthResponse {
  success: boolean;
  message: string;
  data: Array<{ contractLength: string; count: number }>;
}

export interface ExperienceResponse {
  success: boolean;
  message: string;
  data: Array<{ experience: string; count: number }>;
}

type CreateJobPayload = {
  code: string;
  title: string;
  experience: string;
  location: string;
  postedDate?: string;
  jobType: "Full Time" | "Part Time" | "Worker" | "Staff";
  industry: string;
  contractLength: string;
  vacancy: number;
  basicSalary: string;
  currency?: string;
  description?: string;
  knowledgeQualification?: string[];
  rolesResponsibilities?: string[];
};

type UpdateJobPayload = Partial<CreateJobPayload>;

type GetJobsParams = {
  page?: number;
  limit?: number;
  search?: string;
  industry?: string;
  location?: string;
  jobType?: string;
  contractLength?: string;
  experience?: string;
};

// Job API endpoints using RTK Query
export const jobApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all jobs with filters, search, and pagination
    getAllJobs: builder.query<JobListResponse, GetJobsParams | void>({
      query: (params: any = {}) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.search) queryParams.append("search", params.search);
        if (params.industry) queryParams.append("industry", params.industry);
        if (params.location) queryParams.append("location", params.location);
        if (params.jobType) queryParams.append("jobType", params.jobType);
        if (params.contractLength)
          queryParams.append("contractLength", params.contractLength);
        if (params.experience)
          queryParams.append("experience", params.experience);

        const queryString = queryParams.toString();
        return {
          url: `/jobs${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["jobs"],
    }),

    // Get single job by ID
    getJobById: builder.query<SingleJobResponse, string>({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: "GET",
      }),
      providesTags: (_, __, id) => [{ type: "jobs", id }],
    }),

    // Create job (Admin only)
    createJob: builder.mutation<SingleJobResponse, CreateJobPayload>({
      query: (data) => ({
        url: "/jobs/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["jobs"],
    }),

    // Update job (Admin only)
    updateJob: builder.mutation<
      SingleJobResponse,
      { id: string; data: UpdateJobPayload }
    >({
      query: ({ id, data }) => ({
        url: `/jobs/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_, __, { id }) => ["jobs", { type: "jobs", id }],
    }),

    // Delete job (Admin only)
    deleteJob: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["jobs"],
    }),

    // Get unique locations (Public)
    getUniqueLocations: builder.query<LocationResponse, void>({
      query: () => ({
        url: "/jobs/locations",
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),

    // Get unique job types (Public)
    getUniqueJobTypes: builder.query<JobTypeResponse, void>({
      query: () => ({
        url: "/jobs/job-types",
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),

    // Get unique industries (Public)
    getUniqueIndustries: builder.query<IndustryResponse, void>({
      query: () => ({
        url: "/jobs/industries",
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),

    // Get unique contract lengths (Public)
    getUniqueContractLengths: builder.query<
      ContractLengthResponse,
      void
    >({
      query: () => ({
        url: "/jobs/contract-lengths",
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),

    // Get unique experiences (Public)
    getUniqueExperiences: builder.query<ExperienceResponse, void>({
      query: () => ({
        url: "/jobs/experiences",
        method: "GET",
      }),
      providesTags: ["jobs"],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetAllJobsQuery,
  useGetJobByIdQuery,
  useCreateJobMutation,
  useUpdateJobMutation,
  useDeleteJobMutation,
  useGetUniqueLocationsQuery,
  useGetUniqueJobTypesQuery,
  useGetUniqueIndustriesQuery,
  useGetUniqueContractLengthsQuery,
  useGetUniqueExperiencesQuery,
} = jobApi;

