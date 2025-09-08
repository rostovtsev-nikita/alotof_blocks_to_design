import React from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { ArrowRight, Quote, Calendar, User, Clock } from 'lucide-react';

// Narrative Block Type 1 - Story Timeline
export function NarrativeBlock1() {
  const timelineSteps = [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'Started with a simple idea to make technology more accessible to everyone.',
      highlight: 'Founded'
    },
    {
      year: '2021',
      title: 'First Breakthrough',
      description: 'Launched our first product and gained 1,000 users in the first month.',
      highlight: '1K Users'
    },
    {
      year: '2022',
      title: 'Rapid Growth',
      description: 'Expanded internationally and reached 100,000 active users worldwide.',
      highlight: '100K Users'
    },
    {
      year: '2023',
      title: 'Innovation Focus',
      description: 'Introduced AI-powered features that revolutionized user experience.',
      highlight: 'AI Launch'
    },
    {
      year: '2024',
      title: 'Future Vision',
      description: 'Building towards our goal of empowering 10 million creators globally.',
      highlight: 'Scale Up'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Our Journey</Badge>
          <h2 className="mb-4">The Story Behind Our Success</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From humble beginnings to global impact, discover how we've grown 
            and evolved to serve millions of users worldwide.
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>
          
          <div className="space-y-12">
            {timelineSteps.map((step, index) => (
              <div key={index} className="relative flex items-center">
                <div className={`flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <Card className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-2 mb-2 justify-end">
                      <Badge variant="outline">{step.highlight}</Badge>
                      <span className="text-2xl text-primary">{step.year}</span>
                    </div>
                    <h3 className="mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </Card>
                </div>
                
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-lg z-10">
                </div>
                
                {index % 2 === 1 && (
                  <div className="flex-1 pl-8">
                    <div className="w-8 h-8"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Narrative Block Type 2 - Blog Post Style
export function NarrativeBlock2() {
  return (
    <article className="py-16 px-4 bg-background">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>March 15, 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Sarah Johnson</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>5 min read</span>
            </div>
          </div>
          <h1 className="mb-4">
            How We Transformed Customer Experience Through Innovation
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Discover the journey that led us to revolutionize how businesses 
            connect with their customers, creating meaningful relationships that drive growth.
          </p>
        </header>

        <div className="mb-8">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
            alt="Team collaboration"
            className="w-full h-64 object-cover rounded-lg"
          />
        </div>

        <div className="prose prose-lg max-w-none">
          <p>
            In today's rapidly evolving digital landscape, customer experience has become 
            the defining factor that separates successful businesses from those that struggle. 
            Our journey began three years ago when we noticed a fundamental disconnect between 
            what customers expected and what businesses were delivering.
          </p>

          <h3>The Challenge We Faced</h3>
          <p>
            Traditional customer service tools were built for a different era. They were 
            clunky, reactive, and failed to capture the nuanced needs of modern consumers. 
            We knew there had to be a better way to bridge this gap.
          </p>

          <blockquote className="border-l-4 border-primary pl-6 my-8 italic text-lg">
            "The best customer experiences are built on understanding, not assumptions. 
            We set out to create tools that truly listen."
            <footer className="text-sm text-muted-foreground mt-2">
              — Alex Chen, Co-founder
            </footer>
          </blockquote>

          <h3>Our Solution</h3>
          <p>
            We developed an AI-powered platform that doesn't just respond to customer 
            inquiries—it anticipates them. By analyzing patterns in customer behavior, 
            our system helps businesses proactively address concerns before they become problems.
          </p>

          <p>
            The results speak for themselves: companies using our platform have seen 
            a 40% reduction in support tickets and a 60% increase in customer satisfaction scores.
          </p>

          <div className="bg-gray-50 p-6 rounded-lg my-8">
            <h4 className="mb-4">Key Takeaways</h4>
            <ul className="space-y-2">
              <li>Understanding beats assumptions every time</li>
              <li>Proactive support creates better experiences than reactive support</li>
              <li>Technology should amplify human connection, not replace it</li>
              <li>Small improvements compound into transformative results</li>
            </ul>
          </div>
        </div>

        <footer className="border-t border-gray-200 pt-8 mt-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face"
                alt="Sarah Johnson"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="font-medium">Sarah Johnson</div>
                <div className="text-sm text-muted-foreground">Product Manager</div>
              </div>
            </div>
            <Button>
              Read More Articles
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </footer>
      </div>
    </article>
  );
}

// Narrative Block Type 3 - Hero Story
export function NarrativeBlock3() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-6 bg-white/10 text-white border-white/20">
              Our Mission
            </Badge>
            <h1 className="text-4xl lg:text-5xl mb-6 leading-tight">
              Empowering Dreams, 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                {" "}One Story at a Time
              </span>
            </h1>
            <div className="space-y-6 text-lg leading-relaxed text-blue-100">
              <p>
                Every great achievement begins with someone willing to take the first step. 
                Our platform was born from the belief that everyone deserves the tools 
                to turn their vision into reality.
              </p>
              <p>
                From solo entrepreneurs to growing teams, we've witnessed countless 
                transformations. Each success story fuels our commitment to innovation 
                and drives us to build better solutions.
              </p>
              <p>
                Today, over 2 million creators trust us to help them build, grow, 
                and scale their businesses. But we're just getting started.
              </p>
            </div>
            <div className="flex gap-4 mt-8">
              <Button size="lg" className="bg-white text-purple-900 hover:bg-gray-100">
                Start Your Journey
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                View Success Stories
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative z-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=600&fit=crop"
                alt="Team collaboration"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-lg transform rotate-6 scale-105"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-3xl mb-2">2M+</div>
            <div className="text-blue-200">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">150+</div>
            <div className="text-blue-200">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">99.9%</div>
            <div className="text-blue-200">Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Narrative Block Type 4 - Customer Success Story
export function NarrativeBlock4() {
  return (
    <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Success Story</Badge>
          <h2 className="mb-4">From Startup to Scale</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            How TechCorp increased their efficiency by 300% and scaled from 
            10 to 100 employees in just 18 months
          </p>
        </div>

        <Card className="p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-start gap-4 mb-6">
                <Quote className="w-8 h-8 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-xl leading-relaxed mb-4">
                    "Before finding this platform, our team was drowning in manual processes. 
                    We were spending more time on administrative tasks than actually building 
                    our product. The transformation has been incredible."
                  </p>
                  <p className="text-muted-foreground mb-6">
                    When TechCorp first approached us, they were a scrappy startup with 
                    big dreams but limited resources. Their team of 10 was struggling to 
                    keep up with growing demand while maintaining quality.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl text-green-600 mb-1">300%</div>
                  <div className="text-sm text-muted-foreground">Efficiency Increase</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl text-blue-600 mb-1">18 mo</div>
                  <div className="text-sm text-muted-foreground">Time to Scale</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl text-purple-600 mb-1">90%</div>
                  <div className="text-sm text-muted-foreground">Cost Reduction</div>
                </div>
              </div>

              <div className="space-y-4">
                <h4>The Challenge</h4>
                <p className="text-muted-foreground">
                  TechCorp's rapid growth was becoming their biggest obstacle. Manual processes 
                  that worked for a team of 5 were breaking down at 10 people, and they knew 
                  traditional solutions wouldn't scale to their goal of 100+ employees.
                </p>

                <h4>The Solution</h4>
                <p className="text-muted-foreground">
                  Our automated workflow platform eliminated bottlenecks and created seamless 
                  collaboration channels. Within weeks, their team productivity soared, and 
                  they could focus on what they do best: innovation.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="text-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                  alt="Mike Chen, CEO of TechCorp"
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <div className="font-medium">Mike Chen</div>
                <div className="text-sm text-muted-foreground">CEO, TechCorp</div>
              </div>

              <Card className="p-4 bg-gradient-to-br from-gray-50 to-gray-100">
                <h4 className="mb-3">Company Overview</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Industry:</span>
                    <span>SaaS Technology</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Founded:</span>
                    <span>2022</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Employees:</span>
                    <span>10 → 100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Revenue Growth:</span>
                    <span>500%</span>
                  </div>
                </div>
              </Card>

              <Button className="w-full">
                Read Full Case Study
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}