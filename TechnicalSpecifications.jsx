import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TechnicalSpecifications = () => {
  const [activeTab, setActiveTab] = useState('api');

  const apiEndpoints = [
    {
      method: "POST",
      endpoint: "/api/analyze",
      description: "Primary URL analysis endpoint",
      parameters: [
        { name: "url", type: "string", required: true, description: "Target URL to analyze" },
        { name: "deep_scan", type: "boolean", required: false, description: "Enable comprehensive analysis" },
        { name: "timeout", type: "integer", required: false, description: "Analysis timeout in seconds" }
      ],
      response: {
        verdict: "string",
        confidence: "number",
        threats: "array",
        metadata: "object"
      }
    },
    {
      method: "GET",
      endpoint: "/api/health",
      description: "System health check endpoint",
      parameters: [],
      response: {
        status: "string",
        uptime: "number",
        api_status: "object"
      }
    },
    {
      method: "POST",
      endpoint: "/api/export",
      description: "Report export functionality",
      parameters: [
        { name: "analysis_id", type: "string", required: true, description: "Analysis result identifier" },
        { name: "format", type: "string", required: true, description: "Export format (PDF, CSV, JSON)" },
        { name: "options", type: "object", required: false, description: "Export configuration options" }
      ],
      response: {
        download_url: "string",
        expires_at: "string"
      }
    }
  ];

  const securityProtocols = [
    {
      protocol: "HTTPS/TLS 1.3",
      description: "End-to-end encryption for all API communications",
      implementation: "All requests encrypted with TLS 1.3, certificate pinning enabled",
      status: "Active"
    },
    {
      protocol: "API Key Authentication",
      description: "Secure API key management and rotation",
      implementation: "Environment-based key storage, automatic rotation every 90 days",
      status: "Active"
    },
    {
      protocol: "Rate Limiting",
      description: "Request throttling and abuse prevention",
      implementation: "100 requests/minute per client, sliding window algorithm",
      status: "Active"
    },
    {
      protocol: "Input Validation",
      description: "Comprehensive input sanitization and validation",
      implementation: "Multi-layer validation, XSS prevention, SQL injection protection",
      status: "Active"
    },
    {
      protocol: "CORS Policy",
      description: "Cross-origin request security",
      implementation: "Strict CORS policy, whitelisted domains only",
      status: "Active"
    }
  ];

  const dataProcessing = [
    {
      stage: "Input Processing",
      description: "URL validation and preprocessing",
      technologies: ["JavaScript RegEx", "URL Parser API", "Input Sanitization"],
      duration: "< 1 second"
    },
    {
      stage: "Feature Extraction",
      description: "Domain analysis and URL structure parsing",
      technologies: ["DNS Resolution", "WHOIS Lookup", "SSL Certificate Check"],
      duration: "2-3 seconds"
    },
    {
      stage: "AI Analysis",
      description: "Machine learning threat detection",
      technologies: ["Google Gemini API", "TensorFlow.js", "Pattern Recognition"],
      duration: "3-5 seconds"
    },
    {
      stage: "Result Compilation",
      description: "Report generation and confidence scoring",
      technologies: ["JSON Processing", "PDF Generation", "Data Aggregation"],
      duration: "1-2 seconds"
    }
  ];

  const confidenceAlgorithm = [
    {
      factor: "API Response Quality",
      weight: "40%",
      description: "Quality and completeness of AI analysis response"
    },
    {
      factor: "Domain Reputation",
      weight: "25%",
      description: "Historical domain reputation and age factors"
    },
    {
      factor: "SSL Certificate",
      weight: "15%",
      description: "Certificate validity, issuer trust, and configuration"
    },
    {
      factor: "Security Headers",
      weight: "10%",
      description: "Presence and configuration of security headers"
    },
    {
      factor: "URL Structure",
      weight: "10%",
      description: "URL pattern analysis and suspicious indicators"
    }
  ];

  const tabs = [
    { id: 'api', label: 'API Endpoints', icon: 'Globe' },
    { id: 'security', label: 'Security Protocols', icon: 'Shield' },
    { id: 'processing', label: 'Data Processing', icon: 'Database' },
    { id: 'confidence', label: 'Confidence Scoring', icon: 'BarChart3' }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Technical Specifications</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Comprehensive technical documentation covering API endpoints, security protocols, data processing pipelines, and confidence scoring algorithms.
        </p>
      </div>
      {/* Tab Navigation */}
      <div className="bg-card border border-border rounded-lg p-1">
        <div className="flex flex-wrap gap-1">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* API Endpoints Tab */}
      {activeTab === 'api' && (
        <div className="space-y-6">
          {apiEndpoints?.map((endpoint, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center space-x-3 mb-4">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  endpoint?.method === 'POST' ? 'bg-blue-500/10 text-blue-400' : 'bg-green-500/10 text-green-400'
                }`}>
                  {endpoint?.method}
                </span>
                <code className="text-sm font-mono text-foreground bg-muted px-2 py-1 rounded">
                  {endpoint?.endpoint}
                </code>
              </div>
              
              <p className="text-muted-foreground mb-4">{endpoint?.description}</p>

              {endpoint?.parameters?.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-medium text-foreground mb-2">Parameters</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 text-muted-foreground">Name</th>
                          <th className="text-left py-2 text-muted-foreground">Type</th>
                          <th className="text-left py-2 text-muted-foreground">Required</th>
                          <th className="text-left py-2 text-muted-foreground">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        {endpoint?.parameters?.map((param, paramIndex) => (
                          <tr key={paramIndex} className="border-b border-border/50">
                            <td className="py-2 font-mono text-foreground">{param?.name}</td>
                            <td className="py-2 text-muted-foreground">{param?.type}</td>
                            <td className="py-2">
                              <span className={`px-2 py-1 rounded text-xs ${
                                param?.required ? 'bg-red-500/10 text-red-400' : 'bg-gray-500/10 text-gray-400'
                              }`}>
                                {param?.required ? 'Yes' : 'No'}
                              </span>
                            </td>
                            <td className="py-2 text-muted-foreground">{param?.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div>
                <h4 className="font-medium text-foreground mb-2">Response Format</h4>
                <div className="bg-muted rounded-lg p-4">
                  <pre className="text-sm text-foreground font-mono">
                    {JSON.stringify(endpoint?.response, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Security Protocols Tab */}
      {activeTab === 'security' && (
        <div className="space-y-4">
          {securityProtocols?.map((protocol, index) => (
            <div key={index} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-foreground">{protocol?.protocol}</h3>
                <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-medium">
                  {protocol?.status}
                </span>
              </div>
              <p className="text-muted-foreground mb-3">{protocol?.description}</p>
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-sm text-foreground">{protocol?.implementation}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Data Processing Tab */}
      {activeTab === 'processing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dataProcessing?.map((stage, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="font-semibold text-foreground">{stage?.stage}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{stage?.description}</p>
                <div className="space-y-2">
                  {stage?.technologies?.map((tech, techIndex) => (
                    <span key={techIndex} className="inline-block bg-muted px-2 py-1 rounded text-xs text-foreground mr-1 mb-1">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">Duration: </span>
                  <span className="text-xs font-medium text-foreground">{stage?.duration}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Processing Pipeline Flow</h3>
            <div className="flex items-center justify-between space-x-4 overflow-x-auto">
              {dataProcessing?.map((stage, index) => (
                <React.Fragment key={index}>
                  <div className="flex flex-col items-center space-y-2 min-w-0 flex-1">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-lg flex items-center justify-center">
                      <span className="text-primary font-bold">{index + 1}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground text-center">{stage?.stage}</span>
                    <span className="text-xs text-muted-foreground">{stage?.duration}</span>
                  </div>
                  {index < dataProcessing?.length - 1 && (
                    <Icon name="ArrowRight" size={20} className="text-muted-foreground flex-shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Confidence Scoring Tab */}
      {activeTab === 'confidence' && (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Confidence Score Calculation</h3>
            <p className="text-muted-foreground mb-6">
              CyberSentinel uses a weighted algorithm to calculate confidence scores based on multiple security factors. Each factor contributes to the overall confidence percentage.
            </p>
            
            <div className="space-y-4">
              {confidenceAlgorithm?.map((factor, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                  <div className="flex-shrink-0 w-16 text-center">
                    <span className="text-lg font-bold text-primary">{factor?.weight}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{factor?.factor}</h4>
                    <p className="text-sm text-muted-foreground">{factor?.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full"
                        style={{ width: factor?.weight }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Score Ranges</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">High Confidence</span>
                  <span className="px-3 py-1 bg-success/10 text-success rounded-full text-sm font-medium">85-100%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Medium Confidence</span>
                  <span className="px-3 py-1 bg-warning/10 text-warning rounded-full text-sm font-medium">60-84%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Low Confidence</span>
                  <span className="px-3 py-1 bg-error/10 text-error rounded-full text-sm font-medium">0-59%</span>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Algorithm Performance</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Calibration Accuracy</span>
                  <span className="font-medium text-foreground">96.3%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mean Absolute Error</span>
                  <span className="font-medium text-foreground">3.7%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Reliability Index</span>
                  <span className="font-medium text-foreground">0.94</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TechnicalSpecifications;