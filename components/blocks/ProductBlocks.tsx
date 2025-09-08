import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Filter, 
  Grid, 
  List,
  Eye,
  GitCompare,
  ArrowRight,
  Mail
} from 'lucide-react';

// Product Block Type 1 - Product Grid
export function ProductBlock1() {
  const [viewMode, setViewMode] = useState('grid');
  const [favorites, setFavorites] = useState(new Set());

  const products = [
    {
      id: 1,
      name: 'Wireless Headphones Pro',
      price: 299,
      originalPrice: 399,
      rating: 4.8,
      reviews: 1204,
      image: 'https://images.unsplash.com/photo-1681160235950-2e802799a54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0JTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzU3MjUyOTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      badge: 'Sale',
      category: 'Audio'
    },
    {
      id: 2,
      name: 'Smart Watch Ultra',
      price: 599,
      originalPrice: null,
      rating: 4.9,
      reviews: 856,
      image: 'https://images.unsplash.com/photo-1664739219152-4fc844062ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwY2F0YWxvZyUyMGdyaWR8ZW58MXx8fHwxNzU3MzQ3MDU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      badge: 'New',
      category: 'Wearables'
    },
    {
      id: 3,
      name: 'Premium Laptop Stand',
      price: 149,
      originalPrice: null,
      rating: 4.7,
      reviews: 432,
      image: 'https://images.unsplash.com/photo-1691096674749-29069acd529c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwcm9kdWN0fGVufDF8fHx8MTc1NzM0NzA2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      badge: null,
      category: 'Accessories'
    },
    {
      id: 4,
      name: 'Wireless Charging Pad',
      price: 79,
      originalPrice: 99,
      rating: 4.6,
      reviews: 298,
      image: 'https://images.unsplash.com/photo-1711779321777-3d60a51dbf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGlzcGxheXxlbnwxfHx8fDE3NTczNDcwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      badge: 'Sale',
      category: 'Accessories'
    }
  ];

  const toggleFavorite = (productId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(productId)) {
      newFavorites.delete(productId);
    } else {
      newFavorites.add(productId);
    }
    setFavorites(newFavorites);
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Discover our best-selling items</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <div className="flex items-center border rounded-md">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className={`grid gap-6 ${
          viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'
        }`}>
          {products.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                {product.badge && (
                  <Badge
                    variant={product.badge === 'Sale' ? 'destructive' : 'default'}
                    className="absolute top-2 left-2"
                  >
                    {product.badge}
                  </Badge>
                )}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      favorites.has(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'
                    }`}
                  />
                </button>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button size="sm" variant="secondary">
                    <Eye className="w-4 h-4 mr-1" />
                    Quick View
                  </Button>
                  <Button size="sm" variant="secondary">
                    <GitCompare className="w-4 h-4 mr-1" />
                    Compare
                  </Button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({product.reviews})
                  </span>
                </div>
                
                <h3 className="mb-2 line-clamp-2">{product.name}</h3>
                
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg text-primary">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                
                <Button className="w-full">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Product Block Type 2 - Featured Product Showcase
export function ProductBlock2() {
  const [selectedColor, setSelectedColor] = useState('black');
  const [selectedSize, setSelectedSize] = useState('M');

  const colors = [
    { name: 'black', class: 'bg-black' },
    { name: 'white', class: 'bg-white border' },
    { name: 'blue', class: 'bg-blue-500' },
    { name: 'red', class: 'bg-red-500' }
  ];

  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1681160235950-2e802799a54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0JTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzU3MjUyOTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Premium T-Shirt"
              className="w-full rounded-lg"
            />
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <ImageWithFallback
                  key={i}
                  src="https://images.unsplash.com/photo-1664739219152-4fc844062ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwY2F0YWxvZyUyMGdyaWR8ZW58MXx8fHwxNzU3MzQ3MDU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt={`Product view ${i}`}
                  className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
                />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-4">New Arrival</Badge>
              <h1 className="text-3xl mb-4">Premium Cotton T-Shirt</h1>
              <p className="text-muted-foreground leading-relaxed">
                Crafted from 100% organic cotton, this premium t-shirt offers unmatched 
                comfort and style. Perfect for casual wear or dressing up.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-muted-foreground">(248 reviews)</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">$49</span>
              <span className="text-xl text-muted-foreground line-through">$79</span>
              <Badge variant="destructive">38% OFF</Badge>
            </div>

            <div>
              <h4 className="mb-3">Color</h4>
              <div className="flex gap-2">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-8 h-8 rounded-full ${color.class} ${
                      selectedColor === color.name ? 'ring-2 ring-primary ring-offset-2' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3">Size</h4>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-md transition-colors ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Button className="flex-1">
                <ShoppingCart className="w-4 h-4 mr-2" />
                Add to Cart - $49
              </Button>
              <Button variant="outline">
                <Heart className="w-4 h-4" />
              </Button>
            </div>

            <div className="text-sm text-muted-foreground space-y-1">
              <p>✓ Free shipping on orders over $75</p>
              <p>✓ 30-day return policy</p>
              <p>✓ 2-year warranty included</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Product Block Type 3 - Product Categories
export function ProductBlock3() {
  const categories = [
    {
      name: 'Electronics',
      count: 1247,
      image: 'https://images.unsplash.com/photo-1691096674749-29069acd529c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwcm9kdWN0fGVufDF8fHx8MTc1NzM0NzA2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Latest gadgets and tech'
    },
    {
      name: 'Fashion',
      count: 2341,
      image: 'https://images.unsplash.com/photo-1711779321777-3d60a51dbf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGlzcGxheXxlbnwxfHx8fDE3NTczNDcwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Trending styles and accessories'
    },
    {
      name: 'Home & Living',
      count: 856,
      image: 'https://images.unsplash.com/photo-1681160235950-2e802799a54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0JTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzU3MjUyOTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Transform your living space'
    },
    {
      name: 'Sports & Outdoor',
      count: 673,
      image: 'https://images.unsplash.com/photo-1664739219152-4fc844062ba2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwY2F0YWxvZyUyMGdyaWR8ZW58MXx8fHwxNzU3MzQ3MDU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Gear for active lifestyle'
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Shop by Category</h2>
          <p className="text-muted-foreground">
            Explore our diverse range of products across different categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all cursor-pointer">
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="mb-1">{category.name}</h3>
                  <p className="text-sm opacity-90">{category.count} products</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-muted-foreground text-sm mb-3">
                  {category.description}
                </p>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Shop Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Product Block Type 4 - Product Comparison
export function ProductBlock4() {
  const products = [
    {
      name: 'Basic Plan',
      price: 29,
      features: ['5GB Storage', 'Email Support', 'Basic Analytics', '1 User'],
      popular: false,
      image: 'https://images.unsplash.com/photo-1691096674749-29069acd529c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBwcm9kdWN0fGVufDF8fHx8MTc1NzM0NzA2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Pro Plan',
      price: 59,
      features: ['50GB Storage', 'Priority Support', 'Advanced Analytics', '5 Users', 'API Access'],
      popular: true,
      image: 'https://images.unsplash.com/photo-1711779321777-3d60a51dbf70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGlzcGxheXxlbnwxfHx8fDE3NTczNDcwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      name: 'Enterprise',
      price: 99,
      features: ['Unlimited Storage', '24/7 Phone Support', 'Custom Analytics', 'Unlimited Users', 'Advanced API', 'Custom Integrations'],
      popular: false,
      image: 'https://images.unsplash.com/photo-1681160235950-2e802799a54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0JTIwc2hvd2Nhc2V8ZW58MXx8fHwxNzU3MjUyOTc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Choose Your Plan</h2>
          <p className="text-muted-foreground">
            Compare our plans and find the perfect fit for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden ${
                product.popular ? 'ring-2 ring-primary shadow-lg scale-105' : ''
              }`}
            >
              {product.popular && (
                <Badge className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
                  Most Popular
                </Badge>
              )}
              
              <div className="relative h-32 overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-center mb-4">{product.name}</h3>
                
                <div className="text-center mb-6">
                  <span className="text-3xl text-primary">${product.price}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    product.popular ? '' : 'variant-outline'
                  }`}
                  variant={product.popular ? 'default' : 'outline'}
                >
                  Get Started
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">
            Need help choosing? Contact our sales team
          </p>
          <Button variant="outline">
            <Mail className="w-4 h-4 mr-2" />
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}