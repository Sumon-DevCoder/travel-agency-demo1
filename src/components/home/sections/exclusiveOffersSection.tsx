"use client";

import HeadingSection from "@/components/HeadingSection";
import OfferCard from "@/components/shared/OfferCard";
import { Button } from "@/components/ui/button";
import { useGetToursWithOffersQuery } from "@/redux/api/features/tour/tourApi";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

interface ExclusiveOffersSectionProps {
  className?: string;
}

export default function ExclusiveOffersSection({
  className = "",
}: ExclusiveOffersSectionProps) {
  const router = useRouter();

  // Fetch tours with active offers from API
  const { data, isLoading, error } = useGetToursWithOffersQuery({ limit: 20 });
  const offers = data?.data || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [isUserInteracting, setIsUserInteracting] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderWidth, setSliderWidth] = useState(0);

  // Check if sliding is needed (only if offers > slidesToShow)
  const shouldSlide = offers.length > slidesToShow;

  // Use regular offers (no infinite carousel)
  const totalSlides = offers.length;

  // Calculate maximum index (when last slide is visible)
  const maxIndex = Math.max(0, totalSlides - slidesToShow);

  // Calculate slide width based on slides to show
  const slideWidth = 100 / slidesToShow;

  // Responsive slides calculation
  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1); // Mobile: 1 slide
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2); // Tablet: 2 slides
      } else if (window.innerWidth < 1280) {
        setSlidesToShow(3); // Small desktop: 3 slides
      } else {
        setSlidesToShow(4); // Large desktop: 4 slides
      }
    };

    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);
    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);

  // Update currentIndex when offers are loaded
  useEffect(() => {
    if (offers.length > 0) {
      setCurrentIndex(0);
    }
  }, [offers.length]);

  // Handle reset when reaching the end - stop and restart from beginning
  useEffect(() => {
    if (!shouldSlide || totalSlides === 0) return;

    // When we reach the end (last slide is visible)
    if (currentIndex >= maxIndex) {
      // Stop auto-slide temporarily, then reset to beginning after a delay
      const timer = setTimeout(() => {
        setCurrentIndex(0);
      }, 2000); // Wait 2 seconds at the end before restarting
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [currentIndex, maxIndex, totalSlides, shouldSlide]);

  // Navigation functions with bounds checking
  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      // Don't go beyond maxIndex
      if (prev >= maxIndex) return prev;
      return prev + 1;
    });
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => {
      // Don't go below 0
      if (prev <= 0) return prev;
      return prev - 1;
    });
  }, []);

  // Manual navigation - pause auto-slide temporarily
  const handleManualNext = useCallback(() => {
    nextSlide();
    setIsUserInteracting(true);
    setTimeout(() => setIsUserInteracting(false), 3000); // Resume after 3 seconds
  }, [nextSlide]);

  const handleManualPrev = useCallback(() => {
    prevSlide();
    setIsUserInteracting(true);
    setTimeout(() => setIsUserInteracting(false), 3000); // Resume after 3 seconds
  }, [prevSlide]);

  // Handle drag start - pause auto-slide
  const handleDragStart = useCallback(() => {
    setIsUserInteracting(true);
  }, []);

  // Handle swipe gesture on mobile - simplified for smooth dragging
  const handleDragEnd = useCallback(
    (_event: any, info: any) => {
      if (offers.length === 0) return;

      const swipeThreshold = 50; // minimum swipe distance in pixels
      const swipeVelocity = 300; // minimum swipe velocity

      const dragDistance = Math.abs(info.offset.x);
      const dragVelocity = Math.abs(info.velocity.x);

      // Simple swipe detection - if dragged enough or fast enough, change slide
      if (dragDistance > swipeThreshold || dragVelocity > swipeVelocity) {
        // Swipe left (show next slide)
        if (info.offset.x < 0) {
          nextSlide();
        }
        // Swipe right (show previous slide)
        else if (info.offset.x > 0) {
          prevSlide();
        }
      }

      // Resume auto-slide after 3 seconds
      setTimeout(() => setIsUserInteracting(false), 3000);
    },
    [nextSlide, prevSlide, offers.length]
  );

  // Calculate slider width for drag constraints
  useEffect(() => {
    const updateSliderWidth = () => {
      if (sliderRef.current) {
        setSliderWidth(
          sliderRef.current.scrollWidth - sliderRef.current.clientWidth
        );
      }
    };

    updateSliderWidth();
    window.addEventListener("resize", updateSliderWidth);
    return () => window.removeEventListener("resize", updateSliderWidth);
  }, [offers.length]);

  // Auto-rotate offers - pause when user is interacting or at the end, only if sliding is needed
  useEffect(() => {
    if (offers.length === 0 || isUserInteracting || !shouldSlide) return;

    // Stop auto-slide when we reach the end (reset logic will handle restart)
    if (currentIndex >= maxIndex) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        // Stop at maxIndex
        if (prev >= maxIndex) return prev;
        return prev + 1;
      });
    }, 4000); // Change offer every 4 seconds

    return () => clearInterval(interval);
  }, [offers.length, isUserInteracting, shouldSlide, currentIndex, maxIndex]);

  // If no offers or still loading, show loading/empty state
  if (isLoading) {
    return (
      <section className={`bg-gray-50 py-12 md:py-20 ${className}`}>
        <div className="container mx-auto px-4">
          <HeadingSection
            badgeText="our popular offers"
            badgeIcon="🔥"
            title="Exclusive Offers"
            subtitle="Discover amazing deals and special packages designed just for you"
          />
          <div className="flex h-64 items-center justify-center">
            <div className="text-center">
              <div className="border-primary mx-auto h-12 w-12 animate-spin rounded-full border-b-2"></div>
              <p className="mt-4 text-gray-600">Loading exclusive offers...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ✅ Don't render section if no offers available
  if (error || offers.length === 0) {
    return null;
  }

  return (
    <section className={`bg-gray-50 py-12 md:py-20 ${className}`}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <HeadingSection
          badgeText="our popular offers"
          badgeIcon="🔥"
          title="Exclusive Offers"
          subtitle="Discover amazing deals and special packages designed just for you"
        />

        {/* Desktop Navigation Buttons - Only visible on large screens and when sliding is needed */}
        {shouldSlide && (
          <div className="mb-6 hidden items-center justify-end gap-3 sm:flex">
            <Button
              size="lg"
              onClick={handleManualPrev}
              className="h-12 w-12 rounded-full bg-blue-500 p-0 text-white shadow-2xl transition-transform hover:scale-105 hover:bg-blue-600"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            <Button
              size="lg"
              onClick={handleManualNext}
              className="h-12 w-12 rounded-full bg-blue-500 p-0 text-white shadow-lg transition-transform hover:scale-105 hover:bg-blue-600"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        )}

        {/* Offers Carousel */}
        <div className="relative">
          {/* Mobile Offers Container */}
          <div className="overflow-hidden sm:hidden" ref={sliderRef}>
            {shouldSlide ? (
              <motion.div
                className="flex cursor-grab active:cursor-grabbing"
                drag="x"
                dragConstraints={
                  sliderWidth > 0
                    ? {
                        left: -sliderWidth,
                        right: 0,
                      }
                    : false
                }
                dragElastic={0.2}
                dragMomentum={true}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                animate={{
                  x: `-${currentIndex * 100}%`,
                }}
                transition={{
                  type: "tween",
                  duration: 0.3,
                  ease: "easeOut",
                }}
              >
                {offers.map((tour, index) => (
                  <motion.div
                    key={`mobile-tour-${index}-${tour._id}`}
                    className="w-full flex-shrink-0 px-2"
                    whileTap={{ scale: 0.98 }}
                  >
                    <OfferCard
                      tour={tour}
                      variant="mobile"
                      showRating={true}
                      showMaxGroupSize={true}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="flex">
                {offers.map((tour, index) => (
                  <div
                    key={`mobile-tour-${index}-${tour._id}`}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <OfferCard
                      tour={tour}
                      variant="mobile"
                      showRating={true}
                      showMaxGroupSize={true}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Offers Container */}
          <div className="hidden overflow-hidden sm:block">
            <div className="overflow-hidden">
              <motion.div
                className="flex"
                animate={{
                  x: shouldSlide ? `-${currentIndex * slideWidth}%` : "0%",
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                {offers?.map((tour, index) => (
                  <motion.div
                    key={`tour-${index}-${tour._id}`}
                    className="flex-shrink-0 px-2 md:px-3"
                    style={{ width: `${slideWidth}%` }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <OfferCard
                      tour={tour}
                      variant="desktop"
                      showRating={true}
                      showMaxGroupSize={true}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Buttons and View All Button - Side by side on mobile */}
        <motion.div
          className="mt-6 flex items-center justify-between gap-4 sm:mt-8 sm:justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Mobile Navigation Buttons - Only visible on small screens and when sliding is needed */}
          {shouldSlide && offers.length > 1 && (
            <div className="flex items-center gap-2 sm:hidden">
              <Button
                size="lg"
                onClick={handleManualPrev}
                className="h-12 w-12 rounded-full bg-blue-500 p-0 text-white shadow-lg hover:bg-blue-600"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              <Button
                size="lg"
                onClick={handleManualNext}
                className="h-12 w-12 rounded-full bg-blue-500 p-0 text-white shadow-lg hover:bg-blue-600"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
          )}

          {/* View All Button */}
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-blue-600 px-6 py-3 text-sm text-blue-600 transition-all duration-300 hover:scale-105 hover:bg-blue-600 hover:text-white sm:px-8 sm:py-4 sm:text-base"
            onClick={() => router.push("/offers")}
          >
            <span className="hidden sm:inline">View All Offers</span>
            <span className="sm:hidden">View All</span>
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
