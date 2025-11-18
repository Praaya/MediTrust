import { Button } from "@/components/ui/button";
import { Shield, Lock, CheckCircle2, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center gap-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Medical Technology</span>
            </div>

            <div className="flex flex-col gap-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-br from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent" data-testid="text-hero-headline">
                Transform Prescriptions into Safe Digital Intelligence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-hero-subtitle">
                Eliminate medication errors with AI-powered prescription digitization and LASA safety validation trusted by healthcare professionals worldwide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button
                size="lg"
                className="text-base px-8 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/25"
                onClick={() => console.log("Try It Now clicked")}
                data-testid="button-try-now"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 border-2"
                onClick={() => console.log("Book a Demo clicked")}
                data-testid="button-book-demo"
              >
                Schedule Demo
              </Button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 pt-4">
              <div className="flex items-center gap-2" data-testid="badge-hipaa">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2" data-testid="badge-encryption">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Lock className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">256-bit Encryption</span>
              </div>
              <div className="flex items-center gap-2" data-testid="badge-accuracy">
                <div className="p-2 rounded-lg bg-secondary/10">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                </div>
                <span className="text-sm font-medium text-foreground">99.8% Accuracy</span>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">10M+</div>
                <div className="mt-1">Prescriptions Processed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">500+</div>
                <div className="mt-1">Healthcare Facilities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">99.8%</div>
                <div className="mt-1">Error Reduction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
