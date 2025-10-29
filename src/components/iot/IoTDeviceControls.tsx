import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Power, 
  Lightbulb, 
  Thermometer, 
  Volume2, 
  Camera, 
  Wifi, 
  Settings, 
  Activity,
  Zap,
  PlayCircle,
  PauseCircle,
  RotateCcw,
  Monitor,
  Smartphone
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface DeviceControl {
  id: string;
  device_id: string;
  name: string;
  category: string;
  status: 'online' | 'offline' | 'warning';
  controls: {
    power?: boolean;
    brightness?: number;
    color?: string;
    volume?: number;
    temperature?: number;
    mode?: string;
    recording?: boolean;
    [key: string]: any;
  };
  capabilities: string[];
  lastUpdate: string;
}

const mockControlDevices: DeviceControl[] = [
  {
    id: '1',
    device_id: 'LED_001',
    name: 'Đèn LED Láng Hạ',
    category: 'lighting',
    status: 'online',
    controls: {
      power: true,
      brightness: 80,
      color: '#ffffff',
      mode: 'auto'
    },
    capabilities: ['power', 'brightness', 'color', 'scheduling'],
    lastUpdate: '2025-01-07T10:30:00Z'
  },
  {
    id: '2',
    device_id: 'CAM_004',
    name: 'Camera Tràng Tiền',
    category: 'security',
    status: 'online',
    controls: {
      power: true,
      recording: true,
      mode: 'motion_detection',
      quality: 'HD'
    },
    capabilities: ['power', 'recording', 'quality', 'motion_detection'],
    lastUpdate: '2025-01-07T10:29:45Z'
  },
  {
    id: '3',
    device_id: 'SPEAKER_006',
    name: 'Loa thông báo Hồ Gươm',
    category: 'audio',
    status: 'online',
    controls: {
      power: true,
      volume: 65,
      mode: 'announcement'
    },
    capabilities: ['power', 'volume', 'scheduling'],
    lastUpdate: '2025-01-07T10:28:30Z'
  },
  {
    id: '4',
    device_id: 'CLIMATE_007',
    name: 'Hệ thống điều hòa Tòa nhà UBND',
    category: 'climate',
    status: 'warning',
    controls: {
      power: true,
      temperature: 24,
      mode: 'cooling',
      fan_speed: 3
    },
    capabilities: ['power', 'temperature', 'mode', 'fan_speed'],
    lastUpdate: '2025-01-07T10:25:12Z'
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'online': return <Wifi className="h-4 w-4 text-green-500" />;
    case 'offline': return <Wifi className="h-4 w-4 text-red-500" />;
    case 'warning': return <Wifi className="h-4 w-4 text-yellow-500" />;
    default: return <Wifi className="h-4 w-4 text-gray-500" />;
  }
};

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'lighting': return Lightbulb;
    case 'security': return Camera;
    case 'audio': return Volume2;
    case 'climate': return Thermometer;
    default: return Settings;
  }
};

