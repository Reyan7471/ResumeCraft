import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import type { Testimonial } from "@shared/schema";

export default function TestimonialsSection() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  if (isLoading) {
    return (
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 9 }).map((_, i) => (
              <Card key={i} className="enhanced-card">
                <CardContent className="p-6">
                  <div className="h-4 pulse-purple rounded w-24 mb-4"></div>
                  <div className="h-6 pulse-purple rounded mb-2"></div>
                  <div className="space-y-2 mb-4">
                    <div className="h-4 pulse-purple rounded"></div>
                    <div className="h-4 pulse-purple rounded w-3/4"></div>
                  </div>
                  <div className="h-4 pulse-purple rounded w-20"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial) => (
            <Card key={testimonial.id} className="testimonial-card enhanced-card shadow-lg hover:shadow-xl" data-testid={`testimonial-${testimonial.id}`}>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-amber-400 mr-2">
                    {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">{testimonial.date}</span>
                </div>
                <h4 className="font-semibold text-foreground mb-3 text-lg">{testimonial.title}</h4>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {testimonial.content}
                </p>
                <p className="text-sm font-semibold text-primary">{testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
