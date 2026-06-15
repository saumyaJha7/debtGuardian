import { PhoneOff, CreditCard, AlertCircle, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const painPoints = [
  {
    icon: PhoneOff,
    title: "Recovery Agent Calls",
    description: "Receiving constant calls and threats from recovery agents.",
  },
  {
    icon: CreditCard,
    title: "Credit Card Trap",
    description: "Paying minimum dues but the debt never seems to reduce.",
  },
  {
    icon: AlertCircle,
    title: "Loan Default Stress",
    description: "Worried about legal notices and future consequences.",
  },
  {
    icon: HelpCircle,
    title: "Confused About Rights",
    description: "Unsure of what banks and agencies can legally do.",
  },
];

export function PainPoints() {
  return (
    <section className="py-20 bg-white" id="pain-points">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-primary mb-4">
            Does This Sound Like You?
          </h2>
          <p className="text-gray-600">
            You are not alone. Thousands face these challenges every day, and there are legal protections designed to help you navigate them safely.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {painPoints.map((point, idx) => (
            <Card key={idx} className="border-0 shadow-sm bg-brand-bg-muted/50 hover:bg-brand-bg-muted transition-colors duration-300">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-brand-accent mb-6 shadow-sm">
                  <point.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-primary mb-3">
                  {point.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {point.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
