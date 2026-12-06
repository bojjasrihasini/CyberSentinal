import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityAudit = ({ auditResults = {} }) => {
  const mockAuditResults = Object.keys(auditResults)?.length > 0 ? auditResults : {
    urlStructure: {
      status: 'pass',
      issues: [],
      score: 95
    },
    httpForms: {
      status: 'warning',
      issues: [
        'Login form detected without HTTPS enforcement',
        'Password field found in non-secure context'
      ],
      score: 65
    },
    mixedContent: {
      status: 'pass',
      issues: [],
      score: 100
    },
    redirects: {
      status: 'pass',
      issues: [],
      score: 90
    },
    cookies: {
      status: 'warning',
      issues: [
        'Session cookie missing Secure flag',
        'Authentication cookie missing SameSite attribute'
      ],
      score: 70
    },
    thirdPartyScripts: {
      status: 'fail',
      issues: [
        'Unverified third-party script from analytics.example.com',
        'External script loaded without integrity check',
        'Potential data leakage to tracking domains'
      ],
      score: 40
    }
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'pass':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          icon: 'CheckCircle',
          label: 'Pass'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          icon: 'AlertTriangle',
          label: 'Warning'
        };
      case 'fail':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          icon: 'XCircle',
          label: 'Fail'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-muted/20',
          icon: 'HelpCircle',
          label: 'Unknown'
        };
    }
  };

  const getAuditTitle = (key) => {
    const titles = {
      urlStructure: 'URL Structure Analysis',
      httpForms: 'HTTP Forms Security',
      mixedContent: 'Mixed Content Detection',
      redirects: 'Redirect Chain Analysis',
      cookies: 'Cookie Security',
      thirdPartyScripts: 'Third-Party Scripts'
    };
    return titles?.[key] || key;
  };

  const getAuditDescription = (key) => {
    const descriptions = {
      urlStructure: 'Analyzes URL patterns for potential security vulnerabilities',
      httpForms: 'Checks for insecure form submissions and data handling',
      mixedContent: 'Detects mixed HTTP/HTTPS content that could compromise security',
      redirects: 'Examines redirect chains for potential security issues',
      cookies: 'Reviews cookie security attributes and configurations',
      thirdPartyScripts: 'Evaluates third-party script security and data privacy'
    };
    return descriptions?.[key] || 'Security audit check';
  };

  const calculateOverallScore = () => {
    const scores = Object.values(mockAuditResults)?.map(result => result?.score);
    return Math.round(scores?.reduce((sum, score) => sum + score, 0) / scores?.length);
  };

  const overallScore = calculateOverallScore();
  const overallScoreColor = overallScore >= 80 ? 'text-success' : overallScore >= 60 ? 'text-warning' : 'text-error';

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Search" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            Security Audit
          </h3>
        </div>
        <div className={`text-lg font-bold ${overallScoreColor}`}>
          {overallScore}/100
        </div>
      </div>
      {/* Audit Results */}
      <div className="space-y-4">
        {Object.entries(mockAuditResults)?.map(([auditKey, result]) => {
          const config = getStatusConfig(result?.status);
          
          return (
            <div key={auditKey} className={`border ${config?.borderColor} rounded-lg p-4 ${config?.bgColor}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name={config?.icon} size={16} className={config?.color} />
                  <span className="text-sm font-medium text-foreground">
                    {getAuditTitle(auditKey)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${config?.bgColor} ${config?.color} font-medium border ${config?.borderColor}`}>
                    {config?.label}
                  </span>
                  <span className={`text-sm font-bold ${config?.color}`}>
                    {result?.score}/100
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                {getAuditDescription(auditKey)}
              </p>
              {/* Issues List */}
              {result?.issues?.length > 0 ? (
                <div className="space-y-1">
                  <span className="text-xs font-medium text-foreground">Issues Found:</span>
                  {result?.issues?.map((issue, index) => (
                    <div key={index} className="flex items-start space-x-2 text-xs text-muted-foreground">
                      <Icon name="AlertCircle" size={12} className={`mt-0.5 flex-shrink-0 ${config?.color}`} />
                      <span>{issue}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-xs text-success">
                  <Icon name="CheckCircle" size={12} />
                  <span>No security issues detected in this category</span>
                </div>
              )}
              {/* Score Bar */}
              <div className="mt-3">
                <div className="w-full bg-muted rounded-full h-1.5">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-1000 ease-out ${
                      result?.score >= 80 ? 'bg-success' : result?.score >= 60 ? 'bg-warning' : 'bg-error'
                    }`}
                    style={{ width: `${result?.score}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Summary Statistics */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-success">
              {Object.values(mockAuditResults)?.filter(r => r?.status === 'pass')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Passed</div>
          </div>
          <div>
            <div className="text-lg font-bold text-warning">
              {Object.values(mockAuditResults)?.filter(r => r?.status === 'warning')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Warnings</div>
          </div>
          <div>
            <div className="text-lg font-bold text-error">
              {Object.values(mockAuditResults)?.filter(r => r?.status === 'fail')?.length}
            </div>
            <div className="text-xs text-muted-foreground">Failed</div>
          </div>
        </div>
      </div>
      {/* Overall Assessment */}
      <div className="mt-4 p-3 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Overall Security Assessment:
          </span>
          <span className={`text-sm font-medium ${overallScoreColor}`}>
            {overallScore >= 80 ? 'Strong Security' : overallScore >= 60 ? 'Moderate Security' : 'Needs Improvement'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SecurityAudit;