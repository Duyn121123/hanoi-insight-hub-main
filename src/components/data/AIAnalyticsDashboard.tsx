import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useRealTimeData } from '@/hooks/useRealTimeData'
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle,
  BarChart3,
  Activity,
  Lightbulb,
  RefreshCw
} from 'lucide-react'
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'

interface AnalyticsResult {
  id: string
  analysis_name: string
  analysis_type: string
  results: any
  confidence_score: number
  created_at: string
  execution_time_ms: number
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8']

export default function AIAnalyticsDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('daily')
  const [generating, setGenerating] = useState(false)
  const { toast } = useToast()

  const { 
    data: analyticsResults, 
    loading,
    refetch
  } = useRealTimeData(
    'ai_analytics_results' as any,
    { analysis_type: 'dashboard_analytics' },
    { column: 'created_at', ascending: false }
  )

  const generateAnalytics = async () => {
    setGenerating(true)
    try {
      const { data, error } = await supabase.functions.invoke('generate-dashboard-analytics', {
        body: {
          period: selectedPeriod,
          date_range: {
            start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            end: new Date().toISOString()
          }
        }
      })

      if (error) throw error

      toast({
        title: 'Analytics generated successfully',
        description: 'New insights are now available'
      })

      refetch()
    } catch (error: any) {
      toast({
        title: 'Failed to generate analytics',
        description: error.message,
        variant: 'destructive'
      })
    } finally {
      setGenerating(false)
    }
  }

  const latestAnalytics = analyticsResults[0]?.results || {}

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'decreasing':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Activity className="h-4 w-4 text-blue-500" />
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>AI Analytics Dashboard</CardTitle>
          <CardDescription>Loading analytics data...</CardDescription>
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
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Analytics Dashboard
            </CardTitle>
            <CardDescription>
              AI-powered insights and predictive analytics for city operations
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
            <Button 
              onClick={generateAnalytics}
              disabled={generating}
              size="sm"
            >
              {generating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Generate Analytics
                </>
              )}
            </Button>
          </div>
        </CardHeader>
      </Card>

      {latestAnalytics.summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Environmental Score</p>
                  <p className={`text-2xl font-bold ${getScoreColor(latestAnalytics.summary.environmental_score)}`}>
                    {Math.round(latestAnalytics.summary.environmental_score)}%
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <Progress 
                value={latestAnalytics.summary.environmental_score} 
                className="mt-2"
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Active Sensors</p>
                  <p className="text-2xl font-bold">{latestAnalytics.summary.total_sensors}</p>
                </div>
                <Activity className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Active Alerts</p>
                  <p className="text-2xl font-bold text-red-500">{latestAnalytics.summary.active_alerts}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Citizen Reports</p>
                  <p className="text-2xl font-bold">{latestAnalytics.summary.citizen_reports}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Tabs defaultValue="environmental" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="environmental">Environmental</TabsTrigger>
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="citizen">Citizen</TabsTrigger>
          <TabsTrigger value="emergency">Emergency</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="environmental" className="space-y-4">
          {latestAnalytics.environmental && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Environmental Parameters</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(latestAnalytics.environmental).map(([param, data]: [string, any]) => (
                      <div key={param} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="font-medium capitalize">{param.replace('_', ' ')}</span>
                          {getTrendIcon(data.trend)}
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{Math.round(data.average)}</div>
                          <Badge variant={data.status === 'good' ? 'default' : 'secondary'}>
                            {data.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Parameter Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(latestAnalytics.environmental).map(([param, data]: [string, any], index) => ({
                          name: param.replace('_', ' '),
                          value: data.readings_count,
                          fill: COLORS[index % COLORS.length]
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {Object.entries(latestAnalytics.environmental).map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="traffic" className="space-y-4">
          {latestAnalytics.traffic && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Traffic Incidents by Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={Object.entries(latestAnalytics.traffic.by_type).map(([type, count]) => ({
                      type,
                      count
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="type" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="hsl(var(--primary))" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Traffic Hotspots</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {latestAnalytics.traffic.hotspots?.map((hotspot: any, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="font-medium">{hotspot.location}</span>
                        <Badge variant="destructive">{hotspot.count} incidents</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="citizen" className="space-y-4">
          {latestAnalytics.citizen_engagement && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Reports by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(latestAnalytics.citizen_engagement.by_category).map(([category, count], index) => ({
                          name: category,
                          value: count,
                          fill: COLORS[index % COLORS.length]
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        dataKey="value"
                      >
                        {Object.entries(latestAnalytics.citizen_engagement.by_category).map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Engagement Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Total Reports</span>
                      <span className="font-bold">{latestAnalytics.citizen_engagement.total_reports}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Response Rate</span>
                      <span className="font-bold">{Math.round(latestAnalytics.citizen_engagement.response_rate)}%</span>
                    </div>
                    <Progress value={latestAnalytics.citizen_engagement.response_rate} />
                    {latestAnalytics.citizen_engagement.satisfaction_score && (
                      <div className="flex items-center justify-between">
                        <span>Satisfaction Score</span>
                        <span className="font-bold">{latestAnalytics.citizen_engagement.satisfaction_score.toFixed(1)}/5</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="emergency" className="space-y-4">
          {latestAnalytics.emergency_response && (
            <Card>
              <CardHeader>
                <CardTitle>Emergency Response Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">{latestAnalytics.emergency_response.total_alerts}</div>
                    <div className="text-sm text-muted-foreground">Total Alerts</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {Math.round(latestAnalytics.emergency_response.avg_response_time || 0)}m
                    </div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {Math.round(latestAnalytics.emergency_response.resolution_rate || 0)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Resolution Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          {latestAnalytics.predictions && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Air Quality Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Current Value</span>
                      <span className="font-bold">{latestAnalytics.predictions.air_quality_forecast?.current_value}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Predicted Value</span>
                      <span className="font-bold">{latestAnalytics.predictions.air_quality_forecast?.prediction}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Trend</span>
                      <div className="flex items-center gap-2">
                        {getTrendIcon(latestAnalytics.predictions.air_quality_forecast?.trend)}
                        <span>{latestAnalytics.predictions.air_quality_forecast?.trend}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Confidence</span>
                      <span className="font-bold">{Math.round((latestAnalytics.predictions.air_quality_forecast?.confidence || 0) * 100)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Emergency Risk Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className={`text-3xl font-bold ${
                        latestAnalytics.predictions.emergency_risk?.risk_level === 'high' ? 'text-red-500' :
                        latestAnalytics.predictions.emergency_risk?.risk_level === 'medium' ? 'text-yellow-500' :
                        'text-green-500'
                      }`}>
                        {latestAnalytics.predictions.emergency_risk?.risk_level?.toUpperCase()}
                      </div>
                      <div className="text-sm text-muted-foreground">Risk Level</div>
                    </div>
                    <Progress 
                      value={latestAnalytics.predictions.emergency_risk?.risk_score} 
                      className="mt-2"
                    />
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Recent Alerts</span>
                        <span>{latestAnalytics.predictions.emergency_risk?.factors?.recent_alerts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Environmental Concerns</span>
                        <span>{latestAnalytics.predictions.emergency_risk?.factors?.environmental_concerns}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {latestAnalytics.recommendations && latestAnalytics.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5" />
              AI Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {latestAnalytics.recommendations.map((rec: any, index: number) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{rec.title}</h4>
                    <Badge variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}>
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                  <div className="space-y-1">
                    {rec.action_items?.map((item: string, itemIndex: number) => (
                      <div key={itemIndex} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-green-500" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}