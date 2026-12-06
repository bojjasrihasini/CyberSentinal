import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Analysis',
      path: '/security-analysis-dashboard',
      icon: 'Shield'
    },
    {
      label: 'Detailed Report',
      path: '/detailed-security-report',
      icon: 'FileText'
    },
    {
      label: 'System Info',
      path: '/system-architecture-guide',
      icon: 'Settings'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
            <Icon name="Shield" size={20} color="white" />
          </div>
          <span className="text-xl font-bold text-foreground">CyberSentinel</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 ml-8">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant={isActivePath(item?.path) ? "default" : "ghost"}
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="px-4 py-2"
            >
              {item?.label}
            </Button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center ml-auto md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            iconName={isMobileMenuOpen ? "X" : "Menu"}
            iconSize={20}
          >
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center ml-auto space-x-2">
          <Button variant="outline" iconName="HelpCircle" iconPosition="left" iconSize={16}>
            Help
          </Button>
          <Button variant="ghost" size="icon" iconName="Bell" iconSize={18}>
            <span className="sr-only">Notifications</span>
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="container py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Button
                key={item?.path}
                variant={isActivePath(item?.path) ? "default" : "ghost"}
                onClick={() => handleNavigation(item?.path)}
                iconName={item?.icon}
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start px-4 py-3"
              >
                {item?.label}
              </Button>
            ))}
            <div className="pt-4 border-t border-border space-y-2">
              <Button
                variant="outline"
                iconName="HelpCircle"
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start px-4 py-3"
              >
                Help
              </Button>
              <Button
                variant="ghost"
                iconName="Bell"
                iconPosition="left"
                iconSize={16}
                fullWidth
                className="justify-start px-4 py-3"
              >
                Notifications
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;