"use client";

import { Button } from "@/components/ui/button";
import DataState from "@/components/shared/DataState";
import { useGetAllBannersQuery } from "@/redux/api/features/banner/bannerApi";
import { HeroSectionProps } from "@/types/banner";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRightLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";

export default function HeroSection({
  className = "",
  bannerData,
}: HeroSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [prevImageIndex, setPrevImageIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Get company info for WhatsApp
  const { getPrimaryPhone } = useCompanyInfo();

  // Fetch banners from API
  const { data: bannersResponse, error } = useGetAllBannersQuery();
  const banners = bannersResponse?.data || [];

  // Use API data if no bannerData prop is provided
  const displayBanners = bannerData || banners;

  // Preload images to prevent blank screen
  const preloadImage = useCallback((src: string, isFirst = false) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        setLoadedImages((prev) => new Set([...prev, src]));
        if (isFirst) {
          // Hide loader when first image loads
          setTimeout(() => setIsInitialLoading(false), 300);
        }
        resolve(src);
      };
      img.onerror = reject;
      img.src = src;
    });
  }, []);

  // Preload all banner images
  useEffect(() => {
    if (displayBanners && displayBanners.length > 0) {
      displayBanners.forEach((banner, index) => {
        const imageUrl = Array.isArray(banner.backgroundImage)
          ? banner.backgroundImage[0]
          : banner.backgroundImage;
        if (imageUrl) {
          // First image gets priority
          preloadImage(imageUrl, index === 0);
        }
      });
    }
  }, [displayBanners, preloadImage]);

  // Auto-rotate carousel
  useEffect(() => {
    if (
      !displayBanners ||
      displayBanners.length === 0 ||
      displayBanners.length === 1
    )
      return;

    const interval = setInterval(() => {
      if (!isTransitioning) {
        setIsTransitioning(true);
        setCurrentImageIndex((prev) => {
          const next = (prev + 1) % displayBanners.length;
          setPrevImageIndex(prev);
          return next;
        });
        setTimeout(() => setIsTransitioning(false), 800);
      }
    }, 6000);

    return () => clearInterval(interval);
  }, [displayBanners, isTransitioning]);

  const nextImage = () => {
    if (!displayBanners || displayBanners.length === 0 || isTransitioning)
      return;
    setIsTransitioning(true);
    setCurrentImageIndex((prev) => {
      const next = (prev + 1) % displayBanners.length;
      setPrevImageIndex(prev);
      return next;
    });
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const prevImage = () => {
    if (!displayBanners || displayBanners.length === 0 || isTransitioning)
      return;
    setIsTransitioning(true);
    setCurrentImageIndex((prev) => {
      const next = (prev - 1 + displayBanners.length) % displayBanners.length;
      setPrevImageIndex(prev);
      return next;
    });
    setTimeout(() => setIsTransitioning(false), 800);
  };

  // Handle WhatsApp click
  const handleWhatsAppClick = () => {
    const primaryPhone = getPrimaryPhone();

    // Create a meaningful message
    const message = encodeURIComponent(
      "Hello! I'm interested in your travel packages and services. I would like to get more information and discuss my travel plans. Can you please help me?"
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
  };

  const currentBanner = displayBanners[currentImageIndex];
  const prevBanner = displayBanners[prevImageIndex];

  // Get image URLs (handle both string and array)
  const currentImageUrl = currentBanner?.backgroundImage
    ? Array.isArray(currentBanner.backgroundImage)
      ? currentBanner.backgroundImage[0]
      : currentBanner.backgroundImage
    : null;
  const prevImageUrl = prevBanner?.backgroundImage
    ? Array.isArray(prevBanner.backgroundImage)
      ? prevBanner.backgroundImage[0]
      : prevBanner.backgroundImage
    : null;

  // Check if current and previous images are loaded
  const isCurrentImageLoaded =
    currentImageUrl && loadedImages.has(currentImageUrl);
  const isPrevImageLoaded = prevImageUrl && loadedImages.has(prevImageUrl);

  // Show error or empty state
  if (error) {
    return (
      <DataState
        error={error}
        errorTitle="Failed to load banners"
        errorMessage="Please try again later"
        variant="fullscreen"
        sectionClassName={className}
      />
    );
  }

  if (!displayBanners || displayBanners.length === 0) {
    return (
      <DataState
        isEmpty={true}
        emptyTitle="No banners available"
        emptyMessage="Please add some banners from admin panel"
        variant="fullscreen"
        sectionClassName={className}
      />
    );
  }

  return (
    <section
      className={`relative flex min-h-[85vh] flex-col overflow-hidden px-3 sm:min-h-[90vh] sm:px-4 md:min-h-[92vh] lg:h-[95vh] ${className}`}
    >
      {/* Loading Overlay with Shimmer Effect */}
      {isInitialLoading && (
        <div className="absolute inset-0 z-30 bg-gray-900">
          {/* Shimmer Animation */}
          <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-[length:200%_100%]"></div>

          {/* Loading Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
            {/* Spinner */}
            <div className="mb-4 h-12 w-12 animate-spin rounded-full border-t-4 border-b-4 border-white/50 sm:mb-6 sm:h-16 sm:w-16"></div>

            {/* Loading Text */}
            <h2 className="mb-2 text-lg font-bold text-white sm:text-xl md:text-2xl">
              Loading Experience...
            </h2>
            <p className="text-center text-sm text-white/70 sm:text-base">
              Please wait while we prepare your journey
            </p>
          </div>
        </div>
      )}

      {/* Background Carousel */}
      <div className="absolute inset-0 bg-gray-900">
        <div className="relative h-full w-full">
          {/* Previous Image - Fading out */}
          {isTransitioning && prevImageIndex !== currentImageIndex && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.4, 0.0, 0.2, 1],
              }}
            >
              <div
                className="h-full w-full bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url(${prevImageUrl})`,
                  backgroundColor: isPrevImageLoaded
                    ? "transparent"
                    : "#1f2937",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/40 to-slate-950/85"></div>
                <div className="absolute top-0 right-0 left-0 h-20 bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-transparent sm:h-24 md:h-28"></div>
                <div className="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent"></div>
              </div>
            </motion.div>
          )}

          {/* Current Image - Fading in */}
          <motion.div
            key={currentImageIndex}
            className="absolute inset-0"
            initial={{ opacity: isTransitioning ? 0 : 1 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.4, 0.0, 0.2, 1],
            }}
          >
            <div
              className="h-full w-full bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${currentImageUrl})`,
                backgroundColor: isCurrentImageLoaded
                  ? "transparent"
                  : "#1f2937",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/40 to-slate-950/85"></div>
              <div className="absolute top-0 right-0 left-0 h-24 bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-transparent sm:h-28"></div>
              <div className="absolute right-0 bottom-0 left-0 h-36 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent"></div>
            </div>
          </motion.div>
        </div>

        {displayBanners.length > 1 && (
          <>
            {/* Desktop Navigation Buttons */}
            <button
              onClick={prevImage}
              className="group absolute top-1/2 left-2 z-20 hidden -translate-y-1/2 transform rounded-full bg-white/10 p-2.5 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:shadow-xl sm:left-4 sm:block sm:p-3"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4 text-white transition-transform duration-300 group-hover:-translate-x-1 sm:h-5 sm:w-5" />
            </button>

            <button
              onClick={nextImage}
              className="group absolute top-1/2 right-2 z-20 hidden -translate-y-1/2 transform rounded-full bg-white/10 p-2.5 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:shadow-xl sm:right-4 sm:block sm:p-3"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
            </button>

            {/* Mobile Navigation Dots */}
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:hidden">
              {displayBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isTransitioning) {
                      setIsTransitioning(true);
                      setPrevImageIndex(currentImageIndex);
                      setCurrentImageIndex(index);
                      setTimeout(() => setIsTransitioning(false), 800);
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentImageIndex
                      ? "w-8 bg-white"
                      : "w-2 bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Enhanced Content - Centered */}
      <div className="relative z-10 flex flex-1 items-center justify-center pt-12 pb-24 sm:pt-16 sm:pb-28 md:pt-20 lg:pt-24">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Premium Brand Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-200 shadow-lg backdrop-blur-md sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span>Premium Travel, Visa &amp; Global Mobility by GrowX</span>
            </motion.div>

            {/* Main Title */}
            <h1 className="mb-4 text-3xl leading-[1.12] font-extrabold tracking-tight sm:text-4xl md:mb-5 md:text-5xl lg:text-6xl xl:text-7xl">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`title-${currentImageIndex}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
                  className="block text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
                >
                  {currentBanner?.title || ""}
                </motion.span>
              </AnimatePresence>
            </h1>

            {/* Description with Enhanced Styling */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`subtitle-${currentImageIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.8,
                  delay: 0.2,
                  ease: [0.4, 0.0, 0.2, 1],
                }}
                className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed font-normal text-slate-200/95 sm:text-base md:text-lg lg:text-xl"
              >
                {currentBanner?.description}
              </motion.p>
            </AnimatePresence>

            {/* CTA Buttons */}
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`cta-${currentImageIndex}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.35,
                    ease: [0.4, 0.0, 0.2, 1],
                  }}
                  className="w-full sm:w-auto"
                >
                  <Button
                    onClick={handleWhatsAppClick}
                    size="default"
                    className="group relative h-12 w-full overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-8 text-sm font-semibold text-white shadow-[0_12px_32px_-6px_rgba(79,70,229,0.55)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_16px_40px_-6px_rgba(6,182,212,0.55)] sm:h-13 sm:w-auto sm:px-9 sm:text-base"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Get Started
                      <ArrowRightLeft className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
                    </span>
                  </Button>
                </motion.div>
              </AnimatePresence>

              {/* Secondary CTA */}
              <Link href="/about-us" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="default"
                  className="group h-12 w-full rounded-full border border-white/30 bg-white/10 px-8 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white/20 sm:h-13 sm:w-auto sm:px-9 sm:text-base"
                >
                  Explore GrowX
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
