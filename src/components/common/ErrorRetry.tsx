import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, AlertCircle } from 'lucide-react';

interface ErrorRetryProps {
  error: Error;
  onRetry: () => void;
  title?: string;
  description?: string;
}

export default function ErrorRetry({ 
  error, 
  onRetry, 
  title = "Đã xảy ra lỗi", 
  description = "Vui lòng thử lại hoặc liên hệ hỗ trợ kỹ thuật." 
}: ErrorRetryProps) {
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = async () => {
    setIsRetrying(true);
    try {
      await onRetry();
    } finally {
      setIsRetrying(false);
    }
  };

  return (
    <Card className="border-destructive/20 bg-destructive/5">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
          <AlertCircle className="w-6 h-6 text-destructive" />
        </div>
        <CardTitle className="text-destructive">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <p className="text-muted-foreground">{description}</p>
        
        {process.env.NODE_ENV === 'development' && (
          <details className="text-left bg-muted/30 rounded-lg p-3">
            <summary className="cursor-pointer text-sm font-medium text-muted-foreground">
              Chi tiết lỗi (Development)
            </summary>
            <pre className="mt-2 text-xs text-destructive whitespace-pre-wrap">
              {error.message}
              {error.stack && `\n\n${error.stack}`}
            </pre>
          </details>
        )}
        
        <Button 
          onClick={handleRetry}
          disabled={isRetrying}
          className="w-full"
        >
          {isRetrying ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              Đang thử lại...
            </>
          ) : (
            <>
              <RefreshCw className="w-4 h-4 mr-2" />
              Thử lại
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}