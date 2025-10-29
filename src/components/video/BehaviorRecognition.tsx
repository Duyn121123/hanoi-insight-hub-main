import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Users,
  UserCheck,
  AlertTriangle,
  Activity,
  Eye,
  Brain,
  Shield,
  TrendingUp,
  Clock,
  Zap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface BehaviorPattern {
  id: string;
  name: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  frequency: number;
  lastDetected: Date;
  characteristics: string[];
  locations: string[];
}

interface CrowdAnalysis {
  density: number;
  flow: 'normal' | 'congested' | 'dispersing' | 'gathering';
  anomalies: string[];
  estimatedCount: number;
  averageSpeed: number;
  direction: 'north' | 'south' | 'east' | 'west' | 'mixed';
}

const behaviorPatterns: BehaviorPattern[] = [
  {
    id: '1',
    name: 'Hoạt động đáng ngờ',
    description: 'Người đứng lâu một chỗ, quan sát xung quanh, có thể đang theo dõi',
    riskLevel: 'high',
    confidence: 87,
    frequency: 12,
    lastDetected: new Date(Date.now() - 300000), // 5 minutes ago
    characteristics: ['Đứng yên >3 phút', 'Quan sát liên tục', 'Tránh camera', 'Thay đổi vị trí thường xuyên'],
    locations: ['Ngã tư Láng Hạ', 'Công viên Thủ Lệ', 'Ga Hà Nội']
  },
  {
    id: '2',
    name: 'Hành vi tấn công',
    description: 'Cử chỉ hung hăng, có thể dẫn đến xung đột hoặc bạo lực',
    riskLevel: 'critical',
    confidence: 94,
    frequency: 3,
    lastDetected: new Date(Date.now() - 120000), // 2 minutes ago
    characteristics: ['Cử chỉ đe dọa', 'Tốc độ di chuyển nhanh', 'Tiếp cận mục tiêu', 'Cảm xúc tiêu cực'],
    locations: ['Khu vực quán bar', 'Trung tâm thương mại']
  },
  {
    id: '3',
    name: 'Tụ tập bất thường',
    description: 'Nhóm người tập trung không có lý do rõ ràng, có thể gây rối',
    riskLevel: 'medium',
    confidence: 78,
    frequency: 8,
    lastDetected: new Date(Date.now() - 600000), // 10 minutes ago
    characteristics: ['Nhóm >5 người', 'Tập trung đột ngột', 'Không có sự kiện', 'Kéo dài >10 phút'],
    locations: ['Công viên Hoàn Kiếm', 'Phố đi bộ', 'Trước cơ quan công quyền']
  },
  {
    id: '4',
    name: 'Ngã đổ/Khẩn cấp',
    description: 'Người bị ngã, đột quỵ hoặc cần hỗ trợ y tế khẩn cấp',
    riskLevel: 'high',
    confidence: 96,
    frequency: 2,
    lastDetected: new Date(Date.now() - 900000), // 15 minutes ago
    characteristics: ['Ngã xuống đột ngột', 'Không cử động', 'Người khác vây quanh', 'Cần hỗ trợ'],
    locations: ['Bệnh viện', 'Chợ', 'Khu dân cư']
  }
];

const crowdFlowData = [
  { time: '08:00', density: 30, speed: 1.2, anomaly: 0 },
  { time: '08:15', density: 45, speed: 1.0, anomaly: 1 },
  { time: '08:30', density: 65, speed: 0.8, anomaly: 0 },
  { time: '08:45', density: 85, speed: 0.6, anomaly: 2 },
  { time: '09:00', density: 95, speed: 0.4, anomaly: 3 },
  { time: '09:15', density: 78, speed: 0.7, anomaly: 1 },
  { time: '09:30', density: 60, speed: 1.1, anomaly: 0 }
];

