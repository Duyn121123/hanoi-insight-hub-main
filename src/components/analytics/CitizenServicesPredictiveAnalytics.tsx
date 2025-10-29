import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  Brain, 
  TrendingUp, 
  Users,
  Calendar,
  Clock,
  Target,
  BarChart3,
  Zap,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  FileText,
  UserCheck,
  Timer,
  TrendingDown,
  Activity
} from 'lucide-react';

// Dữ liệu dự báo lượng hồ sơ theo giờ
const applicationVolumePrediction = [
  { hour: '6:00', predicted: 12, actual: 8, staffOptimal: 2, staffCurrent: 3 },
  { hour: '7:00', predicted: 28, actual: 25, staffOptimal: 3, staffCurrent: 3 },
  { hour: '8:00', predicted: 85, actual: 89, staffOptimal: 8, staffCurrent: 6 },
  { hour: '9:00', predicted: 156, actual: 162, staffOptimal: 12, staffCurrent: 10 },
  { hour: '10:00', predicted: 234, actual: 218, staffOptimal: 18, staffCurrent: 15 },
  { hour: '11:00', predicted: 187, actual: 195, staffOptimal: 15, staffCurrent: 15 },
  { hour: '12:00', predicted: 89, actual: null, staffOptimal: 7, staffCurrent: 12 },
  { hour: '13:00', predicted: 145, actual: null, staffOptimal: 11, staffCurrent: 12 },
  { hour: '14:00', predicted: 298, actual: null, staffOptimal: 22, staffCurrent: 12 },
  { hour: '15:00', predicted: 324, actual: null, staffOptimal: 24, staffCurrent: 18 },
  { hour: '16:00', predicted: 267, actual: null, staffOptimal: 20, staffCurrent: 18 },
  { hour: '17:00', predicted: 134, actual: null, staffOptimal: 10, staffCurrent: 18 }
];

// Dự báo theo loại thủ tục
const procedureTypePrediction = [
  { 
    procedure: 'Đăng ký tạm trú', 
    currentHour: 45, 
    nextHour: 67, 
    change: 48.9, 
    staffNeeded: 5,
    avgProcessTime: 3.2,
    difficulty: 'easy' 
  },
  { 
    procedure: 'Cấp giấy phép KD', 
    currentHour: 23, 
    nextHour: 34, 
    change: 47.8, 
    staffNeeded: 6,
    avgProcessTime: 8.5,
    difficulty: 'medium' 
  },
  { 
    procedure: 'Đăng ký xe máy', 
    currentHour: 18, 
    nextHour: 29, 
    change: 61.1, 
    staffNeeded: 4,
    avgProcessTime: 4.1,
    difficulty: 'easy' 
  },
  { 
    procedure: 'Xin giấy phép XD', 
    currentHour: 8, 
    nextHour: 12, 
    change: 50.0, 
    staffNeeded: 3,
    avgProcessTime: 25.3,
    difficulty: 'hard' 
  },
  { 
    procedure: 'Cấp thẻ BHYT', 
    currentHour: 67, 
    nextHour: 89, 
    change: 32.8, 
    staffNeeded: 7,
    avgProcessTime: 3.8,
    difficulty: 'easy' 
  }
];

// Tối ưu hóa nhân lực theo ca
const shiftOptimization = [
  { 
    shift: 'Ca sáng (7:00-11:00)', 
    predicted: 690, 
    optimal: 45, 
    current: 38, 
    efficiency: 89.5,
    waitTime: 8.2,
    recommendation: 'Cần thêm 7 nhân viên'
  },
  { 
    shift: 'Ca chiều (13:00-17:00)', 
    predicted: 1023, 
    optimal: 65, 
    current: 48, 
    efficiency: 74.2,
    waitTime: 15.7,
    recommendation: 'Cần thêm 17 nhân viên'
  },
  { 
    shift: 'Ca tối (18:00-22:00)', 
    predicted: 234, 
    optimal: 18, 
    current: 25, 
    efficiency: 112.3,
    waitTime: 2.1,
    recommendation: 'Có thể giảm 7 nhân viên'
  }
];

// Dự báo chi phí và tiết kiệm
const costOptimization = {
  currentCost: 2.8,
  optimizedCost: 2.1,
  savings: 0.7,
  roi: 156.7,
  overtimeCurrent: 89.2,
  overtimeOptimized: 23.4,
  citizenSatisfaction: 4.2
};

