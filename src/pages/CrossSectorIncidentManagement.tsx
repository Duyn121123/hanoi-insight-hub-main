import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Users, 
  Truck, 
  Heart, 
  Shield, 
  Flame, 
  Leaf, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin,
  Phone,
  Radio,
  Eye,
  BarChart3,
  TrendingUp,
  Settings,
  RefreshCw
} from 'lucide-react';
import DetailedIncidentPlaybook from '@/components/analytics/DetailedIncidentPlaybook';
import InteractiveIncidentControls from '@/components/analytics/InteractiveIncidentControls';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock data for cross-sector incident management
const departments = [
  { id: 'traffic', name: 'Giao thông', icon: Truck, status: 'active', personnel: 245, vehicles: 58, alerts: 3 },
  { id: 'health', name: 'Y tế', icon: Heart, status: 'active', personnel: 890, vehicles: 42, alerts: 7 },
  { id: 'police', name: 'Công an', icon: Shield, status: 'active', personnel: 456, vehicles: 78, alerts: 2 },
  { id: 'fire', name: 'Phòng cháy', icon: Flame, status: 'active', personnel: 234, vehicles: 35, alerts: 1 },
  { id: 'environment', name: 'Môi trường', icon: Leaf, status: 'standby', personnel: 123, vehicles: 18, alerts: 5 }
];

const activeIncidents = [
  {
    id: 'INC001',
    type: 'Tai nạn giao thông nghiêm trọng',
    location: 'Ngã tư Láng Hạ - Thành Công',
    priority: 'critical',
    status: 'active',
    startTime: '14:25:30',
    departments: ['traffic', 'health', 'police'],
    description: 'Va chạm giữa xe bus và xe tải, có người bị thương',
    resources: { personnel: 15, vehicles: 4, estimated_duration: '2 giờ' }
  },
  {
    id: 'INC002',
    type: 'Cháy nhà dân',
    location: 'Số 45 Phố Huế, Hai Bà Trưng',
    priority: 'high',
    status: 'responding',
    startTime: '14:18:45',
    departments: ['fire', 'health', 'police'],
    description: 'Cháy tầng 3 nhà dân 5 tầng, có người mắc kẹt',
    resources: { personnel: 28, vehicles: 6, estimated_duration: '3 giờ' }
  },
  {
    id: 'INC003',
    type: 'Sự cố môi trường',
    location: 'Nhà máy ABC, Khu công nghiệp Thăng Long',
    priority: 'medium',
    status: 'investigating',
    startTime: '13:45:12',
    departments: ['environment', 'health'],
    description: 'Phát hiện mùi lạ từ nhà máy, có thể rò rỉ hóa chất',
    resources: { personnel: 8, vehicles: 2, estimated_duration: '4 giờ' }
  }
];

const scenarioProtocols = [
  {
    id: 'SCENARIO_001',
    name: 'Tai nạn giao thông có thương vong',
    departments: ['traffic', 'health', 'police'],
    steps: [
      'Phong tỏa hiện trường',
      'Cấp cứu nạn nhân',
      'Điều tra nguyên nhân',
      'Thông báo giao thông'
    ],
    estimatedTime: '2-4 giờ'
  },
  {
    id: 'SCENARIO_002',
    name: 'Cháy nổ có thương vong',
    departments: ['fire', 'health', 'police', 'traffic'],
    steps: [
      'Triển khai lực lượng chữa cháy',
      'Sơ tán dân cư',
      'Cấp cứu nạn nhân',
      'Điều tiết giao thông'
    ],
    estimatedTime: '3-6 giờ'
  },
  {
    id: 'SCENARIO_003',
    name: 'Sự cố môi trường nghiêm trọng',
    departments: ['environment', 'health', 'police'],
    steps: [
      'Đánh giá mức độ ô nhiễm',
      'Cách ly khu vực ảnh hưởng',
      'Kiểm tra sức khỏe dân cư',
      'Xử lý nguồn ô nhiễm'
    ],
    estimatedTime: '6-12 giờ'
  }
];

