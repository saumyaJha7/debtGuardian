import { Check } from "lucide-react";

const reasons = [
  "Lawyer-Led Representation",
  "Transparent Fee Structure",
  "Debt Resolution Specialists",
  "Affordable for Individuals",
  "End-to-End Support",
  "Results-Oriented Approach"
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-white" id="why-choose-us">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-brand-secondary/30 bg-brand-secondary/10 px-3 py-1 text-sm text-brand-secondary w-fit font-medium mb-6">
              Why Debt Guardian?
            </div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-primary mb-6 leading-tight">
              A Legal Partner You Can Trust With Your Financial Future
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Unlike generic advice bureaus or aggressive recovery agencies, we are a dedicated legal consultancy. We operate strictly within the bounds of Indian law to ensure your rights are protected at every stage of the debt resolution process.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-8">
              {reasons.map((reason, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-primary/10 flex items-center justify-center mt-0.5 mr-3">
                    <Check className="h-4 w-4 text-brand-primary" />
                  </div>
                  <span className="text-gray-800 font-medium">{reason}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-brand-primary rounded-3xl transform rotate-3 scale-105 opacity-10"></div>
            <div className="relative bg-brand-primary rounded-3xl p-8 md:p-12 text-white shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
              
              <h3 className="font-heading text-2xl font-bold mb-6 text-brand-secondary">
                Our Commitment to You
              </h3>
              
              <blockquote className="text-lg md:text-xl font-medium leading-relaxed mb-8 relative z-10">
                "We believe that falling into debt should not mean losing your dignity or your rights. Our mission is to provide expert legal protection that gives you the breathing room to settle smart and start fresh."
              </blockquote>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center border border-brand-secondary/30">
                  <span className="font-bold text-brand-secondary">DG</span>
                </div>
                <div>
                  <p className="font-bold">Debt Guardian</p>
                  <p className="text-sm text-white/70">Legal Consultancy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
