import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityHeaders = ({ headers = {} }) => {
  const mockHeaders = Object.keys(headers)?.length > 0 ? headers : {
    'Content-Security-Policy': {
      present: true,
      value: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'`,
      status: 'good'
    },
    'Strict-Transport-Security': {
      present: true,
      value: 'max-age=31536000; includeSubDomains',
      status: 'good'
    },
    'X-Frame-Options': {
      present: true,
      value: 'DENY',
      status: 'good'
    },
    'X-Content-Type-Options': {
      present: true,
      value: 'nosniff',
      status: 'good'
    },
    'X-XSS-Protection': {
      present: false,
      value: null,
      status: 'missing'
    },
    'Referrer-Policy': {
      present: true,
      value: 'strict-origin-when-cross-origin',
      status: 'good'
    },
    'Permissions-Policy': {
      present: false,
      value: null,
      status: 'missing'
    }
  };

  const getHeaderStatus = (status) => {
    switch (status) {
      case 'good':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'CheckCircle',
          label: 'Present'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'AlertTriangle',
          label: 'Weak'
        };
      case 'missing':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: 'XCircle',
          label: 'Missing'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          icon: 'HelpCircle',
          label: 'Unknown'
        };
    }
  };

  const getHeaderDescription = (headerName) => {
    const descriptions = {
      'Content-Security-Policy': 'Prevents XSS attacks by controlling resource loading',
      'Strict-Transport-Security': 'Forces HTTPS connections for enhanced security',
      'X-Frame-Options': 'Prevents clickjacking attacks by controlling framing',
      'X-Content-Type-Options': 'Prevents MIME type sniffing vulnerabilities',
      'X-XSS-Protection': 'Enables browser XSS filtering (legacy header)',
      'Referrer-Policy': 'Controls referrer information sent with requests',
      'Permissions-Policy': 'Controls browser feature access and permissions'
    };
    return descriptions?.[headerName] || 'Security header for web application protection';
  };

  const calculateSecurityScore = () => {
    const totalHeaders = Object.keys(mockHeaders)?.length;
    const presentHeaders = Object.values(mockHeaders)?.filter(h => h?.present)?.length;
    return Math.round((presentHeaders / totalHeaders) * 100);
  };

  const securityScore = calculateSecurityScore();
  const scoreColor = securityScore >= 80 ? 'text-success' : securityScore >= 60 ? 'text-warning' : 'text-error';

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            Security Headers
          </h3>
        </div>
        <div className={`text-lg font-bold ${scoreColor}`}>
          {securityScore}%
        </div>
      </div>
      {/* Headers List */}
      <div className="space-y-4">
        {Object.entries(mockHeaders)?.map(([headerName, headerData]) => {
          const status = getHeaderStatus(headerData?.status);
          
          return (
            <div key={headerName} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon name={status?.icon} size={16} className={status?.color} />
                  <span className="text-sm font-medium text-foreground">
                    {headerName}
                  </span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${status?.bgColor} ${status?.color} font-medium`}>
                  {status?.label}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                {getHeaderDescription(headerName)}
              </p>
              {headerData?.present && headerData?.value && (
                <div className="mt-2">
                  <div className="text-xs font-mono text-muted-foreground bg-muted/30 rounded p-2 break-all">
                    {headerData?.value?.length > 100 
                      ? `${headerData?.value?.substring(0, 100)}...` 
                      : headerData?.value
                    }
                  </div>
                </div>
              )}
              {!headerData?.present && (
                <div className="mt-2 text-xs text-error">
                  This security header is not implemented. Consider adding it to improve security.
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Security Recommendations */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Lightbulb" size={16} className="text-warning" />
          <span className="text-sm font-medium text-foreground">Recommendations</span>
        </div>
        
        <div className="space-y-2">
          {Object.entries(mockHeaders)?.filter(([, headerData]) => !headerData?.present)?.map(([headerName]) => (
              <div key={headerName} className="flex items-start space-x-2 text-xs text-muted-foreground">
                <Icon name="ArrowRight" size={12} className="mt-0.5 flex-shrink-0" />
                <span>
                  Implement <span className="font-medium text-foreground">{headerName}</span> to enhance security
                </span>
              </div>
            ))
          }
          
          {Object.values(mockHeaders)?.every(h => h?.present) && (
            <div className="flex items-center space-x-2 text-xs text-success">
              <Icon name="CheckCircle" size={12} />
              <span>All essential security headers are properly configured</span>
            </div>
          )}
        </div>
      </div>
      {/* Overall Security Level */}
      <div className="mt-4 p-3 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Header Security Level:
          </span>
          <span className={`text-sm font-medium ${scoreColor}`}>
            {securityScore >= 80 ? 'Strong' : securityScore >= 60 ? 'Moderate' : 'Weak'}
          </span>
        </div>
        <div className="mt-2 w-full bg-muted rounded-full h-1.5">
          <div
            className={`h-1.5 rounded-full transition-all duration-1000 ease-out ${
              securityScore >= 80 ? 'bg-success' : securityScore >= 60 ? 'bg-warning' : 'bg-error'
            }`}
            style={{ width: `${securityScore}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default SecurityHeaders;