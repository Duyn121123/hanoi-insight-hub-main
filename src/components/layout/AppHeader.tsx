import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export default function AppHeader() {
  return (
    <Card className="mb-8 bg-card/90 backdrop-blur-sm border-border/30 shadow-soft">
      <div className="relative overflow-hidden">
        {/* Background decorative elements - more subtle */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/10 rounded-full blur-xl"></div>
        
        <div className="relative p-8">
          <div className="flex items-center justify-between">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center shadow-soft">
                  <span className="text-2xl">🏛️</span>
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-primary">
                    Smart Hanoi
                  </h1>
                  <p className="text-lg text-muted-foreground font-medium">
                    Hệ thống quản lý thông minh thành phố Hà Nội
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                  🌟 Phiên bản 2025
                </Badge>
                <Badge variant="outline" className="border-muted-foreground/20 text-muted-foreground bg-muted/50">
                  🛡️ Bảo mật cao
                </Badge>
                <Badge variant="outline" className="border-success/30 text-success bg-success/10">
                  ⚡ Hiệu suất tối ưu
                </Badge>
              </div>
            </div>
            
            {/* Decorative Vietnamese pattern */}
            <div className="hidden lg:block relative">
              <div className="w-32 h-32 border-4 border-primary/30 rounded-full flex items-center justify-center">
                <div className="w-20 h-20 border-2 border-accent/50 rounded-full flex items-center justify-center">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full animate-pulse-soft shadow-glow"></div>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-warning rounded-full animate-float shadow-medium"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-success rounded-full animate-float animation-delay-500 shadow-soft"></div>
            </div>
          </div>
          
          {/* Status bar */}
          <div className="mt-6 pt-6 border-t border-primary/20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse-soft"></div>
                <span className="text-muted-foreground">Hệ thống hoạt động bình thường</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse-soft"></div>
                <span className="text-muted-foreground">Kết nối dữ liệu ổn định</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse-soft"></div>
                <span className="text-muted-foreground">Đồng bộ thời gian thực</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}