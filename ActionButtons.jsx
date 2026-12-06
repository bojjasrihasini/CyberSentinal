import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import ExportControls from '../../../components/ui/ExportControls';
import Icon from '../../../components/AppIcon';
import { generatePDFReport, downloadPDF } from '../../../services/pdfExportService';

const ActionButtons = ({ 
  analysisData = null,
  onNewAnalysis = () => {},
  onShareResults = () => {},
  disabled = false
}) => {
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (exportConfig) => {
    if (!analysisData) return;

    setIsExporting(true);
    
    try {
      console.log('Starting export:', exportConfig);
      
      if (exportConfig?.format === 'PDF') {
        // Generate and download PDF using the new service
        const pdfBlob = await generatePDFReport(analysisData, exportConfig?.options || {});
        const filename = `security-report-${new Date()?.toISOString()?.split('T')?.[0]}-${Date.now()}.pdf`;
        downloadPDF(pdfBlob, filename);
        
      } else {
        // Handle other formats (CSV, JSON)
        const data = prepareExportData(analysisData, exportConfig);
        const blob = new Blob([data], {
          type: exportConfig.format === 'CSV' ? 'text/csv' : 'application/json'
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `security-report-${Date.now()}.${exportConfig?.format?.toLowerCase()}`;
        document.body?.appendChild(a);
        a?.click();
        document.body?.removeChild(a);
        URL.revokeObjectURL(url);
      }
      
    } catch (error) {
      console.error('Export failed:', error);
      alert(`Export failed: ${error?.message}`);
    } finally {
      setIsExporting(false);
    }
  };

  const prepareExportData = (data, config) => {
    if (config?.format === 'CSV') {
      // Convert to CSV format
      const headers = ['URL', 'Verdict', 'Confidence', 'Reputation Score', 'SSL Valid', 'Security Headers Score', 'Audit Score', 'Timestamp'];
      const values = [
        data?.url || '',
        data?.verdict || '',
        data?.confidence || '',
        data?.reputationScore || '',
        data?.sslValid ? 'Yes' : 'No',
        data?.securityHeaders?.score || '',
        data?.auditScore || '',
        data?.timestamp || ''
      ];
      
      return `${headers?.join(',')}\n${values?.join(',')}`;
    } else {
      // JSON format
      return JSON.stringify({
        ...data,
        exportedAt: new Date()?.toISOString(),
        format: 'JSON'
      }, null, 2);
    }
  };

  const handleShare = async () => {
    setIsSharing(true);
    try {
      // Mock share functionality
      if (navigator.share && analysisData) {
        await navigator.share({
          title: 'Security Analysis Report',
          text: `Security analysis results for ${analysisData?.url || 'website'} - ${analysisData?.verdict?.toUpperCase() || 'UNKNOWN'} (${analysisData?.confidence || 0}% confidence)`,
          url: window.location?.href
        });
      } else {
        // Fallback: copy to clipboard
        const shareText = `Security Analysis Report\nURL: ${analysisData?.url || 'N/A'}\nStatus: ${analysisData?.verdict?.toUpperCase() || 'N/A'}\nConfidence: ${analysisData?.confidence || 0}%\nReputation Score: ${analysisData?.reputationScore || 0}/100`;
        await navigator.clipboard?.writeText(shareText);
        
        // Show success feedback
        alert('Report details copied to clipboard!');
      }
      
      onShareResults(analysisData);
    } catch (error) {
      console.error('Share failed:', error);
      alert('Sharing failed. Please try again.');
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Settings" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">
          Actions
        </h3>
      </div>
      
      {/* Primary Actions */}
      <div className="space-y-3 mb-6">
        <Button
          variant="default"
          size="lg"
          fullWidth
          onClick={onNewAnalysis}
          disabled={disabled}
          iconName="Plus"
          iconPosition="left"
          iconSize={18}
        >
          Analyze New URL
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={() => setShowExportPanel(!showExportPanel)}
            disabled={disabled || !analysisData || isExporting}
            loading={isExporting}
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export
          </Button>

          <Button
            variant="outline"
            onClick={handleShare}
            disabled={disabled || !analysisData || isSharing}
            loading={isSharing}
            iconName="Share"
            iconPosition="left"
            iconSize={16}
          >
            Share
          </Button>
        </div>
      </div>
      
      {/* Export Panel */}
      {showExportPanel && (
        <div className="mb-6">
          <ExportControls
            reportData={analysisData}
            availableFormats={['PDF', 'CSV', 'JSON']}
            onExport={handleExport}
            disabled={disabled || !analysisData || isExporting}
          />
        </div>
      )}
      
      {/* Quick Actions */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">
          Quick Actions
        </h4>
        <div className="space-y-2">
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => window.print()}
            disabled={disabled || !analysisData}
            iconName="Printer"
            iconPosition="left"
            iconSize={14}
            className="justify-start"
          >
            Print Report
          </Button>

          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => {
              if (analysisData?.url) {
                window.open(analysisData?.url, '_blank', 'noopener,noreferrer');
              }
            }}
            disabled={disabled || !analysisData?.url}
            iconName="ExternalLink"
            iconPosition="left"
            iconSize={14}
            className="justify-start"
          >
            Visit Website
          </Button>

          <Button
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => {
              // Navigate to detailed report (could be implemented later)
              console.log('Navigate to detailed report');
            }}
            disabled={disabled || !analysisData}
            iconName="FileText"
            iconPosition="left"
            iconSize={14}
            className="justify-start"
          >
            Detailed Report
          </Button>
        </div>
      </div>
      
      {/* Analysis Status */}
      {analysisData && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Last Analysis:</span>
            <span>{new Date()?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>Analysis ID:</span>
            <span className="font-mono">#{Math.random()?.toString(36)?.substr(2, 9)?.toUpperCase()}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>Analysis Source:</span>
            <span className="capitalize">
              {analysisData?.source === 'gemini' ? '🤖 Gemini AI' : 
               analysisData?.source === 'fallback'? '⚡ Fallback System' : '🔄 Processing'}
            </span>
          </div>
        </div>
      )}
      
      {/* Help Section */}
      <div className="mt-4 p-3 bg-muted/30 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="HelpCircle" size={14} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="text-xs text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Need Help?</p>
            <p>Export high-quality PDF reports with charts and analysis data, or share results with your team. All exports include complete security assessment details.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionButtons;