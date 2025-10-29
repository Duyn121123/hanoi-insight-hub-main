import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { useRealTimeData } from '@/hooks/useRealTimeData'
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Plus,
  Siren,
  Users,
  Activity,
  RefreshCw
} from 'lucide-react'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'

interface Alert {
  id: string
  type: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  status: string
  location: any
  metadata: any
  created_at: string
  responded_at?: string
  resolved_at?: string
}

export default function EmergencyAlertCenter() {
  const [isCreating, setIsCreating] = useState(false)
  const [newAlert, setNewAlert] = useState({
    type: '',
    severity: 'medium' as const,
    title: '',
    message: '',
    location: { lat: 21.0285, lng: 105.8542, address: 'Hanoi, Vietnam' }
  })
  const { toast } = useToast()

  const { 
    data: alerts, 
    loading,
    refetch
  } = useRealTimeData('emergency_alerts' as any, {}, { column: 'created_at', ascending: false })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500 text-white'
      case 'high':
        return 'bg-orange-500 text-white'
      case 'medium':
        return 'bg-yellow-500 text-black'
      case 'low':
        return 'bg-blue-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'responded':
        return <Activity className="h-4 w-4 text-blue-500" />
      case 'active':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const createAlert = async () => {
    if (!newAlert.type || !newAlert.title || !newAlert.message) {
      toast({
        title: 'Missing information',
        description: 'Please fill in all required fields',
        variant: 'destructive'
      })
      return
    }

    setIsCreating(true)
    try {
      const { error } = await supabase.functions.invoke('emergency-alert-processor', {
        body: {
          alert: newAlert,
          targets: [] // Will use automatic targeting
        }
      })

      if (error) throw error

      toast({
        title: 'Alert created successfully',
        description: 'Emergency alert has been processed and notifications sent'
      })

      setNewAlert({
        type: '',
        severity: 'medium',
        title: '',
        message: '',
        location: { lat: 21.0285, lng: 105.8542, address: 'Hanoi, Vietnam' }
      })
      
      refetch()
    } catch (error: any) {
      toast({
        title: 'Failed to create alert',
        description: error.message,
        variant: 'destructive'
      })
    } finally {
      setIsCreating(false)
    }
  }

  const updateAlertStatus = async (alertId: string, status: string) => {
    try {
      const updateData: any = { status }
      
      if (status === 'responded' && !alerts.find(a => a.id === alertId)?.responded_at) {
        updateData.responded_at = new Date().toISOString()
      } else if (status === 'resolved') {
        updateData.resolved_at = new Date().toISOString()
      }

      const { error } = await supabase
        .from('emergency_alerts' as any)
        .update(updateData)
        .eq('id', alertId)

      if (error) throw error

      toast({
        title: 'Alert updated',
        description: `Alert status changed to ${status}`
      })

      refetch()
    } catch (error: any) {
      toast({
        title: 'Failed to update alert',
        description: error.message,
        variant: 'destructive'
      })
    }
  }

  const alertTypes = [
    'environmental',
    'traffic',
    'fire',
    'medical',
    'security',
    'infrastructure',
    'weather',
    'other'
  ]

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Emergency Alert Center</CardTitle>
          <CardDescription>Loading alerts...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const activeAlerts = alerts.filter((alert: Alert) => alert.status === 'active')
  const respondedAlerts = alerts.filter((alert: Alert) => alert.status === 'responded')
  const resolvedAlerts = alerts.filter((alert: Alert) => alert.status === 'resolved')

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Siren className="h-5 w-5" />
              Emergency Alert Center
            </CardTitle>
            <CardDescription>
              Monitor and manage emergency alerts in real-time
            </CardDescription>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Alert
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Create Emergency Alert</DialogTitle>
                <DialogDescription>
                  Create a new emergency alert that will be processed and distributed automatically
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Alert Type</Label>
                  <Select value={newAlert.type} onValueChange={(value) => setNewAlert(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select alert type" />
                    </SelectTrigger>
                    <SelectContent>
                      {alertTypes.map(type => (
                        <SelectItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="severity">Severity</Label>
                  <Select value={newAlert.severity} onValueChange={(value: any) => setNewAlert(prev => ({ ...prev, severity: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={newAlert.title}
                    onChange={(e) => setNewAlert(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Alert title"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={newAlert.message}
                    onChange={(e) => setNewAlert(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Alert message"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Location</Label>
                  <Input
                    id="address"
                    value={newAlert.location.address}
                    onChange={(e) => setNewAlert(prev => ({ 
                      ...prev, 
                      location: { ...prev.location, address: e.target.value }
                    }))}
                    placeholder="Location address"
                  />
                </div>

                <Button 
                  onClick={createAlert}
                  disabled={isCreating}
                  className="w-full"
                >
                  {isCreating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Creating Alert...
                    </>
                  ) : (
                    'Create Alert'
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Active Alerts</p>
                    <p className="text-2xl font-bold text-red-500">{activeAlerts.length}</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Under Response</p>
                    <p className="text-2xl font-bold text-blue-500">{respondedAlerts.length}</p>
                  </div>
                  <Activity className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Resolved Today</p>
                    <p className="text-2xl font-bold text-green-500">{resolvedAlerts.length}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>Latest emergency alerts and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No alerts found. Create your first alert to get started.
              </div>
            ) : (
              alerts.slice(0, 10).map((alert: Alert) => (
                <Card key={alert.id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {getStatusIcon(alert.status)}
                        <h4 className="font-semibold">{alert.title}</h4>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {alert.type}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        {alert.message}
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(alert.created_at).toLocaleString()}
                        </div>
                        {alert.location?.address && (
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {alert.location.address}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 ml-4">
                      {alert.status === 'active' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateAlertStatus(alert.id, 'responded')}
                        >
                          Respond
                        </Button>
                      )}
                      {(alert.status === 'active' || alert.status === 'responded') && (
                        <Button
                          size="sm"
                          onClick={() => updateAlertStatus(alert.id, 'resolved')}
                        >
                          Resolve
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}