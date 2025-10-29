import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  School, 
  Hospital, 
  Wind, 
  Car,
  Info,
  Shield,
  Zap,
  DollarSign,
  Trees,
  AlertTriangle,
  Building,
  ChevronDown,
  ChevronUp,
  BookOpen
} from 'lucide-react';

const legendSections = [
  {
    title: 'Quản lý & Hành chính',
    icon: Building,
    color: 'indigo',
    items: [
      { color: 'bg-indigo-500', label: 'Phường/Xã', detail: 'Đơn vị hành chính cơ sở' },
      { color: 'bg-indigo-600', label: 'Dân số cao', detail: '> 12,000 người' },
      { color: 'bg-indigo-400', label: 'Dân số thấp', detail: '< 10,000 người' }
    ]
  },
  {
    title: 'An ninh & Trật tự',
    icon: Shield,
    color: 'green',
    items: [
      { color: 'bg-green-500', label: 'Công an phường', detail: 'Trạm công an địa phương' },
      { color: 'bg-red-500', label: 'PCCC', detail: 'Phòng cháy chữa cháy' },
      { color: 'bg-blue-500', label: 'Camera ATGT', detail: 'Giám sát giao thông' },
      { color: 'bg-green-600', label: 'Bảo vệ dân phố', detail: 'Trạm bảo vệ 24/7' }
    ]
  },
  {
    title: 'Dịch vụ công',
    icon: Hospital,
    color: 'blue',
    items: [
      { color: 'bg-blue-500', label: 'Trường tiểu học', detail: '< 800 học sinh' },
      { color: 'bg-blue-600', label: 'Trường trung học', detail: '800-1200 học sinh' },
      { color: 'bg-blue-700', label: 'Trường đại học', detail: '> 1200 học sinh' },
      { color: 'bg-red-500', label: 'Bệnh viện', detail: 'Hoạt động bình thường' },
      { color: 'bg-orange-500', label: 'Bệnh viện', detail: 'Gần đầy chỗ' }
    ]
  },
  {
    title: 'Hạ tầng & Tiện ích', 
    icon: Zap,
    color: 'orange',
    items: [
      { color: 'bg-orange-500', label: 'Trạm điện', detail: 'Cung cấp điện 110kV' },
      { color: 'bg-cyan-500', label: 'Trạm nước', detail: 'Cấp thoát nước' },
      { color: 'bg-purple-500', label: 'Viễn thông', detail: 'Mạng 4G/5G' },
      { color: 'bg-emerald-500', label: 'Chợ/Ngân hàng', detail: 'Dịch vụ thương mại' }
    ]
  },
  {
    title: 'Môi trường',
    icon: Trees,
    color: 'teal',
    items: [
      { color: 'bg-green-500', label: 'Công viên', detail: 'Không gian xanh' },
      { color: 'bg-blue-400', label: 'Hồ nước', detail: 'Nguồn nước tự nhiên' },
      { color: 'bg-red-500', label: 'Trạm rác', detail: 'Thu gom xử lý rác' },
      { color: 'bg-green-400', label: 'Cây xanh', detail: 'Cây xanh đường phố' }
    ]
  },
  {
    title: 'Chất lượng không khí',
    icon: Wind,
    color: 'yellow',
    items: [
      { color: 'bg-green-500', label: 'Tốt', detail: 'AQI 0-50' },
      { color: 'bg-yellow-500', label: 'Trung bình', detail: 'AQI 51-100' },
      { color: 'bg-orange-500', label: 'Kém', detail: 'AQI 101-150' },
      { color: 'bg-red-500', label: 'Xấu', detail: 'AQI > 150' }
    ]
  },
  {
    title: 'Giao thông',
    icon: Car,
    color: 'purple',
    items: [
      { color: 'bg-purple-400', label: 'Thông thoáng', detail: 'Lưu lượng thấp' },
      { color: 'bg-purple-500', label: 'Bình thường', detail: 'Lưu lượng vừa' },
      { color: 'bg-purple-600', label: 'Ùn tắc', detail: 'Lưu lượng cao' }
    ]
  },
  {
    title: 'Tình huống khẩn cấp',
    icon: AlertTriangle,
    color: 'red',
    items: [
      { color: 'bg-red-600', label: 'Tai nạn', detail: 'Mức độ nghiêm trọng' },
      { color: 'bg-orange-600', label: 'Cháy nổ', detail: 'Cần ứng cứu ngay' },
      { color: 'bg-blue-500', label: 'Ngập lụt', detail: 'Theo dõi tình hình' },
      { color: 'bg-purple-600', label: 'Sự kiện', detail: 'Tập trung đông người' }
    ]
  }
];

export default function MapLegend() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="absolute bottom-4 left-4 z-25">
      <Card className={`bg-background/95 backdrop-blur-sm border shadow-lg transition-all duration-300 ${
        isExpanded ? 'w-96' : 'w-72'
      }`}>
        {/* Header Tab */}
        <div 
          className="p-3 cursor-pointer hover:bg-muted/30 transition-colors border-b"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-base">Chú thích bản đồ</h3>
                <span className="text-xs text-muted-foreground">
                  {isExpanded ? 'Thu gọn để ẩn' : 'Mở rộng để xem chi tiết'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {legendSections.length} nhóm
              </Badge>
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </div>
          </div>
        </div>

        {/* Expandable Content */}
        {isExpanded && (
          <CardContent className="pt-4 max-h-[60vh] overflow-y-auto">
            <div className="space-y-4">
              {legendSections.map((section, sectionIndex) => (
                <div key={section.title} className="space-y-2">
                  <div className="flex items-center gap-2 pb-2">
                    <section.icon className={`w-4 h-4 text-${section.color}-600`} />
                    <h4 className="font-semibold text-sm">{section.title}</h4>
                    <Badge variant="secondary" className="text-xs">
                      {section.items.length}
                    </Badge>
                  </div>
                  
                  <div className="grid gap-2 ml-6">
                    {section.items.map((item, index) => (
                      <div 
                        key={index} 
                        className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/30 transition-colors"
                      >
                        <div className={`w-4 h-4 rounded-full ${item.color} border-2 border-white shadow-sm flex-shrink-0`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-sm truncate">{item.label}</span>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {sectionIndex < legendSections.length - 1 && <Separator className="my-3" />}
                </div>
              ))}
            </div>
            
            {/* Usage Instructions */}
            <div className="mt-6 pt-4 border-t">
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <span><strong>Kích thước:</strong> Thể hiện quy mô, số lượng</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span><strong>Màu sắc:</strong> Phân loại theo chức năng</span>
                </div>
                <div className="flex items-center gap-2">
                  <Info className="w-3 h-3" />
                  <span><strong>Chi tiết:</strong> Click vào điểm để xem thông tin</span>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}