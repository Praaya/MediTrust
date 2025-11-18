import { Upload, Brain, ShieldCheck, FileCheck } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      icon: Upload,
      title: "Capture",
      description: "Upload prescriptions via mobile app, desktop scanner, or integrated EHR camera system in seconds.",
      gradient: "from-primary to-primary/80",
    },
    {
      number: 2,
      icon: Brain,
      title: "Analyze",
      description: "Deep learning algorithms process handwriting, extracting medication names, dosages, and complex instructions with medical context awareness.",
      gradient: "from-primary/80 to-secondary",
    },
    {
      number: 3,
      icon: ShieldCheck,
      title: "Validate",
      description: "Multi-layer safety checks detect LASA medications, drug interactions, dosage anomalies, and compliance issues in real-time.",
      gradient: "from-secondary to-accent",
    },
    {
      number: 4,
      icon: FileCheck,
      title: "Deliver",
      description: "Encrypted prescription data flows seamlessly to your pharmacy management system or patient health record with full audit trail.",
      gradient: "from-accent to-accent/80",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col gap-16">
          <div className="text-center flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent" data-testid="text-how-title">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-how-subtitle">
              Enterprise-grade prescription digitization workflow designed for maximum safety and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col gap-6 items-start relative group"
                  data-testid={`step-${step.number}`}
                >
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-[calc(100%_-_1rem)] w-[calc(100%_-_2rem)] h-0.5 bg-gradient-to-r from-border to-transparent" />
                  )}
                  
                  <div className={`relative w-full p-6 rounded-xl bg-gradient-to-br ${step.gradient} shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm">
                        <span className="text-2xl font-bold text-white">{step.number}</span>
                      </div>
                      <Icon className="h-8 w-8 text-white/90" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-white/90 leading-relaxed">{step.description}</p>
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
