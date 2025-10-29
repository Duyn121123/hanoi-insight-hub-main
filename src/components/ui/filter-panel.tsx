import { useState } from 'react';
import { Filter, X, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface FilterPanelProps {
  className?: string;
  onFiltersChange?: (filters: FilterState) => void;
}

interface FilterState {
  wards: string[];
  dataTypes: string[];
  priority: string;
  status: string[];
  dateRange: string;
  customSearch: string;
}

const wardOptions = [
  // Quận Ba Đình
  { value: 'cong-vi', label: 'Phường Cống Vị', district: 'Ba Đình' },
  { value: 'dien-bien', label: 'Phường Điện Biên', district: 'Ba Đình' },
  { value: 'doi-can', label: 'Phường Đội Cấn', district: 'Ba Đình' },
  { value: 'hang-bong', label: 'Phường Hàng Bông', district: 'Ba Đình' },
  { value: 'kim-ma', label: 'Phường Kim Mã', district: 'Ba Đình' },
  { value: 'ngoc-ha', label: 'Phường Ngọc Hà', district: 'Ba Đình' },
  { value: 'nguyen-trung-truc', label: 'Phường Nguyễn Trung Trực', district: 'Ba Đình' },
  { value: 'phuc-xa', label: 'Phường Phúc Xá', district: 'Ba Đình' },
  { value: 'quan-thanh', label: 'Phường Quán Thánh', district: 'Ba Đình' },
  { value: 'thanh-nien', label: 'Phường Thanh Niên', district: 'Ba Đình' },
  { value: 'thuc-khue', label: 'Phường Thụy Khuê', district: 'Ba Đình' },
  { value: 'truc-bach', label: 'Phường Trúc Bạch', district: 'Ba Đình' },
  { value: 'vinh-phuc', label: 'Phường Vĩnh Phúc', district: 'Ba Đình' },
  { value: 'cua-nam', label: 'Phường Cửa Nam', district: 'Ba Đình' },

  // Quận Hoàn Kiếm
  { value: 'cua-dong', label: 'Phường Cửa Đông', district: 'Hoàn Kiếm' },
  { value: 'dong-xuan', label: 'Phường Đồng Xuân', district: 'Hoàn Kiếm' },
  { value: 'hang-bac', label: 'Phường Hàng Bạc', district: 'Hoàn Kiếm' },
  { value: 'hang-bai', label: 'Phường Hàng Bài', district: 'Hoàn Kiếm' },
  { value: 'hang-bo', label: 'Phường Hàng Bồ', district: 'Hoàn Kiếm' },
  { value: 'hang-buom', label: 'Phường Hàng Buồm', district: 'Hoàn Kiếm' },
  { value: 'hang-dao', label: 'Phường Hàng Đào', district: 'Hoàn Kiếm' },
  { value: 'hang-gai', label: 'Phường Hàng Gai', district: 'Hoàn Kiếm' },
  { value: 'hang-ma', label: 'Phường Hàng Mã', district: 'Hoàn Kiếm' },
  { value: 'hang-trong', label: 'Phường Hàng Trống', district: 'Hoàn Kiếm' },
  { value: 'ly-thai-to', label: 'Phường Lý Thái Tổ', district: 'Hoàn Kiếm' },
  { value: 'phan-chu-trinh', label: 'Phường Phan Chu Trinh', district: 'Hoàn Kiếm' },
  { value: 'tran-hung-dao', label: 'Phường Trần Hưng Đạo', district: 'Hoàn Kiếm' },

  // Quận Hai Bà Trưng
  { value: 'bach-dang', label: 'Phường Bạch Đằng', district: 'Hai Bà Trưng' },
  { value: 'bach-mai', label: 'Phường Bạch Mai', district: 'Hai Bà Trưng' },
  { value: 'cau-dien', label: 'Phường Cầu Dền', district: 'Hai Bà Trưng' },
  { value: 'dong-mac', label: 'Phường Đống Mác', district: 'Hai Bà Trưng' },
  { value: 'le-dai-hanh', label: 'Phường Lê Đại Hành', district: 'Hai Bà Trưng' },
  { value: 'minh-khai', label: 'Phường Minh Khai', district: 'Hai Bà Trưng' },
  { value: 'pham-dinh-ho', label: 'Phường Phạm Đình Hổ', district: 'Hai Bà Trưng' },
  { value: 'quoc-tu-giam', label: 'Phường Quốc Tử Giám', district: 'Hai Bà Trưng' },
  { value: 'truong-dinh', label: 'Phường Trương Định', district: 'Hai Bà Trưng' },
  { value: 'vinh-tuy', label: 'Phường Vĩnh Tuy', district: 'Hai Bà Trưng' },

  // Quận Cầu Giấy
  { value: 'dich-vong', label: 'Phường Dịch Vọng', district: 'Cầu Giấy' },
  { value: 'dich-vong-hau', label: 'Phường Dịch Vọng Hậu', district: 'Cầu Giấy' },
  { value: 'mai-dich', label: 'Phường Mai Dịch', district: 'Cầu Giấy' },
  { value: 'nghia-do', label: 'Phường Nghĩa Đô', district: 'Cầu Giấy' },
  { value: 'nghia-tan', label: 'Phường Nghĩa Tân', district: 'Cầu Giấy' },
  { value: 'quan-hoa', label: 'Phường Quan Hoa', district: 'Cầu Giấy' },
  { value: 'trung-hoa', label: 'Phường Trung Hòa', district: 'Cầu Giấy' },
  { value: 'yen-hoa', label: 'Phường Yên Hòa', district: 'Cầu Giấy' },

  // Quận Đống Đa
  { value: 'cat-linh', label: 'Phường Cát Linh', district: 'Đống Đa' },
  { value: 'hang-bot', label: 'Phường Hàng Bột', district: 'Đống Đa' },
  { value: 'kham-thien', label: 'Phường Khâm Thiên', district: 'Đống Đa' },
  { value: 'khuong-thuong', label: 'Phường Khương Thượng', district: 'Đống Đa' },
  { value: 'lang-ha', label: 'Phường Láng Hạ', district: 'Đống Đa' },
  { value: 'lang-thuong', label: 'Phường Láng Thượng', district: 'Đống Đa' },
  { value: 'nam-dong', label: 'Phường Nam Đồng', district: 'Đống Đa' },
  { value: 'o-cho-dua', label: 'Phường Ô Chợ Dừa', district: 'Đống Đa' },
  { value: 'phuong-lien', label: 'Phường Phương Liên', district: 'Đống Đa' },
  { value: 'phuong-mai', label: 'Phường Phương Mai', district: 'Đống Đa' },
  { value: 'quang-trung', label: 'Phường Quang Trung', district: 'Đống Đa' },
  { value: 'tho-quan', label: 'Phường Thổ Quan', district: 'Đống Đa' },
  { value: 'trung-liet', label: 'Phường Trung Liệt', district: 'Đống Đa' },
  { value: 'trung-phung', label: 'Phường Trung Phụng', district: 'Đống Đa' },
  { value: 'trung-tu', label: 'Phường Trung Tự', district: 'Đống Đa' },
  { value: 'van-chuong', label: 'Phường Văn Chương', district: 'Đống Đa' },
  { value: 'van-mieu', label: 'Phường Văn Miếu', district: 'Đống Đa' }
];

const dataTypeOptions = [
  { value: 'traffic', label: 'Giao thông', color: 'bg-blue-500' },
  { value: 'environment', label: 'Môi trường', color: 'bg-green-500' },
  { value: 'emergency', label: 'Khẩn cấp', color: 'bg-red-500' },
  { value: 'infrastructure', label: 'Hạ tầng', color: 'bg-yellow-500' },
  { value: 'citizen', label: 'Dân sinh', color: 'bg-purple-500' },
  { value: 'economic', label: 'Kinh tế', color: 'bg-orange-500' }
];

const priorityOptions = [
  { value: 'all', label: 'Tất cả mức độ' },
  { value: 'critical', label: 'Nghiêm trọng' },
  { value: 'high', label: 'Cao' },
  { value: 'medium', label: 'Trung bình' },
  { value: 'low', label: 'Thấp' }
];

const statusOptions = [
  { value: 'active', label: 'Đang hoạt động', color: 'bg-green-100 text-green-800' },
  { value: 'warning', label: 'Cảnh báo', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'error', label: 'Lỗi', color: 'bg-red-100 text-red-800' },
  { value: 'maintenance', label: 'Bảo trì', color: 'bg-blue-100 text-blue-800' },
  { value: 'offline', label: 'Ngoại tuyến', color: 'bg-gray-100 text-gray-800' }
];

export default function FilterPanel({ className, onFiltersChange }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    wards: [],
    dataTypes: [],
    priority: 'all',
    status: [],
    dateRange: 'all',
    customSearch: ''
  });

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFiltersChange?.(updatedFilters);
  };

  const handleWardToggle = (wardValue: string) => {
    const newWards = filters.wards.includes(wardValue)
      ? filters.wards.filter(w => w !== wardValue)
      : [...filters.wards, wardValue];
    updateFilters({ wards: newWards });
  };

  const handleDataTypeToggle = (dataType: string) => {
    const newDataTypes = filters.dataTypes.includes(dataType)
      ? filters.dataTypes.filter(d => d !== dataType)
      : [...filters.dataTypes, dataType];
    updateFilters({ dataTypes: newDataTypes });
  };

  const handleStatusToggle = (status: string) => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter(s => s !== status)
      : [...filters.status, status];
    updateFilters({ status: newStatus });
  };

  const clearAllFilters = () => {
    const resetFilters: FilterState = {
      wards: [],
      dataTypes: [],
      priority: 'all',
      status: [],
      dateRange: 'all',
      customSearch: ''
    };
    setFilters(resetFilters);
    onFiltersChange?.(resetFilters);
  };

  const getActiveFiltersCount = () => {
    return filters.wards.length + 
           filters.dataTypes.length + 
           filters.status.length + 
           (filters.priority !== 'all' ? 1 : 0) +
           (filters.customSearch ? 1 : 0);
  };

  const activeCount = getActiveFiltersCount();

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className={cn("gap-2 relative", className)}>
          <Filter className="w-4 h-4" />
          Bộ lọc
          {activeCount > 0 && (
            <Badge variant="destructive" className="ml-1 px-1.5 py-0.5 text-xs h-5 min-w-5">
              {activeCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-96 p-0" align="start">
        <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Bộ lọc dữ liệu</h4>
            <div className="flex items-center gap-2">
              {activeCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-xs"
                >
                  Xóa tất cả
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Separator />

          {/* Search */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Tìm kiếm</Label>
            <Input
              placeholder="Nhập từ khóa..."
              value={filters.customSearch}
              onChange={(e) => updateFilters({ customSearch: e.target.value })}
              className="w-full"
            />
          </div>

          {/* Wards */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Phường/Xã Hà Nội</Label>
            <div className="max-h-60 overflow-y-auto space-y-3">
              {['Ba Đình', 'Hoàn Kiếm', 'Hai Bà Trưng', 'Cầu Giấy', 'Đống Đa'].map(district => (
                <div key={district} className="space-y-2">
                  <div className="font-medium text-xs text-muted-foreground border-b pb-1">
                    Quận {district}
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 ml-2">
                    {wardOptions
                      .filter(ward => ward.district === district)
                      .map((ward) => (
                        <div key={ward.value} className="flex items-center space-x-2">
                          <Checkbox
                            id={`ward-${ward.value}`}
                            checked={filters.wards.includes(ward.value)}
                            onCheckedChange={() => handleWardToggle(ward.value)}
                          />
                          <Label htmlFor={`ward-${ward.value}`} className="text-sm">
                            {ward.label}
                          </Label>
                        </div>
                      ))
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Data Types */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Loại dữ liệu</Label>
            <div className="grid grid-cols-1 gap-2">
              {dataTypeOptions.map((dataType) => (
                <div key={dataType.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`datatype-${dataType.value}`}
                    checked={filters.dataTypes.includes(dataType.value)}
                    onCheckedChange={() => handleDataTypeToggle(dataType.value)}
                  />
                  <div className="flex items-center gap-2">
                    <div className={cn("w-3 h-3 rounded-full", dataType.color)} />
                    <Label htmlFor={`datatype-${dataType.value}`} className="text-sm">
                      {dataType.label}
                    </Label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Priority */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Mức độ ưu tiên</Label>
            <Select value={filters.priority} onValueChange={(value) => updateFilters({ priority: value })}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priorityOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Status */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Trạng thái</Label>
            <div className="grid grid-cols-1 gap-2">
              {statusOptions.map((status) => (
                <div key={status.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`status-${status.value}`}
                    checked={filters.status.includes(status.value)}
                    onCheckedChange={() => handleStatusToggle(status.value)}
                  />
                  <Label htmlFor={`status-${status.value}`} className="text-sm flex items-center gap-2">
                    <Badge variant="secondary" className={cn("text-xs", status.color)}>
                      {status.label}
                    </Badge>
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Apply Button */}
          <div className="pt-4 border-t">
            <Button 
              onClick={() => setIsOpen(false)}
              className="w-full"
              size="sm"
            >
              <Check className="w-4 h-4 mr-2" />
              Áp dụng bộ lọc
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}