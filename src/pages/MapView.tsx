import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  School, 
  Hospital, 
  Wind, 
  Car, 
  MapPin,
  Layers,
  Filter,
  Search,
  RotateCcw,
  Download,
  Share2,
  Box,
  Map,
  Package
} from 'lucide-react';
import { schools, hospitals, airQualityData, trafficData } from '@/data/mockData';
import MapboxMap from '@/components/map/MapboxMap';
import DigitalTwin3D from '@/components/map/DigitalTwin3D';

export default function MapView() {
  const [selectedLayer, setSelectedLayer] = useState('all');
  const [selectedPoint, setSelectedPoint] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  // Tính toán thống kê cho từng lớp dữ liệu
  const layerStats = {
    schools: {
      total: schools.length,
      active: schools.length,
      icon: School,
      color: 'bg-blue-500'
    },
    hospitals: {
      total: hospitals.length,
      active: hospitals.filter(h => h.status === 'active').length,
      icon: Hospital,
      color: 'bg-red-500'
    },
    airQuality: {
      total: airQualityData.length,
      active: airQualityData.length,
      icon: Wind,
      color: 'bg-yellow-500'
    },
    traffic: {
      total: trafficData.length,
      active: trafficData.length,
      icon: Car,
      color: 'bg-purple-500'
    }
  };

  const getAQIStatus = (aqi: number) => {
    if (aqi <= 50) return { text: 'Tốt', color: 'bg-green-500' };
    if (aqi <= 100) return { text: 'Trung bình', color: 'bg-yellow-500' };
    if (aqi <= 150) return { text: 'Không tốt', color: 'bg-orange-500' };
    return { text: 'Xấu', color: 'bg-red-500' };
  };

  const getCongestionColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Bản đồ GIS Hà Nội
            </h1>
            <p className="text-muted-foreground">
              Hiển thị và phân tích dữ liệu địa lý thành phố với công nghệ Digital Twin 3D
            </p>
          </div>
          
          <div className="flex gap-3">
            <div className="flex bg-muted rounded-lg p-1">
              <Button
                variant={viewMode === '2d' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('2d')}
                className="gap-2"
              >
                <Map className="w-4 h-4" />
                Bản đồ 2D
              </Button>
              <Button
                variant={viewMode === '3d' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('3d')}
                className="gap-2"
              >
                <Box className="w-4 h-4" />
                Digital Twin 3D
              </Button>
            </div>
            
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Bộ lọc
            </Button>
            <Button variant="outline" className="gap-2">
              <Search className="w-4 h-4" />
              Tìm kiếm
            </Button>
            <Button variant="outline" className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Reset view
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Xuất bản đồ
            </Button>
            <Button className="gap-2">
              <Share2 className="w-4 h-4" />
              Chia sẻ
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-3">
            <Card className="transition-all duration-300 hover:shadow-medium">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {viewMode === '2d' ? <Map className="w-5 h-5" /> : <Box className="w-5 h-5" />}
                    {viewMode === '2d' ? 'Bản đồ tương tác Hà Nội' : 'Digital Twin 3D - Hà Nội'}
                  </CardTitle>
                  <div className="flex gap-2">
                    <Badge variant="outline">Realtime</Badge>
                    <Badge variant="default">{viewMode === '3d' ? '3D' : 'HD'}</Badge>
                    {viewMode === '3d' && <Badge variant="secondary">Digital Twin</Badge>}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {viewMode === '2d' ? (
                  <MapboxMap selectedLayer={selectedLayer} onPointSelect={setSelectedPoint} />
                ) : (
                  <DigitalTwin3D />
                )}
              </CardContent>
            </Card>

            {/* Data Layers Control - Only show for 2D mode */}
            {viewMode === '2d' && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="w-5 h-5" />
                    Điều khiển lớp dữ liệu
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs value={selectedLayer} onValueChange={setSelectedLayer}>
                    <TabsList className="grid grid-cols-5 w-full">
                      <TabsTrigger value="all">Tất cả</TabsTrigger>
                      <TabsTrigger value="schools">Trường học</TabsTrigger>
                      <TabsTrigger value="hospitals">Bệnh viện</TabsTrigger>
                      <TabsTrigger value="air">Không khí</TabsTrigger>
                      <TabsTrigger value="traffic">Giao thông</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Digital Twin Info - Show for 3D mode */}
            {viewMode === '3d' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Box className="w-5 h-5" />
                    Công nghệ Digital Twin
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm space-y-2">
                    <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                      <span className="text-blue-700">Mô hình 3D realtime</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-green-700">IoT sensors active</span>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-purple-50 rounded">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                      <span className="text-purple-700">AI prediction enabled</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Click vào các tòa nhà và cảm biến để xem thông tin chi tiết
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* Layer Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Thống kê lớp dữ liệu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(layerStats).map(([key, stat]) => {
                  const Icon = stat.icon;
                  return (
                    <div key={key} className="flex items-center justify-between p-3 bg-accent/20 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium capitalize">{key === 'airQuality' ? 'Không khí' : key === 'schools' ? 'Trường học' : key === 'hospitals' ? 'Bệnh viện' : 'Giao thông'}</p>
                          <p className="text-sm text-muted-foreground">{stat.active}/{stat.total} hoạt động</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Selected Point Info */}
            <Card>
              <CardHeader>
                <CardTitle>Thông tin chi tiết</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedPoint ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      {selectedPoint.category === 'school' && <School className="w-4 h-4 text-blue-500" />}
                      {selectedPoint.category === 'hospital' && <Hospital className="w-4 h-4 text-red-500" />}
                      {selectedPoint.category === 'airQuality' && <Wind className="w-4 h-4 text-yellow-500" />}
                      {selectedPoint.category === 'traffic' && <Car className="w-4 h-4 text-purple-500" />}
                      <h4 className="font-semibold">{selectedPoint.name || selectedPoint.location || `Phường ${selectedPoint.ward}`}</h4>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <p><span className="text-muted-foreground">Khu vực:</span> {selectedPoint.district}</p>
                      
                      {selectedPoint.category === 'school' && (
                        <>
                          <p><span className="text-muted-foreground">Học sinh:</span> {selectedPoint.students?.toLocaleString()}</p>
                          <p><span className="text-muted-foreground">Điểm TB:</span> {selectedPoint.avgScore}</p>
                          <p><span className="text-muted-foreground">Loại:</span> {selectedPoint.type === 'public' ? 'Công lập' : 'Tư thục'}</p>
                        </>
                      )}
                      
                      {selectedPoint.category === 'hospital' && (
                        <>
                          <p><span className="text-muted-foreground">Giường bệnh:</span> {selectedPoint.beds?.toLocaleString()}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Trạng thái:</span>
                            <Badge variant={selectedPoint.status === 'active' ? 'default' : 'destructive'}>
                              {selectedPoint.status === 'active' ? 'Hoạt động' : selectedPoint.status === 'full' ? 'Đầy' : 'Bảo trì'}
                            </Badge>
                          </div>
                        </>
                      )}
                      
                      {selectedPoint.category === 'airQuality' && (
                        <>
                          <p><span className="text-muted-foreground">AQI:</span> {selectedPoint.aqi}</p>
                          <p><span className="text-muted-foreground">PM2.5:</span> {selectedPoint.pm25} μg/m³</p>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Chất lượng:</span>
                            <Badge className={getAQIStatus(selectedPoint.aqi).color + ' text-white'}>
                              {getAQIStatus(selectedPoint.aqi).text}
                            </Badge>
                          </div>
                        </>
                      )}
                      
                      {selectedPoint.category === 'traffic' && (
                        <>
                          <p><span className="text-muted-foreground">Lượng xe:</span> {selectedPoint.vehicleCount?.toLocaleString()}</p>
                          <p><span className="text-muted-foreground">Tốc độ TB:</span> {selectedPoint.avgSpeed} km/h</p>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Tắc nghẽn:</span>
                            <div className={`w-3 h-3 rounded-full ${getCongestionColor(selectedPoint.congestionLevel)}`}></div>
                            <span className="capitalize">{selectedPoint.congestionLevel === 'low' ? 'Thấp' : selectedPoint.congestionLevel === 'medium' ? 'Trung bình' : 'Cao'}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Chọn một điểm trên bản đồ để xem thông tin chi tiết
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Sample Data List */}
            <Card>
              <CardHeader>
                <CardTitle>Dữ liệu mẫu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 max-h-80 overflow-y-auto">
                {/* Schools */}
                <div>
                  <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <School className="w-4 h-4" />
                    Trường học
                  </h5>
                  {schools.slice(0, 3).map(school => (
                    <div key={school.id} className="p-2 bg-accent/10 rounded text-xs space-y-1">
                      <p className="font-medium">{school.name}</p>
                      <p className="text-muted-foreground">{school.district} - {school.students} học sinh</p>
                    </div>
                  ))}
                </div>

                {/* Hospitals */}
                <div>
                  <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <Hospital className="w-4 h-4" />
                    Bệnh viện
                  </h5>
                  {hospitals.slice(0, 2).map(hospital => (
                    <div key={hospital.id} className="p-2 bg-accent/10 rounded text-xs space-y-1">
                      <p className="font-medium">{hospital.name}</p>
                      <p className="text-muted-foreground">{hospital.district} - {hospital.beds} giường</p>
                    </div>
                  ))}
                </div>

                {/* Air Quality */}
                <div>
                  <h5 className="font-medium text-sm mb-2 flex items-center gap-2">
                    <Wind className="w-4 h-4" />
                    Chất lượng không khí
                  </h5>
                  {airQualityData.slice(0, 2).map(data => (
                    <div key={data.id} className="p-2 bg-accent/10 rounded text-xs space-y-1">
                      <p className="font-medium">Phường {data.ward}</p>
                      <p className="text-muted-foreground">AQI: {data.aqi} - PM2.5: {data.pm25}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}