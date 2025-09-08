import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Layout, 
  Type, 
  Image as ImageIcon, 
  Star, 
  Users, 
  Phone,
  Layers,
  Grid,
  Quote
} from 'lucide-react';

interface BlockType {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  preview: React.ReactNode;
}

interface BlockLibraryProps {
  onAddBlock: (blockType: string) => void;
}

export function BlockLibrary({ onAddBlock }: BlockLibraryProps) {
  const blocks: BlockType[] = [
    {
      id: 'header',
      name: 'Header',
      category: 'Navigation',
      icon: <Layout className="w-4 h-4" />,
      preview: (
        <div className="w-full h-8 bg-gray-100 rounded flex items-center justify-between px-2">
          <div className="w-12 h-4 bg-gray-300 rounded"></div>
          <div className="flex gap-1">
            <div className="w-8 h-2 bg-gray-300 rounded"></div>
            <div className="w-8 h-2 bg-gray-300 rounded"></div>
            <div className="w-8 h-2 bg-gray-300 rounded"></div>
          </div>
        </div>
      )
    },
    {
      id: 'hero',
      name: 'Hero Section',
      category: 'Content',
      icon: <Type className="w-4 h-4" />,
      preview: (
        <div className="w-full h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded flex flex-col items-center justify-center">
          <div className="w-20 h-2 bg-gray-700 rounded mb-1"></div>
          <div className="w-16 h-1 bg-gray-500 rounded"></div>
        </div>
      )
    },
    {
      id: 'features',
      name: 'Features Grid',
      category: 'Content',
      icon: <Grid className="w-4 h-4" />,
      preview: (
        <div className="w-full h-10 bg-gray-50 rounded p-1">
          <div className="grid grid-cols-3 gap-1 h-full">
            <div className="bg-gray-200 rounded"></div>
            <div className="bg-gray-200 rounded"></div>
            <div className="bg-gray-200 rounded"></div>
          </div>
        </div>
      )
    },
    {
      id: 'testimonial',
      name: 'Testimonial',
      category: 'Social Proof',
      icon: <Quote className="w-4 h-4" />,
      preview: (
        <div className="w-full h-10 bg-yellow-50 rounded flex flex-col items-center justify-center">
          <div className="w-16 h-1 bg-yellow-400 rounded mb-1"></div>
          <div className="w-12 h-1 bg-yellow-600 rounded"></div>
        </div>
      )
    },
    {
      id: 'cta',
      name: 'Call to Action',
      category: 'Conversion',
      icon: <Star className="w-4 h-4" />,
      preview: (
        <div className="w-full h-8 bg-green-100 rounded flex items-center justify-center">
          <div className="w-12 h-3 bg-green-500 rounded"></div>
        </div>
      )
    },
    {
      id: 'contact',
      name: 'Contact Form',
      category: 'Forms',
      icon: <Phone className="w-4 h-4" />,
      preview: (
        <div className="w-full h-10 bg-gray-100 rounded p-1">
          <div className="space-y-1">
            <div className="w-full h-1 bg-gray-300 rounded"></div>
            <div className="w-full h-1 bg-gray-300 rounded"></div>
            <div className="w-8 h-1 bg-blue-400 rounded"></div>
          </div>
        </div>
      )
    },
    {
      id: 'footer',
      name: 'Footer',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4" />,
      preview: (
        <div className="w-full h-8 bg-gray-800 rounded flex items-center justify-center">
          <div className="w-16 h-1 bg-gray-400 rounded"></div>
        </div>
      )
    }
  ];

  const categories = [...new Set(blocks.map(block => block.category))];

  return (
    <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <div className="mb-6">
        <h2 className="mb-2">Block Library</h2>
        <p className="text-muted-foreground">
          Drag blocks to build your website
        </p>
      </div>

      {categories.map((category) => (
        <div key={category} className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-sm">{category}</h3>
            <Separator className="flex-1" />
          </div>
          
          <div className="space-y-2">
            {blocks
              .filter(block => block.category === category)
              .map((block) => (
                <Card
                  key={block.id}
                  className="p-3 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => onAddBlock(block.id)}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded">
                      {block.icon}
                    </div>
                    <span className="text-sm">{block.name}</span>
                  </div>
                  <div className="w-full">
                    {block.preview}
                  </div>
                </Card>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}