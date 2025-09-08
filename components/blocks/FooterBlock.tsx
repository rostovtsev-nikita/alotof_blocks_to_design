import React from 'react';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

interface FooterBlockProps {
  content?: {
    companyName?: string;
    description?: string;
    links?: {
      title: string;
      items: { name: string; href: string }[];
    }[];
    socialLinks?: {
      name: string;
      href: string;
      icon: React.ReactNode;
    }[];
    copyright?: string;
  };
  onEdit?: () => void;
}

export function FooterBlock({ 
  content = {
    companyName: 'YourCompany',
    description: 'Building the future of web development with innovative tools and solutions.',
    links: [
      {
        title: 'Product',
        items: [
          { name: 'Features', href: '#' },
          { name: 'Pricing', href: '#' },
          { name: 'Templates', href: '#' },
          { name: 'Integrations', href: '#' }
        ]
      },
      {
        title: 'Company',
        items: [
          { name: 'About', href: '#' },
          { name: 'Blog', href: '#' },
          { name: 'Careers', href: '#' },
          { name: 'Contact', href: '#' }
        ]
      },
      {
        title: 'Support',
        items: [
          { name: 'Help Center', href: '#' },
          { name: 'Documentation', href: '#' },
          { name: 'API Reference', href: '#' },
          { name: 'Status', href: '#' }
        ]
      }
    ],
    socialLinks: [
      { name: 'Twitter', href: '#', icon: <Twitter className="w-5 h-5" /> },
      { name: 'GitHub', href: '#', icon: <Github className="w-5 h-5" /> },
      { name: 'LinkedIn', href: '#', icon: <Linkedin className="w-5 h-5" /> },
      { name: 'Email', href: '#', icon: <Mail className="w-5 h-5" /> }
    ],
    copyright: '2024 YourCompany. All rights reserved.'
  },
  onEdit 
}: FooterBlockProps) {
  return (
    <footer className="bg-gray-900 text-white relative group">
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <h3 className="text-xl mb-4">{content.companyName}</h3>
              <p className="text-gray-400 mb-6 max-w-sm">
                {content.description}
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {content.socialLinks?.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="text-gray-400 hover:text-white transition-colors"
                    onClick={(e) => e.preventDefault()}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Link Columns */}
            {content.links?.map((linkGroup, index) => (
              <div key={index}>
                <h4 className="text-sm mb-4 text-gray-300">{linkGroup.title}</h4>
                <ul className="space-y-3">
                  {linkGroup.items.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-white transition-colors text-sm"
                        onClick={(e) => e.preventDefault()}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        
        <Separator className="bg-gray-800" />
        
        <div className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              {content.copyright}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors" onClick={(e) => e.preventDefault()}>
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors" onClick={(e) => e.preventDefault()}>
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}