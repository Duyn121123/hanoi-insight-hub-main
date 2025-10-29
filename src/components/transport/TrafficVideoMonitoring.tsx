import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Camera, 
  Play, 
  Pause, 
  Square,
  AlertTriangle, 
  Car, 
  Users,
  Clock,
  Activity,
  Brain,
  Eye,
  Zap,
  MapPin,
  RefreshCw,
  Settings,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import SmartVideoAnalytics from '@/components/video/SmartVideoAnalytics';
import BehaviorRecognition from '@/components/video/BehaviorRecognition';

interface TrafficCamera {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'maintenance';
  quality: 'HD' | 'FHD' | '4K';
  aiEnabled: boolean;
  viewerCount: number;
}

interface TrafficIncident {
  id: string;
  type: 'accident' | 'congestion' | 'violation' | 'emergency' | 'construction';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  cameraId: string;
  description: string;
  timestamp: Date;
  confidence: number;
  resolved: boolean;
}

interface AIAnalysis {
  vehicleCount: number;
  pedestrianCount: number;
  congestionLevel: number;
  averageSpeed: number;
  violations: number;
  emergencyVehicles: number;
  timestamp: Date;
}

const mockCameras: TrafficCamera[] = [
  {
    id: 'cam-001',
    name: 'Ngã tư Hoàn Kiếm',
    location: 'Ngã tư Đinh Tiên Hoàng - Lê Thái Tổ',
    status: 'online',
    quality: '4K',
    aiEnabled: true,
    viewerCount: 245
  },
  {
    id: 'cam-002', 
    name: 'Cầu Long Biên',
    location: 'Cầu Long Biên - Hướng Gia Lâm',
    status: 'online',
    quality: 'FHD',
    aiEnabled: true,
    viewerCount: 178
  },
  {
    id: 'cam-003',
    name: 'Đường Nguyễn Trãi',
    location: 'Ngã tư Nguyễn Trãi - Khuất Duy Tiến',
    status: 'online',
    quality: 'HD',
    aiEnabled: true,
    viewerCount: 156
  },
  {
    id: 'cam-004',
    name: 'Cầu Nhật Tân',
    location: 'Cầu Nhật Tân - Hướng Nội Bài',
    status: 'maintenance',
    quality: '4K',
    aiEnabled: false,
    viewerCount: 0
  }
];

const generateRandomAnalysis = (): AIAnalysis => ({
  vehicleCount: Math.floor(Math.random() * 150) + 50,
  pedestrianCount: Math.floor(Math.random() * 30) + 5,
  congestionLevel: Math.floor(Math.random() * 100),
  averageSpeed: Math.floor(Math.random() * 40) + 20,
  violations: Math.floor(Math.random() * 5),
  emergencyVehicles: Math.floor(Math.random() * 3),
  timestamp: new Date()
});

