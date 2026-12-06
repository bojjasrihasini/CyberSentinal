import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const ReputationScore = ({ 
  score = 85, 
  factors = [],
  isAnimated = true 
}) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (isAnimated) {
      const timer = setTimeout(() => {
        setAnimatedScore(score);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setAnimatedScore(score);
    }
  }, [score, isAnimated]);

  const getScoreColor = (currentScore) => {
    if (currentScore >= 80) return 'text-success';
    if (currentScore >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreLabel = (currentScore) => {
    if (currentScore >= 90) return 'Excellent';
    if (currentScore >= 80) return 'Good';
    if (currentScore >= 60) return 'Fair';
    if (currentScore >= 40) return 'Poor';
    return 'Critical';
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const defaultFactors = [
    { label: 'SSL Certificate', value: 95, icon: 'Lock' },
    { label: 'Domain Age', value: 88, icon: 'Calendar' },
    { label: 'Security Headers', value: 72, icon: 'Shield' },
    { label: 'Reputation Database', value: 90, icon: 'Database' }
  ];

  const displayFactors = factors?.length > 0 ? factors : defaultFactors;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="TrendingUp" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">
          Reputation Score
        </h3>
      </div>
      {/* Circular Progress */}
      <div className="flex items-center justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              className="text-muted opacity-20"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className={`transition-all duration-2000 ease-out ${getScoreColor(animatedScore)}`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`text-3xl font-bold ${getScoreColor(animatedScore)}`}>
              {Math.round(animatedScore)}
            </div>
            <div className="text-xs text-muted-foreground">
              {getScoreLabel(animatedScore)}
            </div>
          </div>
        </div>
      </div>
      {/* Score Breakdown */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground mb-3">
          Score Factors:
        </h4>
        {displayFactors?.map((factor, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name={factor?.icon} size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground">
                {factor?.label}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-16 bg-muted rounded-full h-1.5">
                <div
                  className={`h-1.5 rounded-full transition-all duration-1000 ease-out ${
                    factor?.value >= 80 ? 'bg-success' : 
                    factor?.value >= 60 ? 'bg-warning' : 'bg-error'
                  }`}
                  style={{ width: `${factor?.value}%` }}
                />
              </div>
              <span className={`text-sm font-medium ${
                factor?.value >= 80 ? 'text-success' : 
                factor?.value >= 60 ? 'text-warning' : 'text-error'
              }`}>
                {factor?.value}%
              </span>
            </div>
          </div>
        ))}
      </div>
      {/* Overall Assessment */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Overall Assessment:
          </span>
          <span className={`text-sm font-medium ${getScoreColor(animatedScore)}`}>
            {getScoreLabel(animatedScore)} Security Rating
          </span>
        </div>
      </div>
    </div>
  );
};

export default ReputationScore;