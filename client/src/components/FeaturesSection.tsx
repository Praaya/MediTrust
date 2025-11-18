import { Card, CardContent } from "@/components/ui/card";
import { FileText, ShieldCheck, Server, Cpu } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: FileText,
      title: "Digital Rx Conversion",
      description:
        "Extracts and converts handwritten prescriptions into digital medical data with high precision and speed.",
      testId: "card-feature-digital-rx",
    },
    {
      icon: ShieldCheck,
      title: "LASA Medication Safety",
      description:
        "Detects look-alike sound-alike drug names to prevent dispensing errors and ensure patient safety.",
      testId: "card-feature-lasa",
    },
    {
      icon: Server,
      title: "EHR/EMR Integration",
      description:
        "Seamlessly works with major hospital and pharmacy management systems for unified healthcare data.",
      testId: "card-feature-ehr",
    },
    {
      icon: Cpu,
      title: "AI-Powered Validation",
      description:
        "Ensures safe and verified drug interpretation and dosage reading through advanced machine learning.",
      testId: "card-feature-ai",
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-features-title">
              Key Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-features-subtitle">
              Advanced technology designed to enhance medication safety and streamline healthcare workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="hover-elevate transition-all duration-300"
                  data-testid={feature.testId}
                >
                  <CardContent className="p-8 flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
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
