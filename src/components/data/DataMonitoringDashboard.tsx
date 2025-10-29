import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from "recharts";
import { Activity, AlertTriangle, CheckCircle, Clock, Database, HardDrive, Cpu, Wifi, RefreshCw, TrendingUp, TrendingDown, Zap } from "lucide-react";
import { useState } from "react";

const performanceData = [
  { time: "00:00", cpu: 45, memory: 67, disk: 78, network: 23 },
  { time: "04:00", cpu: 52, memory: 71, disk: 82, network: 31 },
  { time: "08:00", cpu: 78, memory: 85, disk: 88, network: 65 },
  { time: "12:00", cpu: 89, memory: 92, disk: 91, network: 78 },
  { time: "16:00", cpu: 76, memory: 88, disk: 85, network: 69 },
  { time: "20:00", cpu: 63, memory: 75, disk: 80, network: 45 }
];

const dataVolumeData = [
  { hour: "00h", inbound: 1250, outbound: 890, processed: 1100 },
  { hour: "04h", inbound: 980, outbound: 720, processed: 850 },
  { hour: "08h", inbound: 2340, outbound: 1890, processed: 2100 },
  { hour: "12h", inbound: 3200, outbound: 2650, processed: 2900 },
  { hour: "16h", inbound: 2890, outbound: 2340, processed: 2600 },
  { hour: "20h", inbound: 1670, outbound: 1320, processed: 1500 }
];

const systemMetrics = [
  { name: "Database", status: "healthy", uptime: "99.9%", responseTime: "12ms", connections: 245, icon: Database },
  { name: "Storage", status: "warning", uptime: "99.7%", responseTime: "45ms", connections: 89, icon: HardDrive },
  { name: "API Gateway", status: "healthy", uptime: "99.8%", responseTime: "8ms", connections: 1250, icon: Wifi },
  { name: "Processing Queue", status: "healthy", uptime: "99.9%", responseTime: "3ms", connections: 567, icon: Cpu }
];

const alertsData = [
  { id: 1, type: "warning", message: "Dung lượng ổ đĩa vượt 85%", time: "5 phút trước", severity: "medium" },
  { id: 2, type: "info", message: "Backup tự động hoàn thành", time: "1 giờ trước", severity: "low" },
  { id: 3, type: "error", message: "Kết nối database bị gián đoạn", time: "2 giờ trước", severity: "high" },
  { id: 4, type: "success", message: "Hệ thống khôi phục hoàn tất", time: "3 giờ trước", severity: "low" }
];

const dataQualityMetrics = [
  { metric: "Tính chính xác", value: 98.7, target: 99.0, status: "good" },
  { metric: "Tính đầy đủ", value: 95.2, target: 98.0, status: "warning" },
  { metric: "Tính nhất quán", value: 99.3, target: 99.0, status: "excellent" },
  { metric: "Tính kịp thời", value: 97.8, target: 98.0, status: "good" }
];

export function DataMonitoringDashboard() {
  const [timeRange, setTimeRange] = useState("24h");
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "text-green-600 bg-green-100";
      case "warning": return "text-yellow-600 bg-yellow-100";
      case "error": return "text-red-600 bg-red-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "error": return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case "warning": return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case "success": return <CheckCircle className="w-4 h-4 text-green-500" />;
      default: return <Activity className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Dashboard Giám sát Hệ thống</h2>
          <p className="text-muted-foreground">Theo dõi hiệu suất và tình trạng hoạt động realtime</p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">1 giờ</SelectItem>
              <SelectItem value="24h">24 giờ</SelectItem>
              <SelectItem value="7d">7 ngày</SelectItem>
              <SelectItem value="30d">30 ngày</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Làm mới
          </Button>
        </div>
      </div>

      {/* System Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {systemMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon className="w-5 h-5 text-primary" />
                    <span className="font-medium text-sm">{metric.name}</span>
                  </div>
                  <Badge className={getStatusColor(metric.status)}>
                    {metric.status === 'healthy' ? 'Khỏe mạnh' : 
                     metric.status === 'warning' ? 'Cảnh báo' : 'Lỗi'}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Uptime:</span>
                    <span className="font-medium">{metric.uptime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Response:</span>
                    <span className="font-medium">{metric.responseTime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Connections:</span>
                    <span className="font-medium">{metric.connections}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Hiệu suất hệ thống
            </CardTitle>
            <CardDescription>CPU, Memory, Disk và Network usage</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cpu" stroke="#8884d8" strokeWidth={2} name="CPU %" />
                <Line type="monotone" dataKey="memory" stroke="#82ca9d" strokeWidth={2} name="Memory %" />
                <Line type="monotone" dataKey="disk" stroke="#ffc658" strokeWidth={2} name="Disk %" />
                <Line type="monotone" dataKey="network" stroke="#ff7c7c" strokeWidth={2} name="Network %" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Lưu lượng dữ liệu
            </CardTitle>
            <CardDescription>Dữ liệu vào, ra và được xử lý (MB/hour)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dataVolumeData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="inbound" stackId="1" stroke="#8884d8" fill="#8884d8" name="Dữ liệu vào" />
                <Area type="monotone" dataKey="processed" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Đã xử lý" />
                <Area type="monotone" dataKey="outbound" stackId="1" stroke="#ffc658" fill="#ffc658" name="Dữ liệu ra" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Data Quality Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            Chất lượng dữ liệu
          </CardTitle>
          <CardDescription>Đánh giá chất lượng dữ liệu theo thời gian thực</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dataQualityMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{metric.metric}</span>
                  <div className="flex items-center gap-1">
                    {metric.value >= metric.target ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                    <span className="text-sm font-bold">{metric.value}%</span>
                  </div>
                </div>
                <Progress 
                  value={metric.value} 
                  className="h-2"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Mục tiêu: {metric.target}%</span>
                  <Badge 
                    variant="outline" 
                    className={
                      metric.status === 'excellent' ? 'text-green-600 border-green-300' :
                      metric.status === 'good' ? 'text-blue-600 border-blue-300' :
                      'text-yellow-600 border-yellow-300'
                    }
                  >
                    {metric.status === 'excellent' ? 'Xuất sắc' :
                     metric.status === 'good' ? 'Tốt' : 'Cần cải thiện'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alerts and Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Cảnh báo hệ thống
            </CardTitle>
            <CardDescription>Thông báo và cảnh báo gần đây</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alertsData.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{alert.time}</span>
                      <Badge 
                        variant="outline" 
                        className={
                          alert.severity === 'high' ? 'text-red-600 border-red-300' :
                          alert.severity === 'medium' ? 'text-yellow-600 border-yellow-300' :
                          'text-gray-600 border-gray-300'
                        }
                      >
                        {alert.severity === 'high' ? 'Cao' :
                         alert.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Xem tất cả cảnh báo
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Thống kê tổng quan
            </CardTitle>
            <CardDescription>Chỉ số hiệu suất 24 giờ qua</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">99.8%</div>
                  <div className="text-sm text-muted-foreground">Uptime</div>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">2.3GB</div>
                  <div className="text-sm text-muted-foreground">Dữ liệu xử lý</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">15ms</div>
                  <div className="text-sm text-muted-foreground">Avg Response</div>
                </div>
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-primary">1,247</div>
                  <div className="text-sm text-muted-foreground">Requests/min</div>
                </div>
              </div>
              <div className="pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tình trạng tổng thể</span>
                  <Badge className="bg-green-100 text-green-800">Hoạt động tốt</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}