import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Search, 
  X, 
  MapPin, 
  Navigation,
  Clock,
  Star
} from 'lucide-react';

interface SearchPanelProps {
  onClose: () => void;
  onLocationSelect: (location: { name: string; coordinates: [number, number] }) => void;
}

const searchData = [
  // Địa điểm nổi tiếng Hà Nội
  { name: 'Hồ Gươm', coordinates: [105.8525, 21.0285] as [number, number], type: 'landmark' },
  { name: 'Lăng Bác', coordinates: [105.8342, 21.0368] as [number, number], type: 'landmark' },
  { name: 'Chợ Đồng Xuân', coordinates: [105.8475, 21.0347] as [number, number], type: 'market' },
  { name: 'Phố cổ Hà Nội', coordinates: [105.8480, 21.0330] as [number, number], type: 'area' },
  { name: 'Hoàng thành Thăng Long', coordinates: [105.8342, 21.0310] as [number, number], type: 'heritage' },
  
  // Quận/Huyện
  { name: 'Quận Ba Đình', coordinates: [105.8342, 21.0285] as [number, number], type: 'district' },
  { name: 'Quận Hoàn Kiếm', coordinates: [105.8525, 21.0285] as [number, number], type: 'district' },
  { name: 'Quận Đống Đa', coordinates: [105.8192, 21.0120] as [number, number], type: 'district' },
  { name: 'Quận Hai Bà Trưng', coordinates: [105.8584, 21.0067] as [number, number], type: 'district' },
  
  // Trường học
  { name: 'Đại học Bách Khoa Hà Nội', coordinates: [105.8436, 21.0040] as [number, number], type: 'school' },
  { name: 'Đại học Quốc gia Hà Nội', coordinates: [105.7829, 21.0380] as [number, number], type: 'school' },
  { name: 'Trường THPT Chu Văn An', coordinates: [105.8234, 21.0245] as [number, number], type: 'school' },
  
  // Bệnh viện
  { name: 'Bệnh viện Bạch Mai', coordinates: [105.8584, 20.9967] as [number, number], type: 'hospital' },
  { name: 'Bệnh viện Việt Đức', coordinates: [105.8458, 21.0308] as [number, number], type: 'hospital' },
  { name: 'Bệnh viện K', coordinates: [105.8225, 21.0067] as [number, number], type: 'hospital' },
];

const recentSearches = [
  'Hồ Gươm',
  'Quận Ba Đình', 
  'Bệnh viện Bạch Mai'
];

export default function SearchPanel({ onClose, onLocationSelect }: SearchPanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState(searchData);
  const inputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setFilteredResults(searchData);
      return;
    }

    const filtered = searchData.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.type.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredResults(filtered);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'landmark': return '🏛️';
      case 'market': return '🏪';
      case 'area': return '🏘️';
      case 'heritage': return '🏯';
      case 'district': return '📍';
      case 'school': return '🏫';
      case 'hospital': return '🏥';
      default: return '📍';
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case 'landmark': return 'Địa danh';
      case 'market': return 'Chợ';
      case 'area': return 'Khu vực';
      case 'heritage': return 'Di tích';
      case 'district': return 'Quận/Huyện';
      case 'school': return 'Trường học';
      case 'hospital': return 'Bệnh viện';
      default: return 'Khác';
    }
  };

  return (
    <Card className="absolute top-16 left-4 w-96 max-h-[80vh] bg-background/95 backdrop-blur-sm shadow-xl border z-50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Search className="w-4 h-4 text-primary" />
            Tìm kiếm địa điểm
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            placeholder="Tìm kiếm địa điểm, quận, trường học..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Recent Searches */}
        {!searchQuery && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>Tìm kiếm gần đây</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {recentSearches.map((search, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground text-xs"
                  onClick={() => handleSearch(search)}
                >
                  {search}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Separator />

        {/* Search Results */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          <div className="text-xs text-muted-foreground mb-2">
            {filteredResults.length} kết quả
          </div>
          
          {filteredResults.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/50 cursor-pointer transition-colors"
              onClick={() => {
                onLocationSelect(item);
                onClose();
              }}
            >
              <div className="text-xl flex-shrink-0">
                {getTypeIcon(item.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{item.name}</div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline" className="text-xs">
                    {getTypeName(item.type)}
                  </Badge>
                  <span>{item.coordinates[1].toFixed(4)}, {item.coordinates[0].toFixed(4)}</span>
                </div>
              </div>
              <Navigation className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            </div>
          ))}

          {filteredResults.length === 0 && searchQuery && (
            <div className="text-center py-8 text-muted-foreground">
              <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Không tìm thấy địa điểm nào</p>
              <p className="text-xs">Thử tìm kiếm với từ khóa khác</p>
            </div>
          )}
        </div>

        {/* Quick Categories */}
        <Separator />
        <div className="space-y-2">
          <div className="text-xs text-muted-foreground">Danh mục</div>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSearch('trường')}
              className="justify-start gap-2 h-auto py-2"
            >
              🏫 <span className="text-xs">Trường học</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSearch('bệnh viện')}
              className="justify-start gap-2 h-auto py-2"
            >
              🏥 <span className="text-xs">Bệnh viện</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSearch('quận')}
              className="justify-start gap-2 h-auto py-2"
            >
              📍 <span className="text-xs">Quận/Huyện</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSearch('di tích')}
              className="justify-start gap-2 h-auto py-2"
            >
              🏯 <span className="text-xs">Di tích</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}