-- Tạo seed data cho hệ thống
-- Insert system settings
INSERT INTO public.system_settings (key, value, description, category, is_public) VALUES
('app_name', '"Smart Hanoi"', 'Tên ứng dụng', 'general', true),
('app_version', '"1.0.0"', 'Phiên bản ứng dụng', 'general', true),
('maintenance_mode', 'false', 'Chế độ bảo trì', 'general', false),
('max_users', '1000', 'Số lượng người dùng tối đa', 'limits', false),
('data_retention_days', '365', 'Số ngày lưu trữ dữ liệu', 'data', false),
('notification_enabled', 'true', 'Bật thông báo', 'features', true),
('realtime_sync_enabled', 'true', 'Bật đồng bộ realtime', 'features', false),
('backup_frequency', '"daily"', 'Tần suất sao lưu', 'backup', false),
('security_log_enabled', 'true', 'Ghi log bảo mật', 'security', false),
('api_rate_limit', '1000', 'Giới hạn API requests', 'api', false);

-- Tạo sample notifications
INSERT INTO public.notifications (user_id, title, message, type, priority) VALUES
(NULL, 'Hệ thống khởi động', 'Smart Hanoi đã được khởi động và sẵn sàng hoạt động', 'info', 'normal'),
(NULL, 'Bảo trì định kỳ', 'Hệ thống sẽ được bảo trì vào 2:00 AM ngày mai', 'warning', 'high'),
(NULL, 'Cập nhật bảo mật', 'Đã áp dụng các bản vá bảo mật mới nhất', 'success', 'normal');

-- Tạo sample IoT devices để test
INSERT INTO public.iot_devices (device_id, name, device_type, category, location, status, manufacturer, model) VALUES
('AIR_SENSOR_001', 'Cảm biến chất lượng không khí - Hoàn Kiếm', 'air_quality', 'environment', '{"address": "Hồ Gươm, Hoàn Kiếm, Hà Nội", "lat": 21.0285, "lng": 105.8542}', 'online', 'AirTech', 'AT-2024'),
('TRAFFIC_CAM_002', 'Camera giao thông - Ngã tư Bà Triệu', 'camera', 'traffic', '{"address": "Ngã tư Bà Triệu - Hai Bà Trưng", "lat": 21.0067, "lng": 105.8452}', 'online', 'TrafficVision', 'TV-HD4K'),
('WATER_SENSOR_003', 'Cảm biến chất lượng nước - Sông Hồng', 'water_quality', 'environment', '{"address": "Cầu Long Biên, Hà Nội", "lat": 21.0435, "lng": 105.8542}', 'online', 'AquaTech', 'AQ-Pro'),
('NOISE_SENSOR_004', 'Cảm biến tiếng ồn - Phố Tây', 'noise', 'environment', '{"address": "Phố Tây, Tây Hồ, Hà Nội", "lat": 21.0583, "lng": 105.8467}', 'online', 'SoundTech', 'ST-2024'),
('PARKING_SENSOR_005', 'Cảm biến bãi đỗ xe - TTTM', 'parking', 'transport', '{"address": "Vincom Bà Triệu, Hai Bà Trưng", "lat": 21.0067, "lng": 105.8452}', 'offline', 'ParkSmart', 'PS-Ultra');

-- Tạo sample sensor data
INSERT INTO public.iot_sensor_data (device_id, sensor_type, value, unit, metadata) VALUES
('AIR_SENSOR_001', 'pm2.5', 45.5, 'μg/m³', '{"location": "outdoor", "weather": "clear"}'),
('AIR_SENSOR_001', 'pm10', 62.3, 'μg/m³', '{"location": "outdoor", "weather": "clear"}'),
('AIR_SENSOR_001', 'temperature', 28.5, '°C', '{"location": "outdoor", "weather": "clear"}'),
('AIR_SENSOR_001', 'humidity', 75.2, '%', '{"location": "outdoor", "weather": "clear"}'),
('WATER_SENSOR_003', 'ph', 7.2, 'pH', '{"depth": "2m", "flow_rate": "normal"}'),
('WATER_SENSOR_003', 'dissolved_oxygen', 8.5, 'mg/L', '{"depth": "2m", "flow_rate": "normal"}'),
('WATER_SENSOR_003', 'temperature', 24.1, '°C', '{"depth": "2m", "flow_rate": "normal"}'),
('NOISE_SENSOR_004', 'decibel', 68.5, 'dB', '{"time_of_day": "evening", "traffic_level": "moderate"}'),
('PARKING_SENSOR_005', 'occupancy', 0, 'boolean', '{"spot_id": "A001", "vehicle_type": "none"}');

