import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface SensorReading {
  sensor_id: string
  sensor_type: string
  value: number
  unit: string
  location: {
    lat: number
    lng: number
    address?: string
  }
  metadata?: Record<string, any>
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { readings } = await req.json() as { readings: SensorReading[] }

    console.log(`Processing ${readings.length} sensor readings`)

    // Process each reading
    const processedReadings = []
    const alerts = []

    for (const reading of readings) {
      // Store environmental reading
      const { data: storedReading, error: storeError } = await supabase
        .from('environmental_readings')
        .insert({
          sensor_id: reading.sensor_id,
          parameter_type: reading.sensor_type,
          value: reading.value,
          unit: reading.unit,
          location: reading.location,
          metadata: reading.metadata || {}
        })
        .select()
        .single()

      if (storeError) {
        console.error('Error storing reading:', storeError)
        continue
      }

      processedReadings.push(storedReading)

      // Check for alert conditions
      const alertConditions = await checkAlertConditions(reading)
      if (alertConditions.length > 0) {
        for (const condition of alertConditions) {
          alerts.push({
            type: 'environmental',
            severity: condition.severity,
            title: `${reading.sensor_type} Alert`,
            message: condition.message,
            location: reading.location,
            sensor_id: reading.sensor_id,
            triggered_at: new Date().toISOString(),
            metadata: {
              sensor_reading: reading,
              threshold: condition.threshold,
              current_value: reading.value
            }
          })
        }
      }

      // Update dashboard metrics
      await updateDashboardMetrics(supabase, reading)
    }

    // Store any alerts
    if (alerts.length > 0) {
      await supabase
        .from('emergency_alerts')
        .insert(alerts)
    }

    // Generate AI insights
    const insights = await generateAIInsights(readings)

    console.log(`Processed ${processedReadings.length} readings, generated ${alerts.length} alerts`)

    return new Response(
      JSON.stringify({
        success: true,
        processed_count: processedReadings.length,
        alerts_generated: alerts.length,
        insights
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )

  } catch (error) {
    console.error('Error processing sensor data:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})

async function checkAlertConditions(reading: SensorReading) {
  const conditions = []

  // Define thresholds for different sensor types
  const thresholds = {
    'air_quality': { critical: 150, warning: 100 },
    'noise_level': { critical: 85, warning: 70 },
    'temperature': { critical: 40, warning: 35 },
    'humidity': { critical: 90, warning: 80 },
    'pm2.5': { critical: 75, warning: 50 },
    'pm10': { critical: 150, warning: 100 }
  }

  const threshold = thresholds[reading.sensor_type as keyof typeof thresholds]
  if (!threshold) return conditions

  if (reading.value >= threshold.critical) {
    conditions.push({
      severity: 'critical',
      message: `${reading.sensor_type} level critically high: ${reading.value} ${reading.unit}`,
      threshold: threshold.critical
    })
  } else if (reading.value >= threshold.warning) {
    conditions.push({
      severity: 'warning',
      message: `${reading.sensor_type} level elevated: ${reading.value} ${reading.unit}`,
      threshold: threshold.warning
    })
  }

  return conditions
}

async function updateDashboardMetrics(supabase: any, reading: SensorReading) {
  const today = new Date().toISOString().split('T')[0]
  
  // Update or insert metric for this sensor type
  await supabase
    .from('dashboard_metrics')
    .upsert({
      metric_name: `avg_${reading.sensor_type}`,
      metric_value: reading.value,
      metric_type: 'environmental',
      period: 'daily',
      date: today,
      metadata: {
        sensor_id: reading.sensor_id,
        location: reading.location,
        last_updated: new Date().toISOString()
      }
    }, {
      onConflict: 'metric_name,date'
    })
}

async function generateAIInsights(readings: SensorReading[]) {
  // Analyze patterns in the readings
  const insights = []

  // Group readings by type
  const readingsByType = readings.reduce((acc, reading) => {
    if (!acc[reading.sensor_type]) acc[reading.sensor_type] = []
    acc[reading.sensor_type].push(reading)
    return acc
  }, {} as Record<string, SensorReading[]>)

  // Generate insights for each type
  for (const [type, typeReadings] of Object.entries(readingsByType)) {
    const values = typeReadings.map(r => r.value)
    const avg = values.reduce((a, b) => a + b, 0) / values.length
    const max = Math.max(...values)
    const min = Math.min(...values)

    let trend = 'stable'
    if (values.length > 1) {
      const first = values[0]
      const last = values[values.length - 1]
      const change = ((last - first) / first) * 100
      
      if (change > 10) trend = 'increasing'
      else if (change < -10) trend = 'decreasing'
    }

    insights.push({
      sensor_type: type,
      average: avg,
      max_value: max,
      min_value: min,
      trend,
      reading_count: typeReadings.length,
      recommendation: generateRecommendation(type, avg, trend)
    })
  }

  return insights
}

function generateRecommendation(sensorType: string, average: number, trend: string) {
  const recommendations = {
    'air_quality': {
      good: 'Air quality is good. Continue monitoring.',
      moderate: 'Air quality is moderate. Consider reducing outdoor activities for sensitive individuals.',
      poor: 'Air quality is poor. Implement air quality improvement measures.'
    },
    'noise_level': {
      good: 'Noise levels are within acceptable limits.',
      moderate: 'Noise levels are elevated. Consider noise reduction measures.',
      poor: 'Noise levels are concerning. Immediate noise reduction required.'
    }
  }

  const thresholds = {
    'air_quality': { good: 50, moderate: 100 },
    'noise_level': { good: 55, moderate: 70 }
  }

  const sensorThresholds = thresholds[sensorType as keyof typeof thresholds]
  if (!sensorThresholds) return 'Continue monitoring this parameter.'

  let level = 'good'
  if (average > sensorThresholds.moderate) level = 'poor'
  else if (average > sensorThresholds.good) level = 'moderate'

  const sensorRecs = recommendations[sensorType as keyof typeof recommendations]
  return sensorRecs ? sensorRecs[level as keyof typeof sensorRecs] : 'Continue monitoring this parameter.'
}