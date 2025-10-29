import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock,
  Users,
  Car,
  Flame,
  Shield,
  Heart,
  Zap,
  Cloud,
  Navigation,
  Plus,
  Eye,
  CheckCircle,
  Radio,
  Megaphone
} from 'lucide-react';

interface Emergency {
  id: string;
  type: 'fire' | 'medical' | 'police' | 'natural' | 'accident' | 'security';
  title: string;
  description: string;
  location: string;
  coordinates: [number, number];
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'reported' | 'dispatched' | 'responding' | 'resolved';
  reportedAt: string;
  reportedBy: string;
  assignedUnits: string[];
  estimatedArrival?: string;
}

const emergencyTypes = [
  { id: 'fire', name: 'Cháy nổ', icon: Flame, color: 'text-red-500', hotline: '114' },
  { id: 'medical', name: 'Cấp cứu y tế', icon: Heart, color: 'text-pink-500', hotline: '115' },
  { id: 'police', name: 'An ninh trật tự', icon: Shield, color: 'text-blue-500', hotline: '113' },
  { id: 'natural', name: 'Thiên tai', icon: Cloud, color: 'text-gray-500', hotline: '1900 1234' },
  { id: 'accident', name: 'Tai nạn giao thông', icon: Car, color: 'text-orange-500', hotline: '113' },
  { id: 'security', name: 'An ninh mạng', icon: Zap, color: 'text-purple-500', hotline: '1900 5678' }
];

const mockEmergencies: Emergency[] = [
  {
    id: 'em001',
    type: 'fire',
    title: 'Cháy tại tòa nhà chung cư',
    description: 'Cháy lớn tại tầng 15 chung cư Sky City, có người mắc kẹt',
    location: 'Số 88 Láng Hạ, Đống Đa',
    coordinates: [21.0245, 105.8412],
    severity: 'critical',
    status: 'responding',
    reportedAt: '2024-08-05T15:30:00Z',
    reportedBy: 'Nguyễn Văn A (cư dân)',
    assignedUnits: ['Xe cứu hỏa PC-07', 'Xe thang PC-02', 'Xe cứu thương Y1-003'],
    estimatedArrival: '5 phút'
  },
  {
    id: 'em002',
    type: 'medical',
    title: 'Tai nạn giao thông nghiêm trọng',
    description: 'Va chạm giữa xe tải và xe máy, 2 người bị thương nặng',
    location: 'Ngã tư Láng - Giải Phóng',
    coordinates: [21.0147, 105.8369],
    severity: 'high',
    status: 'dispatched',
    reportedAt: '2024-08-05T15:45:00Z',
    reportedBy: 'Cảnh sát giao thông',
    assignedUnits: ['Xe cứu thương Y1-007', 'Xe cứu thương Y1-012'],
    estimatedArrival: '3 phút'
  },
  {
    id: 'em003',
    type: 'police',
    title: 'Báo cáo mất trộm',
    description: 'Trộm đột nhập cửa hàng điện thoại, lấy đi tài sản trị giá ~500 triệu',
    location: '245 Trần Duy Hưng, Cầu Giấy',
    coordinates: [21.0311, 105.7980],
    severity: 'medium',
    status: 'reported',
    reportedAt: '2024-08-05T16:00:00Z',
    reportedBy: 'Chủ cửa hàng',
    assignedUnits: []
  }
];