const generateRandomIncident = (cameraId: string): TrafficIncident | null => {
  if (Math.random() > 0.3) return null; // 30% chance of incident
  
  const types = ['accident', 'congestion', 'violation', 'emergency', 'construction'] as const;
  const severities = ['low', 'medium', 'high', 'critical'] as const;
  const descriptions = [
    'Xe máy va chạm nhẹ tại làn đường phụ',
    'Ùn tắc giao thông nghiêm trọng',
    'Xe vi phạm vượt đèn đỏ',
    'Xe cứu thương đang di chuyển',
    'Thi công sửa chữa đường',
    'Tai nạn giao thông 2 xe ô tô',
    'Người đi bộ băng qua đường sai quy định',
    'Xe tải dừng đỗ sai quy định'
  ];

  return {
    id: `incident-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type: types[Math.floor(Math.random() * types.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    location: mockCameras.find(c => c.id === cameraId)?.location || 'Unknown',
    cameraId,
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    timestamp: new Date(),
    confidence: Math.floor(Math.random() * 30) + 70,
    resolved: false
  };
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return 'success';
    case 'offline': return 'destructive';
    case 'maintenance': return 'warning';
    default: return 'secondary';
  }
};

const getIncidentColor = (severity: string) => {
  switch (severity) {
    case 'critical': return 'destructive';
    case 'high': return 'destructive';
    case 'medium': return 'warning';
    case 'low': return 'default';
    default: return 'secondary';
  }
};

const getIncidentIcon = (type: string) => {
  switch (type) {
    case 'accident': return AlertTriangle;
    case 'congestion': return Car;
    case 'violation': return Eye;
    case 'emergency': return Activity;
    case 'construction': return Settings;
    default: return AlertTriangle;
  }
};

export default function TrafficVideoMonitoring() {
  const [selectedCamera, setSelectedCamera] = useState<TrafficCamera>(mockCameras[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis>(generateRandomAnalysis());
  const [incidents, setIncidents] = useState<TrafficIncident[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [activeTab, setActiveTab] = useState('smart-analytics');
  const videoRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (selectedCamera.aiEnabled && selectedCamera.status === 'online') {
        setAiAnalysis(generateRandomAnalysis());
        
        // Random chance for new incident
        const newIncident = generateRandomIncident(selectedCamera.id);
        if (newIncident) {
          setIncidents(prev => [newIncident, ...prev.slice(0, 9)]); // Keep last 10 incidents
          
          toast({
            title: "Phát hiện sự cố giao thông!",
            description: `${newIncident.description} tại ${newIncident.location}`,
            variant: newIncident.severity === 'critical' || newIncident.severity === 'high' ? 'destructive' : 'default'
          });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedCamera, toast]);

  const handleCameraSelect = (camera: TrafficCamera) => {
    setSelectedCamera(camera);
    if (camera.status === 'online') {
      setIsPlaying(true);
      setAiAnalysis(generateRandomAnalysis());
    } else {
      setIsPlaying(false);
    }
  };

  const togglePlayPause = () => {
    if (selectedCamera.status === 'online') {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    toast({
      title: isRecording ? "Đã dừng ghi hình" : "Bắt đầu ghi hình",
      description: isRecording ? "Video đã được lưu vào hệ thống" : `Đang ghi hình camera ${selectedCamera.name}`,
    });
  };

  const resolveIncident = (incidentId: string) => {
    setIncidents(prev => 
      prev.map(incident => 
        incident.id === incidentId 
          ? { ...incident, resolved: true }
          : incident
      )
    );
    
    toast({
      title: "Đã xử lý sự cố",
      description: "Sự cố giao thông đã được đánh dấu là đã xử lý",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Brain className="w-8 h-8 text-purple-600" />
            Hệ thống Video Thông minh AI
          </h2>
          <p className="text-muted-foreground mt-1">
            Phân tích video tiên tiến: nhận diện hành vi, cảm xúc và tình huống phức tạp
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Badge variant="default" className="gap-2">
            <Activity className="w-3 h-3" />
            Live AI Analysis
          </Badge>
          <Badge variant="outline" className="gap-2">
            <Brain className="w-3 h-3" />
            ML Enabled
          </Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="smart-analytics" className="flex items-center gap-2">
            <Brain className="w-4 h-4" />
            Phân tích AI
          </TabsTrigger>
          <TabsTrigger value="behavior" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Nhận diện Hành vi
          </TabsTrigger>
          <TabsTrigger value="traffic" className="flex items-center gap-2">
            <Camera className="w-4 h-4" />
            Giám sát Giao thông
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Cảnh báo
          </TabsTrigger>
        </TabsList>

        <TabsContent value="smart-analytics">
          <SmartVideoAnalytics />
        </TabsContent>

        <TabsContent value="behavior">
          <BehaviorRecognition />
        </TabsContent>

        <TabsContent value="traffic">{/* Original traffic monitoring content */}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Camera List */}
        <div className="space-y-4">
          <h4 className="font-semibold">Danh sách camera</h4>
          {mockCameras.map((camera) => (
            <Card 
              key={camera.id} 
              className={`cursor-pointer transition-all ${
                selectedCamera.id === camera.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => handleCameraSelect(camera)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    <span className="font-medium text-sm">{camera.name}</span>
                  </div>
                  <Badge variant={getStatusColor(camera.status) as any} className="text-xs">
                    {camera.status}
                  </Badge>
                </div>
                
                <p className="text-xs text-muted-foreground mb-2">{camera.location}</p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {camera.viewerCount}
                  </span>
                  <span className="flex items-center gap-1">
                    {camera.quality}
                    {camera.aiEnabled && <Brain className="w-3 h-3 text-primary" />}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Video Player */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  {selectedCamera.name}
                </span>
                <div className="flex items-center gap-2">
                  <Badge variant={getStatusColor(selectedCamera.status) as any}>
                    {selectedCamera.status}
                  </Badge>
                  <Badge variant="outline">{selectedCamera.quality}</Badge>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Video Player Simulation */}
              <div 
                ref={videoRef}
                className={`relative bg-black rounded-lg overflow-hidden ${
                  isFullscreen ? 'fixed inset-0 z-50' : 'aspect-video'
                }`}
              >
                {selectedCamera.status === 'online' ? (
                  <div className="w-full h-full flex items-center justify-center relative">
                    {/* Simulated Video Feed */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-900 to-gray-800 flex items-center justify-center">
                      <div className="text-center text-white">
                        <Camera className="w-16 h-16 mx-auto mb-4 opacity-60" />
                        <p className="text-lg font-medium">Live Video Stream</p>
                        <p className="text-sm opacity-80">{selectedCamera.location}</p>
                        {isPlaying ? (
                          <div className="mt-4 flex items-center gap-2 justify-center">
                            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                            <span className="text-sm">TRỰC TIẾP</span>
                          </div>
                        ) : (
                          <div className="mt-4">
                            <span className="text-sm opacity-60">TẠMDỪNG</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Recording Indicator */}
                    {isRecording && (
                      <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium">REC</span>
                      </div>
                    )}

                    {/* AI Analysis Overlay */}
                    {selectedCamera.aiEnabled && isPlaying && (
                      <div className="absolute bottom-4 left-4 bg-black/80 text-white p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <Brain className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-medium">AI Analysis</span>
                        </div>
                        <div className="text-xs space-y-1">
                          <div>Phương tiện: {aiAnalysis.vehicleCount}</div>
                          <div>Người đi bộ: {aiAnalysis.pedestrianCount}</div>
                          <div>Tốc độ TB: {aiAnalysis.averageSpeed} km/h</div>
                        </div>
                      </div>
                    )}

                    {/* Viewer Count */}
                    <div className="absolute top-4 left-4 bg-black/80 text-white px-3 py-1 rounded">
                      <div className="flex items-center gap-1 text-sm">
                        <Eye className="w-3 h-3" />
                        {selectedCamera.viewerCount} viewers
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white">
                    <div className="text-center">
                      <Camera className="w-16 h-16 mx-auto mb-4 opacity-40" />
                      <p className="text-lg font-medium">Camera Offline</p>
                      <p className="text-sm opacity-60">
                        {selectedCamera.status === 'maintenance' ? 'Đang bảo trì' : 'Không có tín hiệu'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Video Controls */}
              <div className="flex items-center justify-between mt-4 p-2 bg-muted rounded">
                <div className="flex items-center gap-2">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={togglePlayPause}
                    disabled={selectedCamera.status !== 'online'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={toggleRecording}
                    disabled={selectedCamera.status !== 'online'}
                    className={isRecording ? 'text-red-600' : ''}
                  >
                    <Square className="w-4 h-4" fill={isRecording ? 'currentColor' : 'none'} />
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {new Date().toLocaleTimeString()}
                  </span>
                  
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => setIsFullscreen(!isFullscreen)}
                  >
                    {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Analysis Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Phân tích AI
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedCamera.aiEnabled && selectedCamera.status === 'online' ? (
                <>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Phương tiện</span>
                      <span className="font-medium">{aiAnalysis.vehicleCount}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Người đi bộ</span>
                      <span className="font-medium">{aiAnalysis.pedestrianCount}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Ùn tắc</span>
                        <span className="font-medium">{aiAnalysis.congestionLevel}%</span>
                      </div>
                      <Progress value={aiAnalysis.congestionLevel} className="h-2" />
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Tốc độ TB</span>
                      <span className="font-medium">{aiAnalysis.averageSpeed} km/h</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Vi phạm</span>
                      <span className="font-medium text-red-600">{aiAnalysis.violations}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Xe cứu thương</span>
                      <span className="font-medium">{aiAnalysis.emergencyVehicles}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t text-xs text-muted-foreground">
                    Cập nhật: {aiAnalysis.timestamp.toLocaleTimeString()}
                  </div>
                </>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Brain className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">AI không khả dụng</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Incidents */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Sự cố gần đây
              </CardTitle>
            </CardHeader>
            <CardContent>
              {incidents.length > 0 ? (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {incidents.slice(0, 5).map((incident) => {
                    const IconComponent = getIncidentIcon(incident.type);
                    return (
                      <div key={incident.id} className="border rounded-lg p-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <IconComponent className="w-4 h-4" />
                            <Badge variant={getIncidentColor(incident.severity) as any} className="text-xs">
                              {incident.severity}
                            </Badge>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {incident.confidence}%
                          </span>
                        </div>
                        
                        <p className="text-sm font-medium mb-1">{incident.description}</p>
                        <p className="text-xs text-muted-foreground mb-2">{incident.location}</p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {incident.timestamp.toLocaleTimeString()}
                          </span>
                          {!incident.resolved && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => resolveIncident(incident.id)}
                              className="text-xs h-6"
                            >
                              Xử lý
                            </Button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">Không có sự cố</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
        </TabsContent>

        <TabsContent value="alerts">
          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Tất cả cảnh báo</CardTitle>
              </CardHeader>
              <CardContent>
                {incidents.length > 0 ? (
                  <div className="space-y-3">
                    {incidents.map((incident) => {
                      const IconComponent = getIncidentIcon(incident.type);
                      return (
                        <div key={incident.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <IconComponent className="w-5 h-5" />
                              <Badge variant={getIncidentColor(incident.severity) as any}>
                                {incident.severity}
                              </Badge>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              Tin cậy: {incident.confidence}%
                            </span>
                          </div>
                          
                          <h4 className="font-medium mb-1">{incident.description}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{incident.location}</p>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                              {incident.timestamp.toLocaleTimeString()} • Camera: {incident.cameraId}
                            </span>
                            {!incident.resolved && (
                              <Button
                                variant="outline"
                                onClick={() => resolveIncident(incident.id)}
                              >
                                Đánh dấu đã xử lý
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <AlertTriangle className="w-12 h-12 mx-auto mb-4 opacity-40" />
                    <p>Không có cảnh báo nào</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}