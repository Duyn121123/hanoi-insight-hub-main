import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format, subDays, subWeeks, subMonths } from 'date-fns';
import { vi } from 'date-fns/locale';

interface TimeRangePickerProps {
  className?: string;
}

const presetRanges = [
  { label: 'Hôm nay', value: 'today', days: 0 },
  { label: '7 ngày qua', value: '7days', days: 7 },
  { label: '30 ngày qua', value: '30days', days: 30 },
  { label: '90 ngày qua', value: '90days', days: 90 },
  { label: 'Tùy chọn', value: 'custom', days: null }
];

export default function TimeRangePicker({ className }: TimeRangePickerProps) {
  const [selectedRange, setSelectedRange] = useState('7days');
  const [customStartDate, setCustomStartDate] = useState<Date>();
  const [customEndDate, setCustomEndDate] = useState<Date>();
  const [isOpen, setIsOpen] = useState(false);

  const getDateRange = () => {
    const preset = presetRanges.find(r => r.value === selectedRange);
    if (!preset) return { start: new Date(), end: new Date() };
    
    if (preset.value === 'custom') {
      return {
        start: customStartDate || subDays(new Date(), 7),
        end: customEndDate || new Date()
      };
    }
    
    const end = new Date();
    const start = preset.days === 0 ? new Date() : subDays(end, preset.days);
    return { start, end };
  };

  const formatDateRange = () => {
    const { start, end } = getDateRange();
    const preset = presetRanges.find(r => r.value === selectedRange);
    
    if (preset && preset.value !== 'custom') {
      return preset.label;
    }
    
    if (format(start, 'yyyy-MM-dd') === format(end, 'yyyy-MM-dd')) {
      return format(start, 'dd/MM/yyyy', { locale: vi });
    }
    
    return `${format(start, 'dd/MM', { locale: vi })} - ${format(end, 'dd/MM/yyyy', { locale: vi })}`;
  };

  const handlePresetChange = (value: string) => {
    setSelectedRange(value);
    if (value !== 'custom') {
      setIsOpen(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className={cn("gap-2", className)}>
          <Calendar className="w-4 h-4" />
          {formatDateRange()}
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-auto p-0" align="start">
        <div className="p-4 space-y-4">
          {/* Preset Options */}
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Khoảng thời gian</h4>
            <Select value={selectedRange} onValueChange={handlePresetChange}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {presetRanges.map(range => (
                  <SelectItem key={range.value} value={range.value}>
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom Date Range */}
          {selectedRange === 'custom' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Từ ngày</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !customStartDate && "text-muted-foreground"
                        )}
                      >
                        {customStartDate ? format(customStartDate, "dd/MM/yyyy", { locale: vi }) : "Chọn ngày"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={customStartDate}
                        onSelect={setCustomStartDate}
                        disabled={(date) => date > new Date() || (customEndDate && date > customEndDate)}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Đến ngày</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !customEndDate && "text-muted-foreground"
                        )}
                      >
                        {customEndDate ? format(customEndDate, "dd/MM/yyyy", { locale: vi }) : "Chọn ngày"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent
                        mode="single"
                        selected={customEndDate}
                        onSelect={setCustomEndDate}
                        disabled={(date) => date > new Date() || (customStartDate && date < customStartDate)}
                        initialFocus
                        className="p-3 pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  size="sm" 
                  onClick={() => setIsOpen(false)}
                  className="flex-1"
                >
                  Áp dụng
                </Button>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => {
                    setCustomStartDate(undefined);
                    setCustomEndDate(undefined);
                  }}
                >
                  Xóa
                </Button>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="space-y-2 pt-2 border-t">
            <h4 className="font-medium text-sm">Thao tác nhanh</h4>
            <div className="grid grid-cols-2 gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSelectedRange('today');
                  setIsOpen(false);
                }}
                className="justify-start"
              >
                Hôm nay
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSelectedRange('7days');
                  setIsOpen(false);
                }}
                className="justify-start"
              >
                Tuần này
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}