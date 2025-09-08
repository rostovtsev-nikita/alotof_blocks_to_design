import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  ArrowLeft,
  RotateCcw,
  Star,
  Award,
  Brain,
  Target,
  Timer,
  TrendingUp
} from 'lucide-react';

// Quiz Block Type 1 - Product Recommendation Quiz
export function QuizBlock1() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 'company_size',
      question: 'What is the size of your company?',
      type: 'single',
      options: [
        { value: 'solo', label: 'Just me (Solo entrepreneur)' },
        { value: 'small', label: '2-10 employees' },
        { value: 'medium', label: '11-50 employees' },
        { value: 'large', label: '50+ employees' }
      ]
    },
    {
      id: 'budget',
      question: 'What is your monthly budget?',
      type: 'single',
      options: [
        { value: 'low', label: 'Under $50' },
        { value: 'medium', label: '$50 - $200' },
        { value: 'high', label: '$200 - $500' },
        { value: 'enterprise', label: '$500+' }
      ]
    },
    {
      id: 'features',
      question: 'Which features are most important to you?',
      type: 'multiple',
      options: [
        { value: 'analytics', label: 'Advanced Analytics' },
        { value: 'collaboration', label: 'Team Collaboration' },
        { value: 'integration', label: 'Third-party Integrations' },
        { value: 'automation', label: 'Workflow Automation' },
        { value: 'support', label: '24/7 Support' }
      ]
    },
    {
      id: 'priority',
      question: 'What is your main priority?',
      type: 'single',
      options: [
        { value: 'cost', label: 'Cost-effectiveness' },
        { value: 'features', label: 'Rich feature set' },
        { value: 'ease', label: 'Ease of use' },
        { value: 'scale', label: 'Scalability' }
      ]
    }
  ];

  const getRecommendation = () => {
    const { company_size, budget, priority } = answers;
    
    if (company_size === 'solo' && budget === 'low') {
      return {
        plan: 'Starter Plan',
        price: '$9/month',
        description: 'Perfect for solo entrepreneurs just getting started',
        features: ['5 Projects', '10GB Storage', 'Email Support', 'Basic Analytics']
      };
    } else if ((company_size === 'small' || company_size === 'medium') && (budget === 'medium' || budget === 'high')) {
      return {
        plan: 'Professional Plan',
        price: '$29/month',
        description: 'Ideal for growing teams and businesses',
        features: ['25 Projects', '100GB Storage', 'Priority Support', 'Advanced Analytics', 'Team Collaboration']
      };
    } else {
      return {
        plan: 'Enterprise Plan',
        price: '$99/month',
        description: 'For large organizations with advanced needs',
        features: ['Unlimited Projects', '1TB Storage', 'Dedicated Support', 'Custom Features', 'SLA Guarantee']
      };
    }
  };

  const handleAnswer = (questionId, value) => {
    const question = questions[currentQuestion];
    if (question.type === 'multiple') {
      const currentAnswers = answers[questionId] || [];
      if (currentAnswers.includes(value)) {
        setAnswers({
          ...answers,
          [questionId]: currentAnswers.filter(v => v !== value)
        });
      } else {
        setAnswers({
          ...answers,
          [questionId]: [...currentAnswers, value]
        });
      }
    } else {
      setAnswers({
        ...answers,
        [questionId]: value
      });
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResult) {
    const recommendation = getRecommendation();
    
    return (
      <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <div className="mb-6">
              <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="mb-2">Your Recommended Plan</h2>
              <p className="text-muted-foreground">
                Based on your answers, here's the perfect plan for you
              </p>
            </div>

            <Card className="p-6 mb-6 bg-gradient-to-r from-blue-50 to-purple-50">
              <h3 className="mb-2">{recommendation.plan}</h3>
              <div className="text-3xl text-primary mb-2">{recommendation.price}</div>
              <p className="text-muted-foreground mb-4">{recommendation.description}</p>
              
              <div className="space-y-2 mb-6">
                {recommendation.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 justify-center">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Button className="w-full mb-4">
                Start Free Trial
              </Button>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={resetQuiz}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake Quiz
              </Button>
              <Button variant="outline">
                Compare All Plans
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const question = questions[currentQuestion];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Find Your Perfect Plan</h2>
          <p className="text-muted-foreground">
            Answer a few questions to get a personalized recommendation
          </p>
        </div>

        <Card className="p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round(progress)}% complete
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="mb-8">
            <h3 className="mb-6">{question.question}</h3>
            
            {question.type === 'single' ? (
              <RadioGroup
                value={answers[question.id] || ''}
                onValueChange={(value) => handleAnswer(question.id, value)}
              >
                <div className="space-y-3">
                  {question.options.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            ) : (
              <div className="space-y-3">
                {question.options.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={option.value}
                      checked={(answers[question.id] || []).includes(option.value)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          handleAnswer(question.id, option.value);
                        } else {
                          const currentAnswers = answers[question.id] || [];
                          setAnswers({
                            ...answers,
                            [question.id]: currentAnswers.filter(v => v !== option.value)
                          });
                        }
                      }}
                    />
                    <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <Button
              onClick={nextQuestion}
              disabled={!answers[question.id] || (question.type === 'multiple' && (!answers[question.id] || answers[question.id].length === 0))}
            >
              {currentQuestion === questions.length - 1 ? 'Get Results' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

// Quiz Block Type 2 - Knowledge Quiz
export function QuizBlock2() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes

  const questions = [
    {
      id: 1,
      question: 'What does API stand for?',
      options: [
        'Application Programming Interface',
        'Advanced Programming Integration',
        'Automated Process Integration',
        'Application Process Interface'
      ],
      correct: 0
    },
    {
      id: 2,
      question: 'Which HTTP method is used to retrieve data?',
      options: ['POST', 'GET', 'PUT', 'DELETE'],
      correct: 1
    },
    {
      id: 3,
      question: 'What is the purpose of CSS?',
      options: [
        'To add interactivity to web pages',
        'To style and layout web pages',
        'To store data on the server',
        'To handle server-side logic'
      ],
      correct: 1
    },
    {
      id: 4,
      question: 'Which database type is MongoDB?',
      options: ['Relational', 'Graph', 'Document', 'Key-value'],
      correct: 2
    },
    {
      id: 5,
      question: 'What does the acronym CRUD stand for?',
      options: [
        'Create, Read, Update, Delete',
        'Create, Retrieve, Update, Destroy',
        'Copy, Read, Update, Delete',
        'Create, Read, Upgrade, Delete'
      ],
      correct: 0
    }
  ];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answerIndex
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.correct) {
        correct++;
      }
    });
    return correct;
  };

  const getScoreMessage = (score) => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return { message: 'Excellent!', color: 'text-green-600', icon: '🎉' };
    if (percentage >= 60) return { message: 'Good job!', color: 'text-blue-600', icon: '👍' };
    if (percentage >= 40) return { message: 'Not bad!', color: 'text-yellow-600', icon: '🙂' };
    return { message: 'Keep learning!', color: 'text-red-600', icon: '📚' };
  };

  React.useEffect(() => {
    if (!showResults && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setShowResults(true);
    }
  }, [timeLeft, showResults]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (showResults) {
    const score = calculateScore();
    const scoreInfo = getScoreMessage(score);
    
    return (
      <section className="py-16 px-4 bg-gradient-to-b from-purple-50 to-white">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <div className="mb-6">
              <div className="text-6xl mb-4">{scoreInfo.icon}</div>
              <h2 className="mb-2">Quiz Complete!</h2>
              <p className={`text-xl ${scoreInfo.color} mb-4`}>{scoreInfo.message}</p>
            </div>

            <Card className="p-6 mb-6 bg-gradient-to-r from-purple-50 to-pink-50">
              <div className="text-4xl text-primary mb-2">
                {score}/{questions.length}
              </div>
              <p className="text-muted-foreground mb-4">
                You got {((score / questions.length) * 100).toFixed(0)}% correct
              </p>
              
              <div className="space-y-2">
                {questions.map((question, index) => (
                  <div key={question.id} className="flex items-center justify-between p-2 rounded">
                    <span className="text-sm">Question {index + 1}</span>
                    {selectedAnswers[index] === question.correct ? (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500" />
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => {
                setCurrentQuestion(0);
                setSelectedAnswers({});
                setShowResults(false);
                setTimeLeft(300);
              }}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake Quiz
              </Button>
              <Button variant="outline">
                Share Results
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const question = questions[currentQuestion];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <Badge variant="secondary" className="mb-4">Knowledge Quiz</Badge>
          <h2 className="mb-4">Test Your Programming Knowledge</h2>
          <p className="text-muted-foreground">
            Challenge yourself with these technical questions
          </p>
        </div>

        <Card className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-500" />
              <span className="text-sm">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-red-500" />
              <span className={`text-sm ${timeLeft < 60 ? 'text-red-500' : ''}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="mb-6">{question.question}</h3>
            
            <div className="space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-lg border transition-colors ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-primary bg-primary'
                        : 'border-gray-300'
                    }`} />
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <Button
              onClick={nextQuestion}
              disabled={selectedAnswers[currentQuestion] === undefined}
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <Progress 
            value={((currentQuestion + 1) / questions.length) * 100} 
            className="mt-6 h-2" 
          />
        </Card>
      </div>
    </section>
  );
}

// Quiz Block Type 3 - Personality Quiz
export function QuizBlock3() {
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 'work_style',
      question: 'How do you prefer to work?',
      options: [
        { value: 'solo', label: 'I work best alone and independently', points: { introvert: 2, analytical: 1 } },
        { value: 'team', label: 'I thrive in collaborative team environments', points: { extrovert: 2, creative: 1 } },
        { value: 'flexible', label: 'I adapt to whatever the situation requires', points: { balanced: 2 } }
      ]
    },
    {
      id: 'problem_solving',
      question: 'When facing a complex problem, you:',
      options: [
        { value: 'analyze', label: 'Break it down systematically', points: { analytical: 2, logical: 1 } },
        { value: 'brainstorm', label: 'Brainstorm creative solutions', points: { creative: 2, innovative: 1 } },
        { value: 'research', label: 'Research similar problems first', points: { methodical: 2, careful: 1 } }
      ]
    },
    {
      id: 'communication',
      question: 'Your communication style is:',
      options: [
        { value: 'direct', label: 'Direct and to the point', points: { assertive: 2, efficient: 1 } },
        { value: 'detailed', label: 'Detailed and thorough', points: { analytical: 1, careful: 2 } },
        { value: 'visual', label: 'Visual and storytelling', points: { creative: 2, engaging: 1 } }
      ]
    },
    {
      id: 'learning',
      question: 'You learn best by:',
      options: [
        { value: 'doing', label: 'Hands-on practice and experimentation', points: { practical: 2, active: 1 } },
        { value: 'reading', label: 'Reading and theoretical study', points: { analytical: 2, thoughtful: 1 } },
        { value: 'discussing', label: 'Discussion and collaboration', points: { social: 2, extrovert: 1 } }
      ]
    }
  ];

  const personalities = {
    analytical: {
      name: 'The Analyst',
      description: 'You approach problems systematically and love diving deep into data and details.',
      strengths: ['Logical thinking', 'Problem-solving', 'Attention to detail', 'Research skills'],
      careers: ['Data Scientist', 'Software Engineer', 'Business Analyst', 'Researcher'],
      color: 'bg-blue-500'
    },
    creative: {
      name: 'The Innovator',
      description: 'You think outside the box and excel at generating original ideas and solutions.',
      strengths: ['Creative thinking', 'Innovation', 'Adaptability', 'Visual communication'],
      careers: ['Designer', 'Marketing Manager', 'Product Manager', 'Entrepreneur'],
      color: 'bg-purple-500'
    },
    social: {
      name: 'The Collaborator',
      description: 'You excel in team environments and have strong interpersonal skills.',
      strengths: ['Communication', 'Leadership', 'Empathy', 'Team building'],
      careers: ['Project Manager', 'HR Manager', 'Sales Manager', 'Consultant'],
      color: 'bg-green-500'
    },
    practical: {
      name: 'The Executor',
      description: 'You focus on getting things done efficiently and effectively.',
      strengths: ['Implementation', 'Organization', 'Time management', 'Results-oriented'],
      careers: ['Operations Manager', 'Engineer', 'Finance Manager', 'Administrator'],
      color: 'bg-orange-500'
    }
  };

  const calculatePersonality = () => {
    const scores = {};
    
    Object.values(answers).forEach(answer => {
      const question = questions.find(q => answers[q.id] === answer);
      if (question) {
        const option = question.options.find(opt => opt.value === answer);
        if (option && option.points) {
          Object.entries(option.points).forEach(([trait, points]) => {
            scores[trait] = (scores[trait] || 0) + points;
          });
        }
      }
    });

    // Determine dominant personality type
    const personalityScores = {
      analytical: (scores.analytical || 0) + (scores.logical || 0) + (scores.methodical || 0),
      creative: (scores.creative || 0) + (scores.innovative || 0) + (scores.engaging || 0),
      social: (scores.social || 0) + (scores.extrovert || 0),
      practical: (scores.practical || 0) + (scores.active || 0) + (scores.efficient || 0)
    };

    const dominantType = Object.entries(personalityScores).reduce((a, b) => 
      personalityScores[a[0]] > personalityScores[b[0]] ? a : b
    )[0];

    return personalities[dominantType];
  };

  const allAnswered = questions.every(q => answers[q.id]);

  if (showResult) {
    const personality = calculatePersonality();
    
    return (
      <section className="py-16 px-4 bg-gradient-to-b from-indigo-50 to-white">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <div className="mb-6">
              <div className={`w-20 h-20 rounded-full ${personality.color} mx-auto mb-4 flex items-center justify-center`}>
                <Star className="w-10 h-10 text-white" />
              </div>
              <h2 className="mb-2">Your Personality Type</h2>
              <h3 className="text-2xl text-primary mb-4">{personality.name}</h3>
              <p className="text-muted-foreground">{personality.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <Card className="p-4">
                <h4 className="mb-3">Your Strengths</h4>
                <div className="space-y-2">
                  {personality.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm">{strength}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-4">
                <h4 className="mb-3">Recommended Careers</h4>
                <div className="space-y-2">
                  {personality.careers.map((career, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">{career}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => {
                setAnswers({});
                setShowResult(false);
              }}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake Quiz
              </Button>
              <Button variant="outline">
                Download Results
              </Button>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="mb-4">Discover Your Work Personality</h2>
          <p className="text-muted-foreground">
            Understanding your work style can help you find the perfect career path
          </p>
        </div>

        <Card className="p-8">
          <div className="space-y-8">
            {questions.map((question, questionIndex) => (
              <div key={question.id}>
                <h4 className="mb-4">{question.question}</h4>
                <div className="space-y-3">
                  {question.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setAnswers({ ...answers, [question.id]: option.value })}
                      className={`w-full p-4 text-left rounded-lg border transition-colors ${
                        answers[question.id] === option.value
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          answers[question.id] === option.value
                            ? 'border-primary bg-primary'
                            : 'border-gray-300'
                        }`} />
                        <span>{option.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button
              onClick={() => setShowResult(true)}
              disabled={!allAnswered}
              className="w-full md:w-auto"
            >
              Get My Results
              <TrendingUp className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}