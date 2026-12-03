export interface IEmailContact {
  designation: string;
  email: string;
}

export interface IPhoneContact {
  designation: string;
  number: string;
}

export interface IServiceContact {
  _id: string;
  contactCode: string;
  serviceContactType: "tour" | "visa";
  emailContacts: IEmailContact[];
  phoneContacts: IPhoneContact[];
  createdAt: string;
  updatedAt: string;
}

export type ServiceContact = IServiceContact;

export interface ServiceContactApiResponse {
  success: boolean;
  data: IServiceContact | IServiceContact[];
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

export interface ServiceContactApiHooks {
  serviceContacts: ServiceContact[];
  loading: boolean;
  error: string | null;
  fetchServiceContacts: (params?: {
    page?: number;
    limit?: number;
    type?: "tour" | "visa";
    search?: string;
  }) => Promise<ServiceContact[]>;
  refetch: () => void;
}
