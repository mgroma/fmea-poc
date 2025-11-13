import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, HelpCircle, CheckCircle, ChevronRight, Layout, Table, Upload, Download, AlertCircle, Database, Cpu, Cloud, Users, GitBranch, Activity, AlertTriangle, Target, Eye, Wrench, TestTube } from 'lucide-react';

const FMEAWizard = () => {
  const [view, setView] = useState('applications');
  const [selectedApp, setSelectedApp] = useState(null);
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
      fmea: {
        architectureDone: true,
        consumersDone: true,
        dependenciesDone: true,
        failureModes: [
          {
            id: 1,
            mode: 'Database Connection Pool Exhaustion',
            sli: 'Availability',
            slo: '99.9%',
            metric: 'success_rate',
            symptom: 'Increased error rate, timeouts',
            rootCauses: ['Connection leak', 'Spike in traffic', 'Slow queries'],
            mitigations: ['Connection pool monitoring', 'Auto-scaling', 'Circuit breaker'],
            monitoring: ['Connection pool metrics', 'Query performance'],
            testing: 'Chaos testing - connection pool exhaustion'
          }
        ]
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
      fmea: {}
    }
  ]);

  const fmeaSteps = [
    { id: 'architecture', label: 'Architecture Diagram', icon: Layout, done: false },
    { id: 'consumers', label: 'Consumers', icon: Users, done: false },
    { id: 'dependencies', label: 'Dependencies', icon: GitBranch, done: false },
    { id: 'failureModes', label: 'Failure Modes', icon: AlertTriangle, done: false },
    { id: 'sli-slo', label: 'SLI/SLO/Metrics', icon: Target, done: false },
    { id: 'symptoms', label: 'Symptoms', icon: Eye, done: false },
    { id: 'rootCauses', label: 'Root Causes', icon: Database, done: false },
    { id: 'mitigations', label: 'Mitigations', icon: Wrench, done: false },
    { id: 'monitoring', label: 'Monitoring', icon: Activity, done: false },
    { id: 'testing', label: 'Fault Testing', icon: TestTube, done: false }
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
      title: 'Failure Modes',
      description: 'Describe specific ways your system can fail. Be concrete and specific rather than generic.',
      tips: ['Focus on "what" fails, not "why"', 'Example: "Database connection timeout" not "System slow"', 'Consider partial failures', 'Think about cascading failures']
    },
    'sli-slo': {
      title: 'SLI/SLO/Metrics',
      description: 'Define Service Level Indicators (what you measure), Service Level Objectives (target values), and specific metrics affected by this failure.',
      tips: ['SLI examples: Availability, Latency, Error Rate', 'SLO example: 99.9% availability', 'Link to monitoring dashboards', 'Use measurable metrics']
    },
    symptoms: {
      title: 'Failure Symptoms',
      description: 'Describe observable signs when this failure occurs. How would you know this failure is happening?',
      tips: ['User-visible symptoms', 'System behavior changes', 'Error messages or logs', 'Performance degradation patterns']
    },
    rootCauses: {
      title: 'Root Causes',
      description: 'Identify underlying reasons that could trigger this failure mode. Use "5 Whys" technique if helpful.',
      tips: ['Technical causes (bugs, resource limits)', 'Operational causes (config errors)', 'External causes (third-party outages)', 'Human factors (deployment errors)']
    },
    mitigations: {
      title: 'Mitigations',
      description: 'Define preventive measures, automated responses, and manual procedures to prevent or minimize failure impact.',
      tips: ['Preventive: Circuit breakers, rate limiting', 'Detective: Alerting, monitoring', 'Corrective: Auto-scaling, failover', 'Document manual runbooks']
    },
    monitoring: {
      title: 'Root Cause Monitoring',
      description: 'Specify metrics and alerts to detect root causes before they cause failures.',
      tips: ['Proactive monitoring of underlying issues', 'Leading indicators', 'Threshold-based alerts', 'Link to dashboards']
    },
    testing: {
      title: 'Fault Testing',
      description: 'Define chaos engineering or fault injection tests to validate your mitigations work as expected.',
      tips: ['Simulate realistic failure scenarios', 'Test in non-production first', 'Verify monitoring triggers', 'Document test procedures']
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
          <div className="flex items-center justify-between mb-6">
            {fmeaSteps.map((step, idx) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full ${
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
                    className={`w-12 h-1 mx-2 ${
                      idx < currentStep ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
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
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              {selectedApp.fmea.failureModes?.map((fm, idx) => (
                <div key={fm.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start">
                      <AlertTriangle className="w-5 h-5 text-orange-500 mr-3 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-gray-900">{fm.mode}</h4>
                        <p className="text-sm text-gray-600 mt-1">
                          Affects: {fm.sli} | SLO: {fm.slo}
                        </p>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700">
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 text-gray-600 hover:bg-gray-50 flex items-center justify-center">
              <Plus className="w-5 h-5 mr-2" />
              Add Failure Mode
            </button>
          </div>
        );
      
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
      </div>
    </div>
  );
};

export default FMEAWizard;