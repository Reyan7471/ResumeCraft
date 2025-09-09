import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import type { Template } from "@shared/schema";

const TEMPLATES_PER_PAGE = 12;

export default function TemplatesSection() {
  const [currentPage, setCurrentPage] = useState(1);

  const { data: templates, isLoading } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  if (isLoading) {
    return (
      <section id="templates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="h-8 bg-gray-200 rounded w-96 mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-64 mx-auto animate-pulse"></div>
          </div>
        </div>
      </section>
    );
  }

  const duplicatedTemplates = templates ? [...templates, ...templates, ...templates, ...templates] : [];
  const totalPages = Math.ceil(duplicatedTemplates.length / TEMPLATES_PER_PAGE);
  const startIndex = (currentPage - 1) * TEMPLATES_PER_PAGE;
  const currentTemplates = duplicatedTemplates.slice(startIndex, startIndex + TEMPLATES_PER_PAGE);

  const getGradientClass = (template: Template) => {
    if (template.gradient) {
      return template.gradient.replace(/from-(\w+)-(\d+)/, 'gradient-$1').replace(/to-(\w+)-(\d+)/, '');
    }
    return 'gradient-blue';
  };

  return (
    <section id="templates" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Templates to win recruiters over
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We'll help you choose the right layout for your CV from over 40 available templates. 
            Each is instantly ready to use and requires no design skills.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 mb-12">
          {currentTemplates.map((template, index) => (
            <Link key={`${template.id}-${index}`} href={`/cv-builder/${template.id}`}>
              <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group template-card" data-testid={`template-card-${index}`}>
                <div className="aspect-[3/4] bg-gray-100 rounded-t-lg relative overflow-hidden">
                  <div className={`absolute inset-0 p-2 text-xs ${getGradientClass(template)}`}>
                    <div className={`h-1 w-full mb-1 rounded ${template.color}`}></div>
                    <div className="bg-gray-300 h-0.5 w-3/4 mb-1 rounded"></div>
                    <div className="bg-gray-300 h-0.5 w-1/2 mb-2 rounded"></div>
                    <div className="bg-gray-200 h-0.5 w-full mb-0.5 rounded"></div>
                    <div className="bg-gray-200 h-0.5 w-5/6 mb-0.5 rounded"></div>
                    <div className="bg-gray-200 h-0.5 w-4/6 rounded"></div>
                  </div>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                    <span className="bg-primary text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      Choose template
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2">
          {Array.from({ length: Math.min(totalPages, 8) }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              className="w-8 h-8 p-0"
              onClick={() => setCurrentPage(page)}
              data-testid={`pagination-${page}`}
            >
              {page}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
