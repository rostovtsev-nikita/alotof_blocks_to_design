import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Checkbox } from '../ui/checkbox';
import { Star, MessageSquare, ThumbsUp, Send } from 'lucide-react';

// Feedback Block Type 1 - Simple Contact Form
export function FeedbackBlock1() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Send Us Your Feedback</h2>
          <p className="text-muted-foreground">
            We'd love to hear from you. Share your thoughts and suggestions.
          </p>
        </div>
        <Card className="p-8">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                placeholder="Tell us what you think..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>
            <Button className="w-full">
              <Send className="w-4 h-4 mr-2" />
              Send Feedback
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}

// Feedback Block Type 2 - Star Rating Form
export function FeedbackBlock2() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="max-w-xl mx-auto text-center">
        <div className="mb-8">
          <h2 className="mb-4">Rate Your Experience</h2>
          <p className="text-muted-foreground">
            How satisfied are you with our service?
          </p>
        </div>
        <Card className="p-8">
          <div className="mb-6">
            <div className="flex justify-center gap-2 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  className="transition-colors"
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  onClick={() => setRating(star)}
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= (hoveredRating || rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {rating === 0 && 'Click to rate'}
              {rating === 1 && 'Poor'}
              {rating === 2 && 'Fair'}
              {rating === 3 && 'Good'}
              {rating === 4 && 'Very Good'}
              {rating === 5 && 'Excellent'}
            </p>
          </div>
          <Textarea
            placeholder="Tell us more about your experience..."
            rows={4}
            className="mb-6"
          />
          <div className="flex items-center gap-2 mb-6">
            <Checkbox id="anonymous" />
            <Label htmlFor="anonymous" className="text-sm">
              Submit anonymously
            </Label>
          </div>
          <Button className="w-full" disabled={rating === 0}>
            Submit Rating
          </Button>
        </Card>
      </div>
    </section>
  );
}

// Feedback Block Type 3 - Multi-step Survey
export function FeedbackBlock3() {
  const [step, setStep] = useState(1);
  const [satisfaction, setSatisfaction] = useState('');
  const [improvements, setImprovements] = useState([]);
  
  const handleImprovementChange = (improvement, checked) => {
    if (checked) {
      setImprovements([...improvements, improvement]);
    } else {
      setImprovements(improvements.filter(item => item !== improvement));
    }
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Badge variant="secondary" className="mb-4">Step {step} of 3</Badge>
          <h2 className="mb-4">Help Us Improve</h2>
          <p className="text-muted-foreground">
            Your feedback helps us create better experiences
          </p>
        </div>
        <Card className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <Label className="text-base mb-4 block">How satisfied are you with our service?</Label>
                <RadioGroup value={satisfaction} onValueChange={setSatisfaction}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="very-satisfied" id="very-satisfied" />
                    <Label htmlFor="very-satisfied">Very Satisfied</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="satisfied" id="satisfied" />
                    <Label htmlFor="satisfied">Satisfied</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="neutral" id="neutral" />
                    <Label htmlFor="neutral">Neutral</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dissatisfied" id="dissatisfied" />
                    <Label htmlFor="dissatisfied">Dissatisfied</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="very-dissatisfied" id="very-dissatisfied" />
                    <Label htmlFor="very-dissatisfied">Very Dissatisfied</Label>
                  </div>
                </RadioGroup>
              </div>
              <Button 
                onClick={() => setStep(2)} 
                disabled={!satisfaction}
                className="w-full"
              >
                Next
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <Label className="text-base mb-4 block">What areas need improvement?</Label>
                <div className="space-y-3">
                  {['User Interface', 'Performance', 'Customer Support', 'Documentation', 'Features', 'Pricing'].map((item) => (
                    <div key={item} className="flex items-center space-x-2">
                      <Checkbox
                        id={item}
                        checked={improvements.includes(item)}
                        onCheckedChange={(checked) => handleImprovementChange(item, checked)}
                      />
                      <Label htmlFor={item}>{item}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1">
                  Next
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <Label htmlFor="final-comments" className="text-base mb-4 block">
                  Any additional comments?
                </Label>
                <Textarea
                  id="final-comments"
                  placeholder="Share any other thoughts or suggestions..."
                  rows={5}
                />
              </div>
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Back
                </Button>
                <Button className="flex-1">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Submit Survey
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}

// Feedback Block Type 4 - Quick Emoji Feedback
export function FeedbackBlock4() {
  const [selectedFeedback, setSelectedFeedback] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);

  const feedbackOptions = [
    { emoji: '😍', label: 'Love it!', value: 'love' },
    { emoji: '😊', label: 'Good', value: 'good' },
    { emoji: '😐', label: 'Okay', value: 'okay' },
    { emoji: '😞', label: 'Not great', value: 'bad' },
    { emoji: '😡', label: 'Terrible', value: 'terrible' }
  ];

  const handleFeedbackSelect = (value) => {
    setSelectedFeedback(value);
    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 3000);
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-purple-50 to-pink-50">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <MessageSquare className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="mb-2">Quick Feedback</h3>
          <p className="text-muted-foreground">
            How was your experience today?
          </p>
        </div>
        
        {!showThankYou ? (
          <Card className="p-6">
            <div className="flex justify-center gap-4 mb-6">
              {feedbackOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleFeedbackSelect(option.value)}
                  className={`p-3 rounded-full transition-all hover:scale-110 ${
                    selectedFeedback === option.value 
                      ? 'bg-purple-100 ring-2 ring-purple-500' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <span className="text-3xl">{option.emoji}</span>
                  <p className="text-xs mt-1">{option.label}</p>
                </button>
              ))}
            </div>
            {selectedFeedback && (
              <div className="mt-4">
                <Textarea 
                  placeholder="Tell us more (optional)..."
                  rows={3}
                  className="mb-4"
                />
                <Button size="sm">Submit</Button>
              </div>
            )}
          </Card>
        ) : (
          <Card className="p-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🙏</div>
              <h3 className="mb-2">Thank You!</h3>
              <p className="text-muted-foreground">
                Your feedback helps us improve
              </p>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}