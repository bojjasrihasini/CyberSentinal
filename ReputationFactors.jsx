import React from 'react';
import Icon from '../../../components/AppIcon';

const ReputationFactors = ({ reputationData }) => {
  const mockData = reputationData || {
    overallScore: 85,
    factors: [
      {
        category: "Domain Trust",
        score: 92,
        weight: 25,
        status: "excellent",
        details: [
          { metric: "Domain Age", value: "29 years", score: 95, status: "excellent" },
          { metric: "Registrar Reputation", value: "NameCheap Inc.", score: 88, status: "good" },
          { metric: "WHOIS Privacy", value: "Protected", score: 90, status: "good" }
        ]
      },
      {
        category: "SSL/TLS Security",
        score: 88,
        weight: 20,
        status: "good",
        details: [
          { metric: "Certificate Validity", value: "Valid", score: 100, status: "excellent" },
          { metric: "Encryption Strength", value: "2048-bit RSA", score: 85, status: "good" },
          { metric: "Certificate Authority", value: "Let's Encrypt", score: 80, status: "good" }
        ]
      },
      {
        category: "Security Headers",
        score: 71,
        weight: 15,
        status: "fair",
        details: [
          { metric: "HSTS Implementation", value: "Enabled", score: 100, status: "excellent" },
          { metric: "CSP Header", value: "Missing", score: 0, status: "poor" },
          { metric: "X-Frame-Options", value: "DENY", score: 100, status: "excellent" },
          { metric: "X-XSS-Protection", value: "Missing", score: 0, status: "poor" }
        ]
      },
      {
        category: "Content Analysis",
        score: 95,
        weight: 15,
        status: "excellent",
        details: [
          { metric: "Malware Detection", value: "Clean", score: 100, status: "excellent" },
          { metric: "Phishing Indicators", value: "None", score: 100, status: "excellent" },
          { metric: "Suspicious Content", value: "None", score: 90, status: "good" }
        ]
      },
      {
        category: "Network Security",
        score: 82,
        weight: 15,
        status: "good",
        details: [
          { metric: "Open Ports", value: "Standard (80, 443)", score: 85, status: "good" },
          { metric: "DNS Configuration", value: "Secure", score: 90, status: "good" },
          { metric: "IP Reputation", value: "Clean", score: 95, status: "excellent" }
        ]
      },
      {
        category: "Compliance",
        score: 78,
        weight: 10,
        status: "good",
        details: [
          { metric: "Privacy Policy", value: "Present", score: 80, status: "good" },
          { metric: "Cookie Compliance", value: "Partial", score: 70, status: "fair" },
          { metric: "GDPR Compliance", value: "Compliant", score: 85, status: "good" }
        ]
      }
    ],
    historicalData: [
      { date: "2025-09-01", score: 82 },
      { date: "2025-09-08", score: 84 },
      { date: "2025-09-15", score: 83 },
      { date: "2025-09-22", score: 85 },
      { date: "2025-09-23", score: 85 }
    ],
    benchmarks: {
      industry: 78,
      similar: 81,
      topPerformers: 92
    },
    riskFactors: [
      {
        type: "low",
        factor: "Missing CSP Header",
        impact: "Potential XSS vulnerability",
        recommendation: "Implement Content Security Policy"
      },
      {
        type: "low",
        factor: "Missing X-XSS-Protection",
        impact: "Reduced browser-level XSS protection",
        recommendation: "Add X-XSS-Protection header"
      }
    ]
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success';
    if (score >= 80) return 'text-success';
    if (score >= 70) return 'text-warning';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getScoreBackground = (score) => {
    if (score >= 90) return 'bg-success';
    if (score >= 80) return 'bg-success';
    if (score >= 70) return 'bg-warning';
    if (score >= 60) return 'bg-warning';
    return 'bg-error';
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'excellent':
        return 'bg-success/10 border-success/20 text-success';
      case 'good':
        return 'bg-success/10 border-success/20 text-success';
      case 'fair':
        return 'bg-warning/10 border-warning/20 text-warning';
      case 'poor':
        return 'bg-error/10 border-error/20 text-error';
      default:
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
    }
  };

  const getRiskColor = (type) => {
    switch (type?.toLowerCase()) {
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

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Overall Reputation Score */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Award" size={20} />
          <span>Overall Reputation Score</span>
        </h3>
        
        <div className="flex items-center justify-center mb-6">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - mockData?.overallScore / 100)}`}
                className={`transition-all duration-1000 ease-out ${getScoreColor(mockData?.overallScore)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-3xl font-bold ${getScoreColor(mockData?.overallScore)}`}>
                  {mockData?.overallScore}
                </div>
                <div className="text-xs text-muted-foreground">out of 100</div>
              </div>
            </div>
          </div>
        </div>

        {/* Benchmarks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted/30 rounded-lg p-4 text-center">
            <div className="text-sm text-muted-foreground mb-1">Industry Average</div>
            <div className={`text-xl font-bold ${getScoreColor(mockData?.benchmarks?.industry)}`}>
              {mockData?.benchmarks?.industry}
            </div>
          </div>
          <div className="bg-muted/30 rounded-lg p-4 text-center">
            <div className="text-sm text-muted-foreground mb-1">Similar Sites</div>
            <div className={`text-xl font-bold ${getScoreColor(mockData?.benchmarks?.similar)}`}>
              {mockData?.benchmarks?.similar}
            </div>
          </div>
          <div className="bg-muted/30 rounded-lg p-4 text-center">
            <div className="text-sm text-muted-foreground mb-1">Top Performers</div>
            <div className={`text-xl font-bold ${getScoreColor(mockData?.benchmarks?.topPerformers)}`}>
              {mockData?.benchmarks?.topPerformers}
            </div>
          </div>
        </div>
      </div>
      {/* Reputation Factors */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="BarChart3" size={20} />
          <span>Reputation Factors</span>
        </h3>
        
        <div className="space-y-6">
          {mockData?.factors?.map((factor, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <h4 className="text-sm font-semibold text-foreground">{factor?.category}</h4>
                  <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(factor?.status)}`}>
                    {factor?.status?.charAt(0)?.toUpperCase() + factor?.status?.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">Weight: {factor?.weight}%</span>
                  <span className={`text-lg font-bold ${getScoreColor(factor?.score)}`}>
                    {factor?.score}
                  </span>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-1000 ease-out ${getScoreBackground(factor?.score)}`}
                    style={{ width: `${factor?.score}%` }}
                  />
                </div>
              </div>

              {/* Factor Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {factor?.details?.map((detail, detailIndex) => (
                  <div key={detailIndex} className="bg-muted/30 rounded p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-muted-foreground">{detail?.metric}</span>
                      <span className={`text-xs font-medium ${getScoreColor(detail?.score)}`}>
                        {detail?.score}
                      </span>
                    </div>
                    <div className="text-sm text-foreground font-medium">{detail?.value}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Historical Trend */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="TrendingUp" size={20} />
          <span>Historical Trend</span>
        </h3>
        
        <div className="h-48 flex items-end justify-between space-x-2">
          {mockData?.historicalData?.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className={`w-full rounded-t transition-all duration-1000 ease-out ${getScoreBackground(data?.score)}`}
                style={{ height: `${(data?.score / 100) * 160}px` }}
              />
              <div className="mt-2 text-center">
                <div className="text-xs text-muted-foreground">{formatDate(data?.date)}</div>
                <div className={`text-sm font-medium ${getScoreColor(data?.score)}`}>{data?.score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Risk Factors */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="AlertTriangle" size={20} />
          <span>Risk Factors</span>
        </h3>
        
        <div className="space-y-4">
          {mockData?.riskFactors?.map((risk, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon 
                  name="AlertCircle" 
                  size={16} 
                  className={
                    risk?.type === 'high' ?'text-error mt-0.5' 
                      : risk?.type === 'medium' ?'text-warning mt-0.5' :'text-success mt-0.5'
                  }
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="text-sm font-semibold text-foreground">{risk?.factor}</h4>
                    <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getRiskColor(risk?.type)}`}>
                      {risk?.type?.charAt(0)?.toUpperCase() + risk?.type?.slice(1)} Risk
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{risk?.impact}</p>
                  <div className="flex items-start space-x-2">
                    <Icon name="Lightbulb" size={14} className="text-warning mt-0.5" />
                    <p className="text-xs text-muted-foreground">{risk?.recommendation}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Score Breakdown */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="PieChart" size={20} />
          <span>Score Breakdown</span>
        </h3>
        
        <div className="space-y-3">
          {mockData?.factors?.map((factor, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${getScoreBackground(factor?.score)}`} />
                <span className="text-sm text-foreground">{factor?.category}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">{factor?.weight}%</span>
                <span className={`text-sm font-medium ${getScoreColor(factor?.score)}`}>
                  {factor?.score}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">Weighted Average</span>
            <span className={`text-lg font-bold ${getScoreColor(mockData?.overallScore)}`}>
              {mockData?.overallScore}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReputationFactors;