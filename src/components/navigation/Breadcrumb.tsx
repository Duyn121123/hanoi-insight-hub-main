import { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const routeMap: Record<string, BreadcrumbItem> = {
  '/': { label: 'Tổng quan', icon: Home },
  '/data': { label: 'Quản lý dữ liệu' },
  '/analytics': { label: 'Dashboard phân tích' },
  '/map': { label: 'Bản đồ GIS' },
  '/reports': { label: 'Báo cáo' },
  '/alerts': { label: 'Cảnh báo' },
  '/users': { label: 'Quản lý người dùng' },
  '/settings': { label: 'Cấu hình hệ thống' }
};

export default function Breadcrumb() {
  const location = useLocation();
  
  const breadcrumbs = useMemo(() => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const items: BreadcrumbItem[] = [
      { label: 'Tổng quan', href: '/', icon: Home }
    ];
    
    if (location.pathname !== '/') {
      const currentRoute = routeMap[location.pathname];
      if (currentRoute) {
        items.push({
          label: currentRoute.label,
          href: location.pathname
        });
      }
    }
    
    return items;
  }, [location.pathname]);

  if (breadcrumbs.length <= 1) return null;

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;
        const Icon = item.icon;
        
        return (
          <div key={item.href || item.label} className="flex items-center">
            {index > 0 && (
              <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground/50" />
            )}
            
            {isLast ? (
              <span className={cn(
                "flex items-center gap-2 font-medium text-foreground",
                Icon && "gap-2"
              )}>
                {Icon && <Icon className="w-4 h-4" />}
                {item.label}
              </span>
            ) : (
              <Link
                to={item.href!}
                className={cn(
                  "flex items-center gap-2 hover:text-foreground transition-colors",
                  Icon && "gap-2"
                )}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}