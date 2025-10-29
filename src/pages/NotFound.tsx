import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft, MapPin } from 'lucide-react';
import logger from '@/utils/logger';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    logger.error('User navigated to a page that does not exist', { 
      path: location.pathname,
      userAgent: navigator.userAgent 
    });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
      <Card className="w-full max-w-md text-center">
        <CardContent className="p-8">
          <div className="mb-6">
            <div className="text-6xl font-bold text-primary mb-2">404</div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Không tìm thấy trang
            </h1>
            <p className="text-muted-foreground">
              Trang bạn đang tìm kiếm có thể đã bị di chuyển hoặc không tồn tại.
            </p>
          </div>

          <div className="space-y-3">
            <Button asChild className="w-full">
              <Link to="/" className="flex items-center justify-center gap-2">
                <Home className="w-4 h-4" />
                Về trang chủ
              </Link>
            </Button>
            
            <Button variant="outline" asChild className="w-full">
              <Link to="/map" className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                Xem bản đồ
              </Link>
            </Button>

            <Button 
              variant="ghost" 
              onClick={() => window.history.back()}
              className="w-full flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotFound;
