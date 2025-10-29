import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  Square,
  Download,
  FileText,
  Users,
  Clock,
  TrendingUp,
  Brain,
  CheckCircle,
  AlertCircle,
  Calendar,
  MessageSquare,
  Target,
  BarChart3,
  Activity,
  Settings,
  RefreshCw,
  Send,
  Search,
  Filter,
  Eye,
  Share,
  UserPlus,
  ClipboardList,
  PlusCircle,
  ChevronRight,
  Zap
} from 'lucide-react';

interface MeetingData {
  id: string;
  title: string;
  date: string;
  duration: string;
  participants: string[];
  status: 'live' | 'completed' | 'processing';
  transcript?: string;
  summary?: {
    keyPoints: string[];
    actionItems: Array<{
      item: string;
      assignee: string;
      deadline: string;
      priority: 'high' | 'medium' | 'low';
    }>;
    decisions: string[];
    nextSteps: string[];
    sentiment: 'positive' | 'neutral' | 'negative';
    topics: Array<{
      topic: string;
      timeSpent: number;
      importance: number;
    }>;
  };
  meetingMinutes?: {
    meetingTitle: string;
    date: string;
    startTime: string;
    endTime: string;
    location: string;
    chairman: string;
    secretary: string;
    attendees: string[];
    agenda: string[];
    discussions: Array<{
      topic: string;
      speaker: string;
      content: string;
      duration: string;
    }>;
    resolutions: string[];
    taskAssignments: Array<{
      task: string;
      assignee: string;
      deadline: string;
      priority: 'urgent' | 'high' | 'medium' | 'low';
      status: 'pending' | 'in-progress' | 'completed';
      description: string;
      resources: string[];
    }>;
    nextMeetingDate?: string;
    attachments: string[];
  };
}

