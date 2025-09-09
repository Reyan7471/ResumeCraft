import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="hero-gradient py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-8 font-serif leading-tight">
            The CV that gets the job
            <span className="bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent">
              … done
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Build a new CV or improve your existing one with step-by-step expert guidance and AI-powered recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <Link href="/cv-builder">
              <Button 
                size="lg" 
                className="btn-primary min-w-[220px] text-lg font-semibold py-4 px-8 rounded-xl"
                data-testid="button-create-cv"
              >
                Create your CV
              </Button>
            </Link>
            <Link href="/cv-builder">
              <Button 
                variant="outline" 
                size="lg" 
                className="min-w-[220px] text-lg font-semibold py-4 px-8 rounded-xl border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-300"
                data-testid="button-upgrade-cv"
              >
                Upgrade a CV
              </Button>
            </Link>
          </div>
          <div className="flex justify-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 font-medium">
              <Bot className="w-4 h-4 mr-2" />
              AI-powered
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-800 font-medium">
              ✨ Professional templates
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 font-medium">
              🚀 Instant download
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
