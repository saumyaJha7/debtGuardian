import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function Contact() {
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

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <h3 className="font-heading text-2xl font-bold text-brand-primary mb-6">Request Free Consultation</h3>
            
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" className="bg-gray-50 border-gray-200" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="bg-gray-50 border-gray-200" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="debtType">Type of Debt</Label>
                <Select>
                  <SelectTrigger className="bg-gray-50 border-gray-200">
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
                <Select>
                  <SelectTrigger className="bg-gray-50 border-gray-200">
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
                  className="bg-gray-50 border-gray-200 min-h-[100px]"
                />
              </div>
              
              <p className="text-xs text-gray-500 text-center">
                Your information is 100% confidential and protected by attorney-client privilege.
              </p>
              
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-accent text-white h-12 text-base rounded-xl transition-all shadow-md">
                Book Free Consultation
              </Button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
