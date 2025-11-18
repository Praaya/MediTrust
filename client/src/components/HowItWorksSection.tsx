import { Upload, Brain, ShieldCheck, FileCheck } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      icon: Upload,
      title: "Upload / Scan Prescription",
      description: "Upload handwritten prescriptions via mobile app, scanner, or direct photo capture.",
    },
    {
      number: 2,
      icon: Brain,
      title: "AI Reads Medication",
      description: "Our advanced AI analyzes handwriting and extracts medication names, dosages, and instructions.",
    },
    {
      number: 3,
      icon: ShieldCheck,
      title: "LASA Safety Validation",
      description: "System checks for look-alike sound-alike medications and flags potential safety concerns.",
    },
    {
      number: 4,
      icon: FileCheck,
      title: "Secure Digital Output",
      description: "Verified prescription data is securely transmitted to your pharmacy or EHR system.",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-how-title">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-how-subtitle">
              Simple, secure, and efficient prescription digitization in four steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col gap-4 items-center text-center relative"
                  data-testid={`step-${step.number}`}
                >
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-border" />
                  )}
                  
                  <div className="relative z-10 flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                    {step.number}
                  </div>

                  <div className="bg-primary/10 p-4 rounded-lg">
                    <Icon className="h-10 w-10 text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
