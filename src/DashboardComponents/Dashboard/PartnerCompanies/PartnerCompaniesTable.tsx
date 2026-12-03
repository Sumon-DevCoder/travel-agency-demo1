"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { IPartnerCompany } from "@/types/partnerCompany";
import { Edit, ImageIcon, Loader2, Trash2, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

interface PartnerCompaniesTableProps {
  data: IPartnerCompany[];
  isLoading: boolean;
  onDelete: (id: string) => void;
  onToggleStatus: (partnerCompany: IPartnerCompany) => void;
  isDeleting: boolean;
  isToggling: boolean;
}

export default function PartnerCompaniesTable({
  data,
  isLoading,
  onDelete,
  onToggleStatus,
  isDeleting,
  isToggling,
}: PartnerCompaniesTableProps) {
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="rounded-lg border">
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <ImageIcon className="mx-auto mb-4 h-16 w-16 text-gray-400" />
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            No Partner Companies
          </h3>
          <p className="text-muted-foreground">
            Get started by adding your first partner company
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Desktop Table */}
      <div className="hidden lg:block">
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Logo</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Alt Text</TableHead>
                <TableHead className="w-[100px]">Order</TableHead>
                <TableHead className="w-[120px]">Status</TableHead>
                <TableHead className="w-[120px]">Created</TableHead>
                <TableHead className="text-right w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((partnerCompany) => (
                <TableRow key={partnerCompany._id}>
                  <TableCell>
                    {partnerCompany.logo ? (
                      <div className="h-16 w-24 overflow-hidden rounded-lg">
                        <img
                          src={partnerCompany.logo}
                          alt={partnerCompany.alt || partnerCompany.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="flex h-16 w-24 items-center justify-center rounded-lg bg-gray-200">
                        <ImageIcon className="h-6 w-6 text-gray-400" />
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="font-medium">
                    {partnerCompany.name}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {partnerCompany.alt || "N/A"}
                  </TableCell>
                  <TableCell>{partnerCompany.order || 0}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onToggleStatus(partnerCompany)}
                      disabled={isToggling}
                      className="h-8"
                    >
                      {partnerCompany.isActive ? (
                        <>
                          <Eye className="mr-2 h-4 w-4 text-green-600" />
                          <span className="text-green-600">Active</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="mr-2 h-4 w-4 text-gray-400" />
                          <span className="text-gray-400">Inactive</span>
                        </>
                      )}
                    </Button>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {partnerCompany.createdAt
                      ? new Date(partnerCompany.createdAt).toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          router.push(
                            `/dashboard/admin/partner-companies/edit/${partnerCompany._id}`
                          )
                        }
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(partnerCompany._id)}
                        disabled={isDeleting}
                      >
                        {isDeleting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {data.map((partnerCompany) => (
          <Card key={partnerCompany._id}>
            <CardContent className="p-4">
              <div className="space-y-4">
                {/* Logo */}
                <div className="flex justify-center">
                  {partnerCompany.logo ? (
                    <div className="h-24 w-full max-w-xs overflow-hidden rounded-lg">
                      <img
                        src={partnerCompany.logo}
                        alt={partnerCompany.alt || partnerCompany.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="flex h-24 w-full max-w-xs items-center justify-center rounded-lg bg-gray-200">
                      <ImageIcon className="h-8 w-8 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">
                    {partnerCompany.name}
                  </h3>
                  {partnerCompany.alt && (
                    <p className="text-sm text-gray-600">
                      Alt: {partnerCompany.alt}
                    </p>
                  )}
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <p>Order: {partnerCompany.order || 0}</p>
                    <p>
                      Created:{" "}
                      {partnerCompany.createdAt
                        ? new Date(partnerCompany.createdAt).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onToggleStatus(partnerCompany)}
                    disabled={isToggling}
                    className="flex-1"
                  >
                    {partnerCompany.isActive ? (
                      <>
                        <Eye className="mr-2 h-4 w-4 text-green-600" />
                        <span className="text-green-600">Active</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="mr-2 h-4 w-4 text-gray-400" />
                        <span className="text-gray-400">Inactive</span>
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      router.push(
                        `/dashboard/admin/partner-companies/edit/${partnerCompany._id}`
                      )
                    }
                    className="flex-1"
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDelete(partnerCompany._id)}
                    disabled={isDeleting}
                    className="flex-1"
                  >
                    {isDeleting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="mr-2 h-4 w-4" />
                    )}
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

