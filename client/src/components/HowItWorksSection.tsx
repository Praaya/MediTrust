import { Upload, Brain, ShieldCheck, FileCheck } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      icon: Upload,
      title: "Upload",
      description: "Upload prescriptions via mobile app, desktop scanner, or integrated EHR camera system.",
    },
    {
      number: 2,
      icon: Brain,
      title: "Analyze",
      description: "Deep learning algorithms process handwriting, extracting medication names, dosages, and instructions.",
    },
    {
      number: 3,
      icon: ShieldCheck,
      title: "Validate",
      description: "Multi-layer safety checks detect LASA medications, drug interactions, and dosage anomalies.",
    },
    {
      number: 4,
      icon: FileCheck,
      title: "Deliver",
      description: "Encrypted prescription data flows seamlessly to your pharmacy management system.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-gradient-to-b from-[#F7FAFC] to-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-20">
          <div className="text-center flex flex-col gap-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-how-title">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-how-subtitle">
              Simple, secure, and efficient prescription digitization in four steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col gap-6 items-center text-center relative"
                  data-testid={`step-${step.number}`}
                >
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-14 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
                  )}
                  
                  <div className="relative z-10 flex items-center justify-center w-28 h-28 rounded-2xl bg-white border-2 border-primary/10 shadow-sm">
                    <Icon className="h-12 w-12 text-primary" strokeWidth={1.5} />
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm font-bold text-primary">Step {step.number}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
