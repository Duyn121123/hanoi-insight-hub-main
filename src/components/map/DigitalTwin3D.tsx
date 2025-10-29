import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  OrbitControls, 
  Text, 
  Box, 
  Sphere, 
  Cylinder,
  Environment,
  Sky,
  Html
} from '@react-three/drei';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  Building as BuildingIcon, 
  Car, 
  TreePine, 
  Hospital, 
  School,
  Shield,
  Zap,
  Factory,
  Camera,
  Navigation,
  RotateCcw,
  Eye,
  EyeOff,
  Maximize,
  Minimize
} from 'lucide-react';

// Mock data cho Digital Twin
const cityData = {
  buildings: [
    { id: 1, position: [0, 2, 0] as [number, number, number], height: 4, type: 'office', color: '#3b82f6', name: 'Tòa nhà văn phòng A' },
    { id: 2, position: [5, 1.5, 0] as [number, number, number], height: 3, type: 'residential', color: '#10b981', name: 'Chung cư Green Park' },
    { id: 3, position: [-3, 3, 2] as [number, number, number], height: 6, type: 'commercial', color: '#f59e0b', name: 'Trung tâm thương mại' },
    { id: 4, position: [2, 1, -4] as [number, number, number], height: 2, type: 'school', color: '#ef4444', name: 'Trường THPT Hanoi' },
    { id: 5, position: [-2, 2.5, -2] as [number, number, number], height: 5, type: 'hospital', color: '#8b5cf6', name: 'Bệnh viện Đa khoa' },
    { id: 6, position: [6, 1, 3] as [number, number, number], height: 2, type: 'factory', color: '#6b7280', name: 'Nhà máy sản xuất' },
  ],
  roads: [
    { id: 1, start: [-8, 0.1, 0] as [number, number, number], end: [8, 0.1, 0] as [number, number, number], traffic: 'high' },
    { id: 2, start: [0, 0.1, -6] as [number, number, number], end: [0, 0.1, 6] as [number, number, number], traffic: 'medium' },
    { id: 3, start: [-4, 0.1, -4] as [number, number, number], end: [4, 0.1, 4] as [number, number, number], traffic: 'low' },
  ],
  sensors: [
    { id: 1, position: [1, 0.5, 1] as [number, number, number], type: 'air_quality', value: 85, status: 'good' },
    { id: 2, position: [-1, 0.5, -1] as [number, number, number], type: 'traffic', value: 65, status: 'medium' },
    { id: 3, position: [3, 0.5, -2] as [number, number, number], type: 'noise', value: 45, status: 'good' },
    { id: 4, position: [-3, 0.5, 2] as [number, number, number], type: 'security', value: 95, status: 'excellent' },
  ],
  trees: [
    { id: 1, position: [7, 0, 1] as [number, number, number] },
    { id: 2, position: [-5, 0, 3] as [number, number, number] },
    { id: 3, position: [4, 0, -3] as [number, number, number] },
    { id: 4, position: [-1, 0, 4] as [number, number, number] },
    { id: 5, position: [8, 0, -1] as [number, number, number] },
  ]
};

