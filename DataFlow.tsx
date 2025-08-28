import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

export const DataFlow: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    {
      title: 'Ticket Ingestion',
      description: 'Customer complaint received via API/webhook',
      details: 'Rate limiting: 10K/min, PII detection, format validation',
      sampleData: {
        ticket_id: 'TK-2025-001234',
        channel: 'email',
        customer_id: 'CUST_789123',
        content: 'My order arrived damaged and I need a replacement',
        timestamp: '2025-01-27T10:30:00Z',
        metadata: { priority: 'normal', category: 'product_issue' }
      }
    },
    {
      title: 'NLP Analysis',
      description: 'Intent, sentiment, and urgency classification',
      details: 'BERT-based models with 95.2% accuracy, 50ms processing time',
      sampleData: {
        intent: 'product_replacement',
        sentiment: 'negative',
        urgency: 'medium',
        confidence_scores: { intent: 0.94, sentiment: 0.87, urgency: 0.89 },
        entities: [
          { type: 'product', value: 'order', confidence: 0.92 },
          { type: 'issue', value: 'damaged', confidence: 0.88 }
        ]
      }
    },
    {
      title: 'Response Generation',
      description: 'Context-aware response with tone control',
      details: 'GPT-4 fine-tuned model, empathetic tone, 300ms generation',
      sampleData: {
        response: 'I sincerely apologize for the damaged order you received. I understand how frustrating this must be, and I want to make this right immediately.',
        tone: 'empathetic',
        confidence: 0.91,
        brand_alignment: 0.89,
        alternatives: [
          { tone: 'formal', text: 'We apologize for the inconvenience...' },
          { tone: 'solution_focused', text: 'Let me arrange a replacement for you right away...' }
        ]
      }
    },
    {
      title: 'Translation',
      description: 'Multi-language translation with cultural adaptation',
      details: 'Google Translate + DeepL with back-translation QA, 250ms latency',
      sampleData: {
        translations: {
          'es': 'Lamento sinceramente el pedido dañado que recibiste...',
          'fr': 'Je suis sincèrement désolé pour la commande endommagée...',
          'de': 'Es tut mir aufrichtig leid für die beschädigte Bestellung...',
          'ja': '損傷したご注文を受け取られたことを心よりお詫び申し上げます...'
        },
        cultural_adaptations: {
          'ja': { formality: 'very_high', honorifics: true },
          'de': { directness: 'high', formality: 'medium' }
        },
        quality_scores: { 'es': 0.94, 'fr': 0.92, 'de': 0.91, 'ja': 0.88 }
      }
    },
    {
      title: 'Quality Control',
      description: 'Response validation and escalation detection',
      details: 'Brand consistency check, satisfaction prediction, escalation rules',
      sampleData: {
        quality_score: 0.91,
        brand_consistency: 0.89,
        satisfaction_prediction: 0.85,
        escalation_required: false,
        quality_metrics: {
          accuracy: 0.94,
          appropriateness: 0.88,
          cultural_sensitivity: 0.92,
          completeness: 0.90
        },
        recommendations: ['Add specific next steps', 'Include timeline for resolution']
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Flow Steps */}
      <div className="flex items-center justify-between mb-8 overflow-x-auto">
        {steps.map((step, index) => (
          <React.Fragment key={index}>
            <div
              className={`flex-shrink-0 cursor-pointer transition-all duration-200 ${
                activeStep === index ? 'scale-110' : 'opacity-60 hover:opacity-80'
              }`}
              onClick={() => setActiveStep(index)}
            >
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                activeStep === index
                  ? 'bg-blue-500 border-blue-500 text-white'
                  : 'bg-gray-800 border-gray-600 text-gray-400'
              }`}>
                {index + 1}
              </div>
              <div className="text-xs text-center mt-2 w-16 text-gray-400">
                {step.title}
              </div>
            </div>
            {index < steps.length - 1 && (
              <ChevronRight className="text-gray-600 mx-2 flex-shrink-0" size={20} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Active Step Details */}
      <div className="bg-gray-800/50 rounded-lg p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Step {activeStep + 1}: {steps[activeStep].title}
            </h3>
            <p className="text-gray-300 mb-4">{steps[activeStep].description}</p>
            <div className="text-sm text-gray-400 bg-gray-900/50 rounded p-3">
              {steps[activeStep].details}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-300 mb-2">Sample Data Output:</h4>
            <pre className="text-xs bg-gray-900 rounded p-3 overflow-auto text-green-400">
              {JSON.stringify(steps[activeStep].sampleData, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        <div className="bg-gray-800/50 rounded p-4 text-center">
          <div className="text-2xl font-bold text-green-400">95.2%</div>
          <div className="text-xs text-gray-400">NLP Accuracy</div>
        </div>
        <div className="bg-gray-800/50 rounded p-4 text-center">
          <div className="text-2xl font-bold text-blue-400">489ms</div>
          <div className="text-xs text-gray-400">Avg Response Time</div>
        </div>
        <div className="bg-gray-800/50 rounded p-4 text-center">
          <div className="text-2xl font-bold text-purple-400">247ms</div>
          <div className="text-xs text-gray-400">Translation Latency</div>
        </div>
        <div className="bg-gray-800/50 rounded p-4 text-center">
          <div className="text-2xl font-bold text-orange-400">91.3%</div>
          <div className="text-xs text-gray-400">Quality Score</div>
        </div>
      </div>
    </div>
  );
};