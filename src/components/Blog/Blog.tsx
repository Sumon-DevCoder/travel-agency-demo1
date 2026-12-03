"use client";

import { useGetAllBlogsQuery } from "@/redux/api/blogApi";
import { TQueryParam } from "@/types";
import { Blog as BlogType } from "@/types/blog";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Search,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";

export const Blog: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Helper function to format date as "DD MMM" (e.g., "30 Jan")
  const formatDateShort = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "short" });
    return `${day} ${month}`;
  };

  // Always fetch page 1 with high limit since we're doing client-side pagination
  const queryParams: TQueryParam[] = [
    { name: "page", value: "1" }, // Always fetch page 1 for client-side pagination
    { name: "limit", value: "1000" }, // Fetch all blogs for client-side filtering and pagination
    { name: "status", value: "published" }, // Only show published blogs
  ];

  // Fetch blogs from API
  const {
    data: blogsData,
    isLoading,
    error,
  } = useGetAllBlogsQuery(queryParams);

  // Extract blogs from API response
  const allBlogs = Array.isArray(blogsData?.data) ? blogsData.data : [];

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        allBlogs
          .map((blog: BlogType) => blog.category?.name)
          .filter((name: string | undefined): name is string => !!name)
      )
    ) as string[];
    return uniqueCategories;
  }, [allBlogs]);

  // Filter blogs based on search and category
  const filteredBlogs = useMemo(() => {
    return allBlogs.filter((blog: BlogType) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || blog.category?.name === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [allBlogs, searchQuery, selectedCategory]);

  // Pagination for filtered results
  const blogsPerPage = 12;
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

  // Ensure currentPage doesn't exceed totalPages
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const paginatedBlogs = filteredBlogs.slice(startIndex, endIndex);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage <= 3) {
        // Show first few pages
        for (let i = 2; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        // Show last few pages
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Show pages around current page
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 xl:max-w-[90rem]">
      <div className="container mx-auto px-4">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-6">
          {/* Search Bar */}
          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search blogs by title or content..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1); // Reset to first page on search
                }}
                className="w-full rounded-full border border-gray-300 py-3 pr-12 pl-12 text-sm shadow-sm transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
                  title="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            <button
              onClick={() => {
                setSelectedCategory("all");
                setCurrentPage(1);
              }}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all md:px-6 md:text-sm ${
                selectedCategory === "all"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-700 shadow hover:bg-gray-50"
              }`}
            >
              All Categories ({allBlogs.length})
            </button>
            {categories.map((category) => {
              const count = allBlogs.filter(
                (blog: BlogType) => blog.category?.name === category
              ).length;
              return (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all md:px-6 md:text-sm ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-white text-gray-700 shadow hover:bg-gray-50"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-xl bg-white shadow-lg"
              >
                <div className="relative h-64 bg-gray-300">
                  <div className="absolute top-4 right-4 h-8 w-16 rounded bg-gray-400"></div>
                  <div className="absolute right-0 bottom-0 left-0 bg-white/90 p-4">
                    <div className="mb-2 flex gap-3">
                      <div className="h-3 w-20 rounded bg-gray-300"></div>
                      <div className="h-3 w-px bg-gray-300"></div>
                      <div className="h-3 w-24 rounded bg-gray-300"></div>
                    </div>
                    <div className="mb-2 h-4 w-full rounded bg-gray-300"></div>
                    <div className="mb-2 h-4 w-3/4 rounded bg-gray-300"></div>
                    <div className="h-4 w-20 rounded bg-gray-300"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="py-12 text-center">
            <p className="mb-4 text-lg text-red-500">Failed to load blogs</p>
            <p className="text-gray-600">Please try again later</p>
          </div>
        )}

        {/* Blog Grid - Uniform Card Design */}
        {!isLoading && !error && paginatedBlogs.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {paginatedBlogs.map((blog: BlogType) => (
              <Link key={blog._id} href={`/blog/${blog._id}`}>
                <div className="group relative cursor-pointer overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:shadow-xl">
                  {/* Image Container */}
                  <div className="relative h-64 w-full">
                    <Image
                      src={blog.coverImage || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80"}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Date Overlay - Top Right */}
                    <div className="absolute top-4 right-4 z-10">
                      <div className="rounded bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white shadow-md">
                        {formatDateShort(blog.createdAt)}
                      </div>
                    </div>

                    {/* Semi-transparent White Box - Bottom */}
                    <div className="absolute right-0 bottom-0 left-0 bg-white/90 p-4 backdrop-blur-sm">
                      {/* Author and Comments Row */}
                      <div className="mb-2 flex items-center gap-3 text-xs text-gray-600">
                        <div className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          <span>By Admin</span>
                        </div>
                        <div className="h-3 w-px bg-gray-400"></div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>14 Comment</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="mb-2 line-clamp-2 text-base font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
                        {blog.title}
                      </h3>

                      {/* Read More Link */}
                      <div className="text-sm font-medium text-blue-600 transition-colors duration-300 group-hover:text-blue-700">
                        Read More
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* No Blogs State */}
        {!isLoading && !error && paginatedBlogs.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-lg text-gray-600">
              {searchQuery || selectedCategory !== "all"
                ? "No blogs found matching your filters"
                : filteredBlogs.length === 0
                  ? "No published blogs available"
                  : "No blogs found on this page"}
            </p>
            <p className="text-gray-500">
              {searchQuery || selectedCategory !== "all"
                ? "Try adjusting your search or category filter"
                : filteredBlogs.length === 0
                  ? "Check back later for new content"
                  : "Please go back to previous pages"}
            </p>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && !error && filteredBlogs.length > 0 && totalPages > 1 && (
          <div className="mt-12 flex flex-col items-center justify-center gap-4">
            {/* Pagination Info */}
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} -{" "}
              {Math.min(endIndex, filteredBlogs.length)} of{" "}
              {filteredBlogs.length} articles
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-center gap-2">
              {/* Previous Button */}
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  currentPage === 1
                    ? "cursor-not-allowed bg-gray-100 text-gray-400"
                    : "bg-white text-gray-700 shadow hover:bg-gray-50"
                }`}
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              {/* Page Numbers */}
              <div className="flex items-center gap-1">
                {getPageNumbers().map((page, index) => {
                  if (page === "...") {
                    return (
                      <span
                        key={`ellipsis-${index}`}
                        className="px-2 py-2 text-gray-400"
                      >
                        ...
                      </span>
                    );
                  }

                  const pageNumber = page as number;
                  return (
                    <button
                      key={pageNumber}
                      onClick={() => setCurrentPage(pageNumber)}
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                        currentPage === pageNumber
                          ? "bg-blue-600 text-white shadow-lg"
                          : "bg-white text-gray-700 shadow hover:bg-gray-50"
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className={`flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  currentPage === totalPages
                    ? "cursor-not-allowed bg-gray-100 text-gray-400"
                    : "bg-white text-gray-700 shadow hover:bg-gray-50"
                }`}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
