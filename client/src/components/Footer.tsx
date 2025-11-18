import { Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="border-t bg-white">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-6xl mx-auto">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Activity className="h-6 w-6 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-bold text-foreground">RxDigital</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered prescription digitization with advanced LASA safety validation for healthcare providers.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-foreground">Product</h3>
            <div className="flex flex-col gap-3">
              <a href="#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Pricing
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-foreground">Company</h3>
            <div className="flex flex-col gap-3">
              <a href="#about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-bold text-foreground">Legal</h3>
            <div className="flex flex-col gap-3">
              <a href="#privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#hipaa" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                HIPAA Compliance
              </a>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center max-w-6xl mx-auto">
          <p className="text-sm text-muted-foreground">
            © 2024 RxDigital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
