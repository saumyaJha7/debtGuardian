"use client";

import { useState } from "react";
import { Phone, Mail, MessageCircle, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Helper to load Razorpay checkout script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [debtType, setDebtType] = useState("");
  const [outstandingAmount, setOutstandingAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "success" | "failed">("idle");
  const [paymentDetails, setPaymentDetails] = useState<any>(null);

  const resetForm = () => {
    setName("");
    setPhone("");
    setDebtType("");
    setOutstandingAmount("");
    setMessage("");
    setPaymentStatus("idle");
    setPaymentDetails(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("Please fill in your Name and Phone Number to proceed.");
      return;
    }

    setLoading(true);

    // 1. Dynamically load the Razorpay SDK
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Failed to load Razorpay SDK. Please check your network connection.");
      setLoading(false);
      return;
    }

    try {
      // 2. Call the server route to create an order
      const response = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: 499 }), // Fixed consultation fee: ₹499
      });

      if (!response.ok) {
        throw new Error("Failed to create order ID on server");
      }

      const order = await response.json();

      // 3. Initialize Razorpay options
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_TB4lgbp6kqVgWq",
        amount: order.amount,
        currency: order.currency,
        name: "Debt Guardian",
        description: "Premium Legal Consultation",
        order_id: order.id,
        handler: function (res: any) {
          setPaymentDetails({
            paymentId: res.razorpay_payment_id,
            orderId: res.razorpay_order_id,
            signature: res.razorpay_signature,
          });
          setPaymentStatus("success");
          setLoading(false);
        },
        prefill: {
          name: name,
          contact: phone,
        },
        theme: {
          color: "#1B3A6B", // Matching brand-primary
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err: any) {
      console.error("Razorpay payment error:", err);
      setPaymentStatus("failed");
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-brand-bg-muted relative overflow-hidden" id="contact">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary opacity-5 transform skew-x-12 translate-x-1/4"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-primary mb-6 leading-tight">
              Tell Us About Your Debt Situation
            </h2>
            <p className="text-gray-600 mb-8 text-lg max-w-md">
              We'll review your situation and explain your legal options. There is a way out, and we are here to guide you.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary mr-4 flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-primary">Call Us Directly</h4>
                  <p className="text-gray-600 text-sm mt-1">+91 9999 999 999</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-4 flex-shrink-0">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-primary">WhatsApp Us</h4>
                  <p className="text-gray-600 text-sm mt-1">Available 24/7 for quick assistance</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary mr-4 flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-primary">Email Support</h4>
                  <p className="text-gray-600 text-sm mt-1">help@debtguardian.in</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 min-h-[500px] flex flex-col justify-center">
            {paymentStatus === "idle" && (
              <>
                <h3 className="font-heading text-2xl font-bold text-brand-primary mb-2">Book Consultation</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Schedule a premium 1-on-1 session with our debt settlement attorneys.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="John Doe" 
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-gray-50 border-gray-200 focus-visible:ring-brand-primary" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="+91 XXXXX XXXXX" 
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bg-gray-50 border-gray-200 focus-visible:ring-brand-primary" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="debtType">Type of Debt</Label>
                    <Select value={debtType} onValueChange={(val) => setDebtType(val || "")}>
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus:ring-brand-primary">
                        <SelectValue placeholder="Select type of debt" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Personal Loan</SelectItem>
                        <SelectItem value="credit">Credit Card</SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Outstanding Amount</Label>
                    <Select value={outstandingAmount} onValueChange={(val) => setOutstandingAmount(val || "")}>
                      <SelectTrigger className="bg-gray-50 border-gray-200 focus:ring-brand-primary">
                        <SelectValue placeholder="Select outstanding amount" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under_1">Under ₹1 Lakh</SelectItem>
                        <SelectItem value="1_to_5">₹1–5 Lakh</SelectItem>
                        <SelectItem value="5_to_10">₹5–10 Lakh</SelectItem>
                        <SelectItem value="above_10">Above ₹10 Lakh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Briefly describe your situation..." 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-gray-50 border-gray-200 min-h-[80px] focus-visible:ring-brand-primary"
                    />
                  </div>

                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 text-xs text-blue-800 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold block">Demo Mode Active</strong>
                      Razorpay will open in test mode. You can complete the demo payment using mock netbanking or card.
                    </div>
                  </div>
                  
                  <p className="text-[10px] text-gray-400 text-center">
                    Your details are 100% confidential and secure.
                  </p>
                  
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-brand-primary hover:bg-brand-accent text-white h-12 text-base font-semibold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Initializing Secure Checkout...
                      </>
                    ) : (
                      "Pay & Book Consultation (₹499)"
                    )}
                  </Button>
                </form>
              </>
            )}

            {paymentStatus === "success" && (
              <div className="text-center py-6 animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-inner">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-brand-primary mb-3">
                  Consultation Booked!
                </h3>
                <p className="text-gray-600 text-sm max-w-sm mx-auto mb-8">
                  Thank you, <strong className="text-brand-primary">{name}</strong>. Your demo payment of <strong className="text-brand-primary">₹499</strong> has been verified. One of our legal consultants will contact you at <strong className="text-brand-primary">{phone}</strong> shortly.
                </p>

                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 mb-8 text-left text-xs space-y-2 max-w-sm mx-auto">
                  <div className="flex justify-between border-b border-gray-200/60 pb-2">
                    <span className="text-gray-500 font-medium">Payment ID</span>
                    <span className="font-mono text-gray-800 font-semibold">{paymentDetails?.paymentId}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200/60 pb-2">
                    <span className="text-gray-500 font-medium">Order ID</span>
                    <span className="font-mono text-gray-800">{paymentDetails?.orderId}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200/60 pb-2">
                    <span className="text-gray-500 font-medium">Amount Paid</span>
                    <span className="font-semibold text-green-600">₹499.00</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-gray-500 font-medium">Payment Status</span>
                    <span className="inline-flex items-center gap-1 rounded bg-green-50 px-1.5 py-0.5 font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                      SUCCESS (DEMO)
                    </span>
                  </div>
                </div>

                <Button 
                  onClick={resetForm}
                  className="bg-brand-primary hover:bg-brand-accent text-white px-8 h-12 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Book Another Session
                </Button>
              </div>
            )}

            {paymentStatus === "failed" && (
              <div className="text-center py-6 animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600 shadow-inner">
                  <AlertCircle className="h-12 w-12" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-red-700 mb-3">
                  Payment Failed
                </h3>
                <p className="text-gray-600 text-sm max-w-sm mx-auto mb-8">
                  Something went wrong while initiating or processing your transaction. No funds were debited.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Button 
                    onClick={() => setPaymentStatus("idle")}
                    className="bg-brand-primary hover:bg-brand-accent text-white px-8 h-12 rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    Try Again
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={resetForm}
                    className="border-gray-200 text-gray-700 hover:bg-gray-50 px-8 h-12 rounded-xl transition-all"
                  >
                    Reset Form
                  </Button>
                </div>
              </div>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
