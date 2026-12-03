"use client";

import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Users } from "lucide-react";

interface HeroSectionProps {
  onFindOutMore?: () => void;
  onWatchTour?: () => void;
}

export default function HeroSection({}: HeroSectionProps) {
  const { getYearsOfExperience, getCustomerReviewCount, getDestinations } =
    useCompanyInfo();

  const yearsOfExperience = getYearsOfExperience();
  const customerReviewCount = getCustomerReviewCount();
  const destinations = getDestinations();

  // Travel images for the collage
  const travelImages = [
    {
      src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      alt: "Dubai skyline and luxury travel",
    },
    {
      src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80",
      alt: "Maldives luxury resort",
    },
    {
      src: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=800&q=80",
      alt: "Scenic Asian temple and coastline",
    },
    {
      src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80",
      alt: "Mountain adventure escape",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-4 sm:space-y-5 md:space-y-6"
          >
            {/* Header Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-sm font-medium text-green-600 sm:text-base">
                → About Us ←
              </p>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl leading-tight font-bold text-gray-900 sm:text-4xl lg:text-5xl"
            >
              Let&apos;s know About Our Journey
            </motion.h1>

            {/* Feature Boxes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
            >
              <div className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:gap-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 sm:h-12 sm:w-12">
                  <MapPin className="h-5 w-5 text-green-600 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-gray-900 sm:text-sm">
                    Mission & Vision
                  </h3>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:gap-3 sm:p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 sm:h-12 sm:w-12">
                  <Users className="h-5 w-5 text-gray-600 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-gray-900 sm:text-sm">
                    Focus On Customer
                  </h3>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="line-clamp-4 text-sm leading-relaxed text-gray-600 sm:text-base"
            >
              We are a trusted overseas employment agency helping Bangladeshi
              job seekers secure legitimate work opportunities abroad. From work
              permit processing to visa assistance and recruitment services, we
              handle everything for your overseas employment journey. Our
              commitment to legal processes, transparency, and customer support
              drives us to go beyond expectations in everything we do.
            </motion.p>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:mt-6 sm:p-5 md:p-6 lg:p-7"
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 lg:gap-6">
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-600 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                    {yearsOfExperience > 0 ? yearsOfExperience : "05"}
                  </div>
                  <div className="mt-1 text-[10px] text-gray-600 sm:mt-1.5 sm:text-xs md:text-sm lg:text-base">
                    Years of Experience
                  </div>
                </div>
                <div className="border-r border-l border-gray-200 text-center">
                  <div className="text-xl font-bold text-blue-600 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                    {customerReviewCount || "1000+"}
                  </div>
                  <div className="mt-1 text-[10px] text-gray-600 sm:mt-1.5 sm:text-xs md:text-sm lg:text-base">
                    Successful Placements
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-blue-600 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                    {destinations || "50+"}
                  </div>
                  <div className="mt-1 text-[10px] text-gray-600 sm:mt-1.5 sm:text-xs md:text-sm lg:text-base">
                    Countries Served
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mt-6 flex h-full items-center lg:mt-0"
          >
            <div className="grid w-full grid-cols-2 gap-2.5 sm:gap-3 md:gap-4">
              {travelImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="group relative overflow-hidden rounded-lg sm:rounded-xl"
                >
                  <div className="relative aspect-square min-h-[140px] sm:min-h-[180px] md:min-h-[220px] lg:min-h-[260px] xl:min-h-[300px]">
                    <Image
                      src={image.src}
                      alt={image.alt || "Travel image"}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  {/* Decorative dots pattern overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(0,0,0,0.1)_1px,_transparent_1px)] bg-[length:15px_15px] opacity-20 sm:bg-[length:20px_20px] sm:opacity-30"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
