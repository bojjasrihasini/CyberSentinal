import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const MLFallbackSystem = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const fallbackFeatures = [
    {
      id: 1,
      title: "Automatic Detection",
      description: "System monitors API health and automatically triggers fallback when failures are detected",
      icon: "AlertTriangle",
      details: [
        "Real-time API health monitoring",
        "Failure threshold detection (3 consecutive failures)",
        "Automatic fallback activation within 2 seconds",
        "User notification of fallback mode"
      ],
      metrics: {
        "Detection Time": "< 2 seconds",
        "False Positives": "< 0.1%",
        "Recovery Time": "< 5 seconds"
      }
    },
    {
      id: 2,
      title: "Local ML Model",
      description: "Pre-trained machine learning model provides security analysis when external APIs are unavailable",
      icon: "Cpu",
      details: [
        "TensorFlow.js implementation for browser execution",
        "Pre-trained on 500K+ URL security datasets",
        "Real-time inference without server dependency",
        "Continuous model updates via background sync"
      ],
      metrics: {
        "Model Size": "12.5 MB",
        "Inference Time": "< 3 seconds",
        "Accuracy": "94.7%"
      }
    },
    {
      id: 3,
      title: "Confidence Scoring",
      description: "Advanced algorithms calculate confidence levels for ML predictions with transparent scoring",
      icon: "BarChart3",
      details: [
        "Multi-factor confidence calculation",
        "Feature importance weighting",
        "Uncertainty quantification",
        "Transparent scoring methodology"
      ],
      metrics: {
        "Score Range": "0-100%",
        "Calibration Error": "< 5%",
        "Update Frequency": "Real-time"
      }
    },
    {
      id: 4,
      title: "Seamless Transition",
      description: "Users experience uninterrupted service with clear indication of analysis source and method",
      icon: "RefreshCw",
      details: [
        "Zero-downtime switching between systems",
        "Clear source attribution display",
        "Consistent UI/UX across both modes",
        "Automatic recovery when API returns"
      ],
      metrics: {
        "Switch Time": "< 1 second",
        "User Awareness": "100%",
        "Service Continuity": "99.9%"
      }
    }
  ];

  const modelArchitecture = [
    {
      layer: "Input Layer",
      description: "URL feature extraction and preprocessing",
      neurons: "256",
      activation: "None"
    },
    {
      layer: "Feature Engineering",
      description: "Domain analysis, URL structure, and pattern recognition",
      neurons: "512",
      activation: "ReLU"
    },
    {
      layer: "Hidden Layer 1",
      description: "Deep feature learning and threat pattern detection",
      neurons: "1024",
      activation: "ReLU"
    },
    {
      layer: "Hidden Layer 2",
      description: "Security classification and risk assessment",
      neurons: "512",
      activation: "ReLU"
    },
    {
      layer: "Output Layer",
      description: "Final security verdict and confidence score",
      neurons: "2",
      activation: "Softmax"
    }
  ];

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-foreground">ML Fallback System</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          CyberSentinel's intelligent fallback system ensures continuous security analysis even when external APIs are unavailable, maintaining 99.9% service reliability.
        </p>
      </div>
      {/* Fallback Features */}
      <div className="space-y-4">
        {fallbackFeatures?.map((feature) => (
          <div key={feature?.id} className="bg-card border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleSection(feature?.id)}
              className="w-full p-6 text-left hover:bg-muted/50 transition-colors duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                    <Icon name={feature?.icon} size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{feature?.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature?.description}</p>
                  </div>
                </div>
                <Icon 
                  name={expandedSection === feature?.id ? "ChevronUp" : "ChevronDown"} 
                  size={20} 
                  className="text-muted-foreground" 
                />
              </div>
            </button>

            {expandedSection === feature?.id && (
              <div className="px-6 pb-6 border-t border-border">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Implementation Details</h4>
                    <ul className="space-y-2">
                      {feature?.details?.map((detail, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-foreground">Performance Metrics</h4>
                    <div className="space-y-3">
                      {Object.entries(feature?.metrics)?.map(([metric, value]) => (
                        <div key={metric} className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">{metric}</span>
                          <span className="text-sm font-medium text-foreground">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* ML Model Architecture */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-6">
          <Icon name="Network" size={24} className="text-primary" />
          <h3 className="text-xl font-semibold text-foreground">Neural Network Architecture</h3>
        </div>

        <div className="space-y-4">
          {modelArchitecture?.map((layer, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
              <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{layer?.layer}</h4>
                <p className="text-sm text-muted-foreground">{layer?.description}</p>
              </div>
              <div className="text-right space-y-1">
                <div className="text-sm font-medium text-foreground">{layer?.neurons} neurons</div>
                <div className="text-xs text-muted-foreground">{layer?.activation}</div>
              </div>
              {index < modelArchitecture?.length - 1 && (
                <Icon name="ArrowDown" size={16} className="text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Training Data & Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Training Dataset</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total URLs</span>
              <span className="font-medium text-foreground">500,000+</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Malicious URLs</span>
              <span className="font-medium text-foreground">125,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Safe URLs</span>
              <span className="font-medium text-foreground">375,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Training Epochs</span>
              <span className="font-medium text-foreground">100</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Model Performance</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Accuracy</span>
              <span className="font-medium text-success">94.7%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Precision</span>
              <span className="font-medium text-success">93.2%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Recall</span>
              <span className="font-medium text-success">95.8%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">F1-Score</span>
              <span className="font-medium text-success">94.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MLFallbackSystem;