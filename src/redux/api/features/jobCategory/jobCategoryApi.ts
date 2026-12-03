import { JobCategory } from "@/types/job";
import { baseApi } from "../../baseApi";

export interface JobCategoryResponse {
  success: boolean;
  message: string;
  data: JobCategory[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface SingleJobCategoryResponse {
  success: boolean;
  message: string;
  data: JobCategory;
}

type CreateJobCategoryPayload = {
  name: string;
  image: string;
  slug: string;
};

type UpdateJobCategoryPayload = Partial<CreateJobCategoryPayload>;

// Job Category API endpoints using RTK Query
export const jobCategoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all job categories
    getAllJobCategories: builder.query<
      JobCategoryResponse,
      { page?: number; limit?: number; search?: string } | void
    >({
      query: (params: any = {}) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.search) queryParams.append("search", params.search);

        const queryString = queryParams.toString();
        return {
          url: `/job-categories${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["jobCategories"],
    }),

    // Get single job category by ID
    getJobCategoryById: builder.query<SingleJobCategoryResponse, string>({
      query: (id) => ({
        url: `/job-categories/${id}`,
        method: "GET",
      }),
      providesTags: (_, __, id) => [{ type: "jobCategories", id }],
    }),

    // Create job category (Admin only)
    createJobCategory: builder.mutation<
      SingleJobCategoryResponse,
      CreateJobCategoryPayload
    >({
      query: (data) => ({
        url: "/job-categories/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["jobCategories"],
    }),

    // Create job category with image (Admin only)
    createJobCategoryWithImage: builder.mutation<
      SingleJobCategoryResponse,
      FormData
    >({
      query: (data) => ({
        url: "/job-categories/with-image",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["jobCategories"],
    }),

    // Update job category (Admin only)
    updateJobCategory: builder.mutation<
      SingleJobCategoryResponse,
      { id: string; data: UpdateJobCategoryPayload }
    >({
      query: ({ id, data }) => ({
        url: `/job-categories/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_, __, { id }) => [
        "jobCategories",
        { type: "jobCategories", id },
      ],
    }),

    // Update job category with image (Admin only)
    updateJobCategoryWithImage: builder.mutation<
      SingleJobCategoryResponse,
      { id: string; data: FormData }
    >({
      query: ({ id, data }) => ({
        url: `/job-categories/${id}/with-image`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (_, __, { id }) => [
        "jobCategories",
        { type: "jobCategories", id },
      ],
    }),

    // Delete job category (Admin only)
    deleteJobCategory: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/job-categories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["jobCategories"],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetAllJobCategoriesQuery,
  useGetJobCategoryByIdQuery,
  useCreateJobCategoryMutation,
  useCreateJobCategoryWithImageMutation,
  useUpdateJobCategoryMutation,
  useUpdateJobCategoryWithImageMutation,
  useDeleteJobCategoryMutation,
} = jobCategoryApi;

