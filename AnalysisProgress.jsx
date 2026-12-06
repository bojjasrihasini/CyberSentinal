import React from 'react';
import ProgressIndicator from '../../../components/ui/ProgressIndicator';
import Icon from '../../../components/AppIcon';

const AnalysisProgress = ({ 
  isVisible = false, 
  currentStep = 0, 
  percentage = 0,
  analysisUrl = '',
  estimatedTime = 0
}) => {
  const analysisSteps = [
    { 
      label: 'URL Validation', 
      icon: 'Link',
      description: 'Validating URL format and accessibility'
    },
    { 
      label: 'Security Scan', 
      icon: 'Shield',
      description: 'Performing comprehensive security analysis'
    },
    { 
      label: 'Threat Detection', 
      icon: 'AlertTriangle',
      description: 'Analyzing potential security threats'
    },
    { 
      label: 'Report Generation', 
      icon: 'FileText',
      description: 'Compiling analysis results and recommendations'
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Security Analysis in Progress
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Analyzing: <span className="text-primary font-medium">{analysisUrl}</span>
          </p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Clock" size={16} />
          <span>~{estimatedTime}s remaining</span>
        </div>
      </div>
      <ProgressIndicator
        analysisSteps={analysisSteps}
        currentStep={currentStep}
        percentage={percentage}
        isActive={true}
      />
      {/* Real-time Status */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg border border-border">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20">
            <Icon name="Zap" size={16} className="text-primary animate-pulse-scan" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {analysisSteps?.[currentStep]?.label || 'Processing...'}
            </p>
            <p className="text-xs text-muted-foreground">
              {analysisSteps?.[currentStep]?.description || 'Please wait while we analyze the website...'}
            </p>
          </div>
        </div>
      </div>
      {/* Analysis Method Indicator */}
      <div className="mt-4 flex items-center justify-center space-x-4 text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span>AI-Powered Analysis</span>
        </div>
        <div className="w-px h-4 bg-border" />
        <div className="flex items-center space-x-1">
          <Icon name="Shield" size={12} />
          <span>ML Fallback Ready</span>
        </div>
      </div>
    </div>
  );
};

export default AnalysisProgress;