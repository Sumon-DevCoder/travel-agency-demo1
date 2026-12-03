"use client";
/* eslint-disable react/no-unescaped-entities */
import PageHero from "@/components/shared/PageHero";
import { useGetTeamMembersQuery } from "@/redux/api/features/team/teamApi";
import dynamic from "next/dynamic";
import HeroSection from "@/components/about-us/HeroSection";
import LeadershipHighlight from "@/components/about-us/LeadershipHighlight";
import FeaturesSection from "@/components/about-us/FeaturesSection";
import { useLeadershipData } from "@/hooks/useLeadershipData";
import { useAboutUsHandlers } from "@/hooks/useAboutUsHandlers";
import "../../styles/newsletter-animations.css";

// Dynamic imports to prevent SSR issues
const TeamSection = dynamic(() => import("@/components/about-us/TeamSection"), {
  ssr: false,
  loading: () => <div className="py-20 text-center">Loading team...</div>,
});

const AuthorizationSection = dynamic(
  () => import("@/components/about-us/AuthorizationSection"),
  {
    ssr: false,
    loading: () => (
      <div className="py-20 text-center">Loading authorizations...</div>
    ),
  }
);

const AboutUsPage = () => {
  // Team API call
  const {
    data: teamResponse,
    isLoading: isLoadingTeam,
    error: teamError,
  } = useGetTeamMembersQuery({});

  // Extract team members from response
  const teamMembers = teamResponse?.data || [];

  // Leadership data hook
  const {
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
  } = useLeadershipData();

  // Handlers hook
  const { handleWatchTour, handleFindOutMore } = useAboutUsHandlers();

  return (
    <div className="bg-white">
      {/* Page Hero Section */}
      <PageHero
        title="About Us"
        subtitle="Your trusted partner for overseas employment opportunities. We help Bangladeshi job seekers secure legitimate work abroad through legal processes."
        backgroundImage="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />

      {/* Hero Section */}
      <HeroSection
        onFindOutMore={handleFindOutMore}
        onWatchTour={handleWatchTour}
      />

      {/* Features Section */}
      <FeaturesSection />

      {/* Leadership Highlight */}
      <LeadershipHighlight
        isLoadingLeadership={isLoadingLeadership}
        leadershipError={leadershipError}
        leadershipImage={leadershipImage}
        leadershipImageAlt={leadershipImageAlt}
        leadershipName={leadershipName}
        leadershipDesignation={leadershipDesignation}
        leadershipHeading={leadershipHeading}
        leadershipHighlight={leadershipHighlight}
        leadershipQuote={leadershipQuote}
        fallbackLeadershipParagraphs={fallbackLeadershipParagraphs}
      />

      {/* Team Section */}
      <section id="team">
        <div className="container mx-auto px-4 lg:px-0">
          <TeamSection
            teamMembers={teamMembers}
            isLoading={isLoadingTeam}
            error={teamError}
          />
        </div>
      </section>

      {/* Authorization Section */}
      <section id="authorization">
        <AuthorizationSection />
      </section>
    </div>
  );
};

export default AboutUsPage;
