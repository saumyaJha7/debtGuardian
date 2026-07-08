"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ShieldAlert, Zap, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser, initDb } from "@/lib/mockDb";

const plans = [
  {
    name: "Harassment Shield Plan",
    price: "₹9",
    period: "month",
    description: "Ideal for stopping immediate recovery manager call harassment and threatening communications.",
    features: [
      "Official lawyer cease-and-desist warning dispatched",
      "Immediate creditor call protection routing guidance",
      "Confidential evidence logging for harassment proof",
      "Access to standard document uploading checklist",
      "24/7 automated Whatsapp legal bot advisor support",
    ],
    cta: "Start Protection (₹9/mo)",
    popular: false,
    id: "9",
  },
  {
    name: "Full Litigation Representation",
    price: "₹99",
    period: "month",
    description: "Complete legal defense, advocate assignment, dispute notices, and bank nodal officer negotiations.",
    features: [
      "Everything in Harassment Shield Plan",
      "Dedicated senior advocate counsel assigned",
      "Dispute representations filed to bank nodal desks",
      "Official cases filed to RBI Nodal Ombudsman",
      "Direct legal settlement negotiation mediation",
      "Archived legal NOC documentation retrieval",
    ],
    cta: "Hire Advocate (₹99/mo)",
    popular: true,
    id: "99",
  },
];

export function Pricing() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    initDb();
    const user = getCurrentUser();
    setIsLoggedIn(!!user);
  }, []);

  const handleSelectPlan = (planId: string) => {
    if (!isLoggedIn) {
      router.push(`/auth?plan=${planId}`);
    } else {
      router.push(`/dashboard?plan=${planId}`);
    }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="pricing">
      {/* Decorative background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-[60%] h-[60%] rounded-full bg-brand-primary/2 blur-[140px] pointer-events-none z-0" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center rounded-full border border-brand-secondary/30 bg-brand-secondary/5 px-3 py-1 text-xs text-brand-primary font-bold uppercase tracking-wider mb-3">
            Pricing Plans
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-primary leading-tight">
            Transparent Pricing, <br />
            <span className="text-brand-secondary">No Hidden Fees.</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-4 leading-relaxed">
            Choose a retainer plan to stop collection harassment and start the official legal dispute process.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl border p-8 flex flex-col justify-between transition-all relative ${
                plan.popular
                  ? "border-brand-primary shadow-xl ring-2 ring-brand-primary/10"
                  : "border-gray-100 shadow-sm hover:border-gray-200"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brand-primary text-white font-bold text-[10px] uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div>
                {/* Plan Info */}
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-brand-primary">{plan.name}</h3>
                </div>
                
                <div className="flex items-baseline gap-1.5 mb-6">
                  <span className="text-4xl md:text-5xl font-bold font-heading text-gray-900">{plan.price}</span>
                  <span className="text-gray-400 text-sm">/ {plan.period}</span>
                </div>

                <p className="text-gray-500 text-xs md:text-sm leading-relaxed mb-8 border-b border-gray-100 pb-6">
                  {plan.description}
                </p>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-gray-600">
                      <div className="h-5 w-5 rounded-full bg-brand-primary/5 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Select Action Button */}
              <Button
                onClick={() => handleSelectPlan(plan.id)}
                className={`w-full h-12 rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  plan.popular
                    ? "bg-brand-primary hover:bg-brand-accent text-white shadow-md shadow-brand-primary/10"
                    : "bg-white border-2 border-brand-primary/20 text-brand-primary hover:bg-brand-primary/5 hover:border-brand-primary"
                }`}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom Trust strip */}
        <div className="text-center mt-12 text-xs text-gray-400 max-w-md mx-auto leading-relaxed flex items-center justify-center gap-1.5 bg-gray-50 border border-gray-150 rounded-2xl py-3 px-4">
          <ShieldAlert className="h-4 w-4 text-brand-secondary shrink-0" />
          <span>Subscriptions are managed securely. Autopayments can be cancelled at any time from your billing tab.</span>
        </div>

      </div>
    </section>
  );
}
