import React from 'react';

// Import all block components
import { AdvantagesBlock1, AdvantagesBlock2, AdvantagesBlock3, AdvantagesBlock4 } from './components/blocks/AdvantagesBlocks';
import { FeedbackBlock1, FeedbackBlock2, FeedbackBlock3, FeedbackBlock4 } from './components/blocks/FeedbackBlocks';
import { MenuBlock1, MenuBlock2, MenuBlock3, MenuBlock4 } from './components/blocks/MenuBlocks';
import { NarrativeBlock1, NarrativeBlock2, NarrativeBlock3, NarrativeBlock4 } from './components/blocks/NarrativeBlocks';
import { ProductBlock1, ProductBlock2, ProductBlock3, ProductBlock4 } from './components/blocks/ProductBlocks';
import { VideoBlock1, VideoBlock2, VideoBlock3, VideoBlock4 } from './components/blocks/VideoBlocks';
import { GallerySliderBlock1, GalleryCollageBlock1, GallerySliderBlock2, GalleryCollageBlock2 } from './components/blocks/GalleryBlocks';
import { SocialBlock1, SocialBlock2, SocialBlock3, SocialBlock4 } from './components/blocks/SocialBlocks';
import { PriceListBlock1, PriceListBlock2, PriceListBlock3, PriceListBlock4 } from './components/blocks/PriceListBlocks';
import { QuizBlock1, QuizBlock2, QuizBlock3 } from './components/blocks/QuizBlocks';
import { ModalBlock1, ModalBlock2, ModalBlock3, ModalBlock4 } from './components/blocks/ModalBlocks';
import { ApplicationBlock1, ApplicationBlock2, ApplicationBlock3 } from './components/blocks/ApplicationBlocks';

// Import existing blocks
import { HeaderBlock } from './components/blocks/HeaderBlock';
import { FooterBlock } from './components/blocks/FooterBlock';
import { ContactBlock } from './components/blocks/ContactBlock';

import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';

