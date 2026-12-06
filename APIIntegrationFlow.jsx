import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const APIIntegrationFlow = () => {
  const [activeStep, setActiveStep] = useState(0);

  const flowSteps = [
    {
      id: 1,
      title: "URL Validation",
      description: "Frontend validates URL format, checks for malformed patterns, and sanitizes input before processing",
      icon: "Link",
      details: [
        "URL format validation using regex patterns",
        "Protocol verification (HTTP/HTTPS)",
        "Domain name syntax checking",
        "Input sanitization and encoding"
      ],
      code: `// URL Validation Example
const validateURL = (url) => {
  const urlPattern = /^https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)$/;
  return urlPattern.test(url);
};`
    },
    {
      id: 2,
      title: "API Request",
      description: "Secure request sent to Google Gemini API with proper authentication and rate limiting",
      icon: "Send",
      details: [
        "API key authentication via environment variables",
        "Request rate limiting (100 requests/minute)",
        "Timeout handling (30 second limit)",
        "Request payload encryption"
      ],
      code: `// API Request Configuration
const apiConfig = {
  endpoint: 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + process.env.GEMINI_API_KEY
  },
  timeout: 30000
};`
    },
    {
      id: 3,
      title: "AI Analysis",
      description: "Gemini AI processes URL through multiple security assessment models and threat intelligence",
      icon: "Brain",
      details: [
        "Multi-model threat detection analysis",
        "Domain reputation scoring",
        "Content pattern recognition",
        "Behavioral analysis algorithms"
      ],
      code: `// Analysis Prompt Structure
const analysisPrompt = {
  contents: [{
    parts: [{
      text: "Analyze this URL for security threats: " + url + "\\n\\nProvide assessment for: malware, phishing, suspicious patterns, domain reputation"
    }]
  }]
};`
    },
    {
      id: 4,
      title: "Response Processing",
      description: "AI response parsed, validated, and formatted into structured security assessment data",
      icon: "Database",
      details: [
        "JSON response validation",
        "Confidence score calculation",
        "Threat categorization",
        "Risk level determination"
      ],
      code: `// Response Processing
const processResponse = (response) => {
  return {
    verdict: response.verdict,
    confidence: response.confidence,
    threats: response.threats,
    riskLevel: calculateRiskLevel(response)
  };
};`
    },
    {
      id: 5,
      title: "Fallback Trigger",
      description: "If Gemini API fails, system automatically switches to local ML model for continued analysis",
      icon: "RefreshCw",
      details: [
        "API failure detection",
        "Automatic fallback activation",
        "Local model initialization",
        "Seamless user experience"
      ],
      code: `// Fallback Implementation
const analyzeWithFallback = async (url) => {
  try {
    return await geminiAnalysis(url);
  } catch (error) {
    console.log('Falling back to local ML');
    return await localMLAnalysis(url);
  }
};`
    },
    {
      id: 6,
      title: "Result Display",
      description: "Processed results displayed in user interface with clear verdict, confidence score, and detailed findings",
      icon: "Monitor",
      details: [
        "Real-time result rendering",
        "Interactive confidence visualization",
        "Detailed threat breakdown",
        "Export functionality activation"
      ],
      code: `// Result Display Component
const SecurityResult = ({ result }) => (
  <div className="result-card">
    <h3>{result.verdict}</h3>
    <div className="confidence-score">
      {result.confidence}%
    </div>
  </div>
);`
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">API Integration Workflow</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Detailed flow showing how CyberSentinel processes URLs through Google Gemini API with intelligent fallback mechanisms.
        </p>
      </div>
      {/* Flow Visualization */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          {flowSteps?.map((step, index) => (
            <div key={step?.id} className="flex flex-col items-center space-y-2">
              <button
                onClick={() => setActiveStep(index)}
                className={`w-16 h-16 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-card border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                <Icon name={step?.icon} size={24} />
              </button>
              <span className={`text-sm font-medium text-center ${
                activeStep === index ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {step?.title}
              </span>
              {index < flowSteps?.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border transform translate-x-2" />
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Step Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
              <Icon name={flowSteps?.[activeStep]?.icon} size={24} className="text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">
                {flowSteps?.[activeStep]?.title}
              </h3>
              <p className="text-muted-foreground">
                {flowSteps?.[activeStep]?.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-foreground">Implementation Details</h4>
              <ul className="space-y-2">
                {flowSteps?.[activeStep]?.details?.map((detail, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-medium text-foreground">Code Example</h4>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                  {flowSteps?.[activeStep]?.code}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-primary mb-2">~8s</div>
          <div className="text-sm text-muted-foreground">Average Analysis Time</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-success mb-2">99.2%</div>
          <div className="text-sm text-muted-foreground">API Success Rate</div>
        </div>
        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <div className="text-3xl font-bold text-warning mb-2">100/min</div>
          <div className="text-sm text-muted-foreground">Rate Limit</div>
        </div>
      </div>
    </div>
  );
};

export default APIIntegrationFlow;