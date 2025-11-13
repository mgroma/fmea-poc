import React, { useState } from 'react';
import { AlertTriangle, Layout, MessageSquare, Home } from 'lucide-react';
import FMEAWizard from './components/FMEAWizard';
import FMEAApp from './components/FMEAConversation';

type ViewMode = 'selector' | 'wizard' | 'conversation';

const App = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('selector');

  if (viewMode === 'wizard') {
    return (
      <>
        <button
          onClick={() => setViewMode('selector')}
          className="fixed top-4 right-4 z-50 bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-lg hover:bg-gray-50 flex items-center gap-2 text-sm font-medium text-gray-700"
          title="Back to home"
        >
          <Home className="w-4 h-4" />
          Home
        </button>
        <FMEAWizard />
      </>
    );
  }

  if (viewMode === 'conversation') {
    return (
      <>
        <button
          onClick={() => setViewMode('selector')}
          className="fixed top-4 right-4 z-50 bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-lg hover:bg-gray-50 flex items-center gap-2 text-sm font-medium text-gray-700"
          title="Back to home"
        >
          <Home className="w-4 h-4" />
          Home
        </button>
        <FMEAApp />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center">
            <AlertTriangle className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">IT FMEA System</h1>
              <p className="text-sm text-gray-600">Failure Mode and Effects Analysis</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your FMEA Workflow</h2>
          <p className="text-lg text-gray-600">
            Select the interface that best fits your workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Wizard Option */}
          <div
            onClick={() => setViewMode('wizard')}
            className="bg-white rounded-lg border-2 border-gray-200 p-8 cursor-pointer hover:border-blue-500 hover:shadow-lg transition-all"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6 mx-auto">
              <Layout className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Guided Wizard</h3>
            <p className="text-gray-600 text-center mb-6">
              Step-by-step workflow with contextual help. Perfect for structured FMEA analysis with guided prompts.
            </p>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Step-by-step guided process</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Contextual help and tips</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Progress tracking</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Power user table view</span>
              </li>
            </ul>
            <button className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium transition-colors">
              Open Wizard
            </button>
          </div>

          {/* Conversation Option */}
          <div
            onClick={() => setViewMode('conversation')}
            className="bg-white rounded-lg border-2 border-gray-200 p-8 cursor-pointer hover:border-green-500 hover:shadow-lg transition-all"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6 mx-auto">
              <MessageSquare className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Failure Analysis</h3>
            <p className="text-gray-600 text-center mb-6">
              Scenario-based failure analysis with detailed breakdown. Focus on specific failure scenarios and their impacts.
            </p>
            <ul className="space-y-2 text-sm text-gray-600 mb-6">
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span>Scenario-focused workflow</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span>Blast radius analysis</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span>Cascading failure detection</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span>Chaos testing integration</span>
              </li>
            </ul>
            <button className="w-full bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-medium transition-colors">
              Open Analysis
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            You can switch between views at any time
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;

