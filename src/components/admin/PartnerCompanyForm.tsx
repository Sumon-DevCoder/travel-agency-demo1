"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  useCreatePartnerCompanyMutation,
  useUpdatePartnerCompanyMutation,
} from "@/redux/api/features/partnerCompany/partnerCompanyApi";
import { IPartnerCompany } from "@/types/partnerCompany";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface PartnerCompanyFormProps {
  partnerCompany?: IPartnerCompany;
  onCancel: () => void;
}

interface PartnerCompanyFormData {
  name: string;
  logo: string;
  alt?: string;
  isActive?: boolean;
  order?: number;
}

export default function PartnerCompanyForm({
  partnerCompany,
  onCancel,
}: PartnerCompanyFormProps) {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(
    partnerCompany?.logo || null
  );

  const [createPartnerCompany, { isLoading: isCreating }] =
    useCreatePartnerCompanyMutation();
  const [updatePartnerCompany, { isLoading: isUpdating }] =
    useUpdatePartnerCompanyMutation();

  const { handleSubmit, register, setValue, watch } =
    useForm<PartnerCompanyFormData>({
      defaultValues: {
        name: partnerCompany?.name || "",
        logo: partnerCompany?.logo || "",
        alt: partnerCompany?.alt || "",
        isActive: partnerCompany?.isActive ?? true,
        order: partnerCompany?.order || 0,
      },
    });

  const isActive = watch("isActive");

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
        "image/svg+xml",
      ];
      if (!allowedTypes.includes(file.type)) {
        toast.error(
          "Please select a valid image file (JPEG, PNG, GIF, WebP, SVG)"
        );
        return;
      }

      // Validate file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }

      setLogoFile(file);

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setLogoPreview(previewUrl);
      // Clear the URL input when file is selected
      setValue("logo", "");
    }
  };

  const onSubmit = async (data: PartnerCompanyFormData) => {
    // Enhanced validation
    if (!logoFile && !partnerCompany?.logo && !data.logo) {
      toast.error("Please select a logo file or provide a logo URL");
      return;
    }

    // For new partner companies, require a file or URL
    if (!partnerCompany && !logoFile && !data.logo) {
      toast.error("Please select a logo file or provide a logo URL");
      return;
    }

    try {
      // Prepare data
      const partnerCompanyData: any = {
        name: data.name,
        alt: data.alt || "",
        isActive: data.isActive ?? true,
        order: data.order || 0,
      };

      // If logo URL is provided and no file, use URL
      if (data.logo && !logoFile) {
        partnerCompanyData.logo = data.logo;
      }

      if (partnerCompany?._id) {
        // Update existing partner company
        const updatePayload: any = {
          id: partnerCompany._id,
          data: partnerCompanyData,
        };
        if (logoFile) {
          updatePayload.data.logo = logoFile;
        }

        await updatePartnerCompany(updatePayload).unwrap();
        toast.success("Partner company updated successfully");
      } else {
        // Create new partner company
        const createPayload: any = {
          ...partnerCompanyData,
        };
        if (logoFile) {
          createPayload.logo = logoFile;
        } else if (data.logo) {
          createPayload.logo = data.logo;
        }

        await createPartnerCompany(createPayload).unwrap();
        toast.success("Partner company created successfully");
      }
      onCancel();
    } catch (error: any) {
      toast.error(
        error?.data?.message || "Failed to save partner company"
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Company Name */}
      <div className="space-y-2">
        <Label htmlFor="name">
          Company Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          {...register("name", { required: "Company name is required" })}
          placeholder="e.g., Google, Microsoft"
        />
      </div>

      {/* Logo Upload */}
      <div className="space-y-2">
        <Label htmlFor="logo">
          Logo <span className="text-red-500">*</span>
        </Label>

        {/* Logo Preview */}
        {logoPreview && (
          <div className="mb-4">
            <img
              src={logoPreview}
              alt="Logo Preview"
              className="h-24 w-auto rounded border object-contain"
            />
          </div>
        )}

        <Input
          id="logo"
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/svg+xml"
          onChange={handleLogoChange}
          className={
            !logoFile && !partnerCompany?.logo && !watch("logo")
              ? "border-red-500"
              : ""
          }
        />
        <p className="text-xs text-gray-500">
          Supported formats: JPEG, PNG, GIF, WebP, SVG (Max 5MB)
        </p>

        {/* Or Logo URL */}
        <div className="mt-2">
          <Label htmlFor="logoUrl" className="text-sm text-gray-600">
            Or provide logo URL:
          </Label>
          <Input
            id="logoUrl"
            type="url"
            {...register("logo")}
            placeholder="https://example.com/logo.png"
            className="mt-1"
          />
        </div>
      </div>

      {/* Alt Text */}
      <div className="space-y-2">
        <Label htmlFor="alt">Alt Text (Optional)</Label>
        <Input
          id="alt"
          {...register("alt")}
          placeholder="e.g., Google Logo"
        />
      </div>

      {/* Order */}
      <div className="space-y-2">
        <Label htmlFor="order">Display Order</Label>
        <Input
          id="order"
          type="number"
          {...register("order", { valueAsNumber: true })}
          placeholder="0"
          min={0}
        />
        <p className="text-xs text-gray-500">
          Lower numbers appear first. Default: 0
        </p>
      </div>

      {/* Active Status */}
      <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
        <div className="space-y-0.5">
          <Label htmlFor="isActive">Active Status</Label>
          <p className="text-xs text-gray-500">
            Only active companies will be displayed on the homepage
          </p>
        </div>
        <Switch
          id="isActive"
          checked={isActive ?? true}
          onCheckedChange={(checked) => setValue("isActive", checked)}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={isCreating || isUpdating}>
          {isCreating || isUpdating ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : partnerCompany ? (
            "Update"
          ) : (
            "Create"
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isCreating || isUpdating}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

