import React, { useEffect, useRef, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MapPin, AlertTriangle } from 'lucide-react';
import { schools, hospitals, airQualityData, trafficData, administrativeData, securityData, infrastructureData, economicData, environmentData, emergencyData } from '@/data/mockData';
import AIAnalysisPanel from './AIAnalysisPanel';
import MapControls from './MapControls';
import LayerPanel from './LayerPanel';
import MapStatusBar from './MapStatusBar';
import MapLegend from './MapLegend';
import SearchPanel from './SearchPanel';
import MeasurePanel from './MeasurePanel';
import { useToast } from '@/hooks/use-toast';

interface MapboxMapProps {
  selectedLayer: string;
  onPointSelect: (point: any) => void;
}

export default function MapboxMap({ selectedLayer, onPointSelect }: MapboxMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('pk.eyJ1IjoiYmFodXkiLCJhIjoiY21keW9xZTU3MDFtczJqcXdyOGVmOXB2ZyJ9.I_26QvG6gz8TgboNJkQJTA');
  const [showTokenInput, setShowTokenInput] = useState(false);
  const [shouldInitializeMap, setShouldInitializeMap] = useState(true);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [layerVisibility, setLayerVisibility] = useState({
    schools: true,
    hospitals: true,
    airQuality: true,
    traffic: true,
    administrative: false,
    security: false,
    infrastructure: false,
    economic: false,
    environment: false,
    emergency: false
  });
  const [currentCoordinates, setCurrentCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [currentZoom, setCurrentZoom] = useState<number | null>(null);
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [showMeasurePanel, setShowMeasurePanel] = useState(false);
  const { toast } = useToast();

  // Initialize map when token is provided
  useEffect(() => {
    if (!mapContainer.current || !mapboxToken || !shouldInitializeMap) return;

    try {
      // Set Mapbox access token
      mapboxgl.accessToken = mapboxToken;
      
      // Initialize map centered on Hanoi
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: [105.8342, 21.0285], // Hanoi coordinates
        zoom: 11,
        pitch: 0,
        bearing: 0
      });

      // Add navigation controls
      map.current.addControl(
        new mapboxgl.NavigationControl({
          visualizePitch: true,
        }),
        'top-right'
      );

      // Add scale control
      map.current.addControl(new mapboxgl.ScaleControl(), 'bottom-left');

      map.current.on('load', () => {
        addDataLayers();
        setIsMapLoaded(true);
        
        // Set initial coordinates and zoom
        const center = map.current!.getCenter();
        setCurrentCoordinates({ lat: center.lat, lng: center.lng });
        setCurrentZoom(map.current!.getZoom());
      });

      // Add move handlers to update coordinates
      map.current.on('move', () => {
        if (map.current) {
          const center = map.current.getCenter();
          setCurrentCoordinates({ lat: center.lat, lng: center.lng });
          setCurrentZoom(map.current.getZoom());
        }
      });

      setShowTokenInput(false);
    } catch (error) {
      console.error('Error initializing map:', error);
    }

    return () => {
      map.current?.remove();
    };
  }, [mapboxToken, shouldInitializeMap]);

  // Update layer visibility when selectedLayer changes
  useEffect(() => {
    if (!map.current || !isMapLoaded) return;

    const newVisibility = {
      schools: selectedLayer === 'all' || selectedLayer === 'schools',
      hospitals: selectedLayer === 'all' || selectedLayer === 'hospitals',
      airQuality: selectedLayer === 'all' || selectedLayer === 'air',
      traffic: selectedLayer === 'all' || selectedLayer === 'traffic',
      administrative: selectedLayer === 'all' || selectedLayer === 'administrative',
      security: selectedLayer === 'all' || selectedLayer === 'security',
      infrastructure: selectedLayer === 'all' || selectedLayer === 'infrastructure',
      economic: selectedLayer === 'all' || selectedLayer === 'economic',
      environment: selectedLayer === 'all' || selectedLayer === 'environment',
      emergency: selectedLayer === 'all' || selectedLayer === 'emergency'
    };

    setLayerVisibility(newVisibility);
    updateLayerVisibility(newVisibility);
  }, [selectedLayer, isMapLoaded]);

  const addDataLayers = () => {
    if (!map.current) return;

    // Add schools layer
    map.current.addSource('schools', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: schools.map(school => ({
          type: 'Feature',
          properties: {
            id: school.id,
            name: school.name,
            district: school.district,
            students: school.students,
            avgScore: school.avgScore,
            type: school.type,
            category: 'school'
          },
          geometry: {
            type: 'Point',
            coordinates: school.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'schools-layer',
      type: 'circle',
      source: 'schools',
      paint: {
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['get', 'students'],
          500, 8,
          1500, 15
        ],
        'circle-color': '#3b82f6',
        'circle-stroke-color': '#1e40af',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add hospitals layer
    map.current.addSource('hospitals', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: hospitals.map(hospital => ({
          type: 'Feature',
          properties: {
            id: hospital.id,
            name: hospital.name,
            district: hospital.district,
            beds: hospital.beds,
            status: hospital.status,
            category: 'hospital'
          },
          geometry: {
            type: 'Point',
            coordinates: hospital.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'hospitals-layer',
      type: 'circle',
      source: 'hospitals',
      paint: {
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['get', 'beds'],
          600, 10,
          1800, 18
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'status'], 'active'], '#ef4444',
          ['==', ['get', 'status'], 'full'], '#f97316',
          '#6b7280'
        ],
        'circle-stroke-color': '#dc2626',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add air quality layer
    map.current.addSource('airQuality', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: airQualityData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            ward: data.ward,
            district: data.district,
            aqi: data.aqi,
            pm25: data.pm25,
            category: 'airQuality'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'airQuality-layer',
      type: 'circle',
      source: 'airQuality',
      paint: {
        'circle-radius': 12,
        'circle-color': [
          'interpolate',
          ['linear'],
          ['get', 'aqi'],
          0, '#22c55e',
          50, '#eab308',
          100, '#f97316',
          150, '#ef4444'
        ],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add traffic layer
    map.current.addSource('traffic', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: trafficData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            location: data.location,
            district: data.district,
            vehicleCount: data.vehicleCount,
            avgSpeed: data.avgSpeed,
            congestionLevel: data.congestionLevel,
            category: 'traffic'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'traffic-layer',
      type: 'circle',
      source: 'traffic',
      paint: {
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['get', 'vehicleCount'],
          500, 8,
          2500, 16
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'congestionLevel'], 'low'], '#8b5cf6',
          ['==', ['get', 'congestionLevel'], 'medium'], '#a855f7',
          '#9333ea'
        ],
        'circle-stroke-color': '#7c3aed',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add administrative layer
    map.current.addSource('administrative', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: administrativeData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            ward: data.ward,
            district: data.district,
            population: data.population,
            area: data.area,
            density: data.density,
            category: 'administrative'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'administrative-layer',
      type: 'circle',
      source: 'administrative',
      paint: {
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['get', 'population'],
          8000, 8,
          16000, 16
        ],
        'circle-color': '#6366f1',
        'circle-stroke-color': '#4f46e5',
        'circle-stroke-width': 2,
        'circle-opacity': 0.7
      }
    });

    // Add security layer
    map.current.addSource('security', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: securityData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            name: data.name,
            type: data.type,
            status: data.status,
            category: 'security'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'security-layer',
      type: 'circle',
      source: 'security',
      paint: {
        'circle-radius': [
          'case',
          ['==', ['get', 'type'], 'police'], 12,
          ['==', ['get', 'type'], 'fire'], 10,
          ['==', ['get', 'type'], 'camera'], 6,
          8
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'type'], 'police'], '#22c55e',
          ['==', ['get', 'type'], 'fire'], '#ef4444',
          ['==', ['get', 'type'], 'camera'], '#3b82f6',
          '#10b981'
        ],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add infrastructure layer
    map.current.addSource('infrastructure', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: infrastructureData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            name: data.name,
            type: data.type,
            status: data.status,
            category: 'infrastructure'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'infrastructure-layer',
      type: 'circle',
      source: 'infrastructure',
      paint: {
        'circle-radius': [
          'case',
          ['==', ['get', 'type'], 'power'], 14,
          ['==', ['get', 'type'], 'water'], 12,
          ['==', ['get', 'type'], 'telecom'], 8,
          10
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'type'], 'power'], '#f97316',
          ['==', ['get', 'type'], 'water'], '#06b6d4',
          ['==', ['get', 'type'], 'telecom'], '#8b5cf6',
          '#f59e0b'
        ],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add economic layer
    map.current.addSource('economic', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: economicData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            name: data.name,
            type: data.type,
            status: data.status,
            category: 'economic'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'economic-layer',
      type: 'circle',
      source: 'economic',
      paint: {
        'circle-radius': [
          'case',
          ['==', ['get', 'type'], 'market'], 16,
          ['==', ['get', 'type'], 'bank'], 12,
          ['==', ['get', 'type'], 'mall'], 14,
          10
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'type'], 'market'], '#10b981',
          ['==', ['get', 'type'], 'bank'], '#059669',
          ['==', ['get', 'type'], 'atm'], '#065f46',
          '#047857'
        ],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add environment layer
    map.current.addSource('environment', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: environmentData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            name: data.name,
            type: data.type,
            category: 'environment'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'environment-layer',
      type: 'circle',
      source: 'environment',
      paint: {
        'circle-radius': [
          'case',
          ['==', ['get', 'type'], 'park'], 18,
          ['==', ['get', 'type'], 'water'], 16,
          ['==', ['get', 'type'], 'waste'], 10,
          12
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'type'], 'park'], '#22c55e',
          ['==', ['get', 'type'], 'water'], '#0ea5e9',
          ['==', ['get', 'type'], 'waste'], '#dc2626',
          ['==', ['get', 'type'], 'trees'], '#16a34a',
          '#14b8a6'
        ],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 2,
        'circle-opacity': 0.8
      }
    });

    // Add emergency layer
    map.current.addSource('emergency', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: emergencyData.map(data => ({
          type: 'Feature',
          properties: {
            id: data.id,
            location: data.location,
            type: data.type,
            severity: data.severity || data.level,
            status: data.status,
            category: 'emergency'
          },
          geometry: {
            type: 'Point',
            coordinates: data.coordinates
          }
        }))
      }
    });

    map.current.addLayer({
      id: 'emergency-layer',
      type: 'circle',
      source: 'emergency',
      paint: {
        'circle-radius': [
          'case',
          ['==', ['get', 'severity'], 'high'], 18,
          ['==', ['get', 'severity'], 'medium'], 14,
          12
        ],
        'circle-color': [
          'case',
          ['==', ['get', 'type'], 'accident'], '#dc2626',
          ['==', ['get', 'type'], 'fire_alert'], '#ea580c',
          ['==', ['get', 'type'], 'flood'], '#0ea5e9',
          ['==', ['get', 'type'], 'event'], '#7c3aed',
          '#f43f5e'
        ],
        'circle-stroke-color': '#ffffff',
        'circle-stroke-width': 3,
        'circle-opacity': 0.9
      }
    });

    // Add click handlers for all layers
    const allLayers = [
      'schools-layer', 'hospitals-layer', 'airQuality-layer', 'traffic-layer',
      'administrative-layer', 'security-layer', 'infrastructure-layer', 
      'economic-layer', 'environment-layer', 'emergency-layer'
    ];
    allLayers.forEach(layerId => {
      map.current?.on('click', layerId, (e) => {
        console.log('Layer clicked:', layerId, e.features);
        
        if (e.features && e.features[0]) {
          const feature = e.features[0];
          const geometry = feature.geometry as any;
          console.log('Feature data:', feature.properties);
          
          onPointSelect({
            ...feature.properties,
            coordinates: geometry.coordinates
          });

          // Simple popup content first to test
          const props = feature.properties;
          const popupContent = `
            <div class="p-3 bg-white rounded-lg border max-w-xs">
              <h3 class="font-semibold text-sm mb-2">
                ${props?.name || props?.location || `Phường ${props?.ward}` || 'Thông tin'}
              </h3>
              <p class="text-xs text-gray-600 mb-2">${props?.district || ''}</p>
              <div class="text-xs space-y-1">
                ${props?.category === 'school' ? `<p>👥 Học sinh: ${props?.students || 'N/A'}</p>` : ''}
                ${props?.category === 'hospital' ? `<p>🏥 Giường: ${props?.beds || 'N/A'}</p>` : ''}
                ${props?.category === 'administrative' ? `<p>👨‍👩‍👧‍👦 Dân số: ${props?.population?.toLocaleString() || 'N/A'}</p>` : ''}
                ${props?.category === 'airQuality' ? `<p>🌬️ AQI: ${props?.aqi || 'N/A'}</p>` : ''}
                ${props?.category === 'traffic' ? `<p>🚗 Xe: ${props?.vehicleCount || 'N/A'}</p>` : ''}
                ${props?.status ? `<p>📊 Trạng thái: ${props.status}</p>` : ''}
              </div>
            </div>
          `;

          console.log('Creating popup with content:', popupContent);

          try {
            new mapboxgl.Popup({
              closeButton: true,
              closeOnClick: false,
              maxWidth: '300px'
            })
              .setLngLat(geometry.coordinates as [number, number])
              .setHTML(popupContent)
              .addTo(map.current!);
              
            console.log('Popup created successfully');
          } catch (error) {
            console.error('Error creating popup:', error);
          }
        }
      });

      // Change cursor on hover
      map.current?.on('mouseenter', layerId, () => {
        if (map.current) {
          map.current.getCanvas().style.cursor = 'pointer';
        }
      });

      map.current?.on('mouseleave', layerId, () => {
        if (map.current) {
          map.current.getCanvas().style.cursor = '';
        }
      });
    });
  };

  const updateLayerVisibility = (visibility: typeof layerVisibility) => {
    if (!map.current || !isMapLoaded) return;

    // All layer mappings
    const layerMappings = [
      { id: 'schools-layer', key: 'schools' as keyof typeof visibility },
      { id: 'hospitals-layer', key: 'hospitals' as keyof typeof visibility },
      { id: 'airQuality-layer', key: 'airQuality' as keyof typeof visibility },
      { id: 'traffic-layer', key: 'traffic' as keyof typeof visibility },
      { id: 'administrative-layer', key: 'administrative' as keyof typeof visibility },
      { id: 'security-layer', key: 'security' as keyof typeof visibility },
      { id: 'infrastructure-layer', key: 'infrastructure' as keyof typeof visibility },
      { id: 'economic-layer', key: 'economic' as keyof typeof visibility },
      { id: 'environment-layer', key: 'environment' as keyof typeof visibility },
      { id: 'emergency-layer', key: 'emergency' as keyof typeof visibility }
    ];
    
    layerMappings.forEach(({ id, key }) => {
      if (map.current?.getLayer(id)) {
        map.current.setLayoutProperty(id, 'visibility', 
          visibility[key] ? 'visible' : 'none');
      }
    });
  };

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen(!isFullscreen);
    toast({
      title: isFullscreen ? "Đã thu nhỏ bản đồ" : "Đã phóng to toàn màn hình",
      duration: 2000,
    });
  }, [isFullscreen, toast]);

  const handleSearch = useCallback(() => {
    setShowSearchPanel(!showSearchPanel);
    setShowMeasurePanel(false);
  }, [showSearchPanel]);

  const handleMeasure = useCallback(() => {
    setShowMeasurePanel(!showMeasurePanel);
    setShowSearchPanel(false);
  }, [showMeasurePanel]);

  const handleExport = useCallback(() => {
    toast({
      title: "Xuất dữ liệu",
      description: "Sẽ được phát triển trong phiên bản tiếp theo",
      duration: 3000,
    });
  }, [toast]);

  const handleSettings = useCallback(() => {
    toast({
      title: "Cài đặt bản đồ",
      description: "Sẽ được phát triển trong phiên bản tiếp theo",
      duration: 3000,
    });
  }, [toast]);

  const handleCenter = useCallback(() => {
    if (map.current) {
      map.current.flyTo({
        center: [105.8342, 21.0285], // Hanoi coordinates
        zoom: 11,
        duration: 1500
      });
      toast({
        title: "Đã về trung tâm Hà Nội",
        duration: 2000,
      });
    }
  }, [toast]);

  const handleLocationSelect = useCallback((location: { name: string; coordinates: [number, number] }) => {
    if (map.current) {
      map.current.flyTo({
        center: location.coordinates,
        zoom: 15,
        duration: 2000
      });
      
      // Add a temporary marker
      new mapboxgl.Popup()
        .setLngLat(location.coordinates)
        .setHTML(`
          <div class="p-3 text-center">
            <h3 class="font-semibold text-sm">${location.name}</h3>
            <p class="text-xs text-muted-foreground mt-1">📍 Vị trí đã tìm thấy</p>
          </div>
        `)
        .addTo(map.current);

      toast({
        title: `Đã tìm thấy: ${location.name}`,
        description: "Bản đồ đã di chuyển đến vị trí này",
        duration: 3000,
      });
    }
  }, [toast]);

  const handleStartMeasure = useCallback((type: 'distance' | 'area') => {
    toast({
      title: `Bắt đầu đo ${type === 'distance' ? 'khoảng cách' : 'diện tích'}`,
      description: "Click vào bản đồ để đặt các điểm đo",
      duration: 4000,
    });
  }, [toast]);

  const getVisibleData = () => {
    if (!map.current) return null;
    
    const bounds = map.current.getBounds();
    const visibleSchools = schools.filter(school => 
      layerVisibility.schools && bounds.contains(school.coordinates as [number, number])
    );
    const visibleHospitals = hospitals.filter(hospital => 
      layerVisibility.hospitals && bounds.contains(hospital.coordinates as [number, number])
    );
    const visibleAirQuality = airQualityData.filter(data => 
      layerVisibility.airQuality && bounds.contains(data.coordinates as [number, number])
    );
    const visibleTraffic = trafficData.filter(data => 
      layerVisibility.traffic && bounds.contains(data.coordinates as [number, number])
    );

    return {
      schools: visibleSchools,
      hospitals: visibleHospitals,
      airQuality: visibleAirQuality,
      traffic: visibleTraffic,
      center: map.current.getCenter(),
      zoom: map.current.getZoom()
    };
  };

  const toggleLayer = (layer: keyof typeof layerVisibility) => {
    const newVisibility = {
      ...layerVisibility,
      [layer]: !layerVisibility[layer]
    };
    setLayerVisibility(newVisibility);
    updateLayerVisibility(newVisibility);
  };

  if (showTokenInput) {
    return (
      <Card className="w-full h-96">
        <CardContent className="p-6 flex items-center justify-center h-full">
          <div className="text-center space-y-4 max-w-md">
            <MapPin className="w-16 h-16 text-primary mx-auto" />
            <div>
              <h3 className="text-lg font-semibold mb-2">Thiết lập Mapbox</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Vì dự án đã kết nối với Supabase, hãy thêm Mapbox public token vào Supabase Edge Function Secrets. 
                Hoặc nhập token tạm thời bên dưới:
              </p>
            </div>
            
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Lấy token tại: <a href="https://mapbox.com/" target="_blank" rel="noopener noreferrer" className="text-primary underline">mapbox.com</a>
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <Input
                type="password"
                placeholder="pk.eyJ1IjoiYmFodXkiLCJhIjoiY21keW9xZTU3MDFtczJqcXdyOGVmOXB2ZyJ9.I_26QvG6gz8TgboNJkQJTA"
                value={mapboxToken}
                onChange={(e) => setMapboxToken(e.target.value)}
              />
              <Button 
                onClick={() => {
                  console.log('Button clicked, token:', mapboxToken);
                  setShouldInitializeMap(true);
                }} 
                disabled={!mapboxToken}
                className="w-full"
              >
                Kích hoạt bản đồ
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getActiveDataPointsCount = () => {
    const visibleData = getVisibleData();
    if (!visibleData) return 0;
    
    return (
      visibleData.schools.length +
      visibleData.hospitals.length +
      visibleData.airQuality.length +
      visibleData.traffic.length
    );
  };

  return (
    <div className={`relative w-full transition-all duration-300 ${isFullscreen ? 'fixed inset-0 z-50 bg-background' : 'h-96'}`}>
      <div ref={mapContainer} className="absolute inset-0 rounded-lg shadow-lg" />
      
      {/* Map Controls */}
      <MapControls
        isFullscreen={isFullscreen}
        showAIAnalysis={showAIAnalysis}
        onToggleFullscreen={toggleFullscreen}
        onToggleAIAnalysis={() => setShowAIAnalysis(!showAIAnalysis)}
        onSearch={handleSearch}
        onMeasure={handleMeasure}
        onExport={handleExport}
        onSettings={handleSettings}
        onCenter={handleCenter}
      />

      {/* Layer Panel */}
      <LayerPanel
        layerVisibility={layerVisibility}
        onToggleLayer={toggleLayer}
        isCollapsed={false}
        onToggleCollapse={() => {}}
      />

      {/* Map Legend */}
      <MapLegend />

      {/* Status Bar */}
      <MapStatusBar
        coordinates={currentCoordinates || undefined}
        zoom={currentZoom || undefined}
        mapLoaded={isMapLoaded}
        activeDataPoints={getActiveDataPointsCount()}
      />

      {/* Search Panel */}
      {showSearchPanel && (
        <SearchPanel
          onClose={() => setShowSearchPanel(false)}
          onLocationSelect={handleLocationSelect}
        />
      )}

      {/* Measure Panel */}
      {showMeasurePanel && (
        <MeasurePanel
          onClose={() => setShowMeasurePanel(false)}
          onStartMeasure={handleStartMeasure}
        />
      )}

      {/* AI Analysis Panel */}
      {showAIAnalysis && (
        <AIAnalysisPanel 
          visibleData={getVisibleData()} 
          onClose={() => setShowAIAnalysis(false)}
          isFullscreen={isFullscreen}
        />
      )}
    </div>
  );
}