import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  ChevronLeft, 
  ChevronRight,
  Play,
  Maximize,
  Download,
  Heart,
  Share2,
  Grid3X3,
  List,
  Filter,
  Search,
  X,
  ZoomIn
} from 'lucide-react';

// Gallery Block Type 1 - Image Slider/Carousel
export function GallerySliderBlock1() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1656850712653-9938d7eb46d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbWFnZSUyMHNsaWRlciUyMGNhcm91c2VsfGVufDF8fHx8MTc1NzM0NzIxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Modern Architecture',
      description: 'Beautiful modern building design'
    },
    {
      src: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjBncmlkfGVufDF8fHx8MTc1NzI1OTY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Creative Workspace',
      description: 'Inspiring office environment'
    },
    {
      src: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNvbnJ5JTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTczNDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Urban Landscape',
      description: 'City life captured beautifully'
    },
    {
      src: 'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGNvbGxhZ2V8ZW58MXx8fHwxNzU3MzQ3MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Nature Scene',
      description: 'Peaceful natural environment'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Our Portfolio</h2>
          <p className="text-muted-foreground">
            Explore our latest projects and creative works
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="relative aspect-video">
            <ImageWithFallback
              src={images[currentSlide].src}
              alt={images[currentSlide].title}
              className="w-full h-full object-cover"
            />
            
            {/* Navigation buttons */}
            <Button
              variant="ghost"
              size="sm"
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white"
              onClick={prevSlide}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/20 hover:bg-black/40 text-white"
              onClick={nextSlide}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>

            {/* Slide indicator */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>

            {/* Image info overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <h3 className="text-white mb-2">{images[currentSlide].title}</h3>
              <p className="text-white/80 text-sm">{images[currentSlide].description}</p>
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
              <Button size="sm" variant="ghost" className="bg-black/20 hover:bg-black/40 text-white">
                <Heart className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="bg-black/20 hover:bg-black/40 text-white">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="bg-black/20 hover:bg-black/40 text-white">
                <Maximize className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Thumbnail navigation */}
          <div className="p-4 bg-gray-50">
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`relative w-20 h-12 rounded overflow-hidden flex-shrink-0 ${
                    index === currentSlide ? 'ring-2 ring-primary' : ''
                  }`}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

// Gallery Block Type 2 - Masonry Grid Gallery
export function GalleryCollageBlock1() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ['all', 'architecture', 'nature', 'urban', 'interior'];

  const images = [
    {
      src: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjBncmlkfGVufDF8fHx8MTc1NzI1OTY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Modern Office',
      category: 'interior',
      height: 'h-48'
    },
    {
      src: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNvbnJ5JTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTczNDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Urban Architecture',
      category: 'architecture',
      height: 'h-64'
    },
    {
      src: 'https://images.unsplash.com/photo-1656850712653-9938d7eb46d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbWFnZSUyMHNsaWRlciUyMGNhcm91c2VsfGVufDF8fHx8MTc1NzM0NzIxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'City Streets',
      category: 'urban',
      height: 'h-56'
    },
    {
      src: 'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGNvbGxhZ2V8ZW58MXx8fHwxNzU3MzQ3MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Natural Beauty',
      category: 'nature',
      height: 'h-72'
    },
    {
      src: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjBncmlkfGVufDF8fHx8MTc1NzI1OTY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Glass Building',
      category: 'architecture',
      height: 'h-48'
    },
    {
      src: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNvbnJ5JTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTczNDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Peaceful Park',
      category: 'nature',
      height: 'h-60'
    },
    {
      src: 'https://images.unsplash.com/photo-1656850712653-9938d7eb46d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbWFnZSUyMHNsaWRlciUyMGNhcm91c2VsfGVufDF8fHx8MTc1NzM0NzIxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Cozy Interior',
      category: 'interior',
      height: 'h-52'
    },
    {
      src: 'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGNvbGxhZ2V8ZW58MXx8fHwxNzU3MzQ3MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Street Art',
      category: 'urban',
      height: 'h-44'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(img => img.category === selectedCategory);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Photo Gallery</h2>
          <p className="text-muted-foreground">
            Browse our collection of stunning photographs
          </p>
        </div>

        {/* Filter controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filteredImages.map((image, index) => (
            <Card 
              key={index} 
              className="break-inside-avoid overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setLightboxImage(image)}
            >
              <div className="relative">
                <ImageWithFallback
                  src={image.src}
                  alt={image.title}
                  className={`w-full object-cover ${image.height}`}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <h4 className="text-white">{image.title}</h4>
                  <Badge variant="secondary" className="mt-1 text-xs capitalize">
                    {image.category}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox */}
        {lightboxImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <ImageWithFallback
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-w-full max-h-full object-contain"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 text-white hover:bg-white/20"
                onClick={() => setLightboxImage(null)}
              >
                <X className="w-5 h-5" />
              </Button>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="mb-1">{lightboxImage.title}</h3>
                <Badge variant="secondary" className="capitalize">
                  {lightboxImage.category}
                </Badge>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Gallery Block Type 3 - Product Gallery with Thumbnails
export function GallerySliderBlock2() {
  const [selectedImage, setSelectedImage] = useState(0);

  const productImages = [
    {
      src: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjBncmlkfGVufDF8fHx8MTc1NzI1OTY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Product main view'
    },
    {
      src: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNvbnJ5JTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTczNDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Product side view'
    },
    {
      src: 'https://images.unsplash.com/photo-1656850712653-9938d7eb46d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbWFnZSUyMHNsaWRlciUyMGNhcm91c2VsfGVufDF8fHx8MTc1NzM0NzIxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Product detail view'
    },
    {
      src: 'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGNvbGxhZ2V8ZW58MXx8fHwxNzU3MzQ3MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      alt: 'Product in use'
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <Card className="overflow-hidden aspect-square">
              <div className="relative h-full">
                <ImageWithFallback
                  src={productImages[selectedImage].src}
                  alt={productImages[selectedImage].alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white">
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="bg-white/80 hover:bg-white">
                    <Maximize className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Thumbnail grid */}
            <div className="grid grid-cols-4 gap-2">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product details */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-4">New Arrival</Badge>
              <h1 className="text-3xl mb-4">Premium Wireless Headphones</h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Experience crystal-clear audio with our latest wireless headphones. 
                Featuring active noise cancellation, 30-hour battery life, and premium comfort.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">$299</span>
              <span className="text-xl text-muted-foreground line-through">$399</span>
              <Badge variant="destructive">25% OFF</Badge>
            </div>

            <div className="space-y-4">
              <h4>Key Features</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Active Noise Cancellation</li>
                <li>• 30-hour battery life</li>
                <li>• Quick charge (5 min = 3 hours)</li>
                <li>• Premium leather ear cups</li>
                <li>• Bluetooth 5.0 connectivity</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1">Add to Cart</Button>
              <Button variant="outline">Try Before You Buy</Button>
            </div>

            <div className="text-sm text-muted-foreground space-y-1">
              <p>✓ Free shipping worldwide</p>
              <p>✓ 30-day money-back guarantee</p>
              <p>✓ 2-year warranty included</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Gallery Block Type 4 - Portfolio Grid with Hover Effects
export function GalleryCollageBlock2() {
  const [viewMode, setViewMode] = useState('grid');

  const portfolioItems = [
    {
      src: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjBncmlkfGVufDF8fHx8MTc1NzI1OTY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Brand Identity Design',
      category: 'Branding',
      client: 'TechCorp',
      year: '2024'
    },
    {
      src: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNvbnJ5JTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTczNDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'E-commerce Platform',
      category: 'Web Design',
      client: 'ShopFlow',
      year: '2024'
    },
    {
      src: 'https://images.unsplash.com/photo-1656850712653-9938d7eb46d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbWFnZSUyMHNsaWRlciUyMGNhcm91c2VsfGVufDF8fHx8MTc1NzM0NzIxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Mobile App UI',
      category: 'App Design',
      client: 'FitTracker',
      year: '2023'
    },
    {
      src: 'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGNvbGxhZ2V8ZW58MXx8fHwxNzU3MzQ3MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Marketing Campaign',
      category: 'Marketing',
      client: 'GreenEarth',
      year: '2023'
    },
    {
      src: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjBncmlkfGVufDF8fHx8MTc1NzI1OTY0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Corporate Website',
      category: 'Web Design',
      client: 'InnovateInc',
      year: '2024'
    },
    {
      src: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNvbnJ5JTIwZ2FsbGVyeXxlbnwxfHx8fDE3NTczNDcyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      title: 'Social Media Strategy',
      category: 'Marketing',
      client: 'LocalBiz',
      year: '2023'
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="mb-2">Our Work</h2>
            <p className="text-muted-foreground">
              Showcasing our latest projects and creative solutions
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <div className={`grid gap-6 ${
          viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
        }`}>
          {portfolioItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all cursor-pointer">
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={item.src}
                  alt={item.title}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-300 ${
                    viewMode === 'grid' ? 'h-64' : 'h-48'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <Badge variant="secondary" className="mb-2 bg-white/20 text-white">
                      {item.category}
                    </Badge>
                    <h3 className="mb-1">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.client} • {item.year}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="ghost" className="bg-white/20 hover:bg-white/30 text-white">
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {viewMode === 'list' && (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3>{item.title}</h3>
                    <Badge variant="outline">{item.category}</Badge>
                  </div>
                  <p className="text-muted-foreground">
                    Client: {item.client} • Year: {item.year}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button>
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}