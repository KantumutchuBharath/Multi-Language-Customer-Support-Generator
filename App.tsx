import React, { useState } from 'react';
import { Header } from './components/Header';
import { ArchitectureView } from './components/ArchitectureView';
import { ImplementationView } from './components/ImplementationView';
import { DeploymentView } from './components/DeploymentView';
import { MetricsView } from './components/MetricsView';

function App() {
  const [activeTab, setActiveTab] = useState('architecture');

  const tabs = [
    { id: 'architecture', label: 'System Architecture', icon: '🏗️' },
    { id: 'implementation', label: 'Technical Implementation', icon: '⚙️' },
    { id: 'deployment', label: 'Deployment & Scaling', icon: '🚀' },
    { id: 'metrics', label: 'Evaluation & Metrics', icon: '📊' }
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case 'architecture':
        return <ArchitectureView />;
      case 'implementation':
        return <ImplementationView />;
      case 'deployment':
        return <DeploymentView />;
      case 'metrics':
        return <MetricsView />;
      default:
        return <ArchitectureView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header />
      
      {/* Navigation Tabs */}
      <div className="border-b border-gray-800">
        <nav className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-400 text-blue-400'
                    : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-700'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderActiveView()}
      </main>
    </div>
  );
}

export default App;