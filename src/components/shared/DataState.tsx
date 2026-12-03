"use client";

import { AlertCircle } from "lucide-react";
import TravelLoading from "./TravelLoading";
import { DataStateProps } from "@/types/dataState";

const DataState = ({
  isLoading = false,
  error = null,
  isEmpty = false,
  loadingText = "Loading...",
  errorTitle = "Failed to load data",
  errorMessage = "Please try again later",
  emptyTitle = "No data available",
  emptyMessage = "Please add some data from admin panel",
  className = "",
  sectionClassName = "",
  children,
  showSpinner = true,
  variant = "default",
}: DataStateProps) => {
  // Show loading state
  if (isLoading) {
    if (variant === "fullscreen") {
      return (
        <section
          className={`relative flex min-h-[95vh] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50 px-10 lg:h-[95vh] ${sectionClassName}`}
        >
          {showSpinner ? (
            <TravelLoading
              text={loadingText}
              size="lg"
              className="text-white"
            />
          ) : (
            <h2 className="text-2xl font-bold text-gray-800">{loadingText}</h2>
          )}
        </section>
      );
    }

    if (variant === "minimal") {
      return (
        <div className={`flex items-center justify-center py-8 ${className}`}>
          {showSpinner ? (
            <TravelLoading text={loadingText} size="sm" />
          ) : (
            loadingText && (
              <span className="text-sm text-gray-600">{loadingText}</span>
            )
          )}
        </div>
      );
    }

    return (
      <div
        className={`flex min-h-[60vh] items-center justify-center ${className}`}
      >
        {showSpinner ? (
          <TravelLoading text={loadingText} size="md" />
        ) : (
          <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
            {loadingText}
          </h2>
        )}
      </div>
    );
  }

  // Show error state
  if (error) {
    const errorContent = (
      <div className={`text-center ${className}`}>
        <AlertCircle className="mx-auto h-12 w-12 text-red-500 sm:h-16 sm:w-16" />
        <h2 className="mt-4 text-xl font-bold text-gray-800 sm:text-2xl">
          {errorTitle}
        </h2>
        <p className="mt-2 text-gray-600 sm:text-lg">{errorMessage}</p>
      </div>
    );

    if (variant === "fullscreen") {
      return (
        <section
          className={`relative flex min-h-[95vh] items-center justify-center overflow-hidden px-10 lg:h-[95vh] ${sectionClassName}`}
        >
          <div className="text-center text-white">
            <h2 className="text-2xl font-bold">{errorTitle}</h2>
            <p className="text-white/70">{errorMessage}</p>
          </div>
        </section>
      );
    }

    if (variant === "minimal") {
      return (
        <div
          className={`flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 ${className}`}
        >
          <AlertCircle className="h-5 w-5 text-red-500" />
          <div>
            <p className="text-sm font-medium text-red-800">{errorTitle}</p>
            {errorMessage && (
              <p className="text-xs text-red-600">{errorMessage}</p>
            )}
          </div>
        </div>
      );
    }

    return (
      <div
        className={`flex min-h-[60vh] items-center justify-center ${className}`}
      >
        {errorContent}
      </div>
    );
  }

  // Show empty state
  if (isEmpty) {
    const emptyContent = (
      <div className={`text-center ${className}`}>
        <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
          {emptyTitle}
        </h2>
        <p className="mt-2 text-gray-600 sm:text-lg">{emptyMessage}</p>
      </div>
    );

    if (variant === "fullscreen") {
      return (
        <section
          className={`relative flex min-h-[95vh] items-center justify-center overflow-hidden px-10 lg:h-[95vh] ${sectionClassName}`}
        >
          <div className="text-center text-white">
            <h2 className="text-2xl font-bold">{emptyTitle}</h2>
            <p className="text-white/70">{emptyMessage}</p>
          </div>
        </section>
      );
    }

    if (variant === "minimal") {
      return (
        <div className={`py-8 text-center ${className}`}>
          <p className="text-sm text-gray-500">{emptyTitle}</p>
          {emptyMessage && (
            <p className="mt-1 text-xs text-gray-400">{emptyMessage}</p>
          )}
        </div>
      );
    }

    return (
      <div
        className={`flex min-h-[60vh] items-center justify-center ${className}`}
      >
        {emptyContent}
      </div>
    );
  }

  // Render children if no loading, error, or empty state
  return <>{children}</>;
};

export default DataState;
