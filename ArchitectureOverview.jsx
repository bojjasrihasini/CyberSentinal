import React from 'react';
import Icon from '../../../components/AppIcon';

const ArchitectureOverview = () => {
  const architectureComponents = [
    {
      id: 1,
      title: "Frontend Layer",
      description: "React 18 application with Vite build system providing responsive UI and real-time analysis feedback",
      icon: "Monitor",
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      borderColor: "border-blue-400/20"
    },
    {
      id: 2,
      title: "API Gateway",
      description: "Secure routing layer managing requests between frontend and external services with rate limiting",
      icon: "Globe",
      color: "text-cyan-400",
      bgColor: "bg-cyan-400/10",
      borderColor: "border-cyan-400/20"
    },
    {
      id: 3,
      title: "Google Gemini API",
      description: "Primary AI-powered analysis engine providing intelligent threat detection and security assessment",
      icon: "Brain",
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      borderColor: "border-purple-400/20"
    },
    {
      id: 4,
      title: "ML Fallback System",
      description: "Local machine learning model ensuring continuous service when external APIs are unavailable",
      icon: "Cpu",
      color: "text-green-400",
      bgColor: "bg-green-400/10",
      borderColor: "border-green-400/20"
    },
    {
      id: 5,
      title: "Security Engine",
      description: "Multi-layered security validation including SSL, headers, domain reputation, and threat intelligence",
      icon: "Shield",
      color: "text-red-400",
      bgColor: "bg-red-400/10",
      borderColor: "border-red-400/20"
    },
    {
      id: 6,
      title: "Report Generator",
      description: "Dynamic report creation system supporting PDF, CSV, and JSON export formats with detailed findings",
      icon: "FileText",
      color: "text-yellow-400",
      bgColor: "bg-yellow-400/10",
      borderColor: "border-yellow-400/20"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">System Architecture Overview</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          CyberSentinel employs a robust, multi-layered architecture designed for reliability, scalability, and comprehensive security analysis capabilities.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {architectureComponents?.map((component) => (
          <div
            key={component?.id}
            className={`bg-card border ${component?.borderColor} rounded-lg p-6 hover:shadow-cyber-lg transition-all duration-300 card-hover`}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className={`${component?.bgColor} ${component?.borderColor} border rounded-lg p-3`}>
                <Icon name={component?.icon} size={24} className={component?.color} />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{component?.title}</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {component?.description}
            </p>
          </div>
        ))}
      </div>
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Info" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Architecture Principles</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Reliability</h4>
            <p className="text-sm text-muted-foreground">
              Redundant systems and fallback mechanisms ensure 99.9% uptime with graceful degradation.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Security</h4>
            <p className="text-sm text-muted-foreground">
              End-to-end encryption, secure API handling, and zero-trust architecture principles.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Scalability</h4>
            <p className="text-sm text-muted-foreground">
              Microservices architecture supporting horizontal scaling and load distribution.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-foreground">Performance</h4>
            <p className="text-sm text-muted-foreground">
              Optimized processing pipelines delivering analysis results in under 10 seconds.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureOverview;