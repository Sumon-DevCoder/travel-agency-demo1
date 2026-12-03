"use client";

import { useGetReviewsQuery } from "@/redux/api/features/review/reviewApi";
import { Review } from "@/types/review";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface TestimonialsSectionProps {
  reviewsData?: Review[];
}

const TestimonialsSection = ({ reviewsData }: TestimonialsSectionProps) => {
  // Fetch reviews from backend
  const { data: reviewsResponse, isLoading } = useGetReviewsQuery({});
  const reviews = reviewsResponse?.data || reviewsData || [];

  // Helper function to convert Cloudinary public ID to URL
  const getCloudinaryUrl = (publicId: string) => {
    if (!publicId) return "";
    if (publicId.startsWith("http")) return publicId;
    return `https://res.cloudinary.com/demo/image/upload/w_400,h_400,c_fill,g_face,f_auto/${publicId}`;
  };

  const testimonials = reviews.map((review) => ({
    id: review._id,
    rating: review.rating,
    text: review.comment,
    name: review.userName,
    role: review.designation,
    location: "",
    image: getCloudinaryUrl(review.userProfileImg || ""),
  }));

  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Show loading state if data is being fetched
  if (isLoading) {
    return (
      <div className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-12">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  // Don't render if no reviews available
  if (testimonials.length === 0) {
    return (
      <div className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-12 text-center">
            <p className="text-gray-600">No reviews available at the moment.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-slate-50/70 py-16 sm:py-20 lg:py-24">
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="mb-3 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase">
            Client Stories
          </span>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            What Our Clients Say
          </h2>
          <p className="text-sm text-slate-500 sm:text-base">
            Authentic reviews from travelers and professionals who trusted GrowX for their journey
          </p>
        </div>

        {/* Testimonial Cards Carousel */}
        <div className="mb-10 sm:mb-12">
          <Swiper
            onSwiper={(swiper: SwiperType) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper: SwiperType) => {
              setActiveIndex(swiper.activeIndex);
            }}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={testimonials.length > 3}
            autoHeight={false}
            className="!pb-0 [&_.swiper-slide]:!h-auto [&_.swiper-wrapper]:!items-stretch"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="!h-auto">
                <div className="group relative flex h-full min-h-[430px] flex-col overflow-hidden rounded-3xl shadow-lg ring-1 ring-slate-900/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/20 sm:min-h-[460px]">
                  {/* Full Background Image */}
                  {testimonial.image ? (
                    <>
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name || ""}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                        }}
                      />
                      <div
                        className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-blue-400 via-cyan-400 to-indigo-400 text-4xl font-bold text-white"
                        style={{ display: "none" }}
                      >
                        {testimonial.name?.charAt(0) || "?"}
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-400 via-cyan-400 to-indigo-400 text-4xl font-bold text-white">
                      {testimonial.name?.charAt(0) || "?"}
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40"></div>

                  {/* Content Overlay */}
                  <div className="relative z-10 flex flex-1 flex-col justify-end p-6 sm:p-8">
                    {/* Content */}
                    <div className="mt-auto">
                      <p className="mb-4 text-sm leading-relaxed text-white sm:text-base">
                        "{testimonial.text}"
                      </p>
                      <div className="border-t border-white/20 pt-4">
                        <h4 className="mb-1 font-bold text-white sm:text-lg">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm font-medium text-cyan-300 sm:text-base">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Decorative Corner Element */}
                  <div className="absolute top-0 right-0 h-20 w-20 rounded-bl-full bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between">
          {/* Navigation Arrows - Bottom Left */}
          {testimonials.length > 1 && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40 sm:h-13 sm:w-13"
                disabled={activeIndex === 0 && !swiperRef.current?.isBeginning}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <ChevronLeft className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:-translate-x-0.5 sm:h-7 sm:w-7" />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/25 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40 sm:h-13 sm:w-13"
                disabled={
                  activeIndex === testimonials.length - 1 &&
                  !swiperRef.current?.isEnd
                }
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                <ChevronRight className="relative z-10 h-6 w-6 transition-transform duration-300 group-hover:translate-x-0.5 sm:h-7 sm:w-7" />
              </button>
            </div>
          )}

          {/* Pagination Dots - Bottom Right */}
          {testimonials.length > 0 && (
            <div className="ml-auto flex items-center gap-2.5">
              {testimonials.slice(0, 5).map((_, index) => (
                <button
                  key={index}
                  onClick={() => swiperRef.current?.slideTo(index)}
                  className={`relative rounded-full transition-all duration-500 ${
                    index === activeIndex
                      ? "h-3 w-10 bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/50"
                      : "h-3 w-3 bg-gray-300 hover:scale-125 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                >
                  {index === activeIndex && (
                    <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-blue-400/40 to-transparent"></div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestimonialsSection;
