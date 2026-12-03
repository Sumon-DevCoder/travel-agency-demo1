"use client";

import PartnerCompanyForm from "@/DashboardComponents/Dashboard/PartnerCompanies/PartnerCompanyForm";
import { useCreatePartnerCompanyMutation } from "@/redux/api/features/partnerCompany/partnerCompanyApi";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AddPartnerCompanyPage() {
  const router = useRouter();
  const [createPartnerCompany, { isLoading }] = useCreatePartnerCompanyMutation();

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
      } else if (typeof logo === "string") {
        payload.logo = logo;
      }

      await createPartnerCompany(payload).unwrap();
      toast.success("Partner company created successfully");
      router.push("/dashboard/admin/partner-companies");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create partner company");
    }
  };

  return (
    <PartnerCompanyForm onSubmit={handleSubmit} isLoading={isLoading} />
  );
}

