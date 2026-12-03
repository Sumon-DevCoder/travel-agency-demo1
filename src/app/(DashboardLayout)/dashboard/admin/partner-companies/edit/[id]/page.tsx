"use client";

import PartnerCompanyForm from "@/DashboardComponents/Dashboard/PartnerCompanies/PartnerCompanyForm";
import {
  useGetPartnerCompanyByIdQuery,
  useUpdatePartnerCompanyMutation,
} from "@/redux/api/features/partnerCompany/partnerCompanyApi";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function EditPartnerCompanyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.["id"] as string;

  const { data, isLoading: isLoadingData } = useGetPartnerCompanyByIdQuery(id);
  const [updatePartnerCompany, { isLoading }] = useUpdatePartnerCompanyMutation();

  const handleSubmit = async (formData: FormData) => {
    try {
      // Extract form data
      const name = formData.get("name") as string;
      const alt = formData.get("alt") as string;
      const isActive = formData.get("isActive") === "true";
      const order = parseInt(formData.get("order") as string) || 0;
      const logo = formData.get("logo");

      // Prepare payload
      const payload: any = {
        name,
        alt: alt || "",
        isActive,
        order,
      };

      // Handle logo (file or URL)
      if (logo instanceof File) {
        payload.logo = logo;
      } else if (typeof logo === "string" && logo) {
        payload.logo = logo;
      }

      await updatePartnerCompany({ id, data: payload }).unwrap();
      toast.success("Partner company updated successfully");
      router.push("/dashboard/admin/partner-companies");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update partner company");
    }
  };

  if (isLoadingData) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading company...</p>
      </div>
    );
  }

  if (!data?.data) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-red-500">Company not found</p>
      </div>
    );
  }

  // Type guard: ensure data.data is a single object, not an array
  const partnerCompany = Array.isArray(data.data) ? data.data[0] : data.data;

  if (!partnerCompany) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-red-500">Company not found</p>
      </div>
    );
  }

  return (
    <PartnerCompanyForm
      onSubmit={handleSubmit}
      isLoading={isLoading}
      initialData={partnerCompany}
      isEdit={true}
    />
  );
}