const mockMeetings: MeetingData[] = [
  {
    id: '1',
    title: 'Họp chỉ đạo phát triển Smart City Q1',
    date: '2024-01-15',
    duration: '1h 45m',
    participants: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'],
    status: 'completed',
    transcript: 'Chào mừng các đồng chí đến với cuộc họp chỉ đạo phát triển Smart City quý 1. Hôm nay chúng ta sẽ thảo luận về tiến độ triển khai hệ thống giám sát giao thông thông minh và kế hoạch nâng cấp cơ sở hạ tầng mạng 5G cho thành phố Hà Nội...',
    summary: {
      keyPoints: [
        'Triển khai hệ thống giám sát giao thông thông minh tại 50 điểm quan trọng',
        'Nâng cấp cơ sở hạ tầng mạng 5G phủ sóng toàn thành phố',
        'Phát triển ứng dụng dịch vụ công trực tuyến tích hợp AI',
        'Tăng cường an ninh mạng cho các hệ thống quan trọng'
      ],
      actionItems: [
        {
          item: 'Hoàn thiện báo cáo khả thi dự án Smart Traffic',
          assignee: 'Nguyễn Văn A',
          deadline: '2024-01-30',
          priority: 'high'
        },
        {
          item: 'Khảo sát nhà cung cấp giải pháp 5G',
          assignee: 'Trần Thị B',
          deadline: '2024-02-15',
          priority: 'medium'
        },
        {
          item: 'Thiết kế UI/UX cho app dịch vụ công',
          assignee: 'Lê Văn C',
          deadline: '2024-02-10',
          priority: 'high'
        }
      ],
      decisions: [
        'Phê duyệt ngân sách 50 tỷ VNĐ cho dự án Smart Traffic',
        'Lựa chọn nhà cung cấp Viettel cho hạ tầng 5G',
        'Triển khai pilot ở quận Hoàn Kiếm trước'
      ],
      nextSteps: [
        'Họp với các đơn vị liên quan về Smart Traffic',
        'Thảo luận chi tiết về timeline triển khai',
        'Chuẩn bị báo cáo tiến độ cho lãnh đạo thành phố'
      ],
      sentiment: 'positive',
      topics: [
        { topic: 'Smart Traffic System', timeSpent: 35, importance: 90 },
        { topic: '5G Infrastructure', timeSpent: 25, importance: 75 },
        { topic: 'Digital Services', timeSpent: 20, importance: 80 },
        { topic: 'Cybersecurity', timeSpent: 15, importance: 70 },
        { topic: 'Budget Planning', timeSpent: 10, importance: 85 }
      ]
    },
    meetingMinutes: {
      meetingTitle: 'Cuộc họp chỉ đạo phát triển Smart City Q1/2024',
      date: '15/01/2024',
      startTime: '09:00',
      endTime: '10:45',
      location: 'Phòng họp A, UBND TP Hà Nội',
      chairman: 'Ông Nguyễn Văn A - Phó Chủ tịch UBND TP',
      secretary: 'Bà Trần Thị B - Trưởng phòng CNTT',
      attendees: [
        'Ông Nguyễn Văn A - Phó Chủ tịch UBND TP Hà Nội',
        'Bà Trần Thị B - Trưởng phòng Công nghệ thông tin',
        'Ông Lê Văn C - Giám đốc Sở Giao thông Vận tải',
        'Bà Phạm Thị D - Trưởng phòng Kế hoạch Đầu tư'
      ],
      agenda: [
        'Báo cáo tiến độ dự án Smart Traffic System',
        'Thảo luận kế hoạch triển khai 5G',
        'Đánh giá ứng dụng dịch vụ công trực tuyến',
        'Vấn đề an ninh mạng và bảo mật dữ liệu'
      ],
      discussions: [
        {
          topic: 'Smart Traffic System',
          speaker: 'Ông Lê Văn C',
          content: 'Dự án đã hoàn thành 60% trong Q4/2023. Cần đẩy nhanh tiến độ để đạt 100% vào cuối Q1/2024.',
          duration: '25 phút'
        },
        {
          topic: '5G Infrastructure',
          speaker: 'Bà Trần Thị B',
          content: 'Đã liên hệ với 3 nhà cung cấp chính. Viettel đưa ra đề xuất tốt nhất về giá cả và tiến độ.',
          duration: '20 phút'
        }
      ],
      resolutions: [
        'Phê duyệt ngân sách 50 tỷ VNĐ cho dự án Smart Traffic',
        'Chọn Viettel làm đối tác triển khai 5G',
        'Triển khai pilot tại quận Hoàn Kiếm từ tháng 2/2024'
      ],
      taskAssignments: [
        {
          task: 'Hoàn thiện báo cáo khả thi Smart Traffic',
          assignee: 'Nguyễn Văn A',
          deadline: '30/01/2024',
          priority: 'urgent',
          status: 'pending',
          description: 'Cần hoàn thiện báo cáo chi tiết về khả thi kỹ thuật và tài chính',
          resources: ['Ngân sách 2 tỷ VNĐ', 'Đội ngũ 5 chuyên gia']
        },
        {
          task: 'Đàm phán hợp đồng với Viettel',
          assignee: 'Trần Thị B',
          deadline: '15/02/2024',
          priority: 'high',
          status: 'pending',
          description: 'Thương thảo các điều khoản hợp đồng 5G',
          resources: ['Luật sư tư vấn', 'Chuyên gia kỹ thuật']
        },
        {
          task: 'Thiết kế giao diện app dịch vụ công',
          assignee: 'Lê Văn C',
          deadline: '10/02/2024',
          priority: 'high',
          status: 'pending',
          description: 'Thiết kế UI/UX cho ứng dụng mobile và web',
          resources: ['Team design 3 người', 'Phần mềm thiết kế']
        }
      ],
      nextMeetingDate: '01/02/2024',
      attachments: [
        'Báo cáo tiến độ Q4-2023.pdf',
        'Đề xuất ngân sách 2024.xlsx',
        'Bản vẽ kỹ thuật Smart Traffic.dwg'
      ]
    }
  },
  {
    id: '2',
    title: 'Cuộc họp đánh giá hiệu quả dịch vụ công',
    date: '2024-01-18',
    duration: '2h 15m',
    participants: ['Hoàng Văn E', 'Vũ Thị F', 'Đặng Văn G'],
    status: 'processing'
  }
];

