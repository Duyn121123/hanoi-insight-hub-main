import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  BarChart3, 
  Users, 
  Settings,
  FileText,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { usePerformanceOptimization } from '@/hooks/usePerformanceOptimization';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  url: string;
  icon: any;
  keywords: string[];
}

interface GlobalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();
  const { debounce } = usePerformanceOptimization();

  // Sample search data - in real app this would come from API
  const searchData: SearchResult[] = [
    {
      id: '1',
      title: 'Dashboard Analytics',
      description: 'Xem tổng quan và phân tích dữ liệu thành phố',
      category: 'Analytics',
      url: '/analytics',
      icon: BarChart3,
      keywords: ['dashboard', 'analytics', 'phân tích', 'tổng quan', 'báo cáo']
    },
    {
      id: '2',
      title: 'Bản đồ GIS',
      description: 'Xem bản đồ thông minh và dữ liệu địa lý',
      category: 'Maps',
      url: '/map',
      icon: MapPin,
      keywords: ['map', 'gis', 'bản đồ', 'địa lý', 'vị trí']
    },
    {
      id: '3',
      title: 'Quản lý người dùng',
      description: 'Quản lý tài khoản và phân quyền người dùng',
      category: 'User Management',
      url: '/user-management',
      icon: Users,
      keywords: ['user', 'người dùng', 'tài khoản', 'phân quyền']
    },
    {
      id: '4',
      title: 'Cài đặt hệ thống',
      description: 'Cấu hình và tùy chỉnh hệ thống',
      category: 'Settings',
      url: '/settings',
      icon: Settings,
      keywords: ['settings', 'cài đặt', 'cấu hình', 'tùy chỉnh']
    },
    {
      id: '5',
      title: 'Báo cáo',
      description: 'Tạo và xem các báo cáo chi tiết',
      category: 'Reports',
      url: '/reports',
      icon: FileText,
      keywords: ['report', 'báo cáo', 'thống kê', 'xuất dữ liệu']
    },
    {
      id: '6',
      title: 'Giao thông thông minh',
      description: 'Giám sát và quản lý giao thông đô thị',
      category: 'Transport',
      url: '/smart-transport',
      icon: MapPin,
      keywords: ['traffic', 'giao thông', 'vận tải', 'xe cộ', 'đường xá']
    }
  ];

  const debouncedSearch = debounce((searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    const filtered = searchData.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    setResults(filtered);
    setSelectedIndex(0);
  }, 300);

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (results[selectedIndex]) {
            handleResultClick(results[selectedIndex]);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, results, selectedIndex, onClose]);

  const handleResultClick = (result: SearchResult) => {
    navigate(result.url);
    onClose();
    setQuery('');
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Analytics': 'bg-blue-100 text-blue-800',
      'Maps': 'bg-green-100 text-green-800',
      'User Management': 'bg-purple-100 text-purple-800',
      'Settings': 'bg-gray-100 text-gray-800',
      'Reports': 'bg-orange-100 text-orange-800',
      'Transport': 'bg-red-100 text-red-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
      <Card className="w-full max-w-2xl mx-4 shadow-elegant">
        <CardContent className="p-0">
          <div className="flex items-center gap-3 p-4 border-b">
            <Search className="w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm tính năng, trang, dữ liệu..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 focus-visible:ring-0 text-lg"
              autoFocus
            />
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>

          {query && (
            <div className="p-2">
              <div className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground">
                <Filter className="w-4 h-4" />
                <span>Kết quả tìm kiếm cho "{query}"</span>
                <Badge variant="secondary">{results.length}</Badge>
              </div>
            </div>
          )}

          <ScrollArea className="max-h-96">
            {results.length > 0 ? (
              <div className="p-2 space-y-1">
                {results.map((result, index) => (
                  <div
                    key={result.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      index === selectedIndex 
                        ? 'bg-primary/10 border-primary/20 border' 
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => handleResultClick(result)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <result.icon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-sm truncate">
                            {result.title}
                          </h3>
                          <Badge 
                            variant="secondary" 
                            className={`text-xs ${getCategoryColor(result.category)}`}
                          >
                            {result.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {result.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : query ? (
              <div className="p-8 text-center text-muted-foreground">
                <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>Không tìm thấy kết quả nào cho "{query}"</p>
                <p className="text-sm mt-1">Thử sử dụng từ khóa khác</p>
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <div className="space-y-4">
                  <div>
                    <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="font-medium">Tìm kiếm nhanh</p>
                    <p className="text-sm">Nhập từ khóa để tìm kiếm</p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {['analytics', 'bản đồ', 'báo cáo', 'giao thông', 'người dùng'].map((suggestion) => (
                      <Badge 
                        key={suggestion}
                        variant="outline" 
                        className="cursor-pointer hover:bg-primary/10"
                        onClick={() => setQuery(suggestion)}
                      >
                        {suggestion}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>

          {results.length > 0 && (
            <div className="border-t p-3 text-xs text-muted-foreground flex items-center justify-between">
              <span>Sử dụng ↑↓ để di chuyển, Enter để chọn</span>
              <span>{results.length} kết quả</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}