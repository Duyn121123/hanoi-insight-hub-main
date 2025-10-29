import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FileText, 
  Download, 
  Eye, 
  Search,
  Filter,
  Calendar,
  Clock,
  User,
  Share2,
  Trash2,
  MoreHorizontal,
  RefreshCw
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface ReportRecord {
  id: string;
  title: string;
  type: string;
  format: 'PDF' | 'Excel' | 'Word' | 'Image';
  areas: string[];
  createdAt: string;
  createdBy: string;
  status: 'completed' | 'processing' | 'scheduled' | 'failed';
  size: string;
  downloads: number;
  description: string;
}

const mockReportHistory: ReportRecord[] = [
  {
    id: 'rpt_001',
    title: 'Báo cáo môi trường quận Hoàn Kiếm - Tháng 12',
    type: 'Môi trường theo phường',
    format: 'PDF',
    areas: ['Hoàn Kiếm'],
    createdAt: '2024-01-15T10:30:00Z',
    createdBy: 'Nguyễn Văn A',
    status: 'completed',
    size: '2.4 MB',
    downloads: 15,
    description: 'Tổng hợp chỉ số chất lượng không khí các phường trong tháng 12'
  },
  {
    id: 'rpt_002',
    title: 'Báo cáo giáo dục toàn thành phố - Q4/2024',
    type: 'Giáo dục theo quận',
    format: 'Excel',
    areas: ['Hoàn Kiếm', 'Ba Đình', 'Hai Bà Trưng', 'Đống Đa'],
    createdAt: '2024-01-14T14:20:00Z',
    createdBy: 'Trần Thị B',
    status: 'completed',
    size: '5.1 MB',
    downloads: 32,
    description: 'Thống kê toàn diện về tình hình giáo dục quý 4'
  },
  {
    id: 'rpt_003',
    title: 'Báo cáo y tế khẩn cấp - Cầu Giấy',
    type: 'Y tế tổng hợp',
    format: 'PDF',
    areas: ['Cầu Giấy'],
    createdAt: '2024-01-14T09:15:00Z',
    createdBy: 'Lê Văn C',
    status: 'processing',
    size: '-',
    downloads: 0,
    description: 'Đánh giá tình trạng y tế sau sự cố'
  },
  {
    id: 'rpt_004',
    title: 'Báo cáo hạ tầng định kỳ - Tây Hồ',
    type: 'Hạ tầng đô thị',
    format: 'Word',
    areas: ['Tây Hồ'],
    createdAt: '2024-01-13T16:45:00Z',
    createdBy: 'Phạm Thị D',
    status: 'scheduled',
    size: '-',
    downloads: 0,
    description: 'Báo cáo định kỳ hạ tầng giao thông và viễn thông'
  },
  {
    id: 'rpt_005',
    title: 'Báo cáo môi trường - Thanh Xuân (Lỗi)',
    type: 'Môi trường theo phường',
    format: 'PDF',
    areas: ['Thanh Xuân'],
    createdAt: '2024-01-13T11:30:00Z',
    createdBy: 'Hoàng Văn E',
    status: 'failed',
    size: '-',
    downloads: 0,
    description: 'Báo cáo gặp lỗi trong quá trình tạo dữ liệu'
  }
];

export default function ReportHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'default';
      case 'processing': return 'secondary';
      case 'scheduled': return 'outline';
      case 'failed': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Hoàn thành';
      case 'processing': return 'Đang xử lý';
      case 'scheduled': return 'Đã lên lịch';
      case 'failed': return 'Lỗi';
      default: return status;
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'PDF': return '📄';
      case 'Excel': return '📊';
      case 'Word': return '📝';
      case 'Image': return '🖼️';
      default: return '📄';
    }
  };

  const filteredReports = mockReportHistory
    .filter(report => {
      const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          report.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
      const matchesType = typeFilter === 'all' || report.type === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      } else if (sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else if (sortBy === 'downloads') {
        return b.downloads - a.downloads;
      }
      return 0;
    });

  const reportTypes = [...new Set(mockReportHistory.map(r => r.type))];

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm báo cáo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả trạng thái</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="processing">Đang xử lý</SelectItem>
                  <SelectItem value="scheduled">Đã lên lịch</SelectItem>
                  <SelectItem value="failed">Lỗi</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Loại báo cáo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả loại</SelectItem>
                  {reportTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sắp xếp" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Mới nhất</SelectItem>
                  <SelectItem value="oldest">Cũ nhất</SelectItem>
                  <SelectItem value="downloads">Nhiều tải nhất</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report List */}
      <div className="space-y-4">
        {filteredReports.map((report) => (
          <Card key={report.id} className="transition-all duration-300 hover:shadow-medium">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <span>{getFormatIcon(report.format)}</span>
                        {report.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        {report.createdBy}
                        <span>•</span>
                        <Clock className="w-4 h-4" />
                        {new Date(report.createdAt).toLocaleString('vi-VN')}
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {report.status === 'completed' && (
                          <>
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" />
                              Xem trước
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="w-4 h-4 mr-2" />
                              Tải về
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="w-4 h-4 mr-2" />
                              Chia sẻ
                            </DropdownMenuItem>
                          </>
                        )}
                        {report.status === 'failed' && (
                          <DropdownMenuItem>
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Tạo lại
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Xóa
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {report.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm">
                    <Badge variant={getStatusColor(report.status)}>
                      {getStatusText(report.status)}
                    </Badge>
                    <Badge variant="outline">{report.type}</Badge>
                    <span className="text-muted-foreground">
                      Khu vực: {report.areas.join(', ')}
                    </span>
                    {report.status === 'completed' && (
                      <span className="text-muted-foreground">
                        {report.size} • {report.downloads} lượt tải
                      </span>
                    )}
                  </div>
                </div>

                {report.status === 'completed' && (
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="outline" className="gap-2">
                      <Eye className="w-4 h-4" />
                      Xem
                    </Button>
                    <Button size="sm" className="gap-2">
                      <Download className="w-4 h-4" />
                      Tải về
                    </Button>
                  </div>
                )}

                {report.status === 'processing' && (
                  <div className="flex items-center gap-2 ml-4 text-sm text-muted-foreground">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Đang xử lý...
                  </div>
                )}

                {report.status === 'failed' && (
                  <Button size="sm" variant="outline" className="gap-2 ml-4">
                    <RefreshCw className="w-4 h-4" />
                    Thử lại
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredReports.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Không tìm thấy báo cáo</h3>
            <p className="text-muted-foreground">
              Thử thay đổi bộ lọc hoặc tạo báo cáo mới
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}