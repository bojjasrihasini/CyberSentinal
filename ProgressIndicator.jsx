import React from 'react';
import Icon from '../AppIcon';

const ProgressIndicator = ({ 
  analysisSteps = [],
  currentStep = 0,
  percentage = 0,
  isActive = false,
  className = ''
}) => {
  const defaultSteps = [
    { label: 'URL Validation', icon: 'Link' },
    { label: 'Security Scan', icon: 'Shield' },
    { label: 'Threat Analysis', icon: 'AlertTriangle' },
    { label: 'Report Generation', icon: 'FileText' }
  ];

  const steps = analysisSteps?.length > 0 ? analysisSteps : defaultSteps;

  const getStepStatus = (stepIndex) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'active';
    return 'pending';
  };

  const getStepIcon = (step, status) => {
    if (status === 'completed') return 'CheckCircle';
    if (status === 'active' && isActive) return step?.icon;
    return step?.icon;
  };

  const getStepColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-success';
      case 'active':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">
            Analysis Progress
          </span>
          <span className="text-sm text-muted-foreground">
            {Math.round(percentage)}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
      {/* Step Indicators */}
      <div className="space-y-4">
        {steps?.map((step, index) => {
          const status = getStepStatus(index);
          const iconName = getStepIcon(step, status);
          const colorClass = getStepColor(status);

          return (
            <div key={index} className="flex items-center space-x-3">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                status === 'completed' 
                  ? 'bg-success border-success' 
                  : status === 'active' ?'bg-primary/10 border-primary' :'bg-muted border-muted-foreground/30'
              }`}>
                <Icon 
                  name={iconName} 
                  size={16} 
                  color={status === 'completed' ? 'white' : 'currentColor'}
                  className={status === 'active' && isActive ? 'animate-pulse-scan' : ''}
                />
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium transition-colors duration-200 ${colorClass}`}>
                  {step?.label}
                </p>
                {step?.description && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {step?.description}
                  </p>
                )}
              </div>
              {status === 'active' && isActive && (
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Circular Progress (Alternative Display) */}
      {isActive && (
        <div className="flex items-center justify-center mt-6">
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 28}`}
                strokeDashoffset={`${2 * Math.PI * 28 * (1 - percentage / 100)}`}
                className="text-primary transition-all duration-300 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon name="Shield" size={20} className="text-primary animate-pulse-scan" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressIndicator;