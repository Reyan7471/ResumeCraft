import { Link, useLocation } from "wouter";

export default function Header() {
  const [location] = useLocation();
  
  const handleNavClick = (sectionId: string) => {
    // If not on home page, navigate to home first
    if (location !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    // Smooth scroll to section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePricingClick = () => {
    alert('Pricing information:\n\n• Basic Plan: Free\n• Pro Plan: $9.99/month\n• Premium Plan: $19.99/month\n\nAll plans include unlimited CV downloads and premium templates!');
  };

  const handleHelpClick = () => {
    alert('Need help?\n\n• Email: support@livecareer.com\n• Phone: 1-800-RESUME\n• Live Chat: Available 24/7\n• FAQ: Check our knowledge base\n\nWe\'re here to help you create the perfect CV!');
  };
  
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
            <button 
              onClick={() => handleNavClick('templates')}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-templates"
            >
              Templates
            </button>
            <button 
              onClick={() => handleNavClick('testimonials')}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-reviews"
            >
              Reviews
            </button>
            <button 
              onClick={handlePricingClick}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-pricing"
            >
              Pricing
            </button>
            <button 
              onClick={handleHelpClick}
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
              data-testid="nav-help"
            >
              Help
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
