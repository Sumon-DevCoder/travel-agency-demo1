export interface IPartnerCompany {
  _id: string;
  name: string;
  logo: string;
  alt?: string;
  isActive?: boolean;
  order?: number;
  createdAt: string;
  updatedAt: string;
}

export interface PartnerCompanyResponse {
  success: boolean;
  message: string;
  data: IPartnerCompany | IPartnerCompany[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface PartnerCompanyFormData {
  name: string;
  logo?: File | string;
  alt?: string;
  isActive?: boolean;
  order?: number;
}

