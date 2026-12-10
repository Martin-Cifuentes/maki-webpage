import { AmbientBackground } from "@/components/AmbientBackground";
import { DownloadsSection } from "@/components/DownloadsSection";
import { Footer } from "@/components/Footer";
import { HomeSection } from "@/components/HomeSection";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <AmbientBackground />
      <Navbar />
      <main className="flex-1">
        <HomeSection />
        <DownloadsSection />
      </main>
      <Footer />
    </div>
  );
}
