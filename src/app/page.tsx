import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { StatsRow } from "@/components/home/StatsRow";
import { AlliesMarquee } from "@/components/home/AlliesMarquee";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { DualCta } from "@/components/home/DualCta";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <StatsRow />
        <AlliesMarquee />
        <ProcessSteps />
        <DualCta />
      </main>
      <Footer />
    </>
  );
}
