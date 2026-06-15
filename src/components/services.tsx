import { Handshake, FileText, PhoneOff, CreditCard, Building2, TrendingUp, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const services = [
  {
    icon: Handshake,
    title: "Debt Negotiation",
    description: "Professional representation to negotiate sustainable repayment terms with creditors.",
  },
  {
    icon: FileText,
    title: "One-Time Settlement (OTS)",
    description: "Strategic legal guidance to settle your loans for a fraction of the outstanding amount.",
  },
  {
    icon: PhoneOff,
    title: "Harassment Protection",
    description: "Legal intervention to stop abusive calls, threats, and illegal recovery practices.",
  },
  {
    icon: CreditCard,
    title: "Credit Card Debt Relief",
    description: "Customized legal solutions specifically targeting overwhelming credit card dues.",
  },
  {
    icon: Building2,
    title: "Insolvency Guidance",
    description: "Expert advice on formal insolvency proceedings when debts become entirely unmanageable.",
  },
  {
    icon: TrendingUp,
    title: "Credit Score Recovery",
    description: "Post-settlement legal strategies to help clean up your credit report and rebuild your score.",
  },
];

export function Services() {
  return (
    <section className="py-20 bg-brand-bg-muted" id="services">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-primary mb-4">
              Our Legal Services
            </h2>
            <p className="text-gray-600">
              Comprehensive debt resolution strategies designed to protect your rights, dignity, and financial future.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Card key={idx} className="group border-0 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden bg-white">
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-xl bg-brand-bg-muted flex items-center justify-center text-brand-primary mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="font-heading text-xl text-brand-primary">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link href="#contact" className="inline-flex items-center text-sm font-semibold text-brand-accent group-hover:text-brand-primary transition-colors">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
