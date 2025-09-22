import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  TrendingUp, 
  CloudRain, 
  Clock,
  AlertTriangle,
  CheckCircle,
  Activity,
  Target,
  Zap,
  Settings,
  ChevronDown,
  ChevronUp,
  Play,
  Pause,
  BarChart3,
  MapPin,
  Wifi,
  WifiOff
} from 'lucide-react';

interface AIRecommendation {
  id: string;
  type: 'predictive' | 'weather' | 'emergency' | 'optimization';
  title: string;
  description: string;
  impact: string;
  implementation: string;
  confidence: number;
  priority: 'high' | 'medium' | 'low';
  estimatedSavings?: string;
  riskReduction?: string;
  expanded?: boolean;
  timestamp: Date;
  location: string;
  status: 'pending' | 'implementing' | 'completed';
}

interface MLAnalysis {
  trafficPattern: string;
  congestionProbability: number;
  weatherImpact: string;
  emergencyStatus: string;
  timestamp: Date;
}

const AICommandCenter: React.FC = () => {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [aiStatus, setAiStatus] = useState({
    processing: true,
    confidence: 89,
    recommendations: 4,
    implemented: 12,
    mlProcessing: 87
  });

  const [mlAnalysis, setMlAnalysis] = useState<MLAnalysis>({
    trafficPattern: 'Peak incoming at Junction 15',
    congestionProbability: 40,
    weatherImpact: 'Rain impact calculated',
    emergencyStatus: 'Routes pre-optimized',
    timestamp: new Date()
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Initialize with sample recommendations
  useEffect(() => {
    const initialRecommendations: AIRecommendation[] = [
      {
        id: '1',
        type: 'predictive',
        title: 'Predictive Signal Timing',
        description: 'ML model predicts 40% traffic increase in next hour. Pre-adjust signal timing.',
        impact: 'Prevent congestion before it occurs',
        implementation: 'Activate predictive timing algorithm with 1.3x multiplier',
        confidence: 87,
        priority: 'high',
        estimatedSavings: '15 min avg delay reduction',
        expanded: false,
        timestamp: new Date(),
        location: 'MG Road Junction',
        status: 'pending'
      },
      {
        id: '2',
        type: 'weather',
        title: 'Weather Adaptation Mode',
        description: 'Rain forecast in 2 hours. Enable safety-first timing with extended clearance intervals.',
        impact: 'Reduce accident risk by 30%',
        implementation: 'Increase yellow and all-red times by 1.5x during precipitation',
        confidence: 94,
        priority: 'high',
        riskReduction: '30% accident reduction',
        expanded: false,
        timestamp: new Date(Date.now() - 5 * 60000), // 5 minutes ago
        location: 'Marine Drive Central',
        status: 'pending'
      },
      {
        id: '3',
        type: 'optimization',
        title: 'Peak Hour Optimization',
        description: 'Historical data suggests 25% efficiency gain possible at MG Road corridor.',
        impact: 'Improve throughput during rush hour',
        implementation: 'Deploy adaptive signal coordination with green wave timing',
        confidence: 72,
        priority: 'medium',
        estimatedSavings: '8 min travel time reduction',
        expanded: false,
        timestamp: new Date(Date.now() - 10 * 60000), // 10 minutes ago
        location: 'Connaught Place',
        status: 'pending'
      },
      {
        id: '4',
        type: 'emergency',
        title: 'Emergency Route Preemption',
        description: 'Ambulance route optimization based on real-time traffic analysis.',
        impact: 'Reduce emergency response time by 20%',
        implementation: 'Pre-clear primary emergency corridors during peak hours',
        confidence: 91,
        priority: 'high',
        riskReduction: '2 min faster response',
        expanded: false,
        timestamp: new Date(Date.now() - 2 * 60000), // 2 minutes ago
        location: 'Park Street Main',
        status: 'pending'
      }
    ];
    setRecommendations(initialRecommendations);
  }, []);

  // Real-time AI simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Update ML analysis with realistic fluctuations
      setMlAnalysis(prev => ({
        ...prev,
        congestionProbability: Math.max(20, Math.min(95, prev.congestionProbability + (Math.random() - 0.5) * 10)),
        timestamp: new Date()
      }));

      // Update AI status
      setAiStatus(prev => ({
        ...prev,
        confidence: Math.max(75, Math.min(99, prev.confidence + (Math.random() - 0.5) * 5)),
        mlProcessing: Math.max(70, Math.min(99, prev.mlProcessing + (Math.random() - 0.5) * 8))
      }));

      // Occasionally generate new recommendations
      if (Math.random() < 0.1) { // 10% chance every 3 seconds
        generateNewRecommendation();
      }

      setLastUpdate(new Date());
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const generateNewRecommendation = () => {
    const types = ['predictive', 'weather', 'emergency', 'optimization'] as const;
    const locations = ['MG Road Junction', 'Marine Drive', 'Connaught Place', 'Park Street'];
    const priorities = ['high', 'medium', 'low'] as const;

    const templates = {
      predictive: {
        titles: ['Traffic Surge Detection', 'Pattern Recognition Alert', 'Flow Prediction Update'],
        descriptions: [
          'Unusual traffic pattern detected. Immediate intervention recommended.',
          'ML model identifies potential bottleneck formation in 15 minutes.',
          'Historical data suggests traffic spike incoming based on event correlation.'
        ]
      },
      weather: {
        titles: ['Weather Impact Alert', 'Visibility Adjustment', 'Road Condition Update'],
        descriptions: [
          'Weather conditions changing. Safety protocols activation recommended.',
          'Fog detected on surveillance cameras. Reduce speed limits suggested.',
          'Temperature drop may cause icy conditions. Preventive measures needed.'
        ]
      },
      emergency: {
        titles: ['Emergency Vehicle Priority', 'Incident Response', 'Route Clearance'],
        descriptions: [
          'Emergency vehicle detected. Clear primary route immediately.',
          'Accident reported ahead. Reroute traffic to alternate paths.',
          'Hospital surge detected. Optimize emergency corridors.'
        ]
      },
      optimization: {
        titles: ['Efficiency Enhancement', 'Green Wave Opportunity', 'Cycle Time Adjustment'],
        descriptions: [
          'Traffic flow can be improved with minor timing adjustments.',
          'Opportunity detected for green wave implementation.',
          'Cycle time optimization will reduce overall delays.'
        ]
      }
    };

    const type = types[Math.floor(Math.random() * types.length)];
    const template = templates[type];
    const newId = `rec_${Date.now()}`;

    const newRecommendation: AIRecommendation = {
      id: newId,
      type,
      title: template.titles[Math.floor(Math.random() * template.titles.length)],
      description: template.descriptions[Math.floor(Math.random() * template.descriptions.length)],
      impact: 'AI-generated impact assessment',
      implementation: 'Automated implementation available',
      confidence: Math.floor(Math.random() * 30) + 70, // 70-99%
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      estimatedSavings: `${Math.floor(Math.random() * 20) + 5} min reduction`,
      expanded: false,
      timestamp: new Date(),
      location: locations[Math.floor(Math.random() * locations.length)],
      status: 'pending'
    };

    setRecommendations(prev => [newRecommendation, ...prev.slice(0, 9)]); // Keep only 10 most recent
    setAiStatus(prev => ({
      ...prev,
      recommendations: prev.recommendations + 1
    }));
  };

  const toggleRecommendation = (id: string) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id ? { ...rec, expanded: !rec.expanded } : rec
      )
    );
  };

  const implementRecommendation = async (id: string) => {
    // Set status to implementing
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id ? { ...rec, status: 'implementing' } : rec
      )
    );

    // Simulate implementation time
    setTimeout(() => {
      setRecommendations(prev => 
        prev.filter(rec => rec.id !== id)
      );
      setAiStatus(prev => ({
        ...prev,
        implemented: prev.implemented + 1,
        recommendations: Math.max(0, prev.recommendations - 1)
      }));
    }, 2000);
  };

  const runFullAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis process
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setAiStatus(prev => ({
        ...prev,
        mlProcessing: i
      }));
    }

    // Generate multiple new recommendations
    setTimeout(() => {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => generateNewRecommendation(), i * 500);
      }
    }, 500);

    setIsAnalyzing(false);
    setAiStatus(prev => ({
      ...prev,
      confidence: Math.min(99, prev.confidence + 5),
      mlProcessing: 87
    }));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'predictive': return <TrendingUp className="w-5 h-5" />;
      case 'weather': return <CloudRain className="w-5 h-5" />;
      case 'emergency': return <AlertTriangle className="w-5 h-5" />;
      case 'optimization': return <Target className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'predictive': return 'text-blue-600 bg-blue-50';
      case 'weather': return 'text-indigo-600 bg-indigo-50';
      case 'emergency': return 'text-red-600 bg-red-50';
      case 'optimization': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const minutes = Math.floor((new Date().getTime() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="bg-gray-900 text-white rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Brain className="w-8 h-8 text-purple-400" />
            <h2 className="text-2xl font-bold">AI Command Center</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${
            aiStatus.processing ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
          }`}>
            {aiStatus.processing ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            <span>{aiStatus.processing ? 'ACTIVE' : 'STANDBY'}</span>
          </div>
        </div>
        <div className="text-xs text-gray-400">
          Last Update: {formatTimeAgo(lastUpdate)}
        </div>
      </div>

      {/* AI Status Bar */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-400">{aiStatus.confidence}%</div>
          <div className="text-xs text-gray-400">Confidence</div>
          <div className="w-full bg-gray-700 rounded-full h-1 mt-1">
            <div 
              className="bg-green-400 h-1 rounded-full transition-all duration-500" 
              style={{width: `${aiStatus.confidence}%`}}
            ></div>
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-400">{aiStatus.recommendations}</div>
          <div className="text-xs text-gray-400">Pending</div>
          <div className="flex justify-center mt-1">
            {recommendations.some(r => r.priority === 'high') && (
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
            )}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-400">{aiStatus.implemented}</div>
          <div className="text-xs text-gray-400">Implemented</div>
          <CheckCircle className="w-4 h-4 text-purple-400 mx-auto mt-1" />
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-400">{aiStatus.mlProcessing}%</div>
          <div className="text-xs text-gray-400">ML Processing</div>
          <div className="w-full bg-gray-700 rounded-full h-1 mt-1">
            <div 
              className="bg-yellow-400 h-1 rounded-full transition-all duration-300" 
              style={{width: `${aiStatus.mlProcessing}%`}}
            ></div>
          </div>
        </div>
      </div>

      {/* AI Recommendations Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Settings className="w-6 h-6 text-pink-400" />
          <h3 className="text-xl font-bold text-pink-300">AI Recommendations</h3>
          {recommendations.length > 0 && (
            <span className="bg-pink-500 text-white text-xs px-2 py-1 rounded-full">
              {recommendations.length}
            </span>
          )}
        </div>
        <button
          onClick={generateNewRecommendation}
          className="text-xs text-gray-400 hover:text-white transition-colors"
        >
          Generate New
        </button>
      </div>

      {/* Recommendations List */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {recommendations.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No pending recommendations</p>
            <p className="text-xs">AI is monitoring traffic patterns...</p>
          </div>
        ) : (
          recommendations.map((rec) => (
            <div key={rec.id} className="bg-gray-800 rounded-lg border border-gray-700">
              {/* Recommendation Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-750 transition-colors"
                onClick={() => toggleRecommendation(rec.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${getTypeColor(rec.type)}`}>
                      {getTypeIcon(rec.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(rec.priority)}`}>
                          {rec.priority.toUpperCase()}
                        </span>
                        <h4 className="font-bold text-white">{rec.title}</h4>
                        {rec.status === 'implementing' && (
                          <span className="text-xs text-yellow-400 animate-pulse">Implementing...</span>
                        )}
                      </div>
                      <p className="text-gray-300 text-sm">{rec.description}</p>
                      <div className="mt-2 flex items-center space-x-4 text-xs text-gray-400">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{rec.location}</span>
                        </span>
                        <span>Confidence: {rec.confidence}%</span>
                        <span>{formatTimeAgo(rec.timestamp)}</span>
                        {rec.estimatedSavings && (
                          <span className="text-green-400">💰 {rec.estimatedSavings}</span>
                        )}
                        {rec.riskReduction && (
                          <span className="text-blue-400">🛡️ {rec.riskReduction}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {rec.expanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {rec.expanded && (
                <div className="px-4 pb-4 border-t border-gray-700">
                  <div className="pt-4 space-y-3">
                    <div className="bg-blue-900 bg-opacity-30 p-3 rounded">
                      <div className="text-sm font-medium text-blue-300 mb-1">Impact:</div>
                      <div className="text-sm text-gray-300">{rec.impact}</div>
                    </div>
                    
                    <div className="bg-green-900 bg-opacity-30 p-3 rounded">
                      <div className="text-sm font-medium text-green-300 mb-1">Implementation:</div>
                      <div className="text-sm text-gray-300">{rec.implementation}</div>
                    </div>

                    <div className="flex space-x-2 mt-4">
                      <button
                        onClick={() => implementRecommendation(rec.id)}
                        disabled={rec.status === 'implementing'}
                        className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                          rec.status === 'implementing' 
                            ? 'bg-yellow-600 text-white cursor-not-allowed' 
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {rec.status === 'implementing' ? 'Implementing...' : `Implement ${rec.title}`}
                      </button>
                      <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition-colors">
                        Schedule Later
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Real-time ML Insights */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-900 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-purple-300" />
            <h4 className="font-bold text-purple-200">Live ML Analysis</h4>
          </div>
          <div className="text-xs text-purple-300">
            Updated: {mlAnalysis.timestamp.toLocaleTimeString()}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-purple-300">Traffic Pattern Recognition</div>
            <div className="text-white font-medium">{mlAnalysis.trafficPattern}</div>
          </div>
          <div>
            <div className="text-blue-300">Predictive Modeling</div>
            <div className="text-white font-medium flex items-center space-x-2">
              <span>{Math.round(mlAnalysis.congestionProbability)}% congestion probability</span>
              <div className="w-16 bg-gray-700 rounded-full h-1">
                <div 
                  className={`h-1 rounded-full transition-all duration-1000 ${
                    mlAnalysis.congestionProbability > 70 ? 'bg-red-400' : 
                    mlAnalysis.congestionProbability > 40 ? 'bg-yellow-400' : 'bg-green-400'
                  }`}
                  style={{width: `${mlAnalysis.congestionProbability}%`}}
                ></div>
              </div>
            </div>
          </div>
          <div>
            <div className="text-green-300">Weather Integration</div>
            <div className="text-white font-medium">{mlAnalysis.weatherImpact}</div>
          </div>
          <div>
            <div className="text-yellow-300">Emergency Readiness</div>
            <div className="text-white font-medium">{mlAnalysis.emergencyStatus}</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex space-x-2">
        <button 
          onClick={runFullAnalysis}
          disabled={isAnalyzing}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 ${
            isAnalyzing 
              ? 'bg-purple-700 text-white cursor-not-allowed' 
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          }`}
        >
          {isAnalyzing ? <Play className="w-4 h-4 animate-spin" /> : <BarChart3 className="w-4 h-4" />}
          <span>{isAnalyzing ? 'Analyzing...' : 'Run Full Analysis'}</span>
        </button>
        <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-300 px-4 py-2 rounded-lg transition-colors flex items-center justify-center space-x-2">
          <Settings className="w-4 h-4" />
          <span>AI Settings</span>
        </button>
      </div>
    </div>
  );
};

export default AICommandCenter;