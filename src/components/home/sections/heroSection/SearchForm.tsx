"use client";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import {
  useGetCountriesWithToursQuery,
  useGetCountriesWithVisasQuery,
} from "@/redux/api/features/country/countryApi";
import { useGetUniqueLocationsQuery } from "@/redux/api/features/job/jobApi";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Check,
  ChevronDown,
  FileText,
  MapPin,
  Plane,
  Search,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

// Form validation schema - make fields optional since we validate based on active tab
const searchFormSchema = z.object({
  // Tour - country ID from database
  countryId: z.string().optional(),

  // Visa - country name
  visaCountry: z.string().optional(),

  // Job - location
  jobLocation: z.string().optional(),
});

type SearchFormData = z.infer<typeof searchFormSchema>;

// Enhanced Dropdown Component
interface EnhancedDropdownProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  options: { id: number | string; en: string; bn?: string }[];
  error?: string | undefined;
  disabled?: boolean;
  className?: string;
  isLoading?: boolean;
  useNameAsValue?: boolean; // If true, use 'en' name instead of 'id' as value
}

function EnhancedDropdown({
  value,
  onValueChange,
  placeholder,
  options,
  error,
  disabled = false,
  className,
  isLoading = false,
  useNameAsValue = false,
}: EnhancedDropdownProps) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const filteredOptions = options.filter((option) =>
    option.en.toLowerCase().includes(searchValue.toLowerCase())
  );

  const selectedOption = options.find((option) =>
    useNameAsValue
      ? option.en === value
      : option.id === value || option.en === value
  );

  return (
    <div className={cn("relative", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            disabled={disabled}
            className={cn(
              "h-11 w-full justify-between rounded-xl border bg-slate-50/70 px-3.5 text-left font-medium text-slate-800 shadow-xs transition-all duration-200 hover:border-indigo-400 hover:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 sm:px-4",
              error
                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                : "border-slate-200",
              !selectedOption && "text-slate-400",
              open && "border-indigo-500 bg-white shadow-sm"
            )}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <MapPin className="hidden h-4 w-4 flex-shrink-0 text-gray-400 sm:block" />
              <span className="truncate text-sm sm:text-base">
                {selectedOption ? selectedOption.en : placeholder}
              </span>
            </div>
            <ChevronDown
              className={cn(
                "ml-1 h-4 w-4 flex-shrink-0 text-gray-400 transition-transform duration-200 sm:ml-2",
                open && "rotate-180"
              )}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[--radix-popover-trigger-width] p-0"
          align="start"
          side="bottom"
        >
          <div className="p-4">
            <div className="relative mb-3">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${placeholder.toLowerCase()}...`}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pr-3 pl-10 text-sm transition-all duration-200 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200 focus:outline-none"
                autoFocus
              />
            </div>
            <div className="scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 max-h-60 overflow-y-auto">
              {isLoading ? (
                <div className="py-4 text-center text-sm text-gray-500">
                  <div className="mx-auto mb-2 h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div>
                  Loading...
                </div>
              ) : filteredOptions.length === 0 ? (
                <div className="py-4 text-center text-sm text-gray-500">
                  <Search className="mx-auto mb-2 h-6 w-6 text-gray-300" />
                  No {placeholder.toLowerCase()} found.
                </div>
              ) : (
                <div className="space-y-1 p-1">
                  {filteredOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        onValueChange(
                          useNameAsValue ? option.en : String(option.id)
                        );
                        setOpen(false);
                        setSearchValue("");
                      }}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200 hover:bg-blue-50 hover:shadow-sm",
                        (useNameAsValue
                          ? value === option.en
                          : value === String(option.id) ||
                            value === option.en) &&
                          "bg-blue-50 shadow-sm ring-1 ring-blue-200"
                      )}
                    >
                      <Check
                        className={cn(
                          "h-4 w-4 flex-shrink-0 text-blue-600 transition-opacity",
                          useNameAsValue
                            ? value === option.en
                              ? "opacity-100"
                              : "opacity-0"
                            : value === String(option.id) || value === option.en
                              ? "opacity-100"
                              : "opacity-0"
                        )}
                      />
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">
                          {option.en}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function SearchForm() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"tour" | "visa" | "job">("job");

  // Fetch countries with published tours
  const { data: tourCountriesData, isLoading: isLoadingTourCountries } =
    useGetCountriesWithToursQuery();

  // Fetch countries with active visas
  const { data: visaCountriesData, isLoading: isLoadingVisaCountries } =
    useGetCountriesWithVisasQuery();

  // Fetch unique job locations
  const { data: jobLocationsData, isLoading: isLoadingJobLocations } =
    useGetUniqueLocationsQuery();

  // Transform tour countries for dropdown
  const tourCountryOptions =
    tourCountriesData?.data?.map((country) => ({
      id: country._id || "",
      en: country.name,
    })) || [];

  // Transform visa countries for dropdown
  const visaCountryOptions =
    visaCountriesData?.data?.map((country) => ({
      id: country._id || "",
      en: country.name,
    })) || [];

  // Transform job locations for dropdown
  const jobLocationOptions =
    jobLocationsData?.data?.map((item) => ({
      id: item.location,
      en: item.location,
    })) || [];

  // React Hook Form setup
  const form = useForm<SearchFormData>({
    resolver: zodResolver(searchFormSchema),
    defaultValues: {
      countryId: "",
      visaCountry: "",
      jobLocation: "",
    },
  });

  // Clear errors when switching tabs
  useEffect(() => {
    form.clearErrors();
  }, [activeTab, form]);

  // Form submission handler
  const onSubmit = (data: SearchFormData) => {
    // Handle navigation based on active tab
    if (activeTab === "job") {
      if (data.jobLocation && data.jobLocation.trim() !== "") {
        // Navigate to jobs page with location filter
        router.push(`/jobs?location=${encodeURIComponent(data.jobLocation)}`);
      } else {
        form.setError("jobLocation", {
          type: "manual",
          message: "Please select a location",
        });
      }
    } else if (activeTab === "tour") {
      if (data.countryId && data.countryId.trim() !== "") {
        // Track search event
        const selectedCountry = tourCountryOptions.find(
          (c) => c.id === data.countryId
        );
        analytics.trackSearch(selectedCountry?.en || data.countryId, "package");

        // Navigate to package-details page with country ID
        router.push(`/package-details?country=${data.countryId}`);
      } else {
        form.setError("countryId", {
          type: "manual",
          message: "Please select a country",
        });
      }
    } else if (activeTab === "visa") {
      if (data.visaCountry && data.visaCountry.trim() !== "") {
        // Track search event
        const selectedCountry = visaCountryOptions.find(
          (c) => c.id === data.visaCountry
        );
        analytics.trackSearch(selectedCountry?.en || data.visaCountry, "visa");

        // Navigate to visa page with country name
        router.push(`/visa?country=${encodeURIComponent(data.visaCountry)}`);
      } else {
        form.setError("visaCountry", {
          type: "manual",
          message: "Please select a country",
        });
      }
    }
  };

  const tabs = [
    { id: "job" as const, label: "Job", icon: Users },
    { id: "tour" as const, label: "Tour", icon: Plane },
    { id: "visa" as const, label: "Visa", icon: FileText },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl rounded-2xl border border-white/70 bg-white/95 p-5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:rounded-3xl sm:p-7">
      {/* Tabs */}
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Tabs
          value={activeTab}
          onValueChange={(value) =>
            setActiveTab(value as "tour" | "visa" | "job")
          }
          className="mb-1"
        >
          <TabsList className="mb-5 grid h-auto w-full grid-cols-3 gap-2 rounded-xl bg-slate-100/90 p-1.5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex flex-col items-center gap-1.5 rounded-lg py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 data-[state=active]:bg-white data-[state=active]:text-indigo-600 data-[state=active]:shadow-sm sm:flex-row sm:gap-2 sm:py-3 sm:text-sm"
                >
                  <Icon className="h-4 w-4 transition-transform duration-200" />
                  <span className="capitalize">{tab.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Job Tab */}
          <TabsContent value="job" className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Select Location <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 sm:gap-3">
                <Controller
                  name="jobLocation"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <EnhancedDropdown
                      value={field.value || ""}
                      onValueChange={field.onChange}
                      placeholder="Select location"
                      options={jobLocationOptions}
                      error={fieldState.error?.message}
                      useNameAsValue={true}
                      isLoading={isLoadingJobLocations}
                      className="flex-1"
                    />
                  )}
                />
                <Button
                  type="submit"
                  className="group h-11 flex-shrink-0 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-6 text-white shadow-md shadow-indigo-500/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/35 sm:px-7"
                >
                  <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 sm:mr-2 sm:h-5 sm:w-5" />
                  <span className="hidden font-semibold sm:inline">Search</span>
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Tour Tab */}
          <TabsContent value="tour" className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Select Country <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 sm:gap-3">
                <Controller
                  name="countryId"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <EnhancedDropdown
                      value={field.value || ""}
                      onValueChange={field.onChange}
                      placeholder="Select country"
                      options={tourCountryOptions}
                      error={fieldState.error?.message}
                      isLoading={isLoadingTourCountries}
                      className="flex-1"
                    />
                  )}
                />
                <Button
                  type="submit"
                  className="group h-11 flex-shrink-0 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-6 text-white shadow-md shadow-indigo-500/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/35 sm:px-7"
                >
                  <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 sm:mr-2 sm:h-5 sm:w-5" />
                  <span className="hidden font-semibold sm:inline">Search</span>
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Visa Tab */}
          <TabsContent value="visa" className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Select Country <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 sm:gap-3">
                <Controller
                  name="visaCountry"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <EnhancedDropdown
                      value={field.value || ""}
                      onValueChange={field.onChange}
                      placeholder="Select country"
                      options={visaCountryOptions}
                      error={fieldState.error?.message}
                      useNameAsValue={true}
                      isLoading={isLoadingVisaCountries}
                      className="flex-1"
                    />
                  )}
                />
                <Button
                  type="submit"
                  className="group h-11 flex-shrink-0 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-6 text-white shadow-md shadow-indigo-500/25 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/35 sm:px-7"
                >
                  <Search className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 sm:mr-2 sm:h-5 sm:w-5" />
                  <span className="hidden font-semibold sm:inline">Search</span>
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </form>
    </div>
  );
}
