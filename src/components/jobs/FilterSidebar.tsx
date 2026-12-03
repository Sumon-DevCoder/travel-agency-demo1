"use client";

import { FilterOption, JobFilters } from "@/types/job";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface FilterSidebarProps {
  filters: JobFilters;
  onFilterChange: (filters: JobFilters) => void;
  locationOptions: FilterOption[];
  jobTypeOptions: FilterOption[];
  industryOptions: FilterOption[];
  contractLengthOptions: FilterOption[];
  experienceOptions: FilterOption[];
  onSubmitResume?: () => void;
}

const FilterSidebar = ({
  filters,
  onFilterChange,
  locationOptions,
  jobTypeOptions,
  industryOptions,
  contractLengthOptions,
  experienceOptions,
}: FilterSidebarProps) => {
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    location: true,
    jobType: true,
    industry: true,
    contractLength: true,
    experience: true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCheckboxChange = (
    category: keyof JobFilters,
    value: string,
    checked: boolean
  ) => {
    // For location, jobType, industry, contractLength, and experience categories, allow only single selection (radio button behavior)
    if (
      category === "location" ||
      category === "jobType" ||
      category === "industry" ||
      category === "contractLength" ||
      category === "experience"
    ) {
      if (checked) {
        // If checked, set only this value (remove all others)
        const updatedFilters: JobFilters = {
          ...filters,
          [category]: [value],
        };
        onFilterChange(updatedFilters);
      } else {
        // If unchecked, remove the value
        const { [category]: _, ...restFilters } = filters;
        onFilterChange(restFilters);
      }
    } else {
      // For other categories, allow multiple selection (currently no other categories use this)
      const currentValues = (filters[category] as string[] | undefined) || [];
      const newValues = checked
        ? [...currentValues, value]
        : currentValues.filter((v) => v !== value);

      const updatedFilters: JobFilters = {
        ...filters,
      };

      if (newValues.length > 0) {
        (updatedFilters[category] as unknown as string[]) = newValues;
      } else {
        delete updatedFilters[category];
      }

      onFilterChange(updatedFilters);
    }
  };

  const isChecked = (category: keyof JobFilters, value: string) => {
    const values = filters[category] as string[] | undefined;
    return values?.includes(value) || false;
  };

  const FilterSection = ({
    title,
    sectionKey,
    options,
  }: {
    title: string;
    sectionKey: string;
    options: FilterOption[];
  }) => (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="flex w-full items-center justify-between py-3 text-left font-semibold text-gray-900"
      >
        <span>{title}</span>
        {expandedSections[sectionKey] ? (
          <ChevronUp className="h-4 w-4" />
        ) : (
          <ChevronDown className="h-4 w-4" />
        )}
      </button>

      {expandedSections[sectionKey] && (
        <div className="overflow-hidden">
          <div className="max-h-64 space-y-2 overflow-y-auto pt-2">
            {options.length === 0 ? (
              <p className="py-2 text-sm text-gray-500">No options available</p>
            ) : (
              options.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-2 text-sm text-gray-700 hover:text-gray-900"
                >
                  <input
                    type="checkbox"
                    checked={isChecked(
                      sectionKey as keyof JobFilters,
                      option.value
                    )}
                    onChange={(e) =>
                      handleCheckboxChange(
                        sectionKey as keyof JobFilters,
                        option.value,
                        e.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                  <span className="flex-1">
                    {option.label}
                    {option.count !== undefined && (
                      <span className="ml-1 text-gray-500">
                        ({option.count})
                      </span>
                    )}
                  </span>
                </label>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <aside className="w-full lg:w-80">
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-gray-900">Filter</h2>

        <div className="space-y-1">
          <FilterSection
            title="Location"
            sectionKey="location"
            options={locationOptions}
          />
          <FilterSection
            title="Job Type"
            sectionKey="jobType"
            options={jobTypeOptions}
          />
          <FilterSection
            title="Industry"
            sectionKey="industry"
            options={industryOptions}
          />
          <FilterSection
            title="Contract Length"
            sectionKey="contractLength"
            options={contractLengthOptions}
          />
          <FilterSection
            title="Experience"
            sectionKey="experience"
            options={experienceOptions}
          />
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
