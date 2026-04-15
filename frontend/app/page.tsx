import { Navigation } from "@/components/navigation"
import { HeroSlider } from "@/components/hero-slider"
import { HomeWorkspaceSection } from "@/components/home-workspace-section"
import { CancerBlogsSection } from "@/components/cancer-blogs-section"
import { ParallaxLeadershipSection } from "@/components/parallax-leadership-section"
import { ImpactStatsSection } from "@/components/impact-stats-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation />
      <HeroSlider />
      <HomeWorkspaceSection />
      <CancerBlogsSection />
      <ParallaxLeadershipSection />
      <div className="bg-white">
        <ImpactStatsSection />
      </div>
      <Footer />
    </div>
  )
}
