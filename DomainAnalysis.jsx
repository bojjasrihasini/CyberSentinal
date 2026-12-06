import React from 'react';
import Icon from '../../../components/AppIcon';

const DomainAnalysis = ({ domainData }) => {
  const mockData = domainData || {
    domain: "example.com",
    registrar: "NameCheap Inc.",
    registrationDate: "1995-08-14",
    expiryDate: "2025-08-13",
    lastUpdated: "2024-07-15",
    nameServers: [
      "a.iana-servers.net",
      "b.iana-servers.net"
    ],
    domainAge: {
      years: 29,
      months: 1,
      days: 9
    },
    whoisData: {
      registrantCountry: "United States",
      registrantOrg: "Internet Assigned Numbers Authority",
      adminContact: "domains@iana.org",
      techContact: "domains@iana.org",
      status: ["clientTransferProhibited", "serverDeleteProhibited", "serverTransferProhibited", "serverUpdateProhibited"]
    },
    dnsRecords: [
      { type: "A", value: "93.184.216.34", ttl: 86400 },
      { type: "AAAA", value: "2606:2800:220:1:248:1893:25c8:1946", ttl: 86400 },
      { type: "MX", value: "0 .", ttl: 86400 },
      { type: "NS", value: "a.iana-servers.net", ttl: 172800 },
      { type: "NS", value: "b.iana-servers.net", ttl: 172800 }
    ],
    subdomains: [
      { subdomain: "www.example.com", status: "Active", lastSeen: "2025-09-23" },
      { subdomain: "mail.example.com", status: "Inactive", lastSeen: "2024-12-15" },
      { subdomain: "ftp.example.com", status: "Active", lastSeen: "2025-09-20" }
    ]
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDomainAgeColor = (years) => {
    if (years >= 10) return 'text-success';
    if (years >= 5) return 'text-warning';
    return 'text-error';
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-success/10 border-success/20 text-success';
      case 'inactive':
        return 'bg-muted/10 border-muted/20 text-muted-foreground';
      default:
        return 'bg-warning/10 border-warning/20 text-warning';
    }
  };

  const calculateDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysUntilExpiry = calculateDaysUntilExpiry(mockData?.expiryDate);

  return (
    <div className="space-y-6">
      {/* Domain Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Globe" size={20} />
          <span>Domain Overview</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Globe" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Domain Name</span>
            </div>
            <p className="text-foreground font-mono">{mockData?.domain}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Building" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Registrar</span>
            </div>
            <p className="text-foreground">{mockData?.registrar}</p>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Calendar" size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Domain Age</span>
            </div>
            <p className={`font-semibold ${getDomainAgeColor(mockData?.domainAge?.years)}`}>
              {mockData?.domainAge?.years} years, {mockData?.domainAge?.months} months
            </p>
          </div>
        </div>
      </div>
      {/* Registration Details */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="FileText" size={20} />
          <span>Registration Details</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Registration Date</span>
              <span className="text-sm text-foreground">{formatDate(mockData?.registrationDate)}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Expiry Date</span>
              <div className="text-right">
                <span className="text-sm text-foreground">{formatDate(mockData?.expiryDate)}</span>
                <p className={`text-xs ${daysUntilExpiry < 30 ? 'text-error' : daysUntilExpiry < 90 ? 'text-warning' : 'text-success'}`}>
                  {daysUntilExpiry} days remaining
                </p>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Last Updated</span>
              <span className="text-sm text-foreground">{formatDate(mockData?.lastUpdated)}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Registrant Country</span>
              <span className="text-sm text-foreground">{mockData?.whoisData?.registrantCountry}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Organization</span>
              <span className="text-sm text-foreground">{mockData?.whoisData?.registrantOrg}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-border">
              <span className="text-sm text-muted-foreground">Admin Contact</span>
              <span className="text-sm text-foreground font-mono">{mockData?.whoisData?.adminContact}</span>
            </div>
          </div>
        </div>
      </div>
      {/* DNS Records */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Server" size={20} />
          <span>DNS Records</span>
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 text-muted-foreground font-medium">Type</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Value</th>
                <th className="text-left py-2 text-muted-foreground font-medium">TTL</th>
              </tr>
            </thead>
            <tbody>
              {mockData?.dnsRecords?.map((record, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3">
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-mono">
                      {record?.type}
                    </span>
                  </td>
                  <td className="py-3 font-mono text-foreground">{record?.value}</td>
                  <td className="py-3 text-muted-foreground">{record?.ttl?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Subdomains */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Network" size={20} />
          <span>Discovered Subdomains</span>
        </h3>
        
        <div className="space-y-3">
          {mockData?.subdomains?.map((subdomain, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Globe" size={16} className="text-muted-foreground" />
                <span className="font-mono text-foreground">{subdomain?.subdomain}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(subdomain?.status)}`}>
                  {subdomain?.status}
                </span>
                <span className="text-xs text-muted-foreground">
                  Last seen: {formatDate(subdomain?.lastSeen)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Domain Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Shield" size={20} />
          <span>Domain Status</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mockData?.whoisData?.status?.map((status, index) => (
            <div key={index} className="flex items-center space-x-2 p-3 bg-muted/30 rounded-lg">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm text-foreground font-mono">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DomainAnalysis;