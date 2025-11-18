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
    <section className="py-24 md:py-32 bg-gradient-to-b from-[#F7FAFC] to-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-20">
          <div className="text-center flex flex-col gap-6 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-testimonials-title">
              Trusted by Healthcare Leaders
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-testimonials-subtitle">
              Join thousands of medical professionals transforming prescription safety and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="hover-elevate bg-white border shadow-sm" data-testid={testimonial.testId}>
                <CardContent className="p-10 flex flex-col gap-6">
                  <p className="text-muted-foreground leading-relaxed italic">"{testimonial.quote}"</p>

                  <div className="flex items-center gap-4 pt-4 border-t">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">{testimonial.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="pt-8">
            <p className="text-center text-sm text-muted-foreground mb-8 font-medium">Trusted by leading healthcare organizations</p>
            <div className="flex flex-wrap justify-center items-center gap-12">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="px-4 py-2 text-muted-foreground font-semibold text-sm hover:text-primary transition-colors"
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
