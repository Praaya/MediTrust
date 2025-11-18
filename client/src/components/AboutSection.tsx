import { Card } from "@/components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";

export default function AboutSection() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To eliminate prescription errors and save lives through cutting-edge AI technology that makes healthcare safer for everyone.",
    },
    {
      icon: Users,
      title: "Who We Serve",
      description: "Healthcare providers, pharmacies, and hospital networks committed to improving patient safety and operational efficiency.",
    },
    {
      icon: Award,
      title: "Our Commitment",
      description: "HIPAA-compliant, enterprise-grade security, and 99.9% uptime backed by our dedicated support team.",
    },
    {
      icon: TrendingUp,
      title: "Our Impact",
      description: "Over 10 million prescriptions processed, preventing thousands of potential medication errors across 500+ facilities.",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-20">
          <div className="text-center flex flex-col gap-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">About RxDigital</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're on a mission to make healthcare safer through AI-powered prescription digitization technology. Founded by healthcare professionals and AI experts, we understand the critical importance of medication safety.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="hover-elevate bg-white border shadow-sm">
                  <div className="p-10 flex flex-col gap-6">
                    <div className="p-4 bg-primary/10 rounded-xl w-fit">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="text-2xl font-bold text-foreground">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
