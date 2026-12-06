import React from 'react';
import Icon from '../../../components/AppIcon';

const ReportOverview = ({ reportData }) => {
  const mockData = reportData || {
    url: "https://example.com",
    verdict: "Safe",
    confidence: 92,
    riskLevel: "Low",
    scanDate: "2025-09-23T04:33:56.143Z",
    source: "Verified by Gemini",
    reputationScore: 85,
    summary: `Comprehensive security analysis reveals this website maintains strong security posture with proper SSL/TLS implementation, secure headers configuration, and no detected malicious indicators.\n\nThe domain demonstrates legitimate business operations with established registration history and compliant security practices.`,
    keyFindings: [
      { type: "positive", text: "Valid SSL certificate with strong encryption" },
      { type: "positive", text: "Proper security headers implementation" },
      { type: "positive", text: "No malicious content detected" },
      { type: "warning", text: "Missing Content Security Policy header" }
    ]
  };

  const getVerdictColor = (verdict) => {
    switch (verdict?.toLowerCase()) {
      case 'safe':
        return 'text-success';
      case 'unsafe':
        return 'text-error';
      default:
        return 'text-warning';
    }
  };

  const getVerdictIcon = (verdict) => {
    switch (verdict?.toLowerCase()) {
      case 'safe':
        return 'Shield';
      case 'unsafe':
        return 'AlertTriangle';
      default:
        return 'HelpCircle';
    }
  };

  const getRiskLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'low':
        return 'bg-success/10 border-success/20 text-success';
      case 'medium':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'high':
        return 'bg-error/10 border-error/20 text-error';
      default:
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
    }
  };

  const getReputationColor = (score) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Primary Verdict Card */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
              mockData?.verdict?.toLowerCase() === 'safe' ?'bg-success/10 border-2 border-success/20' :'bg-error/10 border-2 border-error/20'
            }`}>
              <Icon 
                name={getVerdictIcon(mockData?.verdict)} 
                size={24} 
                className={getVerdictColor(mockData?.verdict)}
              />
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${getVerdictColor(mockData?.verdict)}`}>
                {mockData?.verdict}
              </h2>
              <p className="text-sm text-muted-foreground">
                {mockData?.confidence}% confidence
              </p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getRiskLevelColor(mockData?.riskLevel)}`}>
            {mockData?.riskLevel} Risk
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Globe" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">URL Analyzed</span>
            </div>
            <p className="text-sm text-foreground font-mono break-all">{mockData?.url}</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Scan Date</span>
            </div>
            <p className="text-sm text-foreground">{formatDate(mockData?.scanDate)}</p>
          </div>
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Cpu" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Analysis Source</span>
            </div>
            <p className="text-sm text-foreground">{mockData?.source}</p>
          </div>
        </div>

        {/* Reputation Score Visualization */}
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Reputation Score</span>
            <span className={`text-lg font-bold ${getReputationColor(mockData?.reputationScore)}`}>
              {mockData?.reputationScore}/100
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-1000 ease-out ${
                mockData?.reputationScore >= 80 
                  ? 'bg-success' 
                  : mockData?.reputationScore >= 60 
                    ? 'bg-warning' :'bg-error'
              }`}
              style={{ width: `${mockData?.reputationScore}%` }}
            />
          </div>
        </div>
      </div>
      {/* Executive Summary */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="FileText" size={20} />
          <span>Executive Summary</span>
        </h3>
        <div className="prose prose-sm max-w-none">
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {mockData?.summary}
          </p>
        </div>
      </div>
      {/* Key Findings */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="CheckCircle" size={20} />
          <span>Key Findings</span>
        </h3>
        <div className="space-y-3">
          {mockData?.keyFindings?.map((finding, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon 
                name={finding?.type === 'positive' ? 'CheckCircle' : finding?.type === 'warning' ? 'AlertTriangle' : 'XCircle'} 
                size={16} 
                className={
                  finding?.type === 'positive' ?'text-success mt-0.5' 
                    : finding?.type === 'warning' ?'text-warning mt-0.5' :'text-error mt-0.5'
                }
              />
              <p className="text-sm text-muted-foreground flex-1">{finding?.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportOverview;