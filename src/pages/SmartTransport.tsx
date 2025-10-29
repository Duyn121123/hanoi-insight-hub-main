import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Car, 
  Bus, 
  Train, 
  Bike,
  Camera,
  MapPin, 
  Clock,
  TrendingUp,
  AlertTriangle,
  Route,
  Fuel,
  Users,
  BarChart3,
  Navigation,
  Zap,
  Smartphone,
  CreditCard,
  Calendar
} from 'lucide-react';
import TrafficVideoMonitoring from '@/components/transport/TrafficVideoMonitoring';

interface TrafficData {
  location: string;
  congestionLevel: 'low' | 'medium' | 'high';
  avgSpeed: number;
  vehicleCount: number;
  timestamp: string;
}

interface PublicTransport {
  id: string;
  type: 'bus' | 'train' | 'metro';
  route: string;
  status: 'on_time' | 'delayed' | 'cancelled';
  currentLocation: string;
  nextStop: string;
  etaMinutes: number;
  occupancyRate: number;
}

interface ParkingLot {
  id: string;
  name: string;
  location: string;
  totalSpaces: number;
  occupiedSpaces: number;
  hourlyRate: number;
  paymentMethods: string[];
  isSmartParking: boolean;
}

const trafficData: TrafficData[] = [
  {
    location: 'Ngã tư Láng - Giải Phóng',
    congestionLevel: 'high',
    avgSpeed: 15,
    vehicleCount: 2340,
    timestamp: '2024-08-05T15:30:00Z'
  },
  {
    location: 'Cầu Chương Dương',
    congestionLevel: 'medium',
    avgSpeed: 25,
    vehicleCount: 1850,
    timestamp: '2024-08-05T15:30:00Z'
  },
  {
    location: 'Phố Huế - Trần Khát Chân',
    congestionLevel: 'low',
    avgSpeed: 40,
    vehicleCount: 890,
    timestamp: '2024-08-05T15:30:00Z'
  }
];

const publicTransports: PublicTransport[] = [
  {
    id: 'bus_01',
    type: 'bus',
    route: 'Tuyến 01: Bến xe Gia Lâm - Bến xe Mỹ Đình',
    status: 'on_time',
    currentLocation: 'Đại học Bách Khoa',
    nextStop: 'Ga Hà Nội',
    etaMinutes: 5,
    occupancyRate: 75
  },
  {
    id: 'metro_2a',
    type: 'metro',
    route: 'Metro 2A: Cát Linh - Hà Đông',
    status: 'delayed',
    currentLocation: 'La Khê',
    nextStop: 'Văn Quán',
    etaMinutes: 3,
    occupancyRate: 60
  },
  {
    id: 'bus_14',
    type: 'bus',
    route: 'Tuyến 14: Gia Lâm - Cầu Giấy',
    status: 'on_time',
    currentLocation: 'Long Biên',
    nextStop: 'Hoàn Kiếm',
    etaMinutes: 8,
    occupancyRate: 90
  }
];

const parkingLots: ParkingLot[] = [
  {
    id: 'park_001',
    name: 'Bãi đỗ xe Times City',
    location: 'Times City, Hai Bà Trưng',
    totalSpaces: 500,
    occupiedSpaces: 380,
    hourlyRate: 15000,
    paymentMethods: ['Tiền mặt', 'Thẻ', 'QR Code', 'App'],
    isSmartParking: true
  },
  {
    id: 'park_002',
    name: 'Bãi đỗ xe Lotte Tower',
    location: 'Lotte Center, Ba Đình',
    totalSpaces: 800,
    occupiedSpaces: 720,
    hourlyRate: 20000,
    paymentMethods: ['Thẻ', 'QR Code', 'App'],
    isSmartParking: true
  },
  {
    id: 'park_003',
    name: 'Bãi đỗ xe Royal City',
    location: 'Royal City, Thanh Xuân',
    totalSpaces: 600,
    occupiedSpaces: 420,
    hourlyRate: 12000,
    paymentMethods: ['Tiền mặt', 'Thẻ', 'App'],
    isSmartParking: false
  }
];

