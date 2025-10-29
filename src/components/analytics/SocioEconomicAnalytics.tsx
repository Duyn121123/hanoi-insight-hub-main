import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  DollarSign,
  GraduationCap,
  Heart,
  Home,
  Shield,
  Factory,
  Building,
  Briefcase,
  PieChart,
  BarChart3,
  LineChart as LineChartIcon,
  Download,
  Calendar,
  MapPin,
  Target,
  Award,
  AlertCircle,
  CheckCircle2,
  ArrowUpDown
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell, 
  ComposedChart,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useToast } from '@/hooks/use-toast';

interface EconomicIndicator {
  name: string;
  value: number;
  unit: string;
  change: number;
  target: number;
  category: 'economic' | 'social' | 'infrastructure';
  icon: any;
  trend: 'up' | 'down' | 'stable';
}

interface WardData {
  ward: string;
  population: number;
  gdpPerCapita: number;
  unemploymentRate: number;
  educationIndex: number;
  healthcareIndex: number;
  housingIndex: number;
}

interface TimeSeriesData {
  period: string;
  gdp: number;
  income: number;
  unemployment: number;
  cpi: number;
  population: number;
}

const economicIndicators: EconomicIndicator[] = [
  {
    name: 'GDP per capita',
    value: 4250,
    unit: 'USD',
    change: 6.8,
    target: 4500,
    category: 'economic',
    icon: DollarSign,
    trend: 'up'
  },
  {
    name: 'Tỷ lệ thất nghiệp',
    value: 2.8,
    unit: '%',
    change: -0.5,
    target: 2.5,
    category: 'economic',
    icon: Briefcase,
    trend: 'down'
  },
  {
    name: 'Chỉ số giá tiêu dùng',
    value: 3.2,
    unit: '%',
    change: 0.3,
    target: 3.0,
    category: 'economic',
    icon: TrendingUp,
    trend: 'up'
  },
  {
    name: 'Dân số thành phố',
    value: 8.2,
    unit: 'triệu',
    change: 1.2,
    target: 8.5,
    category: 'social',
    icon: Users,
    trend: 'up'
  },
  {
    name: 'Chỉ số giáo dục',
    value: 85.6,
    unit: '/100',
    change: 2.1,
    target: 90,
    category: 'social',
    icon: GraduationCap,
    trend: 'up'
  },
  {
    name: 'Chỉ số y tế',
    value: 78.4,
    unit: '/100',
    change: 1.8,
    target: 85,
    category: 'social',
    icon: Heart,
    trend: 'up'
  },
  {
    name: 'Chỉ số nhà ở',
    value: 72.3,
    unit: '/100',
    change: 0.9,
    target: 80,
    category: 'social',
    icon: Home,
    trend: 'up'
  },
  {
    name: 'An sinh xã hội',
    value: 88.7,
    unit: '/100',
    change: 1.5,
    target: 92,
    category: 'social',
    icon: Shield,
    trend: 'up'
  },
  {
    name: 'Chỉ số công nghiệp',
    value: 145.2,
    unit: 'index',
    change: 4.2,
    target: 150,
    category: 'economic',
    icon: Factory,
    trend: 'up'
  },
  {
    name: 'Đầu tư hạ tầng',
    value: 12.8,
    unit: 'tỷ USD',
    change: 8.5,
    target: 15,
    category: 'infrastructure',
    icon: Building,
    trend: 'up'
  }
];