export default function BehaviorRecognition() {
  const [selectedPattern, setSelectedPattern] = useState<string | null>(null);
  const [crowdAnalysis, setCrowdAnalysis] = useState<CrowdAnalysis>({
    density: 75,
    flow: 'congested',
    anomalies: ['Tụ tập bất thường tại điểm A', 'Chuyển động ngược chiều tại điểm B'],
    estimatedCount: 248,
    averageSpeed: 0.6,
    direction: 'mixed'
  });
  const [realTimeAlerts, setRealTimeAlerts] = useState<string[]>([]);

  useEffect(() => {
    // Simulate real-time behavior detection
    const interval = setInterval(() => {
      const alertMessages = [
        'Phát hiện hoạt động đáng ngờ tại Camera 03',
        'Cảnh báo: Tụ tập bất thường tại Công viên Hoàn Kiếm',
        'Khẩn cấp: Người ngã đổ cần hỗ trợ tại Ngã tư Láng Hạ',
        'Phát hiện hành vi tấn công tiềm ẩn tại Quận 1'
      ];
      
      const newAlert = alertMessages[Math.floor(Math.random() * alertMessages.length)];
      setRealTimeAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getRiskBadgeVariant = (risk: string) => {
    switch (risk) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'outline';
    }
  };

  const getFlowIcon = (flow: string) => {
    switch (flow) {
      case 'normal': return '🟢';
      case 'congested': return '🟡';
      case 'dispersing': return '🔵';
      case 'gathering': return '🟠';
      default: return '⚪';
    }
  };

  const criticalPatterns = behaviorPatterns.filter(p => p.riskLevel === 'critical');
  const highRiskPatterns = behaviorPatterns.filter(p => p.riskLevel === 'high');

  return (
    <div className="space-y-6">
      {/* Alert Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Mức độ nghiêm trọng</p>
                <p className="text-2xl font-bold text-red-600">{criticalPatterns.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rủi ro cao</p>
                <p className="text-2xl font-bold text-orange-600">{highRiskPatterns.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Người theo dõi</p>
                <p className="text-2xl font-bold">{crowdAnalysis.estimatedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Độ chính xác AI</p>
                <p className="text-2xl font-bold text-green-600">89.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-time Alerts */}
      {realTimeAlerts.length > 0 && (
        <Alert className="border-orange-500 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Cảnh báo mới nhất:</strong> {realTimeAlerts[0]}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Behavior Patterns */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Patterns Hành vi Phát hiện
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {behaviorPatterns.map((pattern) => (
              <div 
                key={pattern.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedPattern === pattern.id ? 'border-primary bg-primary/5' : 'hover:bg-accent/50'
                }`}
                onClick={() => setSelectedPattern(selectedPattern === pattern.id ? null : pattern.id)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getRiskColor(pattern.riskLevel)}`}></div>
                    <h4 className="font-medium">{pattern.name}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getRiskBadgeVariant(pattern.riskLevel)}>
                      {pattern.riskLevel.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">{pattern.confidence}%</Badge>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{pattern.description}</p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Tần suất: {pattern.frequency} lần/ngày</span>
                  <span>Cập nhật: {Math.floor((Date.now() - pattern.lastDetected.getTime()) / 60000)} phút trước</span>
                </div>
                
                {selectedPattern === pattern.id && (
                  <div className="mt-4 pt-4 border-t space-y-3">
                    <div>
                      <h5 className="font-medium text-sm mb-2">Đặc điểm nhận dạng:</h5>
                      <div className="grid grid-cols-2 gap-1">
                        {pattern.characteristics.map((char, index) => (
                          <div key={index} className="text-xs bg-accent p-2 rounded">
                            {char}
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-medium text-sm mb-2">Vị trí thường gặp:</h5>
                      <div className="flex flex-wrap gap-1">
                        {pattern.locations.map((location, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {location}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Crowd Analysis */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Phân tích Đám đông
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{crowdAnalysis.estimatedCount}</div>
                  <div className="text-sm text-muted-foreground">Người được phát hiện</div>
                </div>
                
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">{crowdAnalysis.averageSpeed}m/s</div>
                  <div className="text-sm text-muted-foreground">Tốc độ trung bình</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Mật độ đám đông</span>
                  <div className="flex items-center gap-2">
                    <Progress value={crowdAnalysis.density} className="w-24" />
                    <span className="text-sm font-medium">{crowdAnalysis.density}%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Trạng thái luồng</span>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getFlowIcon(crowdAnalysis.flow)}</span>
                    <span className="text-sm font-medium capitalize">{crowdAnalysis.flow}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Hướng di chuyển</span>
                  <Badge variant="outline" className="capitalize">{crowdAnalysis.direction}</Badge>
                </div>
              </div>
              
              {crowdAnalysis.anomalies.length > 0 && (
                <div className="pt-3 border-t">
                  <h5 className="font-medium text-sm mb-2 text-orange-600">Bất thường phát hiện:</h5>
                  <div className="space-y-1">
                    {crowdAnalysis.anomalies.map((anomaly, index) => (
                      <div key={index} className="text-xs bg-orange-50 text-orange-700 p-2 rounded">
                        • {anomaly}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Cảnh báo Real-time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {realTimeAlerts.slice(0, 5).map((alert, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="text-sm">{alert}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {index * 2 + 1} phút trước
                      </p>
                    </div>
                  </div>
                ))}
                
                {realTimeAlerts.length === 0 && (
                  <div className="text-center py-6 text-muted-foreground">
                    <Eye className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Không có cảnh báo mới</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Crowd Flow Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Phân tích Luồng Đám đông
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={crowdFlowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip />
                <Legend />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="density" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  name="Mật độ (%)"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="speed" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Tốc độ (m/s)"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="anomaly" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Bất thường"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}