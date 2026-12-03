"use client";

import PageHero from "@/components/shared/PageHero";
import { useGetAllBlogsQuery } from "@/redux/api/blogApi";
import { TQueryParam } from "@/types";
import { Blog as BlogType } from "@/types/blog";
import {
  ArrowRight,
  Calendar,
  Clock,
  Facebook,
  FileText,
  Linkedin,
  MessageCircle,
  Share2,
  Star,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

interface BlogDetailProps {
  blog: BlogType;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ blog }) => {
  const [readingProgress, setReadingProgress] = useState(0);

  // Reading progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / (documentHeight - windowHeight)) * 100;
      setReadingProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch all published blogs for sidebar
  const queryParams: TQueryParam[] = [
    { name: "page", value: "1" },
    { name: "limit", value: "50" },
    { name: "status", value: "published" },
  ];

  const {
    data: blogsData,
    isLoading,
    error,
  } = useGetAllBlogsQuery(queryParams);
  const allBlogs = Array.isArray(blogsData?.data) ? blogsData.data : [];

  // Filtered posts for recent posts sidebar
  const filteredPosts = useMemo(() => {
    if (!blog?._id) return []; // Safety check to prevent error

    return allBlogs.filter((post: any) => {
      return post._id !== blog._id;
    });
  }, [blog?._id, allBlogs]);

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Add safety check for blog object
  if (!blog) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Loading...</h1>
        </div>
      </div>
    );
  }

  // Extract plain text from HTML content for subtitle
  const getSubtitle = () => {
    // Strip HTML tags and get plain text
    const textContent = blog.content.replace(/<[^>]*>/g, "").trim();
    return textContent.slice(0, 160) + (textContent.length > 160 ? "..." : "");
  };

  // Process tags
  const processTags = () => {
    if (!blog.tags) return [];
    if (Array.isArray(blog.tags))
      return blog.tags.filter((tag) => tag && tag.trim());
    if (typeof blog.tags === "string") {
      return blog.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);
    }
    return [];
  };

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 right-0 left-0 z-50 h-1 bg-gray-200">
        <div
          className="from-primary via-accent to-primary h-full bg-linear-to-r transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <PageHero
        title={blog.title}
        subtitle={getSubtitle()}
        backgroundImage={blog.coverImage}
        height="large"
        overlayOpacity={60}
        breadcrumbItems={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: blog.title },
        ]}
      />
      <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Featured Post Card */}
              <article className="mb-8 overflow-hidden transition-all duration-300">
                <div className="p-8 md:p-10">
                  {/* Meta Info */}
                  <div className="mb-8 flex flex-wrap items-center gap-6 border-b border-gray-200 pb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                        <Calendar className="text-primary h-5 w-5" />
                      </div>
                      <span className="font-medium">
                        {formatDate(blog.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="bg-accent/10 flex h-10 w-10 items-center justify-center rounded-full">
                        <Clock className="text-accent h-5 w-5" />
                      </div>
                      <span className="font-medium">{blog.readTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                        <FileText className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="font-medium">Blog Post</span>
                    </div>
                  </div>

                  {/* Tags */}
                  {processTags().length > 0 && (
                    <div className="mb-8 flex flex-wrap gap-2">
                      {processTags().map((tag, index) => (
                        <span
                          key={index}
                          className="from-primary/10 to-accent/10 ring-primary/20 hover:from-primary/20 hover:to-accent/20 inline-flex items-center gap-1 rounded-full bg-linear-to-r px-4 py-2 text-sm font-medium text-gray-700 ring-1 transition-all ring-inset"
                        >
                          <Star className="text-primary h-3.5 w-3.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Blog Content */}
                  <div
                    className="prose prose-lg prose-headings:font-bold prose-headings:text-gray-900 prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-gray-50 prose-blockquote:py-2 prose-blockquote:pl-4 prose-blockquote:italic prose-ul:list-disc prose-ol:list-decimal prose-li:text-gray-700 mb-10 max-w-none"
                    dangerouslySetInnerHTML={{ __html: blog.content }}
                  />

                  {/* Social Share Section */}
                  <div className="rounded-xl border border-gray-200 bg-linear-to-br from-gray-50 to-white p-6">
                    <div className="mb-4 flex items-center gap-2">
                      <Share2 className="h-5 w-5 text-gray-600" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        Share this article
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {/* Facebook */}
                      <button
                        onClick={() => {
                          const url = window.location.href;
                          if (
                            url.includes("localhost") ||
                            url.includes("127.0.0.1")
                          ) {
                            alert(
                              "Facebook doesn't allow sharing localhost URLs. Please test this on a deployed website.\n\nURL to share: " +
                                url
                            );
                            return;
                          }
                          window.open(
                            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
                            "_blank",
                            "width=600,height=400"
                          );
                        }}
                        className="group flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-blue-700"
                        title="Share on Facebook"
                      >
                        <Facebook className="h-4 w-4" />
                        Facebook
                      </button>

                      {/* Twitter */}
                      <button
                        onClick={() => {
                          const url = window.location.href;
                          const text = blog.title;
                          window.open(
                            `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
                            "_blank",
                            "width=600,height=400"
                          );
                        }}
                        className="group flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-sky-600"
                        title="Share on Twitter"
                      >
                        <Twitter className="h-4 w-4" />
                        Twitter
                      </button>

                      {/* LinkedIn */}
                      <button
                        onClick={() => {
                          const url = window.location.href;
                          window.open(
                            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
                            "_blank",
                            "width=600,height=400"
                          );
                        }}
                        className="group flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-blue-800"
                        title="Share on LinkedIn"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </button>

                      {/* WhatsApp */}
                      <button
                        onClick={() => {
                          const url = window.location.href;
                          const text = blog.title;
                          window.open(
                            `https://wa.me/?text=${encodeURIComponent(text + " " + url)}`,
                            "_blank"
                          );
                        }}
                        className="group flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-green-700"
                        title="Share on WhatsApp"
                      >
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {/* Loading State for Sidebar */}
              {isLoading ? (
                <>
                  {/* Search Skeleton */}
                  <div className="mb-6 rounded-2xl bg-white p-6">
                    <div className="mb-4 h-6 w-32 animate-pulse rounded bg-gray-200"></div>
                    <div className="h-12 w-full animate-pulse rounded-xl bg-gray-200"></div>
                  </div>

                  {/* Categories Skeleton */}
                  <div className="mb-6 rounded-2xl bg-white p-6">
                    <div className="mb-4 h-6 w-32 animate-pulse rounded bg-gray-200"></div>
                    <div className="space-y-3">
                      {[...Array(5)].map((_, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="h-4 w-4 animate-pulse rounded-full bg-gray-200"></div>
                          <div className="h-4 flex-1 animate-pulse rounded bg-gray-200"></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Posts Skeleton */}
                  <div className="rounded-2xl bg-white p-6">
                    <div className="mb-4 h-6 w-32 animate-pulse rounded bg-gray-200"></div>
                    <div className="space-y-4">
                      {[...Array(5)].map((_, index) => (
                        <div key={index} className="flex gap-3">
                          <div className="h-16 w-16 shrink-0 animate-pulse rounded-xl bg-gray-200"></div>
                          <div className="flex-1 space-y-2">
                            <div className="h-3 w-20 animate-pulse rounded bg-gray-200"></div>
                            <div className="h-4 w-full animate-pulse rounded bg-gray-200"></div>
                            <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : error ? (
                /* Error State for Sidebar */
                <div className="rounded-2xl bg-white p-6">
                  <div className="py-8 text-center">
                    <p className="mb-2 text-sm font-semibold text-red-500">
                      Failed to load sidebar content
                    </p>
                    <p className="text-xs text-gray-500">
                      Please refresh the page to try again
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Recent Posts */}
                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-2">
                      <FileText className="text-primary h-5 w-5" />
                      <h3 className="text-lg font-bold text-gray-900">
                        Recent Posts
                      </h3>
                    </div>
                    {filteredPosts.length === 0 ? (
                      <div className="py-8 text-center">
                        <p className="text-sm text-gray-500">
                          No other blogs available.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredPosts.slice(0, 5).map((post: any) => (
                          <Link
                            key={post._id}
                            href={`/blog/${post._id}`}
                            className="group block"
                          >
                            <div className="hover:from-primary/5 hover:to-accent/5 flex cursor-pointer gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-linear-to-r">
                              <div className="relative h-20 w-20 shrink-0 overflow-hidden">
                                <Image
                                  src={post.coverImage}
                                  alt={post.title}
                                  fill
                                  sizes="80px"
                                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="text-primary mb-1 text-xs font-semibold">
                                  {formatDate(post.createdAt)}
                                </p>
                                <h4 className="group-hover:text-primary mb-1 line-clamp-2 text-sm leading-tight font-semibold text-gray-900 transition-colors duration-200">
                                  {post.title}
                                </h4>
                                <div className="mt-1.5 flex items-center gap-2 text-xs text-gray-500">
                                  <Clock className="h-3 w-3" />
                                  <span>{post.readTime}</span>
                                </div>
                              </div>
                              <ArrowRight className="group-hover:text-primary h-4 w-4 shrink-0 text-gray-400 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogDetail;
