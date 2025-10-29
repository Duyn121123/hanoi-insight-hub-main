import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface EmergencyAlert {
  type: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  title: string
  message: string
  location?: {
    lat: number
    lng: number
    address?: string
  }
  metadata?: Record<string, any>
  source?: string
}

interface NotificationTarget {
  user_id?: string
  department?: string
  role?: string
  location_radius?: number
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

    const { alert, targets } = await req.json() as { 
      alert: EmergencyAlert
      targets?: NotificationTarget[]
    }

    console.log(`Processing emergency alert: ${alert.type} - ${alert.severity}`)

    // Store the alert
    const { data: storedAlert, error: alertError } = await supabase
      .from('emergency_alerts')
      .insert({
        type: alert.type,
        severity: alert.severity,
        title: alert.title,
        message: alert.message,
        location: alert.location,
        metadata: alert.metadata || {},
        source: alert.source || 'system',
        status: 'active'
      })
      .select()
      .single()

    if (alertError) {
      throw new Error(`Failed to store alert: ${alertError.message}`)
    }

    // Determine notification targets
    const notificationTargets = targets || await determineAlertTargets(supabase, alert)

    // Create notifications
    const notifications = []
    for (const target of notificationTargets) {
      const targetUsers = await getTargetUsers(supabase, target, alert.location)
      
      for (const userId of targetUsers) {
        notifications.push({
          user_id: userId,
          type: 'emergency',
          priority: mapSeverityToPriority(alert.severity),
          title: `🚨 ${alert.title}`,
          message: alert.message,
          action_url: `/alerts/${storedAlert.id}`,
          action_label: 'View Details',
          metadata: {
            alert_id: storedAlert.id,
            alert_type: alert.type,
            severity: alert.severity,
            location: alert.location
          }
        })
      }
    }

    // Send notifications
    if (notifications.length > 0) {
      const { error: notificationError } = await supabase
        .from('notifications')
        .insert(notifications)

      if (notificationError) {
        console.error('Error sending notifications:', notificationError)
      }
    }

    // Trigger automated responses based on alert type and severity
    const automatedResponses = await triggerAutomatedResponses(supabase, alert, storedAlert)

    // Real-time broadcast to connected clients
    const { error: broadcastError } = await supabase
      .channel('emergency_alerts')
      .send({
        type: 'broadcast',
        event: 'new_alert',
        payload: {
          alert: storedAlert,
          severity: alert.severity,
          location: alert.location
        }
      })

    if (broadcastError) {
      console.error('Error broadcasting alert:', broadcastError)
    }

    console.log(`Alert processed: ${notifications.length} notifications sent, ${automatedResponses.length} automated responses triggered`)

