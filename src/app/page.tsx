import { TopBar } from "@/components/site/top-bar";
import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { StatBand } from "@/components/site/stat-band";
import { AboutSection } from "@/components/site/about-section";
import { WhyChooseSection } from "@/components/site/why-choose-section";
import { ProductsSection } from "@/components/site/products-section";
import { IndustriesSection } from "@/components/site/industries-section";
import { MediaSection } from "@/components/site/media-section";
import { GroupSection } from "@/components/site/group-section";
import { SiteFooter } from "@/components/site/site-footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <TopBar />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <StatBand />
        <AboutSection />
        <WhyChooseSection />
        <ProductsSection />
        <IndustriesSection />
        <MediaSection />
        <GroupSection />
      </main>
      <SiteFooter />
    </div>
  );
}
