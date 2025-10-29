import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import logger from '@/utils/logger';

interface KeyboardShortcut {
  key: string;
  ctrl?: boolean;
  alt?: boolean;
  shift?: boolean;
  action: () => void;
  description: string;
}

interface UseKeyboardNavigationProps {
  shortcuts?: KeyboardShortcut[];
  disabled?: boolean;
}

export function useKeyboardNavigation({ 
  shortcuts = [], 
  disabled = false 
}: UseKeyboardNavigationProps = {}) {
  const navigate = useNavigate();

  // Default global shortcuts
  const defaultShortcuts: KeyboardShortcut[] = [
    {
      key: 'h',
      alt: true,
      action: () => navigate('/'),
      description: 'Về trang chủ'
    },
    {
      key: 'm',
      alt: true,
      action: () => navigate('/map'),
      description: 'Mở bản đồ'
    },
    {
      key: 'a',
      alt: true,
      action: () => navigate('/analytics'),
      description: 'Mở analytics'
    },
    {
      key: 'd',
      alt: true,
      action: () => navigate('/data'),
      description: 'Quản lý dữ liệu'
    },
    {
      key: 's',
      alt: true,
      action: () => navigate('/settings'),
      description: 'Mở cài đặt'
    },
    {
      key: '/',
      action: () => {
        // Focus search if available
        const searchInput = document.querySelector('[data-search-input]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      },
      description: 'Focus tìm kiếm'
    },
    {
      key: 'Escape',
      action: () => {
        // Close modals, clear focus
        const activeElement = document.activeElement as HTMLElement;
        if (activeElement) {
          activeElement.blur();
        }
        
        // Close any open dialogs/dropdowns
        const escEvent = new KeyboardEvent('keydown', { key: 'Escape' });
        document.dispatchEvent(escEvent);
      },
      description: 'Đóng modal/clear focus'
    }
  ];

  const allShortcuts = [...defaultShortcuts, ...shortcuts];

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (disabled) return;

    // Don't trigger shortcuts when typing in inputs
    const target = event.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
      return;
    }

    const matchedShortcut = allShortcuts.find(shortcut => {
      return (
        shortcut.key.toLowerCase() === event.key.toLowerCase() &&
        !!shortcut.ctrl === event.ctrlKey &&
        !!shortcut.alt === event.altKey &&
        !!shortcut.shift === event.shiftKey
      );
    });

    if (matchedShortcut) {
      event.preventDefault();
      logger.userAction('Keyboard shortcut used', { 
        key: matchedShortcut.key,
        description: matchedShortcut.description,
        modifiers: {
          ctrl: event.ctrlKey,
          alt: event.altKey,
          shift: event.shiftKey
        }
      });
      matchedShortcut.action();
    }
  }, [allShortcuts, disabled]);

  useEffect(() => {
    if (disabled) return;

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, disabled]);

  // Helper to show keyboard shortcuts
  const getShortcutDisplay = useCallback((shortcut: KeyboardShortcut) => {
    const modifiers = [];
    if (shortcut.ctrl) modifiers.push('Ctrl');
    if (shortcut.alt) modifiers.push('Alt');
    if (shortcut.shift) modifiers.push('Shift');
    
    return [...modifiers, shortcut.key.toUpperCase()].join(' + ');
  }, []);

  return {
    shortcuts: allShortcuts,
    getShortcutDisplay
  };
}

export default useKeyboardNavigation;