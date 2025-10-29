import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface AnalyticsRequest {
  period: 'daily' | 'weekly' | 'monthly'
  date_range?: {
    start: string
    end: string
  }
  metrics?: string[]
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const body = await req.json() as AnalyticsRequest
    const { period = 'daily', date_range, metrics } = body

    console.log(`Generating analytics for period: ${period}`)

    // Get date range
    const endDate = date_range?.end ? new Date(date_range.end) : new Date()
    const startDate = date_range?.start ? new Date(date_range.start) : new Date(endDate.getTime() - (30 * 24 * 60 * 60 * 1000)) // 30 days ago

    // Generate comprehensive analytics
    const analytics = {
      summary: await generateSummaryMetrics(supabase, startDate, endDate),
      environmental: await generateEnvironmentalAnalytics(supabase, startDate, endDate),
      traffic: await generateTrafficAnalytics(supabase, startDate, endDate),
      citizen_engagement: await generateCitizenEngagementAnalytics(supabase, startDate, endDate),
      emergency_response: await generateEmergencyAnalytics(supabase, startDate, endDate),
      trends: await generateTrendAnalysis(supabase, startDate, endDate, period),
      predictions: await generatePredictiveAnalytics(supabase, startDate, endDate),
      recommendations: await generateRecommendations(supabase, startDate, endDate)
    }

    // Store analytics results
    await supabase
      .from('ai_analytics_results')
      .insert({
        analysis_name: `Dashboard Analytics - ${period}`,
        analysis_type: 'dashboard_analytics',
        data_source: 'dashboard_metrics',
        results: analytics,
        input_parameters: {
          period,
          date_range: {
            start: startDate.toISOString(),
            end: endDate.toISOString()
          },
          metrics
        },
        confidence_score: 0.85
      })

    return new Response(
      JSON.stringify({
        success: true,
        analytics,
        generated_at: new Date().toISOString()
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )

  } catch (error) {
    console.error('Error generating analytics:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})

async function generateSummaryMetrics(supabase: any, startDate: Date, endDate: Date) {
  const summary = {
    total_sensors: 0,
    active_alerts: 0,
    citizen_reports: 0,
    response_time_avg: 0,
    environmental_score: 0,
    traffic_efficiency: 0
  }

  // Count environmental sensors
  const { count: sensorCount } = await supabase
    .from('environmental_sensors')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active')

  summary.total_sensors = sensorCount || 0

  // Count active alerts
  const { count: alertCount } = await supabase
    .from('emergency_alerts')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active')

  summary.active_alerts = alertCount || 0

  // Count citizen reports in period
  const { count: reportCount } = await supabase
    .from('citizen_reports')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString())

  summary.citizen_reports = reportCount || 0

  // Calculate environmental score (based on recent readings)
  const { data: envReadings } = await supabase
    .from('environmental_readings')
    .select('parameter_type, value')
    .gte('recorded_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()) // Last 24 hours
    .limit(100)

  if (envReadings && envReadings.length > 0) {
    summary.environmental_score = calculateEnvironmentalScore(envReadings)
  }

  return summary
}

async function generateEnvironmentalAnalytics(supabase: any, startDate: Date, endDate: Date) {
  const { data: readings } = await supabase
    .from('environmental_readings')
    .select('*')
    .gte('recorded_at', startDate.toISOString())
    .lte('recorded_at', endDate.toISOString())
    .order('recorded_at', { ascending: false })

  if (!readings || readings.length === 0) {
    return { message: 'No environmental data available for this period' }
  }

  // Group by parameter type
  const byParameter = readings.reduce((acc: any, reading: any) => {
    if (!acc[reading.parameter_type]) {
      acc[reading.parameter_type] = []
    }
    acc[reading.parameter_type].push(reading.value)
    return acc
  }, {})

  const analytics = {}
  for (const [parameter, values] of Object.entries(byParameter)) {
    const numValues = values as number[]
    analytics[parameter] = {
      average: numValues.reduce((a, b) => a + b, 0) / numValues.length,
      min: Math.min(...numValues),
      max: Math.max(...numValues),
      readings_count: numValues.length,
      trend: calculateTrend(numValues),
      status: getParameterStatus(parameter, numValues[numValues.length - 1])
    }
  }

  return analytics
}

async function generateTrafficAnalytics(supabase: any, startDate: Date, endDate: Date) {
  const { data: incidents } = await supabase
    .from('traffic_incidents')
    .select('*')
    .gte('reported_at', startDate.toISOString())
    .lte('reported_at', endDate.toISOString())

  if (!incidents || incidents.length === 0) {
    return { message: 'No traffic data available for this period' }
  }

  const byType = incidents.reduce((acc: any, incident: any) => {
    if (!acc[incident.type]) acc[incident.type] = 0
    acc[incident.type]++
    return acc
  }, {})

  const bySeverity = incidents.reduce((acc: any, incident: any) => {
    if (!acc[incident.severity]) acc[incident.severity] = 0
    acc[incident.severity]++
    return acc
  }, {})

  return {
    total_incidents: incidents.length,
    by_type: byType,
    by_severity: bySeverity,
    avg_resolution_time: calculateAvgResolutionTime(incidents),
    hotspots: identifyTrafficHotspots(incidents)
  }
}

async function generateCitizenEngagementAnalytics(supabase: any, startDate: Date, endDate: Date) {
  const { data: reports } = await supabase
    .from('citizen_reports')
    .select('*')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString())

  if (!reports || reports.length === 0) {
    return { message: 'No citizen reports available for this period' }
  }

  const byCategory = reports.reduce((acc: any, report: any) => {
    if (!acc[report.category]) acc[report.category] = 0
    acc[report.category]++
    return acc
  }, {})

  const byStatus = reports.reduce((acc: any, report: any) => {
    if (!acc[report.status]) acc[report.status] = 0
    acc[report.status]++
    return acc
  }, {})

  return {
    total_reports: reports.length,
    by_category: byCategory,
    by_status: byStatus,
    response_rate: calculateResponseRate(reports),
    satisfaction_score: calculateSatisfactionScore(reports)
  }
}

async function generateEmergencyAnalytics(supabase: any, startDate: Date, endDate: Date) {
  const { data: alerts } = await supabase
    .from('emergency_alerts')
    .select('*')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString())

  if (!alerts || alerts.length === 0) {
    return { message: 'No emergency alerts for this period' }
  }

  return {
    total_alerts: alerts.length,
    by_severity: alerts.reduce((acc: any, alert: any) => {
      if (!acc[alert.severity]) acc[alert.severity] = 0
      acc[alert.severity]++
      return acc
    }, {}),
    avg_response_time: calculateAvgResponseTime(alerts),
    resolution_rate: calculateResolutionRate(alerts)
  }
}

async function generateTrendAnalysis(supabase: any, startDate: Date, endDate: Date, period: string) {
  // Analyze trends in key metrics over time
  const trends = {
    environmental_quality: await analyzeTrend(supabase, 'environmental_readings', 'value', startDate, endDate),
    citizen_engagement: await analyzeTrend(supabase, 'citizen_reports', 'created_at', startDate, endDate),
    emergency_frequency: await analyzeTrend(supabase, 'emergency_alerts', 'created_at', startDate, endDate)
  }

  return trends
}

async function generatePredictiveAnalytics(supabase: any, startDate: Date, endDate: Date) {
  // Simple predictive analytics based on historical patterns
  return {
    air_quality_forecast: await predictAirQuality(supabase),
    traffic_prediction: await predictTrafficPatterns(supabase),
    emergency_risk: await assessEmergencyRisk(supabase)
  }
}

async function generateRecommendations(supabase: any, startDate: Date, endDate: Date) {
  const recommendations = []

  // Environmental recommendations
  const { data: recentReadings } = await supabase
    .from('environmental_readings')
    .select('*')
    .gte('recorded_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
    .limit(50)

  if (recentReadings) {
    const airQualityReadings = recentReadings.filter(r => r.parameter_type === 'air_quality')
    if (airQualityReadings.length > 0) {
      const avgAirQuality = airQualityReadings.reduce((sum, r) => sum + r.value, 0) / airQualityReadings.length
      if (avgAirQuality > 100) {
        recommendations.push({
          category: 'environmental',
          priority: 'high',
          title: 'Air Quality Improvement Needed',
          description: 'Consider implementing traffic restrictions and monitoring industrial emissions.',
          action_items: [
            'Increase public transport frequency',
            'Monitor industrial emission sources',
            'Issue air quality advisories'
          ]
        })
      }
    }
  }

  // Traffic recommendations
  const { data: recentIncidents } = await supabase
    .from('traffic_incidents')
    .select('*')
    .gte('reported_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())

  if (recentIncidents && recentIncidents.length > 10) {
    recommendations.push({
      category: 'traffic',
      priority: 'medium',
      title: 'Traffic Management Optimization',
      description: 'High incident frequency suggests need for traffic flow improvements.',
      action_items: [
        'Review traffic signal timing',
        'Implement adaptive traffic control',
        'Increase traffic police presence'
      ]
    })
  }

  return recommendations
}

// Helper functions
function calculateEnvironmentalScore(readings: any[]) {
  // Simple scoring algorithm - in reality this would be more sophisticated
  const scores = readings.map(reading => {
    const thresholds = {
      'air_quality': { good: 50, moderate: 100, poor: 150 },
      'noise_level': { good: 55, moderate: 70, poor: 85 }
    }
    
    const threshold = thresholds[reading.parameter_type as keyof typeof thresholds]
    if (!threshold) return 75 // neutral score
    
    if (reading.value <= threshold.good) return 100
    if (reading.value <= threshold.moderate) return 75
    if (reading.value <= threshold.poor) return 50
    return 25
  })
  
  return scores.reduce((sum, score) => sum + score, 0) / scores.length
}

function calculateTrend(values: number[]) {
  if (values.length < 2) return 'stable'
  const first = values[0]
  const last = values[values.length - 1]
  const change = ((last - first) / first) * 100
  
  if (change > 10) return 'increasing'
  if (change < -10) return 'decreasing'
  return 'stable'
}

function getParameterStatus(parameter: string, value: number) {
  const thresholds = {
    'air_quality': { good: 50, moderate: 100 },
    'noise_level': { good: 55, moderate: 70 },
    'temperature': { good: 25, moderate: 35 },
    'humidity': { good: 60, moderate: 80 }
  }
  
  const threshold = thresholds[parameter as keyof typeof thresholds]
  if (!threshold) return 'unknown'
  
  if (value <= threshold.good) return 'good'
  if (value <= threshold.moderate) return 'moderate'
  return 'poor'
}

function calculateAvgResolutionTime(incidents: any[]) {
  const resolved = incidents.filter(i => i.resolved_at)
  if (resolved.length === 0) return null
  
  const times = resolved.map(i => 
    new Date(i.resolved_at).getTime() - new Date(i.reported_at).getTime()
  )
  
  return times.reduce((sum, time) => sum + time, 0) / times.length / (1000 * 60) // minutes
}

function identifyTrafficHotspots(incidents: any[]) {
  const locations = incidents.reduce((acc: any, incident: any) => {
    const key = `${incident.location?.lat?.toFixed(3)},${incident.location?.lng?.toFixed(3)}`
    if (!acc[key]) acc[key] = 0
    acc[key]++
    return acc
  }, {})
  
  return Object.entries(locations)
    .sort(([,a], [,b]) => (b as number) - (a as number))
    .slice(0, 5)
    .map(([location, count]) => ({ location, count }))
}

function calculateResponseRate(reports: any[]) {
  const responded = reports.filter(r => r.status !== 'submitted')
  return reports.length > 0 ? (responded.length / reports.length) * 100 : 0
}

function calculateSatisfactionScore(reports: any[]) {
  const withFeedback = reports.filter(r => r.metadata?.satisfaction_rating)
  if (withFeedback.length === 0) return null
  
  const total = withFeedback.reduce((sum, r) => sum + r.metadata.satisfaction_rating, 0)
  return total / withFeedback.length
}

function calculateAvgResponseTime(alerts: any[]) {
  const responded = alerts.filter(a => a.responded_at)
  if (responded.length === 0) return null
  
  const times = responded.map(a => 
    new Date(a.responded_at).getTime() - new Date(a.created_at).getTime()
  )
  
  return times.reduce((sum, time) => sum + time, 0) / times.length / (1000 * 60) // minutes
}

function calculateResolutionRate(alerts: any[]) {
  const resolved = alerts.filter(a => a.status === 'resolved')
  return alerts.length > 0 ? (resolved.length / alerts.length) * 100 : 0
}

async function analyzeTrend(supabase: any, table: string, field: string, startDate: Date, endDate: Date) {
  // Simple trend analysis - count records by day
  const { data } = await supabase
    .from(table)
    .select('created_at')
    .gte('created_at', startDate.toISOString())
    .lte('created_at', endDate.toISOString())
  
  if (!data) return { trend: 'stable', confidence: 0 }
  
  // Group by day and calculate trend
  const dailyCounts = data.reduce((acc: any, record: any) => {
    const day = record.created_at.split('T')[0]
    if (!acc[day]) acc[day] = 0
    acc[day]++
    return acc
  }, {})
  
  const values = Object.values(dailyCounts) as number[]
  return {
    trend: calculateTrend(values),
    daily_average: values.reduce((sum, val) => sum + val, 0) / values.length,
    confidence: 0.7
  }
}

async function predictAirQuality(supabase: any) {
  // Simple prediction based on recent trends
  const { data } = await supabase
    .from('environmental_readings')
    .select('value, recorded_at')
    .eq('parameter_type', 'air_quality')
    .order('recorded_at', { ascending: false })
    .limit(24) // Last 24 readings
  
  if (!data || data.length < 3) {
    return { prediction: 'insufficient_data', confidence: 0 }
  }
  
  const values = data.map(r => r.value).reverse() // chronological order
  const trend = calculateTrend(values)
  const current = values[values.length - 1]
  
  let prediction = current
  if (trend === 'increasing') prediction *= 1.1
  else if (trend === 'decreasing') prediction *= 0.9
  
  return {
    prediction: Math.round(prediction),
    trend,
    confidence: 0.6,
    current_value: current
  }
}

async function predictTrafficPatterns(supabase: any) {
  const { data } = await supabase
    .from('traffic_incidents')
    .select('*')
    .gte('reported_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString())
  
  if (!data) return { prediction: 'no_data' }
  
  const hourlyPatterns = data.reduce((acc: any, incident: any) => {
    const hour = new Date(incident.reported_at).getHours()
    if (!acc[hour]) acc[hour] = 0
    acc[hour]++
    return acc
  }, {})
  
  const peakHours = Object.entries(hourlyPatterns)
    .sort(([,a], [,b]) => (b as number) - (a as number))
    .slice(0, 3)
    .map(([hour]) => parseInt(hour))
  
  return {
    peak_hours: peakHours,
    daily_average: data.length / 7,
    prediction: 'moderate_congestion_expected'
  }
}

async function assessEmergencyRisk(supabase: any) {
  const { data: recentAlerts } = await supabase
    .from('emergency_alerts')
    .select('*')
    .gte('created_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
  
  const { data: environmentalData } = await supabase
    .from('environmental_readings')
    .select('*')
    .gte('recorded_at', new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()) // Last 6 hours
  
  let riskScore = 0
  
  if (recentAlerts && recentAlerts.length > 5) riskScore += 30
  if (environmentalData) {
    const criticalReadings = environmentalData.filter(r => {
      if (r.parameter_type === 'air_quality' && r.value > 150) return true
      if (r.parameter_type === 'noise_level' && r.value > 85) return true
      return false
    })
    if (criticalReadings.length > 0) riskScore += 40
  }
  
  let level = 'low'
  if (riskScore > 50) level = 'high'
  else if (riskScore > 25) level = 'medium'
  
  return {
    risk_level: level,
    risk_score: riskScore,
    factors: {
      recent_alerts: recentAlerts?.length || 0,
      environmental_concerns: environmentalData?.filter(r => r.value > 100).length || 0
    }
  }
}