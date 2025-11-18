import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, CheckCircle2, ArrowRight, Play } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-background to-secondary/[0.03]" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 py-32 md:py-40">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center gap-12">
            
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/30 bg-primary/5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary">AI-Powered Healthcare Innovation</span>
              </div>
            </Badge>

            <div className="flex flex-col gap-8 max-w-4xl">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight" data-testid="text-hero-headline">
                <span className="bg-gradient-to-br from-foreground via-foreground to-foreground/60 bg-clip-text text-transparent">
                  Transform Prescriptions
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Into Digital Safety
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-light" data-testid="text-hero-subtitle">
                Enterprise-grade AI that converts handwritten prescriptions into accurate digital records while preventing medication errors through advanced LASA safety validation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4">
              <Button
                size="lg"
                className="text-base px-10 py-7 bg-gradient-to-r from-primary via-primary to-secondary hover:opacity-90 shadow-xl shadow-primary/30 transition-all group"
                onClick={() => console.log("Try It Now clicked")}
                data-testid="button-try-now"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-10 py-7 border-2 hover:bg-muted/50 group"
                onClick={() => console.log("Book a Demo clicked")}
                data-testid="button-book-demo"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                <span>Watch Demo</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl pt-8">
              <Card className="p-6 hover-elevate transition-all border bg-card/50 backdrop-blur-sm" data-testid="badge-hipaa">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">HIPAA Compliant</p>
                    <p className="text-xs text-muted-foreground mt-1">Full regulatory compliance</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate transition-all border bg-card/50 backdrop-blur-sm" data-testid="badge-encryption">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-secondary to-secondary/80 shadow-lg">
                    <Lock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Bank-Level Security</p>
                    <p className="text-xs text-muted-foreground mt-1">256-bit encryption</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover-elevate transition-all border bg-card/50 backdrop-blur-sm" data-testid="badge-accuracy">
                <div className="flex flex-col items-center gap-3 text-center">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-accent to-accent/80 shadow-lg">
                    <CheckCircle2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">99.8% Accurate</p>
                    <p className="text-xs text-muted-foreground mt-1">Medical-grade precision</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-12 pt-12 border-t w-full max-w-4xl">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-2">10M+</div>
                <p className="text-sm text-muted-foreground font-medium">Prescriptions Digitized</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-2">500+</div>
                <p className="text-sm text-muted-foreground font-medium">Healthcare Facilities</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-2">99.8%</div>
                <p className="text-sm text-muted-foreground font-medium">Error Reduction Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
