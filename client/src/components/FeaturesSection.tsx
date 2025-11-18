import { Card, CardContent } from "@/components/ui/card";
import { FileText, ShieldCheck, Server, Cpu } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: FileText,
      title: "Digital Rx Conversion",
      description:
        "Advanced OCR technology extracts and converts handwritten prescriptions into structured digital medical data with 99.8% accuracy in milliseconds.",
      gradient: "from-primary/10 to-primary/5",
      iconGradient: "from-primary to-primary/80",
      testId: "card-feature-digital-rx",
    },
    {
      icon: ShieldCheck,
      title: "LASA Medication Safety",
      description:
        "Intelligent algorithms detect look-alike sound-alike drug names and flag potential dispensing errors before they reach patients.",
      gradient: "from-accent/10 to-accent/5",
      iconGradient: "from-accent to-accent/80",
      testId: "card-feature-lasa",
    },
    {
      icon: Server,
      title: "EHR/EMR Integration",
      description:
        "Seamlessly integrates with Epic, Cerner, Allscripts, and other major healthcare systems through secure FHIR-compliant APIs.",
      gradient: "from-secondary/10 to-secondary/5",
      iconGradient: "from-secondary to-secondary/80",
      testId: "card-feature-ehr",
    },
    {
      icon: Cpu,
      title: "AI-Powered Validation",
      description:
        "Machine learning models trained on millions of prescriptions ensure safe drug interpretation, dosage accuracy, and compliance verification.",
      gradient: "from-primary/10 to-secondary/5",
      iconGradient: "from-primary to-secondary",
      testId: "card-feature-ai",
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-background" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col gap-16">
          <div className="text-center flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent" data-testid="text-features-title">
              Enterprise-Grade Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-features-subtitle">
              Advanced technology designed to enhance medication safety and streamline healthcare workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className={`hover-elevate transition-all duration-300 border-2 bg-gradient-to-br ${feature.gradient} backdrop-blur-sm`}
                  data-testid={feature.testId}
                >
                  <CardContent className="p-8 flex flex-col gap-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-4 bg-gradient-to-br ${feature.iconGradient} rounded-xl shadow-lg`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
