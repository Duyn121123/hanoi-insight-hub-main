import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Ruler, 
  X, 
  MapPin,
  Move,
  Square,
  Navigation,
  Trash2
} from 'lucide-react';

interface MeasurePanelProps {
  onClose: () => void;
  onStartMeasure: (type: 'distance' | 'area') => void;
}

interface Measurement {
  id: string;
  type: 'distance' | 'area';
  value: number;
  unit: string;
  points: Array<{ lat: number; lng: number }>;
  timestamp: Date;
}

export default function MeasurePanel({ onClose, onStartMeasure }: MeasurePanelProps) {
  const [measurements, setMeasurements] = useState<Measurement[]>([
    {
      id: '1',
      type: 'distance',
      value: 1.2,
      unit: 'km',
      points: [
        { lat: 21.0285, lng: 105.8342 },
        { lat: 21.0385, lng: 105.8442 }
      ],
      timestamp: new Date('2024-01-20T10:30:00')
    },
    {
      id: '2',
      type: 'area',
      value: 0.45,
      unit: 'km²',
      points: [
        { lat: 21.0285, lng: 105.8342 },
        { lat: 21.0385, lng: 105.8442 },
        { lat: 21.0385, lng: 105.8342 },
        { lat: 21.0285, lng: 105.8342 }
      ],
      timestamp: new Date('2024-01-20T11:15:00')
    }
  ]);

  const [selectedTool, setSelectedTool] = useState<'distance' | 'area' | null>(null);

  const handleStartMeasure = (type: 'distance' | 'area') => {
    setSelectedTool(type);
    onStartMeasure(type);
  };

  const deleteMeasurement = (id: string) => {
    setMeasurements(prev => prev.filter(m => m.id !== id));
  };

  const clearAllMeasurements = () => {
    setMeasurements([]);
  };

  const formatDistance = (value: number) => {
    if (value < 1) {
      return `${(value * 1000).toFixed(0)} m`;
    }
    return `${value.toFixed(2)} km`;
  };

  const formatArea = (value: number) => {
    if (value < 0.01) {
      return `${(value * 1000000).toFixed(0)} m²`;
    } else if (value < 1) {
      return `${(value * 100).toFixed(2)} ha`;
    }
    return `${value.toFixed(2)} km²`;
  };

  const getTotalDistance = () => {
    return measurements
      .filter(m => m.type === 'distance')
      .reduce((sum, m) => sum + m.value, 0);
  };

  const getTotalArea = () => {
    return measurements
      .filter(m => m.type === 'area')
      .reduce((sum, m) => sum + m.value, 0);
  };

  return (
    <Card className="absolute top-16 right-4 w-80 max-h-[80vh] bg-background/95 backdrop-blur-sm shadow-xl border z-50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <Ruler className="w-4 h-4 text-primary" />
            Công cụ đo đạc
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Measure Tools */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={selectedTool === 'distance' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleStartMeasure('distance')}
            className="justify-start gap-2 h-auto py-3"
          >
            <Move className="w-4 h-4" />
            <div className="text-left">
              <div className="font-medium text-xs">Đo khoảng cách</div>
              <div className="text-xs opacity-70">Đo đường thẳng</div>
            </div>
          </Button>
          
          <Button
            variant={selectedTool === 'area' ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleStartMeasure('area')}
            className="justify-start gap-2 h-auto py-3"
          >
            <Square className="w-4 h-4" />
            <div className="text-left">
              <div className="font-medium text-xs">Đo diện tích</div>
              <div className="text-xs opacity-70">Đo vùng đa giác</div>
            </div>
          </Button>
        </div>

        {/* Instructions */}
        {selectedTool && (
          <div className="bg-primary/10 p-3 rounded-lg">
            <div className="text-xs font-medium text-primary mb-1">
              {selectedTool === 'distance' ? '📏 Đo khoảng cách' : '📐 Đo diện tích'}
            </div>
            <div className="text-xs text-muted-foreground">
              {selectedTool === 'distance' 
                ? 'Click vào bản đồ để đặt điểm đầu và điểm cuối'
                : 'Click vào bản đồ để tạo các điểm của đa giác'
              }
            </div>
          </div>
        )}

        <Separator />

        {/* Summary Statistics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-xs text-blue-600 font-medium">Tổng khoảng cách</div>
            <div className="text-sm font-semibold text-blue-900">
              {formatDistance(getTotalDistance())}
            </div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-xs text-green-600 font-medium">Tổng diện tích</div>
            <div className="text-sm font-semibold text-green-900">
              {formatArea(getTotalArea())}
            </div>
          </div>
        </div>

        {/* Measurements List */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium">Kết quả đo ({measurements.length})</div>
            {measurements.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllMeasurements}
                className="h-6 px-2 text-xs"
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Xóa tất cả
              </Button>
            )}
          </div>

          <div className="max-h-64 overflow-y-auto space-y-2">
            {measurements.map((measurement) => (
              <div
                key={measurement.id}
                className="flex items-center gap-3 p-2 border rounded-lg hover:bg-muted/30"
              >
                <div className="flex-shrink-0">
                  {measurement.type === 'distance' ? (
                    <Move className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Square className="w-4 h-4 text-green-600" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium">
                    {measurement.type === 'distance' 
                      ? formatDistance(measurement.value)
                      : formatArea(measurement.value)
                    }
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {measurement.timestamp.toLocaleDateString()} • {measurement.points.length} điểm
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteMeasurement(measurement.id)}
                  className="h-6 w-6 p-0 flex-shrink-0"
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            ))}

            {measurements.length === 0 && (
              <div className="text-center py-6 text-muted-foreground">
                <Ruler className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Chưa có phép đo nào</p>
                <p className="text-xs">Sử dụng công cụ bên trên để bắt đầu</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="bg-muted/30 p-3 rounded-lg">
          <div className="text-xs font-medium mb-2">💡 Mẹo sử dụng</div>
          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Double-click để kết thúc phép đo</p>
            <p>• ESC để hủy phép đo hiện tại</p>
            <p>• Kết quả được lưu tự động</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}