// Lịch sử độ chính xác dự báo
const predictionAccuracy = [
  { date: 'T2', predicted: 1250, actual: 1278, accuracy: 97.8 },
  { date: 'T3', predicted: 1340, actual: 1298, accuracy: 96.9 },
  { date: 'T4', predicted: 1456, actual: 1389, accuracy: 95.4 },
  { date: 'T5', predicted: 1234, actual: 1267, accuracy: 97.4 },
  { date: 'T6', predicted: 1567, actual: 1523, accuracy: 97.2 },
  { date: 'T7', predicted: 987, actual: 1012, accuracy: 97.5 },
  { date: 'CN', predicted: 567, actual: 589, accuracy: 96.3 }
];

export default function CitizenServicesPredictiveAnalytics() {
  const [selectedShift, setSelectedShift] = useState('Ca chiều (13:00-17:00)');
  const [isOptimizing, setIsOptimizing] = useState(false);

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return <Badge className="bg-success/20 text-success">Dễ</Badge>;
      case 'medium':
        return <Badge variant="secondary">Trung bình</Badge>;
      case 'hard':
        return <Badge variant="destructive">Khó</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getChangeColor = (change: number) => {
    return change > 0 ? 'text-warning' : 'text-success';
  };

  const handleOptimizeStaffing = async () => {
    setIsOptimizing(true);
    try {
      // Simulate AI optimization
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Tối ưu nhân lực thành công!",
        description: "Đã tạo kế hoạch nhân lực tối ưu cho 24 giờ tới. Dự kiến tiết kiệm 25% chi phí và giảm 40% thời gian chờ.",
        duration: 5000,
      });
    } catch (error) {
      toast({
        title: "Lỗi tối ưu hóa",
        description: "Không thể tạo kế hoạch tối ưu. Vui lòng thử lại.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header với các metrics chính */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Dự báo hôm nay</p>
                <p className="text-2xl font-bold text-primary">1,847 hồ sơ</p>
                <p className="text-sm text-success">+12.3% so với hôm qua</p>
              </div>
              <FileText className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-success/10 to-success/5 border-success/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Nhân lực tối ưu</p>
                <p className="text-2xl font-bold text-success">65 nhân viên</p>
                <p className="text-sm text-muted-foreground">Khuyến nghị AI</p>
              </div>
              <Users className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-warning/10 to-warning/5 border-warning/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Tiết kiệm dự kiến</p>
                <p className="text-2xl font-bold text-warning">700M VNĐ</p>
                <p className="text-sm text-success">Hàng năm</p>
              </div>
              <TrendingDown className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/5 border-blue-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Độ chính xác</p>
                <p className="text-2xl font-bold text-blue-600">97.2%</p>
                <p className="text-sm text-success">Dự báo AI</p>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Nút tối ưu hóa */}
      <div className="flex gap-3">
        <Button 
          onClick={handleOptimizeStaffing}
          disabled={isOptimizing}
          className="gap-2 bg-gradient-to-r from-primary to-primary/80"
        >
          {isOptimizing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Đang tối ưu...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Tối ưu nhân lực AI
            </>
          )}
        </Button>
        <Button variant="outline" className="gap-2">
          <BarChart3 className="w-4 h-4" />
          Xuất báo cáo
        </Button>
      </div>

      <Tabs defaultValue="volume" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="volume">Dự báo lượng hồ sơ</TabsTrigger>
          <TabsTrigger value="staffing">Tối ưu nhân lực</TabsTrigger>
          <TabsTrigger value="procedures">Theo thủ tục</TabsTrigger>
          <TabsTrigger value="accuracy">Độ chính xác</TabsTrigger>
        </TabsList>

        <TabsContent value="volume" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Dự báo lượng hồ sơ và nhân lực theo giờ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={applicationVolumePrediction}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    name="Dự báo hồ sơ"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="hsl(var(--success))" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Thực tế"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="staffOptimal" 
                    stroke="hsl(var(--warning))" 
                    strokeWidth={2}
                    name="Nhân lực tối ưu"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="staffCurrent" 
                    stroke="hsl(var(--destructive))" 
                    strokeWidth={2}
                    strokeDasharray="3 3"
                    name="Nhân lực hiện tại"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staffing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Tối ưu hóa theo ca làm việc
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {shiftOptimization.map((shift, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{shift.shift}</h4>
                      <Badge variant={shift.efficiency > 100 ? "destructive" : shift.efficiency > 90 ? "default" : "secondary"}>
                        {shift.efficiency}% hiệu suất
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Dự báo hồ sơ</span>
                        <p className="font-medium text-primary">{shift.predicted}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Hiện tại/Tối ưu</span>
                        <p className="font-medium">{shift.current}/{shift.optimal}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Thời gian chờ</span>
                        <p className="font-medium">{shift.waitTime} phút</p>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-accent/20 rounded-lg">
                      <p className="text-sm font-medium text-warning">{shift.recommendation}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5" />
                  Tối ưu chi phí và hiệu quả
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-destructive/10 rounded-lg">
                    <div className="text-2xl font-bold text-destructive">{costOptimization.currentCost} tỷ</div>
                    <p className="text-sm text-muted-foreground">Chi phí hiện tại/năm</p>
                  </div>
                  <div className="text-center p-4 bg-success/10 rounded-lg">
                    <div className="text-2xl font-bold text-success">{costOptimization.optimizedCost} tỷ</div>
                    <p className="text-sm text-muted-foreground">Chi phí tối ưu/năm</p>
                  </div>
                </div>

                <div className="p-4 bg-gradient-to-r from-success/20 to-success/10 rounded-lg">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-success">{costOptimization.savings} tỷ VNĐ</div>
                    <p className="text-sm text-muted-foreground mt-1">Tiết kiệm hàng năm</p>
                    <div className="text-sm text-success mt-2">ROI: {costOptimization.roi}%</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Giảm tăng ca</span>
                    <span className="text-sm font-medium text-success">
                      {costOptimization.overtimeCurrent}% → {costOptimization.overtimeOptimized}%
                    </span>
                  </div>
                  <Progress value={costOptimization.overtimeOptimized} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Hài lòng người dân</span>
                    <span className="text-sm font-medium text-primary">{costOptimization.citizenSatisfaction}/5</span>
                  </div>
                  <Progress value={(costOptimization.citizenSatisfaction / 5) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="procedures" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Dự báo theo loại thủ tục hành chính
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {procedureTypePrediction.map((procedure, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <h4 className="font-semibold">{procedure.procedure}</h4>
                        {getDifficultyBadge(procedure.difficulty)}
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Thay đổi dự kiến</div>
                        <div className={`font-bold ${getChangeColor(procedure.change)}`}>
                          +{procedure.change}%
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Hiện tại</span>
                        <p className="font-medium">{procedure.currentHour} hồ sơ/h</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Dự báo tiếp theo</span>
                        <p className="font-medium text-warning">{procedure.nextHour} hồ sơ/h</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Nhân lực cần</span>
                        <p className="font-medium text-primary">{procedure.staffNeeded} người</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Thời gian TB</span>
                        <p className="font-medium">{procedure.avgProcessTime} phút</p>
                      </div>
                    </div>
                    
                    <div className="relative">
                      <Progress value={(procedure.nextHour / 100) * 100} className="h-3" />
                      <div className="absolute top-0 left-0 w-full h-3 flex items-center justify-center text-xs font-medium text-white">
                        {procedure.nextHour} hồ sơ dự kiến
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accuracy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Độ chính xác dự báo AI theo ngày
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={predictionAccuracy}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="predicted" fill="hsl(var(--primary))" name="Dự báo" />
                  <Bar dataKey="actual" fill="hsl(var(--success))" name="Thực tế" />
                </BarChart>
              </ResponsiveContainer>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">97.2%</div>
                  <p className="text-sm text-muted-foreground">Độ chính xác trung bình</p>
                </div>
                <div className="text-center p-4 bg-success/10 rounded-lg">
                  <div className="text-2xl font-bold text-success">±3.8%</div>
                  <p className="text-sm text-muted-foreground">Sai số trung bình</p>
                </div>
                <div className="text-center p-4 bg-warning/10 rounded-lg">
                  <div className="text-2xl font-bold text-warning">95.4%</div>
                  <p className="text-sm text-muted-foreground">Độ chính xác thấp nhất</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}