const wardData: WardData[] = [
  {
    ward: 'Phường Hoàn Kiếm',
    population: 189000,
    gdpPerCapita: 8500,
    unemploymentRate: 1.2,
    educationIndex: 92,
    healthcareIndex: 89,
    housingIndex: 65
  },
  {
    ward: 'Phường Ba Đình',
    population: 221000,
    gdpPerCapita: 7800,
    unemploymentRate: 1.8,
    educationIndex: 90,
    healthcareIndex: 87,
    housingIndex: 72
  },
  {
    ward: 'Phường Cầu Giấy',
    population: 312000,
    gdpPerCapita: 6200,
    unemploymentRate: 2.1,
    educationIndex: 88,
    healthcareIndex: 82,
    housingIndex: 78
  },
  {
    ward: 'Phường Đống Đa',
    population: 367000,
    gdpPerCapita: 5800,
    unemploymentRate: 2.5,
    educationIndex: 85,
    healthcareIndex: 79,
    housingIndex: 74
  },
  {
    ward: 'Phường Hai Bà Trưng',
    population: 298000,
    gdpPerCapita: 5200,
    unemploymentRate: 2.8,
    educationIndex: 83,
    healthcareIndex: 76,
    housingIndex: 71
  },
  {
    ward: 'Phường Thanh Xuân',
    population: 334000,
    gdpPerCapita: 4900,
    unemploymentRate: 3.2,
    educationIndex: 81,
    healthcareIndex: 74,
    housingIndex: 69
  }
];

const timeSeriesData: TimeSeriesData[] = [
  {
    period: 'Q1 2023',
    gdp: 4180,
    income: 15200,
    unemployment: 3.5,
    cpi: 2.8,
    population: 8.0
  },
  {
    period: 'Q2 2023',
    gdp: 4200,
    income: 15400,
    unemployment: 3.2,
    cpi: 3.0,
    population: 8.05
  },
  {
    period: 'Q3 2023',
    gdp: 4220,
    income: 15600,
    unemployment: 3.0,
    cpi: 3.1,
    population: 8.1
  },
  {
    period: 'Q4 2023',
    gdp: 4240,
    income: 15800,
    unemployment: 2.9,
    cpi: 3.2,
    population: 8.15
  },
  {
    period: 'Q1 2024',
    gdp: 4250,
    income: 16000,
    unemployment: 2.8,
    cpi: 3.2,
    population: 8.2
  }
];

const sectorData = [
  { name: 'Dịch vụ', value: 45.8, change: 2.1 },
  { name: 'Công nghiệp', value: 32.4, change: 1.8 },
  { name: 'Xây dựng', value: 12.3, change: 0.9 },
  { name: 'Nông nghiệp', value: 6.2, change: -0.3 },
  { name: 'Khác', value: 3.3, change: 0.1 }
];

const socialWelfareData = [
  { category: 'Giáo dục', budget: 2.8, utilization: 92, beneficiaries: 1200000 },
  { category: 'Y tế', budget: 2.2, utilization: 88, beneficiaries: 8200000 },
  { category: 'Nhà ở xã hội', budget: 1.5, utilization: 76, beneficiaries: 250000 },
  { category: 'Hỗ trợ việc làm', budget: 0.8, utilization: 84, beneficiaries: 180000 },
  { category: 'Bảo trợ xã hội', budget: 0.7, utilization: 95, beneficiaries: 95000 }
];

const COLORS = ['#3b82f6', '#ef4444', '#22c55e', '#f97316', '#8b5cf6', '#06b6d4'];

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'economic': return 'bg-blue-500';
    case 'social': return 'bg-green-500';
    case 'infrastructure': return 'bg-purple-500';
    default: return 'bg-gray-500';
  }
};

const getTrendIcon = (trend: string, change: number) => {
  if (trend === 'up' && change > 0) return <TrendingUp className="w-4 h-4 text-green-600" />;
  if (trend === 'down' && change < 0) return <TrendingDown className="w-4 h-4 text-red-600" />;
  return <ArrowUpDown className="w-4 h-4 text-gray-600" />;
};

