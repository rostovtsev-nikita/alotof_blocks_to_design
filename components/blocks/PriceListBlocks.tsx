import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Check, 
  X, 
  Star, 
  Zap, 
  Shield, 
  Users,
  Crown,
  Rocket,
  Target,
  ArrowRight
} from 'lucide-react';

// Price List Block Type 1 - Standard Pricing Cards
export function PriceListBlock1() {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for individuals and small projects',
      price: { monthly: 9, yearly: 90 },
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      features: [
        '5 Projects',
        '10GB Storage',
        'Email Support',
        'Basic Analytics',
        'SSL Certificate'
      ],
      notIncluded: [
        'Priority Support',
        'Advanced Analytics',
        'Custom Domain'
      ],
      popular: false,
      color: 'border-gray-200'
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses and teams',
      price: { monthly: 29, yearly: 290 },
      icon: <Target className="w-6 h-6 text-purple-500" />,
      features: [
        '25 Projects',
        '100GB Storage',
        'Priority Support',
        'Advanced Analytics',
        'Custom Domain',
        'Team Collaboration',
        'API Access'
      ],
      notIncluded: [
        'White Label',
        'Custom Integrations'
      ],
      popular: true,
      color: 'border-purple-500'
    },
    {
      name: 'Enterprise',
      description: 'For large organizations with custom needs',
      price: { monthly: 99, yearly: 990 },
      icon: <Crown className="w-6 h-6 text-gold-500" />,
      features: [
        'Unlimited Projects',
        '1TB Storage',
        'Dedicated Support',
        'Custom Analytics',
        'White Label',
        'Custom Integrations',
        'SLA Guarantee',
        'Advanced Security',
        'Training & Onboarding'
      ],
      notIncluded: [],
      popular: false,
      color: 'border-yellow-500'
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Choose Your Plan</h2>
          <p className="text-muted-foreground mb-8">
            Select the perfect plan for your needs. No hidden fees, cancel anytime.
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className={`text-sm ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <Switch
              checked={isYearly}
              onCheckedChange={setIsYearly}
            />
            <span className={`text-sm ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
              Yearly
            </span>
            <Badge variant="secondary" className="ml-2">Save 17%</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative p-8 ${plan.color} ${
                plan.popular ? 'ring-2 ring-purple-500 shadow-lg scale-105' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-500">
                  Most Popular
                </Badge>
              )}
              
              <div className="text-center mb-6">
                <div className="flex justify-center mb-4">
                  {plan.icon}
                </div>
                <h3 className="mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {plan.description}
                </p>
                <div className="mb-4">
                  <span className="text-4xl text-primary">
                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                  </span>
                  <span className="text-muted-foreground">
                    /{isYearly ? 'year' : 'month'}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-3 opacity-50">
                    <X className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full ${
                  plan.popular ? '' : 'variant-outline'
                }`}
                variant={plan.popular ? 'default' : 'outline'}
              >
                {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
              </Button>

              {isYearly && (
                <p className="text-center text-xs text-muted-foreground mt-2">
                  Billed annually
                </p>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need a custom solution? We're here to help.
          </p>
          <Button variant="outline">
            Contact Sales Team
          </Button>
        </div>
      </div>
    </section>
  );
}

// Price List Block Type 2 - Feature Comparison Table
export function PriceListBlock2() {
  const features = [
    { name: 'Projects', starter: '5', pro: '25', enterprise: 'Unlimited' },
    { name: 'Storage', starter: '10GB', pro: '100GB', enterprise: '1TB' },
    { name: 'Team Members', starter: '1', pro: '10', enterprise: 'Unlimited' },
    { name: 'Email Support', starter: true, pro: true, enterprise: true },
    { name: 'Priority Support', starter: false, pro: true, enterprise: true },
    { name: 'Phone Support', starter: false, pro: false, enterprise: true },
    { name: 'API Access', starter: false, pro: true, enterprise: true },
    { name: 'Advanced Analytics', starter: false, pro: true, enterprise: true },
    { name: 'Custom Integrations', starter: false, pro: false, enterprise: true },
    { name: 'White Label', starter: false, pro: false, enterprise: true },
    { name: 'SLA Guarantee', starter: false, pro: false, enterprise: true }
  ];

  const plans = [
    { name: 'Starter', price: '$9', period: '/month' },
    { name: 'Professional', price: '$29', period: '/month', popular: true },
    { name: 'Enterprise', price: '$99', period: '/month' }
  ];

  const renderFeatureValue = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <Check className="w-4 h-4 text-green-500 mx-auto" />
      ) : (
        <X className="w-4 h-4 text-gray-400 mx-auto" />
      );
    }
    return <span className="text-sm">{value}</span>;
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Compare Plans</h2>
          <p className="text-muted-foreground">
            See what's included in each plan and choose the best option for you
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left p-6 font-medium">Features</th>
                  {plans.map((plan, index) => (
                    <th key={index} className="text-center p-6">
                      <div className="space-y-2">
                        {plan.popular && (
                          <Badge variant="secondary" className="text-xs">Most Popular</Badge>
                        )}
                        <h4>{plan.name}</h4>
                        <div>
                          <span className="text-2xl text-primary">{plan.price}</span>
                          <span className="text-muted-foreground text-sm">{plan.period}</span>
                        </div>
                        <Button 
                          size="sm" 
                          variant={plan.popular ? 'default' : 'outline'}
                          className="w-full"
                        >
                          Choose Plan
                        </Button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-medium">{feature.name}</td>
                    <td className="p-4 text-center">
                      {renderFeatureValue(feature.starter)}
                    </td>
                    <td className="p-4 text-center">
                      {renderFeatureValue(feature.pro)}
                    </td>
                    <td className="p-4 text-center">
                      {renderFeatureValue(feature.enterprise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}

// Price List Block Type 3 - Service Pricing Menu
export function PriceListBlock3() {
  const [activeCategory, setActiveCategory] = useState('design');

  const categories = [
    { id: 'design', name: 'Design Services', icon: <Star className="w-4 h-4" /> },
    { id: 'development', name: 'Development', icon: <Rocket className="w-4 h-4" /> },
    { id: 'marketing', name: 'Marketing', icon: <Target className="w-4 h-4" /> },
    { id: 'consulting', name: 'Consulting', icon: <Users className="w-4 h-4" /> }
  ];

  const services = {
    design: [
      { name: 'Logo Design', price: 299, duration: '3-5 days', description: 'Custom logo with 3 concepts and unlimited revisions' },
      { name: 'Website Design', price: 1299, duration: '1-2 weeks', description: 'Complete website design with mobile responsiveness' },
      { name: 'Brand Identity', price: 899, duration: '1 week', description: 'Logo, colors, typography, and brand guidelines' },
      { name: 'UI/UX Design', price: 1599, duration: '2-3 weeks', description: 'User interface and experience design for apps' }
    ],
    development: [
      { name: 'Landing Page', price: 599, duration: '3-7 days', description: 'Single page website with contact form' },
      { name: 'Business Website', price: 1899, duration: '2-3 weeks', description: 'Multi-page website with CMS' },
      { name: 'E-commerce Store', price: 2999, duration: '3-4 weeks', description: 'Full online store with payment integration' },
      { name: 'Web Application', price: 4999, duration: '4-8 weeks', description: 'Custom web app with user authentication' }
    ],
    marketing: [
      { name: 'SEO Audit', price: 199, duration: '2-3 days', description: 'Complete website SEO analysis and recommendations' },
      { name: 'Social Media Setup', price: 399, duration: '1 week', description: 'Profile setup and content strategy for 3 platforms' },
      { name: 'PPC Campaign', price: 799, duration: 'Ongoing', description: 'Google Ads campaign setup and management' },
      { name: 'Content Strategy', price: 999, duration: '1-2 weeks', description: '3-month content calendar and strategy' }
    ],
    consulting: [
      { name: 'Strategy Session', price: 149, duration: '1 hour', description: 'One-on-one consultation call' },
      { name: 'Business Audit', price: 499, duration: '1 week', description: 'Complete business analysis and recommendations' },
      { name: 'Growth Plan', price: 899, duration: '2 weeks', description: '6-month growth strategy and implementation plan' },
      { name: 'Team Training', price: 1299, duration: '1 day', description: 'On-site or virtual team training session' }
    ]
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Our Services</h2>
          <p className="text-muted-foreground">
            Professional services with transparent pricing and clear deliverables
          </p>
        </div>

        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            {categories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="flex items-center gap-2"
              >
                {category.icon}
                <span className="hidden sm:inline">{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services[category.id].map((service, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="mb-2">{service.name}</h4>
                        <p className="text-muted-foreground text-sm mb-2">
                          {service.description}
                        </p>
                        <Badge variant="outline" className="text-xs">
                          {service.duration}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl text-primary">${service.price}</div>
                      </div>
                    </div>
                    <Button className="w-full">
                      Get Started
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="text-center mt-12">
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50">
            <h3 className="mb-4">Need Something Custom?</h3>
            <p className="text-muted-foreground mb-6">
              We offer custom packages tailored to your specific needs and budget.
            </p>
            <Button>
              Request Custom Quote
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Price List Block Type 4 - Usage-Based Pricing
export function PriceListBlock4() {
  const [selectedTier, setSelectedTier] = useState('pro');

  const tiers = [
    {
      id: 'starter',
      name: 'Starter',
      basePrice: 0,
      description: 'Perfect for trying out our service',
      included: '1,000 requests/month',
      overage: '$0.10 per additional 100 requests',
      features: ['Basic API access', 'Email support', 'Community forum']
    },
    {
      id: 'pro',
      name: 'Professional',
      basePrice: 49,
      description: 'For growing businesses',
      included: '10,000 requests/month',
      overage: '$0.08 per additional 100 requests',
      features: ['Full API access', 'Priority support', 'Advanced analytics', 'Webhooks']
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      basePrice: 199,
      description: 'For high-volume applications',
      included: '100,000 requests/month',
      overage: '$0.05 per additional 100 requests',
      features: ['Unlimited API access', 'Dedicated support', 'Custom analytics', 'SLA guarantee', 'Custom integrations']
    }
  ];

  const usageExamples = [
    { requests: 1000, starter: 0, pro: 49, enterprise: 199 },
    { requests: 5000, starter: 32, pro: 49, enterprise: 199 },
    { requests: 15000, starter: 112, pro: 89, enterprise: 199 },
    { requests: 50000, starter: 392, pro: 369, enterprise: 199 },
    { requests: 150000, starter: 1192, pro: 969, enterprise: 449 }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Usage-Based Pricing</h2>
          <p className="text-muted-foreground">
            Pay only for what you use. Scale up or down anytime without commitments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {tiers.map((tier) => (
            <Card 
              key={tier.id} 
              className={`p-6 cursor-pointer transition-all ${
                selectedTier === tier.id ? 'ring-2 ring-primary shadow-lg' : ''
              }`}
              onClick={() => setSelectedTier(tier.id)}
            >
              <div className="text-center mb-6">
                <h3 className="mb-2">{tier.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {tier.description}
                </p>
                <div className="mb-4">
                  <span className="text-3xl text-primary">${tier.basePrice}</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Includes {tier.included}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {tier.overage}
                </p>
              </div>

              <div className="space-y-2 mb-6">
                {tier.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className="w-full"
                variant={selectedTier === tier.id ? 'default' : 'outline'}
              >
                Choose {tier.name}
              </Button>
            </Card>
          ))}
        </div>

        <Card className="p-6">
          <h4 className="mb-6 text-center">Pricing Calculator</h4>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Monthly Requests</th>
                  <th className="text-center p-3">Starter</th>
                  <th className="text-center p-3">Professional</th>
                  <th className="text-center p-3">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {usageExamples.map((example, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-medium">{example.requests.toLocaleString()}</td>
                    <td className="p-3 text-center">${example.starter}</td>
                    <td className="p-3 text-center">${example.pro}</td>
                    <td className="p-3 text-center">${example.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground text-center mt-4">
            All prices shown are monthly. No setup fees or long-term contracts required.
          </p>
        </Card>
      </div>
    </section>
  );
}