import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  MessageSquare, 
  Send, 
  Phone, 
  PhoneOff,
  MapPin,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Settings,
  Volume2,
  VolumeX,
  Camera,
  Share2,
  Download,
  Upload,
  Eye,
  EyeOff,
  Maximize,
  Minimize
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import DragDropResourcePanel from './DragDropResourcePanel';

interface ChatMessage {
  id: string;
  user: string;
  department: string;
  message: string;
  timestamp: string;
  type: 'text' | 'audio' | 'location' | 'status';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
}

interface VoiceCommand {
  command: string;
  action: string;
  confidence: number;
}

interface StatusUpdate {
  id: string;
  department: string;
  status: string;
  progress: number;
  timestamp: string;
  details: string;
}

const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    user: 'Nguyễn Văn A',
    department: 'traffic',
    message: 'Đã phong tỏa giao thông tại ngã tư, đang điều hướng phương tiện',
    timestamp: '14:25:30',
    type: 'text',
    priority: 'high'
  },
  {
    id: '2',
    user: 'Trần Thị B',
    department: 'health',
    message: 'Xe cấp cứu đầu tiên đã đến hiện trường, 2 nạn nhân cần cấp cứu',
    timestamp: '14:27:15',
    type: 'text',
    priority: 'urgent'
  },
  {
    id: '3',
    user: 'Lê Văn C',
    department: 'police',
    message: 'Đã bảo vệ hiện trường, đang thu thập bằng chứng',
    timestamp: '14:30:45',
    type: 'text',
    priority: 'medium'
  }
];

const mockStatusUpdates: StatusUpdate[] = [
  {
    id: '1',
    department: 'traffic',
    status: 'Đang điều tiết giao thông',
    progress: 75,
    timestamp: '14:35:20',
    details: 'Đã thiết lập 2 làn đường tránh, dự kiến hoàn thành trong 30 phút'
  },
  {
    id: '2',
    department: 'health',
    status: 'Cấp cứu nạn nhân',
    progress: 60,
    timestamp: '14:33:10',
    details: '1 nạn nhân đã được chuyển viện, đang xử lý nạn nhân thứ 2'
  },
  {
    id: '3',
    department: 'police',
    status: 'Điều tra hiện trường',
    progress: 40,
    timestamp: '14:32:05',
    details: 'Đã ghi nhận vị trí phương tiện, đang chụp ảnh hiện trường'
  }
];

