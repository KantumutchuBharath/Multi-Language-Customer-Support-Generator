import React from 'react';
import { Brain, Globe, MessageSquare, Shield } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-blue-400" />
              <h1 className="text-2xl font-bold text-white">
                Multi-Language Customer Support AI
              </h1>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <MessageSquare className="h-4 w-4" />
                <span>1M+ Daily Tickets</span>
              </div>
              <div className="flex items-center space-x-1">
                <Globe className="h-4 w-4" />
                <span>50+ Languages</span>
              </div>
              <div className="flex items-center space-x-1">
                <Shield className="h-4 w-4" />
                <span>GDPR Compliant</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-400">Response Time</div>
              <div className="text-lg font-semibold text-green-400">&lt;500ms</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Translation Latency</div>
              <div className="text-lg font-semibold text-green-400">&lt;300ms</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};