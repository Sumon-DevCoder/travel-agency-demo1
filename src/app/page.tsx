"use client";

import { HeroSection, RecentGallerySection } from "@/components/home";
import FaqSection from "@/components/home/faq/FaqSection";
import CompaniesSection from "@/components/home/sections/CompaniesSection";
import PopularJobCategoriesSection from "@/components/home/sections/PopularJobCategoriesSection";
import SearchForm from "@/components/home/sections/heroSection/SearchForm";
import TestimonialsSection from "@/components/home/sections/Testimonial";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Search Form Section */}
      <section className="relative z-10 -mt-20 w-full pb-6 sm:pb-8 lg:pb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            className="relative mx-auto max-w-6xl"
          >
            <SearchForm />
          </motion.div>
        </div>
      </section>

      {/* Popular Job Categories Section */}
      <PopularJobCategoriesSection />

      {/* Package Cards by Category Section */}
      {/* <PackageCardsSection /> */}

      {/* Recent Gallery Section */}
      <RecentGallerySection />

      {/* Top Destinations Section */}
      {/* <TopDestinationsSection /> */}

      {/* Recommended Tours Section */}
      {/* <RecommendedSection /> */}

      {/* Combo Tours Section */}
      {/* <ComboSection /> */}

      {/* Exclusive Offers Section */}
      {/* <ExclusiveOffersSection /> */}

      {/* Package Section */}
      {/* <PackageSection /> */}

      {/* Companies We've Worked With */}
      <CompaniesSection />

      {/* Testimonial */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FaqSection />

      {/* Connect With Us Section */}
      {/* <ConnectWithUs /> */}
    </>
  );
}
