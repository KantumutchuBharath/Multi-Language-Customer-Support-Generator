import React from 'react';
import { Card } from './ui/Card';

export const TechStack: React.FC = () => {
  const techCategories = [
    {
      category: 'NLP & ML Frameworks',
      technologies: [
        { name: 'HuggingFace Transformers', description: 'BERT/RoBERTa models for classification' },
        { name: 'PyTorch', description: 'Deep learning framework' },
        { name: 'spaCy', description: 'Advanced NLP processing' },
        { name: 'scikit-learn', description: 'ML utilities and metrics' },
      ]
    },
    {
      category: 'LLM Services',
      technologies: [
        { name: 'OpenAI GPT-4', description: 'Primary response generation' },
        { name: 'Anthropic Claude', description: 'Backup response generation' },
        { name: 'Meta LLaMA', description: 'On-premise deployment option' },
        { name: 'Cohere', description: 'Multilingual fine-tuning' },
      ]
    },
    {
      category: 'Translation Services',
      technologies: [
        { name: 'Google Translate API', description: 'Primary translation service' },
        { name: 'DeepL API', description: 'High-quality translation fallback' },
        { name: 'Azure Translator', description: 'Enterprise translation service' },
        { name: 'Custom Neural MT', description: 'Domain-specific translations' },
      ]
    },
    {
      category: 'Infrastructure & Orchestration',
      technologies: [
        { name: 'Apache Airflow', description: 'Workflow orchestration' },
        { name: 'Redis', description: 'Caching and session storage' },
        { name: 'PostgreSQL', description: 'Primary database' },
        { name: 'Elasticsearch', description: 'Search and analytics' },
      ]
    },
    {
      category: 'Microservices & API',
      technologies: [
        { name: 'FastAPI', description: 'High-performance Python API' },
        { name: 'Docker & Kubernetes', description: 'Containerization and orchestration' },
        { name: 'Apache Kafka', description: 'Event streaming platform' },
        { name: 'NGINX', description: 'Load balancing and reverse proxy' },
      ]
    },
    {
      category: 'Cloud & Monitoring',
      technologies: [
        { name: 'AWS/GCP/Azure', description: 'Multi-cloud deployment' },
        { name: 'Prometheus & Grafana', description: 'Metrics and monitoring' },
        { name: 'ELK Stack', description: 'Logging and analysis' },
        { name: 'DataDog', description: 'APM and infrastructure monitoring' },
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {techCategories.map((category, index) => (
        <Card key={index} className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">{category.category}</h3>
          <div className="space-y-3">
            {category.technologies.map((tech, techIndex) => (
              <div key={techIndex} className="border-l-2 border-blue-500/30 pl-3">
                <div className="font-medium text-blue-400 text-sm">{tech.name}</div>
                <div className="text-xs text-gray-400 mt-1">{tech.description}</div>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};