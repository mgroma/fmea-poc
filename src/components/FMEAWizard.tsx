import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, HelpCircle, CheckCircle, ChevronRight, Layout, Table, Upload, Download, AlertCircle, Database, Cpu, Cloud, Users, GitBranch, Activity, AlertTriangle, Target, Eye, Wrench, TestTube, Zap, TrendingDown, Shield, Bell, Code, Network, Link } from 'lucide-react';

const FMEAWizard = () => {
  const [view, setView] = useState('applications');
  const [selectedApp, setSelectedApp] = useState(null);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [powerUserMode, setPowerUserMode] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [showHelp, setShowHelp] = useState({});
  
  // Sample data
  const [applications, setApplications] = useState([
    {
      id: 1,
      name: 'Payment Gateway API',
      type: 'Backend Service',
      language: 'Java',
      platform: 'Kubernetes',
      status: 'In Progress',
      completeness: 60,
      consumers: ['Web App', 'Mobile App', 'Partner Systems'],
      dependencies: ['PostgreSQL', 'Redis', 'Auth Service'],
      scenarios: [
        {
          id: 1,
          title: 'Database goes down',
          status: 'complete',
          impact: 'critical',
          probability: 'medium',
          riskScore: 8,
          analysis: {
            blast_radius: ['All payment processing stops', 'Affects 100k daily transactions', 'Revenue impact: $500k/hour'],
            cascading_failures: ['Order service fails', 'Mobile app checkout broken', 'Partner integrations timeout'],
            detection: {
              how_we_know: 'Error rate spike to 100%',
              time_to_detect: '< 1 minute',
              alerts: ['PagerDuty: DB connection failures', 'Datadog: Error rate > 5%']
            },
            current_protections: [
              { type: 'Circuit Breaker', status: 'implemented', effectiveness: 'high' },
              { type: 'Connection Pool', status: 'implemented', effectiveness: 'medium' },
              { type: 'Retry Logic', status: 'partial', effectiveness: 'low' }
            ],
            failure_modes: [
              {
                trigger: 'Primary DB instance crashes',
                what_breaks: 'All write operations fail',
                what_still_works: 'Read replicas still serve cached data',
                recovery_time: '2-5 minutes (auto-failover)'
              },
              {
                trigger: 'Network partition to DB',
                what_breaks: 'Connection timeouts',
                what_still_works: 'Nothing - app considers DB down',
                recovery_time: 'Manual intervention needed'
              }
            ],
            improvements: [
              { action: 'Implement graceful degradation', priority: 'high', effort: 'medium' },
              { action: 'Add read-only mode fallback', priority: 'high', effort: 'high' },
              { action: 'Improve connection retry strategy', priority: 'medium', effort: 'low' }
            ],
            tests: [
              { name: 'Chaos: Kill primary DB', status: 'passing', last_run: '2 weeks ago' },
              { name: 'Load test with DB latency', status: 'failing', last_run: '1 month ago' }
            ]
          }
        },
        {
          id: 2,
          title: 'Redis cache eviction storm',
          status: 'draft',
          impact: 'high',
          probability: 'low',
          riskScore: 5
        }
      ],
      fmea: {
        architectureDone: true,
        consumersDone: true,
        dependenciesDone: true
      }
    },
    {
      id: 2,
      name: 'User Management Service',
      type: 'Microservice',
      language: 'Node.js',
      platform: 'AWS ECS',
      status: 'Not Started',
      completeness: 0,
      consumers: [],
      dependencies: [],
      scenarios: [],
      fmea: {}
    }
  ]);

  const fmeaSteps = [
    { id: 'architecture', label: 'Architecture Diagram', icon: Network, done: false },
    { id: 'consumers', label: 'Consumers', icon: Users, done: false },
    { id: 'dependencies', label: 'Dependencies', icon: Link, done: false },
    { id: 'failureModes', label: 'Failure Scenarios', icon: AlertTriangle, done: false }
  ];

  const helpContent = {
    architecture: {
      title: 'Architecture Diagram',
      description: 'Upload or create a diagram showing your system components, data flows, and external integrations. This helps identify potential failure points.',
      tips: ['Include all major components', 'Show data flow direction', 'Mark critical paths', 'Identify external dependencies']
    },
    consumers: {
      title: 'Service Consumers',
      description: 'List all systems, services, or users that depend on this application. Understanding consumers helps assess failure impact.',
      tips: ['Include internal services', 'Add external partners', 'Note criticality level', 'Document expected usage patterns']
    },
    dependencies: {
      title: 'System Dependencies',
      description: 'Identify all external systems, databases, APIs, and infrastructure this application relies on. Dependencies are common failure points.',
      tips: ['List databases and caches', 'Include third-party APIs', 'Add infrastructure components', 'Note if dependency is critical']
    },
    failureModes: {
      title: 'Failure Scenarios',
      description: 'Identify and analyze specific failure scenarios. Click on a scenario to drill down into detailed analysis including blast radius, cascading failures, detection, protections, and improvements.',
      tips: ['Think: "What could go wrong?"', 'Start with your biggest fears', 'Consider dependencies, load, latency, and cascading effects', 'Click scenarios to analyze in detail']
    }
  };

  const ContextualHelp = ({ stepId }) => {
    const help = helpContent[stepId];
    if (!help || !showHelp[stepId]) return null;

    return (
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
        <div className="flex items-start">
          <HelpCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">{help.title}</h4>
            <p className="text-sm text-blue-800 mb-3">{help.description}</p>
            <div className="text-sm text-blue-700">
              <strong>Tips:</strong>
              <ul className="list-disc ml-5 mt-1">
                {help.tips.map((tip, i) => <li key={i}>{tip}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ApplicationsList = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Applications & Systems</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Add Application
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search applications..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {applications.map(app => (
            <div
              key={app.id}
              className="p-4 hover:bg-gray-50 cursor-pointer"
              onClick={() => {
                setSelectedApp(app);
                setView('fmea-workflow');
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{app.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Cpu className="w-4 h-4 mr-1" />
                      {app.type}
                    </span>
                    <span>{app.language}</span>
                    <span className="flex items-center">
                      <Cloud className="w-4 h-4 mr-1" />
                      {app.platform}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-700">{app.completeness}% Complete</div>
                    <div className="w-32 bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${app.completeness}%` }}
                      />
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const ScenariosList = () => {
    const getRiskColor = (score) => {
      if (score >= 8) return 'bg-red-100 text-red-800 border-red-200';
      if (score >= 5) return 'bg-orange-100 text-orange-800 border-orange-200';
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    };

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Failure Scenarios</h3>
            <p className="text-sm text-gray-600 mt-1">Think: "What could go wrong?" Start with your biggest fears.</p>
          </div>
          <button 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
            onClick={() => {
              setSelectedScenario({ id: 'new', title: '', status: 'draft' });
              setView('scenario-analysis');
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Scenario
          </button>
        </div>

        <div className="grid gap-4">
          {selectedApp.scenarios?.map(scenario => (
            <div
              key={scenario.id}
              className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 cursor-pointer"
              onClick={() => {
                setSelectedScenario(scenario);
                setView('scenario-analysis');
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="text-lg font-semibold text-gray-900">{scenario.title}</h4>
                    {scenario.riskScore && (
                      <span className={`text-xs px-2 py-1 rounded-full border ${getRiskColor(scenario.riskScore)}`}>
                        Risk: {scenario.riskScore}/10
                      </span>
                    )}
                    {scenario.status === 'complete' && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full border border-green-200">
                        Complete
                      </span>
                    )}
                  </div>
                  
                  {scenario.impact && scenario.probability && (
                    <div className="flex items-center gap-6 mt-3 text-sm text-gray-600">
                      <span className="flex items-center">
                        <TrendingDown className="w-4 h-4 mr-1" />
                        Impact: {scenario.impact}
                      </span>
                      <span className="flex items-center">
                        <Activity className="w-4 h-4 mr-1" />
                        Probability: {scenario.probability}
                      </span>
                    </div>
                  )}
                </div>
                
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          )) || (
            <div className="text-center py-8 text-gray-500">
              No scenarios yet. Click "New Scenario" to get started.
            </div>
          )}
        </div>

        {/* Quick Start Guide */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
          <div className="flex items-start">
            <HelpCircle className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-semibold text-blue-900 mb-2">How to think about failure scenarios:</p>
              <ul className="text-blue-800 space-y-1 list-disc ml-4">
                <li><strong>Dependencies:</strong> What happens when X goes down? (database, cache, external API)</li>
                <li><strong>Load:</strong> What breaks first under 10x traffic?</li>
                <li><strong>Latency:</strong> What if response time goes from 100ms to 5 seconds?</li>
                <li><strong>Cascading:</strong> What breaks when this service fails?</li>
                <li><strong>Data:</strong> What if we get corrupt/invalid data?</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FailureAnalysis = () => {
    if (!selectedScenario) return null;
    
    const isNew = selectedScenario.id === 'new';
    const analysis = selectedScenario.analysis || {};

    return (
      <div className="space-y-6">
        <button
          onClick={() => {
            setView('fmea-workflow');
            setSelectedScenario(null);
          }}
          className="text-blue-600 hover:text-blue-700 flex items-center text-sm"
        >
          ← Back to Scenarios
        </button>

        {/* Scenario Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <input
            type="text"
            placeholder="Describe the failure scenario (e.g., 'Database goes down')"
            defaultValue={selectedScenario.title}
            className="text-2xl font-bold text-gray-900 w-full border-none outline-none"
          />
          <p className="text-sm text-gray-600 mt-2">Be specific about what fails, not why</p>
        </div>

        {/* Main Analysis Sections */}
        <div className="grid grid-cols-1 gap-6">
          
          {/* Section 1: Blast Radius */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Zap className="w-5 h-5 text-red-500 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Blast Radius</h3>
              </div>
              <button className="text-sm text-gray-600 hover:text-gray-900 flex items-center">
                <HelpCircle className="w-4 h-4 mr-1" />
                Help
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">What breaks when this happens? Who gets affected?</p>
            
            {analysis.blast_radius?.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 p-3 bg-red-50 rounded mb-2">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-900">{item}</span>
              </div>
            )) || (
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                rows="3"
                placeholder="• What functionality stops working?&#10;• How many users/systems are affected?&#10;• What's the business impact?"
              />
            )}
          </div>

          {/* Section 2: Cascading Failures */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <GitBranch className="w-5 h-5 text-orange-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Cascading Failures</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">What else breaks as a consequence?</p>
            
            {analysis.cascading_failures?.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 p-3 bg-orange-50 rounded mb-2">
                <ChevronRight className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-900">{item}</span>
              </div>
            )) || (
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                rows="3"
                placeholder="• What downstream services depend on this?&#10;• What retry storms or cascading effects happen?&#10;• Do we overwhelm other systems?"
              />
            )}
          </div>

          {/* Section 3: Detection */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <Eye className="w-5 h-5 text-blue-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">How We Know It's Happening</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Detection is half the battle</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Observable Symptoms</label>
                <input
                  type="text"
                  defaultValue={analysis.detection?.how_we_know}
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  placeholder="What do we see? (e.g., 'Error rate spikes to 100%')"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time to Detect</label>
                <input
                  type="text"
                  defaultValue={analysis.detection?.time_to_detect}
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                  placeholder="How long until we notice? (e.g., '< 1 minute')"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Existing Alerts</label>
                {analysis.detection?.alerts?.map((alert, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-blue-50 rounded mb-2">
                    <Bell className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-gray-900">{alert}</span>
                  </div>
                )) || (
                  <textarea
                    className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                    rows="2"
                    placeholder="List monitoring alerts that would fire"
                  />
                )}
              </div>
            </div>
          </div>

          {/* Section 4: Current Protections */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <Shield className="w-5 h-5 text-green-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Current Protections</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">What do we already have in place?</p>
            
            {analysis.current_protections?.map((protection, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded mb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className={`w-4 h-4 ${
                    protection.status === 'implemented' ? 'text-green-600' : 'text-yellow-600'
                  }`} />
                  <span className="text-sm font-medium text-gray-900">{protection.type}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    protection.effectiveness === 'high' ? 'bg-green-100 text-green-800' :
                    protection.effectiveness === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {protection.effectiveness} effectiveness
                  </span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    protection.status === 'implemented' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-200 text-gray-700'
                  }`}>
                    {protection.status}
                  </span>
                </div>
              </div>
            )) || (
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                rows="3"
                placeholder="• Circuit breakers?&#10;• Retry logic?&#10;• Rate limiting?&#10;• Fallbacks?&#10;• Timeouts?"
              />
            )}
          </div>

          {/* Section 5: Failure Modes Detail */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-5 h-5 text-purple-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Specific Failure Modes</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Different ways this scenario can happen</p>
            
            {analysis.failure_modes?.map((mode, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4 mb-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Trigger</label>
                    <p className="text-sm text-gray-900 mt-1">{mode.trigger}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">Recovery Time</label>
                    <p className="text-sm text-gray-900 mt-1">{mode.recovery_time}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">What Breaks</label>
                    <p className="text-sm text-red-700 mt-1">{mode.what_breaks}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase">What Still Works</label>
                    <p className="text-sm text-green-700 mt-1">{mode.what_still_works}</p>
                  </div>
                </div>
              </div>
            )) || (
              <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:bg-gray-50">
                <Plus className="w-5 h-5 mx-auto mb-2" />
                Add Failure Mode
              </button>
            )}
          </div>

          {/* Section 6: Improvements Needed */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <Wrench className="w-5 h-5 text-indigo-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Improvements Needed</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">What should we do to better handle this?</p>
            
            {analysis.improvements?.map((improvement, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded mb-2">
                <span className="text-sm text-gray-900">{improvement.action}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    improvement.priority === 'high' ? 'bg-red-100 text-red-800' :
                    improvement.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {improvement.priority} priority
                  </span>
                  <span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">
                    {improvement.effort} effort
                  </span>
                </div>
              </div>
            )) || (
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                rows="3"
                placeholder="What gaps exist in our current protections?"
              />
            )}
          </div>

          {/* Section 7: Testing */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <TestTube className="w-5 h-5 text-pink-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900">Chaos Tests</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">How do we validate our protections work?</p>
            
            {analysis.tests?.map((test, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded mb-2">
                <span className="text-sm text-gray-900">{test.name}</span>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded ${
                    test.status === 'passing' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {test.status}
                  </span>
                  <span className="text-xs text-gray-500">{test.last_run}</span>
                </div>
              </div>
            )) || (
              <textarea
                className="w-full border border-gray-300 rounded-lg p-3 text-sm"
                rows="2"
                placeholder="Describe chaos experiments to validate this scenario"
              />
            )}
          </div>

        </div>

        {/* Save Actions */}
        <div className="flex gap-3">
          <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 font-medium">
            Save Analysis
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Save as Draft
          </button>
        </div>
      </div>
    );
  };

  const ApplicationInfo = () => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{selectedApp.name}</h3>
          <p className="text-sm text-gray-600 mt-1">Complete the FMEA analysis for this application</p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 flex items-center text-sm">
          <Edit2 className="w-4 h-4 mr-1" />
          Edit Info
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase">Type</label>
          <p className="text-sm text-gray-900 mt-1">{selectedApp.type}</p>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase">Language</label>
          <p className="text-sm text-gray-900 mt-1">{selectedApp.language}</p>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase">Platform</label>
          <p className="text-sm text-gray-900 mt-1">{selectedApp.platform}</p>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase">Completeness</label>
          <p className="text-sm text-gray-900 mt-1">{selectedApp.completeness}%</p>
        </div>
      </div>
    </div>
  );

  const GuidedWorkflow = () => {
    const stepData = fmeaSteps[currentStep];
    
    return (
      <div className="space-y-6">
        <button
          onClick={() => setView('applications')}
          className="text-blue-600 hover:text-blue-700 flex items-center text-sm mb-4"
        >
          ← Back to Applications
        </button>

        <ApplicationInfo />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">FMEA Analysis Workflow</h2>
          <button
            onClick={() => setPowerUserMode(true)}
            className="flex items-center text-sm text-gray-600 hover:text-gray-900"
          >
            <Table className="w-4 h-4 mr-2" />
            Switch to Power User Mode
          </button>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center mb-6">
            {fmeaSteps.map((step, idx) => (
              <React.Fragment key={step.id}>
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0 ${
                    idx === currentStep
                      ? 'bg-blue-600 text-white'
                      : idx < currentStep
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {idx < currentStep ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {idx < fmeaSteps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-4 ${
                      idx < currentStep ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
          
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900">{stepData.label}</h3>
            <p className="text-sm text-gray-600 mt-1">Step {currentStep + 1} of {fmeaSteps.length}</p>
          </div>
        </div>

        {/* Help Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowHelp({ ...showHelp, [stepData.id]: !showHelp[stepData.id] })}
            className="flex items-center text-sm text-blue-600 hover:text-blue-700"
          >
            <HelpCircle className="w-4 h-4 mr-1" />
            {showHelp[stepData.id] ? 'Hide' : 'Show'} Help
          </button>
        </div>

        <ContextualHelp stepId={stepData.id} />

        {/* Step Content */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {renderStepContent(stepData.id)}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(fmeaSteps.length - 1, currentStep + 1))}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            {currentStep === fmeaSteps.length - 1 ? 'Complete' : 'Next'}
          </button>
        </div>
      </div>
    );
  };

  const renderStepContent = (stepId) => {
    switch (stepId) {
      case 'architecture':
        return (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Upload architecture diagram (PNG, JPG, or PDF)</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Choose File
              </button>
            </div>
            <div className="text-center text-gray-500">or</div>
            <button className="w-full border border-gray-300 rounded-lg p-4 hover:bg-gray-50">
              Create diagram using built-in editor
            </button>
          </div>
        );
      
      case 'consumers':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              {selectedApp.consumers.map((consumer, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <Users className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{consumer}</span>
                  </div>
                  <button className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
            <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:bg-gray-50 flex items-center justify-center">
              <Plus className="w-5 h-5 mr-2" />
              Add Consumer
            </button>
          </div>
        );
      
      case 'dependencies':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              {selectedApp.dependencies.map((dep, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center">
                    <GitBranch className="w-5 h-5 text-gray-400 mr-3" />
                    <span className="text-gray-900">{dep}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Critical</span>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:bg-gray-50 flex items-center justify-center">
              <Plus className="w-5 h-5 mr-2" />
              Add Dependency
            </button>
          </div>
        );
      
      case 'failureModes':
        return <ScenariosList />;
      
      default:
        return (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Content for this step coming soon</p>
          </div>
        );
    }
  };

  const PowerUserView = () => (
    <div className="space-y-6">
      <button
        onClick={() => setView('applications')}
        className="text-blue-600 hover:text-blue-700 flex items-center text-sm mb-4"
      >
        ← Back to Applications
      </button>

      <ApplicationInfo />

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Power User Mode - All Failure Modes</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setPowerUserMode(false)}
            className="flex items-center text-sm text-gray-600 hover:text-gray-900"
          >
            <Layout className="w-4 h-4 mr-2" />
            Switch to Guided Mode
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            Export to Excel
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-700 sticky left-0 bg-gray-50">Failure Mode</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">SLI</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">SLO</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Metric</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Symptoms</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Root Causes</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Mitigations</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Monitoring</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Testing</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {selectedApp.fmea.failureModes?.map((fm) => (
              <tr key={fm.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 sticky left-0 bg-white font-medium text-gray-900">{fm.mode}</td>
                <td className="px-4 py-3">{fm.sli}</td>
                <td className="px-4 py-3">{fm.slo}</td>
                <td className="px-4 py-3">{fm.metric}</td>
                <td className="px-4 py-3 text-gray-600">{fm.symptom}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {fm.rootCauses.map((rc, i) => (
                      <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">{rc}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {fm.mitigations.map((m, i) => (
                      <span key={i} className="text-xs bg-blue-100 px-2 py-1 rounded">{m}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {fm.monitoring.map((mon, i) => (
                      <span key={i} className="text-xs bg-green-100 px-2 py-1 rounded">{mon}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600">{fm.testing}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            <tr className="bg-blue-50">
              <td colSpan="10" className="px-4 py-3 text-center">
                <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center justify-center w-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Failure Mode
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <AlertTriangle className="w-8 h-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">IT FMEA System</h1>
                <p className="text-sm text-gray-600">Failure Mode and Effects Analysis</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-gray-600 hover:text-gray-900">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {view === 'applications' && <ApplicationsList />}
        {view === 'fmea-workflow' && !powerUserMode && <GuidedWorkflow />}
        {view === 'fmea-workflow' && powerUserMode && <PowerUserView />}
        {view === 'scenario-analysis' && <FailureAnalysis />}
      </div>
    </div>
  );
};

export default FMEAWizard;