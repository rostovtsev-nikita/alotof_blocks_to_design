import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Play, 
  Pause, 
  Volume2, 
  Maximize, 
  Settings,
  PlayCircle,
  Clock,
  Eye,
  Share2,
  ThumbsUp,
  MessageSquare
} from 'lucide-react';

// Video Block Type 1 - Hero Video Player
export function VideoBlock1() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">See Our Product in Action</h2>
          <p className="text-muted-foreground">
            Watch how our solution transforms workflows and boosts productivity
          </p>
        </div>

        <Card className="overflow-hidden bg-black">
          <div className="relative aspect-video">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            />
            
            {/* Video overlay */}
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <Button
                size="lg"
                className="bg-white/20 hover:bg-white/30 text-white border-white/50 backdrop-blur-sm"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 ml-1" />
                )}
              </Button>
            </div>

            {/* Video controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-white hover:bg-white/20"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  <span className="text-sm">2:45 / 8:30</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                    <Volume2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                    <Settings className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                    <Maximize className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="w-full bg-white/30 rounded-full h-1 mt-2">
                <div className="bg-white rounded-full h-1 w-1/3"></div>
              </div>
            </div>

            {/* Duration badge */}
            <Badge className="absolute top-4 right-4 bg-black/70 text-white">
              8:30
            </Badge>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <div className="text-2xl mb-2">500K+</div>
            <div className="text-muted-foreground">Views</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">98%</div>
            <div className="text-muted-foreground">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl mb-2">4.9</div>
            <div className="text-muted-foreground">Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Video Block Type 2 - Video Grid/Playlist
