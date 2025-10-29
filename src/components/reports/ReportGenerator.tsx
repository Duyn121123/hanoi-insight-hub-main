import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  FileText, 
  Download, 
  Settings, 
  Calendar,
  Mail,
  Clock,
  Filter,
  BarChart3,
  FileSpreadsheet,
  FileImage,
  Printer
} from 'lucide-react';

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: 'environment' | 'education' | 'health' | 'infrastructure' | 'custom';
  sections: string[];
  defaultFormat: 'text' | 'numerical' | 'mixed';
}

const reportTemplates: ReportTemplate[] = [
  {
    id: 'env_ward',
    name: 'Báo cáo môi trường theo phường',
    description: 'Tổng hợp chỉ số chất lượng không khí, nước và tiếng ồn',
    category: 'environment',
    sections: ['Chất lượng không khí', 'Chỉ số ô nhiễm', 'Khuyến nghị'],
    defaultFormat: 'mixed'
  },
  {
    id: 'edu_district',
    name: 'Báo cáo giáo dục theo quận',
    description: 'Thống kê các trường học, học sinh và chất lượng giáo dục',
    category: 'education',
    sections: ['Số lượng trường học', 'Tổng số học sinh', 'Điểm trung bình', 'Đánh giá'],
    defaultFormat: 'numerical'
  },
  {
    id: 'health_summary',
    name: 'Báo cáo y tế tổng hợp',
    description: 'Tình hình cơ sở y tế và tình trạng sức khỏe cộng đồng',
    category: 'health',
    sections: ['Cơ sở y tế', 'Giường bệnh', 'Tỷ lệ sử dụng', 'Dịch vụ'],
    defaultFormat: 'mixed'
  },
  {
    id: 'infrastructure',
    name: 'Báo cáo hạ tầng đô thị',
    description: 'Đánh giá tình trạng giao thông, điện nước và viễn thông',
    category: 'infrastructure',
    sections: ['Giao thông', 'Điện', 'Nước', 'Viễn thông'],
    defaultFormat: 'text'
  }
];

const outputFormats = [
  { id: 'pdf', name: 'PDF', icon: FileText },
  { id: 'excel', name: 'Excel', icon: FileSpreadsheet },
  { id: 'word', name: 'Word', icon: FileText },
  { id: 'image', name: 'Hình ảnh', icon: FileImage },
  { id: 'print', name: 'In trực tiếp', icon: Printer }
];

const scheduleOptions = [
  { id: 'once', name: 'Một lần' },
  { id: 'daily', name: 'Hàng ngày' },
  { id: 'weekly', name: 'Hàng tuần' },
  { id: 'monthly', name: 'Hàng tháng' },
  { id: 'quarterly', name: 'Hàng quý' }
];

