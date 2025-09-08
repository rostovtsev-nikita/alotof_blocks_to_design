import React from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { CheckCircle, Star, Trophy, Zap, Shield, Target, Rocket, Heart } from 'lucide-react';

// Advantages Block Type 1 - Grid with Icons
export function AdvantagesBlock1() {
  const advantages = [
    {
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      title: "Proven Results",
      description: "Over 10,000 satisfied customers trust our solutions worldwide."
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-500" />,
      title: "Lightning Fast",
      description: "Get results in minutes, not hours. Our optimized system delivers speed."
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-500" />,
      title: "100% Secure",
      description: "Enterprise-grade security keeps your data safe and protected."
    },
    {
      icon: <Trophy className="w-8 h-8 text-purple-500" />,
      title: "Award Winning",
      description: "Recognized by industry leaders for innovation and excellence."
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Why Choose Us</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the advantages that set us apart from the competition
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((advantage, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="flex justify-center mb-4">
                {advantage.icon}
              </div>
              <h3 className="mb-2">{advantage.title}</h3>
              <p className="text-muted-foreground">{advantage.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Advantages Block Type 2 - Horizontal Layout with Numbers
export function AdvantagesBlock2() {
  const stats = [
    { number: "99.9%", label: "Uptime Guarantee", description: "Reliable service you can count on" },
    { number: "24/7", label: "Support Available", description: "Help when you need it most" },
    { number: "50+", label: "Countries Served", description: "Global reach and expertise" },
    { number: "10M+", label: "Happy Users", description: "Join our growing community" }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Our Advantages</Badge>
          <h2 className="mb-4">Numbers That Speak for Themselves</h2>
          <p className="text-muted-foreground">
            See why millions of users trust our platform
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="mb-4">
                <span className="text-4xl text-primary">{stat.number}</span>
              </div>
              <h4 className="mb-2">{stat.label}</h4>
              <p className="text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Advantages Block Type 3 - List with Checkmarks
export function AdvantagesBlock3() {
  const benefits = [
    "No setup fees or hidden costs",
    "Free migration from your current platform",
    "24/7 dedicated customer support",
    "99.9% uptime with money-back guarantee",
    "Advanced security and compliance features",
    "Scalable infrastructure that grows with you",
    "Real-time analytics and reporting",
    "Integration with 1000+ popular apps"
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="outline" className="mb-4">Key Benefits</Badge>
            <h2 className="mb-6">Everything You Need to Succeed</h2>
            <p className="text-muted-foreground mb-8">
              Our comprehensive platform includes all the tools and features you need to build, 
              grow, and scale your business effectively.
            </p>
            <Button>Get Started Today</Button>
          </div>
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Advantages Block Type 4 - Cards with Hover Effects
export function AdvantagesBlock4() {
  const features = [
    {
      icon: <Target className="w-12 h-12 text-red-500" />,
      title: "Precision Targeting",
      description: "Reach exactly the right audience with our advanced targeting capabilities.",
      highlight: "99% Accuracy"
    },
    {
      icon: <Rocket className="w-12 h-12 text-blue-500" />,
      title: "Rapid Deployment",
      description: "Launch your campaigns in minutes with our streamlined setup process.",
      highlight: "5 Min Setup"
    },
    {
      icon: <Heart className="w-12 h-12 text-pink-500" />,
      title: "Customer Love",
      description: "Build lasting relationships with tools designed for engagement.",
      highlight: "4.9/5 Rating"
    },
    {
      icon: <Star className="w-12 h-12 text-yellow-500" />,
      title: "Premium Quality",
      description: "Every feature is crafted with attention to detail and user experience.",
      highlight: "Award Winner"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Our Competitive Edge</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the advantages that make us the preferred choice for thousands of businesses
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
              <div className="flex items-start gap-4">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3>{feature.title}</h3>
                    <Badge variant="secondary" className="text-xs">{feature.highlight}</Badge>
                  </div>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}