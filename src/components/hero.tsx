"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const trustFeatures = [
  "Confidential",
  "Lawyer-Led",
  "Transparent Fees",
  "No Hidden Charges",
];

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-bg-muted">
      {/* Subtle background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-brand-primary/5 blur-[120px]" />
        <div className="absolute top-[60%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-secondary/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center rounded-full border border-brand-primary/20 bg-brand-primary/5 px-3 py-1 text-sm text-brand-primary w-fit font-medium">
              <span className="flex h-2 w-2 rounded-full bg-brand-primary mr-2"></span>
              India's Trusted Legal Debt Consultants
            </div>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-brand-primary">
              Trapped in Debt? <br className="hidden md:block" />
              <span className="text-brand-secondary">We'll Fight for You</span> Legally.
            </h1>
            
            <p className="text-lg text-gray-600 max-w-xl">
              Expert legal help for personal loan defaults, credit card debt, recovery harassment and debt settlement. 
              <br className="hidden md:block mb-2" />
              <strong className="text-brand-primary font-semibold mt-2 block">Stop harassment. Settle smart. Start fresh.</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Link href="#contact" className={cn(buttonVariants({ size: "lg" }), "bg-brand-primary hover:bg-brand-accent text-white rounded-full px-8 h-14 text-base shadow-lg shadow-brand-primary/20")}>
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="https://wa.me/919999999999" target="_blank" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-brand-primary text-brand-primary hover:bg-brand-primary/5 rounded-full px-8 h-14 text-base")}>
                <MessageCircle className="mr-2 h-5 w-5 text-green-600" />
                Talk on WhatsApp
              </Link>
            </div>
            
            {/* Trust Strip */}
            <div className="mt-8 pt-6 border-t border-gray-200/60">
              <div className="grid grid-cols-2 md:flex md:flex-wrap gap-y-3 gap-x-6">
                {trustFeatures.map((feature, idx) => (
                  <motion.div 
                    key={feature}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + (idx * 0.1) }}
                    className="flex items-center text-sm font-medium text-gray-700"
                  >
                    <CheckCircle2 className="mr-2 h-4 w-4 text-brand-secondary" />
                    {feature}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Image/Illustration Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-md mx-auto"
          >
            {/* Background decorative rotation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-transparent rounded-3xl transform -rotate-3 scale-102 pointer-events-none"></div>
            
            {/* Main Card */}
            <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 p-8 text-center flex flex-col justify-center items-center overflow-hidden min-h-[360px] md:min-h-[400px]">
              <div className="w-20 h-20 bg-brand-bg-muted rounded-full flex items-center justify-center mb-6">
                <div className="w-14 h-14 bg-brand-primary text-white rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
              </div>
              <h3 className="font-heading text-2xl font-bold text-brand-primary mb-3">Protected & Secure</h3>
              <p className="text-gray-500 text-sm md:text-base mb-6 max-w-xs leading-relaxed">
                Our legal experts shield you from harassment and negotiate on your behalf.
              </p>
              <div className="flex -space-x-3 mb-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="User avatar" />
                  </div>
                ))}
                <div className="w-9 h-9 rounded-full border-2 border-white bg-brand-secondary flex items-center justify-center text-xs font-bold text-white">
                  +5k
                </div>
              </div>
              <p className="text-xs text-gray-400">People legally protected</p>
            </div>
            
            {/* Floating Badge - repositioned to prevent overflowing screen */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:-left-8 lg:-left-12 bg-white p-3 md:p-4 rounded-2xl shadow-lg border border-gray-50 flex items-center gap-3 w-max max-w-[90vw]"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-gray-800">Harassment Stopped</p>
                <p className="text-[10px] md:text-xs text-gray-500">Legal notices handled</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
