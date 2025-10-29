import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Video,
  Brain,
  Eye,
  Users,
  AlertTriangle,
  Activity,
  Camera,
  Play,
  Pause,
  Square,
  Settings,
  Download,
  Upload,
  Zap,
  Heart,
  UserCheck,
  Shield,
  TrendingUp,
  Clock,
  MapPin,
  Gauge
} from 'lucide-react';
import { LineChart, Line, Area, AreaChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { useToast } from '@/hooks/use-toast';

interface VideoAnalysis {
  id: string;
  timestamp: Date;
  location: string;
  behaviors: BehaviorDetection[];
  emotions: EmotionAnalysis[];
  sceneContext: SceneContext;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
}

interface BehaviorDetection {
  type: 'normal' | 'suspicious' | 'aggressive' | 'panic' | 'gathering' | 'running' | 'fighting' | 'falling';
  description: string;
  confidence: number;
  boundingBox: { x: number; y: number; width: number; height: number };
  personId?: string;
}

interface EmotionAnalysis {
  personId: string;
  emotions: {
    happy: number;
    sad: number;
    angry: number;
    fear: number;
    surprise: number;
    neutral: number;
  };
  dominantEmotion: string;
  confidence: number;
  boundingBox: { x: number; y: number; width: number; height: number };
}

interface SceneContext {
  crowdDensity: number;
  vehicleCount: number;
  weatherCondition: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  environmentType: 'street' | 'park' | 'building' | 'transport';
  activityLevel: 'low' | 'medium' | 'high';
}

const mockAnalysisData: VideoAnalysis[] = [
  {
    id: '1',
    timestamp: new Date(),
    location: 'Ngã tư Láng Hạ - Camera 01',
    behaviors: [
      {
        type: 'suspicious',
        description: 'Người đàn ông đứng lâu tại một chỗ, quan sát xung quanh',
        confidence: 87,
        boundingBox: { x: 120, y: 150, width: 80, height: 200 }
      },
      {
        type: 'gathering',
        description: 'Nhóm người tập trung bất thường',
        confidence: 92,
        boundingBox: { x: 300, y: 100, width: 150, height: 180 }
      }
    ],
    emotions: [
      {
        personId: 'person_1',
        emotions: { happy: 10, sad: 15, angry: 70, fear: 25, surprise: 5, neutral: 15 },
        dominantEmotion: 'angry',
        confidence: 85,
        boundingBox: { x: 120, y: 150, width: 60, height: 80 }
      }
    ],
    sceneContext: {
      crowdDensity: 75,
      vehicleCount: 12,
      weatherCondition: 'Mưa nhẹ',
      timeOfDay: 'evening',
      environmentType: 'street',
      activityLevel: 'high'
    },
    riskLevel: 'high',
    confidence: 89
  }
];

const emotionColors = {
  happy: '#22c55e',
  sad: '#3b82f6',
  angry: '#ef4444',
  fear: '#f97316',
  surprise: '#a855f7',
  neutral: '#6b7280'
};

const behaviorAnalytics = [
  { time: '14:00', normal: 85, suspicious: 10, aggressive: 3, panic: 2 },
  { time: '14:15', normal: 78, suspicious: 15, aggressive: 5, panic: 2 },
  { time: '14:30', normal: 82, suspicious: 12, aggressive: 4, panic: 2 },
  { time: '14:45', normal: 70, suspicious: 20, aggressive: 7, panic: 3 },
  { time: '15:00', normal: 65, suspicious: 25, aggressive: 8, panic: 2 },
  { time: '15:15', normal: 88, suspicious: 8, aggressive: 3, panic: 1 }
];

export default function SmartVideoAnalytics() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedCamera, setSelectedCamera] = useState('camera_1');
  const [analysisData, setAnalysisData] = useState<VideoAnalysis[]>(mockAnalysisData);
  const [realTimeMode, setRealTimeMode] = useState(true);
  const [showOverlay, setShowOverlay] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (realTimeMode) {
      const interval = setInterval(() => {
        // Simulate real-time analysis updates
        setAnalysisData(prev => {
          const newAnalysis = {
            ...prev[0],
            id: Math.random().toString(),
            timestamp: new Date(),
            confidence: Math.floor(Math.random() * 20) + 80
          };
          return [newAnalysis, ...prev.slice(0, 9)];
        });
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [realTimeMode]);

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    
    // Simulate ML processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Phân tích video bắt đầu",
      description: "Hệ thống AI đang phân tích hành vi và cảm xúc real-time",
    });
    
    setIsAnalyzing(false);
  };

  const stopAnalysis = () => {
    setIsAnalyzing(false);
    setRealTimeMode(false);
    toast({
      title: "Đã dừng phân tích",
      description: "Phân tích video đã được dừng lại",
    });
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getBehaviorColor = (type: string) => {
    switch (type) {
      case 'suspicious': return 'text-orange-600 bg-orange-50';
      case 'aggressive': return 'text-red-600 bg-red-50';
      case 'panic': return 'text-red-700 bg-red-100';
      case 'gathering': return 'text-yellow-600 bg-yellow-50';
      case 'normal': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const currentAnalysis = analysisData[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Brain className="w-8 h-8 text-purple-600" />
            Phân tích Video Thông minh AI
          </h2>
          <p className="text-muted-foreground mt-1">
            Nhận diện hành vi, cảm xúc và tình huống phức tạp với AI tiên tiến
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button
            variant={realTimeMode ? 'default' : 'outline'}
            onClick={() => setRealTimeMode(!realTimeMode)}
            className="gap-2"
          >
            <Activity className="w-4 h-4" />
            {realTimeMode ? 'Real-time ON' : 'Real-time OFF'}
          </Button>
          
          <Button
            variant={showOverlay ? 'default' : 'outline'}
            onClick={() => setShowOverlay(!showOverlay)}
            className="gap-2"
          >
            <Eye className="w-4 h-4" />
            Overlay
          </Button>
          
          {!isAnalyzing ? (
            <Button onClick={startAnalysis} className="gap-2">
              <Play className="w-4 h-4" />
              Bắt đầu phân tích
            </Button>
          ) : (
            <Button onClick={stopAnalysis} variant="destructive" className="gap-2">
              <Square className="w-4 h-4" />
              Dừng phân tích
            </Button>
          )}
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cameras hoạt động</p>
                <p className="text-2xl font-bold">24/26</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Người được phát hiện</p>
                <p className="text-2xl font-bold">1,247</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hành vi bất thường</p>
                <p className="text-2xl font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cảm xúc tiêu cực</p>
                <p className="text-2xl font-bold">15%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cảnh báo nghiêm trọng</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Feed */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Live Video Analysis
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant={isAnalyzing ? 'default' : 'secondary'}>
                    {isAnalyzing ? 'Analyzing' : 'Stopped'}
                  </Badge>
                  <Badge variant="outline">Camera 01 - Láng Hạ</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                {/* Simulated video feed */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium">Live Camera Feed</p>
                    <p className="text-sm opacity-75">Ngã tư Láng Hạ - Thái Hà</p>
                  </div>
                </div>
                
                {/* Analysis Overlay */}
                {showOverlay && currentAnalysis && (
                  <div className="absolute inset-0">
                    {/* Behavior Detection Boxes */}
                    {currentAnalysis.behaviors.map((behavior, index) => (
                      <div
                        key={index}
                        className="absolute border-2 border-red-500"
                        style={{
                          left: `${(behavior.boundingBox.x / 640) * 100}%`,
                          top: `${(behavior.boundingBox.y / 480) * 100}%`,
                          width: `${(behavior.boundingBox.width / 640) * 100}%`,
                          height: `${(behavior.boundingBox.height / 480) * 100}%`,
                        }}
                      >
                        <div className="bg-red-500 text-white px-2 py-1 text-xs -mt-6">
                          {behavior.type} ({behavior.confidence}%)
                        </div>
                      </div>
                    ))}
                    
                    {/* Emotion Detection Boxes */}
                    {currentAnalysis.emotions.map((emotion, index) => (
                      <div
                        key={`emotion-${index}`}
                        className="absolute border-2 border-blue-500"
                        style={{
                          left: `${(emotion.boundingBox.x / 640) * 100}%`,
                          top: `${(emotion.boundingBox.y / 480) * 100}%`,
                          width: `${(emotion.boundingBox.width / 640) * 100}%`,
                          height: `${(emotion.boundingBox.height / 480) * 100}%`,
                        }}
                      >
                        <div className="bg-blue-500 text-white px-2 py-1 text-xs -mt-6">
                          {emotion.dominantEmotion} ({emotion.confidence}%)
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Controls */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <Button size="sm" variant="secondary">
                    <Settings className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Real-time Status */}
                {isAnalyzing && (
                  <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    LIVE
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Analysis Panel */}
        <div className="space-y-4">
          {/* Current Alert */}
          {currentAnalysis && currentAnalysis.riskLevel !== 'low' && (
            <Alert className="border-orange-500 bg-orange-50">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-800">
                <strong>Phát hiện tình huống bất thường!</strong><br />
                Mức độ: <span className="capitalize">{currentAnalysis.riskLevel}</span><br />
                Vị trí: {currentAnalysis.location}
              </AlertDescription>
            </Alert>
          )}

          {/* Detected Behaviors */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hành vi phát hiện</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentAnalysis?.behaviors.map((behavior, index) => (
                <div key={index} className={`p-3 rounded-lg ${getBehaviorColor(behavior.type)}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium capitalize">{behavior.type}</span>
                    <Badge variant="outline">{behavior.confidence}%</Badge>
                  </div>
                  <p className="text-sm">{behavior.description}</p>
                </div>
              ))}
              
              {(!currentAnalysis?.behaviors || currentAnalysis.behaviors.length === 0) && (
                <div className="text-center py-4 text-muted-foreground">
                  <UserCheck className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Không phát hiện hành vi bất thường</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Emotion Analysis */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Phân tích cảm xúc</CardTitle>
            </CardHeader>
            <CardContent>
              {currentAnalysis?.emotions[0] && (
                <div className="space-y-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">
                      {currentAnalysis.emotions[0].dominantEmotion}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Cảm xúc chủ đạo ({currentAnalysis.emotions[0].confidence}%)
                    </p>
                  </div>
                  
                  <div className="space-y-2">
                    {Object.entries(currentAnalysis.emotions[0].emotions).map(([emotion, value]) => (
                      <div key={emotion} className="flex items-center justify-between">
                        <span className="text-sm capitalize">{emotion}</span>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={value} 
                            className="w-20"
                            style={{ backgroundColor: emotionColors[emotion as keyof typeof emotionColors] }}
                          />
                          <span className="text-xs text-muted-foreground w-8">{value}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Scene Context */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ngữ cảnh hiện trường</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentAnalysis?.sceneContext && (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Mật độ đám đông</span>
                    <div className="flex items-center gap-2">
                      <Progress value={currentAnalysis.sceneContext.crowdDensity} className="w-20" />
                      <span className="text-sm font-medium">{currentAnalysis.sceneContext.crowdDensity}%</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">Phương tiện:</span>
                      <div className="font-medium">{currentAnalysis.sceneContext.vehicleCount}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Thời gian:</span>
                      <div className="font-medium capitalize">{currentAnalysis.sceneContext.timeOfDay}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Thời tiết:</span>
                      <div className="font-medium">{currentAnalysis.sceneContext.weatherCondition}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Môi trường:</span>
                      <div className="font-medium capitalize">{currentAnalysis.sceneContext.environmentType}</div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Analytics Dashboard */}
      <Card>
        <CardHeader>
          <CardTitle>Analytics Dashboard</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="behavior">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="behavior">Hành vi</TabsTrigger>
              <TabsTrigger value="emotions">Cảm xúc</TabsTrigger>
              <TabsTrigger value="trends">Xu hướng</TabsTrigger>
              <TabsTrigger value="alerts">Cảnh báo</TabsTrigger>
            </TabsList>

            <TabsContent value="behavior" className="mt-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={behaviorAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="normal" stackId="1" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="suspicious" stackId="1" stroke="#f97316" fill="#f97316" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="aggressive" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="panic" stackId="1" stroke="#dc2626" fill="#dc2626" fillOpacity={0.6} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>

            <TabsContent value="emotions" className="mt-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="h-64">
                  <h4 className="text-lg font-medium mb-4">Phân bố cảm xúc hôm nay</h4>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Neutral', value: 45, fill: emotionColors.neutral },
                          { name: 'Happy', value: 25, fill: emotionColors.happy },
                          { name: 'Angry', value: 15, fill: emotionColors.angry },
                          { name: 'Sad', value: 8, fill: emotionColors.sad },
                          { name: 'Fear', value: 4, fill: emotionColors.fear },
                          { name: 'Surprise', value: 3, fill: emotionColors.surprise }
                        ]}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      />
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-medium">Cảm xúc theo thời gian</h4>
                  <div className="space-y-3">
                    {Object.entries(emotionColors).map(([emotion, color]) => (
                      <div key={emotion} className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: color }}
                        ></div>
                        <span className="capitalize flex-1">{emotion}</span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-muted-foreground">+2.3%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="trends" className="mt-6">
              <div className="text-center py-8">
                <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Phân tích xu hướng sẽ được hiển thị tại đây</p>
              </div>
            </TabsContent>

            <TabsContent value="alerts" className="mt-6">
              <div className="space-y-3">
                {analysisData.slice(0, 5).map((analysis, index) => (
                  <div key={analysis.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${getRiskColor(analysis.riskLevel)}`}></div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">Alert #{index + 1}</span>
                        <Badge variant="outline">{analysis.confidence}% tin cậy</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{analysis.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium capitalize">{analysis.riskLevel}</div>
                      <div className="text-xs text-muted-foreground">
                        {analysis.timestamp.toLocaleTimeString('vi-VN')}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}