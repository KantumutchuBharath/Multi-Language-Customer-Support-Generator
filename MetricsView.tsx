import React, { useState } from 'react';
import { Card } from './ui/Card';
import { TrendingUp, Target, Users, Globe } from 'lucide-react';

export const MetricsView: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState('performance');

  const metricCategories = [
    {
      id: 'performance',
      title: 'Performance Metrics',
      icon: <TrendingUp className="h-5 w-5" />,
      metrics: [
        { name: 'Response Generation Latency', target: '<500ms', current: '489ms', status: 'good' },
        { name: 'Translation Latency', target: '<300ms', current: '247ms', status: 'excellent' },
        { name: 'NLP Analysis Time', target: '<50ms', current: '45ms', status: 'excellent' },
        { name: 'End-to-End Processing', target: '<1s', current: '781ms', status: 'good' },
        { name: 'Throughput (RPS)', target: '10,000+', current: '12,450', status: 'excellent' },
        { name: 'System Availability', target: '99.99%', current: '99.997%', status: 'excellent' }
      ]
    },
    {
      id: 'quality',
      title: 'Quality Metrics',
      icon: <Target className="h-5 w-5" />,
      metrics: [
        { name: 'Intent Classification Accuracy', target: '>95%', current: '95.2%', status: 'good' },
        { name: 'Sentiment Analysis Accuracy', target: '>90%', current: '92.1%', status: 'excellent' },
        { name: 'Response Quality Score', target: '>0.85', current: '0.91', status: 'excellent' },
        { name: 'Translation BLEU Score', target: '>0.8', current: '0.84', status: 'good' },
        { name: 'Cultural Sensitivity Score', target: '>0.9', current: '0.92', status: 'excellent' },
        { name: 'Brand Consistency Score', target: '>0.8', current: '0.89', status: 'excellent' }
      ]
    },
    {
      id: 'satisfaction',
      title: 'Customer Satisfaction',
      icon: <Users className="h-5 w-5" />,
      metrics: [
        { name: 'Customer Satisfaction Score', target: '>4.0/5', current: '4.3/5', status: 'excellent' },
        { name: 'First Contact Resolution', target: '>80%', current: '84.2%', status: 'excellent' },
        { name: 'Escalation Rate', target: '<10%', current: '7.3%', status: 'excellent' },
        { name: 'Response Helpfulness Rating', target: '>85%', current: '89.1%', status: 'excellent' },
        { name: 'Cultural Appropriateness Rating', target: '>90%', current: '93.4%', status: 'excellent' },
        { name: 'Time to Resolution', target: '<24h', current: '18.2h', status: 'good' }
      ]
    },
    {
      id: 'multilingual',
      title: 'Multi-Language Performance',
      icon: <Globe className="h-5 w-5" />,
      metrics: [
        { name: 'Supported Languages', target: '50+', current: '54', status: 'excellent' },
        { name: 'Translation Accuracy (Avg)', target: '>0.85', current: '0.87', status: 'excellent' },
        { name: 'Cultural Adaptation Rate', target: '>95%', current: '96.8%', status: 'excellent' },
        { name: 'Back-Translation Similarity', target: '>0.8', current: '0.83', status: 'good' },
        { name: 'Language Detection Accuracy', target: '>98%', current: '99.1%', status: 'excellent' },
        { name: 'Regional Variation Handling', target: '>90%', current: '91.7%', status: 'excellent' }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-400 bg-green-900/20';
      case 'good': return 'text-blue-400 bg-blue-900/20';
      case 'warning': return 'text-yellow-400 bg-yellow-900/20';
      case 'poor': return 'text-red-400 bg-red-900/20';
      default: return 'text-gray-400 bg-gray-900/20';
    }
  };

  const evaluationFramework = {
    title: 'Comprehensive Evaluation Framework',
    sections: [
      {
        category: 'Technical Evaluation',
        tests: [
          'BLEU Score for translation quality',
          'ROUGE metrics for response completeness', 
          'Semantic similarity using sentence transformers',
          'Latency benchmarking under various loads',
          'Memory and CPU usage profiling',
          'Concurrent user stress testing'
        ]
      },
      {
        category: 'Cultural Sensitivity Testing',
        tests: [
          'Cross-cultural appropriateness validation',
          'Formality level assessment by native speakers',
          'Regional variation testing (e.g., UK vs US English)',
          'Religious and cultural sensitivity screening',
          'Tone consistency across languages',
          'Context preservation in translations'
        ]
      },
      {
        category: 'Human Evaluation',
        tests: [
          'Native speaker quality assessment',
          'Customer satisfaction surveys',
          'A/B testing with real users',
          'Expert linguistic review',
          'Brand voice consistency evaluation',
          'Escalation appropriateness testing'
        ]
      },
      {
        category: 'Business Impact Metrics',
        tests: [
          'Customer retention rate analysis',
          'Support ticket resolution time reduction',
          'Agent productivity improvement',
          'Cost per resolved ticket calculation',
          'Multilingual support coverage expansion',
          'Revenue impact from improved satisfaction'
        ]
      }
    ]
  };

  return (
    <div className="space-y-8">
      {/* Evaluation Overview */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">Evaluation & Metrics Framework</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Comprehensive evaluation methodology covering technical performance, quality assessment, 
          cultural sensitivity, and business impact measurement.
        </p>
      </div>

      {/* Metric Category Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {metricCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedMetric(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              selectedMetric === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {category.icon}
            <span>{category.title}</span>
          </button>
        ))}
      </div>

      {/* Selected Metrics Display */}
      <Card className="p-6">
        {(() => {
          const category = metricCategories.find(c => c.id === selectedMetric);
          return (
            <>
              <div className="flex items-center space-x-3 mb-6">
                {category?.icon}
                <h3 className="text-xl font-semibold text-white">{category?.title}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category?.metrics.map((metric, index) => (
                  <div key={index} className={`p-4 rounded-lg border ${getStatusColor(metric.status)}`}>
                    <div className="text-sm font-medium text-gray-300 mb-2">{metric.name}</div>
                    <div className="flex justify-between items-center">
                      <div className="text-lg font-semibold">{metric.current}</div>
                      <div className="text-xs text-gray-400">Target: {metric.target}</div>
                    </div>
                    <div className={`text-xs mt-1 capitalize ${metric.status === 'excellent' ? 'text-green-400' : metric.status === 'good' ? 'text-blue-400' : 'text-yellow-400'}`}>
                      {metric.status}
                    </div>
                  </div>
                ))}
              </div>
            </>
          );
        })()}
      </Card>

      {/* Evaluation Framework */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-6">{evaluationFramework.title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {evaluationFramework.sections.map((section, index) => (
            <div key={index} className="bg-gray-800/50 rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3">{section.category}</h4>
              <ul className="space-y-2">
                {section.tests.map((test, testIndex) => (
                  <li key={testIndex} className="text-sm text-gray-300 flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    {test}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* A/B Testing Framework */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4">A/B Testing & Experimentation</h3>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-900/20 border border-blue-500/30 rounded p-4">
              <h4 className="font-semibold text-blue-400 mb-2">Current Experiments</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>• Response tone optimization (empathetic vs formal)</div>
                <div>• Translation provider comparison (Google vs DeepL)</div>
                <div>• Cultural adaptation level testing</div>
                <div>• LLM model comparison (GPT-4 vs Claude)</div>
              </div>
            </div>
            
            <div className="bg-green-900/20 border border-green-500/30 rounded p-4">
              <h4 className="font-semibold text-green-400 mb-2">Statistical Significance</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>• Minimum sample size: 1000 per variant</div>
                <div>• Confidence level: 95%</div>
                <div>• Power: 80%</div>
                <div>• Effect size: 5% improvement minimum</div>
              </div>
            </div>
            
            <div className="bg-purple-900/20 border border-purple-500/30 rounded p-4">
              <h4 className="font-semibold text-purple-400 mb-2">Success Metrics</h4>
              <div className="space-y-2 text-sm text-gray-300">
                <div>• Customer satisfaction score</div>
                <div>• First contact resolution rate</div>
                <div>• Cultural appropriateness rating</div>
                <div>• Response quality score</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800/50 rounded-lg p-4">
            <h4 className="font-semibold mb-3">Sample A/B Test Configuration</h4>
            <pre className="bg-gray-900/50 rounded p-3 text-xs overflow-auto">
              <code className="text-yellow-400">{`{
  "experiment_id": "tone-optimization-v2",
  "hypothesis": "Empathetic tone increases customer satisfaction by 8%",
  "variants": [
    {
      "name": "control",
      "description": "Current balanced tone approach",
      "traffic_allocation": 50
    },
    {
      "name": "empathetic",
      "description": "Enhanced empathetic language",
      "traffic_allocation": 50
    }
  ],
  "success_metrics": [
    {
      "name": "customer_satisfaction",
      "type": "primary",
      "minimum_detectable_effect": 0.08
    },
    {
      "name": "response_quality_score", 
      "type": "secondary",
      "minimum_detectable_effect": 0.05
    }
  ],
  "duration_days": 14,
  "minimum_sample_size": 2000,
  "statistical_power": 0.8,
  "significance_level": 0.05
}`}</code>
            </pre>
          </div>
        </div>
      </Card>

      {/* Business Impact Metrics */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Business Impact Analysis</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-green-900/20 border border-green-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-green-400">$2.3M</div>
            <div className="text-xs text-gray-400 mt-1">Annual Cost Savings</div>
            <div className="text-xs text-green-300 mt-1">↑15% efficiency</div>
          </div>
          <div className="bg-blue-900/20 border border-blue-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">23%</div>
            <div className="text-xs text-gray-400 mt-1">Faster Resolution</div>
            <div className="text-xs text-blue-300 mt-1">From 24h to 18.2h avg</div>
          </div>
          <div className="bg-purple-900/20 border border-purple-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">12%</div>
            <div className="text-xs text-gray-400 mt-1">Higher CSAT Scores</div>
            <div className="text-xs text-purple-300 mt-1">4.1 to 4.3 rating</div>
          </div>
          <div className="bg-orange-900/20 border border-orange-500/30 rounded p-4 text-center">
            <div className="text-2xl font-bold text-orange-400">5.7%</div>
            <div className="text-xs text-gray-400 mt-1">Revenue Impact</div>
            <div className="text-xs text-orange-300 mt-1">Customer retention</div>
          </div>
        </div>
      </Card>
    </div>
  );
};