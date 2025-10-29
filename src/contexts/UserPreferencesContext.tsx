import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: 'vi' | 'en';
  dashboardLayout: 'default' | 'compact' | 'detailed';
  notifications: {
    browser: boolean;
    email: boolean;
    sms: boolean;
    categories: string[];
  };
  accessibility: {
    reduceMotion: boolean;
    highContrast: boolean;
    largeText: boolean;
  };
  dashboard: {
    autoRefresh: boolean;
    refreshInterval: number;
    defaultView: string;
    pinnedWidgets: string[];
  };
}

const defaultPreferences: UserPreferences = {
  theme: 'system',
  language: 'vi',
  dashboardLayout: 'default',
  notifications: {
    browser: true,
    email: false,
    sms: false,
    categories: ['system', 'traffic', 'environment']
  },
  accessibility: {
    reduceMotion: false,
    highContrast: false,
    largeText: false
  },
  dashboard: {
    autoRefresh: true,
    refreshInterval: 30,
    defaultView: 'overview',
    pinnedWidgets: ['weather', 'traffic', 'air-quality']
  }
};

interface UserPreferencesContextType {
  preferences: UserPreferences;
  updatePreferences: (newPreferences: Partial<UserPreferences>) => void;
  resetPreferences: () => void;
  exportPreferences: () => string;
  importPreferences: (data: string) => boolean;
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export function UserPreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    const saved = localStorage.getItem('hanoi-user-preferences');
    return saved ? { ...defaultPreferences, ...JSON.parse(saved) } : defaultPreferences;
  });

  useEffect(() => {
    localStorage.setItem('hanoi-user-preferences', JSON.stringify(preferences));
  }, [preferences]);

  useEffect(() => {
    // Apply theme changes
    if (preferences.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (preferences.theme === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // System theme
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      if (mediaQuery.matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    // Apply accessibility settings
    if (preferences.accessibility.reduceMotion) {
      document.documentElement.style.setProperty('--animation-duration', '0.01ms');
    } else {
      document.documentElement.style.removeProperty('--animation-duration');
    }

    if (preferences.accessibility.largeText) {
      document.documentElement.classList.add('text-lg');
    } else {
      document.documentElement.classList.remove('text-lg');
    }
  }, [preferences]);

  const updatePreferences = (newPreferences: Partial<UserPreferences>) => {
    setPreferences(prev => ({
      ...prev,
      ...newPreferences,
      // Handle nested objects properly
      notifications: newPreferences.notifications 
        ? { ...prev.notifications, ...newPreferences.notifications }
        : prev.notifications,
      accessibility: newPreferences.accessibility
        ? { ...prev.accessibility, ...newPreferences.accessibility }
        : prev.accessibility,
      dashboard: newPreferences.dashboard
        ? { ...prev.dashboard, ...newPreferences.dashboard }
        : prev.dashboard
    }));
  };

  const resetPreferences = () => {
    setPreferences(defaultPreferences);
    localStorage.removeItem('hanoi-user-preferences');
  };

  const exportPreferences = () => {
    return JSON.stringify(preferences, null, 2);
  };

  const importPreferences = (data: string) => {
    try {
      const imported = JSON.parse(data);
      setPreferences({ ...defaultPreferences, ...imported });
      return true;
    } catch (error) {
      console.error('Failed to import preferences:', error);
      return false;
    }
  };

  return (
    <UserPreferencesContext.Provider value={{
      preferences,
      updatePreferences,
      resetPreferences,
      exportPreferences,
      importPreferences
    }}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (context === undefined) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider');
  }
  return context;
}