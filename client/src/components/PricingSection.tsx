import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Professional",
      description: "For individual practitioners",
      price: "$149",
      period: "per month",
      features: [
        "1,000 prescriptions/month",
        "AI-powered OCR conversion",
        "LASA safety validation",
        "Mobile & desktop apps",
        "Basic EHR integration",
        "Email support (24h response)",
        "Audit trail & reporting",
      ],
      cta: "Start 14-Day Trial",
      highlighted: false,
      gradient: "from-primary/5 to-primary/10",
      testId: "card-pricing-basic",
    },
    {
      name: "Business",
      description: "For clinics and pharmacies",
      price: "$449",
      period: "per month",
      features: [
        "10,000 prescriptions/month",
        "Everything in Professional",
        "Multi-user team access",
        "Advanced EHR/EMR integration",
        "Priority support (4h response)",
        "Custom workflow automation",
        "Advanced analytics dashboard",
        "API access",
      ],
      cta: "Start Free Trial",
      highlighted: true,
      gradient: "from-primary/10 to-secondary/10",
      testId: "card-pricing-business",
    },
    {
      name: "Enterprise",
      description: "For hospital networks",
      price: "Custom",
      period: "tailored pricing",
      features: [
        "Unlimited prescriptions",
        "Everything in Business",
        "Dedicated success manager",
        "24/7 phone & chat support",
        "Custom integrations & APIs",
        "SLA with 99.9% uptime",
        "On-premise deployment options",
        "White-label solutions",
        "Advanced security & compliance",
      ],
      cta: "Schedule Consultation",
      highlighted: false,
      gradient: "from-secondary/5 to-accent/10",
      testId: "card-pricing-enterprise",
    },
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-20">
          <div className="text-center flex flex-col gap-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-pricing-title">
              Pricing
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-pricing-subtitle">
              Flexible plans designed to scale with your practice. All plans include HIPAA compliance and enterprise-grade security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col bg-white transition-all duration-300 ${
                  plan.highlighted ? "border-2 border-primary shadow-xl relative scale-105" : "border hover-elevate shadow-sm"
                }`}
                data-testid={plan.testId}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <CardHeader className="pb-8 pt-10">
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col gap-8">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                      {plan.period !== "tailored pricing" && <span className="text-muted-foreground text-lg">/{plan.period.split(" ")[1]}</span>}
                    </div>
                    {plan.period === "tailored pricing" && (
                      <p className="text-sm text-muted-foreground mt-1">{plan.period}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3.5">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <div className="mt-0.5 p-1 rounded-full bg-primary/10">
                          <Check className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-sm text-foreground leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="pt-4">
                  <Button
                    size="lg"
                    className={`w-full text-base rounded-full ${
                      plan.highlighted 
                        ? "bg-primary hover:opacity-90 shadow-lg" 
                        : ""
                    }`}
                    variant={plan.highlighted ? "default" : "outline"}
                    onClick={() => console.log(`${plan.cta} clicked for ${plan.name}`)}
                    data-testid={`button-${plan.name.toLowerCase()}-cta`}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center pt-4">
            <p className="text-muted-foreground text-sm">
              All plans include 14-day free trial • No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