export function VideoBlock2() {
  const [activeVideo, setActiveVideo] = useState(0);

  const videos = [
    {
      title: 'Getting Started Guide',
      duration: '5:24',
      views: '12K',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Learn the basics and get up and running in minutes'
    },
    {
      title: 'Advanced Features',
      duration: '8:15',
      views: '8.5K',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Unlock powerful features for advanced users'
    },
    {
      title: 'Best Practices',
      duration: '6:42',
      views: '15K',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Tips and tricks from our expert team'
    },
    {
      title: 'Troubleshooting',
      duration: '4:18',
      views: '6.2K',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Common issues and how to solve them'
    }
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="mb-4">Video Tutorials</h2>
          <p className="text-muted-foreground">
            Master our platform with step-by-step video guides
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main video player */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="relative aspect-video bg-black">
                <ImageWithFallback
                  src={videos[activeVideo].thumbnail}
                  alt={videos[activeVideo].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <PlayCircle className="w-16 h-16 text-white hover:scale-110 transition-transform cursor-pointer" />
                </div>
                <Badge className="absolute top-4 right-4 bg-black/70 text-white">
                  {videos[activeVideo].duration}
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="mb-2">{videos[activeVideo].title}</h3>
                <p className="text-muted-foreground mb-4">
                  {videos[activeVideo].description}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {videos[activeVideo].views} views
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {videos[activeVideo].duration}
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button>
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    Like
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Video playlist */}
          <div>
            <h4 className="mb-4">More Videos</h4>
            <div className="space-y-3">
              {videos.map((video, index) => (
                <Card
                  key={index}
                  className={`p-3 cursor-pointer transition-all hover:shadow-md ${
                    activeVideo === index ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setActiveVideo(index)}
                >
                  <div className="flex gap-3">
                    <div className="relative w-24 h-16 flex-shrink-0 bg-black rounded overflow-hidden">
                      <ImageWithFallback
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className="w-4 h-4 text-white" />
                      </div>
                      <span className="absolute bottom-1 right-1 text-xs text-white bg-black/70 px-1 rounded">
                        {video.duration}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-sm mb-1 line-clamp-2">{video.title}</h5>
                      <p className="text-xs text-muted-foreground">{video.views} views</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Video Block Type 3 - Testimonial Videos
export function VideoBlock3() {
  const testimonialVideos = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      company: 'TechCorp',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: 'This platform revolutionized our workflow and increased our productivity by 300%.',
      duration: '2:15'
    },
    {
      name: 'Michael Chen',
      role: 'CEO',
      company: 'StartupXYZ',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: 'The best investment we\'ve made for our business. Incredible ROI and support.',
      duration: '1:45'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager',
      company: 'InnovateLab',
      thumbnail: 'https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      quote: 'Our team collaboration improved dramatically. We can\'t imagine working without it.',
      duration: '3:20'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">Customer Stories</Badge>
          <h2 className="mb-4">Hear From Our Customers</h2>
          <p className="text-muted-foreground">
            Real stories from real customers about their success with our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialVideos.map((video, index) => (
            <Card key={index} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="relative aspect-video bg-black">
                <ImageWithFallback
                  src={video.thumbnail}
                  alt={`${video.name} testimonial`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <PlayCircle className="w-12 h-12 text-white cursor-pointer hover:scale-110 transition-transform" />
                </div>
                <Badge className="absolute top-2 right-2 bg-black/70 text-white text-xs">
                  {video.duration}
                </Badge>
              </div>
              <div className="p-6">
                <blockquote className="text-sm italic mb-4">
                  "{video.quote}"
                </blockquote>
                <div>
                  <div className="font-medium">{video.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {video.role} at {video.company}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button>
            View All Testimonials
          </Button>
        </div>
      </div>
    </section>
  );
}

// Video Block Type 4 - Live Stream/Webinar
export function VideoBlock4() {
  const [isLive, setIsLive] = useState(true);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            {isLive && (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <Badge variant="destructive">LIVE</Badge>
              </div>
            )}
          </div>
          <h2 className="mb-4">Weekly Product Demo</h2>
          <p className="text-muted-foreground">
            Join us every Thursday at 2 PM EST for live product demonstrations and Q&A
          </p>
        </div>

        <Card className="overflow-hidden">
          <div className="relative aspect-video bg-black">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1698273300841-d9aee5c58922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHBsYXllciUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTczMDgyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Live stream"
              className="w-full h-full object-cover"
            />
            
            {isLive ? (
              <div className="absolute inset-0 bg-black/30">
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-sm">LIVE</span>
                  <Badge variant="secondary" className="bg-black/50 text-white">
                    1,247 viewers
                  </Badge>
                </div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/70 rounded-lg p-3 mb-3">
                    <div className="text-white text-sm">
                      <strong>Sarah:</strong> How does the automation feature work?
                    </div>
                  </div>
                  <div className="bg-black/70 rounded-lg p-3">
                    <div className="text-white text-sm">
                      <strong>Mike:</strong> This looks amazing! When is the next release?
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center text-white">
                  <PlayCircle className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="mb-2">Stream Ended</h3>
                  <p className="text-sm opacity-75">Recording will be available soon</p>
                </div>
              </div>
            )}
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4>Next Session: Advanced Features Deep Dive</h4>
                <p className="text-muted-foreground text-sm">Thursday, Jan 18 at 2:00 PM EST</p>
              </div>
              <Button>
                Set Reminder
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
              <div className="text-center">
                <div className="text-lg mb-1">45 min</div>
                <div className="text-sm text-muted-foreground">Duration</div>
              </div>
              <div className="text-center">
                <div className="text-lg mb-1">Free</div>
                <div className="text-sm text-muted-foreground">Registration</div>
              </div>
              <div className="text-center">
                <div className="text-lg mb-1">Q&A</div>
                <div className="text-sm text-muted-foreground">Interactive</div>
              </div>
            </div>
          </div>
        </Card>

        <div className="text-center mt-8">
          <p className="text-muted-foreground mb-4">
            Missed a session? Watch previous recordings
          </p>
          <Button variant="outline">
            View Past Sessions
          </Button>
        </div>
      </div>
    </section>
  );
}