"use client";
import Image from "next/image";

interface LeadershipHighlightProps {
  isLoadingLeadership: boolean;
  leadershipError: any;
  leadershipImage: string;
  leadershipImageAlt: string;
  leadershipName: string;
  leadershipDesignation: string;
  leadershipHeading: string;
  leadershipHighlight: any;
  leadershipQuote: string;
  fallbackLeadershipParagraphs: string[];
}

const LeadershipHighlight = ({
  isLoadingLeadership,
  leadershipError,
  leadershipImage,
  leadershipImageAlt,
  leadershipName,
  leadershipDesignation,
  leadershipQuote,
  fallbackLeadershipParagraphs,
}: LeadershipHighlightProps) => {
  // Handle scroll to team section
  const handleScrollToTeam = () => {
    const teamSection = document.querySelector("#team");
    if (teamSection) {
      teamSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Get full text for display
  const displayText = leadershipQuote
    ? leadershipQuote.replace(/<[^>]*>/g, "")
    : "";

  return (
    <section id="leadership" className="bg-pink-50/30 py-8 sm:py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Column - Text Content */}
          <div className="order-2 flex flex-col justify-center space-y-4 lg:order-1">
            {/* Small uppercase heading */}
            <p className="text-xs font-semibold tracking-wider text-pink-500 uppercase sm:text-sm">
              OUR TEAM
            </p>

            {/* Main Title */}
            <h2 className="text-2xl font-bold text-pink-500 sm:text-3xl md:text-4xl lg:text-5xl">
              Meet Our Leader
            </h2>

            {/* Paragraph Text */}
            <div className="space-y-2">
              {isLoadingLeadership ? (
                <div className="space-y-2">
                  <div className="h-3 w-full animate-pulse rounded bg-gray-200 sm:h-4" />
                  <div className="h-3 w-11/12 animate-pulse rounded bg-gray-200 sm:h-4" />
                  <div className="h-3 w-10/12 animate-pulse rounded bg-gray-200 sm:h-4" />
                </div>
              ) : leadershipQuote ? (
                <p className="text-sm leading-relaxed text-gray-700 sm:text-base lg:text-lg">
                  {displayText}
                </p>
              ) : (
                <div className="space-y-3">
                  {fallbackLeadershipParagraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm leading-relaxed text-gray-700 sm:text-base lg:text-lg"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {leadershipError && !isLoadingLeadership && (
                <p className="text-xs text-red-500 sm:text-sm">
                  Unable to load leadership highlight right now. Showing default
                  content.
                </p>
              )}
            </div>

            {/* OUR TEAM Button */}
            <button
              onClick={handleScrollToTeam}
              className="mt-4 w-fit rounded-lg border-2 border-pink-500 bg-white px-5 py-2.5 text-sm font-semibold text-pink-500 transition-all duration-300 hover:bg-pink-50 sm:px-6 sm:py-3 sm:text-base"
            >
              OUR TEAM
            </button>
          </div>

          {/* Right Column - Image */}
          <div className="relative order-1 h-[350px] overflow-hidden rounded-lg shadow-md sm:h-[450px] md:h-[500px] lg:order-2 lg:h-[550px]">
            {isLoadingLeadership ? (
              <div className="absolute inset-0 animate-pulse bg-linear-to-br from-gray-200 via-gray-300 to-gray-200" />
            ) : (
              <Image
                src={leadershipImage}
                alt={leadershipImageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                quality={100}
                priority
                className="object-cover"
              />
            )}

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />

            {/* Text Overlay at Bottom Right */}
            <div className="absolute right-0 bottom-0 p-3 sm:p-4 lg:p-6 z-10">
              <h3 className="mb-0.5 text-xl font-bold text-white drop-shadow-lg sm:mb-1 sm:text-2xl md:text-3xl lg:text-4xl">
                {leadershipName}
              </h3>
              <p className="text-sm font-medium text-white drop-shadow-md sm:text-base md:text-lg lg:text-xl">
                {leadershipDesignation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipHighlight;
