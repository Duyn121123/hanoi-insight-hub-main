import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Users, 
  Truck, 
  Heart, 
  Shield, 
  Flame, 
  Leaf, 
  Clock, 
  MapPin,
  Phone,
  Radio,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Activity,
  Target,
  Zap,
  Eye
} from 'lucide-react';

interface PlaybookStep {
  id: string;
  title: string;
  description: string;
  department: string;
  duration: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  dependencies?: string[];
  resources: {
    personnel: number;
    vehicles: number;
    equipment: string[];
  };
  communications: {
    internal: string[];
    external: string[];
  };
  checkpoints: string[];
}

interface DetailedPlaybook {
  id: string;
  name: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  estimatedDuration: string;
  departments: string[];
  objectives: string[];
  riskFactors: string[];
  steps: PlaybookStep[];
  escalationProtocol: {
    trigger: string;
    action: string;
    authority: string;
  }[];
}

const detailedPlaybooks: DetailedPlaybook[] = [
  {
    id: 'TRAFFIC_ACCIDENT',
    name: 'Tai nạn giao thông có thương vong',
    description: 'Quy trình ứng phó cho các vụ tai nạn giao thông nghiêm trọng có thương vong và ảnh hưởng giao thông',
    severity: 'critical',
    estimatedDuration: '2-4 giờ',
    departments: ['traffic', 'health', 'police'],
    objectives: [
      'Cứu chữa và bảo vệ tính mạng con người',
      'Bảo toàn hiện trường phục vụ điều tra',
      'Khôi phục giao thông nhanh nhất có thể',
      'Phòng ngừa tai nạn thứ phát'
    ],
    riskFactors: [
      'Nguy cơ cháy nổ từ nhiên liệu',
      'Tai nạn thứ phát do ùn tắc',
      'Thương vong có thể tăng nếu không xử lý kịp thời',
      'Ảnh hưởng đến giao thông đô thị'
    ],
    escalationProtocol: [
      {
        trigger: 'Trên 5 người thương vong',
        action: 'Kích hoạt tình trạng khẩn cấp cấp thành phố',
        authority: 'Phó Chủ tịch UBND thành phố'
      },
      {
        trigger: 'Ùn tắc giao thông trên 2 giờ',
        action: 'Huy động thêm lực lượng CSGT từ các quận lân cận',
        authority: 'Giám đốc Sở GTVT'
      }
    ],
    steps: [
      {
        id: 'STEP_1',
        title: 'Tiếp nhận và xác minh thông tin',
        description: 'Tiếp nhận cuộc gọi báo cáo, xác minh thông tin ban đầu và đánh giá mức độ nghiêm trọng',
        department: 'police',
        duration: '2-5 phút',
        priority: 'critical',
        resources: {
          personnel: 2,
          vehicles: 0,
          equipment: ['Hệ thống thông tin chỉ huy', 'Radio liên lạc']
        },
        communications: {
          internal: ['Trung tâm chỉ huy 113', 'Trung tâm y tế cấp cứu', 'CSGT khu vực'],
          external: ['Người báo tin', 'Camera giám sát giao thông']
        },
        checkpoints: [
          'Xác định vị trí chính xác',
          'Đánh giá số lượng phương tiện và người bị nạn',
          'Đánh giá mức độ ảnh hưởng giao thông',
          'Xác định nguy cơ cháy nổ hoặc chất độc hại'
        ]
      },
      {
        id: 'STEP_2',
        title: 'Triển khai lực lượng ứng phó',
        description: 'Điều động các lực lượng phù hợp đến hiện trường theo thứ tự ưu tiên',
        department: 'police',
        duration: '5-10 phút',
        priority: 'critical',
        dependencies: ['STEP_1'],
        resources: {
          personnel: 8,
          vehicles: 3,
          equipment: ['Xe CSGT', 'Xe cấp cứu', 'Thiết bị phong tỏa']
        },
        communications: {
          internal: ['Đội CSGT gần nhất', 'Xe cấp cứu 115', 'Đội điều tra'],
          external: ['Người dân tại hiện trường', 'Phương tiện truyền thông']
        },
        checkpoints: [
          'Lực lượng CSGT có mặt đầu tiên',
          'Xe cấp cứu đến hiện trường',
          'Thiết lập vành đai an toàn',
          'Liên lạc với trung tâm chỉ huy'
        ]
      },
      {
        id: 'STEP_3',
        title: 'Cấp cứu và bảo vệ hiện trường',
        description: 'Thực hiện cấp cứu nạn nhân và bảo vệ hiện trường để điều tra',
        department: 'health',
        duration: '30-60 phút',
        priority: 'critical',
        dependencies: ['STEP_2'],
        resources: {
          personnel: 12,
          vehicles: 4,
          equipment: ['Thiết bị y tế cấp cứu', 'Xe cứu thương', 'Băng cá nhân']
        },
        communications: {
          internal: ['Bệnh viện tiếp nhận', 'Bác sĩ trực', 'Điều phối y tế'],
          external: ['Gia đình nạn nhân', 'Báo chí']
        },
        checkpoints: [
          'Đánh giá tình trạng nạn nhân',
          'Thực hiện sơ cứu tại chỗ',
          'Chuyển viện những ca nghiêm trọng',
          'Ghi nhận đầy đủ thông tin y tế'
        ]
      },
      {
        id: 'STEP_4',
        title: 'Điều tiết và khôi phục giao thông',
        description: 'Thiết lập luồng giao thông tạm thời và khôi phục hoàn toàn sau khi xử lý xong',
        department: 'traffic',
        duration: '1-3 giờ',
        priority: 'high',
        dependencies: ['STEP_3'],
        resources: {
          personnel: 15,
          vehicles: 5,
          equipment: ['Biển báo giao thông', 'Đèn cảnh báo', 'Xe cẩu']
        },
        communications: {
          internal: ['Trung tâm điều hành giao thông', 'CSGT các tuyến phố'],
          external: ['Phương tiện tham gia giao thông', 'Ứng dụng giao thông']
        },
        checkpoints: [
          'Thiết lập đường tránh',
          'Thông báo tình hình giao thông',
          'Dọn dẹp hiện trường',
          'Khôi phục giao thông bình thường'
        ]
      },
      {
        id: 'STEP_5',
        title: 'Điều tra và báo cáo',
        description: 'Tiến hành điều tra nguyên nhân và lập báo cáo tổng hợp',
        department: 'police',
        duration: '2-4 giờ',
        priority: 'medium',
        dependencies: ['STEP_4'],
        resources: {
          personnel: 6,
          vehicles: 2,
          equipment: ['Thiết bị đo đạc', 'Camera', 'Máy tính xách tay']
        },
        communications: {
          internal: ['Phòng điều tra', 'Lãnh đạo Công an'],
          external: ['Đại diện bảo hiểm', 'Gia đình các bên']
        },
        checkpoints: [
          'Thu thập bằng chứng tại hiện trường',
          'Lấy lời khai nhân chứng',
          'Phân tích nguyên nhân',
          'Hoàn thành báo cáo điều tra'
        ]
      }
    ]
  },
  {
    id: 'FIRE_INCIDENT',
    name: 'Cháy nổ có thương vong',
    description: 'Quy trình ứng phó cho các vụ cháy nổ tại khu dân cư, tòa nhà có nguy cơ thương vong',
    severity: 'critical',
    estimatedDuration: '3-6 giờ',
    departments: ['fire', 'health', 'police', 'traffic'],
    objectives: [
      'Cứu người mắc kẹt và hạn chế thương vong',
      'Dập tắt đám cháy và ngăn lan rộng',
      'Sơ tán dân cư khu vực nguy hiểm',
      'Bảo vệ tài sản và cơ sở hạ tầng'
    ],
    riskFactors: [
      'Nguy cơ sập đổ công trình',
      'Lan rộng sang các tòa nhà lân cận',
      'Khói độc ảnh hưởng sức khỏe',
      'Nguy cơ nổ từ gas hoặc hóa chất'
    ],
    escalationProtocol: [
      {
        trigger: 'Cháy lan rộng trên 1000m²',
        action: 'Huy động lực lượng cứu hỏa toàn thành phố',
        authority: 'Giám đốc Sở Công an'
      },
      {
        trigger: 'Cần sơ tán trên 1000 người',
        action: 'Kích hoạt kế hoạch ứng phó khẩn cấp',
        authority: 'Chủ tịch UBND thành phố'
      }
    ],
    steps: [
      {
        id: 'FIRE_STEP_1',
        title: 'Phát hiện và báo động',
        description: 'Tiếp nhận thông tin cháy, xác minh và đánh giá quy mô ban đầu',
        department: 'fire',
        duration: '1-3 phút',
        priority: 'critical',
        resources: {
          personnel: 3,
          vehicles: 0,
          equipment: ['Hệ thống báo cháy', 'Radio chuyên dụng']
        },
        communications: {
          internal: ['Trung tâm chữa cháy 114', 'Đội cứu hỏa gần nhất'],
          external: ['Người phát hiện', 'Bảo vệ tòa nhà']
        },
        checkpoints: [
          'Xác định địa chỉ chính xác',
          'Đánh giá quy mô đám cháy',
          'Xác định loại công trình',
          'Đánh giá nguy cơ lan rộng'
        ]
      },
      {
        id: 'FIRE_STEP_2',
        title: 'Triển khai lực lượng chữa cháy',
        description: 'Điều động xe cứu hỏa và lực lượng chuyên nghiệp đến hiện trường',
        department: 'fire',
        duration: '5-15 phút',
        priority: 'critical',
        dependencies: ['FIRE_STEP_1'],
        resources: {
          personnel: 25,
          vehicles: 6,
          equipment: ['Xe chữa cháy', 'Thang nâng', 'Thiết bị cứu nạn']
        },
        communications: {
          internal: ['Các đội cứu hỏa', 'Trung tâm chỉ huy', 'Y tế cấp cứu'],
          external: ['Quản lý tòa nhà', 'Cư dân']
        },
        checkpoints: [
          'Xe cứu hỏa đầu tiên có mặt',
          'Thiết lập trạm chỉ huy tại chỗ',
          'Đánh giá lại tình hình cháy',
          'Yêu cầu hỗ trợ thêm nếu cần'
        ]
      },
      {
        id: 'FIRE_STEP_3',
        title: 'Cứu nạn và sơ tán',
        description: 'Tìm kiếm cứu nạn người mắc kẹt và sơ tán dân cư vùng nguy hiểm',
        department: 'fire',
        duration: '30-90 phút',
        priority: 'critical',
        dependencies: ['FIRE_STEP_2'],
        resources: {
          personnel: 20,
          vehicles: 4,
          equipment: ['Thiết bị cứu nạn', 'Mặt nạ phòng độc', 'Thang cứu hộ']
        },
        communications: {
          internal: ['Đội tìm kiếm cứu nạn', 'Y tế cấp cứu'],
          external: ['Người dân', 'Gia đình nạn nhân']
        },
        checkpoints: [
          'Xác định số người cần cứu',
          'Thiết lập đường thoát hiểm an toàn',
          'Hoàn thành sơ tán khu vực nguy hiểm',
          'Đếm và kiểm tra danh sách người thoát nạn'
        ]
      }
    ]
  },
  {
    id: 'ENVIRONMENTAL_INCIDENT',
    name: 'Sự cố môi trường nghiêm trọng',
    description: 'Quy trình ứng phó cho các sự cố ô nhiễm môi trường, rò rỉ hóa chất độc hại',
    severity: 'high',
    estimatedDuration: '6-12 giờ',
    departments: ['environment', 'health', 'police'],
    objectives: [
      'Cách ly và ngăn chặn nguồn ô nhiễm',
      'Bảo vệ sức khỏe cộng đồng',
      'Giám sát và đánh giá tác động',
      'Khắc phục và phục hồi môi trường'
    ],
    riskFactors: [
      'Lan rộng ô nhiễm qua không khí, nước',
      'Ảnh hưởng sức khỏe dài hạn',
      'Tác động đến hệ sinh thái',
      'Hoảng loạn trong cộng đồng'
    ],
    escalationProtocol: [
      {
        trigger: 'Ô nhiễm lan rộng ra ngoài bán kính 5km',
        action: 'Thông báo cho các tỉnh lân cận',
        authority: 'Bộ Tài nguyên và Môi trường'
      },
      {
        trigger: 'Phát hiện chất độc hại cấp độ nguy hiểm',
        action: 'Sơ tán khẩn cấp toàn bộ khu vực',
        authority: 'Ủy ban Quốc gia Tìm kiếm Cứu nạn'
      }
    ],
    steps: [
      {
        id: 'ENV_STEP_1',
        title: 'Phát hiện và cảnh báo sớm',
        description: 'Phát hiện sự cố môi trường và đánh giá mức độ nghiêm trọng ban đầu',
        department: 'environment',
        duration: '10-30 phút',
        priority: 'high',
        resources: {
          personnel: 5,
          vehicles: 2,
          equipment: ['Thiết bị đo môi trường', 'Máy đo khí độc']
        },
        communications: {
          internal: ['Sở TN&MT', 'Trung tâm quan trắc'],
          external: ['Cơ sở gây ô nhiễm', 'Người dân khu vực']
        },
        checkpoints: [
          'Xác định nguồn và loại ô nhiễm',
          'Đo nồng độ chất ô nhiễm',
          'Đánh giá phạm vi ảnh hưởng',
          'Dự báo xu hướng lan rộng'
        ]
      }
    ]
  }
];

