import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, FileText, BarChart3, TrendingUp, Users, Building2, AlertTriangle } from 'lucide-react';
import { airQualityData, schools, hospitals } from '@/data/mockData';

interface WardReportData {
  ward: string;
  district: string;
  airQuality: {
    current: number;
    status: string;
    trend: 'up' | 'down' | 'stable';
  };
  education: {
    schools: number;
    students: number;
    avgScore: number;
  };
  health: {
    hospitals: number;
    beds: number;
    availability: number;
  };
  population: number;
  area: number;
}

const mockWardData: WardReportData[] = [
  {
    ward: "Tràng Tiền",
    district: "Hoàn Kiếm",
    airQuality: { current: 108, status: "Không tốt", trend: "up" },
    education: { schools: 1, students: 1180, avgScore: 8.0 },
    health: { hospitals: 2, beds: 2000, availability: 85 },
    population: 8500,
    area: 1.2
  },
  {
    ward: "Hàng Trống", 
    district: "Hoàn Kiếm",
    airQuality: { current: 102, status: "Trung bình", trend: "stable" },
    education: { schools: 1, students: 1250, avgScore: 7.8 },
    health: { hospitals: 1, beds: 800, availability: 92 },
    population: 7200,
    area: 0.8
  },
  {
    ward: "Hàng Bồ",
    district: "Hoàn Kiếm", 
    airQuality: { current: 92, status: "Trung bình", trend: "down" },
    education: { schools: 0, students: 0, avgScore: 0 },
    health: { hospitals: 0, beds: 0, availability: 0 },
    population: 6800,
    area: 0.9
  }
];

const districts = ["Tất cả", "Hoàn Kiếm", "Ba Đình", "Hai Bă Trưng", "Đống Đa", "Cầu Giấy", "Thanh Xuân"];

