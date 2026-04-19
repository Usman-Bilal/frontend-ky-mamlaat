import { MarketingHero } from "@/components/marketing-hero"
import { HomeWorkspaceSection } from "@/components/home-workspace-section"
import { CancerBlogsSection } from "@/components/cancer-blogs-section"
import { ParallaxLeadershipSection } from "@/components/parallax-leadership-section"
import { ImpactStatsSection } from "@/components/impact-stats-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <MarketingHero />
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
