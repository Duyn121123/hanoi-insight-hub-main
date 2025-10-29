import { useState, useCallback } from 'react';

interface LoadingState {
  [key: string]: boolean;
}

interface UseLoadingReturn {
  isLoading: (key?: string) => boolean;
  setLoading: (key: string | boolean, value?: boolean) => void;
  withLoading: <T extends any[], R>(
    key: string,
    fn: (...args: T) => Promise<R>
  ) => (...args: T) => Promise<R>;
  clearAll: () => void;
}

/**
 * Hook để quản lý loading states cho nhiều operations
 * Sử dụng để thay thế các useState loading riêng lẻ
 */
export function useLoading(): UseLoadingReturn {
  const [loadingStates, setLoadingStates] = useState<LoadingState>({});

  const isLoading = useCallback((key?: string) => {
    if (!key) {
      return Object.values(loadingStates).some(Boolean);
    }
    return loadingStates[key] || false;
  }, [loadingStates]);

  const setLoading = useCallback((key: string | boolean, value?: boolean) => {
    if (typeof key === 'boolean') {
      // Legacy support for setLoading(true/false)
      setLoadingStates(key ? { default: true } : {});
      return;
    }

    setLoadingStates(prev => ({
      ...prev,
      [key]: value !== undefined ? value : true
    }));
  }, []);

  const withLoading = useCallback(<T extends any[], R>(
    key: string,
    fn: (...args: T) => Promise<R>
  ) => {
    return async (...args: T): Promise<R> => {
      setLoading(key, true);
      try {
        return await fn(...args);
      } finally {
        setLoading(key, false);
      }
    };
  }, [setLoading]);

  const clearAll = useCallback(() => {
    setLoadingStates({});
  }, []);

  return {
    isLoading,
    setLoading,
    withLoading,
    clearAll
  };
}

export default useLoading;