export default function ReportGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [reportTitle, setReportTitle] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [outputFormat, setOutputFormat] = useState<string>('pdf');
  const [schedule, setSchedule] = useState<string>('once');
  const [emailRecipients, setEmailRecipients] = useState('');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeRecommendations, setIncludeRecommendations] = useState(true);

  const areas = [
    'Hoàn Kiếm', 'Ba Đình', 'Hai Bà Trưng', 'Đống Đa', 
    'Cầu Giấy', 'Thanh Xuân', 'Tây Hồ', 'Long Biên'
  ];

  const handleAreaChange = (area: string, checked: boolean) => {
    if (checked) {
      setSelectedAreas([...selectedAreas, area]);
    } else {
      setSelectedAreas(selectedAreas.filter(a => a !== area));
    }
  };

  const generateReport = () => {
    console.log('Generating report with:', {
      template: selectedTemplate,
      title: reportTitle,
      areas: selectedAreas,
      format: outputFormat,
      schedule: schedule
    });
    // Here would be the actual report generation logic
  };

  const selectedTemplateData = reportTemplates.find(t => t.id === selectedTemplate);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Tạo báo cáo tùy chỉnh
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Template Selection */}
          <div className="space-y-3">
            <Label className="text-base font-medium">1. Chọn mẫu báo cáo</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {reportTemplates.map((template) => (
                <div 
                  key={template.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedTemplate === template.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium">{template.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {template.description}
                      </p>
                      <div className="flex gap-1 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {template.category === 'environment' ? 'Môi trường' :
                           template.category === 'education' ? 'Giáo dục' :
                           template.category === 'health' ? 'Y tế' : 'Hạ tầng'}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {template.defaultFormat === 'text' ? 'Văn bản' :
                           template.defaultFormat === 'numerical' ? 'Số liệu' : 'Hỗn hợp'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Report Details */}
          {selectedTemplate && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tiêu đề báo cáo</Label>
                  <Input
                    placeholder="Nhập tiêu đề cho báo cáo..."
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Định dạng xuất</Label>
                  <Select value={outputFormat} onValueChange={setOutputFormat}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {outputFormats.map((format) => (
                        <SelectItem key={format.id} value={format.id}>
                          <div className="flex items-center gap-2">
                            <format.icon className="w-4 h-4" />
                            {format.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Mô tả báo cáo</Label>
                <Textarea
                  placeholder="Mô tả nội dung và mục đích của báo cáo..."
                  value={reportDescription}
                  onChange={(e) => setReportDescription(e.target.value)}
                  rows={3}
                />
              </div>

              {/* Area Selection */}
              <div className="space-y-3">
                <Label className="text-base font-medium">2. Chọn khu vực báo cáo</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {areas.map((area) => (
                    <div key={area} className="flex items-center space-x-2">
                      <Checkbox
                        id={area}
                        checked={selectedAreas.includes(area)}
                        onCheckedChange={(checked) => handleAreaChange(area, checked as boolean)}
                      />
                      <Label htmlFor={area} className="text-sm">{area}</Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Report Options */}
              <div className="space-y-3">
                <Label className="text-base font-medium">3. Tùy chọn báo cáo</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="charts"
                        checked={includeCharts}
                        onCheckedChange={(checked) => setIncludeCharts(checked as boolean)}
                      />
                      <Label htmlFor="charts">Bao gồm biểu đồ</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="recommendations"
                        checked={includeRecommendations}
                        onCheckedChange={(checked) => setIncludeRecommendations(checked as boolean)}
                      />
                      <Label htmlFor="recommendations">Bao gồm khuyến nghị</Label>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Lịch tạo báo cáo</Label>
                      <Select value={schedule} onValueChange={setSchedule}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {scheduleOptions.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Recipients */}
              <div className="space-y-2">
                <Label>Email người nhận (tùy chọn)</Label>
                <Input
                  placeholder="admin@hanoi.gov.vn, manager@department.gov.vn"
                  value={emailRecipients}
                  onChange={(e) => setEmailRecipients(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Phân cách bằng dấu phẩy để gửi cho nhiều người
                </p>
              </div>

              {/* Template Preview */}
              {selectedTemplateData && (
                <div className="space-y-3">
                  <Label className="text-base font-medium">4. Xem trước nội dung</Label>
                  <Card className="bg-accent/20">
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Các phần sẽ có trong báo cáo:</h4>
                      <ul className="space-y-1">
                        {selectedTemplateData.sections.map((section, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <BarChart3 className="w-3 h-3" />
                            {section}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                <Button 
                  onClick={generateReport}
                  className="flex-1 gap-2"
                  disabled={!selectedTemplate || selectedAreas.length === 0}
                >
                  <FileText className="w-4 h-4" />
                  Tạo báo cáo ngay
                </Button>
                <Button variant="outline" className="gap-2">
                  <Download className="w-4 h-4" />
                  Lưu mẫu
                </Button>
                {schedule !== 'once' && (
                  <Button variant="outline" className="gap-2">
                    <Calendar className="w-4 h-4" />
                    Lập lịch
                  </Button>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}