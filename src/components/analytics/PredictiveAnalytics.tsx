import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from '@/hooks/use-toast';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, BarChart, Bar } from 'recharts';
import { 
  Brain, 
  TrendingUp, 
  Target, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Zap,
  Calendar,
  RefreshCw,
  GitBranch,
  Activity,
  Eye,
  ArrowRight,
  Bell,
  Send,
  Users,
  Mail,
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  AlertCircle
} from 'lucide-react';

// Mock predictive data
const trafficPrediction = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  predicted: Math.floor(Math.random() * 100) + 50,
  actual: i < 12 ? Math.floor(Math.random() * 100) + 50 : null,
  confidence: Math.floor(Math.random() * 30) + 70
}));

const airQualityForecast = Array.from({ length: 7 }, (_, i) => ({
  day: `Ngày ${i + 1}`,
  predicted: Math.floor(Math.random() * 100) + 30,
  probability: Math.floor(Math.random() * 40) + 60,
  risk: i < 3 ? 'low' : i < 5 ? 'medium' : 'high'
}));

const anomalyDetection = [
  {
    id: 'anomaly1',
    type: 'traffic',
    description: 'Phát hiện lưu lượng giao thông bất thường tại Hoàn Kiếm',
    confidence: 94,
    severity: 'high',
    predictedImpact: 'Có thể gây tắc nghẽn trong 2-3 giờ tới',
    detectedAt: '15 phút trước',
    causalAnalysis: {
      rootCauses: [
        { factor: 'Sự kiện đặc biệt tại Hồ Gươm', impact: 85, type: 'event' },
        { factor: 'Thời tiết mưa', impact: 60, type: 'weather' },
        { factor: 'Giờ cao điểm buổi chiều', impact: 75, type: 'temporal' }
      ],
      interventions: [
        { action: 'Điều hướng giao thông qua các tuyến phụ', effectiveness: 78, timeToImplement: '15 phút' },
        { action: 'Tăng cường đèn tín hiệu thông minh', effectiveness: 65, timeToImplement: '30 phút' },
        { action: 'Thông báo cho người dân tránh khu vực', effectiveness: 82, timeToImplement: '5 phút' }
      ],
      timeline: [
        { time: '14:30', event: 'Phát hiện anomaly đầu tiên', confidence: 60 },
        { time: '14:45', event: 'Xác nhận pattern bất thường', confidence: 78 },
        { time: '15:00', event: 'Dự đoán tắc nghẽn nghiêm trọng', confidence: 94 }
      ],
      chartData: [
        { time: '13:00', normal: 45, anomaly: 48, predicted: 52 },
        { time: '13:30', normal: 50, anomaly: 55, predicted: 65 },
        { time: '14:00', normal: 60, anomaly: 75, predicted: 85 },
        { time: '14:30', normal: 65, anomaly: 95, predicted: 120 },
        { time: '15:00', normal: 70, anomaly: 125, predicted: 140 }
      ]
    }
  },
  {
    id: 'anomaly2',
    type: 'environment',
    description: 'Chất lượng không khí có dấu hiệu xấu đi',
    confidence: 87,
    severity: 'medium',
    predictedImpact: 'AQI có thể vượt 100 trong 4-6 giờ',
    detectedAt: '32 phút trước',
    causalAnalysis: {
      rootCauses: [
        { factor: 'Tăng lưu lượng giao thông', impact: 70, type: 'traffic' },
        { factor: 'Hoạt động công nghiệp tăng cao', impact: 85, type: 'industrial' },
        { factor: 'Điều kiện khí tượng không thuận lợi', impact: 65, type: 'weather' }
      ],
      interventions: [
        { action: 'Hạn chế phương tiện cá nhân trong khu vực', effectiveness: 75, timeToImplement: '1 giờ' },
        { action: 'Kiểm tra các nhà máy gần đó', effectiveness: 85, timeToImplement: '2 giờ' },
        { action: 'Cảnh báo sức khỏe cho người dân', effectiveness: 60, timeToImplement: '10 phút' }
      ],
      timeline: [
        { time: '13:00', event: 'PM2.5 bắt đầu tăng', confidence: 65 },
        { time: '13:30', event: 'Xác nhận xu hướng xấu đi', confidence: 75 },
        { time: '14:00', event: 'Dự báo vượt ngưỡng an toàn', confidence: 87 }
      ],
      chartData: [
        { time: '12:00', normal: 35, anomaly: 38, predicted: 45 },
        { time: '12:30', normal: 40, anomaly: 45, predicted: 55 },
        { time: '13:00', normal: 42, anomaly: 55, predicted: 70 },
        { time: '13:30', normal: 45, anomaly: 65, predicted: 85 },
        { time: '14:00', normal: 48, anomaly: 75, predicted: 95 }
      ]
    }
  },
  {
    id: 'anomaly3',
    type: 'system',
    description: 'Phát hiện pattern bất thường trong dữ liệu giáo dục',
    confidence: 72,
    severity: 'low',
    predictedImpact: 'Cần kiểm tra dữ liệu đầu vào',
    detectedAt: '1 giờ trước',
    causalAnalysis: {
      rootCauses: [
        { factor: 'Lỗi cảm biến hoặc thiết bị thu thập', impact: 80, type: 'technical' },
        { factor: 'Thay đổi quy trình báo cáo', impact: 45, type: 'process' },
        { factor: 'Sự kiện đặc biệt trong giáo dục', impact: 30, type: 'educational' }
      ],
      interventions: [
        { action: 'Kiểm tra và hiệu chỉnh thiết bị', effectiveness: 90, timeToImplement: '30 phút' },
        { action: 'Xác minh dữ liệu với các trường', effectiveness: 75, timeToImplement: '1 giờ' },
        { action: 'Cập nhật thuật toán phát hiện', effectiveness: 85, timeToImplement: '2 giờ' }
      ],
      timeline: [
        { time: '12:00', event: 'Phát hiện dữ liệu bất thường', confidence: 45 },
        { time: '12:30', event: 'Xác nhận pattern không bình thường', confidence: 65 },
        { time: '13:00', event: 'Dự đoán cần can thiệp', confidence: 72 }
      ],
      chartData: [
        { time: '11:00', normal: 85, anomaly: 88, predicted: 90 },
        { time: '11:30', normal: 87, anomaly: 85, predicted: 82 },
        { time: '12:00', normal: 86, anomaly: 82, predicted: 75 },
        { time: '12:30', normal: 88, anomaly: 78, predicted: 70 },
        { time: '13:00', normal: 89, anomaly: 75, predicted: 65 }
      ]
    }
  }
];

