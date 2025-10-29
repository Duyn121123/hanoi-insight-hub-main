import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Bar, Line } from "recharts";
import { Calendar, MapPin, TrendingUp, Download, Filter } from "lucide-react";
import { useState } from "react";

const forecastData = [
  { month: "T7/2024", current: 8947, predicted: 9200, healthcare: 1200, tech: 3500, education: 800, finance: 1400, manufacturing: 1047 },
  { month: "T8/2024", current: 9200, predicted: 9800, healthcare: 1350, tech: 3800, education: 850, finance: 1500, manufacturing: 1100 },
  { month: "T9/2024", current: 9800, predicted: 10500, healthcare: 1400, tech: 4200, education: 900, finance: 1600, manufacturing: 1200 },
  { month: "T10/2024", current: 10500, predicted: 11200, healthcare: 1500, tech: 4500, education: 950, finance: 1700, manufacturing: 1350 },
  { month: "T11/2024", current: 11200, predicted: 11800, healthcare: 1600, tech: 4800, education: 1000, finance: 1800, manufacturing: 1400 },
  { month: "T12/2024", current: 11800, predicted: 12500, healthcare: 1700, tech: 5200, education: 1050, finance: 1900, manufacturing: 1650 }
];

const districtForecast = [
  { district: "Phường Hàng Bạc", current: 3200, forecast: 3850, confidence: 92 },
  { district: "Phường Điện Biên", current: 2800, forecast: 3200, confidence: 88 },
  { district: "Phường Dịch Vọng", current: 2950, forecast: 3600, confidence: 90 },
  { district: "Phường Cát Linh", current: 2580, forecast: 3020, confidence: 85 },
  { district: "Phường Bách Khoa", current: 2200, forecast: 2650, confidence: 82 },
  { district: "Phường Khương Trung", current: 1950, forecast: 2350, confidence: 78 },
  { district: "Phường Đại Kim", current: 1520, forecast: 1820, confidence: 75 },
  { district: "Phường Thượng Thanh", current: 1320, forecast: 1580, confidence: 80 }
];

const emergingJobs = [
  { title: "Chuyên gia AI Prompt", growth: "+180%", demand: "Rất cao", sector: "Công nghệ" },
  { title: "Tư vấn phát triển bền vững", growth: "+95%", demand: "Cao", sector: "Môi trường" },
  { title: "Điều phối viên làm việc từ xa", growth: "+75%", demand: "Cao", sector: "Quản lý" },
  { title: "Chuyên gia bảo mật dữ liệu", growth: "+60%", demand: "Trung bình", sector: "Pháp lý/Công nghệ" },
  { title: "Huấn luyện viên sức khỏe số", growth: "+55%", demand: "Trung bình", sector: "Y tế" },
  { title: "Chuyên gia thương mại điện tử", growth: "+68%", demand: "Cao", sector: "Thương mại" }
];

export function JobDemandForecasting() {
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [selectedSector, setSelectedSector] = useState("all");

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            Bộ lọc dự báo
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Phường/Xã</label>
              <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn phường/xã" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả phường/xã</SelectItem>
                  <SelectItem value="hb">Phường Hàng Bạc</SelectItem>
                  <SelectItem value="db">Phường Điện Biên</SelectItem>
                  <SelectItem value="dv">Phường Dịch Vọng</SelectItem>
                  <SelectItem value="cl">Phường Cát Linh</SelectItem>
                  <SelectItem value="bk">Phường Bách Khoa</SelectItem>
                  <SelectItem value="kt">Phường Khương Trung</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Ngành nghề</label>
              <Select value={selectedSector} onValueChange={setSelectedSector}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn ngành nghề" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả ngành nghề</SelectItem>
                  <SelectItem value="tech">Công nghệ</SelectItem>
                  <SelectItem value="healthcare">Y tế</SelectItem>
                  <SelectItem value="education">Giáo dục</SelectItem>
                  <SelectItem value="finance">Tài chính</SelectItem>
                  <SelectItem value="manufacturing">Sản xuất</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Xuất báo cáo dự báo
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overall Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Dự báo nhu cầu việc làm 6 tháng tới
          </CardTitle>
          <CardDescription>Dự đoán xu hướng thị trường lao động tại Hà Nội dựa trên AI</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" className="text-sm" />
              <YAxis className="text-sm" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--background))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="predicted" 
                fill="hsl(var(--primary))" 
                fillOpacity={0.2}
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                name="Dự báo nhu cầu"
              />
              <Bar dataKey="current" fill="hsl(var(--primary))" fillOpacity={0.6} name="Nhu cầu hiện tại" />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sector Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Dự báo theo ngành nghề</CardTitle>
            <CardDescription>Tăng trưởng việc làm dự kiến theo từng lĩnh vực</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" className="text-sm" />
                <YAxis className="text-sm" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }} 
                />
                <Area type="monotone" dataKey="tech" stackId="1" stroke="#8884d8" fill="#8884d8" name="Công nghệ" />
                <Area type="monotone" dataKey="healthcare" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Y tế" />
                <Area type="monotone" dataKey="finance" stackId="1" stroke="#ffc658" fill="#ffc658" name="Tài chính" />
                <Area type="monotone" dataKey="education" stackId="1" stroke="#ff7c7c" fill="#ff7c7c" name="Giáo dục" />
                <Area type="monotone" dataKey="manufacturing" stackId="1" stroke="#8dd1e1" fill="#8dd1e1" name="Sản xuất" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* District Forecast */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Dự báo theo phường/xã
            </CardTitle>
            <CardDescription>Dự đoán nhu cầu việc làm tại các phường/xã</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {districtForecast.map((district, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{district.district}</h4>
                    <p className="text-sm text-muted-foreground">
                      Hiện tại: {district.current.toLocaleString()} → Dự báo: {district.forecast.toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant="secondary" 
                      className={district.confidence >= 90 ? "bg-green-100 text-green-800" : 
                                district.confidence >= 80 ? "bg-yellow-100 text-yellow-800" : 
                                "bg-red-100 text-red-800"}
                    >
                      {district.confidence}% độ tin cậy
                    </Badge>
                    <p className="text-sm font-medium text-primary mt-1">
                      +{Math.round(((district.forecast - district.current) / district.current) * 100)}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Emerging Job Roles */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Nghề nghiệp mới nổi
          </CardTitle>
          <CardDescription>Các vị trí việc làm mới và phát triển nhanh tại Hà Nội</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {emergingJobs.map((job, index) => (
              <Card key={index} className="border border-primary/20">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm">{job.title}</h4>
                    <Badge variant="outline" className="text-xs">{job.sector}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tăng trưởng:</span>
                      <span className="font-medium text-green-600">{job.growth}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Nhu cầu:</span>
                      <Badge 
                        variant="secondary"
                        className={
                          job.demand === "Rất cao" ? "bg-red-100 text-red-800" :
                          job.demand === "Cao" ? "bg-orange-100 text-orange-800" :
                          "bg-blue-100 text-blue-800"
                        }
                      >
                        {job.demand}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}