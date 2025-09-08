import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { 
  X, 
  Calendar, 
  Clock,
  MapPin,
  Phone,
  Mail,
  User,
  Building,
  CreditCard,
  FileText,
  Video,
  MessageSquare,
  Download,
  Share2,
  Star,
  CheckCircle
} from 'lucide-react';

// Modal Block Type 1 - Contact Form Modal
export function ModalBlock1() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    budget: '',
    timeline: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsOpen(false);
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      message: '',
      budget: '',
      timeline: ''
    });
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4">Ready to Get Started?</h2>
        <p className="text-muted-foreground mb-8">
          Contact us today to discuss your project and get a free consultation
        </p>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <MessageSquare className="w-5 h-5 mr-2" />
              Start Your Project
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tell Us About Your Project</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    placeholder="Company name"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="budget">Project Budget</Label>
                  <Select value={formData.budget} onValueChange={(value) => setFormData({...formData, budget: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                      <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                      <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                      <SelectItem value="50k+">$50,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="timeline">Preferred Timeline</Label>
                <Select value={formData.timeline} onValueChange={(value) => setFormData({...formData, timeline: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="When do you need this completed?" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asap">ASAP</SelectItem>
                    <SelectItem value="1-month">Within 1 month</SelectItem>
                    <SelectItem value="3-months">Within 3 months</SelectItem>
                    <SelectItem value="6-months">Within 6 months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message">Project Details *</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your project, goals, and requirements..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="terms" required />
                <Label htmlFor="terms" className="text-sm">
                  I agree to the Terms of Service and Privacy Policy
                </Label>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Send Message
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center">
            <Phone className="w-8 h-8 text-blue-500 mx-auto mb-4" />
            <h4 className="mb-2">Call Us</h4>
            <p className="text-muted-foreground">+1 (555) 123-4567</p>
          </div>
          <div className="text-center">
            <Mail className="w-8 h-8 text-green-500 mx-auto mb-4" />
            <h4 className="mb-2">Email Us</h4>
            <p className="text-muted-foreground">hello@company.com</p>
          </div>
          <div className="text-center">
            <MapPin className="w-8 h-8 text-red-500 mx-auto mb-4" />
            <h4 className="mb-2">Visit Us</h4>
            <p className="text-muted-foreground">123 Business St, City</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Modal Block Type 2 - Newsletter Signup Modal
export function ModalBlock2() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      setIsOpen(false);
      setSubscribed(false);
      setEmail('');
    }, 2000);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4">Stay Updated</h2>
        <p className="text-muted-foreground mb-8">
          Join thousands of professionals who get our latest insights delivered to their inbox
        </p>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Mail className="w-5 h-5 mr-2" />
              Subscribe to Newsletter
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            {!subscribed ? (
              <>
                <DialogHeader>
                  <DialogTitle>Join Our Newsletter</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div className="text-center">
                    <Mail className="w-16 h-16 text-purple-500 mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Get weekly insights, tips, and exclusive content delivered directly to your inbox.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Weekly industry insights</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Exclusive content & resources</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">Early access to new features</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">No spam, unsubscribe anytime</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubscribe} className="space-y-4">
                    <div>
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
                        Maybe Later
                      </Button>
                      <Button type="submit" className="flex-1">
                        Subscribe
                      </Button>
                    </div>
                  </form>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="mb-2">Welcome Aboard!</h3>
                <p className="text-muted-foreground">
                  Thank you for subscribing. Check your email for a confirmation message.
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <Card className="p-6">
            <FileText className="w-8 h-8 text-blue-500 mx-auto mb-4" />
            <h4 className="mb-2">Weekly Newsletter</h4>
            <p className="text-muted-foreground text-sm">
              Industry insights and trends delivered every Tuesday
            </p>
          </Card>
          <Card className="p-6">
            <Download className="w-8 h-8 text-green-500 mx-auto mb-4" />
            <h4 className="mb-2">Free Resources</h4>
            <p className="text-muted-foreground text-sm">
              Exclusive guides, templates, and tools for subscribers
            </p>
          </Card>
          <Card className="p-6">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
            <h4 className="mb-2">VIP Access</h4>
            <p className="text-muted-foreground text-sm">
              Be the first to know about new features and updates
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Modal Block Type 3 - Video Demo Modal
export function ModalBlock3() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4">See Our Platform in Action</h2>
        <p className="text-muted-foreground mb-8">
          Watch a 5-minute demo to see how our platform can transform your workflow
        </p>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Video className="w-5 h-5 mr-2" />
              Watch Demo Video
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Platform Demo - 5 Minutes</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="aspect-video bg-black rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-blue-900 to-purple-900">
                  <div className="text-center text-white">
                    <Video className="w-16 h-16 mx-auto mb-4" />
                    <h3 className="mb-2">Demo Video</h3>
                    <p>Click play to start the demo</p>
                    <Button className="mt-4" variant="secondary">
                      <Video className="w-4 h-4 mr-2" />
                      Play Video
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <div className="font-medium">5 Minutes</div>
                  <div className="text-sm text-muted-foreground">Quick overview</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <User className="w-6 h-6 text-green-500 mx-auto mb-2" />
                  <div className="font-medium">No Sign-up</div>
                  <div className="text-sm text-muted-foreground">Watch instantly</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <div className="font-medium">Key Features</div>
                  <div className="text-sm text-muted-foreground">All highlights</div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
                  Close
                </Button>
                <Button className="flex-1">
                  Start Free Trial
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <Card className="p-6 text-center">
            <div className="text-2xl mb-2">50K+</div>
            <div className="text-sm text-muted-foreground">Demo Views</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl mb-2">95%</div>
            <div className="text-sm text-muted-foreground">Positive Feedback</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl mb-2">5 min</div>
            <div className="text-sm text-muted-foreground">Average Duration</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Available</div>
          </Card>
        </div>
      </div>
    </section>
  );
}

// Modal Block Type 4 - Booking/Appointment Modal
export function ModalBlock4() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    notes: ''
  });

  const availableTimes = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ];

  const services = [
    'Initial Consultation',
    'Strategy Session',
    'Technical Review',
    'Project Planning',
    'Follow-up Meeting'
  ];

  const handleBooking = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', { ...formData, date: selectedDate, time: selectedTime });
    setIsOpen(false);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      notes: ''
    });
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="mb-4">Schedule a Consultation</h2>
        <p className="text-muted-foreground mb-8">
          Book a free 30-minute consultation to discuss your needs and see how we can help
        </p>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="lg">
              <Calendar className="w-5 h-5 mr-2" />
              Book Free Consultation
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Schedule Your Consultation</DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="service">Service Type</Label>
                  <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>{service}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Preferred Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="time">Preferred Time *</Label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a time" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTimes.map((time) => (
                        <SelectItem key={time} value={time}>{time}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Tell us about your project or any specific questions you have..."
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="mb-2">What to Expect:</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• 30-minute video call via Zoom or Google Meet</li>
                  <li>• Discussion of your project requirements</li>
                  <li>• Personalized recommendations</li>
                  <li>• Next steps and timeline proposal</li>
                  <li>• No obligation or pressure to commit</li>
                </ul>
              </div>

              <div className="flex gap-4">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  Book Consultation
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <Card className="p-6">
            <Clock className="w-8 h-8 text-blue-500 mx-auto mb-4" />
            <h4 className="mb-2">30-Minute Sessions</h4>
            <p className="text-muted-foreground text-sm">
              Focused discussions tailored to your needs
            </p>
          </Card>
          <Card className="p-6">
            <Video className="w-8 h-8 text-green-500 mx-auto mb-4" />
            <h4 className="mb-2">Video Meetings</h4>
            <p className="text-muted-foreground text-sm">
              Face-to-face conversations via Zoom or Google Meet
            </p>
          </Card>
          <Card className="p-6">
            <CheckCircle className="w-8 h-8 text-purple-500 mx-auto mb-4" />
            <h4 className="mb-2">No Commitment</h4>
            <p className="text-muted-foreground text-sm">
              Free consultation with no pressure to commit
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}