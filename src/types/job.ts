export interface JobCategory {
  _id: string;
  name: string;
  image: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Job {
  _id: string;
  code: string;
  title: string;
  experience: string; // e.g., "6-17 Years"
  location: string;
  postedDate: string | Date;
  jobType: "Full Time" | "Part Time" | "Worker" | "Staff";
  industry: string;
  contractLength: string; // e.g., "17 months"
  vacancy: number;
  basicSalary: string;
  currency?: string;
  description?: string;
  knowledgeQualification?: string[];
  rolesResponsibilities?: string[];
  isExpanded?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobFilters {
  location?: string[];
  jobType?: string[];
  industry?: string[];
  contractLength?: string[];
  experience?: string[];
  search?: string;
}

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

export interface FilterOption {
  label: string;
  value: string;
  count?: number;
}
