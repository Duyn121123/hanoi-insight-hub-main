import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Truck, 
  TreePine, 
  Lightbulb, 
  Camera, 
  Wifi, 
  MapPin, 
  Calendar, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  Filter,
  Search,
  Download
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

// Mock data for urban assets
const assetCategories = [
  { id: 'waste', name: 'Xe rác & Thu gom', icon: Truck, count: 156, active: 142, maintenance: 8, offline: 6 },
  { id: 'lighting', name: 'Đèn đường thông minh', icon: Lightbulb, count: 2340, active: 2298, maintenance: 32, offline: 10 },
  { id: 'parks', name: 'Hạ tầng công viên', icon: TreePine, count: 89, active: 83, maintenance: 4, offline: 2 },
  { id: 'surveillance', name: 'Camera giám sát', icon: Camera, count: 892, active: 874, maintenance: 12, offline: 6 },
  { id: 'iot', name: 'Cảm biến IoT', icon: Wifi, count: 1456, active: 1398, maintenance: 38, offline: 20 }
];

const wasteVehicles = [
  { id: 'WV001', location: 'Quận Ba Đình', status: 'active', route: 'Tuyến A1', fuel: 85, capacity: 60, lastMaintenance: '2024-01-15' },
  { id: 'WV002', location: 'Quận Hoàn Kiếm', status: 'maintenance', route: 'Tuyến B2', fuel: 40, capacity: 0, lastMaintenance: '2024-01-10' },
  { id: 'WV003', location: 'Quận Hai Bà Trưng', status: 'active', route: 'Tuyến C3', fuel: 92, capacity: 75, lastMaintenance: '2024-01-18' },
  { id: 'WV004', location: 'Quận Đống Đa', status: 'offline', route: 'Tuyến D4', fuel: 15, capacity: 30, lastMaintenance: '2024-01-05' }
];

const parkAssets = [
  { id: 'PA001', name: 'Công viên Thống Nhất', equipment: 'Máy tập thể dục', status: 'active', condition: 85, lastCheck: '2024-01-20' },
  { id: 'PA002', name: 'Công viên Lenin', equipment: 'Hệ thống tưới', status: 'maintenance', condition: 60, lastCheck: '2024-01-18' },
  { id: 'PA003', name: 'Công viên Bách Thảo', equipment: 'Ghế đá', status: 'active', condition: 92, lastCheck: '2024-01-22' }
];

const maintenanceData = [
  { month: 'T1', scheduled: 45, completed: 42, pending: 3 },
  { month: 'T2', scheduled: 38, completed: 36, pending: 2 },
  { month: 'T3', scheduled: 52, completed: 48, pending: 4 },
  { month: 'T4', scheduled: 41, completed: 39, pending: 2 },
  { month: 'T5', scheduled: 47, completed: 44, pending: 3 },
  { month: 'T6', scheduled: 39, completed: 37, pending: 2 }
];

const assetUtilization = [
  { name: 'Xe rác', value: 85, color: '#3B82F6' },
  { name: 'Đèn đường', value: 95, color: '#10B981' },
  { name: 'Camera', value: 88, color: '#F59E0B' },
  { name: 'Cảm biến', value: 91, color: '#EF4444' }
];

export default function UrbanAssetManagement() {
  const [selectedCategory, setSelectedCategory] = useState('waste');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="default" className="bg-green-500"><CheckCircle className="w-3 h-3 mr-1" />Hoạt động</Badge>;
      case 'maintenance':
        return <Badge variant="secondary" className="bg-yellow-500"><Clock className="w-3 h-3 mr-1" />Bảo trì</Badge>;
      case 'offline':
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Offline</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getConditionColor = (condition: number) => {
    if (condition >= 80) return 'text-green-600';
    if (condition >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Quản lý Tài sản Đô thị</h1>
          <p className="text-muted-foreground">Giám sát và quản lý tập trung tài sản vật lý đô thị</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
          <Button>
            <Settings className="w-4 h-4 mr-2" />
            Cài đặt
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {assetCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.id} className="cursor-pointer hover:shadow-md transition-shadow" 
                  onClick={() => setSelectedCategory(category.id)}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <Icon className="h-8 w-8 text-primary" />
                  <Badge variant="outline">{category.count}</Badge>
                </div>
                <CardTitle className="text-sm">{category.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-green-600">Hoạt động: {category.active}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-yellow-600">Bảo trì: {category.maintenance}</span>
                    <span className="text-red-600">Offline: {category.offline}</span>
                  </div>
                  <Progress value={(category.active / category.count) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="waste">Xe rác</TabsTrigger>
          <TabsTrigger value="lighting">Đèn đường</TabsTrigger>
          <TabsTrigger value="parks">Công viên</TabsTrigger>
          <TabsTrigger value="surveillance">Camera</TabsTrigger>
          <TabsTrigger value="iot">IoT</TabsTrigger>
        </TabsList>

        <TabsContent value="waste" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quản lý Xe rác & Thu gom</CardTitle>
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input placeholder="Tìm kiếm xe rác..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Lọc trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="active">Hoạt động</SelectItem>
                    <SelectItem value="maintenance">Bảo trì</SelectItem>
                    <SelectItem value="offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {wasteVehicles.map((vehicle) => (
                  <Card key={vehicle.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold">{vehicle.id}</h4>
                          {getStatusBadge(vehicle.status)}
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p><MapPin className="w-4 h-4 inline mr-1" />{vehicle.location}</p>
                            <p><span className="font-medium">Tuyến:</span> {vehicle.route}</p>
                          </div>
                          <div>
                            <p><span className="font-medium">Nhiên liệu:</span> {vehicle.fuel}%</p>
                            <p><span className="font-medium">Tải trọng:</span> {vehicle.capacity}%</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Bảo trì cuối</p>
                        <p className="text-sm">{vehicle.lastMaintenance}</p>
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Nhiên liệu</span>
                        <span>{vehicle.fuel}%</span>
                      </div>
                      <Progress value={vehicle.fuel} className="h-2" />
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="parks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Hạ tầng Công viên</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {parkAssets.map((asset) => (
                  <Card key={asset.id} className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold">{asset.name}</h4>
                        <p className="text-sm text-muted-foreground">{asset.equipment}</p>
                        {getStatusBadge(asset.status)}
                      </div>
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${getConditionColor(asset.condition)}`}>
                          {asset.condition}%
                        </p>
                        <p className="text-xs text-muted-foreground">Tình trạng</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Other tabs can be expanded similarly */}
        <TabsContent value="lighting">
          <Card>
            <CardHeader>
              <CardTitle>Đèn đường Thông minh</CardTitle>
              <CardDescription>Quản lý hệ thống chiếu sáng công cộng</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">Đang phát triển...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="surveillance">
          <Card>
            <CardHeader>
              <CardTitle>Camera Giám sát</CardTitle>
              <CardDescription>Mạng lưới camera an ninh đô thị</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">Đang phát triển...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="iot">
          <Card>
            <CardHeader>
              <CardTitle>Cảm biến IoT</CardTitle>
              <CardDescription>Mạng lưới cảm biến thông minh</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-center text-muted-foreground py-8">Đang phát triển...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Lịch trình Bảo trì</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={maintenanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="scheduled" stroke="#3B82F6" name="Đã lên lịch" />
                <Line type="monotone" dataKey="completed" stroke="#10B981" name="Hoàn thành" />
                <Line type="monotone" dataKey="pending" stroke="#EF4444" name="Đang chờ" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tỷ lệ Sử dụng Tài sản</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={assetUtilization}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {assetUtilization.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
