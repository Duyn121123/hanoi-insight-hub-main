import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Truck, 
  Heart, 
  Shield, 
  Flame, 
  Users, 
  MapPin, 
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Move,
  Target,
  Zap
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Resource {
  id: string;
  type: 'personnel' | 'vehicle' | 'equipment';
  name: string;
  department: string;
  status: 'available' | 'deployed' | 'busy' | 'maintenance';
  location: string;
  eta?: string;
  capability: string[];
}

interface DeploymentZone {
  id: string;
  name: string;
  type: 'incident' | 'staging' | 'backup';
  priority: 'low' | 'medium' | 'high' | 'critical';
  requiredResources: string[];
  deployedResources: Resource[];
  capacity: number;
}

const mockResources: Resource[] = [
  {
    id: 'R001',
    type: 'vehicle',
    name: 'Xe cấp cứu 115-01',
    department: 'health',
    status: 'available',
    location: 'Bệnh viện Bạch Mai',
    capability: ['cấp cứu', 'chuyển viện']
  },
  {
    id: 'R002',
    type: 'vehicle',
    name: 'Xe CSGT-02',
    department: 'traffic',
    status: 'available',
    location: 'Đội CSGT Đống Đa',
    capability: ['điều tiết giao thông', 'hộ tống']
  },
  {
    id: 'R003',
    type: 'personnel',
    name: 'Đội cứu hộ A',
    department: 'fire',
    status: 'available',
    location: 'Trạm PCCC Hai Bà Trưng',
    capability: ['cứu hộ', 'chữa cháy']
  },
  {
    id: 'R004',
    type: 'vehicle',
    name: 'Xe tuần tra PA-05',
    department: 'police',
    status: 'busy',
    location: 'Quận Ba Đình',
    capability: ['tuần tra', 'bảo vệ hiện trường']
  },
  {
    id: 'R005',
    type: 'equipment',
    name: 'Thiết bị đo môi trường',
    department: 'environment',
    status: 'available',
    location: 'Sở TN&MT',
    capability: ['đo ô nhiễm', 'phân tích mẫu']
  }
];

const mockDeploymentZones: DeploymentZone[] = [
  {
    id: 'Z001',
    name: 'Hiện trường tai nạn - Láng Hạ',
    type: 'incident',
    priority: 'critical',
    requiredResources: ['cấp cứu', 'điều tiết giao thông', 'bảo vệ hiện trường'],
    deployedResources: [],
    capacity: 8
  },
  {
    id: 'Z002',
    name: 'Khu vực tập kết - Thành Công',
    type: 'staging',
    priority: 'medium',
    requiredResources: ['hỗ trợ', 'dự phòng'],
    deployedResources: [],
    capacity: 5
  },
  {
    id: 'Z003',
    name: 'Điểm sơ cứu - Bệnh viện',
    type: 'backup',
    priority: 'high',
    requiredResources: ['y tế', 'cấp cứu'],
    deployedResources: [],
    capacity: 3
  }
];

const getDepartmentInfo = (deptId: string) => {
  const departments = {
    'traffic': { name: 'Giao thông', icon: Truck, color: 'bg-blue-500' },
    'health': { name: 'Y tế', icon: Heart, color: 'bg-red-500' },
    'police': { name: 'Công an', icon: Shield, color: 'bg-green-500' },
    'fire': { name: 'Phòng cháy', icon: Flame, color: 'bg-orange-500' },
    'environment': { name: 'Môi trường', icon: Users, color: 'bg-emerald-500' }
  };
  return departments[deptId as keyof typeof departments] || { name: 'Khác', icon: Users, color: 'bg-gray-500' };
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'available': return 'bg-green-500';
    case 'deployed': return 'bg-blue-500';
    case 'busy': return 'bg-orange-500';
    case 'maintenance': return 'bg-gray-500';
    default: return 'bg-gray-500';
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical': return 'bg-red-500';
    case 'high': return 'bg-orange-500';
    case 'medium': return 'bg-yellow-500';
    case 'low': return 'bg-green-500';
    default: return 'bg-gray-500';
  }
};

