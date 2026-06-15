import { ShieldCheck, Scale, Leaf } from "lucide-react";

export function HowWeHelp() {
  return (
    <section className="py-20 bg-brand-primary text-white" id="how-we-help">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            How We Protect You
          </h2>
          <p className="text-white/80">
            We step between you and your creditors, applying the law to secure your rights and negotiate a fair resolution.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-brand-secondary/30" />

          {/* Step 1 */}
          <div className="relative text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-brand-accent flex items-center justify-center border-8 border-brand-primary z-10 mb-6 shadow-xl">
              <Scale className="h-10 w-10 text-brand-secondary" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-3 text-brand-secondary">
              1. Negotiate with Banks
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              We formally represent you and negotiate directly with banks to restructure or settle your debt legally.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-brand-accent flex items-center justify-center border-8 border-brand-primary z-10 mb-6 shadow-xl">
              <ShieldCheck className="h-10 w-10 text-brand-secondary" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-3 text-brand-secondary">
              2. Stop Harassment
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              We invoke borrower protection laws and handle legal notices to ensure recovery agents stop harassing you immediately.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative text-center flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-brand-accent flex items-center justify-center border-8 border-brand-primary z-10 mb-6 shadow-xl">
              <Leaf className="h-10 w-10 text-brand-secondary" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-3 text-brand-secondary">
              3. Rebuild Financial Future
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Beyond immediate relief, we provide settlement guidance and actionable steps to recover your credit score over time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