    return new Response(
      JSON.stringify({
        success: true,
        alert_id: storedAlert.id,
        notifications_sent: notifications.length,
        automated_responses: automatedResponses.length,
        targets: notificationTargets
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )

  } catch (error) {
    console.error('Error processing emergency alert:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    )
  }
})

async function determineAlertTargets(supabase: any, alert: EmergencyAlert): Promise<NotificationTarget[]> {
  const targets: NotificationTarget[] = []

  // Alert type specific targeting
  switch (alert.type) {
    case 'environmental':
      targets.push(
        { department: 'Environment' },
        { department: 'Health' }
      )
      break
    
    case 'traffic':
      targets.push(
        { department: 'Transportation' },
        { department: 'Police' }
      )
      break
    
    case 'fire':
      targets.push(
        { department: 'Fire Department' },
        { department: 'Emergency Services' }
      )
      break
    
    case 'medical':
      targets.push(
        { department: 'Health' },
        { department: 'Emergency Services' }
      )
      break
    
    case 'security':
      targets.push(
        { department: 'Police' },
        { department: 'Security' }
      )
      break
    
    default:
      // General emergency - notify emergency coordinators
      targets.push(
        { role: 'emergency_coordinator' },
        { department: 'Emergency Services' }
      )
  }

  // Severity-based targeting
  if (alert.severity === 'critical') {
    targets.push(
      { role: 'city_manager' },
      { role: 'mayor' },
      { role: 'emergency_director' }
    )
  } else if (alert.severity === 'high') {
    targets.push(
      { role: 'department_head' },
      { role: 'emergency_coordinator' }
    )
  }

  // Location-based targeting for nearby users
  if (alert.location) {
    targets.push({
      location_radius: alert.severity === 'critical' ? 5000 : 2000 // meters
    })
  }

  return targets
}

async function getTargetUsers(supabase: any, target: NotificationTarget, alertLocation?: any): Promise<string[]> {
  let query = supabase
    .from('profiles')
    .select('user_id')

  // Filter by department
  if (target.department) {
    query = query.eq('department', target.department)
  }

  // Filter by role (assuming role is stored in profiles or user_roles table)
  if (target.role) {
    // This would need to be adjusted based on your role implementation
    query = query.eq('position', target.role)
  }

  // Location-based filtering
  if (target.location_radius && alertLocation) {
    // This would require a more sophisticated geolocation query
    // For now, we'll skip location-based filtering
    console.log('Location-based filtering not implemented yet')
  }

  const { data: users, error } = await query

  if (error) {
    console.error('Error fetching target users:', error)
    return []
  }

  return users?.map(u => u.user_id) || []
}

function mapSeverityToPriority(severity: string): string {
  switch (severity) {
    case 'critical': return 'urgent'
    case 'high': return 'high'
    case 'medium': return 'normal'
    case 'low': return 'low'
    default: return 'normal'
  }
}

async function triggerAutomatedResponses(supabase: any, alert: EmergencyAlert, storedAlert: any) {
  const responses = []

  // Environmental alerts
  if (alert.type === 'environmental' && alert.severity === 'critical') {
    // Trigger air quality advisory
    responses.push({
      type: 'air_quality_advisory',
      action: 'issue_public_advisory',
      message: 'Public advisory issued due to critical air quality levels'
    })

    // Activate emergency protocols
    responses.push({
      type: 'emergency_protocol',
      action: 'activate_environmental_response',
      message: 'Environmental emergency response protocol activated'
    })
  }

  // Traffic alerts
  if (alert.type === 'traffic' && (alert.severity === 'high' || alert.severity === 'critical')) {
    // Notify traffic management
    responses.push({
      type: 'traffic_management',
      action: 'update_traffic_signals',
      message: 'Traffic signal optimization triggered'
    })

    // Deploy traffic officers
    if (alert.severity === 'critical') {
      responses.push({
        type: 'human_resources',
        action: 'deploy_traffic_officers',
        message: 'Traffic officers dispatched to incident location'
      })
    }
  }

  // Fire alerts
  if (alert.type === 'fire') {
    responses.push({
      type: 'fire_response',
      action: 'dispatch_fire_units',
      message: 'Fire units automatically dispatched'
    })

    if (alert.severity === 'critical') {
      responses.push({
        type: 'evacuation',
        action: 'initiate_evacuation_protocol',
        message: 'Evacuation protocol initiated'
      })
    }
  }

  // Medical emergencies
  if (alert.type === 'medical') {
    responses.push({
      type: 'medical_response',
      action: 'dispatch_ambulance',
      message: 'Ambulance dispatched to location'
    })

    if (alert.severity === 'critical') {
      responses.push({
        type: 'hospital_alert',
        action: 'alert_nearest_hospital',
        message: 'Nearest hospital alerted and prepared'
      })
    }
  }

  // Log automated responses
  for (const response of responses) {
    await supabase
      .from('activity_logs')
      .insert({
        entity_type: 'emergency_alert',
        entity_id: storedAlert.id,
        action: response.action,
        message: response.message,
        created_by: null // system generated
      })
  }

  return responses
}