export default function EmergencyResponse() {
  const [emergencies, setEmergencies] = useState(mockEmergencies);
  const [selectedTab, setSelectedTab] = useState('dashboard');
  const [reportForm, setReportForm] = useState({
    type: '',
    location: '',
    description: '',
    severity: '',
    contactPhone: ''
  });

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <Badge className="bg-red-500 text-white">Khẩn cấp</Badge>;
      case 'high':
        return <Badge className="bg-orange-500 text-white">Cao</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-500 text-white">Trung bình</Badge>;
      default:
        return <Badge variant="outline">Thấp</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'reported':
        return <Badge variant="secondary">Đã báo cáo</Badge>;
      case 'dispatched':
        return <Badge className="bg-blue-500 text-white">Đã điều phái</Badge>;
      case 'responding':
        return <Badge className="bg-purple-500 text-white">Đang ứng cứu</Badge>;
      case 'resolved':
        return <Badge className="bg-green-500 text-white">Đã giải quyết</Badge>;
      default:
        return <Badge variant="outline">Không xác định</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    const typeConfig = emergencyTypes.find(t => t.id === type);
    if (!typeConfig) return AlertTriangle;
    return typeConfig.icon;
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate emergency report submission
    const newEmergency: Emergency = {
      id: `em${Date.now()}`,
      type: reportForm.type as any,
      title: `Báo cáo ${emergencyTypes.find(t => t.id === reportForm.type)?.name.toLowerCase()}`,
      description: reportForm.description,
      location: reportForm.location,
      coordinates: [21.0285 + Math.random() * 0.02, 105.8542 + Math.random() * 0.02],
      severity: reportForm.severity as any,
      status: 'reported',
      reportedAt: new Date().toISOString(),
      reportedBy: 'Người dân (qua app)',
      assignedUnits: []
    };
    
    setEmergencies([newEmergency, ...emergencies]);
    setReportForm({
      type: '',
      location: '',
      description: '',
      severity: '',
      contactPhone: ''
    });
    
    // Reset tab to show the reported emergency
    setSelectedTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Hệ thống ứng cứu khẩn cấp
            </h1>
            <p className="text-muted-foreground">
              Trung tâm điều phối và ứng cứu sự cố 24/7 thành phố Hà Nội
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="destructive" className="gap-2" size="lg">
              <Phone className="w-5 h-5" />
              Gọi khẩn cấp: 113
            </Button>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Báo cáo sự cố
            </Button>
          </div>
        </div>

        {/* Emergency Hotlines */}
        <Card className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <Phone className="w-5 h-5" />
              Đường dây nóng khẩn cấp
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {emergencyTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <div key={type.id} className="text-center p-3 bg-white/50 rounded-lg">
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${type.color}`} />
                    <p className="font-medium text-sm">{type.name}</p>
                    <p className="text-lg font-bold text-red-600">{type.hotline}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-red-500/10 border-red-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Sự cố đang xử lý</p>
                  <p className="text-2xl font-bold text-red-600">
                    {emergencies.filter(e => e.status === 'responding').length}
                  </p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-500/10 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Đội ứng cứu</p>
                  <p className="text-2xl font-bold text-blue-600">24</p>
                  <p className="text-sm text-success">18 đang sẵn sàng</p>
                </div>
                <Car className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-500/10 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Thời gian ứng cứu TB</p>
                  <p className="text-2xl font-bold text-green-600">4.2</p>
                  <p className="text-sm text-muted-foreground">phút</p>
                </div>
                <Clock className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-purple-500/10 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Báo cáo hôm nay</p>
                  <p className="text-2xl font-bold text-purple-600">37</p>
                  <p className="text-sm text-success">-12% so với hôm qua</p>
                </div>
                <Megaphone className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" className="gap-2">
              <AlertTriangle className="w-4 h-4" />
              Tình hình khẩn cấp
            </TabsTrigger>
            <TabsTrigger value="report" className="gap-2">
              <Plus className="w-4 h-4" />
              Báo cáo sự cố
            </TabsTrigger>
            <TabsTrigger value="units" className="gap-2">
              <Car className="w-4 h-4" />
              Đội ứng cứu
            </TabsTrigger>
            <TabsTrigger value="communications" className="gap-2">
              <Radio className="w-4 h-4" />
              Liên lạc
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Tình hình sự cố hiện tại</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {emergencies.map((emergency) => {
                    const Icon = getTypeIcon(emergency.type);
                    const typeConfig = emergencyTypes.find(t => t.id === emergency.type);
                    
                    return (
                      <div key={emergency.id} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <Icon className={`w-6 h-6 mt-1 ${typeConfig?.color || 'text-gray-500'}`} />
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h4 className="font-semibold">{emergency.title}</h4>
                                {getSeverityBadge(emergency.severity)}
                                {getStatusBadge(emergency.status)}
                              </div>
                              
                              <p className="text-sm text-muted-foreground mb-2">
                                {emergency.description}
                              </p>
                              
                              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  {emergency.location}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {new Date(emergency.reportedAt).toLocaleString('vi-VN')}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Users className="w-4 h-4" />
                                  {emergency.reportedBy}
                                </span>
                              </div>
                              
                              {emergency.assignedUnits.length > 0 && (
                                <div className="text-sm">
                                  <p className="font-medium">Đơn vị ứng cứu:</p>
                                  <p className="text-muted-foreground">{emergency.assignedUnits.join(', ')}</p>
                                  {emergency.estimatedArrival && (
                                    <p className="text-green-600 font-medium">ETA: {emergency.estimatedArrival}</p>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Navigation className="w-4 h-4" />
                            </Button>
                            {emergency.status !== 'resolved' && (
                              <Button size="sm">
                                Cập nhật
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="report" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Báo cáo sự cố mới</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleReportSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Loại sự cố</label>
                      <Select value={reportForm.type} onValueChange={(value) => setReportForm({...reportForm, type: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn loại sự cố" />
                        </SelectTrigger>
                        <SelectContent>
                          {emergencyTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Mức độ nghiêm trọng</label>
                      <Select value={reportForm.severity} onValueChange={(value) => setReportForm({...reportForm, severity: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn mức độ" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Thấp</SelectItem>
                          <SelectItem value="medium">Trung bình</SelectItem>
                          <SelectItem value="high">Cao</SelectItem>
                          <SelectItem value="critical">Khẩn cấp</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Địa điểm</label>
                    <Input
                      placeholder="Nhập địa chỉ cụ thể..."
                      value={reportForm.location}
                      onChange={(e) => setReportForm({...reportForm, location: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Mô tả chi tiết</label>
                    <Textarea
                      placeholder="Mô tả tình hình hiện tại..."
                      rows={4}
                      value={reportForm.description}
                      onChange={(e) => setReportForm({...reportForm, description: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Số điện thoại liên hệ</label>
                    <Input
                      placeholder="Nhập số điện thoại..."
                      value={reportForm.contactPhone}
                      onChange={(e) => setReportForm({...reportForm, contactPhone: e.target.value})}
                    />
                  </div>
                  
                  <div className="flex gap-4">
                    <Button type="submit" className="flex-1" size="lg">
                      Gửi báo cáo
                    </Button>
                    <Button type="button" variant="outline" size="lg">
                      Lưu nháp
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="units" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Trạng thái đội ứng cứu</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Car className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Quản lý đội ứng cứu</h3>
                  <p className="text-muted-foreground">
                    Tính năng theo dõi và điều phối đội ứng cứu đang được phát triển
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="communications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Hệ thống liên lạc</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Radio className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Trung tâm liên lạc</h3>
                  <p className="text-muted-foreground">
                    Hệ thống radio và liên lạc nội bộ đang được phát triển
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}