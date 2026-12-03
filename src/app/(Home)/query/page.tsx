"use client";

import HajjUmrahForm from "@/components/forms/HajjUmrahForm";
import PackageTourForm from "@/components/forms/PackageTourForm";
import PageHero from "@/components/shared/PageHero";
import { Plane, Star } from "lucide-react";
import { useState } from "react";

type QueryType = "umrah" | "package-tour";

export default function QueryPage() {
  const [selectedQueryType, setSelectedQueryType] =
    useState<QueryType>("umrah");

  const isUmrah = selectedQueryType === "umrah";

  return (
    <>
      {isUmrah ? (
        <>
          <PageHero
            title="Umrah Query"
            subtitle="Get expert assistance for your Umrah journey"
            backgroundImage="https://images.unsplash.com/photo-1518635017498-87f514b751ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            height="medium"
            overlayOpacity={60}
          />
          <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            {/* Query Type Selector */}
            <div className="mb-8 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-4 shadow-sm sm:mb-10 sm:p-6">
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setSelectedQueryType("umrah")}
                  className={`flex items-center gap-2.5 rounded-lg px-6 py-3 text-base font-semibold transition-all duration-300 sm:px-8 sm:py-3.5 ${
                    isUmrah
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 hover:bg-blue-700 hover:shadow-xl"
                      : "bg-white text-gray-700 shadow-md hover:bg-gray-50 hover:shadow-lg"
                  }`}
                >
                  <Star className={`h-5 w-5 ${isUmrah ? "fill-white" : ""}`} />
                  <span>Umrah Query</span>
                </button>
                <button
                  onClick={() => setSelectedQueryType("package-tour")}
                  className={`flex items-center gap-2.5 rounded-lg px-6 py-3 text-base font-semibold transition-all duration-300 sm:px-8 sm:py-3.5 ${
                    !isUmrah
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 hover:bg-blue-700 hover:shadow-xl"
                      : "bg-white text-gray-700 shadow-md hover:bg-gray-50 hover:shadow-lg"
                  }`}
                >
                  <Plane className="h-5 w-5" />
                  <span>Package Tour Query</span>
                </button>
              </div>
            </div>
            <HajjUmrahForm />
          </div>
        </>
      ) : (
        <>
          <PageHero
            title="Package Tour Query"
            subtitle="Plan your perfect vacation with our travel experts"
            backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            height="medium"
            overlayOpacity={60}
          />
          <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            {/* Query Type Selector */}
            <div className="mb-8 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 p-4 shadow-sm sm:mb-10 sm:p-6">
              <div className="flex items-center justify-center gap-4">
                <button
                  onClick={() => setSelectedQueryType("umrah")}
                  className={`flex items-center gap-2.5 rounded-lg px-6 py-3 text-base font-semibold transition-all duration-300 sm:px-8 sm:py-3.5 ${
                    isUmrah
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 hover:bg-blue-700 hover:shadow-xl"
                      : "bg-white text-gray-700 shadow-md hover:bg-gray-50 hover:shadow-lg"
                  }`}
                >
                  <Star className={`h-5 w-5 ${isUmrah ? "fill-white" : ""}`} />
                  <span>Umrah Query</span>
                </button>
                <button
                  onClick={() => setSelectedQueryType("package-tour")}
                  className={`flex items-center gap-2.5 rounded-lg px-6 py-3 text-base font-semibold transition-all duration-300 sm:px-8 sm:py-3.5 ${
                    !isUmrah
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 hover:bg-blue-700 hover:shadow-xl"
                      : "bg-white text-gray-700 shadow-md hover:bg-gray-50 hover:shadow-lg"
                  }`}
                >
                  <Plane className="h-5 w-5" />
                  <span>Package Tour Query</span>
                </button>
              </div>
            </div>
            <PackageTourForm />
          </div>
        </>
      )}
    </>
  );
}
