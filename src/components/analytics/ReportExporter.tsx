import { useState } from 'react';
import { 
  Download, 
  FileText, 
  FileSpreadsheet, 
  File, 
  Image,
  Settings,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

interface FilterState {
  wards: string[];
  dataTypes: string[];
  priority: string;
  status: string[];
  dateRange: string;
  customSearch: string;
}

interface ReportExporterProps {
  selectedTab: string;
  currentFilters?: FilterState;
  dateRange?: { start: Date; end: Date };
}

interface ExportFormat {
  value: string;
  label: string;
  icon: any;
  description: string;
  extension: string;
}

interface ExportOption {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const exportFormats: ExportFormat[] = [
  {
    value: 'pdf',
    label: 'PDF Report',
    icon: FileText,
    description: 'Báo cáo chi tiết với biểu đồ và hình ảnh',
    extension: '.pdf'
  },
  {
    value: 'excel',
    label: 'Excel Spreadsheet',
    icon: FileSpreadsheet,
    description: 'Dữ liệu thô để phân tích trong Excel',
    extension: '.xlsx'
  },
  {
    value: 'csv',
    label: 'CSV Data',
    icon: File,
    description: 'Dữ liệu định dạng CSV cho máy tính',
    extension: '.csv'
  },
  {
    value: 'png',
    label: 'PNG Charts',
    icon: Image,
    description: 'Xuất biểu đồ dưới dạng hình ảnh',
    extension: '.png'
  }
];

const getTabDisplayName = (tabValue: string): string => {
  const tabNames: Record<string, string> = {
    'smartcity': 'Tổng quan thành phố thông minh',
    'emergency': 'Phân tích ứng phó khẩn cấp',
    'traffic': 'Phân tích giao thông',
    'environment': 'Phân tích môi trường',
    'realtime': 'Phân tích thời gian thực',
    'overview': 'Tổng quan dashboard',
    'predictive': 'Phân tích dự đoán',
    'visualization': 'Trực quan hóa dữ liệu',
    'reports': 'Báo cáo tùy chỉnh',
    'insights': 'Thông tin và khuyến nghị',
    'performance': 'Giám sát hiệu suất',
    'collaboration': 'Trung tâm cộng tác'
  };
  return tabNames[tabValue] || tabValue;
};

export default function ReportExporter({ selectedTab, currentFilters, dateRange }: ReportExporterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [reportTitle, setReportTitle] = useState(`Báo cáo ${getTabDisplayName(selectedTab)}`);
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeRawData, setIncludeRawData] = useState(true);
  const [includeFilters, setIncludeFilters] = useState(true);
  const [includeSummary, setIncludeSummary] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const { toast } = useToast();

  const exportOptions: ExportOption[] = [
    {
      id: 'charts',
      label: 'Biểu đồ và hình ảnh',
      description: 'Bao gồm tất cả biểu đồ và trực quan hóa dữ liệu',
      enabled: includeCharts
    },
    {
      id: 'rawdata',
      label: 'Dữ liệu thô',
      description: 'Bao gồm bảng dữ liệu chi tiết',
      enabled: includeRawData
    },
    {
      id: 'filters',
      label: 'Thông tin bộ lọc',
      description: 'Hiển thị các bộ lọc đã áp dụng',
      enabled: includeFilters
    },
    {
      id: 'summary',
      label: 'Tóm tắt và kết luận',
      description: 'Bao gồm phần tóm tắt và khuyến nghị',
      enabled: includeSummary
    }
  ];

  const selectedFormatData = exportFormats.find(f => f.value === selectedFormat);

  const getFilterSummary = () => {
    if (!currentFilters) return 'Không có bộ lọc';
    
    const activeFilters = [];
    if (currentFilters.wards.length > 0) {
      activeFilters.push(`${currentFilters.wards.length} phường/xã`);
    }
    if (currentFilters.dataTypes.length > 0) {
      activeFilters.push(`${currentFilters.dataTypes.length} loại dữ liệu`);
    }
    if (currentFilters.status.length > 0) {
      activeFilters.push(`${currentFilters.status.length} trạng thái`);
    }
    if (currentFilters.priority !== 'all') {
      activeFilters.push('Mức độ ưu tiên');
    }
    
    return activeFilters.length > 0 ? activeFilters.join(', ') : 'Không có bộ lọc';
  };

  const handleExport = async () => {
    setIsExporting(true);
    setExportProgress(0);

    try {
      // Simulate export process
      const steps = [
        'Chuẩn bị dữ liệu...',
        'Tạo biểu đồ...',
        'Định dạng báo cáo...',
        'Xuất file...'
      ];

      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setExportProgress((i + 1) * 25);
        
        toast({
          title: steps[i],
          description: `Đang xử lý... ${(i + 1) * 25}%`,
        });
      }

      // Generate filename
      const now = new Date();
      const timestamp = now.toISOString().slice(0, 19).replace(/:/g, '-');
      const filename = `${reportTitle.replace(/\s+/g, '_')}_${timestamp}${selectedFormatData?.extension}`;

      toast({
        title: "Xuất báo cáo thành công!",
        description: `File ${filename} đã được tạo và tải xuống.`,
      });

      // Here you would implement the actual file download
      // For demo purposes, we'll just show success
      setIsOpen(false);
      
    } catch (error) {
      toast({
        title: "Lỗi xuất báo cáo",
        description: "Có lỗi xảy ra trong quá trình xuất báo cáo. Vui lòng thử lại.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Download className="w-4 h-4" />
          Xuất báo cáo
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Xuất báo cáo
          </DialogTitle>
          <DialogDescription>
            Tùy chỉnh và xuất báo cáo dữ liệu theo nhu cầu của bạn
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Report Info */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="report-title">Tên báo cáo</Label>
              <Input
                id="report-title"
                value={reportTitle}
                onChange={(e) => setReportTitle(e.target.value)}
                placeholder="Nhập tên báo cáo..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-muted-foreground">Phần dữ liệu:</Label>
                <p className="font-medium">{getTabDisplayName(selectedTab)}</p>
              </div>
              <div>
                <Label className="text-muted-foreground">Bộ lọc hiện tại:</Label>
                <p className="font-medium">{getFilterSummary()}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Export Format */}
          <div className="space-y-3">
            <Label>Định dạng xuất</Label>
            <Select value={selectedFormat} onValueChange={setSelectedFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {exportFormats.map((format) => (
                  <SelectItem key={format.value} value={format.value}>
                    <div className="flex items-center gap-2">
                      <format.icon className="w-4 h-4" />
                      {format.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {selectedFormatData && (
              <p className="text-sm text-muted-foreground">
                {selectedFormatData.description}
              </p>
            )}
          </div>

          <Separator />

          {/* Export Options */}
          <div className="space-y-3">
            <Label>Tùy chọn nội dung</Label>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-charts"
                  checked={includeCharts}
                  onCheckedChange={(checked) => setIncludeCharts(!!checked)}
                />
                <div className="flex-1">
                  <Label htmlFor="include-charts" className="font-medium">
                    Biểu đồ và hình ảnh
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Bao gồm tất cả biểu đồ và trực quan hóa dữ liệu
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-rawdata"
                  checked={includeRawData}
                  onCheckedChange={(checked) => setIncludeRawData(!!checked)}
                />
                <div className="flex-1">
                  <Label htmlFor="include-rawdata" className="font-medium">
                    Dữ liệu thô
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Bao gồm bảng dữ liệu chi tiết
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-filters"
                  checked={includeFilters}
                  onCheckedChange={(checked) => setIncludeFilters(!!checked)}
                />
                <div className="flex-1">
                  <Label htmlFor="include-filters" className="font-medium">
                    Thông tin bộ lọc
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Hiển thị các bộ lọc đã áp dụng
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="include-summary"
                  checked={includeSummary}
                  onCheckedChange={(checked) => setIncludeSummary(!!checked)}
                />
                <div className="flex-1">
                  <Label htmlFor="include-summary" className="font-medium">
                    Tóm tắt và kết luận
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Bao gồm phần tóm tắt và khuyến nghị
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Export Progress */}
          {isExporting && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Tiến trình xuất</Label>
                <span className="text-sm text-muted-foreground">{exportProgress}%</span>
              </div>
              <Progress value={exportProgress} className="w-full" />
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isExporting}
              className="flex-1"
            >
              Hủy
            </Button>
            <Button
              onClick={handleExport}
              disabled={isExporting || !reportTitle.trim()}
              className="flex-1"
            >
              {isExporting ? (
                <>
                  <Settings className="w-4 h-4 mr-2 animate-spin" />
                  Đang xuất...
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Xuất báo cáo
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}