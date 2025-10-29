import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import logger from '@/utils/logger';
import { 
  FileText, 
  Plus,
  Edit, 
  Download, 
  Calendar as CalendarIcon,
  Clock,
  Settings,
  Play,
  Pause,
  Trash2,
  Copy,
  Eye,
  BarChart3,
  PieChart,
  TrendingUp,
  Filter
} from 'lucide-react';

interface CustomReport {
  id: string;
  name: string;
  description: string;
  type: 'scheduled' | 'ondemand' | 'automated';
  format: 'pdf' | 'excel' | 'csv' | 'powerpoint';
  frequency?: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  schedule?: {
    time: string;
    day?: string;
    date?: number;
  };
  dataSources: string[];
  filters: any[];
  status: 'active' | 'paused' | 'draft';
  lastGenerated?: string;
  nextRun?: string;
  createdBy: string;
  createdAt: string;
  recipients?: string[];
}

const mockReports: CustomReport[] = [
  {
    id: 'rpt001',
    name: 'Báo cáo tổng quan hàng tuần',
    description: 'Tổng hợp dữ liệu giao thông, môi trường và giáo dục theo tuần',
    type: 'scheduled',
    format: 'pdf',
    frequency: 'weekly',
    schedule: { time: '08:00', day: 'monday' },
    dataSources: ['traffic', 'environment', 'education'],
    filters: [],
    status: 'active',
    lastGenerated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'Nguyễn Văn A',
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    recipients: ['admin@hanoi.gov.vn', 'data@hanoi.gov.vn']
  },
  {
    id: 'rpt002',
    name: 'Phân tích chất lượng không khí',
    description: 'Báo cáo chi tiết về tình hình ô nhiễm không khí các quận',
    type: 'ondemand',
    format: 'excel',
    dataSources: ['environment'],
    filters: [{ field: 'district', operator: 'in', value: ['Hoàn Kiếm', 'Ba Đình'] }],
    status: 'active',
    lastGenerated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'Trần Thị B',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'rpt003',
    name: 'Dashboard giáo dục hàng tháng',
    description: 'Số liệu thống kê giáo dục, điểm số trung bình và phân tích xu hướng',
    type: 'automated',
    format: 'powerpoint',
    frequency: 'monthly',
    schedule: { time: '07:30', date: 1 },
    dataSources: ['education'],
    filters: [],
    status: 'paused',
    lastGenerated: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000).toISOString(),
    nextRun: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdBy: 'Lê Văn C',
    createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    recipients: ['education@hanoi.gov.vn']
  }
];

const reportTemplates = [
  {
    id: 'template1',
    name: 'Báo cáo tổng quan',
    description: 'Template chuẩn cho báo cáo tổng quan đa lĩnh vực',
    preview: 'Trang bìa + Tóm tắt + Biểu đồ chính + Phân tích + Khuyến nghị',
    icon: FileText,
    type: 'comprehensive'
  },
  {
    id: 'template2', 
    name: 'Dashboard đơn giản',
    description: 'Giao diện trực quan với các KPI chính',
    preview: 'Tiêu đề + KPI cards + 2-3 biểu đồ chính + Chú thích',
    icon: BarChart3,
    type: 'dashboard'
  },
  {
    id: 'template3',
    name: 'Phân tích chuyên sâu',
    description: 'Báo cáo chi tiết với phân tích thống kê nâng cao',
    preview: 'Phương pháp + Dữ liệu + Phân tích + Kết luận + Phụ lục',
    icon: TrendingUp,
    type: 'analytical'
  },
  {
    id: 'template4',
    name: 'Báo cáo đơn lĩnh vực',
    description: 'Tập trung vào một lĩnh vực cụ thể',
    preview: 'Tổng quan + Xu hướng + So sánh + Dự báo',
    icon: PieChart,
    type: 'focused'
  }
];