const getDepartmentInfo = (deptId: string) => {
  const departments = {
    'traffic': { name: 'Giao thông', icon: Truck, color: 'bg-blue-500' },
    'health': { name: 'Y tế', icon: Heart, color: 'bg-red-500' },
    'police': { name: 'Công an', icon: Shield, color: 'bg-green-500' },
    'fire': { name: 'Phòng cháy', icon: Flame, color: 'bg-orange-500' },
    'environment': { name: 'Môi trường', icon: Leaf, color: 'bg-emerald-500' }
  };
  return departments[deptId as keyof typeof departments] || { name: 'Khác', icon: Users, color: 'bg-gray-500' };
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical': return 'bg-red-500';
    case 'high': return 'bg-orange-500';
    case 'medium': return 'bg-yellow-500';
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

interface DetailedIncidentPlaybookProps {
  incident?: {
    id: string;
    type: string;
    location: string;
    priority: string;
    status: string;
    startTime: string;
    departments: string[];
    description: string;
  };
}

export default function DetailedIncidentPlaybook({ incident }: DetailedIncidentPlaybookProps) {
  const [selectedPlaybook, setSelectedPlaybook] = useState<DetailedPlaybook | null>(null);

  // Match incident type to playbook
  const getRelevantPlaybook = (incidentType: string) => {
    if (incidentType.includes('tai nạn') || incidentType.includes('giao thông')) {
      return detailedPlaybooks.find(p => p.id === 'TRAFFIC_ACCIDENT');
    }
    if (incidentType.includes('cháy')) {
      return detailedPlaybooks.find(p => p.id === 'FIRE_INCIDENT');
    }
    if (incidentType.includes('môi trường')) {
      return detailedPlaybooks.find(p => p.id === 'ENVIRONMENTAL_INCIDENT');
    }
    return detailedPlaybooks[0]; // Default fallback
  };

  const playbook = incident ? getRelevantPlaybook(incident.type) : selectedPlaybook;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Eye className="h-4 w-4 mr-1" />
          Chi tiết
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {incident ? `Kịch bản ứng phó: ${incident.type}` : 'Kịch bản ứng phó chi tiết'}
          </DialogTitle>
          <DialogDescription>
            Quy trình phối hợp liên ngành chi tiết và trực quan
          </DialogDescription>
        </DialogHeader>

        {!playbook && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {detailedPlaybooks.map((pb) => (
              <Card key={pb.id} className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => setSelectedPlaybook(pb)}>
                <CardHeader>
                  <CardTitle className="text-lg">{pb.name}</CardTitle>
                  <Badge variant="secondary" className={`w-fit ${getPriorityColor(pb.severity)} text-white`}>
                    {pb.severity === 'critical' ? 'Nghiêm trọng' : 
                     pb.severity === 'high' ? 'Cao' : 
                     pb.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{pb.description}</p>
                  <div className="text-sm">
                    <p><strong>Thời gian:</strong> {pb.estimatedDuration}</p>
                    <p><strong>Các ngành:</strong> {pb.departments.length} ngành</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {playbook && (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Mức độ nghiêm trọng</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge className={`${getPriorityColor(playbook.severity)} text-white`}>
                    {playbook.severity === 'critical' ? 'Nghiêm trọng' : 
                     playbook.severity === 'high' ? 'Cao' : 
                     playbook.severity === 'medium' ? 'Trung bình' : 'Thấp'}
                  </Badge>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Thời gian ước tính</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{playbook.estimatedDuration}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Các ngành tham gia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {playbook.departments.map((deptId) => {
                      const dept = getDepartmentInfo(deptId);
                      const Icon = dept.icon;
                      return (
                        <Badge key={deptId} variant="outline" className="text-xs">
                          <Icon className="h-3 w-3 mr-1" />
                          {dept.name}
                        </Badge>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="objectives" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="objectives">Mục tiêu</TabsTrigger>
                <TabsTrigger value="risks">Rủi ro</TabsTrigger>
                <TabsTrigger value="workflow">Quy trình</TabsTrigger>
                <TabsTrigger value="escalation">Nâng cấp</TabsTrigger>
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
              </TabsList>

              <TabsContent value="objectives" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Mục tiêu chính
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {playbook.objectives.map((objective, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-accent rounded-lg">
                          <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <span className="text-sm">{objective}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="risks" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      Yếu tố rủi ro
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {playbook.riskFactors.map((risk, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 border-l-4 border-orange-500 bg-orange-50">
                          <AlertTriangle className="h-4 w-4 text-orange-500 mt-0.5" />
                          <span className="text-sm">{risk}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="workflow" className="space-y-4">
                <div className="space-y-6">
                  {playbook.steps.map((step, index) => (
                    <Card key={step.id} className="relative">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4">
                            <div className={`w-10 h-10 ${getPriorityColor(step.priority)} text-white rounded-full flex items-center justify-center font-bold`}>
                              {index + 1}
                            </div>
                            <div>
                              <CardTitle className="text-lg">{step.title}</CardTitle>
                              <CardDescription>{step.description}</CardDescription>
                              <div className="flex items-center gap-4 mt-2">
                                <Badge variant="outline">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {step.duration}
                                </Badge>
                                <Badge variant="secondary">
                                  {getDepartmentInfo(step.department).name}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* Resources */}
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              Tài nguyên cần thiết
                            </h4>
                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="font-medium">Nhân sự:</span> {step.resources.personnel} người
                              </div>
                              <div>
                                <span className="font-medium">Phương tiện:</span> {step.resources.vehicles} xe
                              </div>
                              <div>
                                <span className="font-medium">Thiết bị:</span>
                                <ul className="list-disc list-inside ml-2 mt-1">
                                  {step.resources.equipment.map((equip, idx) => (
                                    <li key={idx}>{equip}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          {/* Communications */}
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <Radio className="h-4 w-4" />
                              Liên lạc phối hợp
                            </h4>
                            <div className="space-y-3 text-sm">
                              <div>
                                <span className="font-medium text-blue-600">Nội bộ:</span>
                                <ul className="list-disc list-inside ml-2 mt-1">
                                  {step.communications.internal.map((comm, idx) => (
                                    <li key={idx}>{comm}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <span className="font-medium text-green-600">Bên ngoài:</span>
                                <ul className="list-disc list-inside ml-2 mt-1">
                                  {step.communications.external.map((comm, idx) => (
                                    <li key={idx}>{comm}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          {/* Checkpoints */}
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <CheckCircle className="h-4 w-4" />
                              Điểm kiểm tra
                            </h4>
                            <div className="space-y-2 text-sm">
                              {step.checkpoints.map((checkpoint, idx) => (
                                <div key={idx} className="flex items-start gap-2">
                                  <CheckCircle className="h-3 w-3 text-green-500 mt-1" />
                                  <span>{checkpoint}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                      
                      {/* Arrow to next step */}
                      {index < playbook.steps.length - 1 && (
                        <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2">
                          <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center">
                            <ArrowRight className="h-3 w-3" />
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="escalation" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      Quy trình nâng cấp
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {playbook.escalationProtocol.map((protocol, index) => (
                        <div key={index} className="border rounded-lg p-4">
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                              <h4 className="font-semibold text-red-600 mb-2">Điều kiện kích hoạt</h4>
                              <p className="text-sm">{protocol.trigger}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-orange-600 mb-2">Hành động</h4>
                              <p className="text-sm">{protocol.action}</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-blue-600 mb-2">Cấp thẩm quyền</h4>
                              <p className="text-sm">{protocol.authority}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="timeline" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Timeline thực hiện
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {playbook.steps.map((step, index) => (
                        <div key={step.id} className="flex items-center gap-4">
                          <div className="w-24 text-right text-sm font-medium">
                            {step.duration}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full ${getPriorityColor(step.priority)}`}></div>
                              <span className="font-medium">{step.title}</span>
                            </div>
                            <Progress value={100} className="mt-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}