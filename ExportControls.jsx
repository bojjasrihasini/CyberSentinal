import React, { useState } from 'react';
import Button from './Button';
import Select from './Select';
import Icon from '../AppIcon';

const ExportControls = ({ 
  reportData = null,
  availableFormats = ['PDF', 'CSV', 'JSON'],
  onExport = () => {},
  disabled = false,
  className = ''
}) => {
  const [selectedFormat, setSelectedFormat] = useState('PDF');
  const [isExporting, setIsExporting] = useState(false);
  const [exportOptions, setExportOptions] = useState({
    includeCharts: true,
    includeRawData: false,
    includeMetadata: true
  });

  const formatOptions = availableFormats?.map(format => ({
    value: format,
    label: format?.toUpperCase(),
    description: getFormatDescription(format)
  }));

  function getFormatDescription(format) {
    switch (format?.toLowerCase()) {
      case 'pdf':
        return 'Formatted report with charts and analysis';
      case 'csv':
        return 'Raw data in spreadsheet format';
      case 'json':
        return 'Structured data for API integration';
      case 'xml':
        return 'Structured markup format';
      default:
        return 'Export in selected format';
    }
  }

  const handleExport = async () => {
    if (!reportData || disabled) return;

    setIsExporting(true);
    try {
      await onExport({
        format: selectedFormat,
        options: exportOptions,
        data: reportData
      });
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const getFormatIcon = (format) => {
    switch (format?.toLowerCase()) {
      case 'pdf':
        return 'FileText';
      case 'csv':
        return 'Table';
      case 'json':
        return 'Code';
      case 'xml':
        return 'FileCode';
      default:
        return 'Download';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 space-y-4 ${className}`}>
      <div className="flex items-center space-x-2">
        <Icon name="Download" size={16} className="text-muted-foreground" />
        <h3 className="text-sm font-medium text-foreground">Export Report</h3>
      </div>
      {/* Format Selection */}
      <div className="space-y-3">
        <Select
          label="Export Format"
          options={formatOptions}
          value={selectedFormat}
          onChange={setSelectedFormat}
          disabled={disabled || !reportData}
        />

        {/* Export Options */}
        {selectedFormat?.toLowerCase() === 'pdf' && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              PDF Options
            </label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exportOptions?.includeCharts}
                  onChange={(e) => setExportOptions(prev => ({
                    ...prev,
                    includeCharts: e?.target?.checked
                  }))}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-foreground">Include charts and visualizations</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exportOptions?.includeMetadata}
                  onChange={(e) => setExportOptions(prev => ({
                    ...prev,
                    includeMetadata: e?.target?.checked
                  }))}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
                <span className="text-sm text-foreground">Include scan metadata</span>
              </label>
            </div>
          </div>
        )}

        {selectedFormat?.toLowerCase() === 'csv' && (
          <div className="space-y-2">
            <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              CSV Options
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={exportOptions?.includeRawData}
                onChange={(e) => setExportOptions(prev => ({
                  ...prev,
                  includeRawData: e?.target?.checked
                }))}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
              <span className="text-sm text-foreground">Include raw scan data</span>
            </label>
          </div>
        )}
      </div>
      {/* Export Actions */}
      <div className="flex items-center space-x-2 pt-2 border-t border-border">
        <Button
          variant="default"
          onClick={handleExport}
          disabled={disabled || !reportData || isExporting}
          loading={isExporting}
          iconName={getFormatIcon(selectedFormat)}
          iconPosition="left"
          iconSize={16}
          className="flex-1"
        >
          {isExporting ? 'Exporting...' : `Export ${selectedFormat?.toUpperCase()}`}
        </Button>
        
        <Button
          variant="outline"
          iconName="Share"
          iconSize={16}
          disabled={disabled || !reportData}
          className="px-3"
        >
          <span className="sr-only">Share report</span>
        </Button>
      </div>
      {/* Export Status */}
      {!reportData && (
        <div className="flex items-center space-x-2 text-xs text-muted-foreground bg-muted/50 rounded-md p-2">
          <Icon name="Info" size={14} />
          <span>Complete an analysis to enable export functionality</span>
        </div>
      )}
    </div>
  );
};

export default ExportControls;