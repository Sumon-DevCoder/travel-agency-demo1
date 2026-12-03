import { useGetLeadershipHighlightQuery } from "@/redux/api/features/leadership/leadershipApi";

export const useLeadershipData = () => {
  const {
    data: leadershipResponse,
    isLoading: isLoadingLeadership,
    error: leadershipError,
  } = useGetLeadershipHighlightQuery();

  const leadershipHighlight = leadershipResponse?.data ?? null;
  const leadershipName = leadershipHighlight?.name ?? "Our Honourable Leader";
  const leadershipDesignation =
    leadershipHighlight?.designation ?? "Leadership Team";
  const leadershipQuote = leadershipHighlight?.quote ?? "";
  const leadershipImage = leadershipHighlight?.image ?? "";
  const leadershipImageAlt =
    leadershipHighlight?.imageAlt || leadershipName || "Leadership image";
  const leadershipHeading = leadershipHighlight
    ? `Meet ${leadershipName}`
    : "Our Honourable Leadership";

  const fallbackLeadershipParagraphs = [
    "Meet our visionary leader who brings over two decades of industry expertise in overseas employment and recruitment services.",
    "With a proven track record of helping thousands of Bangladeshi job seekers secure legitimate employment abroad, our leadership combines strategic insight with hands-on guidance.",
    "Under their direction, we continue to build trust and deliver exceptional value to job seekers, ensuring legal work permits and proper visa processing for opportunities in Middle East, Europe, Malaysia, and beyond.",
    '"Our mission is to help Bangladeshi job seekers find legitimate overseas employment opportunities through legal processes, proper documentation, and complete support."',
    "We believe that overseas employment is not just about finding a job; it's about securing a better future for yourself and your family through legal means. Our commitment to excellence and transparency drives us to go beyond expectations in everything we do. From work permit processing to visa assistance and pre-departure guidance, we ensure that every step of your journey is legal, safe, and fully supported.",
  ];

  return {
    isLoadingLeadership,
    leadershipError,
    leadershipHighlight,
    leadershipName,
    leadershipDesignation,
    leadershipQuote,
    leadershipImage,
    leadershipImageAlt,
    leadershipHeading,
    fallbackLeadershipParagraphs,
  };
};

