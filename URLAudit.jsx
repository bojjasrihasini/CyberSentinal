import React from 'react';
import Icon from '../../../components/AppIcon';

const URLAudit = ({ auditData }) => {
  const mockData = auditData || {
    url: "https://example.com/secure-page?param=value",
    urlStructure: {
      protocol: "https",
      domain: "example.com",
      path: "/secure-page",
      queryParams: ["param=value"],
      fragment: null,
      port: null
    },
    securityIssues: [
      {
        type: "info",
        category: "Protocol",
        issue: "HTTPS Protocol Used",
        description: "Website uses secure HTTPS protocol for encrypted communication",
        severity: "Good",
        recommendation: "Continue using HTTPS for all pages"
      },
      {
        type: "warning",
        category: "Query Parameters",
        issue: "Sensitive Data in URL",
        description: "URL contains query parameters that might expose sensitive information",
        severity: "Medium",
        recommendation: "Use POST requests for sensitive data transmission"
      }
    ],
    httpForms: {
      detected: false,
      count: 0,
      forms: []
    },
    redirectChain: [
      {
        step: 1,
        url: "http://example.com/secure-page?param=value",
        status: 301,
        location: "https://example.com/secure-page?param=value",
        secure: false
      },
      {
        step: 2,
        url: "https://example.com/secure-page?param=value",
        status: 200,
        location: null,
        secure: true
      }
    ],
    urlAnalysis: {
      length: 45,
      hasSpecialChars: true,
      hasNumbers: false,
      suspiciousPatterns: [],
      encodingIssues: false,
      internationalDomain: false
    },
    pathAnalysis: {
      depth: 1,
      hasFileExtension: false,
      fileExtension: null,
      containsAdmin: false,
      containsAPI: false,
      containsPrivate: false
    },
    parameterAnalysis: {
      totalParams: 1,
      sensitiveParams: ["param"],
      sqlInjectionRisk: false,
      xssRisk: false,
      directoryTraversal: false
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'good':
        return 'bg-success/10 border-success/20 text-success';
      case 'high':
        return 'bg-error/10 border-error/20 text-error';
      case 'medium':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'low':
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
      default:
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
    }
  };

  const getIssueIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'error':
        return 'XCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'info':
        return 'Info';
      default:
        return 'HelpCircle';
    }
  };

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return 'text-success';
    if (status >= 300 && status < 400) return 'text-warning';
    return 'text-error';
  };

  const getRiskLevel = (hasRisk) => {
    return hasRisk ? 'High Risk' : 'Low Risk';
  };

  const getRiskColor = (hasRisk) => {
    return hasRisk ? 'text-error' : 'text-success';
  };

  return (
    <div className="space-y-6">
      {/* URL Structure Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Link" size={20} />
          <span>URL Structure Analysis</span>
        </h3>
        
        <div className="mb-4">
          <span className="text-sm text-muted-foreground">Analyzed URL:</span>
          <div className="bg-muted/30 rounded p-3 mt-2">
            <code className="text-sm text-foreground font-mono break-all">{mockData?.url}</code>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Lock" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Protocol</span>
            </div>
            <p className={`font-semibold ${mockData?.urlStructure?.protocol === 'https' ? 'text-success' : 'text-error'}`}>
              {mockData?.urlStructure?.protocol?.toUpperCase()}
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Globe" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Domain</span>
            </div>
            <p className="font-semibold text-foreground">{mockData?.urlStructure?.domain}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Folder" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Path</span>
            </div>
            <p className="font-semibold text-foreground font-mono">{mockData?.urlStructure?.path || '/'}</p>
          </div>
        </div>

        {mockData?.urlStructure?.queryParams?.length > 0 && (
          <div className="mt-4">
            <span className="text-sm font-medium text-muted-foreground">Query Parameters:</span>
            <div className="mt-2 space-y-2">
              {mockData?.urlStructure?.queryParams?.map((param, index) => (
                <div key={index} className="bg-muted/30 rounded p-2">
                  <code className="text-xs text-foreground font-mono">{param}</code>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Security Issues */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="AlertTriangle" size={20} />
          <span>Security Issues</span>
        </h3>
        
        <div className="space-y-4">
          {mockData?.securityIssues?.map((issue, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon 
                  name={getIssueIcon(issue?.type)} 
                  size={16} 
                  className={
                    issue?.type === 'error' ?'text-error mt-0.5' 
                      : issue?.type === 'warning' ?'text-warning mt-0.5' :'text-primary mt-0.5'
                  }
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="text-sm font-semibold text-foreground">{issue?.issue}</h4>
                    <span className="px-2 py-1 bg-muted/50 text-muted-foreground rounded text-xs">
                      {issue?.category}
                    </span>
                    <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getSeverityColor(issue?.severity)}`}>
                      {issue?.severity}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{issue?.description}</p>
                  <div className="flex items-start space-x-2">
                    <Icon name="Lightbulb" size={14} className="text-warning mt-0.5" />
                    <p className="text-xs text-muted-foreground">{issue?.recommendation}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* HTTP Forms Detection */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="FileText" size={20} />
          <span>HTTP Forms Detection</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon 
                name={mockData?.httpForms?.detected ? "AlertTriangle" : "CheckCircle"} 
                size={16} 
                className={mockData?.httpForms?.detected ? "text-warning" : "text-success"} 
              />
              <span className="text-sm font-medium text-muted-foreground">Forms Detected</span>
            </div>
            <p className={`font-semibold ${mockData?.httpForms?.detected ? 'text-warning' : 'text-success'}`}>
              {mockData?.httpForms?.detected ? 'Yes' : 'No'}
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Hash" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Form Count</span>
            </div>
            <p className="font-semibold text-foreground">{mockData?.httpForms?.count}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Shield" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Security Status</span>
            </div>
            <p className={`font-semibold ${mockData?.httpForms?.detected ? 'text-warning' : 'text-success'}`}>
              {mockData?.httpForms?.detected ? 'Review Required' : 'Secure'}
            </p>
          </div>
        </div>

        {!mockData?.httpForms?.detected && (
          <div className="flex items-center space-x-2 p-3 bg-success/10 border border-success/20 rounded-lg">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm text-success">No insecure HTTP forms detected on this page</span>
          </div>
        )}
      </div>
      {/* Redirect Chain Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="ArrowRight" size={20} />
          <span>Redirect Chain Analysis</span>
        </h3>
        
        <div className="space-y-3">
          {mockData?.redirectChain?.map((redirect, index) => (
            <div key={index} className="flex items-center space-x-4 p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {redirect?.step}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <code className="text-sm text-foreground font-mono">{redirect?.url}</code>
                  <Icon 
                    name={redirect?.secure ? "Lock" : "Unlock"} 
                    size={14} 
                    className={redirect?.secure ? "text-success" : "text-error"} 
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-medium ${getStatusColor(redirect?.status)}`}>
                    {redirect?.status}
                  </span>
                  {redirect?.location && (
                    <>
                      <Icon name="ArrowRight" size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Redirects to: {redirect?.location}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Parameter Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Search" size={20} />
          <span>Parameter Analysis</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Hash" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Total Parameters</span>
            </div>
            <p className="font-semibold text-foreground">{mockData?.parameterAnalysis?.totalParams}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="AlertTriangle" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">SQL Injection Risk</span>
            </div>
            <p className={`font-semibold ${getRiskColor(mockData?.parameterAnalysis?.sqlInjectionRisk)}`}>
              {getRiskLevel(mockData?.parameterAnalysis?.sqlInjectionRisk)}
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Code" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">XSS Risk</span>
            </div>
            <p className={`font-semibold ${getRiskColor(mockData?.parameterAnalysis?.xssRisk)}`}>
              {getRiskLevel(mockData?.parameterAnalysis?.xssRisk)}
            </p>
          </div>
        </div>

        {mockData?.parameterAnalysis?.sensitiveParams?.length > 0 && (
          <div>
            <span className="text-sm font-medium text-muted-foreground">Detected Parameters:</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {mockData?.parameterAnalysis?.sensitiveParams?.map((param, index) => (
                <span key={index} className="px-2 py-1 bg-warning/10 border border-warning/20 text-warning rounded text-xs font-mono">
                  {param}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Path Analysis */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Folder" size={20} />
          <span>Path Analysis</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Path Depth</span>
              <span className="text-sm text-foreground">{mockData?.pathAnalysis?.depth} level(s)</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">File Extension</span>
              <span className="text-sm text-foreground">
                {mockData?.pathAnalysis?.fileExtension || 'None'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Contains Admin Path</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.pathAnalysis?.containsAdmin ? "AlertTriangle" : "CheckCircle"} 
                  size={14} 
                  className={mockData?.pathAnalysis?.containsAdmin ? "text-warning" : "text-success"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.pathAnalysis?.containsAdmin ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Contains API Path</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.pathAnalysis?.containsAPI ? "Info" : "CheckCircle"} 
                  size={14} 
                  className={mockData?.pathAnalysis?.containsAPI ? "text-primary" : "text-success"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.pathAnalysis?.containsAPI ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Contains Private Path</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.pathAnalysis?.containsPrivate ? "AlertTriangle" : "CheckCircle"} 
                  size={14} 
                  className={mockData?.pathAnalysis?.containsPrivate ? "text-warning" : "text-success"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.pathAnalysis?.containsPrivate ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Directory Traversal Risk</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.parameterAnalysis?.directoryTraversal ? "AlertTriangle" : "CheckCircle"} 
                  size={14} 
                  className={mockData?.parameterAnalysis?.directoryTraversal ? "text-error" : "text-success"} 
                />
                <span className="text-sm text-foreground">
                  {getRiskLevel(mockData?.parameterAnalysis?.directoryTraversal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default URLAudit;