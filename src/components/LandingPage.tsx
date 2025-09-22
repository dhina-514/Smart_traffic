import React, { useState } from 'react';
import { 
  ArrowRight, 
  Shield, 
  Camera, 
  BarChart3, 
  Zap, 
  Users, 
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Star,
  CheckCircle,
  AlertTriangle,
  BookOpen
} from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [feedbackForm, setFeedbackForm] = useState({ name: '', email: '', message: '' });
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackSubmitted(false);
      setFeedbackForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  const services = [
    {
      icon: Camera,
      title: 'Live Surveillance',
      description: 'Real-time monitoring of traffic intersections with HD camera feeds'
    },
    {
      icon: BarChart3,
      title: 'Traffic Analytics',
      description: 'Advanced data analysis and reporting for traffic patterns'
    },
    {
      icon: Shield,
      title: 'Emergency Response',
      description: 'Instant alert system for accidents and traffic violations'
    },
    {
      icon: Zap,
      title: 'AI-Powered Control',
      description: 'Intelligent traffic light management using machine learning'
    }
  ];

  const features = [
    'Real-time traffic monitoring',
    'AI-powered violation detection',
    'Emergency alert system',
    'Comprehensive reporting',
    'Multi-city coverage',
    '24/7 system monitoring'
  ];

  const trafficRules = [
    {
      category: 'Speed Limits',
      icon: AlertTriangle,
      rules: [
        'City roads: Maximum 50 km/h unless otherwise specified',
        'School zones: Maximum 25 km/h during school hours',
        'Highways: 100 km/h for cars, 80 km/h for heavy vehicles',
        'Residential areas: Maximum 40 km/h'
      ]
    },
    {
      category: 'Traffic Signals',
      icon: Shield,
      rules: [
        'Come to complete stop at red lights - no turning unless sign permits',
        'Proceed with caution on yellow - stop if safe to do so',
        'Green means go, but yield to pedestrians and clearing traffic',
        'Follow traffic police directions over signals when present'
      ]
    },
    {
      category: 'Lane Discipline',
      icon: Camera,
      rules: [
        'Stay in your designated lane - no weaving between lanes',
        'Use indicators at least 30 meters before changing lanes',
        'Overtake only from the right side on highways',
        'Keep left lane free for emergency vehicles and faster traffic'
      ]
    },
    {
      category: 'Parking Rules',
      icon: MapPin,
      rules: [
        'No parking in no-parking zones, bus stops, or crosswalks',
        'Park only in designated parking areas',
        'Do not block traffic flow or emergency access routes',
        'Maintain 15-meter distance from traffic signals when parking'
      ]
    },
    {
      category: 'Safety Requirements',
      icon: Users,
      rules: [
        'Seat belts mandatory for all passengers',
        'Helmets compulsory for two-wheeler riders and passengers',
        'No mobile phone use while driving (hands-free permitted)',
        'Valid driving license and vehicle documents must be carried'
      ]
    },
    {
      category: 'Prohibited Actions',
      icon: BarChart3,
      rules: [
        'No driving under influence of alcohol or drugs',
        'No rash or negligent driving',
        'No honking in silence zones (hospitals, schools, courts)',
        'No modifications that alter vehicle safety features'
      ]
    }
  ];

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-20">
            {/* Hero Section */}
            <section className="relative py-20">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 -skew-y-1 transform origin-top-right"></div>
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  {/* Enhanced TrafficAdmin Branding */}
                  <div className="mb-8">
                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4">
                      <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
                        Traffic
                      </span>
                      <span className="bg-gradient-to-r from-teal-600 via-green-600 to-blue-600 bg-clip-text text-transparent">
                        Admin
                      </span>
                    </h1>
                    <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto rounded-full mb-6"></div>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                    Smart Traffic
                    <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                      Management System
                    </span>
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                    Revolutionary AI-powered platform for monitoring, analyzing, and managing urban traffic flow 
                    with real-time surveillance and intelligent emergency response systems.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={onLogin}
                      className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg font-semibold shadow-lg hover:shadow-xl"
                    >
                      <span>Access Dashboard</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => setActiveSection('about')}
                      className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-4 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-lg font-semibold"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Grid */}
            <section className="py-16 bg-white dark:bg-gray-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    Advanced Traffic Management
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Comprehensive solution for modern urban traffic challenges
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                      <div key={index} className="text-center p-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow bg-gray-50 dark:bg-gray-800">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg mb-4">
                          <Icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{service.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        );

      case 'about':
        return (
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-5xl font-black mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    About TrafficAdmin
                  </span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Next-generation traffic management platform designed for Indian metropolitan cities
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    TrafficAdmin represents a paradigm shift in urban traffic management, combining cutting-edge 
                    artificial intelligence, real-time surveillance, and comprehensive analytics to create safer, 
                    more efficient transportation networks across India's major cities.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        To revolutionize traffic management through intelligent automation, reducing congestion, 
                        improving safety, and enhancing the quality of urban life for millions of citizens.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Key Features</h3>
                      <ul className="space-y-2">
                        {features.map((feature, index) => (
                          <li key={index} className="flex items-center text-gray-600 dark:text-gray-300">
                            <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'services':
        return (
          <section className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-5xl font-black mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Our Services
                  </span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Comprehensive traffic management solutions for modern cities
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg">
                            <Icon className="w-6 h-6" />
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
                          <ul className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
                            <li>• Real-time monitoring and alerts</li>
                            <li>• Advanced AI-powered analysis</li>
                            <li>• Comprehensive reporting system</li>
                            <li>• 24/7 technical support</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'feedback':
        return (
          <section className="py-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-5xl font-black mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Feedback & Suggestions
                  </span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Help us improve TrafficAdmin with your valuable feedback
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                {feedbackSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Your feedback has been submitted successfully. We appreciate your input!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={feedbackForm.name}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={feedbackForm.email}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Feedback / Suggestions *
                      </label>
                      <textarea
                        rows={6}
                        required
                        value={feedbackForm.message}
                        onChange={(e) => setFeedbackForm({ ...feedbackForm, message: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                        placeholder="Share your thoughts, suggestions, or report any issues..."
                      />
                    </div>
                    
                    <button
                      onClick={handleFeedbackSubmit}
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-colors font-semibold"
                    >
                      Submit Feedback
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        );

      case 'rules':
        return (
          <section className="py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-5xl font-black mb-4">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                    Traffic Rules & Regulations
                  </span>
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Essential traffic rules every citizen must follow for safer roads
                </p>
                <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 max-w-2xl mx-auto">
                  <div className="flex items-center justify-center space-x-2 text-orange-800 dark:text-orange-200">
                    <BookOpen className="w-5 h-5" />
                    <span className="font-semibold">Following these rules is mandatory under the Motor Vehicle Act</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {trafficRules.map((category, index) => {
                  const Icon = category.icon;
                  return (
                    <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="inline-flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.category}</h3>
                      </div>
                      <ul className="space-y-3">
                        {category.rules.map((rule, ruleIndex) => (
                          <li key={ruleIndex} className="flex items-start space-x-3">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Important Notice */}
              <div className="mt-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-red-800 dark:text-red-200 mb-2">Important Notice</h3>
                    <p className="text-red-700 dark:text-red-300 mb-4">
                      Violation of traffic rules may result in penalties, license suspension, or legal action. 
                      Our AI-powered surveillance system actively monitors and records traffic violations.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-red-200 dark:border-red-700">
                        <span className="font-semibold text-gray-900 dark:text-white">Speeding:</span>
                        <span className="block text-gray-600 dark:text-gray-300">₹1,000 - ₹2,000 fine</span>
                      </div>
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-red-200 dark:border-red-700">
                        <span className="font-semibold text-gray-900 dark:text-white">Signal Jumping:</span>
                        <span className="block text-gray-600 dark:text-gray-300">₹1,000 fine + 6 months suspension</span>
                      </div>
                      <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-red-200 dark:border-red-700">
                        <span className="font-semibold text-gray-900 dark:text-white">Drunk Driving:</span>
                        <span className="block text-gray-600 dark:text-gray-300">₹10,000 fine + imprisonment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="mt-8 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                <h3 className="text-lg font-bold text-green-800 dark:text-green-200 mb-4 flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  Emergency Contacts
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <span className="font-bold text-2xl text-green-700 dark:text-green-300 block">100</span>
                    <span className="text-green-600 dark:text-green-400">Police Emergency</span>
                  </div>
                  <div className="text-center">
                    <span className="font-bold text-2xl text-green-700 dark:text-green-300 block">108</span>
                    <span className="text-green-600 dark:text-green-400">Medical Emergency</span>
                  </div>
                  <div className="text-center">
                    <span className="font-bold text-2xl text-green-700 dark:text-green-300 block">103</span>
                    <span className="text-green-600 dark:text-green-400">Traffic Helpline</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 pt-16">
      {/* Navigation */}
      <nav className="sticky top-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-10 backdrop-blur-sm bg-white/90 dark:bg-gray-900/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-4">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'services', label: 'Services' },
              { id: 'feedback', label: 'Feedback' },
              { id: 'rules', label: 'Rules' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main>
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-4xl font-black mb-2">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
                TrafficAdmin
              </span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg font-medium">
              Smart Traffic Management for Safer Cities
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="text-sm text-gray-600 dark:text-gray-400">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4 text-blue-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">50+ Cities</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4 text-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">1000+ Intersections</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © 2025 TrafficAdmin. Government of India. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};