export default function ReportByWard() {
  const [selectedDistrict, setSelectedDistrict] = useState("Tất cả");
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');

  const filteredData = selectedDistrict === "Tất cả" 
    ? mockWardData 
    : mockWardData.filter(ward => ward.district === selectedDistrict);

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return "text-green-600";
    if (aqi <= 100) return "text-yellow-600";
    if (aqi <= 150) return "text-orange-600";
    return "text-red-600";
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return "↗️";
    if (trend === 'down') return "↘️";
    return "→";
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-4">
          <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Chọn quận/huyện" />
            </SelectTrigger>
            <SelectContent>
              {districts.map(district => (
                <SelectItem key={district} value={district}>{district}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex gap-2">
          <Button 
            variant={viewMode === 'overview' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('overview')}
          >
            Tổng quan
          </Button>
          <Button 
            variant={viewMode === 'detailed' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('detailed')}
          >
            Chi tiết
          </Button>
        </div>
      </div>

      {/* Reports by Ward */}
      <div className="grid gap-6">
        {filteredData.map((wardData) => (
          <Card key={`${wardData.district}-${wardData.ward}`} className="transition-all duration-300 hover:shadow-medium">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <CardTitle className="text-lg">Phường {wardData.ward}</CardTitle>
                    <p className="text-sm text-muted-foreground">Quận {wardData.district}</p>
                  </div>
                </div>
                <Badge variant="outline">
                  Dân số: {wardData.population.toLocaleString()}
                </Badge>
              </div>
            </CardHeader>

            <CardContent>
              <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="text" className="gap-2">
                    <FileText className="w-4 h-4" />
                    Báo cáo văn bản
                  </TabsTrigger>
                  <TabsTrigger value="numbers" className="gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Số liệu thống kê
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="space-y-4">
                  {/* Text Report Format */}
                  <div className="prose prose-sm max-w-none">
                    <h4 className="font-semibold text-foreground mb-3">Báo cáo tình hình phường {wardData.ward}</h4>
                    
                    <div className="space-y-3 text-sm">
                      <p className="leading-relaxed">
                        <strong>Chất lượng môi trường:</strong> Chỉ số AQI hiện tại là {wardData.airQuality.current}, 
                        ở mức <span className={getAQIColor(wardData.airQuality.current)}>{wardData.airQuality.status}</span>. 
                        Xu hướng trong 24h qua cho thấy chất lượng không khí {getTrendIcon(wardData.airQuality.trend)} 
                        {wardData.airQuality.trend === 'up' ? 'đang xấu đi' : 
                         wardData.airQuality.trend === 'down' ? 'đang cải thiện' : 'ổn định'}.
                      </p>
                      
                      <p className="leading-relaxed">
                        <strong>Giáo dục:</strong> Khu vực có {wardData.education.schools} trường học với tổng số 
                        {wardData.education.students.toLocaleString()} học sinh. 
                        {wardData.education.avgScore > 0 && 
                          ` Điểm trung bình các trường đạt ${wardData.education.avgScore}/10.`
                        }
                        {wardData.education.schools === 0 && " Hiện tại chưa có cơ sở giáo dục nào."}
                      </p>
                      
                      <p className="leading-relaxed">
                        <strong>Y tế:</strong> Phường có {wardData.health.hospitals} cơ sở y tế với 
                        {wardData.health.beds.toLocaleString()} giường bệnh. 
                        {wardData.health.availability > 0 && 
                          ` Tỷ lệ sử dụng giường là ${wardData.health.availability}%.`
                        }
                        {wardData.health.hospitals === 0 && " Cần tăng cường cơ sở y tế tại khu vực này."}
                      </p>
                      
                      <p className="leading-relaxed">
                        <strong>Mật độ dân số:</strong> Với diện tích {wardData.area} km², mật độ dân số đạt 
                        {Math.round(wardData.population / wardData.area).toLocaleString()} người/km², 
                        {wardData.population / wardData.area > 7000 ? 
                          " cho thấy mật độ khá cao cần quản lý tốt hạ tầng." : 
                          " mật độ hợp lý."
                        }
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="numbers" className="space-y-4">
                  {/* Numerical Data Format */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Environment Stats */}
                    <div className="space-y-3">
                      <h5 className="font-medium flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        Môi trường
                      </h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>AQI hiện tại:</span>
                          <span className={`font-medium ${getAQIColor(wardData.airQuality.current)}`}>
                            {wardData.airQuality.current}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Trạng thái:</span>
                          <span className="font-medium">{wardData.airQuality.status}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Xu hướng 24h:</span>
                          <span className="font-medium">{getTrendIcon(wardData.airQuality.trend)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Education Stats */}
                    <div className="space-y-3">
                      <h5 className="font-medium flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Giáo dục
                      </h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Số trường:</span>
                          <span className="font-medium">{wardData.education.schools}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tổng học sinh:</span>
                          <span className="font-medium">{wardData.education.students.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Điểm TB:</span>
                          <span className="font-medium">
                            {wardData.education.avgScore > 0 ? wardData.education.avgScore : 'N/A'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Health Stats */}
                    <div className="space-y-3">
                      <h5 className="font-medium flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        Y tế
                      </h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Số bệnh viện:</span>
                          <span className="font-medium">{wardData.health.hospitals}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tổng giường:</span>
                          <span className="font-medium">{wardData.health.beds.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Tỷ lệ sử dụng:</span>
                          <span className="font-medium">
                            {wardData.health.availability > 0 ? `${wardData.health.availability}%` : 'N/A'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Metrics */}
                  <div className="pt-4 border-t">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="text-center p-3 bg-accent/20 rounded-lg">
                        <p className="text-muted-foreground">Dân số</p>
                        <p className="text-lg font-semibold">{wardData.population.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-accent/20 rounded-lg">
                        <p className="text-muted-foreground">Diện tích</p>
                        <p className="text-lg font-semibold">{wardData.area} km²</p>
                      </div>
                      <div className="text-center p-3 bg-accent/20 rounded-lg">
                        <p className="text-muted-foreground">Mật độ</p>
                        <p className="text-lg font-semibold">{Math.round(wardData.population / wardData.area).toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">người/km²</p>
                      </div>
                      <div className="text-center p-3 bg-accent/20 rounded-lg">
                        <p className="text-muted-foreground">Xếp hạng</p>
                        <p className="text-lg font-semibold">
                          {wardData.airQuality.current <= 50 ? '🥇' : 
                           wardData.airQuality.current <= 100 ? '🥈' : '🥉'}
                        </p>
                        <p className="text-xs text-muted-foreground">chất lượng KK</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredData.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Không có dữ liệu</h3>
            <p className="text-muted-foreground">
              Chưa có báo cáo cho khu vực được chọn
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}