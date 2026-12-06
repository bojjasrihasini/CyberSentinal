import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityHeaders = ({ headersData }) => {
  const mockData = headersData || {
    headers: [
      {
        name: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
        status: "present",
        description: "Enforces secure HTTPS connections to the server",
        recommendation: "Header is properly configured"
      },
      {
        name: "Content-Security-Policy",
        value: null,
        status: "missing",
        description: "Controls resources the user agent is allowed to load for a given page",
        recommendation: "Implement CSP to prevent XSS attacks"
      },
      {
        name: "X-Frame-Options",
        value: "DENY",
        status: "present",
        description: "Prevents the page from being displayed in a frame",
        recommendation: "Header is properly configured"
      },
      {
        name: "X-Content-Type-Options",
        value: "nosniff",
        status: "present",
        description: "Prevents MIME type sniffing",
        recommendation: "Header is properly configured"
      },
      {
        name: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
        status: "present",
        description: "Controls how much referrer information is included with requests",
        recommendation: "Header is properly configured"
      },
      {
        name: "X-XSS-Protection",
        value: null,
        status: "missing",
        description: "Enables XSS filtering in older browsers",
        recommendation: "Add X-XSS-Protection: 1; mode=block"
      },
      {
        name: "Permissions-Policy",
        value: null,
        status: "missing",
        description: "Controls which browser features can be used",
        recommendation: "Consider implementing Permissions-Policy for enhanced security"
      }
    ],
    securityScore: 71,
    totalHeaders: 7,
    presentHeaders: 4,
    missingHeaders: 3,
    recommendations: [
      {
        priority: "high",
        header: "Content-Security-Policy",
        description: "Implement a Content Security Policy to prevent XSS attacks and data injection",
        example: "Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'"
      },
      {
        priority: "medium",
        header: "X-XSS-Protection",
        description: "Enable XSS protection for legacy browser support",
        example: "X-XSS-Protection: 1; mode=block"
      },
      {
        priority: "low",
        header: "Permissions-Policy",
        description: "Control browser feature access for enhanced privacy",
        example: "Permissions-Policy: camera=(), microphone=(), geolocation=()"
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'present':
        return 'bg-success/10 border-success/20 text-success';
      case 'missing':
        return 'bg-error/10 border-error/20 text-error';
      case 'weak':
        return 'bg-warning/10 border-warning/20 text-warning';
      default:
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'present':
        return 'CheckCircle';
      case 'missing':
        return 'XCircle';
      case 'weak':
        return 'AlertTriangle';
      default:
        return 'HelpCircle';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'bg-error/10 border-error/20 text-error';
      case 'medium':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'low':
        return 'bg-success/10 border-success/20 text-success';
      default:
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="space-y-6">
      {/* Security Headers Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Shield" size={20} />
          <span>Security Headers Overview</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Award" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Security Score</span>
            </div>
            <p className={`text-2xl font-bold ${getScoreColor(mockData?.securityScore)}`}>
              {mockData?.securityScore}/100
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-muted-foreground">Present</span>
            </div>
            <p className="text-2xl font-bold text-success">{mockData?.presentHeaders}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="XCircle" size={16} className="text-error" />
              <span className="text-sm font-medium text-muted-foreground">Missing</span>
            </div>
            <p className="text-2xl font-bold text-error">{mockData?.missingHeaders}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="List" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Total Checked</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{mockData?.totalHeaders}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Security Headers Implementation</span>
            <span className="text-sm text-muted-foreground">
              {Math.round((mockData?.presentHeaders / mockData?.totalHeaders) * 100)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-1000 ease-out ${
                mockData?.securityScore >= 80 
                  ? 'bg-success' 
                  : mockData?.securityScore >= 60 
                    ? 'bg-warning' :'bg-error'
              }`}
              style={{ width: `${(mockData?.presentHeaders / mockData?.totalHeaders) * 100}%` }}
            />
          </div>
        </div>
      </div>
      {/* Headers Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="List" size={20} />
          <span>Headers Analysis</span>
        </h3>
        
        <div className="space-y-4">
          {mockData?.headers?.map((header, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={getStatusIcon(header?.status)} 
                    size={20} 
                    className={header?.status === 'present' ? 'text-success' : header?.status === 'missing' ? 'text-error' : 'text-warning'}
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-foreground font-mono">{header?.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{header?.description}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(header?.status)}`}>
                  {header?.status?.charAt(0)?.toUpperCase() + header?.status?.slice(1)}
                </span>
              </div>
              
              {header?.value && (
                <div className="mb-3">
                  <span className="text-xs text-muted-foreground">Current Value:</span>
                  <div className="bg-muted/30 rounded p-2 mt-1">
                    <code className="text-xs text-foreground font-mono">{header?.value}</code>
                  </div>
                </div>
              )}
              
              <div className="flex items-start space-x-2">
                <Icon 
                  name={header?.status === 'present' ? 'CheckCircle' : 'AlertCircle'} 
                  size={14} 
                  className={header?.status === 'present' ? 'text-success mt-0.5' : 'text-warning mt-0.5'}
                />
                <p className="text-xs text-muted-foreground flex-1">{header?.recommendation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Recommendations */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Lightbulb" size={20} />
          <span>Security Recommendations</span>
        </h3>
        
        <div className="space-y-4">
          {mockData?.recommendations?.map((rec, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3 mb-3">
                <Icon name="AlertCircle" size={16} className="text-warning mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="text-sm font-semibold text-foreground">{rec?.header}</h4>
                    <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getPriorityColor(rec?.priority)}`}>
                      {rec?.priority?.charAt(0)?.toUpperCase() + rec?.priority?.slice(1)} Priority
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{rec?.description}</p>
                  
                  <div>
                    <span className="text-xs text-muted-foreground">Example Implementation:</span>
                    <div className="bg-muted/30 rounded p-2 mt-1">
                      <code className="text-xs text-foreground font-mono">{rec?.example}</code>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Security Headers Best Practices */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="BookOpen" size={20} />
          <span>Security Headers Best Practices</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground">Content Security Policy</h4>
                <p className="text-xs text-muted-foreground">Prevents XSS attacks by controlling resource loading</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground">Strict Transport Security</h4>
                <p className="text-xs text-muted-foreground">Enforces HTTPS connections for enhanced security</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground">X-Frame-Options</h4>
                <p className="text-xs text-muted-foreground">Prevents clickjacking attacks through frame embedding</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground">X-Content-Type-Options</h4>
                <p className="text-xs text-muted-foreground">Prevents MIME type confusion attacks</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground">Referrer Policy</h4>
                <p className="text-xs text-muted-foreground">Controls referrer information disclosure</p>
              </div>
            </div>
            <div className="flex items-start space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground">Permissions Policy</h4>
                <p className="text-xs text-muted-foreground">Controls browser feature access and privacy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityHeaders;