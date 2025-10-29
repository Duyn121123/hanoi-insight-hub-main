import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import Index from "./pages/Index";
import AuthPage from "./pages/AuthPage";
import IoTManagement from "./pages/IoTManagement";
import DataManagement from "./pages/DataManagement";
import MapView from "./pages/MapView";
import Reports from "./pages/Reports";
import AlertsPage from "./pages/AlertsPage";
import SettingsPage from "./pages/SettingsPage";
import Analytics from "./pages/Analytics";
import CitizenServices from "./pages/CitizenServices";
import EmergencyResponse from "./pages/EmergencyResponse";
import SmartTransport from "./pages/SmartTransport";
import SmartEnergy from "./pages/SmartEnergy";
import SmartMeetings from "./pages/SmartMeetings";
import UserManagement from "./pages/UserManagement";
import CitizenAnalytics from "./pages/CitizenAnalytics";
import HRAnalytics from "./pages/HRAnalytics";
import UrbanAssetManagement from "./pages/UrbanAssetManagement";
import CybersecurityMonitoring from "./pages/CybersecurityMonitoring";
import EnvironmentalMonitoring from "./pages/EnvironmentalMonitoring";
import OpenDataPlatform from "./pages/OpenDataPlatform";
import CrossSectorIncidentManagement from "./pages/CrossSectorIncidentManagement";
import AdvancedRealtimeReporting from "./pages/AdvancedRealtimeReporting";
import DigitalSocialServices from "./pages/DigitalSocialServices";
import MultichannelInteraction from "./pages/MultichannelInteraction";
import ProfilePage from "./pages/ProfilePage";
import UserSettingsPage from "./pages/UserSettingsPage";
import CrawlDataPage from "./pages/CrawlDataPage";
import { SocialMediaMonitoring } from "./pages/SocialMediaMonitoring";
import { IntegratedMonitoring } from "./pages/IntegratedMonitoring";
import SystemAdministration from "./pages/SystemAdministration";
import { UnifiedDashboard } from "./pages/UnifiedDashboard";
import DepartmentDataExploration from "./pages/DepartmentDataExploration";
import DigitalTransformationPlanner from "./pages/DigitalTransformationPlanner";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <AuthProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/auth" element={<AuthPage />} />
                <Route path="/" element={
                  //<ProtectedRoute>
                    <DashboardLayout />
                  //</ProtectedRoute>
                }>
                  <Route index element={<Index />} />
                  <Route path="data" element={<DataManagement />} />
                  <Route path="map" element={<MapView />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="alerts" element={<AlertsPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="citizen-services" element={<CitizenServices />} />
                  <Route path="emergency" element={<EmergencyResponse />} />
                  <Route path="transport" element={<SmartTransport />} />
                  <Route path="energy" element={<SmartEnergy />} />
                  <Route path="meetings" element={<SmartMeetings />} />
                  <Route path="users" element={<UserManagement />} />
                  <Route path="citizen-analytics" element={<CitizenAnalytics />} />
                  <Route path="hr-analytics" element={<HRAnalytics />} />
                  <Route path="urban-assets" element={<UrbanAssetManagement />} />
                  <Route path="cybersecurity" element={<CybersecurityMonitoring />} />
                  <Route path="environmental" element={<EnvironmentalMonitoring />} />
                  <Route path="open-data" element={<OpenDataPlatform />} />
                  <Route path="cross-sector" element={<CrossSectorIncidentManagement />} />
                  <Route path="advanced-reporting" element={<AdvancedRealtimeReporting />} />
                  <Route path="digital-services" element={<DigitalSocialServices />} />
                  <Route path="multichannel" element={<MultichannelInteraction />} />
                  <Route path="system-admin" element={<SystemAdministration />} />
                  <Route path="iot-management" element={<IoTManagement />} />
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="user-settings" element={<UserSettingsPage />} />
                  <Route path="crawl-data" element={<CrawlDataPage />} />
                  <Route path="social-media-monitoring" element={<SocialMediaMonitoring />} />
                  <Route path="integrated-monitoring" element={<IntegratedMonitoring />} />
                  <Route path="unified-dashboard" element={<UnifiedDashboard />} />
                  <Route path="digital-transformation" element={<DigitalTransformationPlanner />} />
                  <Route path="department-data-exploration" element={<DepartmentDataExploration />} />
                  
                </Route>
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;