export default function SmartMeetings() {
  const [currentMeeting, setCurrentMeeting] = useState<MeetingData | null>(mockMeetings[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [selectedTab, setSelectedTab] = useState('overview');
  const [meetings, setMeetings] = useState(mockMeetings);
  const [showCreateTask, setShowCreateTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignee: '',
    deadline: '',
    priority: 'medium' as 'urgent' | 'high' | 'medium' | 'low'
  });
  
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const recordingInterval = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    // Demo mode - simulate recording
    setIsRecording(true);
    setRecordingTime(0);
    
    // Simulate timer
    const interval = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= 30) { // Auto stop after 30 seconds for demo
          stopRecording();
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
    
    recordingInterval.current = interval;
    
    toast({
      title: "Demo: Bắt đầu ghi âm",
      description: "Đang mô phỏng ghi âm cuộc họp với AI phân tích real-time",
    });
  };

  const stopRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
      
      // Demo mode - simulate processing
      processAudioDemo();
    }
  };

  const processAudioDemo = async () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const demoTranscript = `
Chào mừng các đồng chí đến với cuộc họp chỉ đạo Smart City hôm nay. Chúng ta có 3 vấn đề chính cần thảo luận:

Thứ nhất, về tiến độ triển khai hệ thống giám sát giao thông thông minh. Anh Minh báo cáo đã hoàn thành 75% công việc, dự kiến sẽ hoàn thành vào cuối tháng này.

Thứ hai, về ngân sách cho dự án nâng cấp cơ sở hạ tầng. Chị Lan đề xuất cần bổ sung 20 tỷ VNĐ để đảm bảo chất lượng.

Thứ ba, về việc đào tạo nhân lực vận hành hệ thống mới. Cần tổ chức khóa đào tạo cho 50 cán bộ trong tháng tới.

Tôi đề nghị phân công như sau: Anh Minh chịu trách nhiệm hoàn thiện hệ thống giám sát, chị Lan chuẩn bị báo cáo ngân sách bổ sung, anh Tùng lên kế hoạch đào tạo chi tiết.
    `;
    
    setTranscript(demoTranscript);
    
    // Simulate AI analysis
    await generateMeetingSummaryDemo(demoTranscript);
    
    setIsProcessing(false);
  };

  const generateMeetingSummaryDemo = async (transcriptText: string) => {
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newMeeting: MeetingData = {
      id: Date.now().toString(),
      title: `Cuộc họp Smart City - Demo ${new Date().toLocaleDateString('vi-VN')}`,
      date: new Date().toISOString().split('T')[0],
      duration: formatTime(recordingTime),
      participants: ['Anh Minh', 'Chị Lan', 'Anh Tùng', 'Chủ tọa'],
      status: 'completed',
      transcript: transcriptText,
      summary: {
        keyPoints: [
          'Tiến độ hệ thống giám sát giao thông đạt 75%',
          'Cần bổ sung ngân sách 20 tỷ VNĐ cho cơ sở hạ tầng',
          'Lên kế hoạch đào tạo 50 cán bộ vận hành',
          'Mục tiêu hoàn thành cuối tháng'
        ],
        actionItems: [
          {
            item: 'Hoàn thiện hệ thống giám sát giao thông',
            assignee: 'Anh Minh',
            deadline: '2024-01-31',
            priority: 'high'
          },
          {
            item: 'Chuẩn bị báo cáo ngân sách bổ sung',
            assignee: 'Chị Lan',
            deadline: '2024-01-25',
            priority: 'high'
          },
          {
            item: 'Lên kế hoạch đào tạo nhân lực',
            assignee: 'Anh Tùng',
            deadline: '2024-01-28',
            priority: 'medium'
          }
        ],
        decisions: [
          'Phê duyệt việc bổ sung ngân sách 20 tỷ VNĐ',
          'Tổ chức đào tạo 50 cán bộ trong tháng tới',
          'Hoàn thành hệ thống vào cuối tháng'
        ],
        nextSteps: [
          'Họp kiểm tra tiến độ tuần tới',
          'Chuẩn bị tài liệu đào tạo',
          'Báo cáo tiến độ cho lãnh đạo'
        ],
        sentiment: 'positive',
        topics: [
          { topic: 'Hệ thống giám sát', timeSpent: 40, importance: 95 },
          { topic: 'Ngân sách', timeSpent: 30, importance: 85 },
          { topic: 'Đào tạo nhân lực', timeSpent: 25, importance: 75 },
          { topic: 'Kế hoạch triển khai', timeSpent: 15, importance: 80 }
        ]
      },
      meetingMinutes: {
        meetingTitle: `Cuộc họp Smart City - Demo ${new Date().toLocaleDateString('vi-VN')}`,
        date: new Date().toLocaleDateString('vi-VN'),
        startTime: '14:00',
        endTime: '14:30',
        location: 'Phòng họp Demo',
        chairman: 'Chủ tọa cuộc họp',
        secretary: 'AI Secretary',
        attendees: ['Anh Minh', 'Chị Lan', 'Anh Tùng', 'Chủ tọa'],
        agenda: [
          'Báo cáo tiến độ hệ thống giám sát',
          'Thảo luận ngân sách bổ sung',
          'Kế hoạch đào tạo nhân lực'
        ],
        discussions: [
          {
            topic: 'Hệ thống giám sát giao thông',
            speaker: 'Anh Minh',
            content: 'Đã hoàn thành 75% công việc, gặp một số khó khăn về tích hợp dữ liệu',
            duration: '12 phút'
          },
          {
            topic: 'Ngân sách bổ sung',
            speaker: 'Chị Lan',
            content: 'Cần 20 tỷ VNĐ để nâng cấp thiết bị và đảm bảo chất lượng',
            duration: '8 phút'
          }
        ],
        resolutions: [
          'Phê duyệt bổ sung ngân sách 20 tỷ VNĐ',
          'Hoàn thành hệ thống vào cuối tháng',
          'Bắt đầu đào tạo nhân lực từ tuần tới'
        ],
        taskAssignments: [
          {
            task: 'Hoàn thiện hệ thống giám sát giao thông',
            assignee: 'Anh Minh',
            deadline: '31/01/2024',
            priority: 'urgent',
            status: 'pending',
            description: 'Tập trung giải quyết vấn đề tích hợp dữ liệu và test hệ thống',
            resources: ['Team kỹ thuật', 'Server test', 'Dữ liệu mẫu']
          },
          {
            task: 'Chuẩn bị báo cáo ngân sách chi tiết',
            assignee: 'Chị Lan',
            deadline: '25/01/2024',
            priority: 'high',
            status: 'pending',
            description: 'Phân tích chi tiết các khoản chi và lý do cần bổ sung',
            resources: ['Dữ liệu tài chính', 'Báo giá thiết bị']
          }
        ],
        nextMeetingDate: '25/01/2024',
        attachments: ['Demo-transcript.txt', 'AI-analysis.pdf']
      }
    };
    
    setMeetings(prev => [newMeeting, ...prev]);
    setCurrentMeeting(newMeeting);
    
    toast({
      title: "Demo: Phân tích hoàn tất!",
      description: "AI đã tạo biên bản họp và phân công công việc tự động.",
      duration: 5000,
    });
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m ${secs}s`;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-destructive';
      case 'medium': return 'text-warning';
      case 'low': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-success';
      case 'negative': return 'text-destructive';
      case 'neutral': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live':
        return <Badge className="bg-destructive animate-pulse">Đang họp</Badge>;
      case 'processing':
        return <Badge variant="secondary">Đang xử lý</Badge>;
      case 'completed':
        return <Badge className="bg-success">Hoàn thành</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const createNewTask = () => {
    if (!currentMeeting?.meetingMinutes) return;
    
    const newTaskItem = {
      task: newTask.title,
      assignee: newTask.assignee,
      deadline: newTask.deadline,
      priority: newTask.priority,
      status: 'pending' as const,
      description: newTask.description,
      resources: []
    };
    
    const updatedMeeting = {
      ...currentMeeting,
      meetingMinutes: {
        ...currentMeeting.meetingMinutes,
        taskAssignments: [...currentMeeting.meetingMinutes.taskAssignments, newTaskItem]
      }
    };
    
    setCurrentMeeting(updatedMeeting);
    setMeetings(prev => prev.map(m => m.id === currentMeeting.id ? updatedMeeting : m));
    
    // Reset form
    setNewTask({
      title: '',
      description: '',
      assignee: '',
      deadline: '',
      priority: 'medium'
    });
    setShowCreateTask(false);
    
    toast({
      title: "Công việc đã được tạo!",
      description: `Đã phân công "${newTask.title}" cho ${newTask.assignee}`,
    });
  };

  const exportMeetingMinutes = (meeting: MeetingData) => {
    if (!meeting.meetingMinutes) return;
    
    const content = `
BIÊN BẢN HỌP
${meeting.meetingMinutes.meetingTitle}

Thời gian: ${meeting.meetingMinutes.date}, ${meeting.meetingMinutes.startTime} - ${meeting.meetingMinutes.endTime}
Địa điểm: ${meeting.meetingMinutes.location}
Chủ tọa: ${meeting.meetingMinutes.chairman}
Thư ký: ${meeting.meetingMinutes.secretary}

THÀNH PHẦN THAM DỰ:
${meeting.meetingMinutes.attendees.map((p, i) => `${i + 1}. ${p}`).join('\n')}

CHƯƠNG TRÌNH NGHỊ SỰ:
${meeting.meetingMinutes.agenda.map((item, i) => `${i + 1}. ${item}`).join('\n')}

NỘI DUNG THẢO LUẬN:
${meeting.meetingMinutes.discussions.map(d => `
- Chủ đề: ${d.topic}
- Người báo cáo: ${d.speaker}  
- Nội dung: ${d.content}
- Thời gian: ${d.duration}
`).join('\n')}

NGHỊ QUYẾT:
${meeting.meetingMinutes.resolutions.map((r, i) => `${i + 1}. ${r}`).join('\n')}

PHÂN CÔNG CÔNG VIỆC:
${meeting.meetingMinutes.taskAssignments.map((task, i) => `
${i + 1}. ${task.task}
   - Người thực hiện: ${task.assignee}
   - Hạn chót: ${task.deadline}
   - Mức độ ưu tiên: ${task.priority}
   - Mô tả: ${task.description}
`).join('\n')}

Cuộc họp kết thúc lúc ${meeting.meetingMinutes.endTime}.
Cuộc họp tiếp theo: ${meeting.meetingMinutes.nextMeetingDate}

                                    CHỦ TỌA                    THƯ KÝ
                               ${meeting.meetingMinutes.chairman}      ${meeting.meetingMinutes.secretary}
    `;
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bien-ban-hop-${meeting.date}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Xuất biên bản thành công!",
      description: "File biên bản đã được tải về máy của bạn.",
    });
  };

  useEffect(() => {
    return () => {
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              AI Meeting Intelligence
            </h1>
            <p className="text-muted-foreground text-lg">
              Phân tích nội dung cuộc họp và tạo tóm tắt tự động bằng AI
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Lịch họp
            </Button>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => currentMeeting && exportMeetingMinutes(currentMeeting)}
              disabled={!currentMeeting?.meetingMinutes}
            >
              <Download className="w-4 h-4" />
              Xuất biên bản
            </Button>
            <Button className="gap-2">
              <Settings className="w-4 h-4" />
              Cài đặt AI
            </Button>
          </div>
        </div>

        {/* Recording Controls */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  {!isRecording ? (
                    <Button 
                      onClick={startRecording}
                      disabled={isProcessing}
                      className="gap-2 bg-destructive hover:bg-destructive/90"
                    >
                      <Mic className="w-4 h-4" />
                      Bắt đầu ghi họp
                    </Button>
                  ) : (
                    <Button 
                      onClick={stopRecording}
                      variant="outline"
                      className="gap-2"
                    >
                      <Square className="w-4 h-4" />
                      Dừng ghi
                    </Button>
                  )}
                  
                  {isProcessing && (
                    <Button disabled className="gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Đang phân tích...
                    </Button>
                  )}
                </div>
                
                {isRecording && (
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">
                      {formatTime(recordingTime)}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>AI đang lắng nghe</span>
                </div>
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4" />
                  <span>Phân tích real-time</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Meeting Analytics Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Tổng quan</TabsTrigger>
            <TabsTrigger value="meetings">Cuộc họp</TabsTrigger>
            <TabsTrigger value="analysis">Phân tích AI</TabsTrigger>
            <TabsTrigger value="minutes">Biên bản</TabsTrigger>
            <TabsTrigger value="tasks">Công việc</TabsTrigger>
            <TabsTrigger value="insights">Thông tin</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Cuộc họp tuần này</p>
                      <p className="text-2xl font-bold text-primary">12</p>
                      <p className="text-sm text-success">+2 so với tuần trước</p>
                    </div>
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Giờ họp tiết kiệm</p>
                      <p className="text-2xl font-bold text-success">24h</p>
                      <p className="text-sm text-success">Nhờ AI summary</p>
                    </div>
                    <Clock className="w-8 h-8 text-success" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Công việc tạo ra</p>
                      <p className="text-2xl font-bold text-warning">89</p>
                      <p className="text-sm text-warning">Từ AI analysis</p>
                    </div>
                    <Target className="w-8 h-8 text-warning" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Độ chính xác AI</p>
                      <p className="text-2xl font-bold text-blue-600">94.2%</p>
                      <p className="text-sm text-success">Transcription</p>
                    </div>
                    <Brain className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="meetings" className="space-y-6">
            <div className="space-y-4">
              {meetings.map((meeting) => (
                <Card key={meeting.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{meeting.title}</h3>
                        <p className="text-muted-foreground text-sm">
                          {meeting.date} • {meeting.duration} • {meeting.participants.length} người tham gia
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        {getStatusBadge(meeting.status)}
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setCurrentMeeting(meeting)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Xem chi tiết
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {meeting.participants.join(', ')}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            {currentMeeting?.summary && (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" />
                        Phân tích chủ đề
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {currentMeeting.summary.topics.map((topic, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{topic.topic}</span>
                            <span className="text-sm text-muted-foreground">{topic.timeSpent}%</span>
                          </div>
                          <Progress value={topic.importance} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Tâm trạng cuộc họp
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center p-6">
                        <div className={`text-4xl font-bold mb-2 ${getSentimentColor(currentMeeting.summary.sentiment)}`}>
                          {currentMeeting.summary.sentiment === 'positive' ? '😊' : 
                           currentMeeting.summary.sentiment === 'negative' ? '😔' : '😐'}
                        </div>
                        <p className="text-lg font-medium capitalize">
                          {currentMeeting.summary.sentiment === 'positive' ? 'Tích cực' :
                           currentMeeting.summary.sentiment === 'negative' ? 'Tiêu cực' : 'Trung tính'}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Phân tích từ giọng nói và từ ngữ
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Điểm chính của cuộc họp
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {currentMeeting.summary.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          <TabsContent value="minutes" className="space-y-6">
            {currentMeeting?.meetingMinutes && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ClipboardList className="h-5 w-5" />
                      Biên bản cuộc họp
                    </div>
                    <Button 
                      onClick={() => exportMeetingMinutes(currentMeeting)}
                      className="gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Xuất biên bản
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Meeting Header Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-accent/20 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Cuộc họp</Label>
                        <p className="font-semibold">{currentMeeting.meetingMinutes.meetingTitle}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Thời gian</Label>
                        <p>{currentMeeting.meetingMinutes.date}, {currentMeeting.meetingMinutes.startTime} - {currentMeeting.meetingMinutes.endTime}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Địa điểm</Label>
                        <p>{currentMeeting.meetingMinutes.location}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Chủ tọa</Label>
                        <p className="font-semibold">{currentMeeting.meetingMinutes.chairman}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Thư ký</Label>
                        <p>{currentMeeting.meetingMinutes.secretary}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Số người tham dự</Label>
                        <p>{currentMeeting.meetingMinutes.attendees.length} người</p>
                      </div>
                    </div>
                  </div>

                  {/* Attendees */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      Thành phần tham dự
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {currentMeeting.meetingMinutes.attendees.map((attendee, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                          <CheckCircle className="w-4 h-4 text-success" />
                          <span>{attendee}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Agenda */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Chương trình nghị sự
                    </h4>
                    <div className="space-y-2">
                      {currentMeeting.meetingMinutes.agenda.map((item, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                          <span className="font-medium text-primary">{index + 1}.</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Discussions */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Nội dung thảo luận
                    </h4>
                    <div className="space-y-4">
                      {currentMeeting.meetingMinutes.discussions.map((discussion, index) => (
                        <div key={index} className="p-4 border rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <h5 className="font-medium text-primary">{discussion.topic}</h5>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>👤 {discussion.speaker}</span>
                              <span>⏱️ {discussion.duration}</span>
                            </div>
                          </div>
                          <p className="text-muted-foreground">{discussion.content}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Resolutions */}
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Nghị quyết
                    </h4>
                    <div className="space-y-2">
                      {currentMeeting.meetingMinutes.resolutions.map((resolution, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-success/10 border border-success/20 rounded-lg">
                          <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                          <span>{resolution}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Meeting */}
                  {currentMeeting.meetingMinutes.nextMeetingDate && (
                    <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                      <div className="flex items-center gap-2 text-primary font-medium">
                        <Calendar className="w-4 h-4" />
                        Cuộc họp tiếp theo: {currentMeeting.meetingMinutes.nextMeetingDate}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="tasks" className="space-y-6">
            {currentMeeting?.meetingMinutes && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Phân công công việc</h3>
                  <Dialog open={showCreateTask} onOpenChange={setShowCreateTask}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <PlusCircle className="w-4 h-4" />
                        Tạo công việc mới
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Tạo công việc mới từ cuộc họp</DialogTitle>
                        <DialogDescription>
                          AI sẽ hỗ trợ tạo công việc dựa trên nội dung thảo luận
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="task-title">Tên công việc</Label>
                          <Input
                            id="task-title"
                            value={newTask.title}
                            onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                            placeholder="Nhập tên công việc..."
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="task-description">Mô tả chi tiết</Label>
                          <Textarea
                            id="task-description"
                            value={newTask.description}
                            onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                            placeholder="Mô tả chi tiết công việc..."
                            rows={3}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="assignee">Người thực hiện</Label>
                            <Select onValueChange={(value) => setNewTask({...newTask, assignee: value})}>
                              <SelectTrigger>
                                <SelectValue placeholder="Chọn người thực hiện" />
                              </SelectTrigger>
                              <SelectContent>
                                {currentMeeting.meetingMinutes.attendees.map((attendee) => (
                                  <SelectItem key={attendee} value={attendee}>
                                    {attendee}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <Label htmlFor="priority">Mức độ ưu tiên</Label>
                            <Select onValueChange={(value: any) => setNewTask({...newTask, priority: value})}>
                              <SelectTrigger>
                                <SelectValue placeholder="Chọn mức độ" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="urgent">🔴 Khẩn cấp</SelectItem>
                                <SelectItem value="high">🟡 Cao</SelectItem>
                                <SelectItem value="medium">🟢 Trung bình</SelectItem>
                                <SelectItem value="low">⚪ Thấp</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div>
                          <Label htmlFor="deadline">Hạn chót</Label>
                          <Input
                            id="deadline"
                            type="date"
                            value={newTask.deadline}
                            onChange={(e) => setNewTask({...newTask, deadline: e.target.value})}
                          />
                        </div>

                        <div className="flex gap-3 pt-4">
                          <Button 
                            onClick={createNewTask}
                            disabled={!newTask.title || !newTask.assignee || !newTask.deadline}
                            className="gap-2"
                          >
                            <Zap className="w-4 h-4" />
                            Tạo công việc
                          </Button>
                          <Button variant="outline" onClick={() => setShowCreateTask(false)}>
                            Hủy
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="grid gap-4">
                  {currentMeeting.meetingMinutes.taskAssignments.map((task, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            task.priority === 'urgent' ? 'bg-destructive' :
                            task.priority === 'high' ? 'bg-warning' :
                            task.priority === 'medium' ? 'bg-success' : 'bg-muted-foreground'
                          }`} />
                          <h4 className="font-semibold">{task.task}</h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={
                            task.priority === 'urgent' ? 'destructive' :
                            task.priority === 'high' ? 'secondary' : 'outline'
                          }>
                            {task.priority === 'urgent' ? 'Khẩn cấp' :
                             task.priority === 'high' ? 'Cao' :
                             task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                          </Badge>
                          <Badge variant={task.status === 'completed' ? 'default' : 'secondary'}>
                            {task.status === 'pending' ? 'Chờ thực hiện' :
                             task.status === 'in-progress' ? 'Đang thực hiện' : 'Hoàn thành'}
                          </Badge>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-3">{task.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Người thực hiện:</span>
                          <p className="font-medium">{task.assignee}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Hạn chót:</span>
                          <p className="font-medium">{task.deadline}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Tài nguyên:</span>
                          <p className="font-medium">{task.resources.length > 0 ? task.resources.join(', ') : 'Chưa phân bổ'}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="actions" className="space-y-6">
            {currentMeeting?.summary && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Công việc cần làm
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentMeeting.summary.actionItems.map((action, index) => (
                      <div key={index} className="p-4 border rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{action.item}</h4>
                          <Badge 
                            variant={action.priority === 'high' ? 'destructive' : 
                                   action.priority === 'medium' ? 'secondary' : 'outline'}
                          >
                            {action.priority === 'high' ? 'Cao' :
                             action.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Người phụ trách:</span>
                            <p className="font-medium">{action.assignee}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Hạn chót:</span>
                            <p className="font-medium">{action.deadline}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Thống kê hiệu quả
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Tỷ lệ hoàn thành công việc</span>
                      <span className="text-sm font-medium">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Hiệu quả thời gian họp</span>
                      <span className="text-sm font-medium">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Mức độ tham gia</span>
                      <span className="text-sm font-medium">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Gợi ý AI
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        Nên giảm thời gian thảo luận chủ đề phụ để tập trung vào mục tiêu chính
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        Tỷ lệ hoàn thành công việc từ cuộc họp trước rất cao (94%)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        Khuyến nghị tăng thời gian cho Q&A để cải thiện sự hiểu biết
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}