export default function SmartTransport() {
  const [selectedTab, setSelectedTab] = useState('monitoring');
  const [searchRoute, setSearchRoute] = useState('');

  const getCongestionColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getTransportIcon = (type: string) => {
    switch (type) {
      case 'bus': return Bus;
      case 'metro': return Train;
      case 'train': return Train;
      default: return Car;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on_time':
        return <Badge className="bg-green-500 text-white">Đúng giờ</Badge>;
      case 'delayed':
        return <Badge className="bg-yellow-500 text-white">Chậm</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Hủy chuyến</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Hệ thống giao thông thông minh
            </h1>
            <p className="text-muted-foreground">
              Quản lý và tối ưu hóa giao thông đô thị bằng IoT và AI
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Navigation className="w-4 h-4" />
              Tìm đường
            </Button>
            <Button variant="outline" className="gap-2">
              <Smartphone className="w-4 h-4" />
              Tải app Hanoi Smart Traffic
            </Button>
            <Button className="gap-2">
              <BarChart3 className="w-4 h-4" />
              Báo cáo giao thông
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Tốc độ TB toàn thành phố</p>
                  <p className="text-2xl font-bold text-blue-600">26.8 km/h</p>
                  <p className="text-sm text-success">+2.3 km/h so với hôm qua</p>
                </div>
                <Car className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500/10 to-green-600/10 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Xe buýt đang hoạt động</p>
                  <p className="text-2xl font-bold text-green-600">342</p>
                  <p className="text-sm text-muted-foreground">87% đúng giờ</p>
                </div>
                <Bus className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Bãi đỗ xe thông minh</p>
                  <p className="text-2xl font-bold text-purple-600">156</p>
                  <p className="text-sm text-warning">68% đã đầy</p>
                </div>
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phát thải CO2 tiết kiệm</p>
                  <p className="text-2xl font-bold text-orange-600">12.4T</p>
                  <p className="text-sm text-success">Hôm nay</p>
                </div>
                <Zap className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <div className="w-full overflow-x-auto">
            <TabsList className="inline-flex h-12 items-center justify-start rounded-lg bg-muted p-1 text-muted-foreground min-w-full">
              <TabsTrigger value="monitoring" className="gap-2 whitespace-nowrap px-4 py-2">
                <Camera className="w-4 h-4" />
                Giám sát Video
              </TabsTrigger>
              <TabsTrigger value="traffic" className="gap-2 whitespace-nowrap px-4 py-2">
                <Car className="w-4 h-4" />
                Giao thông
              </TabsTrigger>
              <TabsTrigger value="public" className="gap-2 whitespace-nowrap px-4 py-2">
                <Bus className="w-4 h-4" />
                Công cộng
              </TabsTrigger>
              <TabsTrigger value="parking" className="gap-2 whitespace-nowrap px-4 py-2">
                <MapPin className="w-4 h-4" />
                Bãi đỗ xe
              </TabsTrigger>
              <TabsTrigger value="routes" className="gap-2 whitespace-nowrap px-4 py-2">
                <Route className="w-4 h-4" />
                Tối ưu tuyến
              </TabsTrigger>
              <TabsTrigger value="analytics" className="gap-2 whitespace-nowrap px-4 py-2">
                <BarChart3 className="w-4 h-4" />
                Phân tích
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="monitoring" className="space-y-6">
            <TrafficVideoMonitoring />
          </TabsContent>

          <TabsContent value="traffic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tình hình giao thông realtime</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trafficData.map((traffic, index) => (
                    <div key={index} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <MapPin className="w-5 h-5 text-muted-foreground" />
                            <h4 className="font-semibold">{traffic.location}</h4>
                            <div className={`w-3 h-3 rounded-full ${getCongestionColor(traffic.congestionLevel)}`}></div>
                            <span className="text-sm capitalize">
                              {traffic.congestionLevel === 'low' ? 'Thông thoáng' : 
                               traffic.congestionLevel === 'medium' ? 'Trung bình' : 'Tắc nghẽn'}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Tốc độ trung bình</p>
                              <p className="font-bold text-lg">{traffic.avgSpeed} km/h</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Lượng xe</p>
                              <p className="font-bold text-lg">{traffic.vehicleCount.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Cập nhật</p>
                              <p className="font-bold text-lg">
                                {new Date(traffic.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Navigation className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <AlertTriangle className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="public" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Giao thông công cộng</CardTitle>
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Tìm tuyến..." 
                      value={searchRoute} 
                      onChange={(e) => setSearchRoute(e.target.value)}
                      className="w-48"
                    />
                    <Button variant="outline">
                      <Navigation className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {publicTransports.map((transport) => {
                    const Icon = getTransportIcon(transport.type);
                    
                    return (
                      <div key={transport.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <Icon className="w-6 h-6 mt-1 text-primary" />
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold">{transport.route}</h4>
                                {getStatusBadge(transport.status)}
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground">Vị trí hiện tại</p>
                                  <p className="font-medium">{transport.currentLocation}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Trạm tiếp theo</p>
                                  <p className="font-medium">{transport.nextStop}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Thời gian đến</p>
                                  <p className="font-medium text-green-600">{transport.etaMinutes} phút</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Tỷ lệ đầy</p>
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                                      <div 
                                        className={`h-full ${transport.occupancyRate > 80 ? 'bg-red-500' : transport.occupancyRate > 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                        style={{ width: `${transport.occupancyRate}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-sm font-medium">{transport.occupancyRate}%</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Clock className="w-4 h-4" />
                            </Button>
                            <Button size="sm">
                              Theo dõi
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="parking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Bãi đỗ xe thông minh</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {parkingLots.map((parking) => {
                    const occupancyRate = (parking.occupiedSpaces / parking.totalSpaces) * 100;
                    const availableSpaces = parking.totalSpaces - parking.occupiedSpaces;
                    
                    return (
                      <Card key={parking.id} className="transition-all duration-300 hover:shadow-medium">
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-lg">{parking.name}</CardTitle>
                              <p className="text-sm text-muted-foreground">{parking.location}</p>
                            </div>
                            {parking.isSmartParking && (
                              <Badge className="bg-blue-500 text-white">Smart</Badge>
                            )}
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span>Chỗ trống</span>
                              <span className="font-bold text-green-600">{availableSpaces}/{parking.totalSpaces}</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${occupancyRate > 90 ? 'bg-red-500' : occupancyRate > 70 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                style={{ width: `${occupancyRate}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          <div className="text-sm">
                            <p className="text-muted-foreground">Giá đỗ xe</p>
                            <p className="font-bold text-lg">{parking.hourlyRate.toLocaleString()} VNĐ/giờ</p>
                          </div>
                          
                          <div className="text-sm">
                            <p className="text-muted-foreground mb-1">Phương thức thanh toán</p>
                            <div className="flex flex-wrap gap-1">
                              {parking.paymentMethods.map((method, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {method}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 pt-2">
                            <Button size="sm" className="flex-1">
                              Đặt chỗ
                            </Button>
                            <Button size="sm" variant="outline">
                              <Navigation className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="routes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tối ưu hóa tuyến đường</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Route className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Hệ thống tối ưu tuyến đường AI</h3>
                  <p className="text-muted-foreground">
                    Tính năng tối ưu hóa tuyến đường bằng machine learning đang được phát triển
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Phân tích và dự báo giao thông</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Trung tâm phân tích giao thông</h3>
                  <p className="text-muted-foreground">
                    Dashboard phân tích xu hướng và dự báo giao thông bằng AI đang được phát triển
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}