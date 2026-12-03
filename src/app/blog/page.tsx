import { Blog } from "@/components/Blog/Blog";
import PageHero from "@/components/shared/PageHero";

export default function BlogsPage(): React.ReactElement {
  return (
    <div className="bg-gray-100">
      {/* Page Hero Section */}
      <PageHero
        title="Blog & News"
        subtitle="Stay updated with our latest travel tips, destination guides, and exciting travel stories"
        backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
        height="medium"
        overlayOpacity={60}
      />
      <Blog />
    </div>
  );
}