export default function DragDropResourcePanel() {
  const [resources, setResources] = useState<Resource[]>(mockResources);
  const [deploymentZones, setDeploymentZones] = useState<DeploymentZone[]>(mockDeploymentZones);
  const [draggedResource, setDraggedResource] = useState<Resource | null>(null);
  const { toast } = useToast();

  const handleDragStart = (resource: Resource) => {
    setDraggedResource(resource);
  };

  const handleDragEnd = () => {
    setDraggedResource(null);
  };

  const handleDrop = (zoneId: string) => {
    if (!draggedResource) return;

    const zone = deploymentZones.find(z => z.id === zoneId);
    if (!zone) return;

    if (zone.deployedResources.length >= zone.capacity) {
      toast({
        title: "Không thể triển khai",
        description: "Khu vực đã đạt giới hạn công suất",
        variant: "destructive"
      });
      return;
    }

    // Update deployment zones
    setDeploymentZones(prev => prev.map(zone => 
      zone.id === zoneId 
        ? { ...zone, deployedResources: [...zone.deployedResources, draggedResource] }
        : zone
    ));

    // Update resource status
    setResources(prev => prev.map(resource => 
      resource.id === draggedResource.id 
        ? { ...resource, status: 'deployed' as const, eta: '5-10 phút' }
        : resource
    ));

    toast({
      title: "Triển khai thành công",
      description: `${draggedResource.name} đã được triển khai tới ${zone.name}`
    });

    setDraggedResource(null);
  };

  const handleRecall = (resourceId: string, zoneId: string) => {
    // Remove from zone
    setDeploymentZones(prev => prev.map(zone => 
      zone.id === zoneId 
        ? { ...zone, deployedResources: zone.deployedResources.filter(r => r.id !== resourceId) }
        : zone
    ));

    // Update resource status
    setResources(prev => prev.map(resource => 
      resource.id === resourceId 
        ? { ...resource, status: 'available' as const, eta: undefined }
        : resource
    ));

    toast({
      title: "Thu hồi tài nguyên",
      description: "Tài nguyên đã được thu hồi về trạng thái sẵn sàng"
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Available Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Tài nguyên sẵn sàng
          </CardTitle>
          <CardDescription>Kéo thả để triển khai tài nguyên</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {resources.map((resource) => {
              const dept = getDepartmentInfo(resource.department);
              const Icon = dept.icon;
              
              return (
                <div
                  key={resource.id}
                  draggable={resource.status === 'available'}
                  onDragStart={() => handleDragStart(resource)}
                  onDragEnd={handleDragEnd}
                  className={`p-3 border rounded-lg cursor-move transition-all ${
                    resource.status === 'available' 
                      ? 'hover:shadow-md hover:border-primary' 
                      : 'opacity-50 cursor-not-allowed'
                  } ${draggedResource?.id === resource.id ? 'opacity-50 scale-95' : ''}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      <span className="font-medium text-sm">{resource.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`text-xs ${dept.color} text-white`}>
                        {dept.name}
                      </Badge>
                      <Badge variant="secondary" className={`text-xs ${getStatusColor(resource.status)} text-white`}>
                        {resource.status === 'available' ? 'Sẵn sàng' :
                         resource.status === 'deployed' ? 'Triển khai' :
                         resource.status === 'busy' ? 'Bận' : 'Bảo trì'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>{resource.location}</span>
                    </div>
                    {resource.eta && (
                      <div className="flex items-center gap-1 mt-1">
                        <Clock className="h-3 w-3" />
                        <span>ETA: {resource.eta}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {resource.capability.map((cap, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Deployment Zones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Khu vực triển khai
          </CardTitle>
          <CardDescription>Thả tài nguyên vào khu vực cần thiết</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {deploymentZones.map((zone) => (
              <div
                key={zone.id}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(zone.id)}
                className={`p-4 border-2 border-dashed rounded-lg transition-all ${
                  draggedResource 
                    ? 'border-primary bg-primary/5 scale-105' 
                    : 'border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(zone.priority)}`}></div>
                    <span className="font-medium">{zone.name}</span>
                  </div>
                  <Badge variant="outline">
                    {zone.deployedResources.length}/{zone.capacity}
                  </Badge>
                </div>

                <div className="mb-3">
                  <Progress 
                    value={(zone.deployedResources.length / zone.capacity) * 100} 
                    className="h-2"
                  />
                </div>

                <div className="text-xs text-muted-foreground mb-3">
                  <strong>Yêu cầu:</strong> {zone.requiredResources.join(', ')}
                </div>

                {zone.deployedResources.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Đã triển khai:</p>
                    {zone.deployedResources.map((resource) => {
                      const dept = getDepartmentInfo(resource.department);
                      const Icon = dept.icon;
                      
                      return (
                        <div key={resource.id} className="flex items-center justify-between p-2 bg-accent rounded">
                          <div className="flex items-center gap-2">
                            <Icon className="h-3 w-3" />
                            <span className="text-sm">{resource.name}</span>
                          </div>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleRecall(resource.id, zone.id)}
                            className="h-6 px-2"
                          >
                            Thu hồi
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {zone.deployedResources.length === 0 && (
                  <div className="text-center py-4 text-muted-foreground">
                    <Move className="h-6 w-6 mx-auto mb-2" />
                    <p className="text-sm">Thả tài nguyên vào đây</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-accent rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-orange-500" />
              <span className="font-medium text-sm">Gợi ý thông minh</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Hệ thống đề xuất triển khai xe cấp cứu 115-01 tới hiện trường tai nạn 
              và đội CSGT-02 để điều tiết giao thông dựa trên vị trí và khả năng.
            </p>
            <Button size="sm" variant="outline" className="mt-2">
              Áp dụng gợi ý
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}