export default function IoTDeviceControls() {
  const [devices, setDevices] = useState<DeviceControl[]>(mockControlDevices);
  const [selectedDevice, setSelectedDevice] = useState<DeviceControl | null>(null);
  const { toast } = useToast();

  const updateDeviceControl = async (deviceId: string, controlKey: string, value: any) => {
    try {
      // Update local state
      setDevices(prev => prev.map(device => 
        device.device_id === deviceId 
          ? { 
              ...device, 
              controls: { ...device.controls, [controlKey]: value },
              lastUpdate: new Date().toISOString()
            }
          : device
      ));

      // Send command to database
      const { error } = await supabase
        .from('iot_device_commands')
        .insert({
          device_id: deviceId,
          command_type: 'control_update',
          command_data: { [controlKey]: value },
          issued_by: (await supabase.auth.getUser()).data.user?.id
        });

      if (error) throw error;

      toast({
        title: "Điều khiển thành công",
        description: `Đã cập nhật ${controlKey} cho thiết bị ${deviceId}`
      });
    } catch (error: any) {
      toast({
        title: "Lỗi điều khiển",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const sendBulkCommand = async (command: string, devices: string[]) => {
    try {
      const user = await supabase.auth.getUser();
      const commands = devices.map(deviceId => ({
        device_id: deviceId,
        command_type: command,
        command_data: { timestamp: new Date().toISOString() },
        issued_by: user.data.user?.id
      }));

      const { error } = await supabase
        .from('iot_device_commands')
        .insert(commands);

      if (error) throw error;

      toast({
        title: "Lệnh nhóm đã gửi",
        description: `Đã gửi lệnh ${command} tới ${devices.length} thiết bị`
      });
    } catch (error: any) {
      toast({
        title: "Lỗi gửi lệnh nhóm",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  const renderDeviceControls = (device: DeviceControl) => {
    const Icon = getCategoryIcon(device.category);
    
    return (
      <Card key={device.id} className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Icon className="h-6 w-6" />
            <div>
              <h3 className="font-medium">{device.name}</h3>
              <p className="text-sm text-muted-foreground">{device.device_id}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(device.status)}
            <Badge variant={device.status === 'online' ? 'default' : 'secondary'}>
              {device.status === 'online' ? 'Hoạt động' : 
               device.status === 'offline' ? 'Ngoại tuyến' : 'Cảnh báo'}
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          {/* Power Control */}
          {device.capabilities.includes('power') && (
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Nguồn điện</label>
              <Switch 
                checked={device.controls.power || false}
                onCheckedChange={(checked) => 
                  updateDeviceControl(device.device_id, 'power', checked)
                }
              />
            </div>
          )}

          {/* Brightness Control */}
          {device.capabilities.includes('brightness') && device.controls.power && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Độ sáng</label>
                <span className="text-sm">{device.controls.brightness}%</span>
              </div>
              <Slider
                value={[device.controls.brightness || 0]}
                onValueChange={(value) => 
                  updateDeviceControl(device.device_id, 'brightness', value[0])
                }
                max={100}
                step={5}
                className="w-full"
              />
            </div>
          )}

          {/* Volume Control */}
          {device.capabilities.includes('volume') && device.controls.power && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Âm lượng</label>
                <span className="text-sm">{device.controls.volume}%</span>
              </div>
              <Slider
                value={[device.controls.volume || 0]}
                onValueChange={(value) => 
                  updateDeviceControl(device.device_id, 'volume', value[0])
                }
                max={100}
                step={5}
                className="w-full"
              />
            </div>
          )}

          {/* Temperature Control */}
          {device.capabilities.includes('temperature') && device.controls.power && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Nhiệt độ</label>
                <span className="text-sm">{device.controls.temperature}°C</span>
              </div>
              <Slider
                value={[device.controls.temperature || 20]}
                onValueChange={(value) => 
                  updateDeviceControl(device.device_id, 'temperature', value[0])
                }
                min={16}
                max={30}
                step={1}
                className="w-full"
              />
            </div>
          )}

          {/* Mode Selection */}
          {device.capabilities.includes('mode') && device.controls.power && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Chế độ</label>
              <Select
                value={device.controls.mode}
                onValueChange={(value) => 
                  updateDeviceControl(device.device_id, 'mode', value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn chế độ" />
                </SelectTrigger>
                <SelectContent>
                  {device.category === 'lighting' && (
                    <>
                      <SelectItem value="auto">Tự động</SelectItem>
                      <SelectItem value="manual">Thủ công</SelectItem>
                      <SelectItem value="schedule">Theo lịch</SelectItem>
                    </>
                  )}
                  {device.category === 'security' && (
                    <>
                      <SelectItem value="motion_detection">Phát hiện chuyển động</SelectItem>
                      <SelectItem value="continuous">Liên tục</SelectItem>
                      <SelectItem value="scheduled">Theo lịch</SelectItem>
                    </>
                  )}
                  {device.category === 'climate' && (
                    <>
                      <SelectItem value="cooling">Làm lạnh</SelectItem>
                      <SelectItem value="heating">Sưởi ấm</SelectItem>
                      <SelectItem value="auto">Tự động</SelectItem>
                      <SelectItem value="fan">Quạt</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Recording Control */}
          {device.capabilities.includes('recording') && device.controls.power && (
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Ghi hình</label>
              <Switch 
                checked={device.controls.recording || false}
                onCheckedChange={(checked) => 
                  updateDeviceControl(device.device_id, 'recording', checked)
                }
              />
            </div>
          )}

          {/* Color Control */}
          {device.capabilities.includes('color') && device.controls.power && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Màu sắc</label>
              <Input
                type="color"
                value={device.controls.color || '#ffffff'}
                onChange={(e) => 
                  updateDeviceControl(device.device_id, 'color', e.target.value)
                }
                className="w-full h-10"
              />
            </div>
          )}

          {/* Quick Actions */}
          <div className="flex gap-2 pt-2 border-t">
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => updateDeviceControl(device.device_id, 'restart', true)}
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Khởi động lại
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => setSelectedDevice(device)}
            >
              <Settings className="h-3 w-3 mr-1" />
              Cài đặt
            </Button>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
          Cập nhật cuối: {new Date(device.lastUpdate).toLocaleString('vi-VN')}
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Điều khiển nhanh
          </CardTitle>
          <CardDescription>Thực hiện lệnh cho nhiều thiết bị cùng lúc</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button 
              variant="outline"
              onClick={() => sendBulkCommand('power_on', devices.map(d => d.device_id))}
            >
              <Power className="h-4 w-4 mr-2" />
              Bật tất cả
            </Button>
            <Button 
              variant="outline"
              onClick={() => sendBulkCommand('power_off', devices.map(d => d.device_id))}
            >
              <Power className="h-4 w-4 mr-2" />
              Tắt tất cả
            </Button>
            <Button 
              variant="outline"
              onClick={() => sendBulkCommand('restart', devices.map(d => d.device_id))}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Khởi động lại
            </Button>
            <Button 
              variant="outline"
              onClick={() => sendBulkCommand('status_check', devices.map(d => d.device_id))}
            >
              <Activity className="h-4 w-4 mr-2" />
              Kiểm tra trạng thái
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Device Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices.map(device => renderDeviceControls(device))}
      </div>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Thống kê điều khiển</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {devices.filter(d => d.controls.power).length}
              </div>
              <p className="text-sm text-muted-foreground">Đang bật</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {devices.filter(d => d.status === 'online').length}
              </div>
              <p className="text-sm text-muted-foreground">Trực tuyến</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Math.round(devices.reduce((sum, d) => sum + (d.controls.brightness || 0), 0) / devices.length)}%
              </div>
              <p className="text-sm text-muted-foreground">Độ sáng TB</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {devices.filter(d => d.status === 'warning').length}
              </div>
              <p className="text-sm text-muted-foreground">Cảnh báo</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}