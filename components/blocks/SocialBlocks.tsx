import React from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Github,
  MessageCircle,
  Heart,
  Share2,
  ExternalLink,
  Users,
  TrendingUp
} from 'lucide-react';

// Social Block Type 1 - Social Media Links
export function SocialBlock1() {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: <Facebook className="w-5 h-5" />,
      followers: '12.5K',
      color: 'bg-blue-600 hover:bg-blue-700',
      url: '#'
    },
    {
      name: 'Twitter',
      icon: <Twitter className="w-5 h-5" />,
      followers: '8.2K',
      color: 'bg-blue-400 hover:bg-blue-500',
      url: '#'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-5 h-5" />,
      followers: '15.7K',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
      url: '#'
    },
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      followers: '5.3K',
      color: 'bg-blue-700 hover:bg-blue-800',
      url: '#'
    },
    {
      name: 'YouTube',
      icon: <Youtube className="w-5 h-5" />,
      followers: '3.1K',
      color: 'bg-red-600 hover:bg-red-700',
      url: '#'
    },
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      followers: '2.8K',
      color: 'bg-gray-800 hover:bg-gray-900',
      url: '#'
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Connect With Us</h2>
          <p className="text-muted-foreground">
            Follow us on social media for the latest updates and behind-the-scenes content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialLinks.map((social, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow group">
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-full text-white ${social.color} transition-colors`}>
                  {social.icon}
                </div>
                <div>
                  <h4>{social.name}</h4>
                  <p className="text-muted-foreground">{social.followers} followers</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              >
                Follow
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-2xl mb-2">50K+</div>
              <div className="text-muted-foreground">Total Followers</div>
            </div>
            <div>
              <div className="text-2xl mb-2">95%</div>
              <div className="text-muted-foreground">Engagement Rate</div>
            </div>
            <div>
              <div className="text-2xl mb-2">Daily</div>
              <div className="text-muted-foreground">Fresh Content</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Social Block Type 2 - Social Media Feed
export function SocialBlock2() {
  const socialPosts = [
    {
      platform: 'instagram',
      icon: <Instagram className="w-4 h-4" />,
      author: '@ourcompany',
      time: '2h ago',
      content: 'Behind the scenes of our latest product photoshoot! 📸✨',
      image: 'https://images.unsplash.com/photo-1593873515742-2cbca56823b4?w=400&h=400&fit=crop',
      likes: 142,
      comments: 23
    },
    {
      platform: 'twitter',
      icon: <Twitter className="w-4 h-4" />,
      author: '@ourcompany',
      time: '4h ago',
      content: 'Excited to announce our partnership with @techpartner! This collaboration will bring amazing new features to our platform. 🚀',
      image: null,
      likes: 89,
      comments: 12
    },
    {
      platform: 'linkedin',
      icon: <Linkedin className="w-4 h-4" />,
      author: 'Our Company',
      time: '1d ago',
      content: 'Thrilled to share that we\'ve reached 10,000 happy customers! Thank you for trusting us with your business needs.',
      image: 'https://images.unsplash.com/photo-1732635458479-0c4df13593b7?w=400&h=400&fit=crop',
      likes: 256,
      comments: 45
    },
    {
      platform: 'facebook',
      icon: <Facebook className="w-4 h-4" />,
      author: 'Our Company',
      time: '2d ago',
      content: 'Join us for our upcoming webinar on "Future of Digital Transformation" this Friday at 2 PM EST. Link in bio!',
      image: null,
      likes: 78,
      comments: 18
    }
  ];

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'instagram': return 'text-pink-500';
      case 'twitter': return 'text-blue-400';
      case 'linkedin': return 'text-blue-700';
      case 'facebook': return 'text-blue-600';
      default: return 'text-gray-500';
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Social Feed</Badge>
          <h2 className="mb-4">Latest from Our Social Media</h2>
          <p className="text-muted-foreground">
            Stay updated with our latest posts and announcements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialPosts.map((post, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-full bg-gray-100 ${getPlatformColor(post.platform)}`}>
                  {post.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{post.author}</span>
                    <span className="text-sm text-muted-foreground">{post.time}</span>
                  </div>
                </div>
              </div>

              <p className="mb-4 leading-relaxed">{post.content}</p>

              {post.image && (
                <div className="mb-4">
                  <ImageWithFallback
                    src={post.image}
                    alt="Social media post"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-green-500 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
                <Button variant="ghost" size="sm">
                  View Post
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button>
            Follow All Our Channels
          </Button>
        </div>
      </div>
    </section>
  );
}

// Social Block Type 3 - Team Social Profiles
export function SocialBlock3() {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      bio: 'Passionate about building products that make a difference',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      social: {
        twitter: '@sarahjohnson',
        linkedin: '/in/sarahjohnson',
        github: 'sarahj'
      }
    },
    {
      name: 'Mike Chen',
      role: 'CTO',
      bio: 'Full-stack developer with 10+ years of experience',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      social: {
        twitter: '@mikechen',
        linkedin: '/in/mikechen',
        github: 'mchen'
      }
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      bio: 'Creating beautiful and intuitive user experiences',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      social: {
        twitter: '@emilyrodriguez',
        linkedin: '/in/emilyrodriguez',
        instagram: '@emily_designs'
      }
    },
    {
      name: 'Alex Kim',
      role: 'Marketing Director',
      bio: 'Storyteller and growth hacker',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      social: {
        twitter: '@alexkim',
        linkedin: '/in/alexkim',
        instagram: '@alexkimmarketing'
      }
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground">
            Connect with the people behind our success
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
              <div className="mb-4">
                <ImageWithFallback
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="mb-1">{member.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </div>

              <div className="flex justify-center gap-2">
                {member.social.twitter && (
                  <Button variant="ghost" size="sm" className="p-2">
                    <Twitter className="w-4 h-4 text-blue-400" />
                  </Button>
                )}
                {member.social.linkedin && (
                  <Button variant="ghost" size="sm" className="p-2">
                    <Linkedin className="w-4 h-4 text-blue-700" />
                  </Button>
                )}
                {member.social.github && (
                  <Button variant="ghost" size="sm" className="p-2">
                    <Github className="w-4 h-4 text-gray-800" />
                  </Button>
                )}
                {member.social.instagram && (
                  <Button variant="ghost" size="sm" className="p-2">
                    <Instagram className="w-4 h-4 text-pink-500" />
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <h3 className="mb-4">Want to Join Our Team?</h3>
          <p className="text-muted-foreground mb-6">
            We're always looking for talented individuals to join our growing team
          </p>
          <Button>
            View Open Positions
          </Button>
        </div>
      </div>
    </section>
  );
}

// Social Block Type 4 - Social Proof & Reviews
export function SocialBlock4() {
  const socialProof = [
    {
      type: 'review',
      platform: 'twitter',
      author: '@startupfounder',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
      content: 'Just implemented @ourcompany\'s solution and it\'s incredible! Productivity increased by 40% in just one week. Highly recommended! 🚀',
      time: '2 days ago',
      verified: true
    },
    {
      type: 'mention',
      platform: 'linkedin',
      author: 'Jessica Wang, CEO',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face',
      content: 'Outstanding customer service and product quality. Our team loves using this platform for our daily workflows.',
      time: '1 week ago',
      verified: true
    },
    {
      type: 'review',
      platform: 'instagram',
      author: '@techreviewguru',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
      content: 'Game-changer for small businesses! The analytics feature alone is worth the investment. Check out my full review on my blog.',
      time: '3 days ago',
      verified: false
    },
    {
      type: 'mention',
      platform: 'twitter',
      author: '@productmanager',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
      content: 'Finally found a platform that understands our needs. The integration capabilities are exactly what we were looking for.',
      time: '5 days ago',
      verified: true
    }
  ];

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'twitter': return <Twitter className="w-4 h-4 text-blue-400" />;
      case 'linkedin': return <Linkedin className="w-4 h-4 text-blue-700" />;
      case 'instagram': return <Instagram className="w-4 h-4 text-pink-500" />;
      case 'facebook': return <Facebook className="w-4 h-4 text-blue-600" />;
      default: return <MessageCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Social Proof</Badge>
          <h2 className="mb-4">What People Are Saying</h2>
          <p className="text-muted-foreground">
            See how our customers share their experiences on social media
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialProof.map((item, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <ImageWithFallback
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {getPlatformIcon(item.platform)}
                    <span className="font-medium text-sm">{item.author}</span>
                    {item.verified && (
                      <Badge variant="secondary" className="text-xs">Verified</Badge>
                    )}
                    <span className="text-xs text-muted-foreground ml-auto">{item.time}</span>
                  </div>
                  <p className="text-sm leading-relaxed mb-3">{item.content}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-red-500 transition-colors">
                        <Heart className="w-3 h-3" />
                        <span className="text-xs">Like</span>
                      </button>
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-blue-500 transition-colors">
                        <MessageCircle className="w-3 h-3" />
                        <span className="text-xs">Reply</span>
                      </button>
                      <button className="flex items-center gap-1 text-muted-foreground hover:text-green-500 transition-colors">
                        <Share2 className="w-3 h-3" />
                        <span className="text-xs">Share</span>
                      </button>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs">
                      View Original
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          <Card className="p-6 text-center">
            <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl mb-1">50K+</div>
            <div className="text-sm text-muted-foreground">Social Followers</div>
          </Card>
          <Card className="p-6 text-center">
            <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl mb-1">95%</div>
            <div className="text-sm text-muted-foreground">Positive Mentions</div>
          </Card>
          <Card className="p-6 text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl mb-1">10K+</div>
            <div className="text-sm text-muted-foreground">Likes Per Month</div>
          </Card>
          <Card className="p-6 text-center">
            <Share2 className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl mb-1">2.5K</div>
            <div className="text-sm text-muted-foreground">Shares Per Month</div>
          </Card>
        </div>

        <div className="text-center mt-8">
          <Button>
            Join the Conversation
          </Button>
        </div>
      </div>
    </section>
  );
}