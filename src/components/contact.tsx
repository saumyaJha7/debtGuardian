"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Phone, Mail, MessageCircle, CheckCircle2, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getCurrentUser, getCaseByUserId, updateCaseDetails, addWorkLog, User, initDb } from "@/lib/mockDb";

export function Contact() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [creditors, setCreditors] = useState("3");
  const [debtType, setDebtType] = useState("");
  const [outstandingAmount, setOutstandingAmount] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    initDb();
    setUser(getCurrentUser());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      router.push("/auth");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Update case info for current user
      const creditorsNum = parseInt(creditors) || 1;
      let displayAmt = "₹5,00,000";
      if (outstandingAmount === "under_1") displayAmt = "₹85,000";
      else if (outstandingAmount === "1_to_5") displayAmt = "₹3,20,000";
      else if (outstandingAmount === "5_to_10") displayAmt = "₹7,50,000";
      else if (outstandingAmount === "above_10") displayAmt = "₹14,00,000";

      updateCaseDetails(user.id, displayAmt, creditorsNum, "Advocate Sandeep Mehta (Debt Settlement Head)");
      addWorkLog(
        user.id,
        "Consultation Form Submitted",
        `Requested legal evaluation for ${debtType || "loan/credit"} debt. Outstanding: ${displayAmt} with ${creditorsNum} creditors. Message: "${message || "N/A"}"`
      );

      setSuccess(true);
      setLoading(false);
    }, 1000);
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
                  <p className="text-gray-600 text-sm mt-1">+91 99999 88888</p>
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
            {!user ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-brand-primary/5 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-primary">
                  <Lock className="h-8 w-8" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-brand-primary mb-2">
                  Authentication Required
                </h3>
                <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8">
                  To protect your privacy and ensure proper legal logging, you must sign in or register to submit a consultation request.
                </p>
                <Button
                  onClick={() => router.push("/auth")}
                  className="bg-brand-primary hover:bg-brand-accent text-white px-8 h-12 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-2 mx-auto"
                >
                  Log In / Create Account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            ) : success ? (
              <div className="text-center py-6 animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 shadow-inner">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-brand-primary mb-3">
                  Request Lodged Successfully!
                </h3>
                <p className="text-gray-600 text-sm max-w-sm mx-auto mb-8">
                  Thank you, <strong className="text-brand-primary">{user.name}</strong>. Your consultation details have been added to your case file. A senior legal advocate has been assigned to verify your details.
                </p>
                <Button 
                  onClick={() => router.push(user.role === "admin" ? "/admin" : "/dashboard")}
                  className="bg-brand-primary hover:bg-brand-accent text-white px-8 h-12 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Go to Case Dashboard
                </Button>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-2xl font-bold text-brand-primary mb-2">Book Consultation</h3>
                <p className="text-gray-500 text-sm mb-6">
                  Fill in your debt details. Our senior advocates will review them.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="name">Client Name</Label>
                      <Input 
                        id="name" 
                        value={user.name}
                        disabled
                        className="bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed" 
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Contact Phone</Label>
                      <Input 
                        id="phone" 
                        value={user.phone}
                        disabled
                        className="bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed" 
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
                        <SelectItem value="credit">Credit Card Debt</SelectItem>
                        <SelectItem value="both">Both Personal Loan & Credit Card</SelectItem>
                        <SelectItem value="other">Other Unsecured Debt</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label htmlFor="amount">Outstanding Amount</Label>
                      <Select value={outstandingAmount} onValueChange={(val) => setOutstandingAmount(val || "")}>
                        <SelectTrigger className="bg-gray-50 border-gray-200 focus:ring-brand-primary">
                          <SelectValue placeholder="Select outstanding amount" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under_1">Under ₹1 Lakh</SelectItem>
                          <SelectItem value="1_to_5">₹1–5 Lakhs</SelectItem>
                          <SelectItem value="5_to_10">₹5–10 Lakhs</SelectItem>
                          <SelectItem value="above_10">Above ₹10 Lakhs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="creditors">Number of Creditors</Label>
                      <Input 
                        id="creditors" 
                        type="number"
                        min="1"
                        placeholder="3" 
                        required
                        value={creditors}
                        onChange={(e) => setCreditors(e.target.value)}
                        className="bg-gray-50 border-gray-200 focus-visible:ring-brand-primary" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Brief Situation Summary (Optional)</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Mention banks calling you, recovery harassment details..." 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-gray-50 border-gray-200 min-h-[80px] focus-visible:ring-brand-primary"
                    />
                  </div>
                  
                  <p className="text-[10px] text-gray-400 text-center">
                    Your details are 100% legally shielded and confidential.
                  </p>
                  
                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-brand-primary hover:bg-brand-accent text-white h-12 text-base font-semibold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? "Lodging consultation details..." : "Submit Consultation Details"}
                  </Button>
                </form>
              </>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
}
