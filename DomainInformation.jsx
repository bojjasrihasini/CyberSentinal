import React from 'react';
import Icon from '../../../components/AppIcon';

const DomainInformation = ({ 
  domain = '',
  domainAge = 0,
  registrar = '',
  creationDate = null,
  expiryDate = null,
  nameservers = [],
  whoisData = {}
}) => {
  const mockData = {
    domain: domain || 'example.com',
    domainAge: domainAge || 2847,
    registrar: registrar || 'GoDaddy LLC',
    creationDate: creationDate || new Date('2016-08-15'),
    expiryDate: expiryDate || new Date('2025-08-15'),
    nameservers: nameservers?.length > 0 ? nameservers : [
      'ns1.example.com',
      'ns2.example.com'
    ],
    whoisData: Object.keys(whoisData)?.length > 0 ? whoisData : {
      organization: 'Example Organization Inc.',
      country: 'United States',
      state: 'California',
      city: 'San Francisco'
    }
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
    const expiry = mockData?.expiryDate;
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getAgeColor = (days) => {
    if (days > 1095) return 'text-success'; // > 3 years
    if (days > 365) return 'text-warning';  // > 1 year
    return 'text-error'; // < 1 year
  };

  const getExpiryColor = (daysUntilExpiry) => {
    if (daysUntilExpiry > 90) return 'text-success';
    if (daysUntilExpiry > 30) return 'text-warning';
    return 'text-error';
  };

  const daysUntilExpiry = getDaysUntilExpiry();

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-cyber">
      <div className="flex items-center space-x-2 mb-6">
        <Icon name="Globe" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-foreground">
          Domain Information
        </h3>
      </div>
      <div className="space-y-4">
        {/* Domain Name */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Link" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Domain</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {mockData?.domain}
          </span>
        </div>

        {/* Domain Age */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Age</span>
          </div>
          <span className={`text-sm font-medium ${getAgeColor(mockData?.domainAge)}`}>
            {Math.floor(mockData?.domainAge / 365)} years, {mockData?.domainAge % 365} days
          </span>
        </div>

        {/* Registrar */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Building" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Registrar</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {mockData?.registrar}
          </span>
        </div>

        {/* Creation Date */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Plus" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Created</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {formatDate(mockData?.creationDate)}
          </span>
        </div>

        {/* Expiry Date */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Expires</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-foreground">
              {formatDate(mockData?.expiryDate)}
            </div>
            <div className={`text-xs ${getExpiryColor(daysUntilExpiry)}`}>
              {daysUntilExpiry > 0 ? `${daysUntilExpiry} days remaining` : 'Expired'}
            </div>
          </div>
        </div>

        {/* Organization */}
        <div className="flex items-center justify-between py-2 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Organization</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {mockData?.whoisData?.organization}
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2">
            <Icon name="MapPin" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Location</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            {mockData?.whoisData?.city}, {mockData?.whoisData?.state}, {mockData?.whoisData?.country}
          </span>
        </div>
      </div>
      {/* Nameservers */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Server" size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Nameservers</span>
        </div>
        <div className="space-y-1">
          {mockData?.nameservers?.map((ns, index) => (
            <div key={index} className="text-xs text-muted-foreground bg-muted/30 rounded px-2 py-1">
              {ns}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DomainInformation;