const mlModels = [
  {
    id: 'traffic_model',
    name: 'Dự đoán giao thông',
    type: 'LSTM Neural Network',
    accuracy: 94.2,
    lastTrained: '2 ngày trước',
    status: 'active',
    predictions: 1247
  },
  {
    id: 'air_model',
    name: 'Chất lượng không khí',
    type: 'Random Forest',
    accuracy: 87.8,
    lastTrained: '1 ngày trước',
    status: 'active',
    predictions: 856
  },
  {
    id: 'anomaly_model',
    name: 'Phát hiện bất thường',
    type: 'Isolation Forest',
    accuracy: 91.5,
    lastTrained: '6 giờ trước',
    status: 'training',
    predictions: 432
  },
  {
    id: 'demand_model',
    name: 'Dự báo nhu cầu',
    type: 'XGBoost',
    accuracy: 89.3,
    lastTrained: '3 ngày trước',
    status: 'active',
    predictions: 723
  }
];

interface AlertConfig {
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  channels: string[];
  recipients: string[];
  conditions: {
    threshold: number;
    operator: 'greater' | 'less' | 'equal';
    duration: number;
  };
  schedule?: {
    immediate: boolean;
    recurring: boolean;
    frequency?: 'hourly' | 'daily' | 'weekly';
    timeRange?: {
      start: string;
      end: string;
    };
  };
}

