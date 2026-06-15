import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PainPoints } from "@/components/pain-points";
import { HowWeHelp } from "@/components/how-we-help";
import { Services } from "@/components/services";
import { WhyChooseUs } from "@/components/why-choose-us";
import { ProcessTimeline } from "@/components/process-timeline";
import { Stats } from "@/components/stats";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <PainPoints />
        <HowWeHelp />
        <Services />
        <WhyChooseUs />
        <ProcessTimeline />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
