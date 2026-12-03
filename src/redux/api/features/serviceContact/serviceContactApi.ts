import { IServiceContact } from "@/types/serviceContact";
import { baseApi } from "../../baseApi";

export interface ServiceContactFilters {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  type?: "tour" | "visa";
  search?: string;
}

export interface ServiceContactResponse {
  success: boolean;
  data: IServiceContact[];
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}

export interface CreateServiceContactRequest {
  contactCode: string;
  serviceContactType: "tour" | "visa";
  emailContacts: Array<{
    designation: string;
    email: string;
  }>;
  phoneContacts: Array<{
    designation: string;
    number: string;
  }>;
}

export interface UpdateServiceContactRequest {
  contactCode?: string;
  serviceContactType?: "tour" | "visa";
  emailContacts?: Array<{
    designation: string;
    email: string;
  }>;
  phoneContacts?: Array<{
    designation: string;
    number: string;
  }>;
}

// Inject service contact API endpoints
export const serviceContactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all service contacts with pagination and filters
    getServiceContacts: builder.query<
      ServiceContactResponse,
      ServiceContactFilters
    >({
      query: (params = {}) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.sortBy) queryParams.append("sortBy", params.sortBy);
        if (params.sortOrder) queryParams.append("sortOrder", params.sortOrder);
        if (params.type) queryParams.append("type", params.type);
        if (params.search) queryParams.append("search", params.search);

        return {
          url: `/service-contact/all?${queryParams.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["ServiceContact"],
    }),

    // Get service contact by ID
    getServiceContactById: builder.query<
      { success: boolean; data: IServiceContact },
      string
    >({
      query: (id) => ({
        url: `/service-contact/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "ServiceContact", id }],
    }),

    // Get service contact by code
    getServiceContactByCode: builder.query<
      { success: boolean; data: IServiceContact },
      string
    >({
      query: (code) => ({
        url: `/service-contact/by-code/${code}`,
        method: "GET",
      }),
      providesTags: (_result, _error, code) => [
        { type: "ServiceContact", id: code },
      ],
    }),

    // Get service contacts by type
    getServiceContactsByType: builder.query<
      ServiceContactResponse,
      {
        type: "tour" | "visa";
        page?: number;
        limit?: number;
        sortBy?: string;
        sortOrder?: "asc" | "desc";
      }
    >({
      query: ({ type, ...params }) => {
        const queryParams = new URLSearchParams();
        if (params.page) queryParams.append("page", params.page.toString());
        if (params.limit) queryParams.append("limit", params.limit.toString());
        if (params.sortBy) queryParams.append("sortBy", params.sortBy);
        if (params.sortOrder) queryParams.append("sortOrder", params.sortOrder);

        return {
          url: `/service-contact/by-type/${type}?${queryParams.toString()}`,
          method: "GET",
        };
      },
      providesTags: ["ServiceContact"],
    }),

    // Create service contact
    createServiceContact: builder.mutation<
      { success: boolean; data: IServiceContact },
      CreateServiceContactRequest
    >({
      query: (data) => ({
        url: "/service-contact/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["ServiceContact"],
    }),

    // Update service contact
    updateServiceContact: builder.mutation<
      { success: boolean; data: IServiceContact },
      { id: string; data: UpdateServiceContactRequest }
    >({
      query: ({ id, data }) => ({
        url: `/service-contact/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (_, __, { id }) => [
        { type: "ServiceContact", id },
        "ServiceContact",
      ],
    }),

    // Delete service contact
    deleteServiceContact: builder.mutation<
      { success: boolean; message: string },
      string
    >({
      query: (id) => ({
        url: `/service-contact/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ServiceContact"],
    }),

    // Reorder service contacts
    reorderServiceContacts: builder.mutation<
      { success: boolean; data: IServiceContact[] },
      { contactIds: string[] }
    >({
      query: ({ contactIds }) => ({
        url: "/service-contact/reorder",
        method: "PATCH",
        body: { contactIds },
      }),
      invalidatesTags: ["ServiceContact"],
    }),
  }),
});

export const {
  useGetServiceContactsQuery,
  useGetServiceContactByIdQuery,
  useGetServiceContactByCodeQuery,
  useGetServiceContactsByTypeQuery,
  useCreateServiceContactMutation,
  useUpdateServiceContactMutation,
  useDeleteServiceContactMutation,
  useReorderServiceContactsMutation,
} = serviceContactApi;