export default function PredictiveAnalytics() {
  const [selectedModel, setSelectedModel] = useState('traffic_model');
  const [selectedAnomaly, setSelectedAnomaly] = useState(null);
  const [isCreatingAlert, setIsCreatingAlert] = useState(false);
  const [alertConfig, setAlertConfig] = useState<AlertConfig>({
    title: '',
    description: '',
    severity: 'medium',
    channels: [],
    recipients: [],
    conditions: {
      threshold: 80,
      operator: 'greater',
      duration: 15
    },
    schedule: {
      immediate: true,
      recurring: false
    }
  });

  const getModelStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'training': return 'text-warning';
      case 'error': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-warning';
      case 'low': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'bg-destructive/20 text-destructive';
      case 'medium': return 'bg-warning/20 text-warning';
      case 'low': return 'bg-success/20 text-success';
      default: return 'bg-muted/20 text-muted-foreground';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'event': return '🎯';
      case 'weather': return '🌧️';
      case 'temporal': return '⏰';
      case 'traffic': return '🚗';
      case 'industrial': return '🏭';
      case 'technical': return '⚙️';
      case 'process': return '📋';
      case 'educational': return '📚';
      default: return '📊';
    }
  };

  const handleCreateAlert = (anomaly: any) => {
    setSelectedAnomaly(anomaly);
    setAlertConfig(prev => ({
      ...prev,
      title: `Cảnh báo: ${anomaly.description}`,
      description: `Phát hiện anomaly với độ tin cậy ${anomaly.confidence}% - ${anomaly.predictedImpact}`
    }));
    setIsCreatingAlert(true);
  };

  const handleSubmitAlert = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Cảnh báo đã được tạo thành công!",
        description: `Cảnh báo "${alertConfig.title}" đã được thiết lập và sẽ được gửi qua ${alertConfig.channels.join(', ')}.`,
        duration: 5000,
      });

      setIsCreatingAlert(false);
      setAlertConfig({
        title: '',
        description: '',
        severity: 'medium',
        channels: [],
        recipients: [],
        conditions: {
          threshold: 80,
          operator: 'greater',
          duration: 15
        },
        schedule: {
          immediate: true,
          recurring: false
        }
      });
    } catch (error) {
      toast({
        title: "Lỗi tạo cảnh báo",
        description: "Không thể tạo cảnh báo. Vui lòng thử lại.",
        variant: "destructive",
        duration: 5000,
      });
    }
  };

  const notificationChannels = [
    { id: 'email', label: 'Email', icon: Mail },
    { id: 'sms', label: 'SMS', icon: Phone },
    { id: 'app', label: 'Ứng dụng', icon: Bell },
    { id: 'slack', label: 'Slack/Teams', icon: MessageSquare }
  ];

  const severityOptions = [
    { value: 'low', label: 'Thấp', color: 'text-muted-foreground' },
    { value: 'medium', label: 'Trung bình', color: 'text-warning' },
    { value: 'high', label: 'Cao', color: 'text-destructive' },
    { value: 'critical', label: 'Nghiêm trọng', color: 'text-destructive font-bold' }
  ];

  const renderCausalAnalysisModal = (anomaly) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="gap-2">
          <Eye className="w-4 h-4" />
          Xem chi tiết
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <GitBranch className="w-5 h-5" />
            Phân tích AI nhân quả - {anomaly.description}
          </DialogTitle>
          <DialogDescription>
            Phân tích chi tiết về nguyên nhân gốc và các biện pháp can thiệp được đề xuất bởi AI
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="causes" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="causes">Nguyên nhân gốc</TabsTrigger>
            <TabsTrigger value="interventions">Can thiệp</TabsTrigger>
            <TabsTrigger value="timeline">Dòng thời gian</TabsTrigger>
            <TabsTrigger value="forecast">Dự báo</TabsTrigger>
          </TabsList>

          <TabsContent value="causes" className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Các yếu tố nguyên nhân được AI xác định
              </h4>
              
              {anomaly.causalAnalysis.rootCauses.map((cause, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getTypeIcon(cause.type)}</span>
                      <div>
                        <h5 className="font-medium">{cause.factor}</h5>
                        <Badge variant="outline" className="text-xs mt-1">
                          {cause.type === 'event' ? 'Sự kiện' :
                           cause.type === 'weather' ? 'Thời tiết' :
                           cause.type === 'temporal' ? 'Thời gian' :
                           cause.type === 'traffic' ? 'Giao thông' :
                           cause.type === 'industrial' ? 'Công nghiệp' :
                           cause.type === 'technical' ? 'Kỹ thuật' :
                           cause.type === 'process' ? 'Quy trình' :
                           cause.type === 'educational' ? 'Giáo dục' : 'Khác'}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{cause.impact}%</div>
                      <div className="text-xs text-muted-foreground">Mức độ tác động</div>
                    </div>
                  </div>
                  <Progress value={cause.impact} className="h-2" />
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="interventions" className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Các biện pháp can thiệp được đề xuất
              </h4>
              
              {anomaly.causalAnalysis.interventions.map((intervention, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <h5 className="font-medium mb-2">{intervention.action}</h5>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Hiệu quả: {intervention.effectiveness}%</span>
                        <span>Thời gian triển khai: {intervention.timeToImplement}</span>
                      </div>
                    </div>
                    <Button size="sm" className="gap-2">
                      <ArrowRight className="w-4 h-4" />
                      Thực hiện
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Hiệu quả dự kiến</span>
                      <span className="font-medium">{intervention.effectiveness}%</span>
                    </div>
                    <Progress value={intervention.effectiveness} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <Activity className="w-4 h-4" />
                Dòng thời gian phát hiện và phân tích
              </h4>
              
              <div className="space-y-3">
                {anomaly.causalAnalysis.timeline.map((event, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 bg-accent/20 rounded-lg">
                    <div className="w-16 text-center">
                      <div className="text-sm font-medium">{event.time}</div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{event.event}</div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-xs">
                        {event.confidence}% tin cậy
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="forecast" className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Biểu đồ xu hướng và dự báo
              </h4>
              
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={anomaly.causalAnalysis.chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="time" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="normal" 
                    stroke="hsl(var(--muted-foreground))" 
                    strokeWidth={2}
                    name="Bình thường"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="anomaly" 
                    stroke="hsl(var(--destructive))" 
                    strokeWidth={3}
                    name="Phát hiện anomaly"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Dự báo"
                  />
                </LineChart>
              </ResponsiveContainer>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-accent/20 rounded-lg">
                  <div className="text-lg font-bold text-destructive">{anomaly.confidence}%</div>
                  <div className="text-xs text-muted-foreground">Độ tin cậy phát hiện</div>
                </div>
                <div className="p-3 bg-accent/20 rounded-lg">
                  <div className="text-lg font-bold text-warning">
                    {Math.max(...anomaly.causalAnalysis.interventions.map(i => i.effectiveness))}%
                  </div>
                  <div className="text-xs text-muted-foreground">Hiệu quả can thiệp tối đa</div>
                </div>
                <div className="p-3 bg-accent/20 rounded-lg">
                  <div className="text-lg font-bold text-primary">
                    {anomaly.causalAnalysis.rootCauses.length}
                  </div>
                  <div className="text-xs text-muted-foreground">Yếu tố nguyên nhân</div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );

  const renderCreateAlertModal = () => (
    <Dialog open={isCreatingAlert} onOpenChange={setIsCreatingAlert}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Tạo cảnh báo thông minh
          </DialogTitle>
          <DialogDescription>
            Thiết lập cảnh báo tự động dựa trên phân tích AI để theo dõi anomaly này
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Thông tin cơ bản</TabsTrigger>
            <TabsTrigger value="conditions">Điều kiện</TabsTrigger>
            <TabsTrigger value="delivery">Phân phối</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="alertTitle">Tiêu đề cảnh báo</Label>
                <Input
                  id="alertTitle"
                  value={alertConfig.title}
                  onChange={(e) => setAlertConfig(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Nhập tiêu đề cảnh báo"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="alertDescription">Mô tả chi tiết</Label>
                <Textarea
                  id="alertDescription"
                  value={alertConfig.description}
                  onChange={(e) => setAlertConfig(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Mô tả chi tiết về cảnh báo và tác động"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="severity">Mức độ nghiêm trọng</Label>
                <Select 
                  value={alertConfig.severity} 
                  onValueChange={(value: any) => setAlertConfig(prev => ({ ...prev, severity: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {severityOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <span className={option.color}>{option.label}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedAnomaly && (
                <div className="p-4 bg-accent/20 rounded-lg">
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Thông tin Anomaly
                  </h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Độ tin cậy</p>
                      <p className="font-medium">{selectedAnomaly.confidence}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Mức độ tác động</p>
                      <p className="font-medium capitalize">{selectedAnomaly.severity}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Phát hiện lúc</p>
                      <p className="font-medium">{selectedAnomaly.detectedAt}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Dự đoán tác động</p>
                      <p className="font-medium">{selectedAnomaly.predictedImpact}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="conditions" className="space-y-4">
            <div className="space-y-4">
              <h4 className="font-medium">Điều kiện kích hoạt cảnh báo</h4>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Ngưỡng</Label>
                  <Input
                    type="number"
                    value={alertConfig.conditions.threshold}
                    onChange={(e) => setAlertConfig(prev => ({
                      ...prev,
                      conditions: { ...prev.conditions, threshold: parseInt(e.target.value) }
                    }))}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Điều kiện</Label>
                  <Select 
                    value={alertConfig.conditions.operator}
                    onValueChange={(value: any) => setAlertConfig(prev => ({
                      ...prev,
                      conditions: { ...prev.conditions, operator: value }
                    }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="greater">Lớn hơn</SelectItem>
                      <SelectItem value="less">Nhỏ hơn</SelectItem>
                      <SelectItem value="equal">Bằng</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label>Thời gian (phút)</Label>
                  <Input
                    type="number"
                    value={alertConfig.conditions.duration}
                    onChange={(e) => setAlertConfig(prev => ({
                      ...prev,
                      conditions: { ...prev.conditions, duration: parseInt(e.target.value) }
                    }))}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Lịch trình cảnh báo</Label>
                
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="immediate"
                      checked={alertConfig.schedule?.immediate}
                      onCheckedChange={(checked) => setAlertConfig(prev => ({
                        ...prev,
                        schedule: { ...prev.schedule!, immediate: !!checked }
                      }))}
                    />
                    <Label htmlFor="immediate">Gửi cảnh báo ngay lập tức</Label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="recurring"
                      checked={alertConfig.schedule?.recurring}
                      onCheckedChange={(checked) => setAlertConfig(prev => ({
                        ...prev,
                        schedule: { ...prev.schedule!, recurring: !!checked }
                      }))}
                    />
                    <Label htmlFor="recurring">Lặp lại định kỳ</Label>
                  </div>
                </div>

                {alertConfig.schedule?.recurring && (
                  <div className="ml-6 space-y-2">
                    <Label>Tần suất lặp lại</Label>
                    <Select 
                      value={alertConfig.schedule.frequency || 'daily'}
                      onValueChange={(value: any) => setAlertConfig(prev => ({
                        ...prev,
                        schedule: { ...prev.schedule!, frequency: value }
                      }))}
                    >
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hàng giờ</SelectItem>
                        <SelectItem value="daily">Hàng ngày</SelectItem>
                        <SelectItem value="weekly">Hàng tuần</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="delivery" className="space-y-4">
            <div className="space-y-4">
              <div className="space-y-3">
                <Label>Kênh thông báo</Label>
                <div className="grid grid-cols-2 gap-3">
                  {notificationChannels.map((channel) => {
                    const IconComponent = channel.icon;
                    return (
                      <div key={channel.id} className="flex items-center space-x-2">
                        <Checkbox 
                          id={channel.id}
                          checked={alertConfig.channels.includes(channel.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setAlertConfig(prev => ({
                                ...prev,
                                channels: [...prev.channels, channel.id]
                              }));
                            } else {
                              setAlertConfig(prev => ({
                                ...prev,
                                channels: prev.channels.filter(c => c !== channel.id)
                              }));
                            }
                          }}
                        />
                        <Label htmlFor={channel.id} className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4" />
                          {channel.label}
                        </Label>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipients">Email người nhận</Label>
                <Textarea
                  id="recipients"
                  placeholder="Nhập email, cách nhau bằng dấu phẩy&#10;Ví dụ: admin@hanoi.gov.vn, manager@hanoi.gov.vn"
                  value={alertConfig.recipients.join(', ')}
                  onChange={(e) => setAlertConfig(prev => ({
                    ...prev,
                    recipients: e.target.value.split(',').map(email => email.trim()).filter(email => email)
                  }))}
                  rows={3}
                />
              </div>

              <div className="p-4 bg-primary/5 rounded-lg">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Xem trước cảnh báo
                </h4>
                <div className="text-sm space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={
                      alertConfig.severity === 'critical' ? 'text-destructive border-destructive' :
                      alertConfig.severity === 'high' ? 'text-destructive border-destructive' :
                      alertConfig.severity === 'medium' ? 'text-warning border-warning' :
                      'text-muted-foreground border-muted'
                    }>
                      {severityOptions.find(s => s.value === alertConfig.severity)?.label}
                    </Badge>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">
                      {alertConfig.schedule?.immediate ? 'Ngay lập tức' : 'Theo lịch'}
                    </span>
                  </div>
                  <p className="font-medium">{alertConfig.title || 'Tiêu đề cảnh báo'}</p>
                  <p className="text-muted-foreground">{alertConfig.description || 'Mô tả cảnh báo'}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Sẽ được gửi qua: {alertConfig.channels.join(', ') || 'Chưa chọn kênh'}</span>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button variant="outline" onClick={() => setIsCreatingAlert(false)}>
            Hủy
          </Button>
          <Button 
            onClick={handleSubmitAlert}
            disabled={!alertConfig.title || !alertConfig.description || alertConfig.channels.length === 0}
            className="gap-2"
          >
            <Send className="w-4 h-4" />
            Tạo cảnh báo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  return (
    <div className="space-y-6">
      {/* AI Models Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {mlModels.map((model) => (
          <Card key={model.id} className={`cursor-pointer transition-all ${selectedModel === model.id ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}>
            <CardContent className="p-4" onClick={() => setSelectedModel(model.id)}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Brain className="w-6 h-6 text-primary" />
                  <Badge variant={model.status === 'active' ? 'default' : 'outline'} className="text-xs">
                    {model.status === 'active' ? 'Hoạt động' : model.status === 'training' ? 'Đang huấn luyện' : 'Lỗi'}
                  </Badge>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm">{model.name}</h4>
                  <p className="text-xs text-muted-foreground">{model.type}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Độ chính xác</span>
                    <span className="font-medium">{model.accuracy}%</span>
                  </div>
                  <Progress value={model.accuracy} className="h-1" />
                </div>
                
                <div className="text-xs text-muted-foreground">
                  <p>{model.predictions} dự đoán</p>
                  <p>Cập nhật: {model.lastTrained}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Predictive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Prediction */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              Dự đoán giao thông 24 giờ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trafficPrediction}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="hour" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  name="Thực tế"
                  connectNulls={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Dự đoán"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Air Quality Forecast */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Dự báo chất lượng không khí
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={airQualityForecast}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '6px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary) / 0.2)"
                  name="AQI dự báo"
                />
              </AreaChart>
            </ResponsiveContainer>
            
            <div className="mt-4 space-y-2">
              {airQualityForecast.slice(0, 3).map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span>{item.day}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getRiskColor(item.risk)}>
                      {item.risk === 'high' ? 'Cao' : item.risk === 'medium' ? 'Trung bình' : 'Thấp'}
                    </Badge>
                    <span className="text-muted-foreground">{item.probability}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Anomaly Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Phát hiện bất thường bằng AI
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {anomalyDetection.map((anomaly) => (
              <div key={anomaly.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline" className={getSeverityColor(anomaly.severity)}>
                        {anomaly.severity === 'high' ? 'Cao' : anomaly.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{anomaly.detectedAt}</span>
                    </div>
                    
                    <h4 className="font-medium">{anomaly.description}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{anomaly.predictedImpact}</p>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle className="w-4 h-4 text-success" />
                      <span className="text-sm font-medium">{anomaly.confidence}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Độ tin cậy</p>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {renderCausalAnalysisModal(anomaly)}
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="gap-2"
                    onClick={() => handleCreateAlert(anomaly)}
                  >
                    <Bell className="w-3 h-3" />
                    Tạo cảnh báo
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Model Performance */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Hiệu suất mô hình AI
            </CardTitle>
            <Button variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Huấn luyện lại
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">94.2%</div>
              <p className="text-sm text-muted-foreground">Độ chính xác trung bình</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-success mb-2">2.3ms</div>
              <p className="text-sm text-muted-foreground">Thời gian dự đoán</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-warning mb-2">15.7K</div>
              <p className="text-sm text-muted-foreground">Dự đoán hôm nay</p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl font-bold text-destructive mb-2">8</div>
              <p className="text-sm text-muted-foreground">Bất thường phát hiện</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create Alert Modal */}
      {renderCreateAlertModal()}
    </div>
  );
}