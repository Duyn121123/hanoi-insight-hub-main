import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import SmartGridManager from '@/components/energy/SmartGridManager';
import RenewableEnergyMonitor from '@/components/energy/RenewableEnergyMonitor';
import EnergyOptimization from '@/components/energy/EnergyOptimization';
import EmissionsTracker from '@/components/energy/EmissionsTracker';
import EnergyDemandForecasting from '@/components/energy/EnergyDemandForecasting';
import {
  Zap,
  Battery,
  Sun,
  Wind,
  Leaf,
  TrendingUp,
  AlertTriangle,
  Activity,
  BarChart3,
  Settings,
  Download,
  RefreshCw
} from 'lucide-react';

// Dữ liệu thực tế hệ thống năng lượng Hà Nội
const energyOverview = {
  totalConsumption: 1850.3, // MW (dựa trên công suất thực tế Hà Nội)
  renewableGeneration: 285.7, // MW (các dự án năng lượng tái tạo hiện tại)
  gridEfficiency: 92.8, // % (hiệu suất lưới điện quốc gia)
  carbonReduction: 15.4, // % (mục tiêu giảm phát thải của Hà Nội)
  activeSources: 23, // Số nhà máy điện phục vụ Hà Nội
  onlineGrids: 12 // Số trạm biến áp chính tại Hà Nội
};

const quickStats = [
  {
    title: "Tổng tiêu thụ",
    value: `${energyOverview.totalConsumption} MW`,
    icon: Activity,
    trend: { value: 5.2, type: "increase" },
    status: "normal"
  },
  {
    title: "Năng lượng tái tạo",
    value: `${energyOverview.renewableGeneration} MW`,
    icon: Sun,
    trend: { value: 12.8, type: "increase" },
    status: "good"
  },
  {
    title: "Hiệu suất lưới",
    value: `${energyOverview.gridEfficiency}%`,
    icon: Zap,
    trend: { value: 2.1, type: "increase" },
    status: "excellent"
  },
  {
    title: "Giảm phát thải",
    value: `${energyOverview.carbonReduction}%`,
    icon: Leaf,
    trend: { value: 8.4, type: "increase" },
    status: "excellent"
  }
];

const criticalAlerts = [
  {
    id: 1,
    type: "warning",
    message: "Tăng tải đột biến tại phường Láng Hạ, phường Thành Công",
    time: "8 phút trước",
    priority: "high"
  },
  {
    id: 2,
    type: "info", 
    message: "Bảo trì định kỳ nhà máy thủy điện Hòa Bình",
    time: "1 giờ trước",
    priority: "medium"
  },
  {
    id: 3,
    type: "success",
    message: "Đưa vào vận hành trạm biến áp 110kV Mỹ Đình II",
    time: "3 giờ trước",
    priority: "low"
  }
];

export default function SmartEnergy() {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "bg-success";
      case "good": return "bg-primary";
      case "normal": return "bg-warning";
      case "poor": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  const getAlertBadgeVariant = (type: string) => {
    switch (type) {
      case "warning": return "destructive";
      case "info": return "default";
      case "success": return "outline";
      default: return "secondary";
    }
  };

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Hệ thống năng lượng thông minh
          </h1>
          <p className="text-muted-foreground mt-2">
            Quản lý lưới điện, năng lượng tái tạo và tối ưu hóa tiêu thụ năng lượng thành phố
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Làm mới
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Xuất báo cáo
          </Button>
          <Button variant="default" className="gap-2">
            <Settings className="h-4 w-4" />
            Cài đặt
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => (
          <Card key={index} className="gradient-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  {stat.trend && (
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-success" />
                      <span className="text-xs text-success">
                        +{stat.trend.value}%
                      </span>
                    </div>
                  )}
                </div>
                <div className={`p-3 rounded-lg ${getStatusColor(stat.status)}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="grid">Lưới điện</TabsTrigger>
          <TabsTrigger value="renewable">Năng lượng tái tạo</TabsTrigger>
          <TabsTrigger value="optimization">Tối ưu hóa</TabsTrigger>
          <TabsTrigger value="emissions">Phát thải</TabsTrigger>
          <TabsTrigger value="forecasting">Dự báo</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* System Status */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Trạng thái hệ thống
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Nguồn điện hoạt động</span>
                    <span className="text-sm text-muted-foreground">
                      {energyOverview.activeSources}/180
                    </span>
                  </div>
                  <Progress value={(energyOverview.activeSources / 180) * 100} />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Lưới điện trực tuyến</span>
                    <span className="text-sm text-muted-foreground">
                      {energyOverview.onlineGrids}/25
                    </span>
                  </div>
                  <Progress value={(energyOverview.onlineGrids / 25) * 100} />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Tỷ lệ năng lượng tái tạo</span>
                    <span className="text-sm text-muted-foreground">
                      {((energyOverview.renewableGeneration / energyOverview.totalConsumption) * 100).toFixed(1)}%
                    </span>
                  </div>
                  <Progress value={(energyOverview.renewableGeneration / energyOverview.totalConsumption) * 100} />
                </div>
              </CardContent>
            </Card>

            {/* Critical Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Cảnh báo quan trọng
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {criticalAlerts.map((alert) => (
                  <div key={alert.id} className="p-3 border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <Badge variant={getAlertBadgeVariant(alert.type)}>
                        {alert.type === 'warning' && 'Cảnh báo'}
                        {alert.type === 'info' && 'Thông tin'}
                        {alert.type === 'success' && 'Thành công'}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {alert.time}
                      </span>
                    </div>
                    <p className="text-sm">{alert.message}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="grid">
          <SmartGridManager />
        </TabsContent>

        <TabsContent value="renewable">
          <RenewableEnergyMonitor />
        </TabsContent>

        <TabsContent value="optimization">
          <EnergyOptimization />
        </TabsContent>

        <TabsContent value="emissions">
          <EmissionsTracker />
        </TabsContent>

        <TabsContent value="forecasting">
          <EnergyDemandForecasting />
        </TabsContent>
      </Tabs>
    </div>
  );
}