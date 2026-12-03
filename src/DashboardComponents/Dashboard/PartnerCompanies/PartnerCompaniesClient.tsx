"use client";

import ConfirmationDialog from "@/components/ui/confirmation-dialog";
import { Button } from "@/components/ui/button";
import {
  useDeletePartnerCompanyMutation,
  useGetAllPartnerCompaniesQuery,
  useTogglePartnerCompanyStatusMutation,
} from "@/redux/api/features/partnerCompany/partnerCompanyApi";
import { IPartnerCompany } from "@/types/partnerCompany";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import PartnerCompaniesTable from "./PartnerCompaniesTable";

export default function PartnerCompaniesClient() {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [partnerCompanyToDelete, setPartnerCompanyToDelete] =
    useState<string | null>(null);

  // RTK Query hooks
  const {
    data: partnerCompaniesResponse,
    isLoading,
    error,
  } = useGetAllPartnerCompaniesQuery();
  const [deletePartnerCompany, { isLoading: isDeleting }] =
    useDeletePartnerCompanyMutation();
  const [toggleStatus, { isLoading: isToggling }] =
    useTogglePartnerCompanyStatusMutation();

  const partnerCompanies: IPartnerCompany[] = Array.isArray(partnerCompaniesResponse?.data)
    ? partnerCompaniesResponse.data
    : [];

  const handleDelete = (id: string) => {
    setPartnerCompanyToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!partnerCompanyToDelete) return;

    try {
      await deletePartnerCompany(partnerCompanyToDelete).unwrap();
      toast.success("Partner company deleted successfully");
      setDeleteDialogOpen(false);
      setPartnerCompanyToDelete(null);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete partner company");
    }
  };

  const handleToggleStatus = async (partnerCompany: IPartnerCompany) => {
    try {
      await toggleStatus({
        id: partnerCompany._id,
        isActive: !partnerCompany.isActive,
      }).unwrap();
      toast.success(
        `Partner company ${partnerCompany.isActive ? "deactivated" : "activated"} successfully`
      );
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update partner company status");
    }
  };

  if (error) {
    return (
      <div className="p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 p-4">
          <p className="text-red-800">Error loading partner companies</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Partner Companies</h1>
          <p className="mt-1 text-muted-foreground">
            Manage partner employer companies displayed on homepage
          </p>
        </div>
        <Button
          onClick={() => router.push("/dashboard/admin/partner-companies/add")}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Company
        </Button>
      </div>

      {/* Table */}
      <PartnerCompaniesTable
        data={partnerCompanies}
        isLoading={isLoading}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        isDeleting={isDeleting}
        isToggling={isToggling}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Partner Company"
        description="Are you sure you want to delete this partner company? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        variant="destructive"
        isLoading={isDeleting}
      />
    </div>
  );
}

