-- Create emergency_alerts table
CREATE TABLE public.emergency_alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'responded', 'resolved')),
  location JSONB,
  metadata JSONB DEFAULT '{}',
  source TEXT DEFAULT 'system',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  responded_at TIMESTAMP WITH TIME ZONE,
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_by UUID
);

-- Enable RLS
ALTER TABLE public.emergency_alerts ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view emergency alerts" 
ON public.emergency_alerts 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can create emergency alerts" 
ON public.emergency_alerts 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can update emergency alerts" 
ON public.emergency_alerts 
FOR UPDATE 
USING (auth.uid() IS NOT NULL);

-- Create environmental_sensors table
CREATE TABLE public.environmental_sensors (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sensor_id TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'maintenance', 'error')),
  location JSONB NOT NULL,
  installation_date DATE,
  last_maintenance DATE,
  configuration JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.environmental_sensors ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view environmental sensors" 
ON public.environmental_sensors 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Users can manage environmental sensors" 
ON public.environmental_sensors 
FOR ALL 
USING (auth.uid() IS NOT NULL);

-- Create environmental_readings table
CREATE TABLE public.environmental_readings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sensor_id TEXT NOT NULL,
  parameter_type TEXT NOT NULL,
  value NUMERIC NOT NULL,
  unit TEXT,
  quality_score NUMERIC DEFAULT 100 CHECK (quality_score >= 0 AND quality_score <= 100),
  location JSONB,
  metadata JSONB DEFAULT '{}',
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  processed_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.environmental_readings ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view environmental readings" 
ON public.environmental_readings 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "System can insert environmental readings" 
ON public.environmental_readings 
FOR INSERT 
WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX idx_emergency_alerts_status ON public.emergency_alerts(status);
CREATE INDEX idx_emergency_alerts_severity ON public.emergency_alerts(severity);
CREATE INDEX idx_emergency_alerts_created_at ON public.emergency_alerts(created_at);

CREATE INDEX idx_environmental_sensors_status ON public.environmental_sensors(status);
CREATE INDEX idx_environmental_sensors_type ON public.environmental_sensors(type);

CREATE INDEX idx_environmental_readings_sensor_id ON public.environmental_readings(sensor_id);
CREATE INDEX idx_environmental_readings_parameter_type ON public.environmental_readings(parameter_type);
CREATE INDEX idx_environmental_readings_recorded_at ON public.environmental_readings(recorded_at);

-- Create trigger for updating updated_at
CREATE TRIGGER update_environmental_sensors_updated_at
  BEFORE UPDATE ON public.environmental_sensors
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert some sample data
INSERT INTO public.environmental_sensors (sensor_id, name, type, location) VALUES
('AIR-001', 'Air Quality Monitor Hoan Kiem', 'air_quality', '{"lat": 21.0285, "lng": 105.8542, "address": "Hoan Kiem District, Hanoi"}'),
('TEMP-001', 'Temperature Sensor Ba Dinh', 'temperature', '{"lat": 21.0364, "lng": 105.8344, "address": "Ba Dinh District, Hanoi"}'),
('HUM-001', 'Humidity Monitor Dong Da', 'humidity', '{"lat": 21.0245, "lng": 105.8412, "address": "Dong Da District, Hanoi"}'),
('NOISE-001', 'Noise Level Monitor Hai Ba Trung', 'noise_level', '{"lat": 21.0144, "lng": 105.8639, "address": "Hai Ba Trung District, Hanoi"}');

-- Insert sample readings
INSERT INTO public.environmental_readings (sensor_id, parameter_type, value, unit, quality_score) VALUES
('AIR-001', 'air_quality', 65, 'AQI', 95),
('AIR-001', 'air_quality', 72, 'AQI', 92),
('TEMP-001', 'temperature', 28.5, '°C', 98),
('TEMP-001', 'temperature', 29.2, '°C', 97),
('HUM-001', 'humidity', 75, '%', 94),
('HUM-001', 'humidity', 78, '%', 96),
('NOISE-001', 'noise_level', 62, 'dB', 93),
('NOISE-001', 'noise_level', 58, 'dB', 95);