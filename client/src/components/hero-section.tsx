import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Bot } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            The CV that gets the job… done
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Build a new CV or improve your existing one with step-by-step expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/cv-builder">
              <Button 
                size="lg" 
                className="min-w-[200px] text-lg font-semibold"
                data-testid="button-create-cv"
              >
                Create your CV
              </Button>
            </Link>
            <Link href="/cv-builder">
              <Button 
                variant="outline" 
                size="lg" 
                className="min-w-[200px] text-lg font-semibold border-2 border-primary text-primary hover:bg-primary/5"
                data-testid="button-upgrade-cv"
              >
                Upgrade a CV
              </Button>
            </Link>
          </div>
          <div className="mt-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              <Bot className="w-4 h-4 mr-1" />
              AI-powered
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