const coordinationMetrics = [
  { time: '10:00', responseTime: 12, coordination: 85, resourceUtilization: 72 },
  { time: '11:00', responseTime: 8, coordination: 92, resourceUtilization: 78 },
  { time: '12:00', responseTime: 15, coordination: 78, resourceUtilization: 85 },
  { time: '13:00', responseTime: 10, coordination: 88, resourceUtilization: 92 },
  { time: '14:00', responseTime: 18, coordination: 76, resourceUtilization: 68 },
  { time: '15:00', responseTime: 13, coordination: 90, resourceUtilization: 80 }
];

const departmentWorkload = [
  { name: 'Giao thông', workload: 85, capacity: 100, efficiency: 92 },
  { name: 'Y tế', workload: 78, capacity: 100, efficiency: 88 },
  { name: 'Công an', workload: 65, capacity: 100, efficiency: 95 },
  { name: 'Phòng cháy', workload: 45, capacity: 100, efficiency: 98 },
  { name: 'Môi trường', workload: 32, capacity: 100, efficiency: 90 }
];

export default function CrossSectorIncidentManagement() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isLive, setIsLive] = useState(true);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'critical':
        return <Badge variant="destructive">Nghiêm trọng</Badge>;
      case 'high':
        return <Badge variant="destructive" className="bg-orange-500">Cao</Badge>;
      case 'medium':
        return <Badge variant="secondary" className="bg-yellow-500">Trung bình</Badge>;
      case 'low':
        return <Badge variant="outline">Thấp</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-red-500">Đang xử lý</Badge>;
      case 'responding':
        return <Badge variant="secondary" className="bg-blue-500">Đang ứng phó</Badge>;
      case 'investigating':
        return <Badge variant="outline">Điều tra</Badge>;
      case 'resolved':
        return <Badge variant="default" className="bg-green-500">Đã giải quyết</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getDepartmentIcon = (deptId: string) => {
    const dept = departments.find(d => d.id === deptId);
    if (!dept) return Users;
    return dept.icon;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Vận hành Sự cố Đa ngành</h1>
          <p className="text-muted-foreground">Điều phối liên ngành trong xử lý sự cố và tình huống khẩn cấp</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsLive(!isLive)}>
            <RefreshCw className={`w-4 h-4 mr-2 ${isLive ? 'animate-spin text-green-500' : 'text-gray-500'}`} />
            {isLive ? 'Đang Live' : 'Tạm dừng'}
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Cấu hình
          </Button>
          <Button>
            <Phone className="w-4 h-4 mr-2" />
            Trung tâm Chỉ huy
          </Button>
        </div>
      </div>

      {/* Department Status */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {departments.map((dept) => {
          const Icon = dept.icon;
          return (
            <Card key={dept.id}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Icon className="h-8 w-8 text-primary" />
                  <Badge variant={dept.status === 'active' ? 'default' : 'secondary'}>
                    {dept.status === 'active' ? 'Hoạt động' : 'Chờ'}
                  </Badge>
                </div>
                <CardTitle className="text-sm">{dept.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span>Nhân sự:</span>
                    <span className="font-medium">{dept.personnel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phương tiện:</span>
                    <span className="font-medium">{dept.vehicles}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cảnh báo:</span>
                    <Badge variant={dept.alerts > 3 ? 'destructive' : 'outline'} className="text-xs">
                      {dept.alerts}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Incidents Alert */}
      {activeIncidents.some(inc => inc.priority === 'critical') && (
        <Alert className="border-red-500 bg-red-50">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Sự cố Nghiêm trọng Đang diễn ra!</AlertTitle>
          <AlertDescription>
            Có {activeIncidents.filter(inc => inc.priority === 'critical').length} sự cố nghiêm trọng cần xử lý ngay lập tức. 
            Đã kích hoạt quy trình ứng phó khẩn cấp.
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="incidents">Sự cố</TabsTrigger>
          <TabsTrigger value="scenarios">Kịch bản</TabsTrigger>
          <TabsTrigger value="interaction">Tương tác</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Hiệu quả Điều phối Liên ngành</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={coordinationMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="coordination" stroke="#10B981" name="Điều phối (%)" />
                    <Line type="monotone" dataKey="resourceUtilization" stroke="#3B82F6" name="Sử dụng tài nguyên (%)" />
                    <Line type="monotone" dataKey="responseTime" stroke="#EF4444" name="Thời gian phản ứng (phút)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tải công việc Các ngành</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={departmentWorkload}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="workload" fill="#3B82F6" name="Tải công việc" />
                    <Bar dataKey="efficiency" fill="#10B981" name="Hiệu suất" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Sự cố Đang xử lý</CardTitle>
              <CardDescription>Danh sách các sự cố đang được xử lý bởi nhiều ngành</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeIncidents.map((incident) => (
                  <Card key={incident.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{incident.type}</h4>
                          {getPriorityBadge(incident.priority)}
                          {getStatusBadge(incident.status)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{incident.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{incident.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>Bắt đầu: {incident.startTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <DetailedIncidentPlaybook incident={incident} />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Các ngành tham gia</p>
                        <div className="flex gap-1 mt-1">
                          {incident.departments.map((deptId) => {
                            const Icon = getDepartmentIcon(deptId);
                            const dept = departments.find(d => d.id === deptId);
                            return (
                              <Badge key={deptId} variant="outline" className="text-xs">
                                <Icon className="h-3 w-3 mr-1" />
                                {dept?.name}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Tài nguyên triển khai</p>
                        <p className="text-sm font-medium">
                          {incident.resources.personnel} người, {incident.resources.vehicles} xe
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Thời gian ước tính</p>
                        <p className="text-sm font-medium">{incident.resources.estimated_duration}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="incidents" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Tổng số Sự cố</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-blue-600">15</div>
                <p className="text-sm text-muted-foreground">Trong 24 giờ qua</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Đang xử lý</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-red-600">3</div>
                <p className="text-sm text-muted-foreground">Sự cố nghiêm trọng</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Thời gian TB</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="text-3xl font-bold text-green-600">2.5h</div>
                <p className="text-sm text-muted-foreground">Thời gian xử lý</p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed incident list would go here */}
          <Card>
            <CardHeader>
              <CardTitle>Lịch sử Sự cố chi tiết</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">Chi tiết các sự cố và quy trình xử lý...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Kịch bản Ứng phó Tích hợp</CardTitle>
              <CardDescription>Quy trình phối hợp liên ngành cho các tình huống khẩn cấp</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6">
                {scenarioProtocols.map((scenario) => (
                  <Card key={scenario.id} className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg">{scenario.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Thời gian xử lý ước tính: {scenario.estimatedTime}
                        </p>
                      </div>
                      <DetailedIncidentPlaybook />
                      <Button variant="outline" size="sm" className="ml-2">
                        Kích hoạt
                      </Button>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Các ngành tham gia:</p>
                      <div className="flex gap-2">
                        {scenario.departments.map((deptId) => {
                          const Icon = getDepartmentIcon(deptId);
                          const dept = departments.find(d => d.id === deptId);
                          return (
                            <Badge key={deptId} variant="secondary">
                              <Icon className="h-3 w-3 mr-1" />
                              {dept?.name}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Quy trình xử lý:</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {scenario.steps.map((step, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs">
                              {index + 1}
                            </div>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="interaction" className="space-y-4">
          <InteractiveIncidentControls />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Hiệu quả Phối hợp theo Thời gian</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={coordinationMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="coordination" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân tích Tải công việc</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentWorkload.map((dept, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{dept.name}</span>
                        <span>{dept.workload}% / {dept.capacity}%</span>
                      </div>
                      <Progress value={dept.workload} className="h-2" />
                      <div className="text-xs text-muted-foreground">
                        Hiệu suất: {dept.efficiency}%
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}