-- Tạo sample alerts
INSERT INTO public.iot_alerts (device_id, alert_type, title, description, severity, actual_value, threshold_value, metadata) VALUES
('AIR_SENSOR_001', 'air_quality', 'Chất lượng không khí vượt ngưỡng', 'PM2.5 tại Hoàn Kiếm vượt mức an toàn', 'medium', 45.5, 35.0, '{"location": "Hoàn Kiếm", "health_impact": "moderate"}'),
('NOISE_SENSOR_004', 'noise_pollution', 'Tiếng ồn vượt ngưỡng cho phép', 'Mức độ tiếng ồn tại Phố Tây vượt quy định', 'low', 68.5, 65.0, '{"time": "evening", "area": "entertainment"}'),
('PARKING_SENSOR_005', 'device_offline', 'Thiết bị mất kết nối', 'Cảm biến bãi đỗ xe không phản hồi', 'high', 0, 1, '{"last_seen": "2024-08-05T10:30:00Z", "connection_type": "wifi"}');

-- Tạo sample data quality rules
INSERT INTO public.data_quality_rules (name, description, data_source, rule_type, rule_definition, threshold_value, is_active) VALUES
('Email Format Validation', 'Kiểm tra định dạng email hợp lệ', 'user_management', 'format', '{"pattern": "^[\\w\\.-]+@[\\w\\.-]+\\.[a-zA-Z]{2,}$"}', 95.0, true),
('Phone Number Format', 'Kiểm tra định dạng số điện thoại Việt Nam', 'user_management', 'format', '{"pattern": "^(\\+84|0)[1-9][0-9]{8,9}$"}', 90.0, true),
('Sensor Range Check', 'Kiểm tra giá trị cảm biến trong phạm vi cho phép', 'iot_sensors', 'range', '{"min": 0, "max": 1000}', 98.0, true),
('Data Completeness', 'Kiểm tra tính đầy đủ của dữ liệu bắt buộc', 'general', 'completeness', '{"required_fields": ["id", "created_at"]}', 99.0, true),
('Duplicate Detection', 'Phát hiện bản ghi trùng lặp', 'general', 'uniqueness', '{"key_fields": ["email", "device_id"]}', 95.0, true);

-- Tạo sample data policies
INSERT INTO public.data_policies (name, description, policy_type, status, policy_document, effective_date) VALUES
('Chính sách bảo mật dữ liệu cá nhân', 'Quy định về thu thập, lưu trữ và sử dụng dữ liệu cá nhân', 'privacy', 'active', 
 '{"sections": [{"title": "Thu thập dữ liệu", "content": "Chỉ thu thập dữ liệu cần thiết cho hoạt động"}, {"title": "Lưu trữ", "content": "Dữ liệu được mã hóa và lưu trữ an toàn"}]}', 
 '2024-01-01T00:00:00Z'),
('Quy định truy cập dữ liệu', 'Phân quyền truy cập dữ liệu theo vai trò', 'access', 'active',
 '{"roles": {"admin": ["read", "write", "delete"], "manager": ["read", "write"], "viewer": ["read"]}}',
 '2024-01-01T00:00:00Z'),
('Chính sách sao lưu dữ liệu', 'Quy trình sao lưu và phục hồi dữ liệu', 'backup', 'active',
 '{"schedule": "daily", "retention": "365 days", "encryption": true}',
 '2024-01-01T00:00:00Z');

-- Tạo sample compliance audit logs
INSERT INTO public.compliance_audit_logs (event_type, description, compliance_status, severity, metadata) VALUES
('data_access', 'Truy cập dữ liệu cá nhân bởi admin', 'compliant', 'info', '{"resource": "user_profiles", "action": "read"}'),
('policy_update', 'Cập nhật chính sách bảo mật', 'compliant', 'info', '{"policy_id": "privacy_policy", "changes": ["retention_period"]}'),
('data_export', 'Xuất dữ liệu theo yêu cầu GDPR', 'compliant', 'info', '{"user_id": "user123", "data_types": ["profile", "preferences"]}'),
('unauthorized_access_attempt', 'Thử truy cập trái phép vào hệ thống', 'non_compliant', 'warning', '{"ip": "192.168.1.100", "attempted_resource": "admin_panel"}');

-- Tạo sample AI analytics results
INSERT INTO public.ai_analytics_results (analysis_name, analysis_type, data_source, results, confidence_score, input_parameters, execution_time_ms) VALUES
('Dự đoán chất lượng không khí', 'prediction', 'air_quality_sensors', 
 '{"forecast": [{"time": "2024-08-06T00:00:00Z", "pm2_5": 42.3, "aqi": 85}], "trend": "improving"}', 
 0.89, '{"time_range": "24h", "location": "hanoi_center"}', 1250),
('Phân tích giao thông', 'analysis', 'traffic_cameras',
 '{"peak_hours": ["08:00-09:00", "18:00-19:00"], "congestion_level": "moderate", "average_speed": 25.5}',
 0.92, '{"date": "2024-08-05", "area": "city_center"}', 2100),
