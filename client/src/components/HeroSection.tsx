import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, CheckCircle2 } from "lucide-react";
import heroImage from "@assets/generated_images/Doctor_with_digital_prescription_tablet_c5073ccd.png";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[85vh] flex items-center py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground" data-testid="text-hero-headline">
                Transform Handwritten Prescriptions into Safe Digital Intelligence
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground" data-testid="text-hero-subtitle">
                Powerful AI to eliminate errors, enhance LASA safety, and improve medical workflow.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="text-base"
                onClick={() => console.log("Try It Now clicked")}
                data-testid="button-try-now"
              >
                Try It Now
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base"
                onClick={() => console.log("Book a Demo clicked")}
                data-testid="button-book-demo"
              >
                Book a Demo
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2" data-testid="badge-hipaa">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2" data-testid="badge-encryption">
                <Lock className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">256-bit Encryption</span>
              </div>
              <div className="flex items-center gap-2" data-testid="badge-accuracy">
                <CheckCircle2 className="h-5 w-5 text-secondary" />
                <span className="text-sm font-medium text-muted-foreground">99% Accuracy</span>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <img
              src={heroImage}
              alt="Medical professional reviewing digital prescription"
              className="w-full h-auto rounded-xl shadow-xl"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
