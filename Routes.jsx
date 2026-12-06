import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SystemArchitectureGuide from './pages/system-architecture-guide';
import DetailedSecurityReport from './pages/detailed-security-report';
import SecurityAnalysisDashboard from './pages/security-analysis-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<DetailedSecurityReport />} />
        <Route path="/system-architecture-guide" element={<SystemArchitectureGuide />} />
        <Route path="/detailed-security-report" element={<DetailedSecurityReport />} />
        <Route path="/security-analysis-dashboard" element={<SecurityAnalysisDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
