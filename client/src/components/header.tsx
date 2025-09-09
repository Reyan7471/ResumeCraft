import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();
  
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl font-bold text-primary cursor-pointer" data-testid="logo-livecareer">
                LiveCareer
              </h1>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a 
              href="#templates" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-templates"
            >
              Templates
            </a>
            <a 
              href="#testimonials" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-reviews"
            >
              Reviews
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-pricing"
            >
              Pricing
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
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
