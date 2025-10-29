import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from '@/hooks/use-toast';
import { Brain, Key, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react';

interface OpenAIKeySetupProps {
  onApiKeySet?: (apiKey: string) => void;
}

export default function OpenAIKeySetup({ onApiKeySet }: OpenAIKeySetupProps) {
  const [apiKey, setApiKey] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const validateApiKey = async () => {
    if (!apiKey.trim()) {
      toast({
        title: "Vui lòng nhập API key",
        description: "OpenAI API key là bắt buộc để sử dụng tính năng AI",
        variant: "destructive",
      });
      return;
    }

    setIsValidating(true);
    
    try {
      // Test the API key with a simple request
      const response = await fetch('https://api.openai.com/v1/models', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setIsValid(true);
        onApiKeySet?.(apiKey);
        
        toast({
          title: "API key hợp lệ!",
          description: "OpenAI API key đã được xác thực thành công. Bây giờ bạn có thể sử dụng các tính năng AI.",
        });
      } else {
        setIsValid(false);
        toast({
          title: "API key không hợp lệ",
          description: "Vui lòng kiểm tra lại OpenAI API key của bạn.",
          variant: "destructive",
        });
      }
    } catch (error) {
      setIsValid(false);
      toast({
        title: "Lỗi xác thực",
        description: "Không thể xác thực API key. Vui lòng thử lại.",
        variant: "destructive",
      });
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-6 w-6 text-primary" />
          Cấu hình OpenAI API Key
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Để sử dụng tính năng AI Meeting Summary, bạn cần cung cấp OpenAI API key. 
            API key sẽ được lưu trữ an toàn trong Supabase Edge Function Secrets.
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="apikey">OpenAI API Key</Label>
            <div className="flex gap-2">
              <Input
                id="apikey"
                type="password"
                placeholder="sk-..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="flex-1"
              />
              <Button 
                onClick={validateApiKey}
                disabled={isValidating || !apiKey.trim()}
                className="gap-2"
              >
                {isValidating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang kiểm tra...
                  </>
                ) : (
                  <>
                    <Key className="w-4 h-4" />
                    Xác thực
                  </>
                )}
              </Button>
            </div>
            
            {isValid === true && (
              <div className="flex items-center gap-2 text-success text-sm">
                <CheckCircle className="w-4 h-4" />
                API key hợp lệ
              </div>
            )}
            
            {isValid === false && (
              <div className="flex items-center gap-2 text-destructive text-sm">
                <AlertCircle className="w-4 h-4" />
                API key không hợp lệ
              </div>
            )}
          </div>

          <div className="p-4 bg-muted/50 rounded-lg space-y-3">
            <h4 className="font-medium">Cách lấy OpenAI API Key:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Truy cập <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline inline-flex items-center gap-1">OpenAI Platform <ExternalLink className="w-3 h-3" /></a></li>
              <li>Đăng nhập hoặc tạo tài khoản mới</li>
              <li>Nhấp vào "Create new secret key"</li>
              <li>Sao chép API key và dán vào trường bên trên</li>
              <li>Đảm bảo tài khoản có đủ credits để sử dụng</li>
            </ol>
          </div>

          <Alert>
            <Key className="h-4 w-4" />
            <AlertDescription>
              <strong>Lưu ý bảo mật:</strong> API key sẽ được mã hóa và lưu trữ an toàn. 
              Chúng tôi không lưu trữ thông tin này trên client-side.
            </AlertDescription>
          </Alert>
        </div>
      </CardContent>
    </Card>
  );
}