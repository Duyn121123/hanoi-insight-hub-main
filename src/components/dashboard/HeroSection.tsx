import { Clock } from 'lucide-react';

interface HeroSectionProps {
  currentTime: Date;
  getGreeting: () => string;
}

export default function HeroSection({ currentTime, getGreeting }: HeroSectionProps) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
      <div className="text-center relative">
        <div className="absolute inset-0 bg-gradient-hanoi opacity-10 rounded-3xl blur-sm"></div>
        <div className="relative z-10 space-y-4 sm:space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-fade-in">
            {getGreeting()}!
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Hệ thống quản lý thông minh thành phố Hà Nội
          </p>
          <div className="flex items-center justify-center gap-3 text-muted-foreground animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Clock className="w-5 h-5" />
            <span className="font-medium">
              {currentTime.toLocaleDateString('vi-VN', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}