-- Enable realtime for existing tables
ALTER TABLE public.data_policies REPLICA IDENTITY FULL;
ALTER TABLE public.data_access_controls REPLICA IDENTITY FULL;
ALTER TABLE public.compliance_audit_logs REPLICA IDENTITY FULL;
ALTER TABLE public.data_quality_rules REPLICA IDENTITY FULL;
ALTER TABLE public.data_lineage REPLICA IDENTITY FULL;

-- Add tables to realtime publication
SELECT CASE 
  WHEN EXISTS (
    SELECT 1 
    FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND tablename = 'data_policies'
  ) 
  THEN 'already_added' 
  ELSE 'adding'
END as policies_status;

-- Add tables to publication if not already added
DO $$
BEGIN
  -- Add data_policies to realtime if not already added
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'data_policies'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.data_policies;
  END IF;

  -- Add data_access_controls to realtime if not already added
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'data_access_controls'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.data_access_controls;
  END IF;

  -- Add compliance_audit_logs to realtime if not already added
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'compliance_audit_logs'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.compliance_audit_logs;
  END IF;

  -- Add data_quality_rules to realtime if not already added
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'data_quality_rules'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.data_quality_rules;
  END IF;

  -- Add data_lineage to realtime if not already added
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' AND tablename = 'data_lineage'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.data_lineage;
  END IF;
END $$;

-- Create additional tables for enhanced functionality

