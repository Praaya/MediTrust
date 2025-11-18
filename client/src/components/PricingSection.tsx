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
    <section id="pricing" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/50 to-background" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col gap-16">
          <div className="text-center flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent" data-testid="text-pricing-title">
              Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-pricing-subtitle">
              Flexible plans designed to scale with your practice. All plans include HIPAA compliance and enterprise-grade security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col border-2 bg-gradient-to-br ${plan.gradient} backdrop-blur-sm transition-all duration-300 ${
                  plan.highlighted ? "border-primary shadow-2xl shadow-primary/20 scale-105 relative" : "hover-elevate"
                }`}
                data-testid={plan.testId}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <CardHeader className="pb-8">
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col gap-8">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/80 bg-clip-text text-transparent">{plan.price}</span>
                      {plan.period !== "tailored pricing" && <span className="text-muted-foreground text-lg">/{plan.period.split(" ")[1]}</span>}
                    </div>
                    {plan.period === "tailored pricing" && (
                      <p className="text-sm text-muted-foreground mt-1">{plan.period}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3.5">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <div className="mt-0.5 p-1 rounded-full bg-secondary/20">
                          <Check className="h-4 w-4 text-secondary" />
                        </div>
                        <span className="text-sm text-foreground leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="pt-4">
                  <Button
                    className={`w-full text-base py-6 ${
                      plan.highlighted 
                        ? "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-lg" 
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

          <div className="text-center pt-8">
            <p className="text-muted-foreground">
              All plans include 14-day free trial • No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
