import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IntegrationGuide = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [copiedCode, setCopiedCode] = useState(null);

  const integrationSteps = [
    {
      step: 1,
      title: "API Key Setup",
      description: "Configure your environment with the necessary API credentials",
      icon: "Key",
      details: [
        "Obtain API key from CyberSentinel dashboard",
        "Set environment variables securely",
        "Configure rate limiting parameters",
        "Test authentication endpoint"
      ]
    },
    {
      step: 2,
      title: "SDK Installation",
      description: "Install the CyberSentinel SDK for your preferred programming language",
      icon: "Download",
      details: [
        "Choose appropriate SDK version",
        "Install via package manager",
        "Import required modules",
        "Initialize client configuration"
      ]
    },
    {
      step: 3,
      title: "Basic Integration",
      description: "Implement basic URL analysis functionality in your application",
      icon: "Code",
      details: [
        "Create analysis request",
        "Handle API responses",
        "Implement error handling",
        "Parse security results"
      ]
    },
    {
      step: 4,
      title: "Advanced Features",
      description: "Leverage advanced features like batch processing and webhooks",
      icon: "Settings",
      details: [
        "Batch URL analysis",
        "Webhook notifications",
        "Custom confidence thresholds",
        "Report generation"
      ]
    }
  ];

  const codeExamples = {
    javascript: {
      installation: `npm install cybersentinel-sdk`,
      basic: `import { CyberSentinel } from 'cybersentinel-sdk';

const client = new CyberSentinel({
  apiKey: process.env.CYBERSENTINEL_API_KEY,
  timeout: 30000
});

async function analyzeURL(url) {
  try {
    const result = await client.analyze({
      url: url,
      deepScan: true
    });
    
    console.log('Verdict:', result.verdict);
    console.log('Confidence:', result.confidence);
    console.log('Threats:', result.threats);
    
    return result;
  } catch (error) {
    console.error('Analysis failed:', error);
    throw error;
  }
}`,
      advanced: `// Batch analysis
const urls = [
  'https://example.com',
  'https://suspicious-site.com',
  'https://malware-test.com'
];

const batchResults = await client.analyzeBatch({
  urls: urls,
  options: {
    deepScan: true,
    includeScreenshot: false,
    timeout: 45000
  }
});

// Webhook setup
await client.setupWebhook({
  url: 'https://your-app.com/webhook',
  events: ['analysis.completed', 'analysis.failed'],
  secret: 'your-webhook-secret'
});`
    },
    python: {
      installation: `pip install cybersentinel-sdk`,
      basic: `from cybersentinel import CyberSentinel

client = CyberSentinel(
    api_key=os.getenv('CYBERSENTINEL_API_KEY'),
    timeout=30
)

def analyze_url(url):
    try:
        result = client.analyze(
            url=url,
            deep_scan=True
        )
        
        print(f"Verdict: {result.verdict}")
        print(f"Confidence: {result.confidence}")
        print(f"Threats: {result.threats}")
        
        return result
    except Exception as error:
        print(f"Analysis failed: {error}")
        raise`,
      advanced: `# Batch analysis
urls = [
    'https://example.com',
    'https://suspicious-site.com',
    'https://malware-test.com'
]

batch_results = client.analyze_batch(
    urls=urls,
    options={
        'deep_scan': True,
        'include_screenshot': False,
        'timeout': 45
    }
)

# Webhook setup
client.setup_webhook(
    url='https://your-app.com/webhook',
    events=['analysis.completed', 'analysis.failed'],
    secret='your-webhook-secret'
)`
    },
    curl: {
      installation: `# No installation required - use curl directly`,
      basic: `curl -X POST https://api.cybersentinel.com/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \ -H"Content-Type: application/json" \\
  -d '{
    "url": "https://example.com",
    "deep_scan": true,
    "timeout": 30
  }'`,
      advanced: `# Batch analysis
curl -X POST https://api.cybersentinel.com/v1/analyze/batch \\
  -H "Authorization: Bearer YOUR_API_KEY" \ -H"Content-Type: application/json" \\
  -d '{
    "urls": [
      "https://example.com",
      "https://suspicious-site.com"
    ],
    "options": {
      "deep_scan": true,
      "timeout": 45
    }
  }'`
    }
  };

  const languages = [
    { id: 'javascript', name: 'JavaScript', icon: 'Code' },
    { id: 'python', name: 'Python', icon: 'Code' },
    { id: 'curl', name: 'cURL', icon: 'Terminal' }
  ];

  const copyToClipboard = async (code, type) => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopiedCode(`${selectedLanguage}-${type}`);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">Integration Guide</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Step-by-step guide to integrate CyberSentinel's security analysis capabilities into your applications with comprehensive code examples.
        </p>
      </div>
      {/* Integration Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {integrationSteps?.map((step) => (
          <div key={step?.step} className="bg-card border border-border rounded-lg p-6 text-center">
            <div className="flex items-center justify-center w-16 h-16 bg-primary/10 border border-primary/20 rounded-full mx-auto mb-4">
              <Icon name={step?.icon} size={24} className="text-primary" />
            </div>
            <div className="text-sm font-bold text-primary mb-2">Step {step?.step}</div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{step?.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{step?.description}</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              {step?.details?.map((detail, index) => (
                <li key={index} className="flex items-center space-x-1">
                  <Icon name="CheckCircle" size={12} className="text-success flex-shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {/* Code Examples */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Code" size={24} className="text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Code Examples</h3>
        </div>

        {/* Language Selection */}
        <div className="flex flex-wrap gap-2 mb-6">
          {languages?.map((lang) => (
            <Button
              key={lang?.id}
              variant={selectedLanguage === lang?.id ? "default" : "outline"}
              onClick={() => setSelectedLanguage(lang?.id)}
              iconName={lang?.icon}
              iconPosition="left"
              iconSize={16}
              className="text-sm"
            >
              {lang?.name}
            </Button>
          ))}
        </div>

        {/* Installation */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-medium text-foreground">Installation</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(codeExamples?.[selectedLanguage]?.installation, 'installation')}
                iconName={copiedCode === `${selectedLanguage}-installation` ? "Check" : "Copy"}
                iconSize={16}
              >
                {copiedCode === `${selectedLanguage}-installation` ? 'Copied!' : 'Copy'}
              </Button>
            </div>
            <div className="bg-muted rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-foreground font-mono">
                {codeExamples?.[selectedLanguage]?.installation}
              </pre>
            </div>
          </div>

          {/* Basic Usage */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-medium text-foreground">Basic Usage</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(codeExamples?.[selectedLanguage]?.basic, 'basic')}
                iconName={copiedCode === `${selectedLanguage}-basic` ? "Check" : "Copy"}
                iconSize={16}
              >
                {copiedCode === `${selectedLanguage}-basic` ? 'Copied!' : 'Copy'}
              </Button>
            </div>
            <div className="bg-muted rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                {codeExamples?.[selectedLanguage]?.basic}
              </pre>
            </div>
          </div>

          {/* Advanced Usage */}
          {codeExamples?.[selectedLanguage]?.advanced && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-lg font-medium text-foreground">Advanced Usage</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(codeExamples?.[selectedLanguage]?.advanced, 'advanced')}
                  iconName={copiedCode === `${selectedLanguage}-advanced` ? "Check" : "Copy"}
                  iconSize={16}
                >
                  {copiedCode === `${selectedLanguage}-advanced` ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-foreground font-mono whitespace-pre-wrap">
                  {codeExamples?.[selectedLanguage]?.advanced}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Best Practices */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Lightbulb" size={24} className="text-warning" />
          <h3 className="text-xl font-semibold text-foreground">Best Practices</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Security</h4>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Store API keys in environment variables, never in code</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Implement proper error handling for API failures</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Use HTTPS for all API communications</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Validate and sanitize all input URLs</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Performance</h4>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Implement caching for frequently analyzed URLs</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Use batch processing for multiple URLs</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Set appropriate timeout values</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Monitor API usage and rate limits</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Support Resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <Icon name="Book" size={32} className="text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Documentation</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Comprehensive API documentation with examples and tutorials
          </p>
          <Button variant="outline" size="sm" fullWidth>
            View Docs
          </Button>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <Icon name="MessageCircle" size={32} className="text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Support</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Get help from our technical support team
          </p>
          <Button variant="outline" size="sm" fullWidth>
            Contact Support
          </Button>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 text-center">
          <Icon name="Github" size={32} className="text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">Examples</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Sample applications and integration examples
          </p>
          <Button variant="outline" size="sm" fullWidth>
            View Examples
          </Button>
        </div>
      </div>
    </div>
  );
};

export default IntegrationGuide;