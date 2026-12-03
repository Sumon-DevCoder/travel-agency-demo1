"use client";

import PageHeader from "@/components/admin/PageHeader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useCreateServiceContactMutation,
  useDeleteServiceContactMutation,
  useGetServiceContactsQuery,
  useReorderServiceContactsMutation,
  useUpdateServiceContactMutation,
} from "@/redux/api/features/serviceContact/serviceContactApi";
import {
  CreateServiceContactFormData,
  createServiceContactSchema,
} from "@/schema/serviceContactSchema";
import { IServiceContact } from "@/types/serviceContact";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChevronLeft,
  ChevronRight,
  Edit,
  Eye,
  GripVertical,
  Loader2,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ServiceContactPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<IServiceContact | null>(
    null
  );
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [contactToDelete, setContactToDelete] =
    useState<IServiceContact | null>(null);
  const [previewContact, setPreviewContact] = useState<IServiceContact | null>(
    null
  );
  const [contactsOrder, setContactsOrder] = useState<IServiceContact[]>([]);

  // React Hook Form setup
  const {
    register,
    handleSubmit: handleFormSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
    control,
  } = useForm<CreateServiceContactFormData>({
    resolver: zodResolver(createServiceContactSchema),
    defaultValues: {
      contactCode: "",
      serviceContactType: "tour",
      emailContacts: [],
      phoneContacts: [],
    },
  });

  const {
    fields: emailFields,
    append: appendEmail,
    remove: removeEmail,
  } = useFieldArray({
    control,
    name: "emailContacts",
  });

  const {
    fields: phoneFields,
    append: appendPhone,
    remove: removePhone,
  } = useFieldArray({
    control,
    name: "phoneContacts",
  });

  // API Queries
  const {
    data: contactsData,
    isLoading,
    refetch,
  } = useGetServiceContactsQuery({
    page: currentPage,
    limit: 10,
    ...(searchTerm && { search: searchTerm }),
    ...(typeFilter !== "all" && { type: typeFilter as "tour" | "visa" }),
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  // Mutations
  const [createContact, { isLoading: isCreating }] =
    useCreateServiceContactMutation();
  const [updateContact, { isLoading: isUpdating }] =
    useUpdateServiceContactMutation();
  const [deleteContact, { isLoading: isDeleting }] =
    useDeleteServiceContactMutation();
  const [reorderContacts] = useReorderServiceContactsMutation();

  const contacts = contactsData?.data || [];
  const pagination = contactsData?.pagination;

  // Update order when contacts change
  useEffect(() => {
    if (contactsData?.data) {
      setContactsOrder(contactsData.data);
    }
  }, [contactsData?.data]);

  // Reset page when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, typeFilter]);

  // Handle form submission
  const handleSubmit = async (data: CreateServiceContactFormData) => {
    try {
      if (editingContact) {
        await updateContact({
          id: editingContact._id,
          data: data,
        }).unwrap();
        toast.success("Service contact updated successfully");
      } else {
        await createContact(data).unwrap();
        toast.success("Service contact created successfully");
      }

      resetForm();
      setIsDialogOpen(false);
      refetch();
    } catch (error: any) {
      if (error?.data?.errors && Array.isArray(error.data.errors)) {
        const errorMessages = error.data.errors
          .map((err: any) => err.message)
          .join(", ");
        toast.error(errorMessages);
      } else {
        toast.error(
          error?.data?.message || error?.message || "Something went wrong"
        );
      }
    }
  };

  // Handle delete
  const handleDelete = async () => {
    if (!contactToDelete) return;

    try {
      await deleteContact(contactToDelete._id).unwrap();
      toast.success("Service contact deleted successfully");
      setShowDeleteDialog(false);
      setContactToDelete(null);
      refetch();
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong");
    }
  };

  // Reset form
  const resetForm = () => {
    reset({
      contactCode: "",
      serviceContactType: "tour",
      emailContacts: [],
      phoneContacts: [],
    });
    setEditingContact(null);
  };

  // Handle edit
  const handleEdit = (contact: IServiceContact) => {
    setEditingContact(contact);
    reset({
      contactCode: contact.contactCode,
      serviceContactType: contact.serviceContactType,
      emailContacts: contact.emailContacts || [],
      phoneContacts: contact.phoneContacts || [],
    });
    setIsDialogOpen(true);
  };

  // Handle add new
  const handleAddNew = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  // Handle reorder
  const handleReorder = async (startIndex: number, endIndex: number) => {
    const newOrder = [...contactsOrder];
    const [removed] = newOrder.splice(startIndex, 1);
    if (removed) {
      newOrder.splice(endIndex, 0, removed);
      setContactsOrder(newOrder);

      try {
        const contactIds = newOrder
          .map((contact) => contact._id)
          .filter((id): id is string => !!id);

        if (contactIds.length === 0) {
          throw new Error("No valid contact IDs found");
        }

        await reorderContacts({ contactIds }).unwrap();
        toast.success("Service contacts reordered successfully");
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to save order");
        setContactsOrder(contacts);
      }
    }
  };

  // Drag and drop handlers
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      handleReorder(draggedIndex, dropIndex);
    }
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Service Contact Management"
        description="Manage tour and visa contact information"
      />

      <Card>
        <CardHeader>
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
            <div>
              <CardTitle>Service Contacts</CardTitle>
              <p className="text-muted-foreground text-sm">
                Manage contact information for tours and visas
              </p>
            </div>
            <Dialog
              open={isDialogOpen}
              onOpenChange={(open) => {
                setIsDialogOpen(open);
                if (!open) {
                  resetForm();
                }
              }}
            >
              <DialogTrigger asChild>
                <Button onClick={handleAddNew}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Service Contact
                </Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingContact
                      ? "Edit Service Contact"
                      : "Add New Service Contact"}
                  </DialogTitle>
                </DialogHeader>
                <form
                  onSubmit={handleFormSubmit(handleSubmit)}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contactCode">
                        Contact Code <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="contactCode"
                        placeholder="e.g., TOUR-001"
                        {...register("contactCode")}
                        className={errors.contactCode ? "border-red-500" : ""}
                      />
                      {errors.contactCode && (
                        <p className="text-sm text-red-500">
                          {errors.contactCode.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="serviceContactType">
                        Type <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={watch("serviceContactType")}
                        onValueChange={(value) =>
                          setValue(
                            "serviceContactType",
                            value as "tour" | "visa"
                          )
                        }
                      >
                        <SelectTrigger id="serviceContactType">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="tour">Tour</SelectItem>
                          <SelectItem value="visa">Visa</SelectItem>
                        </SelectContent>
                      </Select>
                      {errors.serviceContactType && (
                        <p className="text-sm text-red-500">
                          {errors.serviceContactType.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email Contacts */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Email Contacts</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          appendEmail({ designation: "", email: "" })
                        }
                      >
                        <Plus className="mr-1 h-3 w-3" />
                        Add Email
                      </Button>
                    </div>
                    {emailFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                      >
                        <Input
                          placeholder="Designation"
                          {...register(`emailContacts.${index}.designation`)}
                        />
                        <Input
                          placeholder="Email"
                          type="email"
                          {...register(`emailContacts.${index}.email`)}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeEmail(index)}
                          className="w-full sm:w-auto"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  {/* Phone Contacts */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Phone Contacts</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          appendPhone({ designation: "", number: "" })
                        }
                      >
                        <Plus className="mr-1 h-3 w-3" />
                        Add Phone
                      </Button>
                    </div>
                    {phoneFields.map((field, index) => (
                      <div
                        key={field.id}
                        className="grid grid-cols-1 gap-2 sm:grid-cols-3"
                      >
                        <Input
                          placeholder="Designation"
                          {...register(`phoneContacts.${index}.designation`)}
                        />
                        <Input
                          placeholder="Number"
                          {...register(`phoneContacts.${index}.number`)}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removePhone(index)}
                          className="w-full sm:w-auto"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={isCreating || isUpdating}>
                      {(isCreating || isUpdating) && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {editingContact ? "Update" : "Create"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-6 flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
              <Input
                placeholder="Search by code, designation, email, or number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="tour">Tour</SelectItem>
                <SelectItem value="visa">Visa</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-12 sm:table-cell">
                    Order
                  </TableHead>
                  <TableHead>Contact Code</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Email Contacts
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    Phone Contacts
                  </TableHead>
                  <TableHead className="w-32">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">
                      <Loader2 className="mx-auto h-6 w-6 animate-spin" />
                    </TableCell>
                  </TableRow>
                ) : contactsOrder.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">
                      No service contacts found
                    </TableCell>
                  </TableRow>
                ) : (
                  contactsOrder.map((contact, index) => (
                    <TableRow
                      key={contact._id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, index)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, index)}
                      onDragEnd={handleDragEnd}
                      className={`cursor-move transition-colors ${
                        draggedIndex === index
                          ? "bg-blue-50"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <TableCell className="hidden sm:table-cell">
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-500">
                            {index + 1}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{contact.contactCode}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            contact.serviceContactType === "tour"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {contact.serviceContactType.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="space-y-1">
                          {contact.emailContacts.length > 0 ? (
                            contact.emailContacts.map((email, idx) => (
                              <div key={idx} className="text-sm">
                                <span className="font-medium">
                                  {email.designation}:
                                </span>{" "}
                                <span className="text-gray-600">
                                  {email.email}
                                </span>
                              </div>
                            ))
                          ) : (
                            <span className="text-sm text-gray-400">None</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="space-y-1">
                          {contact.phoneContacts.length > 0 ? (
                            contact.phoneContacts.map((phone, idx) => (
                              <div key={idx} className="text-sm">
                                <span className="font-medium">
                                  {phone.designation}:
                                </span>{" "}
                                <span className="text-gray-600">
                                  {phone.number}
                                </span>
                              </div>
                            ))
                          ) : (
                            <span className="text-sm text-gray-400">None</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setPreviewContact(contact)}
                            className="h-8 w-8 p-0"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEdit(contact)}
                            className="h-8 w-8 p-0"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setContactToDelete(contact);
                              setShowDeleteDialog(true);
                            }}
                            disabled={isDeleting}
                            className="h-8 w-8 p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {pagination && pagination.pages > 1 && (
            <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="text-muted-foreground text-center text-sm sm:text-left">
                Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
                {Math.min(pagination.page * pagination.limit, pagination.total)}{" "}
                of {pagination.total} results
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1 || isLoading}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage >= pagination.pages || isLoading}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View/Preview Dialog */}
      <Dialog
        open={!!previewContact}
        onOpenChange={() => setPreviewContact(null)}
      >
        <DialogContent className="flex max-h-[90vh] flex-col sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Service Contact Details</DialogTitle>
          </DialogHeader>
          {previewContact && (
            <div className="flex-1 space-y-4 overflow-y-auto py-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label className="text-sm font-semibold text-gray-600">
                    Contact Code
                  </Label>
                  <p className="mt-1 text-sm">
                    <Badge variant="outline">
                      {previewContact.contactCode}
                    </Badge>
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-600">
                    Type
                  </Label>
                  <p className="mt-1">
                    <Badge
                      variant={
                        previewContact.serviceContactType === "tour"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {previewContact.serviceContactType.toUpperCase()}
                    </Badge>
                  </p>
                </div>
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-600">
                  Email Contacts
                </Label>
                {previewContact.emailContacts.length > 0 ? (
                  <div className="mt-2 space-y-2">
                    {previewContact.emailContacts.map((email, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border bg-gray-50 p-3"
                      >
                        <p className="text-sm font-medium text-gray-900">
                          {email.designation}
                        </p>
                        <p className="text-sm text-gray-600">{email.email}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-gray-400">
                    No email contacts
                  </p>
                )}
              </div>

              <div>
                <Label className="text-sm font-semibold text-gray-600">
                  Phone Contacts
                </Label>
                {previewContact.phoneContacts.length > 0 ? (
                  <div className="mt-2 space-y-2">
                    {previewContact.phoneContacts.map((phone, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border bg-gray-50 p-3"
                      >
                        <p className="text-sm font-medium text-gray-900">
                          {phone.designation}
                        </p>
                        <p className="text-sm text-gray-600">{phone.number}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-gray-400">
                    No phone contacts
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 border-t pt-4 sm:grid-cols-2">
                <div>
                  <Label className="text-sm font-semibold text-gray-600">
                    Created At
                  </Label>
                  <p className="mt-1 text-sm text-gray-600">
                    {new Date(previewContact.createdAt).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-semibold text-gray-600">
                    Updated At
                  </Label>
                  <p className="mt-1 text-sm text-gray-600">
                    {new Date(previewContact.updatedAt).toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      }
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              service contact.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
