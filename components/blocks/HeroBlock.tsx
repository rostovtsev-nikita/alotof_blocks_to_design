import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface HeroBlockProps {
  content?: {
    title?: string;
    subtitle?: string;
    primaryCta?: string;
    secondaryCta?: string;
    backgroundType?: 'gradient' | 'solid' | 'image';
  };
  onEdit?: () => void;
}

export function HeroBlock({ 
  content = {
    title: 'Build Amazing Websites',
    subtitle: 'Create stunning websites with our intuitive block-based builder. No coding required.',
    primaryCta: 'Get Started',
    secondaryCta: 'Learn More',
    backgroundType: 'gradient'
  },
  onEdit 
}: HeroBlockProps) {
  const getBackgroundClass = () => {
    switch (content.backgroundType) {
      case 'gradient':
        return 'bg-gradient-to-br from-blue-50 via-white to-purple-50';
      case 'solid':
        return 'bg-gray-50';
      case 'image':
        return 'bg-gray-100';
      default:
        return 'bg-gradient-to-br from-blue-50 via-white to-purple-50';
    }
  };

  return (
    <section className={`relative py-20 px-4 sm:px-6 lg:px-8 ${getBackgroundClass()} group`}>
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
      
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl mb-6 text-gray-900">
          {content.title}
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          {content.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            {content.primaryCta}
          </Button>
          <Button variant="outline" size="lg">
            {content.secondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}