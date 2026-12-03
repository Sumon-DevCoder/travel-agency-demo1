import HajjUmrahForm from "@/components/forms/HajjUmrahForm";
import PageHero from "@/components/shared/PageHero";

export default function HajjUmrahPage() {
  return (
    <>
      <PageHero
        title="Umrah Query"
        subtitle="Get expert assistance for your Umrah journey"
        backgroundImage="https://images.unsplash.com/photo-1518635017498-87f514b751ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />
      <HajjUmrahForm />
    </>
  );
}
