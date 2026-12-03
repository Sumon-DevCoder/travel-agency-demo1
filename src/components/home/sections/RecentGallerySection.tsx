"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface RecentGallerySectionProps {
  className?: string;
}

const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
    alt: "Dubai Skyline & Cityscape",
    position: "top-left",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=900&fit=crop",
    alt: "Maldives Island Paradise",
    position: "middle-large",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&h=600&fit=crop",
    alt: "Thailand Scenic Heritage",
    position: "top-right",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&h=600&fit=crop",
    alt: "Istanbul Bosphorus View",
    position: "bottom-left",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=600&fit=crop",
    alt: "Singapore Marina Bay",
    position: "bottom-middle",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop",
    alt: "European Alpine Escape",
    position: "bottom-right",
  },
];

export default function RecentGallerySection({
  className = "",
}: RecentGallerySectionProps) {
  return (
    <section className={`bg-slate-50/70 py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="mb-3 inline-flex items-center rounded-full border border-cyan-200/70 bg-cyan-50 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-700 uppercase">
            Curated Moments
          </span>
          <h2 className="mb-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
            Our Travel &amp; Success Gallery
          </h2>
          <p className="text-sm text-slate-500 sm:text-base">
            Snapshots from international tours, luxury escapes, and successful client journeys
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-2 sm:gap-5">
          {/* Top-left: Horizontal */}
          <motion.div
            className="group relative h-56 w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-900/5 sm:col-start-1 sm:row-start-1 sm:h-64 md:h-72"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={galleryImages[0]?.url || ""}
              alt={galleryImages[0]?.alt || ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          </motion.div>

          {/* Middle Column - Large Vertical (spans 2 rows) */}
          <motion.div
            className="group relative h-64 w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-900/5 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:h-full md:h-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={galleryImages[1]?.url || ""}
              alt={galleryImages[1]?.alt || ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          </motion.div>

          {/* Top-right: Horizontal */}
          <motion.div
            className="group relative h-56 w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-900/5 sm:col-start-3 sm:row-start-1 sm:h-64 md:h-72"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={galleryImages[2]?.url || ""}
              alt={galleryImages[2]?.alt || ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          </motion.div>

          {/* Bottom-left: Square */}
          <motion.div
            className="group relative h-56 w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-900/5 sm:col-start-1 sm:row-start-2 sm:h-64 md:h-72"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={galleryImages[3]?.url || ""}
              alt={galleryImages[3]?.alt || ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          </motion.div>

          {/* Bottom-right: Horizontal */}
          <motion.div
            className="group relative h-56 w-full overflow-hidden rounded-2xl shadow-sm ring-1 ring-slate-900/5 sm:col-start-3 sm:row-start-2 sm:h-64 md:h-72"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <Image
              src={galleryImages[5]?.url || ""}
              alt={galleryImages[5]?.alt || ""}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
