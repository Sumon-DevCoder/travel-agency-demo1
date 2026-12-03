import PageHeader from "@/components/admin/PageHeader";
import JobForm from "@/DashboardComponents/Dashboard/Jobs/JobForm";

export default function AddJobPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Create New Job"
        description="Add a new job posting to the system"
      />
      <JobForm />
    </div>
  );
}


