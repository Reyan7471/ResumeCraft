import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();
  
  return (
    <header className="bg-white/90 backdrop-blur-lg shadow-sm border-b border-border/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-violet-600 bg-clip-text text-transparent cursor-pointer font-serif" data-testid="logo-livecareer">
                LiveCareer
              </h1>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a 
              href="#templates" 
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-templates"
            >
              Templates
            </a>
            <a 
              href="#testimonials" 
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-reviews"
            >
              Reviews
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-pricing"
            >
              Pricing
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-help"
            >
              Help
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
