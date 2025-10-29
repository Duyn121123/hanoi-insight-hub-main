import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useProfile } from '@/hooks/useProfile';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import UserProfileSetup from '@/components/auth/UserProfileSetup';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading, hasProfile } = useProfile();
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const navigate = useNavigate();

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8">
          <CardContent className="flex items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Đang tải...</span>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // Show profile setup if user doesn't have a profile or if explicitly requested
  if ((!hasProfile || showProfileSetup) && user) {
    return (
      <UserProfileSetup 
        onComplete={() => {
          setShowProfileSetup(false);
          navigate('/');
        }} 
      />
    );
  }

  return <>{children}</>;
}