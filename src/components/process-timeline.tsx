import { PhoneCall, FileSearch, Lightbulb, UserCheck, CheckCircle, Sunrise } from "lucide-react";

const steps = [
  {
    icon: PhoneCall,
    title: "Free Consultation",
    description: "Discuss your situation confidentially with our legal experts."
  },
  {
    icon: FileSearch,
    title: "Document Review",
    description: "We analyze your loan agreements and recovery notices."
  },
  {
    icon: Lightbulb,
    title: "Legal Strategy",
    description: "We formulate a customized legal approach for your specific debt."
  },
  {
    icon: UserCheck,
    title: "We Negotiate",
    description: "Our lawyers engage directly with the banks on your behalf."
  },
  {
    icon: CheckCircle,
    title: "Settlement / Resolution",
    description: "Reach a formal, legally binding resolution with creditors."
  },
  {
    icon: Sunrise,
    title: "Fresh Start",
    description: "Walk away with peace of mind and steps to rebuild credit."
  }
];

export function ProcessTimeline() {
  return (
    <section className="py-20 bg-brand-bg-muted" id="process">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-primary mb-4">
            How It Works
          </h2>
          <p className="text-gray-600">
            A clear, transparent legal process designed to take the burden off your shoulders.
            <br />
            <strong className="text-brand-accent mt-2 block">You don't have to do this alone.</strong>
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
          
          <div className="space-y-12">
            {steps.map((step, idx) => (
              <div key={idx} className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Desktop Empty Half */}
                <div className="hidden md:block w-1/2"></div>
                
                {/* Center Node */}
                <div className="absolute left-4 md:left-1/2 w-10 h-10 rounded-full bg-white border-4 border-brand-primary flex items-center justify-center transform md:-translate-x-1/2 z-10 shadow-md">
                  <span className="text-sm font-bold text-brand-primary">{idx + 1}</span>
                </div>
                
                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-12 text-left md:text-right' : 'md:pl-12 text-left'}`}>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <div className={`flex items-center gap-4 mb-3 ${idx % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <div className={`w-10 h-10 rounded-lg bg-brand-bg-muted flex items-center justify-center text-brand-primary ${idx % 2 === 0 ? 'md:order-2' : ''}`}>
                        <step.icon className="h-5 w-5" />
                      </div>
                      <h3 className={`font-heading text-xl font-bold text-brand-primary ${idx % 2 === 0 ? 'md:order-1' : ''}`}>
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
