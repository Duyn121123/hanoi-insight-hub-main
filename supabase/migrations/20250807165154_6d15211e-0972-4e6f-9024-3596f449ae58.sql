-- Create table for IoT devices
CREATE TABLE public.iot_devices (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  device_type TEXT NOT NULL,
  category TEXT NOT NULL,
  location JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'online',
  last_seen TIMESTAMP WITH TIME ZONE DEFAULT now(),
  firmware_version TEXT,
  hardware_version TEXT,
  manufacturer TEXT,
  model TEXT,
  installation_date DATE,
  maintenance_schedule JSONB,
  configuration JSONB DEFAULT '{}',
  capabilities JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for IoT sensor data
CREATE TABLE public.iot_sensor_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL,
  sensor_type TEXT NOT NULL,
  value NUMERIC NOT NULL,
  unit TEXT,
  quality_score NUMERIC DEFAULT 100,
  metadata JSONB DEFAULT '{}',
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  processed_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create table for IoT device commands
CREATE TABLE public.iot_device_commands (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL,
  command_type TEXT NOT NULL,
  command_data JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  issued_by UUID,
  issued_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  executed_at TIMESTAMP WITH TIME ZONE,
  response_data JSONB,
  error_message TEXT,
  timeout_seconds INTEGER DEFAULT 30
);

-- Create table for IoT alerts
CREATE TABLE public.iot_alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id TEXT NOT NULL,
  alert_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  threshold_value NUMERIC,
  actual_value NUMERIC,
  status TEXT NOT NULL DEFAULT 'active',
  acknowledged_by UUID,
  acknowledged_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for IoT device groups
CREATE TABLE public.iot_device_groups (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  group_type TEXT NOT NULL,
  location_filter JSONB,
  device_filter JSONB,
  created_by UUID,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for device group memberships
CREATE TABLE public.iot_device_group_members (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID NOT NULL REFERENCES public.iot_device_groups(id) ON DELETE CASCADE,
  device_id TEXT NOT NULL,
  added_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.iot_devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iot_sensor_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iot_device_commands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iot_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iot_device_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.iot_device_group_members ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view IoT devices" ON public.iot_devices FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can manage IoT devices" ON public.iot_devices FOR ALL USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view sensor data" ON public.iot_sensor_data FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "System can insert sensor data" ON public.iot_sensor_data FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can view device commands" ON public.iot_device_commands FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can issue device commands" ON public.iot_device_commands FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "System can update command status" ON public.iot_device_commands FOR UPDATE USING (true);

CREATE POLICY "Users can view IoT alerts" ON public.iot_alerts FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "System can manage IoT alerts" ON public.iot_alerts FOR ALL USING (true);

CREATE POLICY "Users can manage device groups" ON public.iot_device_groups FOR ALL USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can view device groups" ON public.iot_device_groups FOR SELECT USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage group members" ON public.iot_device_group_members FOR ALL USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can view group members" ON public.iot_device_group_members FOR SELECT USING (auth.uid() IS NOT NULL);

-- Create indexes for better performance
CREATE INDEX idx_iot_devices_device_id ON public.iot_devices(device_id);
CREATE INDEX idx_iot_devices_status ON public.iot_devices(status);
CREATE INDEX idx_iot_devices_category ON public.iot_devices(category);
CREATE INDEX idx_iot_devices_location ON public.iot_devices USING GIN(location);

CREATE INDEX idx_iot_sensor_data_device_id ON public.iot_sensor_data(device_id);
CREATE INDEX idx_iot_sensor_data_recorded_at ON public.iot_sensor_data(recorded_at);
CREATE INDEX idx_iot_sensor_data_sensor_type ON public.iot_sensor_data(sensor_type);

CREATE INDEX idx_iot_commands_device_id ON public.iot_device_commands(device_id);
CREATE INDEX idx_iot_commands_status ON public.iot_device_commands(status);
CREATE INDEX idx_iot_commands_issued_at ON public.iot_device_commands(issued_at);

CREATE INDEX idx_iot_alerts_device_id ON public.iot_alerts(device_id);
CREATE INDEX idx_iot_alerts_status ON public.iot_alerts(status);
CREATE INDEX idx_iot_alerts_severity ON public.iot_alerts(severity);

-- Create trigger for updating timestamps
CREATE TRIGGER update_iot_devices_updated_at
  BEFORE UPDATE ON public.iot_devices
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_iot_device_groups_updated_at
  BEFORE UPDATE ON public.iot_device_groups
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Add realtime capabilities
ALTER PUBLICATION supabase_realtime ADD TABLE public.iot_devices;
ALTER PUBLICATION supabase_realtime ADD TABLE public.iot_sensor_data;
ALTER PUBLICATION supabase_realtime ADD TABLE public.iot_device_commands;
ALTER PUBLICATION supabase_realtime ADD TABLE public.iot_alerts;

-- Set up replica identity for real-time updates
ALTER TABLE public.iot_devices REPLICA IDENTITY FULL;
ALTER TABLE public.iot_sensor_data REPLICA IDENTITY FULL;
ALTER TABLE public.iot_device_commands REPLICA IDENTITY FULL;
ALTER TABLE public.iot_alerts REPLICA IDENTITY FULL;