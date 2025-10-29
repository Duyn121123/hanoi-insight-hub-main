import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Crosshair, Zap } from 'lucide-react';

interface MapStatusBarProps {
  coordinates?: { lat: number; lng: number };
  zoom?: number;
  mapLoaded: boolean;
  activeDataPoints: number;
}

export default function MapStatusBar({ 
  coordinates, 
  zoom, 
  mapLoaded, 
  activeDataPoints 
}: MapStatusBarProps) {
  return (
    <div className="absolute bottom-4 right-4 z-10">
      <Card className="bg-background/95 backdrop-blur-sm border shadow-lg">
        <CardContent className="p-3">
          <div className="flex items-center gap-4 text-xs">
            {/* Map Status */}
            <div className="flex items-center gap-1.5">
              <div className={`w-2 h-2 rounded-full ${mapLoaded ? 'bg-green-500' : 'bg-yellow-500'}`} />
              <span className="text-muted-foreground">
                {mapLoaded ? 'Đã tải' : 'Đang tải...'}
              </span>
            </div>

            {/* Coordinates */}
            {coordinates && (
              <div className="flex items-center gap-1.5">
                <Crosshair className="w-3 h-3 text-muted-foreground" />
                <span className="font-mono">
                  {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
                </span>
              </div>
            )}

            {/* Zoom Level */}
            {zoom && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span>Zoom: {zoom.toFixed(1)}</span>
              </div>
            )}

            {/* Active Data Points */}
            <div className="flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-muted-foreground" />
              <span>{activeDataPoints} điểm dữ liệu</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}