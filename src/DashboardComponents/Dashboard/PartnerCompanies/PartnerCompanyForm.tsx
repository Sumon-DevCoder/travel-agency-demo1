"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { IPartnerCompany } from "@/types/partnerCompany";
import { ArrowLeft, Upload, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

interface PartnerCompanyFormProps {
  onSubmit: (data: FormData) => Promise<void>;
  isLoading: boolean;
  initialData?: IPartnerCompany;
  isEdit?: boolean;
}

interface FormValues {
  name: string;
  logo: FileList | null;
  alt: string;
  isActive: boolean;
  order: number;
}

export default function PartnerCompanyForm({
  onSubmit,
  isLoading,
  initialData,
  isEdit = false,
}: PartnerCompanyFormProps) {
  const router = useRouter();
  const [logoPreview, setLogoPreview] = useState<string | null>(
    initialData?.logo || null
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    clearErrors,
  } = useForm<FormValues>({
    defaultValues: {
      name: initialData?.name || "",
      logo: null,
      alt: initialData?.alt || "",
      isActive: initialData?.isActive ?? true,
      order: initialData?.order || 0,
    },
    mode: "onChange",
  });

  const logoFile = watch("logo");
  const isActive = watch("isActive");

  // Handle image file preview
  useEffect(() => {
    if (logoFile && logoFile.length > 0) {
      const file = logoFile[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setLogoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
        // Clear validation error when file is uploaded
        clearErrors("logo");
      }
    } else if (initialData?.logo && !logoFile) {
      // Show existing image when editing
      setLogoPreview(initialData.logo);
    }
  }, [logoFile, initialData?.logo, clearErrors]);

  const handleRemoveImage = () => {
    setLogoPreview(null);
    setValue("logo", null);
  };

  const handleFormSubmit = async (data: FormValues) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("alt", data.alt || "");
    formData.append("isActive", data.isActive.toString());
    formData.append("order", data.order.toString());

    if (data.logo && data.logo.length > 0) {
      formData.append("logo", data.logo[0]!);
    } else if (initialData?.logo && isEdit) {
      // If editing and no new file, keep existing
      formData.append("logo", initialData.logo);
    }

    await onSubmit(formData);
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => router.push("/dashboard/admin/partner-companies")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">
            {isEdit ? "Edit" : "Add"} Partner Company
          </h1>
          <p className="mt-1 text-muted-foreground">
            {isEdit ? "Update" : "Create a new"} partner company
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Company Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Company Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                {...register("name", {
                  required: "Company name is required",
                  minLength: {
                    value: 2,
                    message: "Company name must be at least 2 characters",
                  },
                })}
                placeholder="e.g., Google, Microsoft"
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Logo Upload */}
            <div className="space-y-2">
              <Label htmlFor="logo">
                Logo {!isEdit && <span className="text-red-500">*</span>}
              </Label>

              {logoPreview ? (
                <div className="space-y-3">
                  <div className="relative inline-block">
                    <div className="relative h-48 w-48 overflow-hidden rounded-lg border">
                      <Image
                        src={logoPreview}
                        alt="Preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute -top-2 -right-2"
                      onClick={handleRemoveImage}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <div>
                    <label
                      htmlFor="logo"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      <Upload className="h-4 w-4" />
                      Change Image
                    </label>
                    <Input
                      id="logo"
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/svg+xml"
                      className="hidden"
                      {...register("logo")}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <label
                    htmlFor="logo"
                    className="flex h-32 w-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50"
                  >
                    <Upload className="h-8 w-8 text-muted-foreground" />
                    <span className="mt-2 text-sm text-muted-foreground">
                      Upload Image
                    </span>
                  </label>
                  <Input
                    id="logo"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,image/svg+xml"
                    className="hidden"
                    {...register("logo", {
                      required: !isEdit ? "Logo is required" : false,
                    })}
                  />
                </div>
              )}

              {errors.logo && (
                <p className="text-sm text-red-500">{errors.logo.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Supported formats: JPEG, PNG, GIF, WebP, SVG (Max 5MB)
              </p>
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

            {/* Active Status */}
            <div className="flex items-center justify-between space-x-2 rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="isActive">Active Status</Label>
                <p className="text-xs text-muted-foreground">
                  Only active companies will be displayed on the homepage
                </p>
              </div>
              <Switch
                id="isActive"
                checked={isActive ?? true}
                onCheckedChange={(checked) => setValue("isActive", checked)}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/dashboard/admin/partner-companies")}
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading
                  ? isEdit
                    ? "Updating..."
                    : "Creating..."
                  : isEdit
                    ? "Update Company"
                    : "Create Company"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

