import React from 'react';
import { ArrowRight, Database, Globe, MessageSquare, Brain, Shield, Zap } from 'lucide-react';

interface SystemDiagramProps {
  selectedComponent: string | null;
  onComponentSelect: (component: string) => void;
}

export const SystemDiagram: React.FC<SystemDiagramProps> = ({ selectedComponent, onComponentSelect }) => {
  const components = [
    {
      id: 'ingestion',
      name: 'Data Ingestion',
      icon: MessageSquare,
      position: { x: 50, y: 50 },
      color: 'text-blue-400'
    },
    {
      id: 'nlp',
      name: 'NLP Analysis',
      icon: Brain,
      position: { x: 250, y: 50 },
      color: 'text-green-400'
    },
    {
      id: 'llm',
      name: 'LLM Generation',
      icon: Zap,
      position: { x: 450, y: 50 },
      color: 'text-purple-400'
    },
    {
      id: 'translation',
      name: 'Translation',
      icon: Globe,
      position: { x: 250, y: 200 },
      color: 'text-orange-400'
    },
    {
      id: 'quality',
      name: 'Quality Control',
      icon: Shield,
      position: { x: 450, y: 200 },
      color: 'text-red-400'
    },
    {
      id: 'database',
      name: 'Data Store',
      icon: Database,
      position: { x: 650, y: 125 },
      color: 'text-cyan-400'
    }
  ];

  const connections = [
    { from: 'ingestion', to: 'nlp' },
    { from: 'nlp', to: 'llm' },
    { from: 'llm', to: 'translation' },
    { from: 'translation', to: 'quality' },
    { from: 'quality', to: 'database' }
  ];

  return (
    <div className="relative bg-gray-900/50 rounded-lg p-8" style={{ minHeight: '350px' }}>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
        {connections.map((connection, index) => {
          const fromComponent = components.find(c => c.id === connection.from);
          const toComponent = components.find(c => c.id === connection.to);
          
          if (!fromComponent || !toComponent) return null;
          
          return (
            <line
              key={index}
              x1={fromComponent.position.x + 60}
              y1={fromComponent.position.y + 30}
              x2={toComponent.position.x}
              y2={toComponent.position.y + 30}
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="5,5"
              className="animate-pulse"
            />
          );
        })}
      </svg>
      
      {components.map((component) => {
        const Icon = component.icon;
        const isSelected = selectedComponent === component.id;
        
        return (
          <div
            key={component.id}
            className={`absolute cursor-pointer transition-all duration-200 ${
              isSelected ? 'scale-110 ring-2 ring-blue-400' : 'hover:scale-105'
            }`}
            style={{
              left: `${component.position.x}px`,
              top: `${component.position.y}px`,
              zIndex: 2
            }}
            onClick={() => onComponentSelect(component.id)}
          >
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 w-32 text-center shadow-lg">
              <Icon className={`h-8 w-8 mx-auto mb-2 ${component.color}`} />
              <div className="text-xs font-medium text-gray-300">{component.name}</div>
            </div>
          </div>
        );
      })}
      
      {/* Performance Indicators */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-gray-400">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>Real-time Processing</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <span>1M+ Daily Tickets</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          <span>&lt;500ms Response</span>
        </div>
      </div>
    </div>
  );
};