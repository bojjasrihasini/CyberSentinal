import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from './Button';
import Icon from '../AppIcon';

const TabNavigation = ({ className = '' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    {
      label: 'Analysis',
      path: '/security-analysis-dashboard',
      icon: 'Shield',
      description: 'URL security analysis and scanning'
    },
    {
      label: 'Detailed Report',
      path: '/detailed-security-report',
      icon: 'FileText',
      description: 'Comprehensive security findings'
    },
    {
      label: 'System Info',
      path: '/system-architecture-guide',
      icon: 'Settings',
      description: 'Technical architecture and integration'
    }
  ];

  const handleTabChange = (path) => {
    navigate(path);
  };

  const isActiveTab = (path) => {
    return location?.pathname === path;
  };

  return (
    <div className={`sticky top-16 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${className}`}>
      <div className="container">
        {/* Desktop Tab Navigation */}
        <div className="hidden md:flex items-center space-x-1 py-4">
          {tabs?.map((tab) => (
            <Button
              key={tab?.path}
              variant={isActiveTab(tab?.path) ? "default" : "ghost"}
              onClick={() => handleTabChange(tab?.path)}
              iconName={tab?.icon}
              iconPosition="left"
              iconSize={16}
              className="px-6 py-3 text-sm font-medium transition-all duration-200"
            >
              {tab?.label}
            </Button>
          ))}
        </div>

        {/* Mobile Tab Navigation - Dropdown Style */}
        <div className="md:hidden py-4">
          <div className="relative">
            <select
              value={location?.pathname}
              onChange={(e) => handleTabChange(e?.target?.value)}
              className="w-full appearance-none bg-card border border-border rounded-lg px-4 py-3 pr-10 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {tabs?.map((tab) => (
                <option key={tab?.path} value={tab?.path}>
                  {tab?.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <Icon name="ChevronDown" size={16} color="currentColor" />
            </div>
          </div>
        </div>

        {/* Tab Indicator Line */}
        <div className="hidden md:block relative">
          <div className="absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ease-out"
               style={{
                 width: '120px',
                 transform: `translateX(${tabs?.findIndex(tab => isActiveTab(tab?.path)) * 140}px)`
               }}
          />
        </div>
      </div>
    </div>
  );
};

export default TabNavigation;