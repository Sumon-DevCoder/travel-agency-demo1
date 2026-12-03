"use client";

import { TeamMember } from "@/types/team";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

interface TeamSectionProps {
  teamMembers: TeamMember[];
  isLoading?: boolean;
  error?: any;
}

const TeamSection: React.FC<TeamSectionProps> = ({
  teamMembers,
  isLoading = false,
  error,
}): React.ReactElement => {
  const transformMemberForDisplay = (member: TeamMember) => ({
    id: member._id || "",
    name: member.name || "Team Member",
    role: member.designation || "Tour Guide",
    imageUrl:
      member.image || "/placeholder.svg",
  });

  const displayTeam = (teamMembers || []).map(transformMemberForDisplay);

  // Loading state
  if (isLoading) {
    return (
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center py-12">
            <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
            <span className="ml-4 text-lg text-gray-600">
              Loading team members...
            </span>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-lg text-red-500">
            Failed to load team members. Please try again later!
          </p>
        </div>
      </section>
    );
  }

  // Empty state
  if (displayTeam.length === 0) {
    return (
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-lg text-gray-500">
            No team members found. Please check back later!
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            Meet Our <span className="text-blue-600">Tour Guides</span>
          </h2>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {displayTeam.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col items-center rounded-xl bg-yellow-50/50 p-6 shadow-sm transition-all duration-300 hover:shadow-md"
            >
              {/* Travel Pattern Background */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20px_20px,_rgba(0,0,0,0.15)_1px,_transparent_0)] bg-[length:40px_40px]"></div>
              </div>

              {/* Profile Picture */}
              <div className="relative z-10 mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-lg sm:h-28 sm:w-28">
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 96px, 112px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Name */}
              <h3 className="relative z-10 mb-1 line-clamp-1 text-center text-lg font-bold text-gray-900 sm:text-xl">
                {member.name}
              </h3>

              {/* Role */}
              <p className="relative z-10 line-clamp-2 text-center text-sm font-medium text-gray-600 sm:text-base">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
