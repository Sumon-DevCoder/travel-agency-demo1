"use client";

import { useGetActiveTourCategoriesQuery } from "@/redux/api/features/tourCategory/tourCategoryApi";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

interface PackageCardsSectionProps {
  className?: string;
}

export default function TourCategory({
  className = "",
}: PackageCardsSectionProps) {
  const router = useRouter();

  // Fetch tour categories from API
  const {
    data: tourCategoriesData,
    isLoading,
    error,
  } = useGetActiveTourCategoriesQuery();

  const tourCategories = tourCategoriesData?.data || [];

  const handleCategoryClick = useCallback(
    (categoryId: string) => {
      router.push(`/package-details?category=${categoryId}`);
    },
    [router]
  );

  // Loading state
  if (isLoading) {
    return (
      <section
        className={`relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20 ${className}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center sm:mb-12 lg:mb-16">
            <div className="mb-3 inline-flex items-center justify-center rounded-full bg-blue-100 p-2">
              <Star className="h-5 w-5 fill-blue-600 text-blue-600" />
            </div>
            <h2 className="mb-3 text-base font-bold text-gray-900 sm:mb-4 sm:text-lg md:text-xl lg:text-2xl">
              Explore Our{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tour Categories
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-[320px] animate-pulse rounded-xl bg-gray-200 sm:h-[360px]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section
        className={`relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 lg:py-20 ${className}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 text-center">
            <p className="text-gray-600">
              Failed to load tour categories. Please try again later.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-16 sm:py-20 lg:py-24 ${className}`}
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-100/20 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-purple-100/20 blur-3xl"></div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Cards - Staggered Grid Layout */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {tourCategories.map((category: any, index: number) => (
            <motion.div
              key={category._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              className="group relative cursor-pointer"
              onClick={() => handleCategoryClick(category._id)}
            >
              {/* Card Container */}
              <div className="relative h-[320px] overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-500 hover:shadow-xl sm:h-[360px]">
                {/* Image Container with Overlay */}
                <div className="relative h-3/5 overflow-hidden">
                  <div
                    className="h-full w-full bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-125"
                    style={{
                      backgroundImage: `url(${category.img || "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=600&fit=crop"})`,
                    }}
                  >
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/60"></div>

                    {/* Decorative Badge */}
                    <div className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur-sm">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-blue-600" />
                        <span className="text-[10px] font-semibold text-gray-800 sm:text-xs">
                          Category
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="relative h-2/5 bg-white p-4 sm:p-5">
                  <div>
                    <h3 className="mb-2 text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-xl">
                      {category.category_name}
                    </h3>
                    <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-gray-600 sm:text-sm">
                      {category.description ||
                        "Explore amazing destinations and create unforgettable memories"}
                    </p>

                    {/* CTA Button */}
                    <div className="flex items-center justify-between">
                      <button className="group/btn flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-all duration-300 hover:gap-2 sm:text-sm">
                        <span>Explore Now</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1 sm:h-4 sm:w-4" />
                      </button>
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600">
                        <ArrowRight className="h-3.5 w-3.5 text-blue-600 transition-colors duration-300 group-hover:text-white sm:h-4 sm:w-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/0 via-purple-600/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-10"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
