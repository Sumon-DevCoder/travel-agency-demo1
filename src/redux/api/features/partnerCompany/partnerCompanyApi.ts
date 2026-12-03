import {
  IPartnerCompany,
  PartnerCompanyFormData,
  PartnerCompanyResponse,
} from "@/types/partnerCompany";
import { baseApi } from "../../baseApi";

// Partner Company API endpoints using RTK Query
export const partnerCompanyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all partner companies
    getAllPartnerCompanies: builder.query<
      PartnerCompanyResponse,
      {
        page?: number;
        limit?: number;
        search?: string;
      } | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params && params.page) queryParams.append("page", params.page.toString());
        if (params && params.limit) queryParams.append("limit", params.limit.toString());
        if (params && params.search) queryParams.append("search", params.search);

        const queryString = queryParams.toString();
        return {
          url: `/partner-companies${queryString ? `?${queryString}` : ""}`,
          method: "GET",
        };
      },
      providesTags: ["partnerCompanies"],
    }),

    // Get active partner companies only
    getActivePartnerCompanies: builder.query<
      {
        success: boolean;
        message: string;
        data: IPartnerCompany[];
      },
      void
    >({
      query: () => ({
        url: "/partner-companies/active",
        method: "GET",
      }),
      providesTags: ["partnerCompanies"],
    }),

    // Get single partner company by ID
    getPartnerCompanyById: builder.query<PartnerCompanyResponse, string>({
      query: (id) => ({
        url: `/partner-companies/${id}`,
        method: "GET",
      }),
      providesTags: (_, __, id) => [{ type: "partnerCompanies", id }],
    }),

    // Create partner company
    createPartnerCompany: builder.mutation<
      PartnerCompanyResponse,
      PartnerCompanyFormData
    >({
      query: (formData) => {
        if (formData.logo instanceof File) {
          // If file is provided, use FormData
          const formDataToSend = new FormData();
          formDataToSend.append("name", formData.name);
          if (formData.alt) formDataToSend.append("alt", formData.alt);
          if (formData.isActive !== undefined)
            formDataToSend.append("isActive", formData.isActive.toString());
          if (formData.order !== undefined)
            formDataToSend.append("order", formData.order.toString());
          formDataToSend.append("logo", formData.logo);

          return {
            url: "/partner-companies/create",
            method: "POST",
            body: formDataToSend,
          };
        } else {
          // If no file, send JSON
          return {
            url: "/partner-companies/create",
            method: "POST",
            body: { body: formData },
          };
        }
      },
      invalidatesTags: ["partnerCompanies"],
    }),

    // Update partner company
    updatePartnerCompany: builder.mutation<
      PartnerCompanyResponse,
      { id: string; data: Partial<PartnerCompanyFormData> }
    >({
      query: ({ id, data }) => {
        if (data.logo instanceof File) {
          // If file is provided, use FormData
          const formDataToSend = new FormData();
          if (data.name) formDataToSend.append("name", data.name);
          if (data.alt) formDataToSend.append("alt", data.alt);
          if (data.isActive !== undefined)
            formDataToSend.append("isActive", data.isActive.toString());
          if (data.order !== undefined)
            formDataToSend.append("order", data.order.toString());
          formDataToSend.append("logo", data.logo);

          return {
            url: `/partner-companies/${id}`,
            method: "PATCH",
            body: formDataToSend,
          };
        } else {
          // If no file, send JSON
          return {
            url: `/partner-companies/${id}`,
            method: "PATCH",
            body: { body: data },
          };
        }
      },
      invalidatesTags: (_, __, { id }) => [
        { type: "partnerCompanies", id },
        "partnerCompanies",
      ],
    }),

    // Delete partner company
    deletePartnerCompany: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/partner-companies/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_, __, id) => [
        { type: "partnerCompanies", id },
        "partnerCompanies",
      ],
    }),

    // Toggle partner company status
    togglePartnerCompanyStatus: builder.mutation<
      PartnerCompanyResponse,
      {
        id: string;
        isActive: boolean;
      }
    >({
      query: ({ id, isActive }) => ({
        url: `/partner-companies/${id}/status`,
        method: "PATCH",
        body: { isActive },
      }),
      invalidatesTags: (_, __, { id }) => [
        { type: "partnerCompanies", id },
        "partnerCompanies",
      ],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetAllPartnerCompaniesQuery,
  useGetActivePartnerCompaniesQuery,
  useGetPartnerCompanyByIdQuery,
  useCreatePartnerCompanyMutation,
  useUpdatePartnerCompanyMutation,
  useDeletePartnerCompanyMutation,
  useTogglePartnerCompanyStatusMutation,
} = partnerCompanyApi;

