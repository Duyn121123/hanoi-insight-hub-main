import { useCallback, useMemo } from 'react';

export const usePerformanceOptimization = () => {
  // Debounce function for search inputs
  const debounce = useCallback((func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(null, args), delay);
    };
  }, []);

  // Throttle function for scroll events
  const throttle = useCallback((func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout | null = null;
    let lastExecTime = 0;
    return (...args: any[]) => {
      const currentTime = Date.now();
      
      if (currentTime - lastExecTime > delay) {
        func.apply(null, args);
        lastExecTime = currentTime;
      } else {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          func.apply(null, args);
          lastExecTime = Date.now();
        }, delay - (currentTime - lastExecTime));
      }
    };
  }, []);

  // Memoized intersection observer for lazy loading
  const createIntersectionObserver = useMemo(() => {
    return (callback: IntersectionObserverCallback, options?: IntersectionObserverInit) => {
      if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
        return new IntersectionObserver(callback, {
          rootMargin: '50px',
          threshold: 0.1,
          ...options
        });
      }
      return null;
    };
  }, []);

  return {
    debounce,
    throttle,
    createIntersectionObserver
  };
};