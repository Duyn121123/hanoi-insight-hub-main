import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Eye, 
  EyeOff,
  School, 
  Hospital, 
  Wind, 
  Car,
  Shield,
  Zap,
  DollarSign,
  Trees,
  AlertTriangle,
  Building,
  ChevronDown,
  ChevronUp,
  Layers3
} from 'lucide-react';

interface LayerVisibility {
  schools: boolean;
  hospitals: boolean;
  airQuality: boolean;
  traffic: boolean;
  administrative: boolean;
  security: boolean;
  infrastructure: boolean;
  economic: boolean;
  environment: boolean;
  emergency: boolean;
}

interface LayerPanelProps {
  layerVisibility: LayerVisibility;
  onToggleLayer: (layer: keyof LayerVisibility) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const layerCategories = [
  {
    title: 'Quản lý & Điều hành',
    icon: Building,
    color: 'indigo',
    layers: [
      {
        key: 'administrative' as const,
        name: 'Đơn vị hành chính',
        icon: Building,
        description: 'Phường/Xã, dân số, mật độ',
        color: 'bg-indigo-500'
      }
    ]
  },
  {
    title: 'An ninh & Trật tự',
    icon: Shield,
    color: 'green',
    layers: [
      {
        key: 'security' as const,
        name: 'An ninh trật tự',
        icon: Shield,
        description: 'Công an, PCCC, camera ATGT',
        color: 'bg-green-500'
      }
    ]
  },
  {
    title: 'Dịch vụ công',
    icon: Hospital,
    color: 'blue',
    layers: [
      {
        key: 'schools' as const,
        name: 'Giáo dục',
        icon: School,
        description: 'Trường học các cấp',
        color: 'bg-blue-500'
      },
      {
        key: 'hospitals' as const,
        name: 'Y tế',
        icon: Hospital,
        description: 'Bệnh viện, cơ sở y tế',
        color: 'bg-red-500'
      }
    ]
  },
  {
    title: 'Hạ tầng & Tiện ích',
    icon: Zap,
    color: 'orange',
    layers: [
      {
        key: 'infrastructure' as const,
        name: 'Hạ tầng kỹ thuật',
        icon: Zap,
        description: 'Điện, nước, viễn thông',
        color: 'bg-orange-500'
      },
      {
        key: 'economic' as const,
        name: 'Kinh tế thương mại',
        icon: DollarSign,
        description: 'Chợ, ngân hàng, thương mại',
        color: 'bg-emerald-500'
      }
    ]
  },
  {
    title: 'Môi trường & Giao thông',
    icon: Trees,
    color: 'teal',
    layers: [
      {
        key: 'environment' as const,
        name: 'Môi trường',
        icon: Trees,
        description: 'Công viên, cây xanh, xử lý rác',
        color: 'bg-teal-500'
      },
      {
        key: 'airQuality' as const,
        name: 'Chất lượng không khí',
        icon: Wind,
        description: 'Giám sát AQI, PM2.5',
        color: 'bg-yellow-500'
      },
      {
        key: 'traffic' as const,
        name: 'Giao thông',
        icon: Car,
        description: 'Lưu lượng, ùn tắc',
        color: 'bg-purple-500'
      }
    ]
  },
  {
    title: 'Ứng cứu & Khẩn cấp',
    icon: AlertTriangle,
    color: 'red',
    layers: [
      {
        key: 'emergency' as const,
        name: 'Tình huống khẩn cấp',
        icon: AlertTriangle,
        description: 'Tai nạn, sự cố, cảnh báo',
        color: 'bg-rose-500'
      }
    ]
  }
];

export default function LayerPanel({ 
  layerVisibility, 
  onToggleLayer
}: LayerPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  
  const visibleLayersCount = Object.values(layerVisibility).filter(Boolean).length;
  const totalLayers = Object.keys(layerVisibility).length;

  const toggleCategory = (categoryTitle: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryTitle)) {
      newExpanded.delete(categoryTitle);
    } else {
      newExpanded.add(categoryTitle);
    }
    setExpandedCategories(newExpanded);
  };

  const quickToggleAll = (show: boolean) => {
    Object.keys(layerVisibility).forEach(key => {
      if (layerVisibility[key as keyof LayerVisibility] !== show) {
        onToggleLayer(key as keyof LayerVisibility);
      }
    });
  };

  return (
    <div className="absolute top-4 left-4 z-30">
      <Card className={`bg-background/95 backdrop-blur-sm border shadow-lg transition-all duration-300 ${
        isExpanded ? 'w-96' : 'w-72'
      }`}>
        {/* Header - Always visible */}
        <CardHeader 
          className="pb-3 cursor-pointer hover:bg-muted/30 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Layers3 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-base">Lớp dữ liệu</h3>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {visibleLayersCount}/{totalLayers} đang hiển thị
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {isExpanded ? 'Thu gọn' : 'Mở rộng'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </div>
          </div>
        </CardHeader>

        {/* Expandable Content */}
        {isExpanded && (
          <CardContent className="pt-0 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Quick Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickToggleAll(true)}
                className="flex-1 text-xs h-8"
              >
                <Eye className="w-3 h-3 mr-1" />
                Hiện tất cả
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => quickToggleAll(false)}
                className="flex-1 text-xs h-8"
              >
                <EyeOff className="w-3 h-3 mr-1" />
                Ẩn tất cả
              </Button>
            </div>

            <Separator />

            {/* Categories */}
            <div className="space-y-3">
              {layerCategories.map((category) => (
                <div key={category.title} className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-2 h-auto hover:bg-muted/50"
                    onClick={() => toggleCategory(category.title)}
                  >
                    <div className="flex items-center gap-2">
                      <category.icon className={`w-4 h-4 text-${category.color}-600`} />
                      <span className="font-medium text-sm">{category.title}</span>
                      <Badge variant="outline" className="text-xs">
                        {category.layers.filter(layer => layerVisibility[layer.key]).length}/{category.layers.length}
                      </Badge>
                    </div>
                    {expandedCategories.has(category.title) ? 
                      <ChevronUp className="w-3 h-3" /> : 
                      <ChevronDown className="w-3 h-3" />
                    }
                  </Button>

                  {expandedCategories.has(category.title) && (
                    <div className="space-y-2 ml-4 border-l-2 border-muted pl-3">
                      {category.layers.map((layer) => (
                        <div 
                          key={layer.key}
                          className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-muted/30 transition-all duration-200"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className={`p-1.5 rounded-md ${layer.color}/20 flex-shrink-0`}>
                              <layer.icon className={`w-3 h-3 text-${layer.color.split('-')[1]}-600`} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm truncate">{layer.name}</span>
                                {layerVisibility[layer.key] && (
                                  <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground truncate">{layer.description}</p>
                            </div>
                          </div>
                          
                          <Switch
                            checked={layerVisibility[layer.key]}
                            onCheckedChange={() => onToggleLayer(layer.key)}
                            className="ml-3 scale-75 flex-shrink-0"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="pt-3 border-t">
              <div className="text-xs text-muted-foreground space-y-1">
                <p>💡 <strong>Mẹo:</strong> Click vào điểm trên bản đồ để xem chi tiết</p>
                <p>🎨 Màu sắc khác nhau thể hiện trạng thái và loại dữ liệu</p>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}