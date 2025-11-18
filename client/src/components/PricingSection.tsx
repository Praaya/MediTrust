import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Basic",
      description: "Perfect for solo practitioners",
      price: "$99",
      period: "per month",
      features: [
        "Up to 500 prescriptions/month",
        "Digital Rx conversion",
        "LASA safety checks",
        "Mobile app access",
        "Email support",
      ],
      cta: "Start Free Trial",
      highlighted: false,
      testId: "card-pricing-basic",
    },
    {
      name: "Business",
      description: "For clinics and pharmacies",
      price: "$299",
      period: "per month",
      features: [
        "Up to 5,000 prescriptions/month",
        "All Basic features",
        "EHR/EMR integration",
        "Priority support",
        "Team collaboration tools",
        "Advanced analytics",
      ],
      cta: "Get Started",
      highlighted: true,
      testId: "card-pricing-business",
    },
    {
      name: "Enterprise",
      description: "For hospitals & health networks",
      price: "Custom",
      period: "tailored pricing",
      features: [
        "Unlimited prescriptions",
        "All Business features",
        "Dedicated account manager",
        "24/7 phone support",
        "Custom integrations",
        "SLA guarantees",
        "On-premise deployment option",
      ],
      cta: "Contact Sales",
      highlighted: false,
      testId: "card-pricing-enterprise",
    },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground" data-testid="text-pricing-title">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-pricing-subtitle">
              Choose the plan that fits your practice. All plans include core safety features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`flex flex-col ${plan.highlighted ? "border-primary shadow-lg scale-105" : ""}`}
                data-testid={plan.testId}
              >
                <CardHeader>
                  {plan.highlighted && (
                    <div className="mb-2">
                      <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                        MOST POPULAR
                      </span>
                    </div>
                  )}
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col gap-6">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      {plan.period !== "tailored pricing" && <span className="text-muted-foreground">/{plan.period.split(" ")[1]}</span>}
                    </div>
                    {plan.period === "tailored pricing" && (
                      <p className="text-sm text-muted-foreground">{plan.period}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full"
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
        </div>
      </div>
    </section>
  );
}
