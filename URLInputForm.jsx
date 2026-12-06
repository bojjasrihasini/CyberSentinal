import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const URLInputForm = ({ onAnalyze, isAnalyzing = false }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const exampleUrls = [
    'https://google.com',
    'https://github.com',
    'https://stackoverflow.com'
  ];

  const validateUrl = (inputUrl) => {
    if (!inputUrl?.trim()) {
      return 'Please enter a URL to analyze';
    }
    
    try {
      const urlObj = new URL(inputUrl.startsWith('http') ? inputUrl : `https://${inputUrl}`);
      if (!['http:', 'https:']?.includes(urlObj?.protocol)) {
        return 'Please enter a valid HTTP or HTTPS URL';
      }
      return null;
    } catch {
      return 'Please enter a valid URL format';
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    const validationError = validateUrl(url);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    const normalizedUrl = url?.startsWith('http') ? url : `https://${url}`;
    onAnalyze(normalizedUrl);
  };

  const handleUrlChange = (e) => {
    setUrl(e?.target?.value);
    if (error) setError('');
  };

  const handleExampleClick = (exampleUrl) => {
    setUrl(exampleUrl);
    setError('');
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border border-primary/20">
            <Icon name="Shield" size={24} className="text-primary" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Website Security Analysis
        </h2>
        <p className="text-muted-foreground">
          Enter a URL to perform comprehensive security assessment and threat detection
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="url"
          label="Website URL"
          placeholder="https://example.com"
          value={url}
          onChange={handleUrlChange}
          error={error}
          disabled={isAnalyzing}
          className="text-lg"
        />

        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          disabled={isAnalyzing || !url?.trim()}
          loading={isAnalyzing}
          iconName="Search"
          iconPosition="left"
          iconSize={20}
          className="py-4"
        >
          {isAnalyzing ? 'Analyzing Security...' : 'Analyze Website'}
        </Button>
      </form>
      {/* Example URLs */}
      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-sm font-medium text-muted-foreground mb-3">
          Quick Test Examples:
        </p>
        <div className="flex flex-wrap gap-2">
          {exampleUrls?.map((exampleUrl) => (
            <Button
              key={exampleUrl}
              variant="outline"
              size="sm"
              onClick={() => handleExampleClick(exampleUrl)}
              disabled={isAnalyzing}
              iconName="ExternalLink"
              iconPosition="right"
              iconSize={14}
              className="text-xs"
            >
              {exampleUrl?.replace('https://', '')}
            </Button>
          ))}
        </div>
      </div>
      {/* Security Notice */}
      <div className="mt-4 p-3 bg-muted/50 rounded-md border border-border">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div className="text-xs text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Security Notice:</p>
            <p>Analysis is performed using AI-powered assessment with ML fallback. No personal data is stored during the scanning process.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default URLInputForm;