"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Job } from "@/types/job";
import { Edit, Eye, MapPin, MoreVertical, Trash2 } from "lucide-react";
import { format } from "date-fns";

interface JobsDataTableProps {
  jobs: Job[];
  onEdit: (job: Job) => void;
  onDelete: (job: Job) => void;
  onView: (job: Job) => void;
  isDeleting?: boolean;
}

const jobTypeColors: Record<string, string> = {
  "Full Time": "bg-blue-100 text-blue-800",
  "Part Time": "bg-green-100 text-green-800",
  Worker: "bg-yellow-100 text-yellow-800",
  Staff: "bg-purple-100 text-purple-800",
};

export default function JobsDataTable({
  jobs,
  onEdit,
  onDelete,
  onView,
  isDeleting = false,
}: JobsDataTableProps) {
  const formatDate = (date: string | Date | undefined): string => {
    if (!date) return "N/A";
    try {
      const dateObj = typeof date === "string" ? new Date(date) : date;
      return format(dateObj, "MMM dd, yyyy");
    } catch {
      return "N/A";
    }
  };

  const truncateText = (text: string | undefined, maxLength: number = 50): string => {
    if (!text) return "N/A";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Industry</TableHead>
            <TableHead>Job Type</TableHead>
            <TableHead>Vacancy</TableHead>
            <TableHead>Posted Date</TableHead>
            <TableHead className="w-32">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-24 text-center">
                No jobs found.
              </TableCell>
            </TableRow>
          ) : (
            jobs.map((job) => (
              <TableRow key={job._id}>
                <TableCell className="font-medium">{job.code}</TableCell>
                <TableCell>
                  <div className="max-w-[300px]">
                    <p className="font-medium">{truncateText(job.title, 40)}</p>
                    {job.description && (
                      <p className="text-xs text-muted-foreground">
                        {truncateText(job.description, 60)}
                      </p>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <span>{job.location}</span>
                  </div>
                </TableCell>
                <TableCell>{job.industry}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      jobTypeColors[job.jobType] ||
                      "bg-gray-100 text-gray-800"
                    }
                  >
                    {job.jobType}
                  </Badge>
                </TableCell>
                <TableCell>{job.vacancy}</TableCell>
                <TableCell>{formatDate(job.postedDate)}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => onView(job)}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => onEdit(job)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => onDelete(job)}
                        className="text-red-600"
                        disabled={isDeleting}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}