export default function SocioEconomicAnalytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('quarterly');
  const [selectedWard, setSelectedWard] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toast } = useToast();

  const filteredIndicators = selectedCategory === 'all' 
    ? economicIndicators 
    : economicIndicators.filter(indicator => indicator.category === selectedCategory);

  const generateReport = () => {
    toast({
      title: "Báo cáo được tạo thành công",
      description: `Báo cáo kinh tế-xã hội ${selectedTimeframe} đã được xuất file PDF`,
    });
  };

  const scheduleReport = () => {
    toast({
      title: "Lập lịch báo cáo thành công",
      description: "Báo cáo sẽ được tự động gửi hàng tuần",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Phân tích kinh tế - xã hội</h3>
          <p className="text-muted-foreground">
            Báo cáo và thống kê toàn diện về tình hình kinh tế xã hội thành phố
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Hàng tháng</SelectItem>
              <SelectItem value="quarterly">Hàng quý</SelectItem>
              <SelectItem value="yearly">Hàng năm</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" onClick={scheduleReport}>
            <Calendar className="w-4 h-4 mr-2" />
            Lập lịch
          </Button>
          
          <Button onClick={generateReport}>
            <Download className="w-4 h-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="flex gap-4">
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Chọn danh mục" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả danh mục</SelectItem>
            <SelectItem value="economic">Kinh tế</SelectItem>
            <SelectItem value="social">Xã hội</SelectItem>
            <SelectItem value="infrastructure">Hạ tầng</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedWard} onValueChange={setSelectedWard}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Chọn xã/phường" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toàn thành phố</SelectItem>
            {wardData.map((ward) => (
              <SelectItem key={ward.ward} value={ward.ward}>
                {ward.ward}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Key Indicators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredIndicators.map((indicator, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <indicator.icon className="w-5 h-5 text-primary" />
                <div className="flex items-center text-xs">
                  {getTrendIcon(indicator.trend, indicator.change)}
                  <span className={`ml-1 ${
                    indicator.change > 0 ? 'text-green-600' : 
                    indicator.change < 0 ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {indicator.change > 0 ? '+' : ''}{indicator.change}%
                  </span>
                </div>
              </div>
              
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">{indicator.name}</p>
                <p className="text-lg font-bold">
                  {indicator.value.toLocaleString()} {indicator.unit}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Mục tiêu: {indicator.target.toLocaleString()}
                  </span>
                  <Badge 
                    variant={indicator.value >= indicator.target ? "success" : "warning"}
                    className="text-xs"
                  >
                    {Math.round((indicator.value / indicator.target) * 100)}%
                  </Badge>
                </div>
                <Progress 
                  value={(indicator.value / indicator.target) * 100} 
                  className="h-1.5 mt-2"
                />
              </div>
              
              {/* Category indicator */}
              <div className={`absolute top-0 right-0 w-3 h-3 ${getCategoryColor(indicator.category)} rounded-bl-lg`}></div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="trends">Xu hướng</TabsTrigger>
          <TabsTrigger value="wards">Theo xã/phường</TabsTrigger>
          <TabsTrigger value="sectors">Theo ngành</TabsTrigger>
          <TabsTrigger value="welfare">An sinh XH</TabsTrigger>
          <TabsTrigger value="forecast">Dự báo</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* GDP and Income Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChartIcon className="w-5 h-5" />
                  Xu hướng kinh tế chính
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="gdp" fill="#3b82f6" name="GDP per capita (USD)" />
                    <Line yAxisId="right" type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} name="Thu nhập TB (USD)" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Unemployment and CPI */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Chỉ số thị trường lao động
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="unemployment" fill="#ef4444" name="Tỷ lệ thất nghiệp (%)" />
                    <Line yAxisId="right" type="monotone" dataKey="cpi" stroke="#f97316" strokeWidth={2} name="CPI (%)" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="wards" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                So sánh các xã/phường
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wardData.map((ward, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-lg">{ward.ward}</h4>
                      <Badge variant="outline">
                        {ward.population.toLocaleString()} dân
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">GDP/người</p>
                        <p className="font-bold">{ward.gdpPerCapita.toLocaleString()} USD</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Thất nghiệp</p>
                        <p className="font-bold">{ward.unemploymentRate}%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Giáo dục</p>
                        <p className="font-bold">{ward.educationIndex}/100</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Y tế</p>
                        <p className="font-bold">{ward.healthcareIndex}/100</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Nhà ở</p>
                        <p className="font-bold">{ward.housingIndex}/100</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Chỉ số phát triển tổng hợp</span>
                        <span>{Math.round((ward.educationIndex + ward.healthcareIndex + ward.housingIndex) / 3)}/100</span>
                      </div>
                      <Progress value={(ward.educationIndex + ward.healthcareIndex + ward.housingIndex) / 3} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sectors" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5" />
                  Cơ cấu kinh tế theo ngành
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={sectorData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label={(entry) => `${entry.name}: ${entry.value}%`}
                    >
                      {sectorData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tăng trưởng theo ngành</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sectorData.map((sector, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <span className="font-medium">{sector.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{sector.value}%</div>
                        <div className={`text-sm flex items-center gap-1 ${
                          sector.change > 0 ? 'text-green-600' : 
                          sector.change < 0 ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {getTrendIcon(sector.change > 0 ? 'up' : 'down', sector.change)}
                          {sector.change > 0 ? '+' : ''}{sector.change}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="welfare" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Tình hình an sinh xã hội
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {socialWelfareData.map((welfare, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{welfare.category}</h4>
                      <Badge variant={welfare.utilization >= 90 ? "success" : welfare.utilization >= 75 ? "warning" : "destructive"}>
                        {welfare.utilization}% sử dụng
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                      <div>
                        <p className="text-muted-foreground">Ngân sách</p>
                        <p className="font-bold">{welfare.budget} tỷ USD</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Người thụ hưởng</p>
                        <p className="font-bold">{welfare.beneficiaries.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Hiệu quả</p>
                        <p className="font-bold">{welfare.utilization}%</p>
                      </div>
                    </div>
                    
                    <Progress value={welfare.utilization} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecast" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Dự báo kinh tế 2024-2025
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="font-semibold text-green-800">Kịch bản tích cực</span>
                    </div>
                    <ul className="text-sm text-green-700 space-y-1">
                      <li>• GDP tăng trưởng 7.2%</li>
                      <li>• Thu nhập per capita đạt 4,800 USD</li>
                      <li>• Tỷ lệ thất nghiệp giảm về 2.2%</li>
                    </ul>
                  </div>
                  
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-yellow-600" />
                      <span className="font-semibold text-yellow-800">Kịch bản cơ sở</span>
                    </div>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• GDP tăng trưởng 6.5%</li>
                      <li>• Thu nhập per capita đạt 4,600 USD</li>
                      <li>• Tỷ lệ thất nghiệp duy trì 2.5%</li>
                    </ul>
                  </div>
                  
                  <div className="p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <span className="font-semibold text-red-800">Kịch bản tiêu cực</span>
                    </div>
                    <ul className="text-sm text-red-700 space-y-1">
                      <li>• GDP tăng trưởng 5.8%</li>
                      <li>• Thu nhập per capita đạt 4,400 USD</li>
                      <li>• Tỷ lệ thất nghiệp tăng lên 3.2%</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Khuyến nghị chính sách
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
                    <h5 className="font-semibold text-blue-800 mb-1">Ưu tiên cao</h5>
                    <p className="text-sm text-blue-700">Đầu tư mạnh vào giáo dục và đào tạo nghề để nâng cao chất lượng nhân lực</p>
                  </div>
                  
                  <div className="p-3 border-l-4 border-green-500 bg-green-50">
                    <h5 className="font-semibold text-green-800 mb-1">Ưu tiên cao</h5>
                    <p className="text-sm text-green-700">Phát triển hạ tầng số và công nghệ để hỗ trợ chuyển đổi kinh tế</p>
                  </div>
                  
                  <div className="p-3 border-l-4 border-orange-500 bg-orange-50">
                    <h5 className="font-semibold text-orange-800 mb-1">Ưu tiên trung bình</h5>
                    <p className="text-sm text-orange-700">Cải thiện chương trình an sinh xã hội và nhà ở xã hội</p>
                  </div>
                  
                  <div className="p-3 border-l-4 border-purple-500 bg-purple-50">
                    <h5 className="font-semibold text-purple-800 mb-1">Dài hạn</h5>
                    <p className="text-sm text-purple-700">Phát triển bền vững và kinh tế xanh để đảm bảo tăng trưởng lâu dài</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}