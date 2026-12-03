"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { useLogout } from "@/hooks/useLogout";
import { useGetAllJobCategoriesQuery } from "@/redux/api/features/jobCategory/jobCategoryApi";
import { ChevronDown, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AuthModals from "./authModals";
import MobileNavbar from "./mobileNavbar";

interface MainNavbarProps {
  isLoggedIn?: boolean;
  userType?: "user" | "moderator" | "admin" | "super_admin";
  isScrolled?: boolean;
}

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Tour", href: "/package" },
  { label: "Visa", href: "/visa" },
  { label: "Query", href: "/query" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
  // { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

export default function MainNavbar({
  isLoggedIn = false,
  userType,
  isScrolled = false,
}: MainNavbarProps) {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isJobDropdownOpen, setIsJobDropdownOpen] = useState(false);
  const { handleLogout, isLoading } = useLogout();
  const { getLogo } = useCompanyInfo();
  const pathname = usePathname();
  const { data: jobCategoriesData } = useGetAllJobCategoriesQuery();
  const jobCategories = jobCategoriesData?.data || [];

  const handleGoogleAuth = () => {
    const API_URL = process.env["NEXT_PUBLIC_API_URL"]!;
    // Redirect to Google OAuth endpoint
    window.location.href = `${API_URL}/auth/google`;
  };

  return (
    <>
      {/* Desktop Navbar */}
      <div
        className={`hidden text-white transition-all duration-500 ease-in-out lg:block ${
          isScrolled
            ? "border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_rgb(15,23,42,0.06)] backdrop-blur-xl"
            : "bg-gradient-to-b from-slate-950/70 via-slate-950/30 to-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 items-center py-2">
            {/* Logo Left */}
            <div className="flex justify-start">
              <Link href="/" className="shrink-0">
                <Image
                  src={getLogo()}
                  alt="GrowX Logo"
                  width={500}
                  height={500}
                  className="h-10 w-auto object-contain transition-all duration-300 sm:h-12 md:h-14"
                  priority
                />
              </Link>
            </div>

            {/* Navigation Links Center */}
            <nav className="flex items-center justify-center space-x-8">
              {/* Home Link */}
              {navigationLinks
                .filter((link) => link.label === "Home")
                .map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`text-sm font-medium tracking-wide capitalize transition-colors ${
                        isActive
                          ? "text-primary"
                          : isScrolled
                            ? "hover:text-primary text-gray-800"
                            : "text-white drop-shadow-lg hover:text-yellow-400"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}

              {/* Job Dropdown Menu - Right after Home */}
              <DropdownMenu
                open={isJobDropdownOpen}
                onOpenChange={setIsJobDropdownOpen}
              >
                <div
                  onMouseEnter={() => setIsJobDropdownOpen(true)}
                  onMouseLeave={() => setIsJobDropdownOpen(false)}
                  className="relative"
                >
                  <DropdownMenuTrigger
                    className={`flex items-center gap-1 text-sm font-medium tracking-wide capitalize transition-colors outline-none ${
                      pathname === "/jobs" || pathname.startsWith("/jobs")
                        ? "text-primary"
                        : isScrolled
                          ? "hover:text-primary text-gray-800"
                          : "text-white drop-shadow-lg hover:text-yellow-400"
                    }`}
                  >
                    Jobs
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isJobDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="center"
                    onMouseEnter={() => setIsJobDropdownOpen(true)}
                    onMouseLeave={() => setIsJobDropdownOpen(false)}
                    className={`mt-2 min-w-[200px] ${
                      isScrolled
                        ? "border-gray-200 bg-white"
                        : "border-white/20 bg-white/95 backdrop-blur-sm"
                    }`}
                  >
                    <DropdownMenuItem asChild>
                      <Link
                        href="/jobs"
                        className="hover:text-primary cursor-pointer text-gray-700 hover:bg-gray-50"
                      >
                        All Jobs
                      </Link>
                    </DropdownMenuItem>
                    {jobCategories.length > 0 && (
                      <>
                        <div className="my-1 h-px bg-gray-200" />
                        {jobCategories.map((category) => (
                          <DropdownMenuItem key={category._id} asChild>
                            <Link
                              href={`/jobs?industry=${category.slug}`}
                              className="hover:text-primary cursor-pointer text-gray-700 hover:bg-gray-50"
                            >
                              {category.name}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </>
                    )}
                  </DropdownMenuContent>
                </div>
              </DropdownMenu>

              {/* Rest of Navigation Links */}
              {navigationLinks
                .filter((link) => link.label !== "Home")
                .map((link) => {
                  const isActive = pathname === link.href;

                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`text-sm font-medium tracking-wide capitalize transition-colors ${
                        isActive
                          ? "text-primary"
                          : isScrolled
                            ? "hover:text-primary text-gray-800"
                            : "text-white drop-shadow-lg hover:text-yellow-400"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
            </nav>

            {/* Auth Buttons Right */}
            <div className="flex items-center justify-end gap-2">
              {isLoggedIn ? (
                <>
                  <Link
                    href={
                      userType === "admin" || userType === "super_admin"
                        ? "/dashboard/admin"
                        : "/dashboard"
                    }
                  >
                    <Button
                      variant="secondary"
                      size="sm"
                      className="h-8 bg-blue-600 px-3 text-sm text-white hover:bg-blue-700"
                    >
                      <span className="hidden sm:inline">
                        {userType === "admin" || userType === "super_admin"
                          ? "Admin Panel"
                          : "Dashboard"}
                      </span>
                      <span className="sm:hidden">
                        {userType === "admin" || userType === "super_admin"
                          ? "Admin"
                          : "Dashboard"}
                      </span>
                    </Button>
                  </Link>

                  <Button
                    size="sm"
                    className={`h-8 px-3 text-sm transition-colors ${
                      isScrolled
                        ? "border-gray-800 text-gray-800 hover:bg-gray-100"
                        : "border-white text-white hover:bg-white hover:text-blue-600"
                    }`}
                    onClick={handleLogout}
                    disabled={isLoading}
                  >
                    {isLoading ? "..." : "Logout"}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsLoginModalOpen(true)}
                    className={`group relative h-9 px-4 text-sm font-medium transition-all duration-300 ease-in-out ${
                      isScrolled
                        ? "border-2 border-blue-600 bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-500/30 hover:scale-105 hover:border-blue-700 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:shadow-blue-500/40 active:scale-95"
                        : "border-2 border-white/80 bg-white/10 text-white shadow-lg shadow-black/20 backdrop-blur-sm hover:scale-105 hover:border-white hover:bg-white hover:text-blue-600 hover:shadow-xl hover:shadow-white/30 active:scale-95"
                    }`}
                  >
                    <Lock className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    <span className="hidden sm:inline">Sign In</span>
                    <span className="sm:hidden">Login</span>
                  </Button>
                  {/* <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsRegisterModalOpen(true)}
                    className={`h-8 px-3 text-sm transition-all duration-300 ${
                      isScrolled
                        ? "border-gray-800 bg-transparent text-gray-800 hover:bg-gray-100"
                        : "border-white bg-transparent text-white hover:bg-white hover:text-blue-600"
                    }`}
                  >
                    <UserPlus className="h-4 w-4" />
                    <span className="hidden sm:inline">Register</span>
                  </Button> */}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Navbar */}
      <div className="lg:hidden">
        <MobileNavbar
          isLoggedIn={isLoggedIn}
          userType={userType || "user"}
          isScrolled={isScrolled}
          navigationLinks={navigationLinks}
        />
      </div>

      {/* Auth Modals */}
      <AuthModals
        isLoginModalOpen={isLoginModalOpen}
        isRegisterModalOpen={isRegisterModalOpen}
        onLoginModalChange={setIsLoginModalOpen}
        onRegisterModalChange={setIsRegisterModalOpen}
        onGoogleLogin={handleGoogleAuth}
        onGoogleRegister={handleGoogleAuth}
      />
    </>
  );
}
