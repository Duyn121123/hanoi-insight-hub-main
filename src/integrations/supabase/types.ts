export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instanciate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          created_at: string
          created_by: string | null
          entity_id: string
          entity_type: string
          id: string
          message: string | null
        }
        Insert: {
          action: string
          created_at?: string
          created_by?: string | null
          entity_id: string
          entity_type: string
          id?: string
          message?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          created_by?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          message?: string | null
        }
        Relationships: []
      }
      ai_analytics_results: {
        Row: {
          analysis_name: string
          analysis_type: string
          confidence_score: number | null
          created_at: string
          created_by: string | null
          data_source: string
          execution_time_ms: number | null
          id: string
          input_parameters: Json | null
          results: Json
          status: string
        }
        Insert: {
          analysis_name: string
          analysis_type: string
          confidence_score?: number | null
          created_at?: string
          created_by?: string | null
          data_source: string
          execution_time_ms?: number | null
          id?: string
          input_parameters?: Json | null
          results: Json
          status?: string
        }
        Update: {
          analysis_name?: string
          analysis_type?: string
          confidence_score?: number | null
          created_at?: string
          created_by?: string | null
          data_source?: string
          execution_time_ms?: number | null
          id?: string
          input_parameters?: Json | null
          results?: Json
          status?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: unknown | null
          new_data: Json | null
          old_data: Json | null
          resource_id: string | null
          resource_type: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: unknown | null
          new_data?: Json | null
          old_data?: Json | null
          resource_id?: string | null
          resource_type: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: unknown | null
          new_data?: Json | null
          old_data?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      compliance_audit_logs: {
        Row: {
          compliance_status: string
          created_at: string
          data_source: string | null
          description: string
          event_type: string
          id: string
          ip_address: unknown | null
          metadata: Json | null
          severity: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          compliance_status?: string
          created_at?: string
          data_source?: string | null
          description: string
          event_type: string
          id?: string
          ip_address?: unknown | null
          metadata?: Json | null
          severity?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          compliance_status?: string
          created_at?: string
          data_source?: string | null
          description?: string
          event_type?: string
          id?: string
          ip_address?: unknown | null
          metadata?: Json | null
          severity?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      crawl_jobs: {
        Row: {
          config: Json | null
          created_at: string
          created_by: string | null
          error_count: number | null
          id: string
          is_active: boolean | null
          last_error: string | null
          last_run: string | null
          name: string
          next_run: string | null
          run_count: number | null
          schedule_cron: string | null
          success_count: number | null
          target_url: string
          updated_at: string
        }
        Insert: {
          config?: Json | null
          created_at?: string
          created_by?: string | null
          error_count?: number | null
          id?: string
          is_active?: boolean | null
          last_error?: string | null
          last_run?: string | null
          name: string
          next_run?: string | null
          run_count?: number | null
          schedule_cron?: string | null
          success_count?: number | null
          target_url: string
          updated_at?: string
        }
        Update: {
          config?: Json | null
          created_at?: string
          created_by?: string | null
          error_count?: number | null
          id?: string
          is_active?: boolean | null
          last_error?: string | null
          last_run?: string | null
          name?: string
          next_run?: string | null
          run_count?: number | null
          schedule_cron?: string | null
          success_count?: number | null
          target_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      crawled_content: {
        Row: {
          category: string | null
          content: string | null
          crawled_at: string
          created_by: string | null
          id: string
          is_important: boolean | null
          metadata: Json | null
          priority: number | null
          published_date: string | null
          status: string
          summary: string | null
          tags: string[] | null
          title: string | null
          updated_at: string
          url: string
        }
        Insert: {
          category?: string | null
          content?: string | null
          crawled_at?: string
          created_by?: string | null
          id?: string
          is_important?: boolean | null
          metadata?: Json | null
          priority?: number | null
          published_date?: string | null
          status?: string
          summary?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          category?: string | null
          content?: string | null
          crawled_at?: string
          created_by?: string | null
          id?: string
          is_important?: boolean | null
          metadata?: Json | null
          priority?: number | null
          published_date?: string | null
          status?: string
          summary?: string | null
          tags?: string[] | null
          title?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      data_access_controls: {
        Row: {
          access_level: string
          created_at: string
          data_source: string
          expires_at: string | null
          granted_at: string
          granted_by: string | null
          id: string
          is_active: boolean
          reason: string | null
          user_id: string
        }
        Insert: {
          access_level: string
          created_at?: string
          data_source: string
          expires_at?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          is_active?: boolean
          reason?: string | null
          user_id: string
        }
        Update: {
          access_level?: string
          created_at?: string
          data_source?: string
          expires_at?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          is_active?: boolean
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      data_jobs: {
        Row: {
          completed_at: string | null
          configuration: Json | null
          created_at: string
          created_by: string | null
          destination_path: string | null
          error_details: Json | null
          error_records: number | null
          estimated_time_minutes: number | null
          format: string
          id: string
          name: string
          processed_records: number | null
          progress: number | null
          source_path: string | null
          started_at: string | null
          status: string
          total_records: number | null
          type: string
          updated_at: string
        }
        Insert: {
          completed_at?: string | null
          configuration?: Json | null
          created_at?: string
          created_by?: string | null
          destination_path?: string | null
          error_details?: Json | null
          error_records?: number | null
          estimated_time_minutes?: number | null
          format: string
          id?: string
          name: string
          processed_records?: number | null
          progress?: number | null
          source_path?: string | null
          started_at?: string | null
          status?: string
          total_records?: number | null
          type: string
          updated_at?: string
        }
        Update: {
          completed_at?: string | null
          configuration?: Json | null
          created_at?: string
          created_by?: string | null
          destination_path?: string | null
          error_details?: Json | null
          error_records?: number | null
          estimated_time_minutes?: number | null
          format?: string
          id?: string
          name?: string
          processed_records?: number | null
          progress?: number | null
          source_path?: string | null
          started_at?: string | null
          status?: string
          total_records?: number | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      data_lineage: {
        Row: {
          created_at: string
          data_flow_description: string | null
          id: string
          is_active: boolean
          last_updated: string
          source_system: string
          target_system: string
          transformation_rules: Json | null
        }
        Insert: {
          created_at?: string
          data_flow_description?: string | null
          id?: string
          is_active?: boolean
          last_updated?: string
          source_system: string
          target_system: string
          transformation_rules?: Json | null
        }
        Update: {
          created_at?: string
          data_flow_description?: string | null
          id?: string
          is_active?: boolean
          last_updated?: string
          source_system?: string
          target_system?: string
          transformation_rules?: Json | null
        }
        Relationships: []
      }
      data_monitoring_metrics: {
        Row: {
          data_source: string
          id: string
          metadata: Json | null
          metric_name: string
          metric_type: string
          recorded_at: string
          status: string
          threshold_max: number | null
          threshold_min: number | null
          unit: string | null
          value: number
        }
        Insert: {
          data_source: string
          id?: string
          metadata?: Json | null
          metric_name: string
          metric_type: string
          recorded_at?: string
          status?: string
          threshold_max?: number | null
          threshold_min?: number | null
          unit?: string | null
          value: number
        }
        Update: {
          data_source?: string
          id?: string
          metadata?: Json | null
          metric_name?: string
          metric_type?: string
          recorded_at?: string
          status?: string
          threshold_max?: number | null
          threshold_min?: number | null
          unit?: string | null
          value?: number
        }
        Relationships: []
      }
      data_policies: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          effective_date: string
          expiry_date: string | null
          id: string
          name: string
          policy_document: Json | null
          policy_type: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          effective_date?: string
          expiry_date?: string | null
          id?: string
          name: string
          policy_document?: Json | null
          policy_type: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          effective_date?: string
          expiry_date?: string | null
          id?: string
          name?: string
          policy_document?: Json | null
          policy_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      data_quality_rules: {
        Row: {
          created_at: string
          created_by: string | null
          data_source: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          rule_definition: Json
          rule_type: string
          threshold_value: number | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          data_source: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          rule_definition: Json
          rule_type: string
          threshold_value?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          data_source?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          rule_definition?: Json
          rule_type?: string
          threshold_value?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      data_templates: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          format: string
          id: string
          is_active: boolean
          name: string
          sample_data: Json | null
          schema_definition: Json
          template_type: string
          updated_at: string
          validation_rules: Json | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          format: string
          id?: string
          is_active?: boolean
          name: string
          sample_data?: Json | null
          schema_definition: Json
          template_type: string
          updated_at?: string
          validation_rules?: Json | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          format?: string
          id?: string
          is_active?: boolean
          name?: string
          sample_data?: Json | null
          schema_definition?: Json
          template_type?: string
          updated_at?: string
          validation_rules?: Json | null
        }
        Relationships: []
      }
      emergency_alerts: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          location: Json | null
          message: string
          metadata: Json | null
          resolved_at: string | null
          responded_at: string | null
          severity: string
          source: string | null
          status: string
          title: string
          type: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          location?: Json | null
          message: string
          metadata?: Json | null
          resolved_at?: string | null
          responded_at?: string | null
          severity: string
          source?: string | null
          status?: string
          title: string
          type: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          location?: Json | null
          message?: string
          metadata?: Json | null
          resolved_at?: string | null
          responded_at?: string | null
          severity?: string
          source?: string | null
          status?: string
          title?: string
          type?: string
        }
        Relationships: []
      }
      environmental_readings: {
        Row: {
          id: string
          location: Json | null
          metadata: Json | null
          parameter_type: string
          processed_at: string | null
          quality_score: number | null
          recorded_at: string
          sensor_id: string
          unit: string | null
          value: number
        }
        Insert: {
          id?: string
          location?: Json | null
          metadata?: Json | null
          parameter_type: string
          processed_at?: string | null
          quality_score?: number | null
          recorded_at?: string
          sensor_id: string
          unit?: string | null
          value: number
        }
        Update: {
          id?: string
          location?: Json | null
          metadata?: Json | null
          parameter_type?: string
          processed_at?: string | null
          quality_score?: number | null
          recorded_at?: string
          sensor_id?: string
          unit?: string | null
          value?: number
        }
        Relationships: []
      }
      environmental_sensors: {
        Row: {
          configuration: Json | null
          created_at: string
          id: string
          installation_date: string | null
          last_maintenance: string | null
          location: Json
          name: string
          sensor_id: string
          status: string
          type: string
          updated_at: string
        }
        Insert: {
          configuration?: Json | null
          created_at?: string
          id?: string
          installation_date?: string | null
          last_maintenance?: string | null
          location: Json
          name: string
          sensor_id: string
          status?: string
          type: string
          updated_at?: string
        }
        Update: {
          configuration?: Json | null
          created_at?: string
          id?: string
          installation_date?: string | null
          last_maintenance?: string | null
          location?: Json
          name?: string
          sensor_id?: string
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      evidence_items: {
        Row: {
          created_at: string
          created_by: string | null
          due_date: string | null
          evidence_type: string | null
          file_url: string | null
          id: string
          indicator_id: string | null
          notes: string | null
          project_id: string | null
          status: string
          submitted_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          evidence_type?: string | null
          file_url?: string | null
          id?: string
          indicator_id?: string | null
          notes?: string | null
          project_id?: string | null
          status?: string
          submitted_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          evidence_type?: string | null
          file_url?: string | null
          id?: string
          indicator_id?: string | null
          notes?: string | null
          project_id?: string | null
          status?: string
          submitted_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_items_indicator_id_fkey"
            columns: ["indicator_id"]
            isOneToOne: false
            referencedRelation: "indicators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      indicator_scores: {
        Row: {
          benchmark_national_median: number | null
          created_at: string
          created_by: string | null
          id: string
          indicator_id: string
          notes: string | null
          period: string
          raw_value: number | null
          score: number
          updated_at: string
        }
        Insert: {
          benchmark_national_median?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          indicator_id: string
          notes?: string | null
          period: string
          raw_value?: number | null
          score: number
          updated_at?: string
        }
        Update: {
          benchmark_national_median?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          indicator_id?: string
          notes?: string | null
          period?: string
          raw_value?: number | null
          score?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "indicator_scores_indicator_id_fkey"
            columns: ["indicator_id"]
            isOneToOne: false
            referencedRelation: "indicators"
            referencedColumns: ["id"]
          },
        ]
      }
      indicators: {
        Row: {
          code: string
          created_at: string
          description: string | null
          evidence_guideline: string | null
          evidence_required: boolean
          framework: string
          id: string
          name: string
          owner_department: string | null
          pillar: string
          unit: string | null
          updated_at: string
          weight: number | null
        }
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          evidence_guideline?: string | null
          evidence_required?: boolean
          framework: string
          id?: string
          name: string
          owner_department?: string | null
          pillar: string
          unit?: string | null
          updated_at?: string
          weight?: number | null
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          evidence_guideline?: string | null
          evidence_required?: boolean
          framework?: string
          id?: string
          name?: string
          owner_department?: string | null
          pillar?: string
          unit?: string | null
          updated_at?: string
          weight?: number | null
        }
        Relationships: []
      }
      iot_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          actual_value: number | null
          alert_type: string
          created_at: string
          description: string | null
          device_id: string
          id: string
          metadata: Json | null
          resolved_at: string | null
          severity: string
          status: string
          threshold_value: number | null
          title: string
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_value?: number | null
          alert_type: string
          created_at?: string
          description?: string | null
          device_id: string
          id?: string
          metadata?: Json | null
          resolved_at?: string | null
          severity: string
          status?: string
          threshold_value?: number | null
          title: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          actual_value?: number | null
          alert_type?: string
          created_at?: string
          description?: string | null
          device_id?: string
          id?: string
          metadata?: Json | null
          resolved_at?: string | null
          severity?: string
          status?: string
          threshold_value?: number | null
          title?: string
        }
        Relationships: []
      }
      iot_device_commands: {
        Row: {
          command_data: Json
          command_type: string
          device_id: string
          error_message: string | null
          executed_at: string | null
          id: string
          issued_at: string
          issued_by: string | null
          response_data: Json | null
          status: string
          timeout_seconds: number | null
        }
        Insert: {
          command_data: Json
          command_type: string
          device_id: string
          error_message?: string | null
          executed_at?: string | null
          id?: string
          issued_at?: string
          issued_by?: string | null
          response_data?: Json | null
          status?: string
          timeout_seconds?: number | null
        }
        Update: {
          command_data?: Json
          command_type?: string
          device_id?: string
          error_message?: string | null
          executed_at?: string | null
          id?: string
          issued_at?: string
          issued_by?: string | null
          response_data?: Json | null
          status?: string
          timeout_seconds?: number | null
        }
        Relationships: []
      }
      iot_device_group_members: {
        Row: {
          added_at: string
          device_id: string
          group_id: string
          id: string
        }
        Insert: {
          added_at?: string
          device_id: string
          group_id: string
          id?: string
        }
        Update: {
          added_at?: string
          device_id?: string
          group_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "iot_device_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "iot_device_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      iot_device_groups: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          device_filter: Json | null
          group_type: string
          id: string
          location_filter: Json | null
          name: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          device_filter?: Json | null
          group_type: string
          id?: string
          location_filter?: Json | null
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          device_filter?: Json | null
          group_type?: string
          id?: string
          location_filter?: Json | null
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      iot_devices: {
        Row: {
          capabilities: Json | null
          category: string
          configuration: Json | null
          created_at: string
          device_id: string
          device_type: string
          firmware_version: string | null
          hardware_version: string | null
          id: string
          installation_date: string | null
          last_seen: string | null
          location: Json
          maintenance_schedule: Json | null
          manufacturer: string | null
          model: string | null
          name: string
          status: string
          updated_at: string
        }
        Insert: {
          capabilities?: Json | null
          category: string
          configuration?: Json | null
          created_at?: string
          device_id: string
          device_type: string
          firmware_version?: string | null
          hardware_version?: string | null
          id?: string
          installation_date?: string | null
          last_seen?: string | null
          location: Json
          maintenance_schedule?: Json | null
          manufacturer?: string | null
          model?: string | null
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          capabilities?: Json | null
          category?: string
          configuration?: Json | null
          created_at?: string
          device_id?: string
          device_type?: string
          firmware_version?: string | null
          hardware_version?: string | null
          id?: string
          installation_date?: string | null
          last_seen?: string | null
          location?: Json
          maintenance_schedule?: Json | null
          manufacturer?: string | null
          model?: string | null
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      iot_sensor_data: {
        Row: {
          device_id: string
          id: string
          metadata: Json | null
          processed_at: string | null
          quality_score: number | null
          recorded_at: string
          sensor_type: string
          unit: string | null
          value: number
        }
        Insert: {
          device_id: string
          id?: string
          metadata?: Json | null
          processed_at?: string | null
          quality_score?: number | null
          recorded_at?: string
          sensor_type: string
          unit?: string | null
          value: number
        }
        Update: {
          device_id?: string
          id?: string
          metadata?: Json | null
          processed_at?: string | null
          quality_score?: number | null
          recorded_at?: string
          sensor_type?: string
          unit?: string | null
          value?: number
        }
        Relationships: []
      }
      kv_store_30791c78: {
        Row: {
          key: string
          value: Json
        }
        Insert: {
          key: string
          value: Json
        }
        Update: {
          key?: string
          value?: Json
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_label: string | null
          action_url: string | null
          created_at: string
          id: string
          is_read: boolean
          message: string
          metadata: Json | null
          priority: string
          read_at: string | null
          title: string
          type: string
          user_id: string | null
        }
        Insert: {
          action_label?: string | null
          action_url?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          metadata?: Json | null
          priority?: string
          read_at?: string | null
          title: string
          type?: string
          user_id?: string | null
        }
        Update: {
          action_label?: string | null
          action_url?: string | null
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          metadata?: Json | null
          priority?: string
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string
          department: string | null
          display_name: string | null
          id: string
          phone: string | null
          position: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          department?: string | null
          display_name?: string | null
          id?: string
          phone?: string | null
          position?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string
          department?: string | null
          display_name?: string | null
          id?: string
          phone?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_indicator_impacts: {
        Row: {
          created_at: string
          expected_delta: number | null
          id: string
          indicator_id: string
          kpi_name: string | null
          kpi_target: number | null
          kpi_unit: string | null
          project_id: string
          rationale: string | null
        }
        Insert: {
          created_at?: string
          expected_delta?: number | null
          id?: string
          indicator_id: string
          kpi_name?: string | null
          kpi_target?: number | null
          kpi_unit?: string | null
          project_id: string
          rationale?: string | null
        }
        Update: {
          created_at?: string
          expected_delta?: number | null
          id?: string
          indicator_id?: string
          kpi_name?: string | null
          kpi_target?: number | null
          kpi_unit?: string | null
          project_id?: string
          rationale?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_indicator_impacts_indicator_id_fkey"
            columns: ["indicator_id"]
            isOneToOne: false
            referencedRelation: "indicators"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_indicator_impacts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      project_proposals: {
        Row: {
          budget_estimate: number | null
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          evidence_plan: string | null
          expected_end_date: string | null
          expected_start_date: string | null
          id: string
          lead_agency: string | null
          name: string
          policy_alignment: string | null
          prerequisites: string | null
          priority: number | null
          risks: Json | null
          status: string
          updated_at: string
        }
        Insert: {
          budget_estimate?: number | null
          category: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          evidence_plan?: string | null
          expected_end_date?: string | null
          expected_start_date?: string | null
          id?: string
          lead_agency?: string | null
          name: string
          policy_alignment?: string | null
          prerequisites?: string | null
          priority?: number | null
          risks?: Json | null
          status?: string
          updated_at?: string
        }
        Update: {
          budget_estimate?: number | null
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          evidence_plan?: string | null
          expected_end_date?: string | null
          expected_start_date?: string | null
          id?: string
          lead_agency?: string | null
          name?: string
          policy_alignment?: string | null
          prerequisites?: string | null
          priority?: number | null
          risks?: Json | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          is_public: boolean
          key: string
          updated_at: string
          updated_by: string | null
          value: Json
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          key: string
          updated_at?: string
          updated_by?: string | null
          value: Json
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          is_public?: boolean
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: Json
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
