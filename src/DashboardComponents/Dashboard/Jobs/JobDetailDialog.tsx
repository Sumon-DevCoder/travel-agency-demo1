"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Job } from "@/types/job";
import {
  FileText,
  Calendar,
  DollarSign,
  MapPin,
  User,
} from "lucide-react";
import { format } from "date-fns";

interface JobDetailDialogProps {
  job: Job;
  onClose: () => void;
}

const jobTypeColors: Record<string, string> = {
  "Full Time": "bg-blue-100 text-blue-800",
  "Part Time": "bg-green-100 text-green-800",
  Worker: "bg-yellow-100 text-yellow-800",
  Staff: "bg-purple-100 text-purple-800",
};

export default function JobDetailDialog({
  job,
  onClose,
}: JobDetailDialogProps) {
  const formatDate = (date: string | Date | undefined): string => {
    if (!date) return "N/A";
    try {
      const dateObj = typeof date === "string" ? new Date(date) : date;
      return format(dateObj, "MMMM dd, yyyy");
    } catch {
      return "N/A";
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{job.title}</DialogTitle>
          <DialogDescription>Job Code: {job.code}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Location
                </p>
                <p className="mt-1">{job.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="mt-1 h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Industry
                </p>
                <p className="mt-1">{job.industry}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="mt-1 h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Experience
                </p>
                <p className="mt-1">{job.experience}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="mt-1 h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Posted Date
                </p>
                <p className="mt-1">{formatDate(job.postedDate)}</p>
              </div>
            </div>
          </div>

          {/* Job Type and Details */}
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Job Type
              </p>
              <Badge
                className={`mt-1 ${
                  jobTypeColors[job.jobType] || "bg-gray-100 text-gray-800"
                }`}
              >
                {job.jobType}
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Vacancy
              </p>
              <p className="mt-1 font-semibold">{job.vacancy} positions</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Contract Length
              </p>
              <p className="mt-1">{job.contractLength}</p>
            </div>
          </div>

          {/* Salary Information */}
          <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
            <DollarSign className="mt-1 h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Salary
              </p>
              <p className="mt-1 text-lg font-semibold">
                {job.basicSalary} {job.currency || ""}
              </p>
            </div>
          </div>

          {/* Description */}
          {job.description && (
            <div>
              <p className="mb-2 text-sm font-medium text-muted-foreground">
                Description
              </p>
              <p className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm">
                {job.description}
              </p>
            </div>
          )}

          {/* Knowledge & Qualifications */}
          {job.knowledgeQualification &&
            job.knowledgeQualification.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">
                  Knowledge & Qualifications
                </p>
                <ul className="list-disc space-y-1 rounded-lg bg-gray-50 p-4 pl-6">
                  {job.knowledgeQualification.map((qual, index) => (
                    <li key={index} className="text-sm">
                      {qual}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Roles & Responsibilities */}
          {job.rolesResponsibilities &&
            job.rolesResponsibilities.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">
                  Roles & Responsibilities
                </p>
                <ul className="list-disc space-y-1 rounded-lg bg-gray-50 p-4 pl-6">
                  {job.rolesResponsibilities.map((role, index) => (
                    <li key={index} className="text-sm">
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t pt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}


