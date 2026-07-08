import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PainPoints } from "@/components/pain-points";
import { ProcessTimeline } from "@/components/process-timeline";
import { Testimonials } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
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
        <ProcessTimeline />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
