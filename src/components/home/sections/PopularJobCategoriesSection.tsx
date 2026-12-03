"use client";

import DataState from "@/components/shared/DataState";
import { useGetAllJobCategoriesQuery } from "@/redux/api/features/jobCategory/jobCategoryApi";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const PopularJobCategoriesSection = () => {
  const { data, isLoading, error } = useGetAllJobCategoriesQuery();

  const jobCategories = data?.data || [];
  return (
    <DataState
      isLoading={isLoading}
      error={error}
      isEmpty={!jobCategories || jobCategories.length === 0}
      loadingText="Loading job categories..."
      errorTitle="Failed to load job categories"
      errorMessage="Please try again later"
      emptyTitle="No job categories available"
      emptyMessage="Please add some job categories from admin panel"
    >
      <section className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
          >
            <span className="mb-3 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase">
              Global Opportunities
            </span>
            <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
              Popular Job Categories
            </h2>
            <p className="text-sm text-slate-500 sm:text-base">
              Explore verified international career pathways across high-demand industries
            </p>
          </motion.div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 lg:gap-6">
            {jobCategories.map((category, index) => (
              <motion.div
                key={category._id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <Link
                  href={`/jobs?industry=${category.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.28)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                    />
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent transition-opacity duration-300 group-hover:from-indigo-950/90" />

                    {/* Category name */}
                    <div className="absolute right-0 bottom-0 left-0 p-4 sm:p-5">
                      <h3 className="text-sm font-bold tracking-tight text-white sm:text-base md:text-lg">
                        {category.name}
                      </h3>
                      <span className="mt-1 inline-block text-xs font-medium text-cyan-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                        Explore roles →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex justify-center sm:mt-12"
          >
            <Link href="/jobs">
              <button className="rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-indigo-500/35 sm:px-9 sm:text-base">
                View All Opportunities
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </DataState>
  );
};

export default PopularJobCategoriesSection;
