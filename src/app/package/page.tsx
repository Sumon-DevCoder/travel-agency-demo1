import { PackageCardsSection } from "@/components/home";
import PageHero from "@/components/shared/PageHero";

const Package = () => {
  return (
    <div>
      <PageHero
        title="Tour Packages"
        subtitle="Discover amazing destinations around the world"
        backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />
      <PackageCardsSection />
    </div>
  );
};

export default Package;
