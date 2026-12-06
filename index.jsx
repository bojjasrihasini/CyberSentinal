import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import TabNavigation from '../../components/ui/TabNavigation';
import URLInputForm from './components/URLInputForm';
import AnalysisProgress from './components/AnalysisProgress';
import SecurityVerdict from './components/SecurityVerdict';
import ReputationScore from './components/ReputationScore';
import DomainInformation from './components/DomainInformation';
import SSLCertificateStatus from './components/SSLCertificateStatus';
import SecurityHeaders from './components/SecurityHeaders';
import SecurityAudit from './components/SecurityAudit';
import ActionButtons from './components/ActionButtons';
import Icon from '../../components/AppIcon';

const SecurityAnalysisDashboard = () => {
  const [analysisState, setAnalysisState] = useState('idle'); // idle, analyzing, completed
  const [currentUrl, setCurrentUrl] = useState('');
  const [analysisProgress, setAnalysisProgress] = useState({
    currentStep: 0,
    percentage: 0,
    estimatedTime: 0
  });
  const [analysisResults, setAnalysisResults] = useState(null);

  // Mock analysis simulation
  const simulateAnalysis = async (url) => {
    setAnalysisState('analyzing');
    setCurrentUrl(url);
    
    const steps = [
      { step: 0, percentage: 0, time: 15 },
      { step: 1, percentage: 25, time: 12 },
      { step: 2, percentage: 60, time: 8 },
      { step: 3, percentage: 90, time: 3 },
      { step: 4, percentage: 100, time: 0 }
    ];

    for (const stepData of steps) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setAnalysisProgress({
        currentStep: stepData?.step,
        percentage: stepData?.percentage,
        estimatedTime: stepData?.time
      });
    }

    // Generate mock results
    const mockResults = {
      url: url,
      verdict: Math.random() > 0.2 ? 'safe' : Math.random() > 0.5 ? 'warning' : 'unsafe',
      confidence: Math.floor(Math.random() * 20) + 80,
      source: Math.random() > 0.3 ? 'gemini' : 'ml',
      timestamp: new Date(),
      reputationScore: Math.floor(Math.random() * 30) + 70,
      domainAge: Math.floor(Math.random() * 3000) + 365,
      sslValid: Math.random() > 0.1,
      securityHeaders: {
        score: Math.floor(Math.random() * 40) + 60,
        present: Math.floor(Math.random() * 3) + 4
      },
      auditScore: Math.floor(Math.random() * 30) + 70
    };

    setAnalysisResults(mockResults);
    setAnalysisState('completed');
  };

  const handleNewAnalysis = () => {
    setAnalysisState('idle');
    setAnalysisResults(null);
    setAnalysisProgress({ currentStep: 0, percentage: 0, estimatedTime: 0 });
    setCurrentUrl('');
  };

  const handleShareResults = (data) => {
    console.log('Sharing results:', data);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <TabNavigation />
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20">
              <Icon name="Shield" size={32} className="text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Security Analysis Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive website security assessment powered by AI and machine learning. 
            Analyze URLs for threats, vulnerabilities, and security compliance in real-time.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Input and Progress */}
          <div className="lg:col-span-2 space-y-6">
            {/* URL Input Form */}
            {analysisState === 'idle' && (
              <URLInputForm
                onAnalyze={simulateAnalysis}
                isAnalyzing={false}
              />
            )}

            {/* Analysis Progress */}
            {analysisState === 'analyzing' && (
              <AnalysisProgress
                isVisible={true}
                currentStep={analysisProgress?.currentStep}
                percentage={analysisProgress?.percentage}
                analysisUrl={currentUrl}
                estimatedTime={analysisProgress?.estimatedTime}
              />
            )}

            {/* Analysis Results */}
            {analysisState === 'completed' && analysisResults && (
              <>
                {/* Security Verdict */}
                <SecurityVerdict
                  verdict={analysisResults?.verdict}
                  confidence={analysisResults?.confidence}
                  source={analysisResults?.source}
                  url={analysisResults?.url}
                  timestamp={analysisResults?.timestamp}
                />

                {/* Results Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ReputationScore
                    score={analysisResults?.reputationScore}
                    isAnimated={true}
                  />
                  
                  <DomainInformation
                    domain={new URL(analysisResults.url)?.hostname}
                    domainAge={analysisResults?.domainAge}
                  />
                  
                  <SSLCertificateStatus
                    isValid={analysisResults?.sslValid}
                  />
                  
                  <div className="md:col-span-2">
                    <SecurityHeaders 
                      headersData={{
                        score: analysisResults?.securityHeaders?.score,
                        present: analysisResults?.securityHeaders?.present,
                        missing: 7 - (analysisResults?.securityHeaders?.present || 0),
                        headers: [
                          { name: 'Content-Security-Policy', present: Math.random() > 0.3 },
                          { name: 'X-Frame-Options', present: Math.random() > 0.2 },
                          { name: 'X-Content-Type-Options', present: Math.random() > 0.1 },
                          { name: 'Strict-Transport-Security', present: Math.random() > 0.2 },
                          { name: 'X-XSS-Protection', present: Math.random() > 0.4 },
                          { name: 'Referrer-Policy', present: Math.random() > 0.3 },
                          { name: 'Permissions-Policy', present: Math.random() > 0.5 }
                        ]
                      }}
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <SecurityAudit 
                      auditData={{
                        score: analysisResults?.auditScore,
                        issues: Math.floor(Math.random() * 5) + 2,
                        recommendations: Math.floor(Math.random() * 8) + 5,
                        categories: [
                          { name: 'Authentication', score: Math.floor(Math.random() * 30) + 70 },
                          { name: 'Data Protection', score: Math.floor(Math.random() * 30) + 70 },
                          { name: 'Network Security', score: Math.floor(Math.random() * 30) + 70 },
                          { name: 'Content Security', score: Math.floor(Math.random() * 30) + 70 }
                        ]
                      }}
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Column - Actions and Info */}
          <div className="space-y-6">
            <ActionButtons
              analysisData={analysisResults}
              onNewAnalysis={handleNewAnalysis}
              onShareResults={handleShareResults}
              disabled={analysisState === 'analyzing'}
            />

            {/* Analysis Statistics */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="BarChart3" size={20} className="text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  Analysis Statistics
                </h3>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Scans Today</span>
                  <span className="text-sm font-medium text-foreground">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Safe Websites</span>
                  <span className="text-sm font-medium text-success">89.3%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Threats Detected</span>
                  <span className="text-sm font-medium text-error">10.7%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Average Response Time</span>
                  <span className="text-sm font-medium text-foreground">2.3s</span>
                </div>
              </div>
            </div>

            {/* Security Tips */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="Lightbulb" size={20} className="text-warning" />
                <h3 className="text-lg font-semibold text-foreground">
                  Security Tips
                </h3>
              </div>
              
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Always verify SSL certificates before entering sensitive data</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Look for HTTPS in the URL bar for secure connections</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Be cautious of websites with poor reputation scores</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                  <span>Regular security audits help maintain website safety</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Information */}
        <div className="mt-12 pt-8 border-t border-border text-center">
          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Shield" size={14} />
              <span>AI-Powered Analysis</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center space-x-1">
              <Icon name="Database" size={14} />
              <span>Real-time Threat Database</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center space-x-1">
              <Icon name="Lock" size={14} />
              <span>Secure & Private</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} CyberSentinel. Advanced website security analysis platform.
          </p>
        </div>
      </main>
    </div>
  );
};

export default SecurityAnalysisDashboard;