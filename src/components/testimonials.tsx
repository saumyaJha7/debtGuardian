import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "After months of recovery calls, Debt Guardian negotiated a settlement and helped me regain peace of mind. The harassment stopped within a week of them sending a legal notice.",
    author: "Rajesh K.",
    role: "Personal Loan Resolution"
  },
  {
    quote: "I was drowning in credit card minimum dues and didn't know my rights. Their lawyers guided me to a one-time settlement that was 40% of what the bank initially demanded.",
    author: "Sneha M.",
    role: "Credit Card Debt Relief"
  },
  {
    quote: "When the recovery agents showed up at my workplace, I was terrified. The team at Debt Guardian took over communication immediately. Highly professional and deeply empathetic.",
    author: "Amit P.",
    role: "Harassment Protection"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-primary mb-4">
            Success Stories
          </h2>
          <p className="text-gray-600">
            Real stories from individuals who took back control of their financial lives with our legal help.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <Card key={idx} className="bg-brand-bg-muted/30 border-0 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <Quote className="absolute top-6 right-6 h-12 w-12 text-brand-secondary/20" />
              <CardContent className="p-8">
                <div className="flex gap-1 text-brand-secondary mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed relative z-10 text-sm">
                  "{item.quote}"
                </p>
                <div>
                  <p className="font-bold text-brand-primary">{item.author}</p>
                  <p className="text-xs text-gray-500 font-medium">{item.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
