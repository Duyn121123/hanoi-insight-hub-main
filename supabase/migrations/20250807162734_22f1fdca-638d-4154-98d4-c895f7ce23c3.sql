-- Create Data Governance & Compliance tables

-- 1. Data policies table
CREATE TABLE public.data_policies (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  policy_type TEXT NOT NULL CHECK (policy_type IN ('privacy', 'retention', 'access', 'quality', 'security')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'draft')),
  policy_document JSONB,
  effective_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expiry_date TIMESTAMP WITH TIME ZONE,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 2. Data access controls table
CREATE TABLE public.data_access_controls (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  data_source TEXT NOT NULL,
  access_level TEXT NOT NULL CHECK (access_level IN ('read', 'write', 'admin', 'none')),
  granted_by UUID,
  granted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  expires_at TIMESTAMP WITH TIME ZONE,
  reason TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 3. Compliance audit logs table
CREATE TABLE public.compliance_audit_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (event_type IN ('data_access', 'data_modification', 'policy_violation', 'data_export', 'data_deletion')),
  user_id UUID,
  data_source TEXT,
  description TEXT NOT NULL,
  metadata JSONB,
  ip_address INET,
  user_agent TEXT,
  severity TEXT NOT NULL DEFAULT 'info' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  compliance_status TEXT NOT NULL DEFAULT 'compliant' CHECK (compliance_status IN ('compliant', 'violation', 'warning')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 4. Data quality rules table
CREATE TABLE public.data_quality_rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  data_source TEXT NOT NULL,
  rule_type TEXT NOT NULL CHECK (rule_type IN ('completeness', 'accuracy', 'consistency', 'timeliness', 'validity')),
  rule_definition JSONB NOT NULL,
  threshold_value DECIMAL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- 5. Data lineage tracking table
CREATE TABLE public.data_lineage (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  source_system TEXT NOT NULL,
  target_system TEXT NOT NULL,
  transformation_rules JSONB,
  data_flow_description TEXT,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.data_policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_access_controls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.compliance_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_quality_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_lineage ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for authenticated users
CREATE POLICY "Users can view data policies" 
ON public.data_policies 
FOR SELECT 
USING (true);

CREATE POLICY "Users can manage data policies" 
ON public.data_policies 
FOR ALL 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view their access controls" 
ON public.data_access_controls 
FOR SELECT 
USING (user_id = auth.uid() OR auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage access controls" 
ON public.data_access_controls 
FOR ALL 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view audit logs" 
ON public.compliance_audit_logs 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "System can insert audit logs" 
ON public.compliance_audit_logs 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Users can view quality rules" 
ON public.data_quality_rules 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage quality rules" 
ON public.data_quality_rules 
FOR ALL 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view data lineage" 
ON public.data_lineage 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage data lineage" 
ON public.data_lineage 
FOR ALL 
USING (auth.uid() IS NOT NULL);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_data_policies_updated_at
  BEFORE UPDATE ON public.data_policies
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_data_quality_rules_updated_at
  BEFORE UPDATE ON public.data_quality_rules
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.data_policies (name, description, policy_type, policy_document) VALUES
('GDPR Compliance Policy', 'Tuân thủ quy định bảo vệ dữ liệu cá nhân theo GDPR', 'privacy', '{"requirements": ["data_minimization", "consent_management", "right_to_deletion"], "scope": "personal_data"}'),
('Data Retention Policy', 'Chính sách lưu trữ và xóa dữ liệu', 'retention', '{"retention_periods": {"transaction_data": "7_years", "user_logs": "2_years", "system_logs": "1_year"}}'),
('Access Control Policy', 'Chính sách kiểm soát truy cập dữ liệu', 'access', '{"principles": ["least_privilege", "need_to_know", "regular_review"], "approval_process": "manager_approval"}'),
('Data Quality Standards', 'Tiêu chuẩn chất lượng dữ liệu', 'quality', '{"completeness_threshold": 95, "accuracy_threshold": 98, "timeliness_threshold": 24}');

INSERT INTO public.data_quality_rules (name, description, data_source, rule_type, rule_definition, threshold_value) VALUES
('Email Format Validation', 'Kiểm tra định dạng email hợp lệ', 'education_system', 'validity', '{"field": "email", "pattern": "^[\\w\\.-]+@[\\w\\.-]+\\.[a-zA-Z]{2,}$"}', 100),
('Phone Number Completeness', 'Kiểm tra tính đầy đủ của số điện thoại', 'healthcare_system', 'completeness', '{"field": "phone_number", "required": true}', 95),
('Date Consistency Check', 'Kiểm tra tính nhất quán của ngày tháng', 'public_services', 'consistency', '{"field": "created_date", "rule": "not_future_date"}', 100),
('AQI Value Range', 'Kiểm tra giá trị AQI trong phạm vi hợp lệ', 'air_quality_sensors', 'validity', '{"field": "aqi_value", "min": 0, "max": 500}', 98);

INSERT INTO public.data_lineage (source_system, target_system, transformation_rules, data_flow_description) VALUES
('education_db', 'data_warehouse', '{"transformations": ["data_cleansing", "format_standardization"], "schedule": "daily"}', 'Daily ETL process from education database to data warehouse'),
('air_quality_api', 'real_time_dashboard', '{"transformations": ["real_time_aggregation", "alert_generation"], "frequency": "every_5_minutes"}', 'Real-time data flow from air quality sensors to monitoring dashboard'),
('healthcare_system', 'analytics_platform', '{"transformations": ["anonymization", "aggregation"], "schedule": "weekly"}', 'Weekly anonymized health data transfer for analytics'),
('public_services_api', 'reporting_system', '{"transformations": ["data_validation", "metric_calculation"], "schedule": "hourly"}', 'Hourly sync of public service metrics for reporting');