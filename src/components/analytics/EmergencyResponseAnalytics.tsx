import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  AlertTriangle, 
  Ambulance, 
  Car, 
  MapPin, 
  Clock, 
  Phone,
  Shield,
  Flame,
  Droplets,
  Wind,
  Zap,
  RefreshCw,
  TrendingUp,
  Users,
  Activity
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from '@/hooks/use-toast';

// Mock data for emergency analytics
const emergencyData = [
  { time: '00:00', fire: 2, medical: 5, traffic: 3, police: 4, total: 14 },
  { time: '04:00', fire: 1, medical: 8, traffic: 2, police: 3, total: 14 },
  { time: '08:00', fire: 3, medical: 12, traffic: 15, police: 8, total: 38 },
  { time: '12:00', fire: 2, medical: 15, traffic: 20, police: 6, total: 43 },
  { time: '16:00', fire: 4, medical: 18, traffic: 25, police: 10, total: 57 },
  { time: '20:00', fire: 2, medical: 10, traffic: 12, police: 8, total: 32 },
];

const responseTimeData = [
  { district: 'Ba Đình', avgTime: 4.2, target: 5, incidents: 156 },
  { district: 'Hoàn Kiếm', avgTime: 3.8, target: 5, incidents: 203 },
  { district: 'Đống Đa', avgTime: 5.1, target: 5, incidents: 189 },
  { district: 'Hai Bà Trưng', avgTime: 4.7, target: 5, incidents: 167 },
  { district: 'Cầu Giấy', avgTime: 6.2, target: 5, incidents: 145 },
  { district: 'Thanh Xuân', avgTime: 5.8, target: 5, incidents: 134 },
];

const emergencyTypes = [
  { name: 'Y tế khẩn cấp', value: 45, color: '#ef4444' },
  { name: 'Tai nạn giao thông', value: 30, color: '#f97316' },
  { name: 'Hỏa hoạn', value: 15, color: '#dc2626' },
  { name: 'An ninh', value: 10, color: '#3b82f6' },
];

const currentAlerts = [
  {
    id: 1,
    type: 'fire',
    priority: 'high',
    location: 'Phố Hàng Bài, Hoàn Kiếm',
    description: 'Cháy tại tòa nhà 15 tầng',
    time: '2 phút trước',
    units: 8,
    status: 'responding'
  },
  {
    id: 2,
    type: 'medical',
    priority: 'critical',
    location: 'Đại học Bách Khoa Hà Nội',
    description: 'Tai nạn đông người',
    time: '5 phút trước',
    units: 12,
    status: 'on-scene'
  },
  {
    id: 3,
    type: 'traffic',
    priority: 'medium',
    location: 'Cầu Nhật Tân',
    description: 'Tai nạn liên hoàn 4 xe',
    time: '8 phút trước',
    units: 6,
    status: 'resolved'
  }
];

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'fire': return <Flame className="w-4 h-4" />;
    case 'medical': return <Ambulance className="w-4 h-4" />;
    case 'traffic': return <Car className="w-4 h-4" />;
    case 'police': return <Shield className="w-4 h-4" />;
    default: return <AlertTriangle className="w-4 h-4" />;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical': return 'destructive';
    case 'high': return 'destructive';
    case 'medium': return 'warning';
    case 'low': return 'secondary';
    default: return 'secondary';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'responding': return 'warning';
    case 'on-scene': return 'default';
    case 'resolved': return 'success';
    default: return 'secondary';
  }
};

export default function EmergencyResponseAnalytics() {
  const [isLive, setIsLive] = useState(true);
  const [refreshTime, setRefreshTime] = useState(new Date());

  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setRefreshTime(new Date());
      }, 30000); // Refresh every 30 seconds

      return () => clearInterval(interval);
    }
  }, [isLive]);

  const handleRefresh = () => {
    setRefreshTime(new Date());
    toast({
      title: "Dữ liệu đã được cập nhật",
      description: "Thông tin khẩn cấp đã được làm mới.",
    });
  };

  const handleAlertDetail = (alertId: number) => {
    toast({
      title: "Chi tiết cảnh báo",
      description: `Xem chi tiết cảnh báo #${alertId}`,
    });
  };

  const handleDispatch = (alertId: number) => {
    toast({
      title: "Điều động lực lượng",
      description: `Đã điều động thêm lực lượng cho cảnh báo #${alertId}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Phân tích ứng phó khẩn cấp</h3>
          <p className="text-muted-foreground">
            Giám sát và phân tích tình hình khẩn cấp trên toàn thành phố
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Badge variant={isLive ? "default" : "secondary"} className="gap-2">
            <Activity className="w-3 h-3" />
            {isLive ? "Trực tiếp" : "Tạm dừng"}
          </Badge>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsLive(!isLive)}
          >
            {isLive ? "Tạm dừng" : "Tiếp tục"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tổng sự cố</p>
                <p className="text-2xl font-bold text-destructive">57</p>
                <p className="text-xs text-muted-foreground">Hiện tại</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-destructive" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Thời gian phản hồi TB</p>
                <p className="text-2xl font-bold">4.8 phút</p>
                <p className="text-xs text-success">-0.3 phút so với hôm qua</p>
              </div>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Lực lượng sẵn sàng</p>
                <p className="text-2xl font-bold">89%</p>
                <p className="text-xs text-success">+2% so với tuần trước</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Hiệu quả xử lý</p>
                <p className="text-2xl font-bold">94.2%</p>
                <p className="text-xs text-success">+1.2% cải thiện</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="realtime">Theo dõi trực tiếp</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích xu hướng</TabsTrigger>
          <TabsTrigger value="response">Hiệu quả phản hồi</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Emergency Types Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5" />
                  <span>Phân loại sự cố khẩn cấp</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={emergencyTypes}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {emergencyTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Thời gian phản hồi theo quận</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {responseTimeData.map((district, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{district.district}</span>
                        <span className="text-sm text-muted-foreground">
                          {district.avgTime} phút / {district.incidents} sự cố
                        </span>
                      </div>
                      <Progress 
                        value={(district.target - district.avgTime) / district.target * 100} 
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="realtime" className="space-y-6">
          {/* Active Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>Cảnh báo đang xử lý</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentAlerts.map((alert) => (
                  <div key={alert.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-muted">
                          {getAlertIcon(alert.type)}
                        </div>
                        <div>
                          <h4 className="font-semibold">{alert.description}</h4>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            <span>{alert.location}</span>
                            <span>•</span>
                            <span>{alert.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getPriorityColor(alert.priority)}>
                          {alert.priority}
                        </Badge>
                        <Badge variant={getStatusColor(alert.status)}>
                          {alert.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm">
                        <Users className="w-4 h-4" />
                        <span>{alert.units} đơn vị đang xử lý</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleAlertDetail(alert.id)}
                        >
                          Chi tiết
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleDispatch(alert.id)}
                        >
                          Điều động thêm
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Emergency Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Xu hướng sự cố trong ngày</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={emergencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="fire" stackId="1" stroke="#dc2626" fill="#dc2626" name="Hỏa hoạn" />
                  <Area type="monotone" dataKey="medical" stackId="1" stroke="#ef4444" fill="#ef4444" name="Y tế" />
                  <Area type="monotone" dataKey="traffic" stackId="1" stroke="#f97316" fill="#f97316" name="Giao thông" />
                  <Area type="monotone" dataKey="police" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="An ninh" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="response" className="space-y-6">
          {/* Response Effectiveness */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5" />
                <span>Hiệu quả phản hồi theo thời gian</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={emergencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="total" stroke="#8884d8" strokeWidth={2} name="Tổng sự cố" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}