export default function CustomReports() {
  const [activeTab, setActiveTab] = useState('reports');
  const [selectedReport, setSelectedReport] = useState<CustomReport | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newReport, setNewReport] = useState({
    name: '',
    description: '',
    type: 'ondemand' as const,
    format: 'pdf' as const,
    frequency: 'weekly' as const,
    dataSources: [] as string[],
    schedule: { time: '08:00', day: 'monday' },
    recipients: [] as string[]
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'paused': return 'text-warning';
      case 'draft': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'scheduled': return 'Lập lịch';
      case 'ondemand': return 'Theo yêu cầu';
      case 'automated': return 'Tự động';
      default: return type;
    }
  };

  const handleGenerateReport = (reportId: string) => {
    logger.userAction('Generate report', { reportId });
    // Simulate report generation
  };

  const handleDeleteReport = (reportId: string) => {
    logger.userAction('Delete report', { reportId });
    // Handle delete
  };

  const handleCloneReport = (reportId: string) => {
    logger.userAction('Clone report', { reportId });
    // Handle clone
  };

  const tabs = [
    { id: 'reports', name: 'Báo cáo của tôi', icon: FileText },
    { id: 'create', name: 'Tạo báo cáo mới', icon: Plus },
    { id: 'templates', name: 'Mẫu báo cáo', icon: Settings }
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="border-b">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Reports List */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Báo cáo của tôi</h3>
              <p className="text-sm text-muted-foreground">
                Quản lý và theo dõi các báo cáo tùy chỉnh
              </p>
            </div>
            <Button onClick={() => setActiveTab('create')} className="gap-2">
              <Plus className="w-4 h-4" />
              Tạo báo cáo mới
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mockReports.map((report) => (
              <Card key={report.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base">{report.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {report.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={getStatusColor(report.status)}>
                        {report.status === 'active' ? 'Hoạt động' : 
                         report.status === 'paused' ? 'Tạm dừng' : 'Nháp'}
                      </Badge>
                      <Badge variant="outline">
                        {getTypeLabel(report.type)}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Định dạng</p>
                      <p className="font-medium">{report.format.toUpperCase()}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Tần suất</p>
                      <p className="font-medium">
                        {report.frequency ? 
                          (report.frequency === 'daily' ? 'Hàng ngày' :
                           report.frequency === 'weekly' ? 'Hàng tuần' :
                           report.frequency === 'monthly' ? 'Hàng tháng' : 'Hàng quý') :
                          'Theo yêu cầu'}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Tạo bởi</p>
                      <p className="font-medium">{report.createdBy}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Tạo lúc</p>
                      <p className="font-medium">
                        {format(new Date(report.createdAt), 'dd/MM/yyyy', { locale: vi })}
                      </p>
                    </div>
                  </div>

                  {report.lastGenerated && (
                    <div className="text-sm">
                      <p className="text-muted-foreground">Chạy lần cuối</p>
                      <p className="font-medium">
                        {format(new Date(report.lastGenerated), 'dd/MM/yyyy HH:mm', { locale: vi })}
                      </p>
                    </div>
                  )}

                  {report.nextRun && (
                    <div className="text-sm">
                      <p className="text-muted-foreground">Chạy tiếp theo</p>
                      <p className="font-medium">
                        {format(new Date(report.nextRun), 'dd/MM/yyyy HH:mm', { locale: vi })}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button 
                      size="sm" 
                      onClick={() => handleGenerateReport(report.id)}
                      className="gap-2"
                    >
                      <Play className="w-3 h-3" />
                      Chạy ngay
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Eye className="w-3 h-3" />
                      Xem
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2">
                      <Edit className="w-3 h-3" />
                      Sửa
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="gap-2"
                      onClick={() => handleCloneReport(report.id)}
                    >
                      <Copy className="w-3 h-3" />
                      Sao chép
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="gap-2 text-destructive hover:text-destructive"
                      onClick={() => handleDeleteReport(report.id)}
                    >
                      <Trash2 className="w-3 h-3" />
                      Xóa
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Create Report */}
      {activeTab === 'create' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">Tạo báo cáo mới</h3>
            <p className="text-sm text-muted-foreground">
              Thiết lập báo cáo tùy chỉnh theo nhu cầu của bạn
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin cơ bản</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reportName">Tên báo cáo</Label>
                    <Input
                      id="reportName"
                      value={newReport.name}
                      onChange={(e) => setNewReport(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Nhập tên báo cáo"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reportDesc">Mô tả</Label>
                    <Textarea
                      id="reportDesc"
                      value={newReport.description}
                      onChange={(e) => setNewReport(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Mô tả ngắn gọn về báo cáo"
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Loại báo cáo</Label>
                      <Select 
                        value={newReport.type} 
                        onValueChange={(value: any) => setNewReport(prev => ({ ...prev, type: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ondemand">Theo yêu cầu</SelectItem>
                          <SelectItem value="scheduled">Lập lịch</SelectItem>
                          <SelectItem value="automated">Tự động</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Định dạng</Label>
                      <Select 
                        value={newReport.format} 
                        onValueChange={(value: any) => setNewReport(prev => ({ ...prev, format: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pdf">PDF</SelectItem>
                          <SelectItem value="excel">Excel</SelectItem>
                          <SelectItem value="csv">CSV</SelectItem>
                          <SelectItem value="powerpoint">PowerPoint</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Nguồn dữ liệu</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {['education', 'health', 'traffic', 'environment'].map((source) => (
                      <div key={source} className="flex items-center space-x-2">
                        <Checkbox 
                          id={source}
                          checked={newReport.dataSources.includes(source)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setNewReport(prev => ({
                                ...prev,
                                dataSources: [...prev.dataSources, source]
                              }));
                            } else {
                              setNewReport(prev => ({
                                ...prev,
                                dataSources: prev.dataSources.filter(s => s !== source)
                              }));
                            }
                          }}
                        />
                        <Label htmlFor={source} className="capitalize">
                          {source === 'education' ? 'Giáo dục' :
                           source === 'health' ? 'Y tế' :
                           source === 'traffic' ? 'Giao thông' : 'Môi trường'}
                        </Label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Xem trước</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Xem trước báo cáo sẽ hiển thị ở đây
                    </p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button className="flex-1">
                  Tạo báo cáo
                </Button>
                <Button variant="outline" onClick={() => setActiveTab('reports')}>
                  Hủy
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Templates */}
      {activeTab === 'templates' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">Mẫu báo cáo</h3>
            <p className="text-sm text-muted-foreground">
              Chọn mẫu báo cáo phù hợp để bắt đầu nhanh chóng
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reportTemplates.map((template) => {
              const IconComponent = template.icon;
              return (
                <Card key={template.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{template.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{template.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-medium mb-2">Cấu trúc:</p>
                        <p className="text-sm text-muted-foreground">{template.preview}</p>
                      </div>
                      <Button className="w-full" onClick={() => setActiveTab('create')}>
                        Sử dụng mẫu này
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}