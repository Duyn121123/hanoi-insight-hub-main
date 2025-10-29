import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, TrendingDown, Users, MapPin, Calendar } from "lucide-react";

const trendData = [
  { month: "T1", technology: 120, healthcare: 85, education: 65, manufacturing: 45, finance: 78 },
  { month: "T2", technology: 135, healthcare: 88, education: 70, manufacturing: 42, finance: 82 },
  { month: "T3", technology: 145, healthcare: 92, education: 75, manufacturing: 40, finance: 86 },
  { month: "T4", technology: 160, healthcare: 95, education: 78, manufacturing: 38, finance: 89 },
  { month: "T5", technology: 175, healthcare: 98, education: 82, manufacturing: 35, finance: 93 },
  { month: "T6", technology: 190, healthcare: 102, education: 85, manufacturing: 32, finance: 96 }
];

const districtData = [
  { district: "Phường Hàng Bạc", demand: 2450, growth: 15.2 },
  { district: "Phường Điện Biên", demand: 2100, growth: 12.8 },
  { district: "Phường Cát Linh", demand: 1890, growth: 18.5 },
  { district: "Phường Bách Khoa", demand: 1750, growth: 8.3 },
  { district: "Phường Dịch Vọng", demand: 2280, growth: 22.7 },
  { district: "Phường Khương Trung", demand: 1650, growth: 10.7 },
  { district: "Phường Đại Kim", demand: 980, growth: 14.2 },
  { district: "Phường Thượng Thanh", demand: 850, growth: 16.8 }
];

const skillTrends = [
  { skill: "AI/Học máy", demand: 95, color: "#8884d8" },
  { skill: "Phân tích dữ liệu", demand: 88, color: "#82ca9d" },
  { skill: "Điện toán đám mây", demand: 82, color: "#ffc658" },
  { skill: "Marketing số", demand: 76, color: "#ff7c7c" },
  { skill: "An ninh mạng", demand: 85, color: "#8dd1e1" },
  { skill: "Thương mại điện tử", demand: 73, color: "#d084d0" }
];

export function HRTrendAnalysis() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Industry Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Xu hướng việc làm theo ngành nghề
            </CardTitle>
            <CardDescription>Nhu cầu tuyển dụng theo từng lĩnh vực tại Hà Nội</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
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
                <Line type="monotone" dataKey="technology" stroke="#8884d8" strokeWidth={2} name="Công nghệ" />
                <Line type="monotone" dataKey="healthcare" stroke="#82ca9d" strokeWidth={2} name="Y tế" />
                <Line type="monotone" dataKey="education" stroke="#ffc658" strokeWidth={2} name="Giáo dục" />
                <Line type="monotone" dataKey="manufacturing" stroke="#ff7c7c" strokeWidth={2} name="Sản xuất" />
                <Line type="monotone" dataKey="finance" stroke="#8dd1e1" strokeWidth={2} name="Tài chính" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* District Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Phân tích theo phường/xã
            </CardTitle>
            <CardDescription>Cơ hội việc làm tại các phường/xã trong nội thành Hà Nội</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="district" className="text-sm" angle={-45} textAnchor="end" height={80} />
                <YAxis className="text-sm" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--background))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }} 
                />
                <Bar dataKey="demand" fill="hsl(var(--primary))" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Skills in Demand */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            Kỹ năng được săn đón nhất
          </CardTitle>
          <CardDescription>Những kỹ năng có nhu cầu cao nhất trên thị trường lao động Hà Nội</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {skillTrends.map((skill, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                    <span className="font-medium">{skill.skill}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 w-24 h-2 bg-muted rounded-full">
                      <div 
                        className="h-full rounded-full"
                        style={{ 
                          width: `${skill.demand}%`,
                          backgroundColor: skill.color
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium">{skill.demand}%</span>
                  </div>
                </div>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={skillTrends}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="demand"
                  label={({ skill, demand }) => `${skill}: ${demand}%`}
                >
                  {skillTrends.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Trend Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-green-200 bg-green-50/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <Badge variant="secondary" className="bg-green-100 text-green-800">Tăng trưởng</Badge>
            </div>
            <h4 className="font-semibold mt-2">Ngành Công nghệ</h4>
            <p className="text-sm text-muted-foreground">Dự báo tăng 25% việc làm</p>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">Theo mùa</Badge>
            </div>
            <h4 className="font-semibold mt-2">Du lịch & Khách sạn</h4>
            <p className="text-sm text-muted-foreground">Tuyển dụng cao vào Q2-Q3</p>
          </CardContent>
        </Card>

        <Card className="border-orange-200 bg-orange-50/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-orange-600" />
              <Badge variant="secondary" className="bg-orange-100 text-orange-800">Giảm</Badge>
            </div>
            <h4 className="font-semibold mt-2">Sản xuất truyền thống</h4>
            <p className="text-sm text-muted-foreground">Giảm 15% nhu cầu tuyển dụng</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}