// Building component
function Building({ building, onClick, isSelected }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current && isSelected) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'office': case 'commercial': return BuildingIcon;
      case 'residential': return Home;
      case 'school': return School;
      case 'hospital': return Hospital;
      case 'factory': return Factory;
      default: return BuildingIcon;
    }
  };

  const IconComponent = getIcon(building.type);

  return (
    <group>
      <Box
        ref={meshRef}
        position={[building.position[0], building.position[1], building.position[2]]}
        args={[1.5, building.height, 1.5]}
        onClick={() => onClick(building)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={hovered || isSelected ? '#ffffff' : building.color}
          transparent
          opacity={hovered ? 0.8 : 1}
        />
      </Box>
      
      {/* Biển hiệu tòa nhà */}
      {(hovered || isSelected) && (
        <Html
          position={[building.position[0], building.position[1] + building.height/2 + 1, building.position[2]]}
          center
        >
          <div className="bg-white p-2 rounded shadow-lg border min-w-max">
            <div className="flex items-center gap-2 text-xs">
              <IconComponent className="w-3 h-3" />
              <span className="font-medium">{building.name}</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Loại: {building.type}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

// Road component
function Road({ road }: any) {
  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#22c55e';
      default: return '#6b7280';
    }
  };

  const distance = Math.sqrt(
    Math.pow(road.end[0] - road.start[0], 2) + 
    Math.pow(road.end[2] - road.start[2], 2)
  );

  const midpoint: [number, number, number] = [
    (road.start[0] + road.end[0]) / 2,
    road.start[1],
    (road.start[2] + road.end[2]) / 2
  ];

  const angle = Math.atan2(road.end[2] - road.start[2], road.end[0] - road.start[0]);

  return (
    <Box 
      position={midpoint} 
      args={[distance, 0.05, 0.8]}
      rotation={[0, angle, 0]}
    >
      <meshStandardMaterial color={getTrafficColor(road.traffic)} />
    </Box>
  );
}

// Sensor component
function Sensor({ sensor, onClick }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 2;
      meshRef.current.position.y = sensor.position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return '#22c55e';
      case 'good': return '#3b82f6';
      case 'medium': return '#f59e0b';
      case 'poor': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'air_quality': return '💨';
      case 'traffic': return '🚗';
      case 'noise': return '🔊';
      case 'security': return '📹';
      default: return '📡';
    }
  };

  return (
    <group>
      <Sphere
        ref={meshRef}
        position={[sensor.position[0], sensor.position[1], sensor.position[2]]}
        args={[0.2]}
        onClick={() => onClick(sensor)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={getStatusColor(sensor.status)}
          emissive={getStatusColor(sensor.status)}
          emissiveIntensity={0.3}
        />
      </Sphere>

      {hovered && (
        <Html
          position={[sensor.position[0], sensor.position[1] + 0.8, sensor.position[2]]}
          center
        >
          <div className="bg-white p-2 rounded shadow-lg border">
            <div className="text-xs text-center">
              <div className="text-lg mb-1">{getSensorIcon(sensor.type)}</div>
              <div className="font-medium">{sensor.type.replace('_', ' ')}</div>
              <div className="text-gray-500">Giá trị: {sensor.value}%</div>
              <Badge 
                variant={sensor.status === 'excellent' ? 'default' : 'secondary'}
                className="text-xs mt-1"
              >
                {sensor.status}
              </Badge>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

// Tree component
function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Thân cây */}
      <Cylinder position={[0, 0.5, 0]} args={[0.1, 0.15, 1]}>
        <meshStandardMaterial color="#8b4513" />
      </Cylinder>
      {/* Lá cây */}
      <Sphere position={[0, 1.2, 0]} args={[0.6]}>
        <meshStandardMaterial color="#228b22" />
      </Sphere>
    </group>
  );
}

// Camera controller
function CameraController({ view }: { view: string }) {
  const { camera } = useThree();
  
  useEffect(() => {
    switch (view) {
      case 'overview':
        camera.position.set(10, 8, 10);
        break;
      case 'street':
        camera.position.set(0, 2, 5);
        break;
      case 'aerial':
        camera.position.set(0, 15, 0);
        break;
      case 'bird':
        camera.position.set(5, 12, 8);
        break;
    }
  }, [view, camera]);

  return null;
}

// Main 3D Scene
function Scene({ onBuildingSelect, onSensorSelect, selectedBuilding, view, showStats }: any) {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      <CameraController view={view} />
      
      {/* Ground */}
      <Box position={[0, -0.5, 0]} args={[20, 1, 20]}>
        <meshStandardMaterial color="#e5e7eb" />
      </Box>
      
      {/* Simple grid lines */}
      <gridHelper args={[20, 20, 0x888888, 0xcccccc]} position={[0, 0, 0]} />
      
      {/* Buildings */}
      {cityData.buildings.map(building => (
        <Building
          key={building.id}
          building={building}
          onClick={onBuildingSelect}
          isSelected={selectedBuilding?.id === building.id}
        />
      ))}
      
      {/* Roads */}
      {cityData.roads.map(road => (
        <Road key={road.id} road={road} />
      ))}
      
      {/* Sensors */}
      {cityData.sensors.map(sensor => (
        <Sensor
          key={sensor.id}
          sensor={sensor}
          onClick={onSensorSelect}
        />
      ))}
      
      {/* Trees */}
      {cityData.trees.map(tree => (
        <Tree key={tree.id} position={tree.position} />
      ))}
      
      {/* Environment */}
      <Sky />
      <Environment preset="city" />
      
      {/* Controls */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        maxPolarAngle={Math.PI / 2}
        minDistance={3}
        maxDistance={50}
      />
    </>
  );
}

// Main Digital Twin component
export default function DigitalTwin3D() {
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [view, setView] = useState('overview');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const views = [
    { id: 'overview', name: 'Tổng quan', icon: Eye },
    { id: 'street', name: 'Đường phố', icon: Navigation },
    { id: 'aerial', name: 'Trên cao', icon: Camera },
    { id: 'bird', name: 'Chim bay', icon: Eye }
  ];

  return (
    <div className={`relative bg-gradient-to-b from-sky-200 to-sky-100 rounded-lg overflow-hidden ${isFullscreen ? 'fixed inset-0 z-50' : 'h-[600px]'}`}>
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [10, 8, 10], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
      >
        <Scene
          onBuildingSelect={setSelectedBuilding}
          onSensorSelect={setSelectedSensor}
          selectedBuilding={selectedBuilding}
          view={view}
        />
      </Canvas>

      {/* Controls overlay */}
      <div className="absolute top-4 left-4 space-y-2">
        <Card className="p-2">
          <div className="flex gap-1">
            {views.map(v => {
              const IconComponent = v.icon;
              return (
                <Button
                  key={v.id}
                  variant={view === v.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setView(v.id)}
                  className="text-xs"
                >
                  <IconComponent className="w-3 h-3 mr-1" />
                  {v.name}
                </Button>
              );
            })}
          </div>
        </Card>

        <Card className="p-2">
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSelectedBuilding(null);
                setSelectedSensor(null);
              }}
              className="text-xs"
            >
              <RotateCcw className="w-3 h-3" />
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="text-xs"
            >
              {isFullscreen ? <Minimize className="w-3 h-3" /> : <Maximize className="w-3 h-3" />}
            </Button>
          </div>
        </Card>
      </div>

      {/* Info panels */}
      {selectedBuilding && (
        <div className="absolute top-4 right-4">
          <Card className="w-64">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <BuildingIcon className="w-4 h-4" />
                  <h3 className="font-semibold text-sm">{selectedBuilding.name}</h3>
                </div>
                <div className="text-xs space-y-1">
                  <p><span className="text-muted-foreground">Loại:</span> {selectedBuilding.type}</p>
                  <p><span className="text-muted-foreground">Chiều cao:</span> {selectedBuilding.height * 10}m</p>
                  <Badge variant="outline" className="text-xs">
                    Digital Twin Active
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedSensor && (
        <div className="absolute bottom-4 right-4">
          <Card className="w-64">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <h3 className="font-semibold text-sm">Cảm biến {selectedSensor.type}</h3>
                </div>
                <div className="text-xs space-y-1">
                  <p><span className="text-muted-foreground">Giá trị:</span> {selectedSensor.value}%</p>
                  <p><span className="text-muted-foreground">Trạng thái:</span> {selectedSensor.status}</p>
                  <Badge 
                    variant={selectedSensor.status === 'excellent' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    Realtime Data
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4">
        <Card className="p-3">
          <div className="text-xs space-y-2">
            <h4 className="font-semibold">Digital Twin Legend</h4>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Văn phòng</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Dân cư</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span>Thương mại</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span>Cảm biến IoT</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}