const getDepartmentInfo = (deptId: string) => {
  const departments = {
    'traffic': { name: 'Giao thông', color: 'bg-blue-500' },
    'health': { name: 'Y tế', color: 'bg-red-500' },
    'police': { name: 'Công an', color: 'bg-green-500' },
    'fire': { name: 'Phòng cháy', color: 'bg-orange-500' },
    'environment': { name: 'Môi trường', color: 'bg-emerald-500' }
  };
  return departments[deptId as keyof typeof departments] || { name: 'Khác', color: 'bg-gray-500' };
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent': return 'bg-red-500';
    case 'high': return 'bg-orange-500';
    case 'medium': return 'bg-yellow-500';
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

export default function InteractiveIncidentControls() {
  const [activeTab, setActiveTab] = useState('communication');
  const [isRecording, setIsRecording] = useState(false);
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [newMessage, setNewMessage] = useState('');
  const [statusUpdates, setStatusUpdates] = useState<StatusUpdate[]>(mockStatusUpdates);
  const [voiceCommands, setVoiceCommands] = useState<VoiceCommand[]>([]);
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate status updates
      setStatusUpdates(prev => prev.map(status => ({
        ...status,
        progress: Math.min(100, status.progress + Math.random() * 10)
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        user: 'Bạn',
        department: 'command',
        message: newMessage,
        timestamp: new Date().toLocaleTimeString(),
        type: 'text',
        priority: 'medium'
      };
      setChatMessages(prev => [...prev, message]);
      setNewMessage('');
      toast({
        title: "Tin nhắn đã gửi",
        description: "Tin nhắn của bạn đã được gửi đến tất cả các đơn vị"
      });
    }
  };

  const handleVoiceCommand = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        const commands = [
          { command: "Cập nhật tình hình giao thông", action: "STATUS_UPDATE", confidence: 0.95 },
          { command: "Gọi thêm xe cấp cứu", action: "REQUEST_AMBULANCE", confidence: 0.88 },
          { command: "Báo cáo tiến độ", action: "PROGRESS_REPORT", confidence: 0.92 }
        ];
        const randomCommand = commands[Math.floor(Math.random() * commands.length)];
        setVoiceCommands(prev => [randomCommand, ...prev.slice(0, 4)]);
        setIsListening(false);
        toast({
          title: "Lệnh thoại nhận diện",
          description: `"${randomCommand.command}" - Độ tin cậy: ${(randomCommand.confidence * 100).toFixed(1)}%`
        });
      }, 3000);
    }
  };

  const handleVideoCall = () => {
    setIsVideoCall(!isVideoCall);
    toast({
      title: isVideoCall ? "Kết thúc cuộc gọi" : "Bắt đầu cuộc gọi video",
      description: isVideoCall ? "Đã ngắt kết nối video conference" : "Đã kết nối với trung tâm chỉ huy"
    });
  };

  const handleQuickAction = (action: string) => {
    toast({
      title: "Thực hiện hành động",
      description: `Đã kích hoạt: ${action}`
    });
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions Bar */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Hành động nhanh
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <Button 
              variant={isVideoCall ? "destructive" : "default"}
              onClick={handleVideoCall}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              {isVideoCall ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
              <span className="text-xs">{isVideoCall ? "Tắt Video" : "Video Call"}</span>
            </Button>
            
            <Button 
              variant={isListening ? "destructive" : "outline"}
              onClick={handleVoiceCommand}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              <span className="text-xs">{isListening ? "Dừng nghe" : "Lệnh thoại"}</span>
            </Button>

            <Button 
              variant="outline"
              onClick={() => handleQuickAction("Gọi hỗ trợ")}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Phone className="h-5 w-5" />
              <span className="text-xs">Gọi hỗ trợ</span>
            </Button>

            <Button 
              variant="outline"
              onClick={() => handleQuickAction("Chia sẻ màn hình")}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Share2 className="h-5 w-5" />
              <span className="text-xs">Chia sẻ</span>
            </Button>

            <Button 
              variant="outline"
              onClick={() => handleQuickAction("Tải báo cáo")}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Download className="h-5 w-5" />
              <span className="text-xs">Tải BC</span>
            </Button>

            <Button 
              variant="outline"
              onClick={() => handleQuickAction("Cấu hình")}
              className="flex flex-col items-center gap-2 h-auto py-3"
            >
              <Settings className="h-5 w-5" />
              <span className="text-xs">Cài đặt</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="communication">Liên lạc</TabsTrigger>
          <TabsTrigger value="status">Trạng thái</TabsTrigger>
          <TabsTrigger value="voice">Giọng nói</TabsTrigger>
          <TabsTrigger value="resources">Tài nguyên</TabsTrigger>
          <TabsTrigger value="control">Điều khiển</TabsTrigger>
        </TabsList>

        <TabsContent value="communication" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chat Interface */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Chat liên ngành
                </CardTitle>
                <CardDescription>Phối hợp trực tiếp giữa các đơn vị</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-60 mb-4">
                  <div className="space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="p-3 rounded-lg bg-accent">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={`text-xs ${getDepartmentInfo(msg.department).color} text-white`}>
                              {getDepartmentInfo(msg.department).name}
                            </Badge>
                            <span className="font-medium text-sm">{msg.user}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {msg.priority && (
                              <Badge variant="secondary" className={`text-xs ${getPriorityColor(msg.priority)} text-white`}>
                                {msg.priority}
                              </Badge>
                            )}
                            <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                          </div>
                        </div>
                        <p className="text-sm">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="flex gap-2">
                  <Input
                    placeholder="Nhập tin nhắn..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button onClick={handleSendMessage}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Video Conference */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  Hội nghị trực tuyến
                </CardTitle>
                <CardDescription>Kết nối video với trung tâm chỉ huy</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-60 bg-gray-900 rounded-lg flex items-center justify-center relative">
                  {isVideoCall ? (
                    <div className="text-white text-center">
                      <Video className="h-12 w-12 mx-auto mb-2" />
                      <p>Đang kết nối với Trung tâm Chỉ huy</p>
                      <p className="text-sm text-gray-300">3 người tham gia</p>
                    </div>
                  ) : (
                    <div className="text-gray-400 text-center">
                      <VideoOff className="h-12 w-12 mx-auto mb-2" />
                      <p>Chưa kết nối video</p>
                    </div>
                  )}
                  
                  {isVideoCall && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                      <Button size="sm" variant={isMuted ? "destructive" : "secondary"} 
                              onClick={() => setIsMuted(!isMuted)}>
                        {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                      </Button>
                      <Button size="sm" variant="secondary">
                        <Camera className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={handleVideoCall}>
                        <PhoneOff className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="status" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Cập nhật trạng thái thời gian thực
              </CardTitle>
              <CardDescription>Theo dõi tiến độ xử lý của các đơn vị</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {statusUpdates.map((status) => (
                  <Card key={status.id} className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className={`${getDepartmentInfo(status.department).color} text-white`}>
                          {getDepartmentInfo(status.department).name}
                        </Badge>
                        <span className="font-medium">{status.status}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {status.timestamp}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Tiến độ</span>
                        <span>{Math.round(status.progress)}%</span>
                      </div>
                      <Progress value={status.progress} className="h-2" />
                      <p className="text-sm text-muted-foreground">{status.details}</p>
                    </div>
                    
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3 mr-1" />
                        Chi tiết
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Nhắn tin
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Quản lý tài nguyên thông minh
              </CardTitle>
              <CardDescription>
                Kéo thả để triển khai tài nguyên một cách trực quan và hiệu quả
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DragDropResourcePanel />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Điều khiển bằng giọng nói
              </CardTitle>
              <CardDescription>Sử dụng lệnh thoại để thao tác nhanh</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="flex flex-col items-center gap-4 p-6 border rounded-lg">
                    <Button
                      size="lg"
                      variant={isListening ? "destructive" : "default"}
                      onClick={handleVoiceCommand}
                      className="w-24 h-24 rounded-full"
                    >
                      {isListening ? (
                        <div className="flex flex-col items-center">
                          <MicOff className="h-8 w-8" />
                          <span className="text-xs mt-1">Đang nghe...</span>
                        </div>
                      ) : (
                        <Mic className="h-8 w-8" />
                      )}
                    </Button>
                    <p className="text-center text-sm text-muted-foreground">
                      {isListening ? "Đang lắng nghe lệnh..." : "Nhấn để bắt đầu"}
                    </p>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-medium mb-2">Lệnh mẫu:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• "Cập nhật tình hình giao thông"</li>
                      <li>• "Gọi thêm xe cấp cứu"</li>
                      <li>• "Báo cáo tiến độ"</li>
                      <li>• "Kết nối video conference"</li>
                      <li>• "Gửi cảnh báo khẩn cấp"</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Lệnh đã nhận diện:</h4>
                  <ScrollArea className="h-64">
                    <div className="space-y-2">
                      {voiceCommands.map((cmd, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-sm">"{cmd.command}"</span>
                            <Badge variant="outline">
                              {(cmd.confidence * 100).toFixed(0)}%
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Hành động: {cmd.action}
                          </p>
                          <Button size="sm" variant="outline" className="mt-2">
                            Thực hiện
                          </Button>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="control" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Remote Control Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Bảng điều khiển từ xa
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" onClick={() => handleQuickAction("Kích hoạt đèn cảnh báo")}>
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Đèn cảnh báo
                  </Button>
                  
                  <Button variant="outline" onClick={() => handleQuickAction("Điều khiển camera")}>
                    <Camera className="h-4 w-4 mr-2" />
                    Camera
                  </Button>
                  
                  <Button variant="outline" onClick={() => handleQuickAction("Phát thông báo")}>
                    <Volume2 className="h-4 w-4 mr-2" />
                    Thông báo
                  </Button>
                  
                  <Button variant="outline" onClick={() => handleQuickAction("Định vị GPS")}>
                    <MapPin className="h-4 w-4 mr-2" />
                    GPS
                  </Button>
                  
                  <Button variant="outline" onClick={() => handleQuickAction("Gọi backup")}>
                    <Users className="h-4 w-4 mr-2" />
                    Backup
                  </Button>
                  
                  <Button variant="outline" onClick={() => handleQuickAction("Báo cáo nhanh")}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Báo cáo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* File Sharing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Chia sẻ tệp tin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                    <p className="text-sm text-muted-foreground">
                      Kéo thả tệp tin hoặc nhấn để tải lên
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      Chọn tệp
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium">Tệp tin gần đây:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">bao_cao_hien_truong.pdf</span>
                        <Button size="sm" variant="ghost">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span className="text-sm">anh_tai_nan.jpg</span>
                        <Button size="sm" variant="ghost">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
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