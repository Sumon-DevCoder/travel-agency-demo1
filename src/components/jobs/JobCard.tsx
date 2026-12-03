"use client";

import { Job } from "@/types/job";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";

// Copy icon component
const CopyIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);

interface JobCardProps {
  job: Job;
  onApply?: (jobId: string) => void;
  onCopy?: (jobCode: string) => void;
}

const JobCard = ({ job, onApply, onCopy }: JobCardProps) => {
  const [isExpanded, setIsExpanded] = useState(job.isExpanded || false);
  const { getPrimaryPhone } = useCompanyInfo();

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      // Check if clipboard API is available
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(job.code);
        toast.success("Job code copied to clipboard!", {
          description: `Job code "${job.code}" has been copied successfully.`,
        });
        onCopy?.(job.code);
      } else {
        // Fallback method for older browsers or non-secure contexts
        const textArea = document.createElement("textarea");
        textArea.value = job.code;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
          const successful = document.execCommand("copy");
          if (successful) {
            toast.success("Job code copied to clipboard!", {
              description: `Job code "${job.code}" has been copied successfully.`,
            });
            onCopy?.(job.code);
          } else {
            throw new Error("Copy command failed");
          }
        } catch (err) {
          throw new Error("Copy command not supported");
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (error) {
      console.error("Copy failed:", error);
      toast.error("Failed to copy job code", {
        description: `Job code: ${job.code}. Please copy manually.`,
        duration: 5000,
      });
    }
  };

  const formatDate = (dateString: string | Date) => {
    const date =
      typeof dateString === "string" ? new Date(dateString) : dateString;
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleWhatsAppClick = () => {
    const primaryPhone = getPrimaryPhone();

    // Create message with job details
    const message = encodeURIComponent(
      `Hello! I'm interested in applying for the position: ${job.title}\n\nJob Code: ${job.code}\nLocation: ${job.location}\n\nI would like to know more about this opportunity.`
    );

    if (primaryPhone) {
      // Clean phone number and ensure it has country code
      let phoneNumber = primaryPhone.replace(/[^\d+]/g, "");

      // If it doesn't start with +, add +880
      if (!phoneNumber.startsWith("+")) {
        if (phoneNumber.startsWith("0")) {
          // Remove leading 0 and add +880
          phoneNumber = "+880" + phoneNumber.substring(1);
        } else {
          // Add +880 prefix
          phoneNumber = "+880" + phoneNumber;
        }
      }

      // Open WhatsApp with pre-filled message
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    } else {
      // Fallback phone number with message
      window.open(`https://wa.me/+8801611486480?text=${message}`, "_blank");
    }

    // Call onApply callback if provided
    onApply?.(job._id);
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
      {/* Main Content */}
      <div className="p-4 sm:p-5 lg:p-6">
        {/* Header Row */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <h3 className="mb-2 text-lg font-semibold text-gray-900 sm:text-xl">
              {job.title}
            </h3>
            <div className="flex flex-wrap gap-2 text-sm text-gray-600">
              <span>{job.experience}</span>
              <span className="text-gray-400">•</span>
              <span>{job.location}</span>
              <span className="text-gray-400">•</span>
              <span>{formatDate(job.postedDate)}</span>
            </div>
          </div>
          <Button
            onClick={handleWhatsAppClick}
            className="bg-blue-600 text-white hover:bg-blue-700 sm:ml-4"
            size="sm"
          >
            Apply via WhatsApp
          </Button>
        </div>

        {/* Job Details Grid */}
        <div className="mb-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4 sm:gap-4">
          <div>
            <span className="text-gray-500">Code:</span>
            <span className="ml-1 font-medium text-gray-900">{job.code}</span>
          </div>
          <div>
            <span className="text-gray-500">Type:</span>
            <span className="ml-1 font-medium text-gray-900">
              {job.jobType}
            </span>
          </div>
          <div>
            <span className="text-gray-500">Industry:</span>
            <span className="ml-1 font-medium text-gray-900">
              {job.industry}
            </span>
          </div>
          <div>
            <span className="text-gray-500">Contract:</span>
            <span className="ml-1 font-medium text-gray-900">
              {job.contractLength}
            </span>
          </div>
        </div>

        <div className="mb-4 text-sm">
          <span className="text-gray-500">Vacancy:</span>
          <span className="ml-1 font-medium text-gray-900">{job.vacancy}</span>
        </div>

        {/* Basic Salary */}
        {job.basicSalary && (
          <div className="mb-4 text-sm">
            <span className="text-gray-500">Basic Salary:</span>
            <span className="ml-1 font-semibold text-gray-900">
              {job.currency && job.currency !== "USD" ? `${job.currency} ` : ""}
              {job.basicSalary}
            </span>
          </div>
        )}

        {/* Expand/Collapse Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          {isExpanded ? (
            <>
              <span>Collapse</span>
              <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              <span>Expand</span>
              <ChevronDown className="h-4 w-4" />
            </>
          )}
        </button>

        {/* Expanded Content */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-4 border-t border-gray-200 pt-4">
                {/* Job Description */}
                {job.description && (
                  <div>
                    <h4 className="mb-2 font-semibold text-gray-900">
                      Job Description
                    </h4>
                    <p className="text-sm text-gray-700">{job.description}</p>
                  </div>
                )}

                {/* Knowledge & Qualification */}
                {job.knowledgeQualification &&
                  job.knowledgeQualification.length > 0 && (
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-900">
                        Knowledge & Qualification
                      </h4>
                      <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
                        {job.knowledgeQualification.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Roles & Responsibilities */}
                {job.rolesResponsibilities &&
                  job.rolesResponsibilities.length > 0 && (
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-900">
                        Roles & Responsibilities
                      </h4>
                      <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
                        {job.rolesResponsibilities.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Copy Button */}
      <button
        onClick={handleCopy}
        type="button"
        className="absolute right-4 bottom-4 z-10 rounded-full bg-gray-100 p-2 text-gray-600 transition-colors hover:cursor-pointer hover:bg-gray-200 hover:text-gray-900"
        title="Copy job code"
        aria-label={`Copy job code ${job.code}`}
      >
        <CopyIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default JobCard;
