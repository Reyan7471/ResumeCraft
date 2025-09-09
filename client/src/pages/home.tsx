import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import TemplatesSection from "@/components/templates-section";
import TestimonialsSection from "@/components/testimonials-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        
        <TemplatesSection />
        
        {/* Statistics Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-violet-600 to-primary text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
              86% of users rate their LiveCareer experience positively*
            </h2>
            <p className="text-xl opacity-95 font-medium">*Based on a survey of 20,000 users.</p>
          </div>
        </section>

        {/* Featured Template Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="enhanced-card rounded-2xl shadow-xl p-10 text-center">
              <div className="mb-8">
                <div className="w-36 h-44 gradient-blue border rounded-xl mx-auto relative shadow-lg">
                  <div className="absolute inset-0 p-3 text-xs">
                    <div className="bg-primary h-1.5 w-full mb-2 rounded"></div>
                    <div className="bg-gray-300 h-0.5 w-3/4 mb-1 rounded"></div>
                    <div className="bg-gray-300 h-0.5 w-1/2 mb-3 rounded"></div>
                    <div className="bg-gray-200 h-0.5 w-full mb-0.5 rounded"></div>
                    <div className="bg-gray-200 h-0.5 w-5/6 mb-0.5 rounded"></div>
                    <div className="bg-gray-200 h-0.5 w-4/6 rounded"></div>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">
                A jobseeker in your area has just selected this CV template
              </h3>
              <button 
                className="btn-primary px-8 py-4 rounded-xl font-semibold text-lg"
                data-testid="button-select-template"
                onClick={() => window.location.href = '/cv-builder'}
              >
                Select your own
              </button>
            </div>
          </div>
        </section>

        {/* Expert Review CTA */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Want expert opinion?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Create a CV and get a comprehensive review with personalised suggestions.
            </p>
            <button 
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-get-started"
              onClick={() => window.location.href = '/cv-builder'}
            >
              Let's get started
            </button>
          </div>
        </section>

        {/* Trust Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Trusted by recruiters and job-seekers around the world.
            </h2>
            <p className="text-lg text-muted-foreground mb-12">
              LiveCareer customers got the job on average 48 days faster.*
            </p>
            <p className="text-sm text-muted-foreground">*based on a survey of 258 LiveCareer users</p>
          </div>
        </section>

        <TestimonialsSection />

        {/* Company Logos Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-center text-lg font-semibold text-foreground mb-8">Our customers were hired by*:</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-70">
              {[
                { name: "Microsoft", icon: "🚀" },
                { name: "Google", icon: "🌟" },
                { name: "Amazon", icon: "📦" },
                { name: "Apple", icon: "🍎" },
                { name: "Meta", icon: "📱" },
                { name: "Netflix", icon: "🎬" },
                { name: "Tesla", icon: "⚡" },
                { name: "IBM", icon: "💼" },
                { name: "Intel", icon: "🔬" },
                { name: "Adobe", icon: "🎨" },
                { name: "Uber", icon: "🚗" },
                { name: "Spotify", icon: "🎵" }
              ].map((company) => (
                <div 
                  key={company.name}
                  className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
                  data-testid={`company-logo-${company.name.toLowerCase()}`}
                >
                  <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                    {company.icon}
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">
                    {company.name}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-8">*LiveCareer is not affiliated to these companies</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
