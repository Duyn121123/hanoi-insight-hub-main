import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'

interface RealTimeDataHook {
  data: any[]
  loading: boolean
  error: string | null
  refetch: () => void
  sendCommand: (command: any) => Promise<void>
}

export function useRealTimeData(
  table: string,
  filters?: Record<string, any>,
  orderBy?: { column: string; ascending: boolean }
): RealTimeDataHook {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      let query = supabase.from(table as any).select('*')

      // Apply filters
      if (filters) {
        Object.entries(filters).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            query = query.eq(key, value)
          }
        })
      }

      // Apply ordering
      if (orderBy) {
        query = query.order(orderBy.column, { ascending: orderBy.ascending })
      }

      const { data: fetchedData, error: fetchError } = await query

      if (fetchError) {
        throw fetchError
      }

      setData(fetchedData || [])
    } catch (err: any) {
      setError(err.message)
      toast({
        title: 'Error fetching data',
        description: err.message,
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }, [table, filters, orderBy, toast])

  const sendCommand = useCallback(async (command: any) => {
    try {
      const { error } = await supabase.functions.invoke('emergency-alert-processor', {
        body: command
      })

      if (error) throw error

      toast({
        title: 'Command sent successfully',
        description: 'Your command has been processed'
      })
    } catch (err: any) {
      toast({
        title: 'Error sending command',
        description: err.message,
        variant: 'destructive'
      })
    }
  }, [toast])

  useEffect(() => {
    fetchData()

    // Set up real-time subscription
    const subscription = supabase
      .channel(`realtime_${table}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: table
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setData(prev => [payload.new, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setData(prev => prev.map(item => 
              item.id === payload.new.id ? payload.new : item
            ))
          } else if (payload.eventType === 'DELETE') {
            setData(prev => prev.filter(item => item.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      subscription.unsubscribe()
    }
  }, [table, fetchData])

  return {
    data,
    loading,
    error,
    refetch: fetchData,
    sendCommand
  }
}