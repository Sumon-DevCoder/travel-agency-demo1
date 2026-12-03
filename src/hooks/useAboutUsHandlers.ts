import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import { useRouter } from "next/navigation";

export const useAboutUsHandlers = () => {
  const router = useRouter();
  const { getSocialLinks } = useCompanyInfo();
  const socialLinks = getSocialLinks();

  const handleWatchTour = () => {
    const youtubeLink = socialLinks?.youtube;
    if (youtubeLink) {
      window.open(youtubeLink, "_blank");
    } else {
      alert("YouTube link not available. Please contact support.");
    }
  };

  const handleFindOutMore = () => {
    router.push("/package");
  };

  return {
    handleWatchTour,
    handleFindOutMore,
  };
};

