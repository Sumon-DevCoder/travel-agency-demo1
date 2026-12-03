"use client";

import { useAppSelector } from "@/redux/store";
import { NavbarProps } from "@/types/company";
import { useEffect, useState } from "react";
import MainNavbar from "./mainNavbar";

export default function Navbar({ isLoggedIn: propIsLoggedIn }: NavbarProps) {
  // Get authentication state from Redux
  const { user, token } = useAppSelector((state) => state.auth);
  const isLoggedIn = propIsLoggedIn || !!(user && token);
  const userType = user?.role || "user";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 right-0 left-0 z-50 w-full transition-all duration-500 ease-in-out ${
        isScrolled ? "bg-white shadow-lg backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      {/* Main Navbar Container */}
      <div className="relative w-full">
        <div className="transition-all duration-300">
          {/* Main Navbar - always visible */}
          <MainNavbar
            isLoggedIn={isLoggedIn}
            userType={userType}
            isScrolled={isScrolled}
          />
        </div>
      </div>
    </div>
  );
}
