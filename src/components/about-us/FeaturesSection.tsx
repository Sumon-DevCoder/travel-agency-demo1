"use client";

import {
  Globe,
  DollarSign,
  Calendar,
  MapPin,
  Phone,
  RefreshCw,
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Globe,
      iconColor: "text-green-500",
      bgColor: "bg-green-100",
      title: "Global Job Opportunities",
    },
    {
      icon: DollarSign,
      iconColor: "text-yellow-500",
      bgColor: "bg-yellow-100",
      title: "Transparent Fees",
    },
    {
      icon: Calendar,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-100",
      title: "Fast Processing",
    },
    {
      icon: MapPin,
      iconColor: "text-green-500",
      bgColor: "bg-green-100",
      title: "Legal Work Permits",
    },
    {
      icon: Phone,
      iconColor: "text-yellow-500",
      bgColor: "bg-yellow-100",
      title: "24/7 Support",
    },
    {
      icon: RefreshCw,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-100",
      title: "Complete Guidance",
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 lg:mb-16">
          <p className="mb-2 text-sm font-medium text-green-500 sm:text-base">
            → Our Success ←
          </p>
          <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:mb-4 sm:text-3xl lg:text-4xl">
            Why Choose Us
          </h2>
          <p className="text-base text-gray-600 sm:text-lg lg:text-xl">
            We ensure your overseas employment journey is legal, safe, and fully
            supported
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl bg-gray-50/50 p-5 shadow-sm transition-all duration-300 hover:shadow-md sm:rounded-2xl sm:p-6 lg:p-8"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${feature.bgColor} transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16`}
                  >
                    <IconComponent
                      className={`h-7 w-7 ${feature.iconColor} sm:h-8 sm:w-8`}
                    />
                  </div>
                  <h3 className="line-clamp-2 text-lg font-bold text-gray-900 sm:text-xl">
                    {feature.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

