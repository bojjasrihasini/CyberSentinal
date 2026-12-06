import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityVerdict = ({ 
  verdict = 'safe', 
  confidence = 95, 
  source = 'gemini',
  url = '',
  timestamp = new Date()
}) => {
  const getVerdictConfig = () => {
    switch (verdict?.toLowerCase()) {
      case 'safe':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          borderColor: 'border-success/20',
          icon: 'CheckCircle',
          title: 'Website is Safe',
          description: 'No security threats detected. This website appears to be legitimate and secure.'
        };
      case 'unsafe':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          borderColor: 'border-error/20',
          icon: 'XCircle',
          title: 'Security Risk Detected',
          description: 'Potential security threats found. Exercise caution when visiting this website.'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning/20',
          icon: 'AlertTriangle',
          title: 'Proceed with Caution',
          description: 'Some security concerns identified. Review the detailed analysis before proceeding.'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted/10',
          borderColor: 'border-muted/20',
          icon: 'HelpCircle',
          title: 'Analysis Pending',
          description: 'Security analysis is in progress or could not be completed.'
        };
    }
  };

  const config = getVerdictConfig();
  const sourceLabel = source === 'gemini' ? 'Verified by Gemini AI' : 'Predicted by CyberSentinel ML';

  return (
    <div className={`bg-card border ${config?.borderColor} rounded-lg p-6 shadow-cyber`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`flex items-center justify-center w-12 h-12 rounded-full ${config?.bgColor} border ${config?.borderColor}`}>
            <Icon name={config?.icon} size={24} className={config?.color} />
          </div>
          <div>
            <h3 className={`text-xl font-bold ${config?.color}`}>
              {config?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {url}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-2xl font-bold ${config?.color}`}>
            {confidence}%
          </div>
          <div className="text-xs text-muted-foreground">
            Confidence
          </div>
        </div>
      </div>
      {/* Description */}
      <p className="text-muted-foreground mb-4">
        {config?.description}
      </p>
      {/* Confidence Meter */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">
            Confidence Level
          </span>
          <span className="text-sm text-muted-foreground">
            {confidence}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-1000 ease-out ${
              verdict === 'safe' ? 'bg-success' : 
              verdict === 'unsafe' ? 'bg-error' : 'bg-warning'
            }`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
      {/* Source Attribution */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-2">
          <Icon 
            name={source === 'gemini' ? 'Sparkles' : 'Brain'} 
            size={16} 
            className="text-primary" 
          />
          <span className="text-sm font-medium text-foreground">
            {sourceLabel}
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          Analyzed at {timestamp?.toLocaleTimeString()}
        </div>
      </div>
      {/* Additional Indicators */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="Clock" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Real-time analysis
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Database" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Threat database updated
          </span>
        </div>
      </div>
    </div>
  );
};

export default SecurityVerdict;