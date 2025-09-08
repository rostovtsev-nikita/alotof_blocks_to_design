import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface HeaderBlockProps {
  content?: {
    logo?: string;
    navigation?: string[];
    ctaText?: string;
  };
  onEdit?: () => void;
}

export function HeaderBlock({ 
  content = {
    logo: 'YourLogo',
    navigation: ['Home', 'About', 'Services', 'Contact'],
    ctaText: 'Get Started'
  },
  onEdit 
}: HeaderBlockProps) {
  return (
    <header className="w-full bg-white border-b border-gray-200 relative group">
      {onEdit && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <Badge 
            variant="secondary" 
            className="cursor-pointer"
            onClick={onEdit}
          >
            Edit
          </Badge>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl text-primary">{content.logo}</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {content.navigation?.map((item, index) => (
              <a
                key={index}
                href="#"
                className="text-gray-700 hover:text-primary transition-colors"
                onClick={(e) => e.preventDefault()}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex-shrink-0">
            <Button size="sm">
              {content.ctaText}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}