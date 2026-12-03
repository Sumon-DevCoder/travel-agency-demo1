"use client";

import { Button } from "@/components/ui/button";
import { ITour } from "@/redux/api/features/tour/tourApi";
import { motion } from "framer-motion";
import { Star, Users } from "lucide-react";
import { useRouter } from "next/navigation";

interface OfferCardProps {
  tour: ITour;
  className?: string;
  showRating?: boolean;
  showMaxGroupSize?: boolean;
  variant?: "mobile" | "desktop";
  onClick?: (tourId: string | undefined) => void;
}

// Helper function to calculate discounted price
const calculateDiscountedPrice = (
  basePrice: number,
  offer?: {
    isActive: boolean;
    discountType: "flat" | "percentage";
    flatDiscount?: number;
    discountPercentage?: number;
  }
): number => {
  if (!offer || !offer.isActive) return basePrice;

  if (offer.discountType === "flat" && offer.flatDiscount) {
    return Math.max(0, basePrice - offer.flatDiscount);
  }

  if (offer.discountType === "percentage" && offer.discountPercentage) {
    return Math.max(
      0,
      basePrice - (basePrice * offer.discountPercentage) / 100
    );
  }

  return basePrice;
};

export default function OfferCard({
  tour,
  className = "",
  showRating = false,
  showMaxGroupSize = false,
  variant = "desktop",
  onClick,
}: OfferCardProps) {
  const router = useRouter();

  const discountedPrice = calculateDiscountedPrice(tour.basePrice, tour.offer);
  const destination =
    typeof tour.destination === "string" ? null : tour.destination;

  const handleClick = () => {
    if (onClick) {
      onClick(tour._id);
    } else {
      router.push(`/booking-details?id=${tour._id}`);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleClick();
  };

  const isMobile = variant === "mobile";

  return (
    <motion.div
      className={`hover-lift shadow-travel-lg group relative cursor-pointer overflow-hidden rounded-xl ${
        !isMobile ? "md:rounded-2xl" : ""
      } ${className}`}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
    >
      {/* Background Image */}
      <div
        className={`relative bg-gray-300 bg-cover bg-center bg-no-repeat ${
          isMobile ? "h-64" : "h-64 sm:h-72 md:h-80"
        }`}
        style={{
          backgroundImage: tour.coverImageUrl
            ? `url(${tour.coverImageUrl})`
            : undefined,
        }}
      >
        {/* Offer Badge */}
        {tour.offer?.isActive && (
          <div
            className={`absolute top-4 left-4 z-10 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white ${
              !isMobile ? "md:text-sm" : ""
            }`}
          >
            {tour.offer.label ||
              (tour.offer.discountType === "percentage"
                ? `${tour.offer.discountPercentage}% OFF`
                : "SPECIAL OFFER")}
          </div>
        )}

        {/* Rating Badge */}
        {showRating && (tour as any).rating && (
          <div className="absolute top-4 right-4 z-10">
            <div className="flex items-center gap-1 rounded-full bg-yellow-500 px-2 py-1 text-xs font-bold text-white shadow-lg">
              <Star className="h-3 w-3 fill-current" />
              <span>{(tour as any).rating}</span>
            </div>
          </div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        {/* Content */}
        <div
          className={`absolute inset-0 flex flex-col justify-end text-white ${
            isMobile ? "p-4" : "p-4 md:p-6 lg:p-8"
          }`}
        >
          {/* Subtitle - Destination & Duration */}
          <h4
            className={`mb-3 text-sm leading-tight font-semibold text-orange-500 ${
              isMobile ? "" : "sm:text-base md:mb-4 md:text-lg"
            }`}
          >
            {destination?.name || "Amazing Destination"} • {tour.duration?.days}
            D/{tour.duration?.nights}N
          </h4>

          {/* Duration & Group Size */}
          {showMaxGroupSize && (tour as any).maxGroupSize && (
            <div className="mb-3 flex items-center gap-4 text-xs text-white/80 sm:text-sm">
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>Max {(tour as any).maxGroupSize || "N/A"}</span>
              </div>
            </div>
          )}

          {/* Price */}
          <div
            className={`mb-3 text-sm font-bold ${
              isMobile ? "" : "sm:text-base md:mb-4 md:text-lg"
            }`}
          >
            <div className="flex items-center gap-2">
              {tour.offer?.isActive && (
                <span
                  className={`text-gray-300 line-through ${
                    isMobile ? "text-xs" : "text-xs sm:text-sm"
                  }`}
                >
                  ৳{tour.basePrice.toLocaleString()}
                </span>
              )}
              <span className="text-white">
                ৳{discountedPrice.toLocaleString()}
              </span>
            </div>
            {tour.offer?.isActive && !isMobile && (
              <span className="text-xs text-orange-500">
                Save{" "}
                {tour.offer.discountType === "percentage"
                  ? `${tour.offer.discountPercentage}%`
                  : `৳${tour.offer.flatDiscount?.toLocaleString()}`}
              </span>
            )}
          </div>

          {/* CTA Button */}
          <Button
            variant="secondary"
            size="sm"
            className={`w-full border-white/30 bg-white/20 text-xs text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-105 hover:border-white/50 hover:bg-white/30 ${
              !isMobile ? "sm:text-sm" : ""
            }`}
            onClick={handleButtonClick}
          >
            Book Now
          </Button>
        </div>

        {/* Hover Effect Overlay */}
        {!isMobile && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
        )}
      </div>
    </motion.div>
  );
}
