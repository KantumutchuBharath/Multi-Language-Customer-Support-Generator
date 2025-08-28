import React, { useState } from 'react';
import { Card } from './ui/Card';
import { SystemDiagram } from './SystemDiagram';
import { DataFlow } from './DataFlow';
import { TechStack } from './TechStack';

export const ArchitectureView: React.FC = () => {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const architectureComponents = [
    {
      id: 'ingestion',
      title: 'Data Ingestion Layer',
      description: 'Real-time ticket ingestion from multiple channels',
      details: 'Handles 1M+ daily tickets via REST APIs, webhooks, and message queues. Implements rate limiting, validation, and PII detection.',
      color: 'bg-blue-900/20 border-blue-500/30'
    },
    {
      id: 'nlp',
      title: 'NLP Analysis Pipeline',
      description: 'Intent classification, sentiment analysis, urgency detection',
      details: 'BERT/RoBERTa models for multi-class classification. Real-time processing with 95%+ accuracy on intent detection.',
      color: 'bg-green-900/20 border-green-500/30'
    },
    {
      id: 'llm',
      title: 'LLM Response Generation',
      description: 'Context-aware response generation with tone control',
      details: 'Fine-tuned GPT-4, Claude, and LLaMA models with prompt engineering for different tones and contexts.',
      color: 'bg-purple-900/20 border-purple-500/30'
    },
    {
      id: 'translation',
      title: 'Translation Services',
      description: 'Multi-provider translation with cultural adaptation',
      details: 'Google Translate, DeepL, and Azure integration with fallback mechanisms and cultural context preservation.',
      color: 'bg-orange-900/20 border-orange-500/30'
    },
    {
      id: 'quality',
      title: 'Quality Control',
      description: 'Response quality assurance and brand consistency',
      details: 'Automated quality scoring, brand voice validation, and escalation detection with confidence thresholds.',
      color: 'bg-red-900/20 border-red-500/30'
    },
    {
      id: 'orchestration',
      title: 'Orchestration Layer',
      description: 'Workflow management and service coordination',
      details: 'Apache Airflow for pipeline orchestration with monitoring, retries, and error handling.',
      color: 'bg-cyan-900/20 border-cyan-500/30'
    }
  ];

  return (
    <div className="space-y-8">
      {/* System Overview */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">System Architecture Overview</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Production-grade multi-language customer support system designed for scale, 
          accuracy, and cultural sensitivity across 50+ languages.
        </p>
      </div>

      {/* Architecture Diagram */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">System Component Diagram</h3>
        <SystemDiagram 
          selectedComponent={selectedComponent}
          onComponentSelect={setSelectedComponent}
        />
      </Card>

      {/* Architecture Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {architectureComponents.map((component) => (
          <Card 
            key={component.id}
            className={`p-6 cursor-pointer transition-all duration-200 hover:scale-105 ${component.color} ${
              selectedComponent === component.id ? 'ring-2 ring-blue-400' : ''
            }`}
            onClick={() => setSelectedComponent(component.id)}
          >
            <h3 className="text-lg font-semibold mb-2 text-white">{component.title}</h3>
            <p className="text-gray-300 text-sm mb-3">{component.description}</p>
            <div className="text-xs text-gray-400 leading-relaxed">
              {component.details}
            </div>
          </Card>
        ))}
      </div>

      {/* Data Flow Visualization */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Request Processing Flow</h3>
        <DataFlow />
      </Card>

      {/* Technology Stack */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Technology Stack</h3>
        <TechStack />
      </Card>
    </div>
  );
};