export default function App() {
  const blockCategories = [
    {
      title: 'Navigation & Menus',
      description: 'Headers, footers, and navigation components',
      blocks: [
        { name: 'Header Block', component: <HeaderBlock /> },
        { name: 'Horizontal Menu', component: <MenuBlock1 /> },
        { name: 'Mobile Hamburger Menu', component: <MenuBlock2 /> },
        { name: 'Dropdown Navigation', component: <MenuBlock3 /> },
        { name: 'Sidebar Navigation', component: <MenuBlock4 /> },
        { name: 'Footer Block', component: <FooterBlock /> }
      ]
    },
    {
      title: 'Advantages & Benefits',
      description: 'Showcase your competitive advantages',
      blocks: [
        { name: 'Grid with Icons', component: <AdvantagesBlock1 /> },
        { name: 'Stats & Numbers', component: <AdvantagesBlock2 /> },
        { name: 'Feature List', component: <AdvantagesBlock3 /> },
        { name: 'Hover Cards', component: <AdvantagesBlock4 /> }
      ]
    },
    {
      title: 'Feedback & Forms',
      description: 'Collect user feedback and responses',
      blocks: [
        { name: 'Simple Contact Form', component: <FeedbackBlock1 /> },
        { name: 'Star Rating Form', component: <FeedbackBlock2 /> },
        { name: 'Multi-step Survey', component: <FeedbackBlock3 /> },
        { name: 'Quick Emoji Feedback', component: <FeedbackBlock4 /> }
      ]
    },
    {
      title: 'Narrative & Storytelling',
      description: 'Tell your story and showcase success',
      blocks: [
        { name: 'Timeline Story', component: <NarrativeBlock1 /> },
        { name: 'Blog Post Style', component: <NarrativeBlock2 /> },
        { name: 'Hero Story', component: <NarrativeBlock3 /> },
        { name: 'Customer Success', component: <NarrativeBlock4 /> }
      ]
    },
    {
      title: 'Product Showcase',
      description: 'Display and sell your products',
      blocks: [
        { name: 'Product Grid', component: <ProductBlock1 /> },
        { name: 'Featured Product', component: <ProductBlock2 /> },
        { name: 'Product Categories', component: <ProductBlock3 /> },
        { name: 'Product Comparison', component: <ProductBlock4 /> }
      ]
    },
    {
      title: 'Video Content',
      description: 'Showcase videos and media content',
      blocks: [
        { name: 'Hero Video Player', component: <VideoBlock1 /> },
        { name: 'Video Playlist', component: <VideoBlock2 /> },
        { name: 'Testimonial Videos', component: <VideoBlock3 /> },
        { name: 'Live Stream', component: <VideoBlock4 /> }
      ]
    },
    {
      title: 'Gallery & Images',
      description: 'Display images in various layouts',
      blocks: [
        { name: 'Image Slider', component: <GallerySliderBlock1 /> },
        { name: 'Masonry Gallery', component: <GalleryCollageBlock1 /> },
        { name: 'Product Gallery', component: <GallerySliderBlock2 /> },
        { name: 'Portfolio Grid', component: <GalleryCollageBlock2 /> }
      ]
    },
    {
      title: 'Social Networks',
      description: 'Social media integration and proof',
      blocks: [
        { name: 'Social Media Links', component: <SocialBlock1 /> },
        { name: 'Social Feed', component: <SocialBlock2 /> },
        { name: 'Team Profiles', component: <SocialBlock3 /> },
        { name: 'Social Proof', component: <SocialBlock4 /> }
      ]
    },
    {
      title: 'Pricing & Plans',
      description: 'Display pricing and service information',
      blocks: [
        { name: 'Pricing Cards', component: <PriceListBlock1 /> },
        { name: 'Comparison Table', component: <PriceListBlock2 /> },
        { name: 'Service Menu', component: <PriceListBlock3 /> },
        { name: 'Usage-Based Pricing', component: <PriceListBlock4 /> }
      ]
    },
    {
      title: 'Interactive Quizzes',
      description: 'Engage users with interactive content',
      blocks: [
        { name: 'Product Recommendation', component: <QuizBlock1 /> },
        { name: 'Knowledge Quiz', component: <QuizBlock2 /> },
        { name: 'Personality Quiz', component: <QuizBlock3 /> }
      ]
    },
    {
      title: 'Modal Windows',
      description: 'Popup forms and interactive modals',
      blocks: [
        { name: 'Contact Modal', component: <ModalBlock1 /> },
        { name: 'Newsletter Signup', component: <ModalBlock2 /> },
        { name: 'Video Demo Modal', component: <ModalBlock3 /> },
        { name: 'Booking Modal', component: <ModalBlock4 /> }
      ]
    },
    {
      title: 'Application Forms',
      description: 'Complex forms for applications and requests',
      blocks: [
        { name: 'Job Application', component: <ApplicationBlock1 /> },
        { name: 'Contact Application', component: <ApplicationBlock2 /> },
        { name: 'Service Request', component: <ApplicationBlock3 /> }
      ]
    },
    {
      title: 'Contact & Communication',
      description: 'Contact forms and communication blocks',
      blocks: [
        { name: 'Contact Block', component: <ContactBlock /> }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl mb-6">
            Complete Block Library
          </h1>
          <p className="text-xl lg:text-2xl mb-8 opacity-90">
            Over 50 professionally designed blocks ready for your projects
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl mb-1">50+</div>
              <div className="text-sm opacity-75">Blocks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl mb-1">13</div>
              <div className="text-sm opacity-75">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl mb-1">100%</div>
              <div className="text-sm opacity-75">Responsive</div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl mb-1">0</div>
              <div className="text-sm opacity-75">Dependencies</div>
            </div>
          </div>
        </div>
      </section>

      {/* Block Categories */}
      {blockCategories.map((category, categoryIndex) => (
        <section key={categoryIndex} className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            {/* Category Header */}
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">
                {category.blocks.length} Blocks
              </Badge>
              <h2 className="mb-4">{category.title}</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {category.description}
              </p>
            </div>

            {/* Block Navigation */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {category.blocks.map((block, blockIndex) => (
                <Button
                  key={blockIndex}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const element = document.getElementById(`${categoryIndex}-${blockIndex}`);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  {block.name}
                </Button>
              ))}
            </div>

            {/* Blocks */}
            <div className="space-y-16">
              {category.blocks.map((block, blockIndex) => (
                <div key={blockIndex} id={`${categoryIndex}-${blockIndex}`}>
                  <div className="text-center mb-8">
                    <h3 className="text-lg mb-2">{block.name}</h3>
                    <div className="w-16 h-px bg-primary mx-auto"></div>
                  </div>
                  <Card className="overflow-hidden">
                    {block.component}
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl mb-6">
            Ready to Build Something Amazing?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Use these blocks to create beautiful, responsive websites in minutes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Download All Blocks
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
              View Documentation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}