('Phát hiện bất thường IoT', 'anomaly_detection', 'iot_sensors',
 '{"anomalies": [{"device": "WATER_SENSOR_003", "type": "sudden_drop", "severity": "medium"}]}',
 0.78, '{"timeframe": "last_hour", "threshold": 2.5}', 850);

-- Tạo sample data monitoring metrics
INSERT INTO public.data_monitoring_metrics (metric_name, metric_type, data_source, value, unit, threshold_min, threshold_max, status, metadata) VALUES
('Database Connection Pool', 'performance', 'postgresql', 15, 'connections', 5, 50, 'normal', '{"pool_size": 20, "max_connections": 100}'),
('API Response Time', 'performance', 'api_gateway', 250, 'ms', 0, 1000, 'normal', '{"endpoint": "/api/sensors", "method": "GET"}'),
('Data Sync Success Rate', 'quality', 'data_pipeline', 98.5, '%', 95, 100, 'normal', '{"total_syncs": 240, "failed_syncs": 4}'),
('Storage Usage', 'resource', 'database', 45.2, '%', 0, 80, 'normal', '{"total_gb": 100, "used_gb": 45.2}'),
('Error Rate', 'reliability', 'application', 0.8, '%', 0, 5, 'normal', '{"total_requests": 10000, "errors": 80}');

-- Tạo sample data lineage
INSERT INTO public.data_lineage (source_system, target_system, data_flow_description, transformation_rules, is_active) VALUES
('IoT Sensors', 'Data Warehouse', 'Thu thập dữ liệu cảm biến thời gian thực', 
 '{"aggregation": "5min_avg", "validation": ["range_check", "null_check"], "enrichment": ["location", "weather"]}', true),
('Traffic Cameras', 'Analytics Engine', 'Xử lý hình ảnh để phân tích giao thông',
 '{"preprocessing": ["resize", "normalize"], "analysis": ["vehicle_count", "speed_detection"]}', true),
('User Management', 'Audit System', 'Ghi lại các hoạt động của người dùng',
 '{"fields": ["user_id", "action", "timestamp"], "anonymization": ["ip_masking"]}', true),
('External APIs', 'Cache Layer', 'Lưu cache dữ liệu từ API bên ngoài',
 '{"ttl": "1hour", "compression": "gzip", "validation": ["schema_check"]}', true);

-- Tạo sample data templates
INSERT INTO public.data_templates (name, description, template_type, format, schema_definition, validation_rules, sample_data, is_active) VALUES
('IoT Sensor Data Template', 'Template chuẩn cho dữ liệu cảm biến IoT', 'sensor_data', 'json',
 '{"device_id": "string", "sensor_type": "string", "value": "number", "unit": "string", "timestamp": "datetime"}',
 '{"required": ["device_id", "value"], "ranges": {"value": {"min": 0, "max": 10000}}}',
 '{"device_id": "SENSOR_001", "sensor_type": "temperature", "value": 25.5, "unit": "°C", "timestamp": "2024-08-05T14:30:00Z"}',
 true),
('User Profile Template', 'Template cho thông tin hồ sơ người dùng', 'user_profile', 'json',
 '{"user_id": "string", "name": "string", "email": "string", "department": "string", "role": "string"}',
 '{"required": ["user_id", "email"], "format": {"email": "email_format"}}',
 '{"user_id": "user123", "name": "Nguyễn Văn A", "email": "a.nguyen@hanoi.gov.vn", "department": "IT", "role": "admin"}',
 true),
('Traffic Data Template', 'Template cho dữ liệu giao thông', 'traffic_data', 'json',
 '{"location": "string", "vehicle_count": "number", "average_speed": "number", "timestamp": "datetime"}',
 '{"required": ["location", "timestamp"], "ranges": {"vehicle_count": {"min": 0}, "average_speed": {"min": 0, "max": 120}}}',
 '{"location": "Ngã tư Bà Triệu", "vehicle_count": 45, "average_speed": 25.5, "timestamp": "2024-08-05T14:30:00Z"}',
 true);

-- Tạo sample access controls
INSERT INTO public.data_access_controls (data_source, user_id, access_level, reason, granted_by, expires_at, is_active) VALUES
('sensor_data', (SELECT id FROM auth.users LIMIT 1), 'read', 'Quyền truy cập dữ liệu cảm biến cho phân tích', (SELECT id FROM auth.users LIMIT 1), '2024-12-31T23:59:59Z', true),
('user_management', (SELECT id FROM auth.users LIMIT 1), 'admin', 'Quyền quản lý người dùng hệ thống', (SELECT id FROM auth.users LIMIT 1), NULL, true),
('traffic_data', (SELECT id FROM auth.users LIMIT 1), 'read_write', 'Quyền xem và cập nhật dữ liệu giao thông', (SELECT id FROM auth.users LIMIT 1), '2024-12-31T23:59:59Z', true);