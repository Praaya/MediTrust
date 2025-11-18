import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F7FAFC] to-[#F0F7F9]" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary/8 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-secondary/6 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10 py-24 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col items-center text-center gap-10">
            
            <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/20 bg-primary/5 rounded-full">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary">AI-Powered Healthcare Innovation</span>
              </div>
            </Badge>

            <div className="flex flex-col gap-8 max-w-4xl">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.1] tracking-tight" data-testid="text-hero-headline">
                <span className="text-foreground">
                  Transform Prescriptions
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Into Digital Safety
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto" data-testid="text-hero-subtitle">
                Enterprise-grade AI that converts handwritten prescriptions into accurate digital records while preventing medication errors through advanced LASA safety validation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4">
              <Button
                size="lg"
                className="text-base px-10 py-7 rounded-full bg-primary hover:opacity-90 shadow-lg shadow-primary/20 transition-all"
                onClick={() => console.log("Try It Now clicked")}
                data-testid="button-try-now"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-10 py-7 rounded-full border-2 bg-white hover:bg-muted/50 group"
                onClick={() => console.log("Book a Demo clicked")}
                data-testid="button-book-demo"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                <span>Watch Demo</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
