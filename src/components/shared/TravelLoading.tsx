"use client";

interface TravelLoadingProps {
  text?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const TravelLoading = ({
  text = "Loading...",
  size = "md",
  className = "",
}: TravelLoadingProps) => {
  const sizeClasses = {
    sm: "h-12 w-12",
    md: "h-16 w-16",
    lg: "h-20 w-20",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-xl",
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Animated Airplane with Travel Theme */}
      <div className="relative mb-4">
        {/* Clouds in background */}
        <div className="absolute top-0 -left-4 opacity-30">
          <svg
            className="h-8 w-8 animate-pulse text-blue-300"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z" />
          </svg>
        </div>
        <div className="absolute top-4 -right-4 opacity-20">
          <svg
            className="h-6 w-6 animate-pulse text-blue-300 delay-300"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z" />
          </svg>
        </div>

        {/* Airplane SVG with flying animation */}
        <div className="relative">
          <svg
            className={`${sizeClasses[size]} animate-bounce text-blue-600`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>

          {/* Flying trail dots */}
          <div className="absolute top-1/2 -left-10 flex -translate-y-1/2 gap-1.5">
            <div className="h-1.5 w-1.5 animate-ping rounded-full bg-blue-400 delay-0"></div>
            <div className="h-1.5 w-1.5 animate-ping rounded-full bg-blue-400 delay-75"></div>
            <div className="h-1.5 w-1.5 animate-ping rounded-full bg-blue-400 delay-150"></div>
          </div>
        </div>
      </div>

      {/* Loading Text */}
      {text && (
        <div className="text-center">
          <h3
            className={`font-semibold text-gray-700 ${textSizeClasses[size]}`}
          >
            {text}
          </h3>
          {/* Animated dots */}
          <div className="mt-2 flex items-center justify-center gap-1">
            <span className="h-1 w-1 animate-bounce rounded-full bg-blue-600 delay-0"></span>
            <span className="h-1 w-1 animate-bounce rounded-full bg-blue-600 delay-75"></span>
            <span className="h-1 w-1 animate-bounce rounded-full bg-blue-600 delay-150"></span>
          </div>
        </div>
      )}

      {/* Alternative: Luggage animation (commented out, can be used as variant) */}
      {/* <div className="relative mb-4">
        <svg
          className={`${sizeClasses[size]} animate-bounce text-blue-600`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
      </div> */}
    </div>
  );
};

export default TravelLoading;
