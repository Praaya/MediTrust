import { Card, CardContent } from "@/components/ui/card";
import { FileText, ShieldCheck, Server, Cpu } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: FileText,
      title: "Digital Rx Conversion",
      description:
        "Advanced OCR technology extracts and converts handwritten prescriptions into structured digital medical data with 99.8% accuracy in milliseconds.",
      testId: "card-feature-digital-rx",
    },
    {
      icon: ShieldCheck,
      title: "LASA Medication Safety",
      description:
        "Intelligent algorithms detect look-alike sound-alike drug names and flag potential dispensing errors before they reach patients.",
      testId: "card-feature-lasa",
    },
    {
      icon: Server,
      title: "EHR/EMR Integration",
      description:
        "Seamlessly integrates with Epic, Cerner, Allscripts, and other major healthcare systems through secure FHIR-compliant APIs.",
      testId: "card-feature-ehr",
    },
    {
      icon: Cpu,
      title: "AI-Powered Validation",
      description:
        "Machine learning models trained on millions of prescriptions ensure safe drug interpretation, dosage accuracy, and compliance verification.",
      testId: "card-feature-ai",
    },
  ];

  return (
    <section id="features" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-20">
          <div className="text-center flex flex-col gap-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-features-title">
              Features
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-features-subtitle">
              Advanced technology designed to enhance medication safety and streamline healthcare workflows
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="hover-elevate transition-all duration-300 border bg-white shadow-sm"
                  data-testid={feature.testId}
                >
                  <CardContent className="p-10 flex flex-col gap-6">
                    <div className="p-4 bg-primary/10 rounded-xl w-fit">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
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
