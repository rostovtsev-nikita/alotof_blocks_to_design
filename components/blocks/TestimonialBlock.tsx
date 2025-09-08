import React from 'react';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

interface TestimonialBlockProps {
  content?: {
    title?: string;
    testimonials?: Testimonial[];
  };
  onEdit?: () => void;
}

export function TestimonialBlock({ 
  content = {
    title: 'What Our Customers Say',
    testimonials: [
      {
        name: 'Sarah Johnson',
        role: 'Marketing Director',
        company: 'TechCorp',
        content: 'This platform transformed how we build and deploy websites. The block-based approach is intuitive and powerful.',
        rating: 5
      },
      {
        name: 'Mike Chen',
        role: 'Freelance Designer',
        company: 'Design Studio',
        content: 'I can create professional websites in half the time. The template library is exceptional.',
        rating: 5
      },
      {
        name: 'Emily Davis',
        role: 'Startup Founder',
        company: 'InnovateLab',
        content: 'Perfect for non-technical founders. I built our entire website without writing a single line of code.',
        rating: 5
      }
    ]
  },
  onEdit 
}: TestimonialBlockProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 relative group">
      {onEdit && (
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <Badge 
            variant="secondary" 
            className="cursor-pointer"
            onClick={onEdit}
          >
            Edit
          </Badge>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
            {content.title}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.testimonials?.map((testimonial, index) => (
            <Card key={index} className="bg-white border border-gray-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Quote className="w-8 h-8 text-primary/20 mr-2" />
                  <div className="flex">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                
                <div className="border-t pt-4">
                  <div className="text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}