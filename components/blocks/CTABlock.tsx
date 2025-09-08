import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface CTABlockProps {
  content?: {
    title?: string;
    subtitle?: string;
    primaryCta?: string;
    secondaryCta?: string;
    backgroundStyle?: 'gradient' | 'solid' | 'bordered';
  };
  onEdit?: () => void;
}

export function CTABlock({ 
  content = {
    title: 'Ready to Get Started?',
    subtitle: 'Join thousands of users who are already building amazing websites with our platform.',
    primaryCta: 'Start Building',
    secondaryCta: 'Contact Sales',
    backgroundStyle: 'gradient'
  },
  onEdit 
}: CTABlockProps) {
  const getBackgroundClass = () => {
    switch (content.backgroundStyle) {
      case 'gradient':
        return 'bg-gradient-to-r from-primary to-blue-600 text-white';
      case 'solid':
        return 'bg-primary text-white';
      case 'bordered':
        return 'bg-white border-2 border-primary text-gray-900';
      default:
        return 'bg-gradient-to-r from-primary to-blue-600 text-white';
    }
  };

  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 relative group ${getBackgroundClass()}`}>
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
        <h2 className="text-3xl md:text-4xl mb-6">
          {content.title}
        </h2>
        
        <p className={`text-xl mb-8 max-w-2xl mx-auto ${
          content.backgroundStyle === 'bordered' ? 'text-gray-600' : 'text-white/90'
        }`}>
          {content.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant={content.backgroundStyle === 'bordered' ? 'default' : 'secondary'}
          >
            {content.primaryCta}
          </Button>
          <Button 
            variant={content.backgroundStyle === 'bordered' ? 'outline' : 'outline'} 
            size="lg"
            className={content.backgroundStyle !== 'bordered' ? 'border-white/20 text-white hover:bg-white/10' : ''}
          >
            {content.secondaryCta}
          </Button>
        </div>
      </div>
    </section>
  );
}