-- Data import/export jobs table
CREATE TABLE public.data_jobs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('import', 'export')),
  format TEXT NOT NULL CHECK (format IN ('csv', 'excel', 'json', 'xml', 'sql', 'pdf')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed', 'paused')),
  progress DECIMAL DEFAULT 0,
  source_path TEXT,
  destination_path TEXT,
  total_records INTEGER DEFAULT 0,
  processed_records INTEGER DEFAULT 0,
  error_records INTEGER DEFAULT 0,
  error_details JSONB,
  configuration JSONB,
  estimated_time_minutes INTEGER,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Data monitoring metrics table
CREATE TABLE public.data_monitoring_metrics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  metric_name TEXT NOT NULL,
  metric_type TEXT NOT NULL CHECK (metric_type IN ('performance', 'quality', 'volume', 'latency')),
  data_source TEXT NOT NULL,
  value DECIMAL NOT NULL,
  unit TEXT,
  threshold_min DECIMAL,
  threshold_max DECIMAL,
  status TEXT NOT NULL DEFAULT 'normal' CHECK (status IN ('normal', 'warning', 'critical')),
  metadata JSONB,
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- AI analytics results table
CREATE TABLE public.ai_analytics_results (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  analysis_name TEXT NOT NULL,
  analysis_type TEXT NOT NULL CHECK (analysis_type IN ('prediction', 'classification', 'clustering', 'anomaly_detection', 'trend_analysis')),
  data_source TEXT NOT NULL,
  input_parameters JSONB,
  results JSONB NOT NULL,
  confidence_score DECIMAL,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('running', 'completed', 'failed')),
  execution_time_ms INTEGER,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Data templates table
CREATE TABLE public.data_templates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  template_type TEXT NOT NULL CHECK (template_type IN ('import', 'export', 'transformation')),
  format TEXT NOT NULL CHECK (format IN ('csv', 'excel', 'json', 'xml')),
  schema_definition JSONB NOT NULL,
  validation_rules JSONB,
  sample_data JSONB,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.data_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_monitoring_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_analytics_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_templates ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view all data jobs" 
ON public.data_jobs 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage data jobs" 
ON public.data_jobs 
FOR ALL 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view monitoring metrics" 
ON public.data_monitoring_metrics 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "System can insert monitoring metrics" 
ON public.data_monitoring_metrics 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can view AI analytics results" 
ON public.ai_analytics_results 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage AI analytics" 
ON public.ai_analytics_results 
FOR ALL 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view templates" 
ON public.data_templates 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage templates" 
ON public.data_templates 
FOR ALL 
USING (auth.uid() IS NOT NULL);

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_data_jobs_updated_at
  BEFORE UPDATE ON public.data_jobs
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_data_templates_updated_at
  BEFORE UPDATE ON public.data_templates
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for new tables
ALTER TABLE public.data_jobs REPLICA IDENTITY FULL;
ALTER TABLE public.data_monitoring_metrics REPLICA IDENTITY FULL;
ALTER TABLE public.ai_analytics_results REPLICA IDENTITY FULL;
ALTER TABLE public.data_templates REPLICA IDENTITY FULL;

-- Add new tables to realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.data_jobs;
ALTER PUBLICATION supabase_realtime ADD TABLE public.data_monitoring_metrics;
ALTER PUBLICATION supabase_realtime ADD TABLE public.ai_analytics_results;
ALTER PUBLICATION supabase_realtime ADD TABLE public.data_templates;

-- Insert sample data
INSERT INTO public.data_jobs (name, type, format, status, progress, source_path, total_records, processed_records, error_records, configuration) VALUES
('Import dữ liệu học sinh Q3 2024', 'import', 'csv', 'running', 65.5, 'students_q3_2024.csv', 15000, 9825, 23, '{"delimiter": ",", "encoding": "utf-8", "skip_header": true}'),
('Export báo cáo giáo dục tháng 8', 'export', 'excel', 'completed', 100, 'education_report_aug_2024.xlsx', 5000, 5000, 0, '{"include_charts": true, "sheet_name": "Education Report"}'),
('Import dữ liệu bệnh viện', 'import', 'json', 'failed', 25, 'hospitals_data.json', 500, 125, 45, '{"validation_strict": true, "auto_correct": false}'),
('Export dữ liệu chất lượng không khí', 'export', 'csv', 'pending', 0, 'air_quality_export.csv', 0, 0, 0, '{"date_range": "last_30_days", "include_predictions": true}');

INSERT INTO public.data_monitoring_metrics (metric_name, metric_type, data_source, value, unit, threshold_min, threshold_max, status) VALUES
('CPU Usage', 'performance', 'education_system', 45.2, '%', 0, 80, 'normal'),
('Memory Usage', 'performance', 'education_system', 72.8, '%', 0, 85, 'normal'),
('Data Quality Score', 'quality', 'healthcare_system', 94.5, '%', 90, 100, 'normal'),
('API Response Time', 'latency', 'air_quality_sensors', 156, 'ms', 0, 200, 'normal'),
('Record Count', 'volume', 'public_services', 15673, 'records', 1000, 50000, 'normal'),
('Error Rate', 'quality', 'traffic_cameras', 2.3, '%', 0, 5, 'normal');

INSERT INTO public.ai_analytics_results (analysis_name, analysis_type, data_source, input_parameters, results, confidence_score, execution_time_ms) VALUES
('Dự đoán chất lượng không khí', 'prediction', 'air_quality_sensors', '{"time_range": "7_days", "weather_factors": true}', '{"predicted_aqi": 45, "trend": "improving", "confidence_interval": [40, 50]}', 0.89, 2450),
('Phân loại sự cố giao thông', 'classification', 'traffic_cameras', '{"image_analysis": true, "real_time": false}', '{"incident_types": ["minor_congestion", "accident", "road_work"], "severity_scores": [0.2, 0.8, 0.4]}', 0.92, 3200),
('Phát hiện bất thường dữ liệu y tế', 'anomaly_detection', 'healthcare_system', '{"threshold": 0.05, "algorithm": "isolation_forest"}', '{"anomalies_detected": 12, "severity": "medium", "affected_records": 234}', 0.85, 1800),
('Phân tích xu hướng giáo dục', 'trend_analysis', 'education_system', '{"time_period": "academic_year", "metrics": ["enrollment", "performance"]}', '{"enrollment_trend": "increasing", "performance_trend": "stable", "seasonal_patterns": true}', 0.91, 4100);

INSERT INTO public.data_templates (name, description, template_type, format, schema_definition, validation_rules) VALUES
('Template Học sinh Chuẩn', 'Template chuẩn cho việc import dữ liệu học sinh với validation đầy đủ', 'import', 'csv', '{"fields": [{"name": "student_id", "type": "string", "required": true}, {"name": "full_name", "type": "string", "required": true}, {"name": "birth_date", "type": "date", "required": true}, {"name": "grade", "type": "integer", "required": true}, {"name": "school_id", "type": "string", "required": true}]}', '{"student_id": {"pattern": "^STU[0-9]{6}$"}, "grade": {"min": 1, "max": 12}, "birth_date": {"format": "YYYY-MM-DD"}}'),
('Template Báo cáo Y tế', 'Template xuất báo cáo y tế định kỳ', 'export', 'excel', '{"fields": [{"name": "hospital_name", "type": "string"}, {"name": "patient_count", "type": "integer"}, {"name": "avg_stay_days", "type": "decimal"}, {"name": "satisfaction_score", "type": "decimal"}]}', '{"patient_count": {"min": 0}, "avg_stay_days": {"min": 0, "max": 365}, "satisfaction_score": {"min": 1, "max": 5}}'),
('Template Môi trường JSON', 'Template cho dữ liệu cảm biến môi trường định dạng JSON', 'import', 'json', '{"fields": [{"name": "sensor_id", "type": "string", "required": true}, {"name": "location", "type": "object", "required": true}, {"name": "measurements", "type": "array", "required": true}, {"name": "timestamp", "type": "datetime", "required": true}]}', '{"sensor_id": {"pattern": "^ENV[0-9]{4}$"}, "measurements": {"min_items": 1, "max_items": 10}}');