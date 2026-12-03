"use client";

import { ChevronRight, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface PageHeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  showBreadcrumb?: boolean;
  breadcrumbItems?: Array<{ label: string; href?: string }>;
  overlayOpacity?: number; // 0-100
  height?: "small" | "medium" | "large";
  className?: string;
}

export default function PageHero({
  title,
  subtitle,
  backgroundImage,
  showBreadcrumb = true,
  breadcrumbItems,
  overlayOpacity = 50,
  height = "medium",
  className = "",
}: PageHeroProps) {
  const pathname = usePathname();

  // Auto-generate title from pathname if not provided
  const getTitle = (): string => {
    if (title) return title;

    const paths = pathname.split("/").filter(Boolean);
    if (paths.length === 0) return "Home";

    const lastPath = paths[paths.length - 1];
    if (!lastPath) return "Home";

    return lastPath
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // Auto-generate breadcrumbs
  const generateBreadcrumbs = () => {
    if (breadcrumbItems) return breadcrumbItems;

    const paths = pathname.split("/").filter(Boolean);
    const breadcrumbs: Array<{ label: string; href?: string }> = [];

    breadcrumbs.push({ label: "Home", href: "/" });

    let currentPath = "";
    paths.forEach((path, index) => {
      currentPath += `/${path}`;
      const label = path
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      if (index < paths.length - 1) {
        breadcrumbs.push({ label, href: currentPath });
      } else {
        breadcrumbs.push({ label });
      }
    });

    return breadcrumbs;
  };

  const displayTitle = getTitle();
  const breadcrumbs = generateBreadcrumbs();

  const heightClasses = {
    small: "min-h-[200px] md:min-h-[250px]",
    medium: "min-h-[300px] md:min-h-[350px]",
    large: "min-h-[400px] md:min-h-[450px]",
  };

  return (
    <section
      className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden ${className}`}
    >
      {/* Background Image */}
      {backgroundImage ? (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt={displayTitle}
            fill
            className="object-cover"
            priority
          />
        </div>
      ) : (
        <div className="from-primary via-primary/90 to-primary/80 absolute inset-0 bg-linear-to-br" />
      )}

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-indigo-950/60 to-slate-900/75"
        style={{ opacity: Math.min(1, Math.max(0.55, overlayOpacity / 100 + 0.25)) }}
      />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          {showBreadcrumb && (
            <nav
              aria-label="Breadcrumb"
              className="mb-5 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs backdrop-blur-md sm:text-sm"
            >
              <ol className="flex items-center space-x-2">
                {breadcrumbs.map((item, index) => {
                  const isLast = index === breadcrumbs.length - 1;

                  return (
                    <li key={index} className="flex items-center">
                      {index > 0 && (
                        <ChevronRight className="mx-2 h-4 w-4 text-white/60" />
                      )}
                      {isLast ? (
                        <span
                          className="font-medium text-white"
                          aria-current="page"
                        >
                          {index === 0 && (
                            <Home className="mr-1 inline h-4 w-4" />
                          )}
                          {item.label}
                        </span>
                      ) : item.href ? (
                        <Link
                          href={item.href}
                          className="flex items-center text-white/90 transition-colors hover:text-white"
                        >
                          {index === 0 && <Home className="mr-1 h-4 w-4" />}
                          {item.label}
                        </Link>
                      ) : (
                        <span className="text-white/90">
                          {index === 0 && (
                            <Home className="mr-1 inline h-4 w-4" />
                          )}
                          {item.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {/* Title */}
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl lg:text-6xl">
            {displayTitle}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p className="max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg md:text-xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
