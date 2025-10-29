import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from '@/hooks/use-toast';
import { Bell, AlertTriangle, Info, CheckCircle } from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
  category: string;
  actionUrl?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = (newNotification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const notification: Notification = {
      ...newNotification,
      id: crypto.randomUUID(),
      timestamp: new Date(),
      read: false
    };

    setNotifications(prev => [notification, ...prev]);

    // Show toast for high priority notifications
    if (notification.priority === 'high') {
      const icon = {
        info: Info,
        warning: AlertTriangle,
        error: AlertTriangle,
        success: CheckCircle
      }[notification.type];

      toast({
        title: notification.title,
        description: notification.message,
        variant: notification.type === 'error' ? 'destructive' : 'default'
      });
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Simulate real-time notifications for demo
  useEffect(() => {
    const interval = setInterval(() => {
      const demoNotifications = [
        {
          title: "Cập nhật hệ thống",
          message: "Hệ thống đã được cập nhật phiên bản mới với nhiều tính năng cải tiến",
          type: 'info' as const,
          priority: 'medium' as const,
          category: 'system'
        },
        {
          title: "Cảnh báo giao thông",
          message: "Phát hiện ùn tắc tại khu vực Hoàn Kiếm, khuyến nghị tìm tuyến đường khác",
          type: 'warning' as const,
          priority: 'high' as const,
          category: 'traffic'
        },
        {
          title: "Báo cáo môi trường",
          message: "Chất lượng không khí ở mức tốt, AQI: 45",
          type: 'success' as const,
          priority: 'low' as const,
          category: 'environment'
        }
      ];

      // Randomly add a notification every 30 seconds
      if (Math.random() > 0.7) {
        const randomNotification = demoNotifications[Math.floor(Math.random() * demoNotifications.length)];
        addNotification(randomNotification);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification,
      clearAll
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}