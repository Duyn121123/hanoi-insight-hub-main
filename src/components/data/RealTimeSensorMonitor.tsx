import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { useRealTimeData } from '@/hooks/useRealTimeData'
import { Thermometer, Wind, Droplets, Activity, AlertTriangle, CheckCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'

interface SensorReading {
  id: string
  sensor_id: string
  parameter_type: string
  value: number
  unit: string
  quality_score: number
  recorded_at: string
  metadata: any
}

interface Sensor {
  id: string
  sensor_id: string
  name: string
  type: string
  status: string
  location: {
    lat: number
    lng: number
    address?: string
  }
  last_reading: string
}

export default function RealTimeSensorMonitor() {
  const [selectedSensor, setSelectedSensor] = useState<string | null>(null)
  const [simulationRunning, setSimulationRunning] = useState(false)
  const { toast } = useToast()

  const { 
    data: sensors, 
    loading: sensorsLoading 
  } = useRealTimeData('environmental_sensors' as any, {}, { column: 'updated_at', ascending: false })

  const { 
    data: readings, 
    loading: readingsLoading 
  } = useRealTimeData(
    'environmental_readings' as any,
    selectedSensor ? { sensor_id: selectedSensor } : {},
    { column: 'recorded_at', ascending: false }
  )

  const getSensorIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'temperature':
        return <Thermometer className="h-4 w-4" />
      case 'air_quality':
        return <Wind className="h-4 w-4" />
      case 'humidity':
        return <Droplets className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500'
      case 'warning':
        return 'bg-yellow-500'
      case 'error':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getParameterStatus = (type: string, value: number) => {
    const thresholds = {
      'air_quality': { good: 50, moderate: 100, poor: 150 },
      'temperature': { good: 25, moderate: 35, poor: 40 },
      'humidity': { good: 60, moderate: 80, poor: 90 },
      'noise_level': { good: 55, moderate: 70, poor: 85 }
    }

    const threshold = thresholds[type as keyof typeof thresholds]
    if (!threshold) return 'unknown'

    if (value <= threshold.good) return 'good'
    if (value <= threshold.moderate) return 'moderate'
    return 'poor'
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'good':
        return 'default'
      case 'moderate':
        return 'secondary'
      case 'poor':
        return 'destructive'
      default:
        return 'outline'
    }
  }

  const startSimulation = async () => {
    setSimulationRunning(true)
    
    // Generate mock sensor data
    const mockReadings = [
      {
        sensor_id: 'AIR-001',
        sensor_type: 'air_quality',
        value: Math.floor(Math.random() * 200) + 20,
        unit: 'AQI',
        location: { lat: 21.0285, lng: 105.8542 }
      },
      {
        sensor_id: 'TEMP-001',
        sensor_type: 'temperature',
        value: Math.floor(Math.random() * 20) + 20,
        unit: '°C',
        location: { lat: 21.0285, lng: 105.8542 }
      },
      {
        sensor_id: 'HUM-001',
        sensor_type: 'humidity',
        value: Math.floor(Math.random() * 40) + 40,
        unit: '%',
        location: { lat: 21.0285, lng: 105.8542 }
      }
    ]

    try {
      const { error } = await supabase.functions.invoke('process-sensor-data', {
        body: { readings: mockReadings }
      })

      if (error) throw error

      toast({
        title: 'Simulation started',
        description: 'Mock sensor data is being processed'
      })
    } catch (error: any) {
      toast({
        title: 'Simulation failed',
        description: error.message,
        variant: 'destructive'
      })
    } finally {
      setSimulationRunning(false)
    }
  }

  const chartData = readings.slice(0, 20).reverse().map((reading: SensorReading) => ({
    time: new Date(reading.recorded_at).toLocaleTimeString(),
    value: reading.value,
    quality: reading.quality_score
  }))

  if (sensorsLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Real-time Sensor Monitor</CardTitle>
          <CardDescription>Loading sensor data...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Real-time Sensor Monitor</CardTitle>
            <CardDescription>
              Monitor environmental sensors and data quality in real-time
            </CardDescription>
          </div>
          <Button 
            onClick={startSimulation}
            disabled={simulationRunning}
            size="sm"
          >
            {simulationRunning ? 'Simulating...' : 'Start Simulation'}
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sensors.map((sensor: Sensor) => (
              <Card 
                key={sensor.id}
                className={`cursor-pointer transition-all ${
                  selectedSensor === sensor.sensor_id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedSensor(sensor.sensor_id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getSensorIcon(sensor.type)}
                      <span className="font-medium">{sensor.name}</span>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(sensor.status)}`} />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Type</span>
                      <span>{sensor.type}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">ID</span>
                      <span>{sensor.sensor_id}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status</span>
                      <Badge variant={sensor.status === 'active' ? 'default' : 'secondary'}>
                        {sensor.status}
                      </Badge>
                    </div>
                    {sensor.location?.address && (
                      <div className="text-xs text-muted-foreground">
                        {sensor.location.address}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedSensor && (
        <Card>
          <CardHeader>
            <CardTitle>Sensor Data: {selectedSensor}</CardTitle>
            <CardDescription>Real-time readings and trends</CardDescription>
          </CardHeader>
          <CardContent>
            {readingsLoading ? (
              <div className="flex items-center justify-center h-48">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              </div>
            ) : readings.length > 0 ? (
              <div className="space-y-6">
                {/* Latest Reading */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {readings.slice(0, 1).map((reading: SensorReading) => {
                    const status = getParameterStatus(reading.parameter_type, reading.value)
                    return (
                      <Card key={reading.id}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{reading.parameter_type}</span>
                            {status === 'good' ? (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            ) : (
                              <AlertTriangle className="h-4 w-4 text-yellow-500" />
                            )}
                          </div>
                          <div className="text-2xl font-bold">
                            {reading.value} {reading.unit}
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <Badge variant={getStatusBadgeVariant(status)}>
                              {status}
                            </Badge>
                            <div className="text-xs text-muted-foreground">
                              Quality: {reading.quality_score}%
                            </div>
                          </div>
                          <Progress 
                            value={reading.quality_score} 
                            className="mt-2 h-1"
                          />
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {/* Chart */}
                {chartData.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Trends</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" />
                          <YAxis />
                          <Tooltip />
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke="hsl(var(--primary))" 
                            strokeWidth={2}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                )}

                {/* Recent Readings Table */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Readings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {readings.slice(0, 10).map((reading: SensorReading) => (
                        <div 
                          key={reading.id}
                          className="flex items-center justify-between py-2 border-b last:border-b-0"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium">
                              {reading.parameter_type}
                            </span>
                            <Badge variant={getStatusBadgeVariant(
                              getParameterStatus(reading.parameter_type, reading.value)
                            )}>
                              {reading.value} {reading.unit}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {new Date(reading.recorded_at).toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No readings available for this sensor
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}