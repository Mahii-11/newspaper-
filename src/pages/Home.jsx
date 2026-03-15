import { mockSectionNews } from "../data/mockData";
import { BreakingNews } from "../components/BreakingNews";
import { Header } from "../components/Header";
import { HeroSection } from "../components/HeroSection";
import { CategorySection } from "../components/CategorySection";
import { Sidebar } from "../components/Sidebar";
import { OpinionSection } from "../components/OpinionSection";
import { VideoSection } from "../components/VideoSection";
import { PhotoGallery } from "../components/PhotoGallery";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <BreakingNews />
      <Header />

      <main className="flex-1 w-full bg-background pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Hero */}
          <HeroSection />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
            {/* Left Content Area (2/3) */}
            <div className="lg:col-span-2">
              <CategorySection
                title="Top Stories"
                articles={mockSectionNews}
              />

              <CategorySection
                title="Business & Economy"
                articles={[...mockSectionNews].reverse()}
              />
            </div>

            {/* Right Sidebar (1/3) */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <Sidebar />
              </div>
            </div>
          </div>

          <OpinionSection />
          <VideoSection />
          <PhotoGallery />

        </div>
      </main>

      <Footer />
    </div>
  );
}