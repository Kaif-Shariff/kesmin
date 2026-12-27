import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BrandMarquee from "@/components/BrandMarquee";
import Showcase from "@/components/Showcase";
import CaseStudies from "@/components/CaseStudies";
import Services from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="screen">
          <Hero />
          <BrandMarquee />
        </div>
        <Showcase />
        <CaseStudies />
        <Services />
      </main>
    </>
  );
}
