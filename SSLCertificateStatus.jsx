import React from 'react';
import Icon from '../../../components/AppIcon';

const SSLCertificateStatus = ({ 
  isValid = true,
  issuer = '',
  validFrom = null,
  validTo = null,
  algorithm = '',
  keySize = 0,
  serialNumber = '',
  fingerprint = ''
}) => {
  const mockData = {
    isValid: isValid,
    issuer: issuer || 'Let\'s Encrypt Authority X3',
    validFrom: validFrom || new Date('2024-01-15'),
    validTo: validTo || new Date('2025-04-15'),
    algorithm: algorithm || 'RSA-SHA256',
    keySize: keySize || 2048,
    serialNumber: serialNumber || '03:A2:F4:B8:9C:7E:1D:2F:8A:5B:3C:4E:6D:7F:9A:1B',
    fingerprint: fingerprint || 'SHA256: 2F:8A:5B:3C:4E:6D:7F:9A:1B:2C:3D:4E:5F:6A:7B:8C:9D:0E:1F:2A'
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysUntilExpiry = () => {
    const today = new Date();
    const expiry = mockData?.validTo;
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryStatus = (daysUntilExpiry) => {
    if (daysUntilExpiry > 30) {
      return { color: 'text-success', status: 'Valid', icon: 'CheckCircle' };
    } else if (daysUntilExpiry > 7) {
      return { color: 'text-warning', status: 'Expiring Soon', icon: 'AlertTriangle' };
    } else {
      return { color: 'text-error', status: 'Critical', icon: 'XCircle' };
    }
  };

  const daysUntilExpiry = getDaysUntilExpiry();
  const expiryStatus = getExpiryStatus(daysUntilExpiry);

  const getSecurityLevel = () => {
    if (mockData?.keySize >= 2048 && mockData?.algorithm?.includes('SHA256')) {
      return { level: 'High', color: 'text-success', icon: 'Shield' };
    } else if (mockData?.keySize >= 1024) {
      return { level: 'Medium', color: 'text-warning', icon: 'AlertTriangle' };
    } else {
      return { level: 'Low', color: 'text-error', icon: 'XCircle' };
    }
  };

  const securityLevel = getSecurityLevel();

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Lock" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            SSL Certificate
          </h3>
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
          mockData?.isValid ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
        }`}>
          <Icon 
            name={mockData?.isValid ? 'CheckCircle' : 'XCircle'} 
            size={12} 
          />
          <span>{mockData?.isValid ? 'Valid' : 'Invalid'}</span>
        </div>
      </div>
      <div className="space-y-4">
        {/* Certificate Status */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name={expiryStatus?.icon} size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Status</span>
          </div>
          <div className="text-right">
            <div className={`text-sm font-medium ${expiryStatus?.color}`}>
              {expiryStatus?.status}
            </div>
            <div className="text-xs text-muted-foreground">
              {daysUntilExpiry > 0 ? `${daysUntilExpiry} days remaining` : 'Expired'}
            </div>
          </div>
        </div>

        {/* Issuer */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Building" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Issued By</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {mockData?.issuer}
          </span>
        </div>

        {/* Valid From */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Valid From</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {formatDate(mockData?.validFrom)}
          </span>
        </div>

        {/* Valid To */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Valid To</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {formatDate(mockData?.validTo)}
          </span>
        </div>

        {/* Security Level */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name={securityLevel?.icon} size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Security Level</span>
          </div>
          <span className={`text-sm font-medium ${securityLevel?.color}`}>
            {securityLevel?.level}
          </span>
        </div>

        {/* Algorithm & Key Size */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Key" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Encryption</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {mockData?.algorithm} ({mockData?.keySize}-bit)
          </span>
        </div>

        {/* Serial Number */}
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Icon name="Hash" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Serial Number</span>
          </div>
          <span className="text-xs font-mono text-foreground bg-muted/30 px-2 py-1 rounded">
            {mockData?.serialNumber?.substring(0, 20)}...
          </span>
        </div>
      </div>
      {/* Certificate Fingerprint */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Fingerprint" size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Certificate Fingerprint</span>
        </div>
        <div className="text-xs font-mono text-muted-foreground bg-muted/30 rounded p-2 break-all">
          {mockData?.fingerprint}
        </div>
      </div>
      {/* Trust Indicators */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={14} className="text-success" />
          <span className="text-xs text-muted-foreground">
            Trusted CA
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Globe" size={14} className="text-success" />
          <span className="text-xs text-muted-foreground">
            Domain Validated
          </span>
        </div>
      </div>
    </div>
  );
};

export default SSLCertificateStatus;