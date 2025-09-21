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
  CheckCircle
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
                  <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                    Smart Traffic
                    <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                      Management System
                    </span>
                  </h1>
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                    Revolutionary AI-powered platform for monitoring, analyzing, and managing urban traffic flow 
                    with real-time surveillance and intelligent emergency response systems.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={onLogin}
                      className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2 text-lg font-semibold"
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
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">About TrafficAdmin</h2>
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
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Services</h2>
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
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Feedback & Suggestions</h2>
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
                  <form onSubmit={handleFeedbackSubmit} className="space-y-6">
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
                      type="submit"
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-colors font-semibold"
                    >
                      Submit Feedback
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        );

      case 'contact':
        return (
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Contact & Support</h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  Get in touch with our technical support team
                </p>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Technical Support</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">24/7 Support Hotline</p>
                        <p className="text-gray-900 dark:text-white font-semibold">+91 1800-TRAFFIC</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Email Support</p>
                        <p className="text-gray-900 dark:text-white font-semibold">support@trafficadmin.gov.in</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MessageCircle className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Live Chat</p>
                        <p className="text-gray-900 dark:text-white font-semibold">Available 24/7 in dashboard</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Office Locations</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Headquarters - Delhi</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Ministry of Road Transport & Highways<br />
                        Transport Bhavan, Parliament Street<br />
                        New Delhi - 110001
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Regional Office - Bangalore</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Electronics City Phase 1<br />
                        Bangalore, Karnataka - 560100
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-2">System Status</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-blue-800 dark:text-blue-200">All systems operational - 99.9% uptime</span>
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
      <nav className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-4">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'services', label: 'Services' },
              { id: 'feedback', label: 'Feedback' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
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
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-4">
              TrafficAdmin
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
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