import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import doctorImage from "@assets/generated_images/Female_doctor_headshot_portrait_691f0aab.png";
import pharmacistImage from "@assets/generated_images/Male_pharmacist_headshot_portrait_fe54e284.png";
import surgeonImage from "@assets/generated_images/Male_surgeon_headshot_portrait_32800350.png";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Medical Officer",
      hospital: "Metropolitan General Hospital",
      image: doctorImage,
      quote:
        "RxDigital has transformed our prescription workflow. The LASA safety feature alone has prevented numerous potential medication errors.",
      rating: 5,
      testId: "testimonial-sarah",
    },
    {
      name: "James Richardson",
      role: "Lead Pharmacist",
      hospital: "CareFirst Pharmacy Network",
      image: pharmacistImage,
      quote:
        "The accuracy is remarkable. We've seen a 95% reduction in prescription clarification calls, saving hours every day.",
      rating: 5,
      testId: "testimonial-james",
    },
    {
      name: "Dr. Michael Chen",
      role: "Cardiac Surgeon",
      hospital: "St. Mary's Medical Center",
      image: surgeonImage,
      quote:
        "Integration with our EHR was seamless. This technology is essential for modern healthcare delivery and patient safety.",
      rating: 5,
      testId: "testimonial-michael",
    },
  ];

  const partners = [
    "Metro Health",
    "CareFirst",
    "St. Mary's",
    "Valley Medical",
    "Riverside",
    "Summit Care",
  ];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-muted/50" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col gap-16">
          <div className="text-center flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent" data-testid="text-testimonials-title">
              Trusted by Healthcare Leaders
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
              Join thousands of medical professionals transforming prescription safety and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="hover-elevate" data-testid={testimonial.testId}>
                <CardContent className="p-8 flex flex-col gap-6">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>

                  <p className="text-muted-foreground italic leading-relaxed">"{testimonial.quote}"</p>

                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.hospital}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="pt-8">
            <p className="text-center text-sm font-medium text-muted-foreground mb-8">
              TRUSTED PARTNERS
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="text-2xl font-bold text-muted-foreground/40 hover:text-muted-foreground transition-colors"
                  data-testid={`partner-${partner.toLowerCase().replace(" ", "-")}`}
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
