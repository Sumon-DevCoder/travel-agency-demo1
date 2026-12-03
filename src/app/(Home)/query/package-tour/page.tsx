import PackageTourForm from "@/components/forms/PackageTourForm";
import PageHero from "@/components/shared/PageHero";

export default function HajjUmrahPage() {
  return (
    <>
      <PageHero
        title="Package Tour Query"
        subtitle="Plan your perfect vacation with our travel experts"
        backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />
      <PackageTourForm />
    </>
  );
}
