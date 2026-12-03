"use client";

import { useGetActivePartnerCompaniesQuery } from "@/redux/api/features/partnerCompany/partnerCompanyApi";
import { IPartnerCompany } from "@/types/partnerCompany";
import Image from "next/image";
import { useState } from "react";

const CompaniesSection = () => {
  // Fetch active partner companies from API
  const { data: companiesResponse, isLoading } =
    useGetActivePartnerCompaniesQuery();
  const companies = companiesResponse?.data || [];

  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (companyId: string) => {
    setImageErrors((prev) => ({ ...prev, [companyId]: true }));
  };

  const getFallbackLogo = (company: IPartnerCompany) => {
    // Generate a simple text-based logo as fallback
    const initials = company.name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 3)
      .toUpperCase();
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&size=200&background=random&color=fff&bold=true`;
  };

  // Show loading state if data is being fetched
  if (isLoading) {
    return (
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-10">
          <div className="mb-8 text-center sm:mb-10 lg:mb-12">
            <h2 className="text-xl font-semibold tracking-wider text-gray-900 uppercase sm:text-2xl md:text-3xl">
              Our Partner Employers
            </h2>
          </div>
          <div className="flex items-center justify-center py-12">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          </div>
        </div>
      </section>
    );
  }

  // Don't render if no companies available
  if (companies.length === 0) {
    return null;
  }

  return (
    <section className="border-y border-slate-100 bg-white py-16 sm:py-20">
      <div className="container mx-auto px-4 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-3 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase">
            Trusted Network
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            Our Global Partners
          </h2>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-8">
          {companies.map((company) => (
            <div
              key={company._id}
              className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-indigo-500/10"
            >
              <div className="relative h-14 w-full sm:h-16 md:h-20">
                <Image
                  src={
                    imageErrors[company._id]
                      ? getFallbackLogo(company)
                      : company.logo
                  }
                  alt={company.alt || company.name}
                  fill
                  className="rounded-xl object-contain object-center transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 25vw, 12vw"
                  onError={() => handleImageError(company._id)}
                  unoptimized
                />
              </div>
              <span className="mt-2 truncate text-center text-[11px] font-medium text-slate-500 group-hover:text-indigo-600">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompaniesSection;
