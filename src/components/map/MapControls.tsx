import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Maximize, 
  Minimize, 
  Brain, 
  Search, 
  Ruler, 
  Download,
  Settings,
  Target,
  Layers,
  Filter,
  RotateCcw,
  Map as MapIcon
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface MapControlsProps {
  isFullscreen: boolean;
  showAIAnalysis: boolean;
  onToggleFullscreen: () => void;
  onToggleAIAnalysis: () => void;
  onSearch: () => void;
  onMeasure: () => void;
  onExport: () => void;
  onSettings: () => void;
  onCenter: () => void;
}

const controlGroups = [
  {
    title: 'Chế độ xem',
    controls: [
      { id: 'fullscreen', icon: 'fullscreen', label: 'Toàn màn hình', shortcut: 'F' },
      { id: 'ai', icon: 'ai', label: 'AI Phân tích', shortcut: 'A' }
    ]
  },
  {
    title: 'Công cụ',
    controls: [
      { id: 'search', icon: 'search', label: 'Tìm kiếm', shortcut: 'S' },
      { id: 'measure', icon: 'measure', label: 'Đo khoảng cách', shortcut: 'M' },
      { id: 'center', icon: 'center', label: 'Về trung tâm', shortcut: 'C' }
    ]
  },
  {
    title: 'Dữ liệu',
    controls: [
      { id: 'export', icon: 'export', label: 'Xuất dữ liệu', shortcut: 'E' },
      { id: 'settings', icon: 'settings', label: 'Cài đặt', shortcut: '⚙' }
    ]
  }
];

export default function MapControls({
  isFullscreen,
  showAIAnalysis,
  onToggleFullscreen,
  onToggleAIAnalysis,
  onSearch,
  onMeasure,
  onExport,
  onSettings,
  onCenter
}: MapControlsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'fullscreen': return isFullscreen ? Minimize : Maximize;
      case 'ai': return Brain;
      case 'search': return Search;
      case 'measure': return Ruler;
      case 'center': return Target;
      case 'export': return Download;
      case 'settings': return Settings;
      default: return MapIcon;
    }
  };

  const handleAction = (id: string) => {
    switch (id) {
      case 'fullscreen': onToggleFullscreen(); break;
      case 'ai': onToggleAIAnalysis(); break;
      case 'search': onSearch(); break;
      case 'measure': onMeasure(); break;
      case 'center': onCenter(); break;
      case 'export': onExport(); break;
      case 'settings': onSettings(); break;
    }
  };

  const getActiveState = (id: string) => {
    switch (id) {
      case 'fullscreen': return isFullscreen;
      case 'ai': return showAIAnalysis;
      default: return false;
    }
  };

  return (
    <TooltipProvider>
      <div className="absolute top-4 right-4 z-40">
        <Card className="bg-background/95 backdrop-blur-sm border shadow-lg">
          <CardContent className="p-2">
            {/* Compact Mode */}
            {!isExpanded ? (
              <div className="flex gap-1">
                {/* Most important controls visible */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={showAIAnalysis ? "default" : "ghost"}
                      size="sm"
                      onClick={onToggleAIAnalysis}
                      className="h-9 w-9 p-0"
                    >
                      <Brain className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>AI Phân tích (A)</p>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant={isFullscreen ? "default" : "ghost"}
                      size="sm"
                      onClick={onToggleFullscreen}
                      className="h-9 w-9 p-0"
                    >
                      {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'} (F)</p>
                  </TooltipContent>
                </Tooltip>

                <Separator orientation="vertical" className="h-6 mx-1" />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsExpanded(true)}
                      className="h-9 w-9 p-0"
                    >
                      <Layers className="w-4 h-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Mở rộng công cụ</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            ) : (
              /* Expanded Mode */
              <div className="space-y-3 w-56">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapIcon className="w-4 h-4 text-primary" />
                    <span className="font-medium text-sm">Công cụ bản đồ</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(false)}
                    className="h-7 w-7 p-0"
                  >
                    <Minimize className="w-3 h-3" />
                  </Button>
                </div>

                <Separator />

                {/* Control Groups */}
                {controlGroups.map((group, groupIndex) => (
                  <div key={group.title} className="space-y-2">
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {group.title}
                    </h4>
                    <div className="grid grid-cols-2 gap-1">
                      {group.controls.map((control) => {
                        const IconComponent = getIcon(control.icon);
                        const isActive = getActiveState(control.id);
                        
                        return (
                          <Tooltip key={control.id}>
                            <TooltipTrigger asChild>
                              <Button
                                variant={isActive ? "default" : "ghost"}
                                size="sm"
                                onClick={() => handleAction(control.id)}
                                className="justify-start gap-2 h-9 text-xs"
                              >
                                <IconComponent className="w-3 h-3" />
                                <span className="truncate">{control.label}</span>
                                {isActive && (
                                  <div className="w-1.5 h-1.5 bg-primary-foreground rounded-full ml-auto" />
                                )}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent side="left">
                              <p>{control.label} ({control.shortcut})</p>
                            </TooltipContent>
                          </Tooltip>
                        );
                      })}
                    </div>
                    {groupIndex < controlGroups.length - 1 && <Separator />}
                  </div>
                ))}

                {/* Status Indicators */}
                <div className="pt-2 border-t">
                  <div className="flex flex-wrap gap-1">
                    {isFullscreen && (
                      <Badge variant="secondary" className="text-xs">
                        Toàn màn hình
                      </Badge>
                    )}
                    {showAIAnalysis && (
                      <Badge variant="secondary" className="text-xs">
                        AI đang hoạt động
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}