import React from 'react';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { Zap, Shield, Users, Rocket, Star, Globe } from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FeaturesBlockProps {
  content?: {
    title?: string;
    subtitle?: string;
    features?: Feature[];
  };
  onEdit?: () => void;
}

export function FeaturesBlock({ 
  content = {
    title: 'Why Choose Our Platform',
    subtitle: 'Everything you need to build and launch your website successfully',
    features: [
      {
        icon: <Zap className="w-6 h-6" />,
        title: 'Lightning Fast',
        description: 'Built for speed with optimized performance and loading times.'
      },
      {
        icon: <Shield className="w-6 h-6" />,
        title: 'Secure & Reliable',
        description: 'Enterprise-grade security with 99.9% uptime guarantee.'
      },
      {
        icon: <Users className="w-6 h-6" />,
        title: 'Team Collaboration',
        description: 'Work together seamlessly with real-time collaboration tools.'
      },
      {
        icon: <Rocket className="w-6 h-6" />,
        title: 'Easy Deployment',
        description: 'Deploy your website with one click to any hosting platform.'
      },
      {
        icon: <Star className="w-6 h-6" />,
        title: 'Premium Templates',
        description: 'Access hundreds of professionally designed templates.'
      },
      {
        icon: <Globe className="w-6 h-6" />,
        title: 'Global CDN',
        description: 'Worldwide content delivery for optimal user experience.'
      }
    ]
  },
  onEdit 
}: FeaturesBlockProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative group">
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
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {content.subtitle}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.features?.map((feature, index) => (
            <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}