import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { 
  FileText, 
  Upload, 
  Check, 
  Clock,
  User,
  Mail,
  Phone,
  Building,
  Calendar,
  DollarSign,
  Award,
  GraduationCap,
  Briefcase,
  MapPin,
  FileUp,
  Send,
  ArrowRight,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

// Application Block Type 1 - Job Application Form
export function ApplicationBlock1() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    // Position Details
    position: '',
    department: '',
    availableStart: '',
    salaryExpectation: '',
    // Experience
    experience: '',
    education: '',
    skills: '',
    // Additional
    coverLetter: '',
    portfolio: '',
    references: ''
  });

  const totalSteps = 4;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Application submitted:', formData);
    setCurrentStep(5); // Success step
  };

  const positions = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Product Manager',
    'UI/UX Designer',
    'Data Scientist',
    'DevOps Engineer',
    'Marketing Manager'
  ];

  const departments = [
    'Engineering',
    'Product',
    'Design',
    'Marketing',
    'Sales',
    'Operations',
    'Human Resources'
  ];

  if (currentStep === 5) {
    return (
      <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="mb-4">Application Submitted Successfully!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for your application. We've received your information and will review it shortly. 
              You should receive a confirmation email within the next few minutes.
            </p>
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="mb-2">What's Next?</h4>
                <ul className="text-sm text-muted-foreground space-y-1 text-left">
                  <li>• We'll review your application within 2-3 business days</li>
                  <li>• If you're a good fit, we'll contact you for a phone screening</li>
                  <li>• Successful candidates will be invited for technical interviews</li>
                  <li>• Final round includes team interviews and culture fit assessment</li>
                </ul>
              </div>
              <Button onClick={() => {
                setCurrentStep(1);
                setFormData({
                  firstName: '',
                  lastName: '',
                  email: '',
                  phone: '',
                  address: '',
                  position: '',
                  department: '',
                  availableStart: '',
                  salaryExpectation: '',
                  experience: '',
                  education: '',
                  skills: '',
                  coverLetter: '',
                  portfolio: '',
                  references: ''
                });
              }}>
                Submit Another Application
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Join Our Team</h2>
          <p className="text-muted-foreground">
            We're looking for talented individuals to join our growing team
          </p>
        </div>

        <Card className="p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
              <span className="text-sm text-muted-foreground">
                {Math.round((currentStep / totalSteps) * 100)}% Complete
              </span>
            </div>
            <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-6">
                  <User className="w-5 h-5 text-blue-500" />
                  <h3>Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    rows={2}
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Position Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-6">
                  <Briefcase className="w-5 h-5 text-green-500" />
                  <h3>Position Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="position">Desired Position *</Label>
                    <Select value={formData.position} onValueChange={(value) => setFormData({...formData, position: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a position" />
                      </SelectTrigger>
                      <SelectContent>
                        {positions.map((position) => (
                          <SelectItem key={position} value={position}>{position}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="availableStart">Available Start Date</Label>
                    <Input
                      id="availableStart"
                      type="date"
                      value={formData.availableStart}
                      onChange={(e) => setFormData({...formData, availableStart: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="salaryExpectation">Salary Expectation</Label>
                    <Input
                      id="salaryExpectation"
                      placeholder="e.g., $80,000 - $100,000"
                      value={formData.salaryExpectation}
                      onChange={(e) => setFormData({...formData, salaryExpectation: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Experience & Education */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-6">
                  <GraduationCap className="w-5 h-5 text-purple-500" />
                  <h3>Experience & Education</h3>
                </div>

                <div>
                  <Label htmlFor="experience">Work Experience *</Label>
                  <Textarea
                    id="experience"
                    rows={4}
                    placeholder="Describe your relevant work experience..."
                    value={formData.experience}
                    onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="education">Education</Label>
                  <Textarea
                    id="education"
                    rows={3}
                    placeholder="Describe your educational background..."
                    value={formData.education}
                    onChange={(e) => setFormData({...formData, education: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="skills">Key Skills</Label>
                  <Textarea
                    id="skills"
                    rows={3}
                    placeholder="List your key skills and technologies..."
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Additional Information */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2 mb-6">
                  <FileText className="w-5 h-5 text-orange-500" />
                  <h3>Additional Information</h3>
                </div>

                <div>
                  <Label htmlFor="coverLetter">Cover Letter</Label>
                  <Textarea
                    id="coverLetter"
                    rows={5}
                    placeholder="Tell us why you're interested in this position..."
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="portfolio">Portfolio/Website URL</Label>
                  <Input
                    id="portfolio"
                    placeholder="https://your-portfolio.com"
                    value={formData.portfolio}
                    onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="references">References</Label>
                  <Textarea
                    id="references"
                    rows={3}
                    placeholder="Professional references (optional)..."
                    value={formData.references}
                    onChange={(e) => setFormData({...formData, references: e.target.value})}
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="mb-2">Resume Upload</h4>
                  <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center">
                    <Upload className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Drag and drop your resume here, or click to browse
                    </p>
                    <Button variant="outline" size="sm">
                      <FileUp className="w-4 h-4 mr-2" />
                      Choose File
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              {currentStep < totalSteps ? (
                <Button type="button" onClick={nextStep}>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit">
                  Submit Application
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}

// Application Block Type 2 - Simple Contact Application
export function ApplicationBlock2() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    priority: 'medium',
    department: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        priority: 'medium',
        department: ''
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h3 className="mb-4">Message Sent Successfully!</h3>
            <p className="text-muted-foreground">
              Thank you for contacting us. We'll get back to you within 24 hours.
            </p>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Get in Touch</h2>
          <p className="text-muted-foreground">
            Have a question or want to work with us? Send us a message and we'll respond promptly.
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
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
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="department">Department</Label>
                <Select value={formData.department} onValueChange={(value) => setFormData({...formData, department: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="support">Support</SelectItem>
                    <SelectItem value="billing">Billing</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Priority Level</Label>
                <RadioGroup value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <div className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="low" id="low" />
                      <Label htmlFor="low">Low</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medium" id="medium" />
                      <Label htmlFor="medium">Medium</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="high" id="high" />
                      <Label htmlFor="high">High</Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div>
              <Label htmlFor="subject">Subject *</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                required
              />
            </div>

            <div>
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
          </form>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <Mail className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h4 className="mb-1">Email</h4>
            <p className="text-sm text-muted-foreground">hello@company.com</p>
          </div>
          <div className="text-center">
            <Phone className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <h4 className="mb-1">Phone</h4>
            <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
          </div>
          <div className="text-center">
            <Clock className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <h4 className="mb-1">Hours</h4>
            <p className="text-sm text-muted-foreground">Mon-Fri 9AM-6PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Application Block Type 3 - Service Request Form
export function ApplicationBlock3() {
  const [formData, setFormData] = useState({
    serviceType: '',
    projectDescription: '',
    budget: '',
    timeline: '',
    requirements: []
  });

  const serviceTypes = [
    'Web Development',
    'Mobile App Development',
    'UI/UX Design',
    'Branding & Logo Design',
    'Digital Marketing',
    'SEO Services',
    'Content Creation',
    'Consulting'
  ];

  const requirements = [
    'Responsive Design',
    'E-commerce Functionality',
    'Content Management System',
    'SEO Optimization',
    'Social Media Integration',
    'Analytics Integration',
    'Multi-language Support',
    'Third-party API Integration'
  ];

  const handleRequirementChange = (requirement, checked) => {
    if (checked) {
      setFormData({
        ...formData,
        requirements: [...formData.requirements, requirement]
      });
    } else {
      setFormData({
        ...formData,
        requirements: formData.requirements.filter(r => r !== requirement)
      });
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Request a Service</h2>
          <p className="text-muted-foreground">
            Tell us about your project and we'll provide a detailed proposal
          </p>
        </div>

        <Card className="p-8">
          <form className="space-y-8">
            <div>
              <Label htmlFor="serviceType">Service Type *</Label>
              <Select value={formData.serviceType} onValueChange={(value) => setFormData({...formData, serviceType: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select the service you need" />
                </SelectTrigger>
                <SelectContent>
                  {serviceTypes.map((service) => (
                    <SelectItem key={service} value={service}>{service}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="projectDescription">Project Description *</Label>
              <Textarea
                id="projectDescription"
                rows={5}
                placeholder="Describe your project in detail..."
                value={formData.projectDescription}
                onChange={(e) => setFormData({...formData, projectDescription: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budget">Budget Range</Label>
                <Select value={formData.budget} onValueChange={(value) => setFormData({...formData, budget: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                    <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                    <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                    <SelectItem value="50k+">$50,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="timeline">Project Timeline</Label>
                <Select value={formData.timeline} onValueChange={(value) => setFormData({...formData, timeline: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="When do you need this done?" />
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
            </div>

            <div>
              <Label className="mb-4 block">Project Requirements</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {requirements.map((requirement) => (
                  <div key={requirement} className="flex items-center space-x-2">
                    <Checkbox
                      id={requirement}
                      checked={formData.requirements.includes(requirement)}
                      onCheckedChange={(checked) => handleRequirementChange(requirement, checked)}
                    />
                    <Label htmlFor={requirement} className="text-sm">{requirement}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-lg">
              <h4 className="mb-3">What happens next?</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">1</Badge>
                  <span>We'll review your request within 24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">2</Badge>
                  <span>Schedule a discovery call to discuss details</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">3</Badge>
                  <span>Receive a detailed proposal and timeline</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">4</Badge>
                  <span>Start your project once approved</span>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full">
              <Send className="w-4 h-4 mr-2" />
              Submit Request
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}