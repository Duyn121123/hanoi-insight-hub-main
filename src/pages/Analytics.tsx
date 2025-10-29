import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Download,
  Calendar,
  Filter,
  Zap,
  AlertCircle,
  Eye,
  Brain
} from 'lucide-react';

import TimeRangePicker from '@/components/ui/time-range-picker';
import FilterPanel from '@/components/ui/filter-panel';
import ReportExporter from '@/components/analytics/ReportExporter';
import AnalyticsNavigation from '@/components/analytics/AnalyticsNavigation';
import DashboardOverview from '@/components/analytics/DashboardOverview';
import RealTimeAnalytics from '@/components/analytics/RealTimeAnalytics';
import PredictiveAnalytics from '@/components/analytics/PredictiveAnalytics';
import DataVisualization from '@/components/analytics/DataVisualization';
import CustomReports from '@/components/analytics/CustomReports';
import InsightsRecommendations from '@/components/analytics/InsightsRecommendations';
import PerformanceMonitoring from '@/components/analytics/PerformanceMonitoring';
import CollaborationCenter from '@/components/analytics/CollaborationCenter';
import AIAssistant from '@/components/analytics/AIAssistant';
import EmergencyResponseAnalytics from '@/components/analytics/EmergencyResponseAnalytics';
import TrafficAnalytics from '@/components/analytics/TrafficAnalytics';
import EnvironmentalAnalytics from '@/components/analytics/EnvironmentalAnalytics';
import SmartCityDashboard from '@/components/analytics/SmartCityDashboard';
import SocioEconomicAnalytics from '@/components/analytics/SocioEconomicAnalytics';
import RealTimePredictionDashboard from '@/components/analytics/RealTimePredictionDashboard';
import { DepartmentDataExploration } from '@/components/monitoring/DepartmentDataExploration';
import WardDataExploitation from '@/pages/WardDataExploitation';

export default function Analytics() {
  const [selectedTab, setSelectedTab] = useState('predictive');
  const [currentFilters, setCurrentFilters] = useState<any>(null);

  return (
    <div className="flex-1 space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Phân tích dữ liệu nâng cao</h2>
          <p className="text-muted-foreground">
            Hệ thống phân tích thông minh với AI và machine learning
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-2">
            <Zap className="w-3 h-3" />
            Thời gian thực
          </Badge>
          <TimeRangePicker />
          <FilterPanel onFiltersChange={(filters) => setCurrentFilters(filters)} />
          <ReportExporter 
            selectedTab={selectedTab}
            currentFilters={currentFilters}
          />
        </div>
      </div>

      {/* Quick Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng dữ liệu</p>
                <p className="text-2xl font-bold">2.4M</p>
                <p className="text-xs text-success">+12.5% so với tháng trước</p>
              </div>
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Độ chính xác AI</p>
                <p className="text-2xl font-bold">94.2%</p>
                <p className="text-xs text-success">+2.1% độ chính xác</p>
              </div>
              <Brain className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cảnh báo</p>
                <p className="text-2xl font-bold">8</p>
                <p className="text-xs text-destructive">3 cảnh báo quan trọng</p>
              </div>
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Lượt xem</p>
                <p className="text-2xl font-bold">15.2K</p>
                <p className="text-xs text-success">+8.3% hôm nay</p>
              </div>
              <Eye className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

{/* Main Analytics Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        {/* Navigation */}
        <AnalyticsNavigation selectedTab={selectedTab} onTabChange={setSelectedTab} />

        
        <TabsContent value="prediction-dashboard" className="space-y-6">
          <RealTimePredictionDashboard />
        </TabsContent>

        <TabsContent value="smartcity" className="space-y-6">
          <SmartCityDashboard />
        </TabsContent>

        <TabsContent value="emergency" className="space-y-6">
          <EmergencyResponseAnalytics />
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <TrafficAnalytics />
        </TabsContent>

        <TabsContent value="environment" className="space-y-6">
          <EnvironmentalAnalytics />
        </TabsContent>

        <TabsContent value="realtime" className="space-y-6">
          <RealTimeAnalytics />
        </TabsContent>

        <TabsContent value="overview" className="space-y-6">
          <DashboardOverview />
        </TabsContent>

        <TabsContent value="predictive" className="space-y-6">
          <PredictiveAnalytics />
        </TabsContent>

        <TabsContent value="visualization" className="space-y-6">
          <DataVisualization />
        </TabsContent>

        <TabsContent value="socioeconomic" className="space-y-6">
          <SocioEconomicAnalytics />
        </TabsContent>

        <TabsContent value="department-data" className="space-y-6">
          <DepartmentDataExploration />
        </TabsContent>

        <TabsContent value="ward-data" className="space-y-6">
          <WardDataExploitation />
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <CustomReports />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <InsightsRecommendations />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <PerformanceMonitoring />
        </TabsContent>

        <TabsContent value="collaboration" className="space-y-6">
          <CollaborationCenter />
        </TabsContent>
      </Tabs>

      {/* AI Assistant - Always visible */}
      <AIAssistant />
    </div>
  );
}