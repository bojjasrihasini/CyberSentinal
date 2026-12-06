import React from 'react';
import Icon from '../../../components/AppIcon';

const SSLAnalysis = ({ sslData }) => {
  const mockData = sslData || {
    certificateValid: true,
    issuer: "Let's Encrypt Authority X3",
    subject: "CN=example.com",
    validFrom: "2024-06-15T00:00:00Z",
    validTo: "2025-09-15T23:59:59Z",
    serialNumber: "03:E7:37:2C:6B:F4:C5:63:7E:B9:5C:89:4F:2A:1D:3E:8F:92",
    signatureAlgorithm: "SHA256withRSA",
    keySize: 2048,
    fingerprint: "SHA256: 25:77:41:8E:15:CF:BA:23:36:33:F4:87:22:56:7B:2E:43:CD:F0:17:83:85:69:71:B4:A2:47:32:E1:B8:F6:A9",
    subjectAlternativeNames: [
      "example.com",
      "www.example.com"
    ],
    certificateChain: [
      {
        level: 0,
        subject: "CN=example.com",
        issuer: "CN=Let's Encrypt Authority X3, O=Let's Encrypt, C=US",
        validFrom: "2024-06-15",
        validTo: "2025-09-15"
      },
      {
        level: 1,
        subject: "CN=Let's Encrypt Authority X3, O=Let's Encrypt, C=US",
        issuer: "CN=DST Root CA X3, O=Digital Signature Trust Co.",
        validFrom: "2016-03-17",
        validTo: "2021-09-30"
      }
    ],
    tlsConfiguration: {
      version: "TLS 1.3",
      cipherSuite: "TLS_AES_256_GCM_SHA384",
      keyExchange: "X25519",
      serverSignature: "RSA-PSS+SHA256",
      supportedProtocols: ["TLS 1.2", "TLS 1.3"],
      weakProtocols: [],
      hsts: true,
      hstsMaxAge: 31536000,
      hstsIncludeSubdomains: true
    },
    vulnerabilities: [
      {
        type: "info",
        title: "Certificate Transparency",
        description: "Certificate is logged in Certificate Transparency logs",
        severity: "Low"
      }
    ],
    ocspStapling: true,
    certificateTransparency: true
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryColor = (days) => {
    if (days < 30) return 'text-error';
    if (days < 90) return 'text-warning';
    return 'text-success';
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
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

  const getVulnerabilityIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      case 'info':
        return 'Info';
      default:
        return 'HelpCircle';
    }
  };

  const daysUntilExpiry = getDaysUntilExpiry(mockData?.validTo);

  return (
    <div className="space-y-6">
      {/* Certificate Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Shield" size={20} />
          <span>Certificate Status</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon 
                name={mockData?.certificateValid ? "CheckCircle" : "XCircle"} 
                size={16} 
                className={mockData?.certificateValid ? "text-success" : "text-error"} 
              />
              <span className="text-sm font-medium text-muted-foreground">Certificate Status</span>
            </div>
            <p className={`font-semibold ${mockData?.certificateValid ? 'text-success' : 'text-error'}`}>
              {mockData?.certificateValid ? 'Valid' : 'Invalid'}
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Expires In</span>
            </div>
            <p className={`font-semibold ${getExpiryColor(daysUntilExpiry)}`}>
              {daysUntilExpiry} days
            </p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Key" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Key Size</span>
            </div>
            <p className="font-semibold text-foreground">{mockData?.keySize} bits</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Issuer</span>
              <span className="text-sm text-foreground">{mockData?.issuer}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Subject</span>
              <span className="text-sm text-foreground font-mono">{mockData?.subject}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Valid From</span>
              <span className="text-sm text-foreground">{formatDate(mockData?.validFrom)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Valid To</span>
              <span className="text-sm text-foreground">{formatDate(mockData?.validTo)}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Signature Algorithm</span>
              <span className="text-sm text-foreground">{mockData?.signatureAlgorithm}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">OCSP Stapling</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.ocspStapling ? "CheckCircle" : "XCircle"} 
                  size={14} 
                  className={mockData?.ocspStapling ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.ocspStapling ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Certificate Transparency</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.certificateTransparency ? "CheckCircle" : "XCircle"} 
                  size={14} 
                  className={mockData?.certificateTransparency ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.certificateTransparency ? 'Logged' : 'Not Logged'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* TLS Configuration */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Lock" size={20} />
          <span>TLS Configuration</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">TLS Version</span>
              <span className="text-sm text-foreground font-mono">{mockData?.tlsConfiguration?.version}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Cipher Suite</span>
              <span className="text-sm text-foreground font-mono">{mockData?.tlsConfiguration?.cipherSuite}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Key Exchange</span>
              <span className="text-sm text-foreground font-mono">{mockData?.tlsConfiguration?.keyExchange}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">HSTS</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.tlsConfiguration?.hsts ? "CheckCircle" : "XCircle"} 
                  size={14} 
                  className={mockData?.tlsConfiguration?.hsts ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.tlsConfiguration?.hsts ? 'Enabled' : 'Disabled'}
                </span>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">HSTS Max Age</span>
              <span className="text-sm text-foreground">
                {(mockData?.tlsConfiguration?.hstsMaxAge / 86400)?.toFixed(0)} days
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Include Subdomains</span>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={mockData?.tlsConfiguration?.hstsIncludeSubdomains ? "CheckCircle" : "XCircle"} 
                  size={14} 
                  className={mockData?.tlsConfiguration?.hstsIncludeSubdomains ? "text-success" : "text-error"} 
                />
                <span className="text-sm text-foreground">
                  {mockData?.tlsConfiguration?.hstsIncludeSubdomains ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Subject Alternative Names */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Network" size={20} />
          <span>Subject Alternative Names</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mockData?.subjectAlternativeNames?.map((name, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 bg-muted/30 rounded-lg">
              <Icon name="Globe" size={16} className="text-muted-foreground" />
              <span className="text-sm text-foreground font-mono">{name}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Certificate Chain */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Link" size={20} />
          <span>Certificate Chain</span>
        </h3>
        
        <div className="space-y-4">
          {mockData?.certificateChain?.map((cert, index) => (
            <div key={index} className="border border-border rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                  Level {cert?.level}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {cert?.level === 0 ? 'End Entity' : cert?.level === 1 ? 'Intermediate CA' : 'Root CA'}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Subject:</span>
                  <p className="font-mono text-foreground mt-1">{cert?.subject}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Issuer:</span>
                  <p className="font-mono text-foreground mt-1">{cert?.issuer}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Valid From:</span>
                  <p className="text-foreground mt-1">{formatDate(cert?.validFrom)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Valid To:</span>
                  <p className="text-foreground mt-1">{formatDate(cert?.validTo)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Vulnerabilities */}
      {mockData?.vulnerabilities?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
            <Icon name="AlertTriangle" size={20} />
            <span>Security Findings</span>
          </h3>
          
          <div className="space-y-3">
            {mockData?.vulnerabilities?.map((vuln, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <Icon 
                    name={getVulnerabilityIcon(vuln?.type)} 
                    size={16} 
                    className="text-muted-foreground mt-0.5" 
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-sm font-medium text-foreground">{vuln?.title}</h4>
                      <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getSeverityColor(vuln?.severity)}`}>
                        {vuln?.severity}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{vuln?.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Certificate Fingerprint */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Fingerprint" size={20} />
          <span>Certificate Fingerprint</span>
        </h3>
        
        <div className="bg-muted/30 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Hash" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">SHA256 Fingerprint</span>
          </div>
          <p className="text-sm text-foreground font-mono break-all">{mockData?.fingerprint}</p>
        </div>
      </div>
    </div>
  );
};

export default SSLAnalysis;